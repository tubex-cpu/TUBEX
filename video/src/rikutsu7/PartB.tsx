// 恋と欲の化学 rikutsu-007「好意を隠して駆け引きする男が…」中盤（第2章・第3章）。
// 社長「動画制作して」（台本 v3.1、03_script_narration.txt 79〜139行目）。前作 006 の指示「動画のアニメーションは毎回同じで見ている人が単調と感じないように最高のエンタメ作品に仕上げて」も適用。
// 文ごとの時間は episodes/rikutsu-007-vague-interest/video/partB_timeline.json。
// 006 と違う絵の発想：2本のゲージ（欲しい／好き）、ネズミと砂糖水とダイヤル、脳の模式図に広がる赤、追いかける時計、研究の外の時間軸、
// 磁石、バケツと落とし穴、回るスピードデート、判子の連打、3枚の人物カード、天秤、コピペされる LINE。章の扉は線で描く数字＋1字ずつ出る見出し。
// 場面の入り方・出方（虹彩・流し・突き・落下・反転・ぼかし）とカメラを場面ごとに変える。数字は台本にあるものだけ、図解とカウントアップで出す。
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Dopamine, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body7BProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const PINK = '#ff7aa8';
const BLUE = '#7fd8ff';
const GREEN = '#7dffb0';
const MAN = 'rgba(207,216,234,0.95)';
const WOMAN = 'rgba(255,150,185,0.92)';
const GRAY = 'rgba(150,160,185,0.7)';

const heartD = (s: number) =>
  `M0,${s * 0.42} C${-s * 0.66},${s * 0.02} ${-s * 0.58},${-s * 0.56} 0,${-s * 0.2} C${s * 0.58},${-s * 0.56} ${s * 0.66},${s * 0.02} 0,${s * 0.42} Z`;

const gearD = (r: number, n: number) => {
  let d = '';
  for (let i = 0; i < n * 4; i++) {
    const a = (i / (n * 4)) * Math.PI * 2;
    const rr = i % 4 < 2 ? r : r * 0.8;
    d += `${i ? 'L' : 'M'}${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)} `;
  }
  return d + 'Z';
};

// ---------- 場面の入り方・出方とカメラ ----------
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom' | 'none';
const SAFE = 0.88;
const Shot: React.FC<{t: number; w: readonly [number, number]; enter?: Enter; exit?: Exit; cam?: [number, number, number?, number?, number?, number?]; children: React.ReactNode}> = ({t, w, enter = 'fade', exit = 'fade', cam = [1, 1.04], children}) => {
  const [a, b] = w;
  if (t < a || t > b) return null;
  const d = 0.55;
  const pi = ramp(t, a, a + d), eo = exit === 'none' ? 0 : ramp(t, b - d, b);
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
    case 'none': break;
  }
  const z = z0 + (z1 - z0) * q, x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q;
  return (
    <AbsoluteFill style={{opacity: op, transform: tr.join(' ') || undefined, filter: fl.join(' ') || undefined, clipPath: clip}}>
      {/* 字幕の安全域：絵と図の文字を全体に少し縮めて上へ寄せ、下の字幕と重ならないようにする（社長 2026-12-07「字幕とテロップ被りがあったためそこだけ修正して」） */}
      <AbsoluteFill style={{transform: `scale(${SAFE})`, transformOrigin: '50% 0%'}}>
        <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${z})`}}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 人と小物 ----------
const Person: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; ph?: number; nod?: number; dir?: 1 | -1; o?: number; walk?: boolean; run?: boolean; tilt?: number; wave?: number; lean?: number; reach?: number}> = ({
  t, x, y, s = 1, color, female, ph = 0, nod = 0, dir = 1, o = 1, walk, run, tilt = 0, wave = 0, lean = 0, reach = 0,
}) => {
  const sp = run ? 8 : 4.2;
  const sw = walk || run ? Math.sin(t * sp + ph) * (run ? 1.5 : 1) : Math.sin(t * 1.3 + ph) * 0.14;
  const bob = walk || run ? Math.abs(Math.cos(t * sp + ph)) * (run ? 9 : 4) : Math.sin(t * 2 + ph) * 2.5;
  const head = nod * Math.sin(t * 5.5 + ph) * 9 + tilt + Math.sin(t * 0.9 + ph) * 3;
  const arm = reach > 0 ? -90 * reach + Math.sin(t * 3 + ph) * 6 : wave > 0 ? -150 + 22 * wave * Math.sin(t * 8 + ph) : -sw * 22 + Math.sin(t * 1.7 + ph) * 5;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${sw * 24},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} />
      </g>
      <g transform={`rotate(${-sw * 24},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} />
      </g>
      <g transform={`rotate(${lean + (run ? 12 : 0)},0,-58)`}>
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

// ネズミ（右向き。lick で舌を出して砂糖水をなめる）
const Rat: React.FC<{t: number; x: number; y: number; s?: number; lick?: number; ph?: number; tone?: string}> = ({t, x, y, s = 1, lick = 0, ph = 0, tone = '#cfc7dc'}) => {
  const sn = Math.sin(t * 9 + ph) * 3 * (1 - lick * 0.6);
  const tail = Math.sin(t * 3 + ph) * 22;
  const lk = lick * Math.abs(Math.sin(t * 9 + ph));
  const br = Math.sin(t * 4 + ph) * 3;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M-100,14 C-170,${26 + tail} -210,${-14 - tail} -270,${12 + tail * 0.6}`} stroke={tone} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
      <ellipse cx={-20} cy={0} rx={100 + br} ry={64 + br * 0.5} fill={tone} />
      <ellipse cx={-30} cy={58} rx={16} ry={9} fill="#f3b6c8" />
      <ellipse cx={40} cy={60} rx={16} ry={9} fill="#f3b6c8" />
      <g transform={`translate(${62},${-22}) rotate(${sn + lick * 14})`}>
        <ellipse cx={34} cy={0} rx={64} ry={44} fill={tone} />
        <circle cx={0} cy={-40} r={26} fill={tone} />
        <circle cx={0} cy={-40} r={14} fill="#f3b6c8" />
        <circle cx={52} cy={-12} r={8} fill="#10131c" />
        <circle cx={55} cy={-14} r={2.5} fill="#fff" />
        <circle cx={98} cy={6} r={9} fill="#f3b6c8" />
        <path d="M92,10 L140,-6 M92,12 L142,14 M92,14 L136,30" stroke="rgba(255,255,255,0.6)" strokeWidth={2} />
        {lick > 0 && <ellipse cx={100} cy={26 + lk * 8} rx={9} ry={6 + lk * 9} fill={PINK} />}
      </g>
    </g>
  );
};

const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textShadow: '0 0 18px rgba(0,0,0,0.85)'}}>{text}</div>
  );

const Chip: React.FC<{o: number; x: number; y: number; text: React.ReactNode; color?: string; size?: number; mark?: '✓' | '✕' | ''}> = ({o, x, y, text, color = C.gold, size = 38, mark = ''}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', padding: '12px 30px', borderRadius: 40, border: `2px solid ${color}`, background: 'rgba(8,10,20,0.8)', fontFamily: SANS, fontSize: size, color: C.ink, letterSpacing: 2}}>
      {mark && <span style={{color: mark === '✓' ? GREEN : C.crimsonHi, marginRight: 14}}>{mark}</span>}
      {text}
    </div>
  );
};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {children}
  </svg>
);

// 年号・数のカウンター（めくれる数字）
const BigNum: React.FC<{o: number; x: number; y: number; v: string; unit?: string; size?: number; color?: string; sub?: string}> = ({o, x, y, v, unit, size = 150, color = C.goldHi, sub}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 18}px)`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap'}}>
      <span style={{fontFamily: SERIF, fontSize: size, color, letterSpacing: 4, textShadow: `0 0 36px ${color}88`}}>{v}</span>
      {unit && <span style={{fontFamily: SERIF, fontSize: size * 0.42, color: C.ink, marginLeft: 8}}>{unit}</span>}
      {sub && <div style={{fontFamily: SANS, fontSize: 34, color: C.dim, letterSpacing: 4, marginTop: 4}}>{sub}</div>}
    </div>
  );

// スマホ（x は中心、y は上端）
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; title?: string; rot?: number; children: React.ReactNode}> = ({x, y, w = 440, h = 780, o = 1, title, rot = 0, children}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`, borderRadius: 54, border: '4px solid rgba(243,236,224,0.55)', background: 'linear-gradient(180deg, #0f1628, #070a14)', boxShadow: '0 0 50px rgba(127,216,255,0.15)', overflow: 'hidden'}}>
      <div style={{width: 130, height: 26, borderRadius: 13, background: '#000', margin: '14px auto 0'}} />
      {title && <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.dim, marginTop: 12, letterSpacing: 2, borderBottom: '1px solid rgba(243,236,224,0.15)', paddingBottom: 14}}>{title}</div>}
      <div style={{padding: '22px 24px'}}>{children}</div>
    </div>
  );

// ---------- 章の扉：線で描かれる大きな数字と、1字ずつ出る見出し ----------
const ChapterCard: React.FC<{t: number; a: number; b: number; num: string; no: string; title: string[]; color?: string; size?: number}> = ({t, a, b, num, no, title, color = C.goldHi, size = 82}) => {
  const o = fadeWin(t, a, b, 0.45);
  if (o <= 0) return null;
  const pn = ramp(t, a, a + 1.1);
  const all = title.join('');
  const shown = Math.floor(all.length * cl((t - a - 0.5) / 1.4));
  let k = 0;
  const sweep = ramp(t, a + 0.2, a + 1.6);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <text x={420} y={700} textAnchor="middle" fontFamily={SERIF} fontSize={600} fill="none" stroke={color} strokeWidth={5} strokeDasharray={3000} strokeDashoffset={3000 * (1 - pn)}
          style={{filter: `drop-shadow(0 0 16px ${color})`}} opacity={0.9} transform={`translate(0,${Math.sin(t * 1.4) * 8})`}>{num}</text>
        <line x1={760} y1={600} x2={760 + 1000 * sweep} y2={600} stroke={color} strokeWidth={3} opacity={0.8} />
        <circle cx={760 + 1000 * sweep} cy={600} r={7} fill={color} opacity={0.6 + 0.4 * Math.sin(t * 6)} />
      </svg>
      <div style={{position: 'absolute', left: 780, top: 290, fontFamily: SANS, fontSize: 36, letterSpacing: 16, color: C.gold, opacity: ramp(t, a + 0.2, a + 0.7)}}>{no}</div>
      <div style={{position: 'absolute', left: 780, top: 360}}>
        {title.map((s, i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 5, lineHeight: 1.35, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>
            {s.split('').map((ch, j) => {
              const idx = k++;
              const v = idx < shown ? 1 : 0;
              return (
                <span key={j} style={{opacity: v, color: ch === '「' || ch === '」' ? C.gold : undefined}}>{ch}</span>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 強調テロップ（型を変える。暗い帯・黒枠なし、要の語は赤〜オレンジ、動かさない） ----------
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

// ---------- 本体 ----------
export const Body7B: React.FC<Body7BProps> = ({lines, subs, duration}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.4, post = 0.45) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.5) => ramp(t, a, a + d);
  const ap = (a: number, b: number, fd = 0.3) => fadeWin(t, a, b, fd);
  const cnt = (a: number, b: number, v: number, from = 0) => Math.round(from + (v - from) * ramp(t, a, b));

  // 強調テロップ（1分に2〜3回、型を続けて同じにしない）
  type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
  const TT: TTx[] = [
    {id: '207', a: S('207') + 0.9, b: E('207') + 0.7, parts: [['「好き」は', false], ['下がる', true]], type: 'stamp', size: 120},
    {id: '216', a: S('216') + 0.3, b: E('216') + 0.6, parts: [['「好き」と「欲しい」は', false], ['別々の仕組み', true]], type: 'title', size: 88},
    {id: '222', a: S('222') + 2.6, b: E('222') + 0.5, parts: [['渇望', true], ['に駆られている', false]], type: 'warn', size: 110},
    {id: '225', a: S('225') + 0.1, b: E('225') + 0.5, parts: [['手に入るのは「', false], ['追いかける時間', true], ['」', false]], type: 'serif', size: 96},
    {id: '232', a: S('232') + 0.2, b: E('232') + 0.7, parts: [['好きでいてもらう道具には', false], ['なりません', true]], type: 'stamp', size: 84},
    {id: '302', a: S('302') + 0.7, b: E('302') + 0.6, parts: [['もう1つの', false], ['落とし穴', true]], type: 'warn', size: 116},
    {id: '308', a: S('308') + 0.1, b: E('308') + 0.6, parts: [['配った人ほど、', false], ['返ってこない', true]], type: 'stamp', size: 104},
    {id: '312', a: S('312') + 0.2, b: E('312') + 0.7, parts: [['「ほかの誰でもなく、', false], ['あなたを選んだ', true], ['」', false]], type: 'title', size: 80},
    {id: '319', a: S('319') + 0.1, b: E('319') + 0.6, parts: [['自分に向けられている', true], ['と分かること', false]], type: 'serif', size: 96},
    {id: '325', a: S('325') + 0.2, b: E('325') + 1.0, parts: [['「', false], ['彼女を選んだ理由', true], ['」がない', false]], type: 'warn', size: 100},
  ];
  const tel = (x: TTx) => fadeWin(t, x.a, x.b, 0.3);
  const dim = Math.max(0, ...TT.map(tel));

  // 画面の文字が語りと同じ間は字幕を出さない
  const BIG: TelopWin[] = [{a: S('321') - 0.1, b: E('321') + 0.3, text: '「今日は本当に楽しかったです。また絶対会いたいです」'}];
  const telops: TelopWin[] = [...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})), ...BIG];

  // 山場：画面を一瞬押し込み、光らせる
  const kicks = [S('207') + 0.9, S('213') + 3.0, S('221') + 2.6, S('302') + 0.4, S('307') + 1.2, S('322') + 3.2];
  const kick = Math.max(0, ...kicks.map((k) => (t >= k ? Math.exp(-(t - k) * 7) : 0)));
  const flash = Math.max(0, ...kicks.map((k) => (t >= k ? Math.exp(-(t - k) * 12) : 0)));

  const dust = useMemo(() => {
    const q = rng(23);
    return Array.from({length: 40}, () => ({x: q() * 1920, y: q() * 1080, ph: q() * 6, s: 2 + q() * 4}));
  }, []);
  const scatter = useMemo(() => {
    const q = rng(41);
    return Array.from({length: 18}, () => ({x: 300 + q() * 1320, y: 200 + q() * 560, rt: (q() - 0.5) * 60, ph: q() * 6, s: 50 + q() * 50}));
  }, []);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <LabBackground t={t + 520} warm={0.42} />
      <Svg>
        {dust.map((d, i) => (
          <circle key={i} cx={d.x + Math.sin(t * 0.3 + d.ph) * 30} cy={(d.y - t * 12 + 1080) % 1080} r={d.s} fill={C.goldHi} opacity={0.08 + 0.08 * Math.sin(t + d.ph)} />
        ))}
      </Svg>

      <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 6}px)` : undefined, transform: `scale(${1 + 0.035 * kick})`}}>
        <ChapterCard t={t} a={S('c2') - 0.2} b={E('c2') + 0.3} num="2" no="第2章" title={['効いたとしても、', '「好き」は下がる']} size={92} />
        <ChapterCard t={t} a={S('c3') - 0.2} b={E('c3') + 0.3} num="3" no="第3章" title={['では、好意は', '全部見せればいいのか']} size={86} color={PINK} />

        {/* 201〜202：すでに選ばれている。それでも駆け引き？ もう1つの発見 */}
        <Shot t={t} w={[S('201') - 0.5, E('202') + 0.4]} enter="iris" exit="whipL" cam={[1.0, 1.08, 0, -30]}>
          {(() => {
            const a = S('201');
            const hp = ramp(t, a + 0.2, a + 1.6);
            const hx = 1300 - 600 * hp;
            return (
              <>
                <Svg>
                  <Person t={t} x={620} y={800} s={1.6} color={MAN} tilt={-6} />
                  <Person t={t} x={1320} y={800} s={1.6} color={WOMAN} female dir={-1} ph={1} wave={r(a + 0.2, 0.4) * (1 - r(a + 2, 0.4))} />
                  <path d={`M1300,520 Q960,${420 + Math.sin(t * 2) * 10} 700,520`} stroke={PINK} strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-t * 60} fill="none" opacity={hp} />
                  <g transform={`translate(${hx},${470 + Math.sin(t * 3) * 8}) scale(${0.9 + 0.08 * Math.sin(t * 6)})`} opacity={r(a, 0.4)}>
                    <path d={heartD(90)} fill={PINK} style={{filter: `drop-shadow(0 0 16px ${PINK})`}} />
                  </g>
                </Svg>
                <Chip o={r(a + 1.0, 0.4)} x={1320} y={180} text="すでに、あなたを選んでいる" color={PINK} size={40} />
                <Label o={r(a + 2.0, 0.4)} x={620} y={240} text={<span>それでも<span style={{color: C.key}}>駆け引き</span>？</span>} size={60} />
                {(() => {
                  const p = r(S('202') - 0.1, 0.6);
                  return p > 0 ? (
                    <div style={{position: 'absolute', left: 960, top: 70, transform: `translate(-50%, ${(1 - p) * -120}px) rotate(${-2 + Math.sin(t * 1.5)}deg)`, opacity: p, padding: '14px 40px', borderRadius: 10, border: `3px solid ${C.goldHi}`, background: 'rgba(30,22,8,0.85)', fontFamily: SERIFB, fontSize: 44, color: C.goldHi, letterSpacing: 4}}>
                      研究の、もう1つの発見
                    </div>
                  ) : null;
                })()}
              </>
            );
          })()}
        </Shot>

        {/* 203：気持ちを2つに分けて測る（ハートが2つに割れる） */}
        <Shot t={t} w={win('203', '203')} enter="whipL" exit="zoomOut" cam={[1.0, 1.12]}>
          {(() => {
            const a = S('203');
            const sp = ramp(t, a + 0.8, a + 2.0);
            return (
              <>
                <Svg>
                  <g transform={`translate(960,470) scale(${1 + 0.04 * Math.sin(t * 5)})`}>
                    <g transform={`translate(${-170 * sp},${Math.sin(t * 2) * 6}) rotate(${-8 * sp})`}>
                      <path d={heartD(380)} fill={C.key} opacity={0.9} clipPath="url(#lh7)" style={{filter: `drop-shadow(0 0 24px ${C.key})`}} />
                    </g>
                    <g transform={`translate(${170 * sp},${-Math.sin(t * 2) * 6}) rotate(${8 * sp})`}>
                      <path d={heartD(380)} fill={PINK} opacity={0.9} clipPath="url(#rh7)" style={{filter: `drop-shadow(0 0 24px ${PINK})`}} />
                    </g>
                    <defs>
                      <clipPath id="lh7">
                        <path d="M-300,-300 L8,-300 L-14,-80 L12,40 L-6,300 L-300,300 Z" />
                      </clipPath>
                      <clipPath id="rh7">
                        <path d="M300,-300 L8,-300 L-14,-80 L12,40 L-6,300 L300,300 Z" />
                      </clipPath>
                    </defs>
                  </g>
                </Svg>
                <Label o={r(a + 1.6, 0.4)} x={640} y={760} text="気持ち ①" color={C.key} size={50} />
                <Label o={r(a + 1.9, 0.4)} x={1280} y={760} text="気持ち ②" color={PINK} size={50} />
                <Label o={r(a + 0.1, 0.5)} x={960} y={110} text="男性の気持ちを、2つに分けて測る" size={50} color={C.goldHi} />
              </>
            );
          })()}
        </Shot>

        {/* 204〜208：2本のゲージ。つれなくされると「欲しい」は上がり、「好き」は下がる（数値は出さない。向きだけ） */}
        <Shot t={t} w={win('204', '208')} enter="punch" exit="blur" cam={[1.02, 1.08, 0, 0, 10, -10]}>
          {(() => {
            const cold = ramp(t, S('206') + 0.3, S('206') + 2.0);
            const down = ramp(t, S('207') + 0.1, S('207') + 1.6);
            const lvW = 0.5 + 0.38 * cold + 0.02 * Math.sin(t * 3);
            const lvL = 0.5 - 0.32 * down + 0.02 * Math.sin(t * 2.6 + 1);
            const split = ramp(t, S('208') + 0.2, S('208') + 1.2);
            const gauge = (x: number, lv: number, col: string, o: number, arrow: number, up: boolean) => (
              <g opacity={o}>
                <rect x={x - 90} y={180} width={180} height={560} rx={90} fill="rgba(8,10,20,0.75)" stroke={col} strokeWidth={5} />
                <clipPath id={`gc${x}`}>
                  <rect x={x - 80} y={190} width={160} height={540} rx={80} />
                </clipPath>
                <g clipPath={`url(#gc${x})`}>
                  <rect x={x - 80} y={190 + 540 * (1 - lv)} width={160} height={540 * lv} fill={col} opacity={0.75} />
                  <path d={`M${x - 80},${190 + 540 * (1 - lv)} ${Array.from({length: 9}, (_, i) => `L${x - 80 + i * 20},${190 + 540 * (1 - lv) + Math.sin(t * 6 + i) * 6}`).join(' ')}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.6} />
                  {Array.from({length: 6}, (_, i) => (
                    <circle key={i} cx={x - 50 + ((i * 37) % 100)} cy={730 - ((t * 90 + i * 70) % (540 * lv + 1))} r={6} fill="#fff" opacity={0.35} />
                  ))}
                </g>
                {arrow > 0 && (
                  <g transform={`translate(${x + 170},${up ? 330 - 30 * arrow : 560 + 30 * arrow})`} opacity={arrow}>
                    <path d={up ? 'M0,-70 L46,0 L16,0 L16,70 L-16,70 L-16,0 L-46,0 Z' : 'M0,70 L46,0 L16,0 L16,-70 L-16,-70 L-16,0 L-46,0 Z'} fill={up ? C.key : BLUE} style={{filter: `drop-shadow(0 0 14px ${up ? C.key : BLUE})`}} />
                  </g>
                )}
              </g>
            );
            return (
              <>
                <Svg>
                  {gauge(620, lvW, C.key, r(S('204') - 0.2, 0.5), cold, true)}
                  {gauge(1300, lvL, PINK, r(S('205') - 0.2, 0.5), down, false)}
                  <g opacity={split}>
                    <path d={`M960,${150} L940,300 L980,420 L944,560 L972,${780}`} stroke={C.goldHi} strokeWidth={5} fill="none" strokeDasharray={800} strokeDashoffset={800 * (1 - split)} style={{filter: `drop-shadow(0 0 12px ${C.goldHi})`}} />
                  </g>
                  <g transform={`translate(960,${300 + Math.sin(t * 2) * 8})`} opacity={ap(S('206') + 0.1, S('207') + 0.2)}>
                    <circle r={70} fill="rgba(127,216,255,0.15)" stroke={BLUE} strokeWidth={4} />
                    {[0, 60, 120].map((d) => (
                      <path key={d} d="M0,-46 L0,46 M-14,-34 L0,-20 L14,-34 M-14,34 L0,20 L14,34" stroke={BLUE} strokeWidth={5} transform={`rotate(${d + t * 20})`} fill="none" strokeLinecap="round" />
                    ))}
                  </g>
                </Svg>
                <Label o={r(S('204') + 0.1, 0.4)} x={620} y={90} text="欲しい" color={C.key} size={64} />
                <Label o={r(S('204') + 0.8, 0.4)} x={620} y={770} text="手に入れたい・追いかけたい" color={C.ink} size={34} font={SANS} />
                <Label o={r(S('205') + 0.1, 0.4)} x={1300} y={90} text="好き" color={PINK} size={64} />
                <Label o={r(S('205') + 0.8, 0.4)} x={1300} y={770} text="好きだ・一緒にいて心地よい" color={C.ink} size={34} font={SANS} />
                <Label o={ap(S('206') + 0.4, S('207') + 0.3)} x={960} y={400} text="つれなくされる" color={BLUE} size={36} font={SANS} />
                <Label o={r(S('208') + 0.6, 0.4)} x={960} y={830} text="別のもの" color={C.goldHi} size={44} />
              </>
            );
          })()}
        </Shot>

        {/* 209〜211：1998年 ミシガン大学。年号がめくれ、2人の研究者、ドーパミンの構造が描かれる */}
        <Shot t={t} w={win('209', '211')} enter="rise" exit="whipR" cam={[1.0, 1.06, 20, -20]}>
          {(() => {
            const a = S('209'), y0 = S('210');
            const cardsOut = ramp(t, S('211') - 0.3, S('211') + 0.3);
            return (
              <>
                <Svg>
                  <g transform={`translate(960,${430}) scale(${1 - 0.5 * ramp(t, y0, y0 + 0.8)}) translate(0,${ramp(t, y0, y0 + 0.8) * -400})`} opacity={r(a, 0.5) * (1 - ramp(t, y0 + 0.4, y0 + 1))}>
                    <path d="M-260,40 C-280,-120 -150,-230 10,-230 C170,-236 290,-130 280,20 C286,110 220,150 130,150 C100,200 40,210 0,180 C-60,200 -150,170 -200,120 C-250,110 -262,80 -260,40 Z" fill="rgba(255,122,168,0.08)" stroke={PINK} strokeWidth={5} />
                    {[0, 1, 2, 3].map((i) => (
                      <path key={i} d={`M${-200 + i * 110},${-150 + (i % 2) * 40} q30,40 0,80 q-30,40 0,80`} stroke={PINK} strokeWidth={3} fill="none" opacity={0.5} />
                    ))}
                  </g>
                </Svg>
                <Label o={ap(a + 0.3, y0 + 0.3)} x={960} y={720} text="脳の研究でも、確かめられている" color={C.goldHi} size={46} />
                <BigNum o={ap(y0 - 0.1, S('211') + 0.2) } x={420} y={300} v={`${cnt(y0, y0 + 1.3, 1998, 1950)}`} unit="年" size={170} />
                <Label o={ap(y0 + 1.2, S('211') + 0.2)} x={420} y={520} text="ミシガン大学（アメリカ）" color={C.ink} size={40} font={SANS} />
                {[0, 1].map((i) => {
                  const p = r(y0 + 2.2 + i * 1.6, 0.5) * (1 - cardsOut);
                  const nm = i ? 'テリー・ロビンソン' : 'ケント・ベリッジ';
                  return p > 0 ? (
                    <div key={i} style={{position: 'absolute', left: 1000 + i * 430, top: 250 + Math.sin(t * 1.5 + i) * 8, width: 400, padding: '30px 0', borderRadius: 20, border: `3px solid ${C.gold}`, background: 'rgba(8,10,20,0.85)', textAlign: 'center',
                      opacity: p, transform: `translateY(${(1 - p) * 60}px) rotate(${(i ? 2 : -2) * (1 - p)}deg)`}}>
                      <svg width={140} height={140} viewBox="-70 -70 140 140">
                        <circle r={64} fill="rgba(217,179,106,0.15)" />
                        <circle cy={-14} r={26} fill={C.gold} />
                        <path d="M-44,52 Q-44,10 0,10 Q44,10 44,52 Z" fill={C.gold} />
                      </svg>
                      <div style={{fontFamily: SANS, fontSize: 28, color: C.dim, marginTop: 10}}>神経科学者</div>
                      <div style={{fontFamily: SERIFB, fontSize: 36, color: C.ink, marginTop: 4, whiteSpace: 'nowrap'}}>{nm}</div>
                    </div>
                  ) : null;
                })}
                <Dopamine p={ramp(t, S('211') - 0.2, S('211') + 1.6)} x={1360} y={420} s={1.0} />
                <Label o={r(S('211') + 1.2, 0.5)} x={1360} y={690} text="ドーパミン ＝ 脳の神経伝達物質" color={C.goldHi} size={40} />
              </>
            );
          })()}
        </Shot>

        {/* 212〜213：ネズミの報酬系でドーパミンを最大99%減らす → 砂糖水への「おいしい」は変わらない */}
        <Shot t={t} w={win('212', '213')} enter="whipR" exit="iris" cam={[1.04, 1.0, 0, 0, -10, 10]}>
          {(() => {
            const a = S('212'), b = S('213');
            const dial = ramp(t, a + 3.2, a + 5.6);
            const pct = cnt(a + 3.2, a + 5.6, 99);
            const drip = (t - b - 1.0) % 1.1;
            const lick = ramp(t, b + 1.6, b + 2.2);
            const same = r(b + 3.0, 0.5);
            const panel = (x: number, lbl: string, col: string, o: number) => (
              <g opacity={o}>
                <rect x={x - 360} y={250} width={720} height={500} rx={28} fill="rgba(8,10,20,0.6)" stroke={col} strokeWidth={3} />
                {Array.from({length: 13}, (_, i) => <line key={i} x1={x - 360 + 55 * i + 30} y1={252} x2={x - 360 + 55 * i + 30} y2={300} stroke={col} strokeWidth={3} opacity={0.35} />)}
                <text x={x} y={226} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={col}>{lbl}</text>
              </g>
            );
            const sugar = (x: number) => (
              <g opacity={r(b, 0.5)}>
                <g transform={`translate(${x + 230},330)`}>
                  <rect x={-22} y={-60} width={44} height={110} rx={10} fill="rgba(243,236,224,0.25)" stroke="rgba(243,236,224,0.8)" strokeWidth={3} />
                  <rect x={-18} y={-10} width={36} height={56} rx={8} fill="rgba(255,240,200,0.7)" />
                  <path d="M-8,50 L0,86 L8,50 Z" fill="rgba(243,236,224,0.8)" />
                  {drip > 0 && <circle cx={0} cy={92 + drip * 120} r={9} fill="rgba(255,240,200,0.95)" opacity={1 - drip} />}
                </g>
                <text x={x + 230} y={250 + 0} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.ink} opacity={0}>.</text>
              </g>
            );
            const yum = (x: number) => (
              <g opacity={lick}>
                {[0, 1, 2, 3, 4].map((i) => {
                  const an = (i / 5) * Math.PI * 2 + t * 1.5;
                  return <path key={i} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill={C.goldHi} transform={`translate(${x + 160 + 110 * Math.cos(an)},${520 + 70 * Math.sin(an)}) scale(${1 + 0.3 * Math.sin(t * 6 + i)})`} />;
                })}
              </g>
            );
            return (
              <>
                <Svg>
                  {panel(500, 'ふつうのネズミ', 'rgba(243,236,224,0.7)', r(a - 0.2, 0.5))}
                  {panel(1420, 'ドーパミンを減らしたネズミ', C.key, r(a + 0.6, 0.5))}
                  <Rat t={t} x={420} y={600} s={1.05} lick={lick} />
                  <g opacity={r(a + 0.6, 0.5)}>
                    <Rat t={t} x={1340} y={600} s={1.05} lick={lick} ph={1.3} />
                  </g>
                  {sugar(420)}
                  {sugar(1340)}
                  {yum(420)}
                  {yum(1340)}
                  {/* ドーパミンのダイヤル（右パネルの上） */}
                  <g transform="translate(1250,120) scale(0.8)" opacity={ap(a + 2.6, b + 0.4)}>
                    <circle r={86} fill="rgba(8,10,20,0.9)" stroke={C.key} strokeWidth={5} />
                    <path d={`M-60,40 A72,72 0 1 1 60,40`} stroke="rgba(243,236,224,0.25)" strokeWidth={10} fill="none" />
                    <g transform={`rotate(${120 - 240 * dial + Math.sin(t * 20) * 2 * (1 - dial)})`}>
                      <path d="M0,-64 L8,0 L-8,0 Z" fill={C.key} />
                    </g>
                    <circle r={9} fill={C.goldHi} />
                  </g>
                  <g opacity={same} transform={`translate(960,${520 + Math.sin(t * 2) * 6})`}>
                    <circle r={66} fill="rgba(255,217,138,0.15)" stroke={C.goldHi} strokeWidth={5} />
                    <rect x={-32} y={-18} width={64} height={10} rx={5} fill={C.goldHi} />
                    <rect x={-32} y={8} width={64} height={10} rx={5} fill={C.goldHi} />
                  </g>
                </Svg>
                <Label o={ap(a + 0.3, b + 0.2)} x={960} y={790} text="報酬系 ＝ 欲しいものに向かって行動を起こさせる領域" color={C.goldHi} size={36} font={SANS} />
                <BigNum o={ap(a + 3.0, b + 0.4)} x={1500} y={30} v={`最大 −${pct}`} unit="%" size={76} color={C.key} />
                <Chip o={r(b + 2.2, 0.4)} x={420} y={780} text="おいしい" color={C.goldHi} size={40} />
                <Chip o={r(b + 2.5, 0.4)} x={1340} y={780} text="おいしい" color={C.goldHi} size={40} />
                <Label o={same} x={960} y={610} text="変わらない" color={C.goldHi} size={36} />
              </>
            );
          })()}
        </Shot>

        {/* 214〜216：結論。ドーパミンは「欲しい」の側へ。別々に回る2組の歯車 */}
        <Shot t={t} w={win('214', '216')} enter="zoom" exit="flip" cam={[1.0, 1.06]}>
          {(() => {
            const a = S('214'), b = S('215');
            const fly = ramp(t, b + 1.2, b + 2.8);
            const gears = ramp(t, E('215') - 0.4, E('215') + 0.4);
            const box = (x: number, s: string, col: string, hit: number) => (
              <div style={{position: 'absolute', left: x - 200, top: 300, width: 400, height: 260, borderRadius: 30, border: `4px solid ${col}`, background: `rgba(8,10,20,0.85)`, boxShadow: `0 0 ${20 + 50 * hit}px ${col}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 96, color: col, opacity: r(b - 0.2, 0.5) * (1 - gears), transform: `scale(${1 + 0.06 * hit * Math.exp(-Math.max(0, t - b - 2.8) * 4)})`}}>
                {s}
              </div>
            );
            return (
              <>
                <div style={{position: 'absolute', left: 960, top: 120, transform: 'translateX(-50%)', opacity: ap(a - 0.2, b + 0.4), padding: '18px 60px', border: `3px solid ${C.goldHi}`, borderRadius: 8, fontFamily: SERIFB, fontSize: 52, color: C.goldHi, letterSpacing: 10}}>
                  結論
                </div>
                {box(560, '好き', PINK, 0)}
                {box(1360, '欲しい', C.key, fly)}
                <Svg>
                  <g transform={`translate(${960 + 590 * fly},${700 - 150 * fly}) rotate(${t * 90}) scale(${0.9 - 0.3 * fly})`} opacity={r(b + 0.6, 0.4) * (1 - gears)}>
                    <path d={'M60,0 L30,52 L-30,52 L-60,0 L-30,-52 L30,-52 Z'} fill="rgba(255,217,138,0.25)" stroke={C.goldHi} strokeWidth={5} />
                  </g>
                </Svg>
                <Label o={r(b + 0.6, 0.4) * (1 - gears)} x={960} y={790} text="ドーパミン" color={C.goldHi} size={40} font={SANS} />
                <Label o={r(b + 0.9, 0.4) * (1 - gears)} x={560} y={600} text="✕" color={C.dim} size={56} font={SANS} />
                <Svg>
                  <g opacity={gears}>
                    <g transform={`translate(520,460) rotate(${t * 40})`}><path d={gearD(150, 10)} fill="rgba(255,122,168,0.2)" stroke={PINK} strokeWidth={5} /><circle r={36} fill={PINK} /></g>
                    <g transform={`translate(720,640) rotate(${-t * 60 + 9})`}><path d={gearD(100, 7)} fill="rgba(255,122,168,0.2)" stroke={PINK} strokeWidth={5} /><circle r={24} fill={PINK} /></g>
                    <g transform={`translate(1400,460) rotate(${-t * 70})`}><path d={gearD(150, 10)} fill="rgba(255,122,46,0.2)" stroke={C.key} strokeWidth={5} /><circle r={36} fill={C.key} /></g>
                    <g transform={`translate(1200,640) rotate(${t * 105 + 12})`}><path d={gearD(100, 7)} fill="rgba(255,122,46,0.2)" stroke={C.key} strokeWidth={5} /><circle r={24} fill={C.key} /></g>
                    <line x1={960} y1={250} x2={960} y2={820} stroke="rgba(243,236,224,0.35)" strokeWidth={3} strokeDasharray="12 12" />
                  </g>
                </Svg>
                <Label o={gears} x={560} y={210} text="好き" color={PINK} size={60} />
                <Label o={gears} x={1360} y={210} text="欲しい" color={C.key} size={60} />
              </>
            );
          })()}
        </Shot>

        {/* 217：手に入らない相手（ガラスの箱の中のハート） */}
        <Shot t={t} w={win('217', '217')} enter="flip" exit="whipL" cam={[1.0, 1.1, 0, 40]}>
          {(() => {
            const a = S('217');
            return (
              <>
                <Svg>
                  <Person t={t} x={560} y={820} s={1.6} color={MAN} reach={r(a + 0.3, 0.6)} lean={8} />
                  <g transform={`translate(1180,${500 + Math.sin(t * 1.6) * 8})`}>
                    <rect x={-190} y={-190} width={380} height={380} rx={14} fill="rgba(127,216,255,0.07)" stroke="rgba(200,235,255,0.7)" strokeWidth={5} />
                    <path d="M-170,-170 L-90,-170 L-170,-90 Z" fill="rgba(255,255,255,0.12)" />
                    <g transform={`scale(${1 + 0.06 * Math.sin(t * 5)})`}><path d={heartD(200)} fill={PINK} style={{filter: `drop-shadow(0 0 20px ${PINK})`}} /></g>
                    <g transform="translate(0,230)">
                      <rect x={-40} y={-10} width={80} height={60} rx={8} fill={C.gold} />
                      <path d="M-24,-10 L-24,-34 A24,24 0 0 1 24,-34 L24,-10" stroke={C.gold} strokeWidth={9} fill="none" />
                    </g>
                  </g>
                </Svg>
                <Label o={r(a + 0.4, 0.5)} x={1180} y={120} text="手に入らない相手" color={PINK} size={50} />
                <Label o={r(a + 1.8, 0.5)} x={560} y={160} text="脳では、何が起きている？" color={C.goldHi} size={46} />
              </>
            );
          })()}
        </Shot>

        {/* 218：2010年 ラトガース大学。ふられたばかりの15人を MRI で */}
        <Shot t={t} w={win('218', '218')} enter="whipL" exit="zoom" cam={[1.02, 1.08, 0, -30]}>
          {(() => {
            const a = S('218');
            const n15 = cnt(a + 4.0, a + 6.4, 15);
            const slide = ramp(t, a + 7.0, a + 9.0);
            return (
              <>
                <BigNum o={r(a - 0.2, 0.5)} x={440} y={130} v={`${cnt(a, a + 1.2, 2010, 1960)}`} unit="年" size={150} />
                <Label o={r(a + 1.4, 0.5)} x={440} y={330} text="ラトガース大学（アメリカ）" size={38} font={SANS} />
                <Label o={r(a + 2.4, 0.5)} x={440} y={400} text="人類学者 ヘレン・フィッシャー" size={38} color={C.goldHi} font={SANS} />
                <Svg>
                  {Array.from({length: 15}, (_, i) => {
                    const on = i < n15 ? 1 : 0;
                    const x = 300 + (i % 5) * 60, y = 560 + Math.floor(i / 5) * 90;
                    return (
                      <g key={i} transform={`translate(${x},${y + Math.sin(t * 2 + i) * 3})`} opacity={0.15 + 0.85 * on}>
                        <circle cy={-22} r={14} fill={C.ink} />
                        <path d="M-20,22 Q-20,-4 0,-4 Q20,-4 20,22 Z" fill={C.ink} />
                        <path d={heartD(22)} fill={PINK} transform="translate(22,-30)" />
                        <path d="M22,-40 L18,-30 L25,-24" stroke="#0b1122" strokeWidth={3} fill="none" />
                      </g>
                    );
                  })}
                  {/* MRI 装置（輪と寝台） */}
                  <g transform="translate(1300,520)" opacity={r(a + 0.8, 0.6)}>
                    <ellipse cx={0} cy={0} rx={230} ry={250} fill="rgba(200,215,235,0.12)" stroke="rgba(220,230,245,0.75)" strokeWidth={8} />
                    <ellipse cx={0} cy={0} rx={120} ry={130} fill="#060912" stroke="rgba(127,216,255,0.6)" strokeWidth={5} />
                    {[0, 1, 2].map((i) => (
                      <ellipse key={i} cx={0} cy={0} rx={120 + ((t * 60 + i * 40) % 110)} ry={130 + ((t * 60 + i * 40) % 110)} fill="none" stroke={BLUE} strokeWidth={2} opacity={0.5 * (1 - ((t * 60 + i * 40) % 110) / 110)} />
                    ))}
                    <rect x={-420 + 300 * slide} y={70} width={520} height={30} rx={12} fill="rgba(220,230,245,0.8)" />
                    <g transform={`translate(${-380 + 300 * slide},58)`}>
                      <circle r={22} fill={C.ink} />
                      <rect x={20} y={-16} width={220} height={32} rx={14} fill={C.ink} />
                    </g>
                    <rect x={-300} y={250} width={600} height={30} rx={8} fill="rgba(200,215,235,0.3)" />
                  </g>
                </Svg>
                <BigNum o={r(a + 4.0, 0.4)} x={680} y={600} v={`${n15}`} unit="人" size={70} color={PINK} />
                <Label o={r(a + 4.2, 0.4)} x={440} y={470} text="ふられたばかり・まだ強く愛している" size={30} color={PINK} font={SANS} />
                <Label o={r(a + 7.4, 0.5)} x={1300} y={830} text="MRI で脳を調べる" size={40} color={BLUE} font={SANS} />
              </>
            );
          })()}
        </Shot>

        {/* 219〜222：脳の模式図。腹側被蓋野から報酬系が光り、ふられた人では渇望・依存に関わる領域まで赤が広がる */}
        <Shot t={t} w={win('219', '222')} enter="iris" exit="drop" cam={[1.0, 1.07, 0, 0, 0, -16]}>
          {(() => {
            const a = S('219'), b = S('220'), c = S('221');
            const photo = r(a + 0.2, 0.5) * (1 - ramp(t, b - 0.3, b + 0.2));
            const vta = ramp(t, a + 2.0, a + 2.8);
            const path = ramp(t, a + 3.2, a + 4.8);
            const happy = ap(b - 0.1, c + 0.2);
            const spread = ramp(t, c + 2.2, c + 4.4);
            const red = ramp(t, S('222') - 0.2, S('222') + 1.0);
            const BX = 760, BY = 470;
            const brain = (x: number, y: number, s: number, glowR: number, sp: number, id: string) => (
              <g transform={`translate(${x},${y}) scale(${s})`}>
                <path d="M-320,40 C-340,-150 -180,-280 10,-280 C200,-288 350,-160 338,20 C346,130 268,180 160,180 C120,240 50,252 0,216 C-70,240 -180,206 -240,146 C-300,134 -322,96 -320,40 Z"
                  fill={`rgba(255,122,168,${0.06 + 0.1 * red})`} stroke={PINK} strokeWidth={5} opacity={0.9} />
                <ellipse cx={230} cy={196} rx={90} ry={56} fill="rgba(255,122,168,0.06)" stroke={PINK} strokeWidth={4} opacity={0.7} />
                <path d="M40,160 C50,230 60,280 70,330" stroke={PINK} strokeWidth={26} strokeLinecap="round" opacity={0.35} fill="none" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <path key={i} d={`M${-250 + i * 120},${-200 + (i % 2) * 50} q36,50 0,100 q-36,50 0,100`} stroke={PINK} strokeWidth={3} fill="none" opacity={0.35} />
                ))}
                {/* 報酬系の経路（腹側被蓋野 → 前方） */}
                <path d="M40,100 C-20,60 -100,40 -170,10 C-210,-10 -240,-40 -260,-80" stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" fill="none" strokeDasharray={600} strokeDashoffset={600 * (1 - glowR)} style={{filter: `drop-shadow(0 0 14px ${C.goldHi})`}} />
                <circle cx={40} cy={100} r={22 + 6 * Math.sin(t * 6)} fill={C.goldHi} opacity={glowR > 0 ? 1 : vta} style={{filter: `drop-shadow(0 0 22px ${C.goldHi})`}} />
                {/* 渇望・依存に関わる領域へ広がる赤 */}
                {sp > 0 && [[-120, 70], [-230, -10], [-60, -60]].map(([px, py], i) => (
                  <g key={`${id}${i}`}>
                    {[0, 1].map((k) => {
                      const ph = ((t * 0.9 + k * 0.5 + i * 0.3) % 1);
                      return <circle key={k} cx={px} cy={py} r={20 + 90 * ph * sp} fill="none" stroke={C.crimsonHi} strokeWidth={4} opacity={(1 - ph) * sp} />;
                    })}
                    <circle cx={px} cy={py} r={30 * sp + 4 * Math.sin(t * 7 + i)} fill={C.crimsonHi} opacity={0.85 * sp} style={{filter: `drop-shadow(0 0 20px ${C.crimsonHi})`}} />
                  </g>
                ))}
              </g>
            );
            return (
              <>
                <Svg>
                  {brain(BX, BY, 1.0, path, spread, 'm')}
                  <g opacity={happy}>{brain(1560, 430, 0.5, 1, 0, 'h')}</g>
                  <path d={`M${BX + 40},${BY + 100} L${BX + 40},${BY + 330}`} stroke={C.goldHi} strokeWidth={2} opacity={vta * 0.7} />
                  <g opacity={photo} transform={`translate(1500,${440 + Math.sin(t * 1.6) * 8}) rotate(${4 + Math.sin(t) * 1.5})`}>
                    <rect x={-150} y={-190} width={300} height={380} rx={10} fill="rgba(243,236,224,0.92)" />
                    <rect x={-126} y={-166} width={252} height={290} fill="#2a2f45" />
                    <circle cx={0} cy={-60} r={50} fill={WOMAN} />
                    <path d="M-90,124 Q-90,10 0,10 Q90,10 90,124 Z" fill={WOMAN} />
                    <path d="M-50,-110 Q0,-140 52,-104 Q60,-50 30,-16" fill={WOMAN} />
                  </g>
                </Svg>
                <Label o={photo} x={1500} y={700} text="ふられた相手の写真" size={36} font={SANS} />
                <Label o={ap(a + 2.2, c + 1.6)} x={BX + 40} y={BY + 335} text="腹側被蓋野（ドーパミンを分泌する領域）" size={34} color={C.goldHi} font={SANS} />
                <Label o={ap(a + 4.0, c + 1.6)} x={BX - 260} y={BY - 210} text="報酬系" size={44} color={C.goldHi} />
                <Label o={happy} x={1560} y={210} text="幸せな恋をしている人" size={34} color={PINK} font={SANS} />
                <Label o={happy} x={1560} y={600} text="報酬系の反応は同じ" size={34} color={C.goldHi} font={SANS} />
                <Label o={r(c + 3.0, 0.5)} x={BX - 60} y={BY + 335} text="コカインへの渇望や依存に関わる領域まで" size={38} color={C.crimsonHi} font={SANS} />
                <Label o={ap(S('222') - 0.1, S('222') + 2.6)} x={1500} y={420} text="満たされている、ではない" size={44} color={C.dim} />
              </>
            );
          })()}
        </Shot>

        {/* 223〜226：追いかける時間。ストップウォッチは進むが、「好き」のハートは空のまま */}
        <Shot t={t} w={win('223', '226')} enter="drop" exit="blur" cam={[1.0, 1.05, 30, -30]}>
          {(() => {
            const a = S('223');
            const gap = 360 + 60 * Math.sin(t * 1.3);
            const manX = 1300 + 40 * Math.sin(t * 0.7);
            const emptyH = r(S('226') - 0.2, 0.5);
            const ang = (t - a) * 120;
            return (
              <>
                <Svg>
                  <path d={`M0,820 L1920,820`} stroke="rgba(243,236,224,0.25)" strokeWidth={3} />
                  {Array.from({length: 12}, (_, i) => <line key={i} x1={((i * 180 - t * 400) % 2160 + 2160) % 2160 - 120} y1={840} x2={((i * 180 - t * 400) % 2160 + 2160) % 2160 - 60} y2={840} stroke="rgba(243,236,224,0.25)" strokeWidth={3} />)}
                  <Person t={t} x={manX} y={810} s={1.5} color={MAN} run />
                  <Person t={t} x={manX - gap} y={810} s={1.5} color={WOMAN} female run ph={1.4} reach={0.8} />
                  <g transform={`translate(${manX - gap - 10},${430 + Math.sin(t * 8) * 6})`} opacity={r(a, 0.4)}>
                    <rect x={-80} y={-30} width={160} height={60} rx={30} fill="rgba(255,122,46,0.2)" stroke={C.key} strokeWidth={3} />
                    <text y={13} textAnchor="middle" fontFamily={SERIFB} fontSize={36} fill={C.key}>欲しい</text>
                  </g>
                  {/* ストップウォッチ */}
                  <g transform={`translate(420,330) scale(${1 + 0.03 * Math.sin(t * 8)})`} opacity={r(S('224') + 1.5, 0.5)}>
                    <circle r={150} fill="rgba(8,10,20,0.85)" stroke={C.goldHi} strokeWidth={6} />
                    <rect x={-22} y={-196} width={44} height={36} rx={8} fill={C.goldHi} />
                    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-130} x2={0} y2={-112} stroke={C.ink} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
                    <path d={`M0,0 L0,-120`} stroke={C.key} strokeWidth={6} strokeLinecap="round" transform={`rotate(${ang})`} />
                    <circle r={10} fill={C.goldHi} />
                  </g>
                  {/* 空のハート */}
                  <g transform={`translate(1500,${330 + Math.sin(t * 1.5) * 8})`} opacity={emptyH}>
                    <path d={heartD(220)} fill="none" stroke={PINK} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={t * 30} />
                    <path d="M-60,-60 L60,60 M60,-60 L-60,60" stroke={C.crimsonHi} strokeWidth={10} strokeLinecap="round" opacity={r(S('226') + 0.6, 0.3)} />
                  </g>
                </Svg>
                <Label o={ap(S('224') - 0.2, S('225') + 0.2)} x={960} y={140} text={<span><span style={{color: C.key}}>欲しい</span>　≠　<span style={{color: PINK}}>好き</span></span>} size={70} />
                <Label o={r(S('224') + 1.8, 0.5)} x={420} y={520} text="追いかける時間" color={C.goldHi} size={40} />
                <Label o={emptyH} x={1500} y={520} text="好きでいる気持ち" color={PINK} size={40} />
              </>
            );
          })()}
        </Shot>

        {/* 227〜230：研究の外（推論）。付き合い始め → 連絡が減る → 3か月で終わる */}
        <Shot t={t} w={win('227', '230')} enter="blur" exit="shrink" cam={[1.0, 1.04, 0, -20]}>
          {(() => {
            const a = S('227'), b = S('229');
            const prog = ramp(t, b - 0.2, b + 2.6);
            const months = cnt(b + 0.2, b + 2.6, 3);
            const X0 = 300, X1 = 1620, Y = 560;
            const msgs = [0.02, 0.06, 0.1, 0.14, 0.19, 0.25, 0.33, 0.44, 0.6, 0.8];
            const endHit = r(b + 2.6, 0.3);
            return (
              <>
                <div style={{position: 'absolute', left: 80, top: 60, padding: '14px 34px', border: `3px dashed ${BLUE}`, borderRadius: 14, fontFamily: SANS, fontSize: 36, color: BLUE, letterSpacing: 3, opacity: r(a - 0.2, 0.5), transform: `rotate(${-2 + Math.sin(t) * 0.6}deg)`}}>
                  ここから研究の外（推論）
                </div>
                <Svg>
                  <g opacity={ap(S('228') - 0.2, b + 0.2)}>
                    <Person t={t} x={860} y={720} s={1.5} color={MAN} />
                    <Person t={t} x={1060} y={720} s={1.5} color={WOMAN} female dir={-1} ph={0.7} />
                    <text x={960} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={C.ink}>追いかける理由がなくなったら？</text>
                  </g>
                  <g opacity={r(b - 0.3, 0.5)}>
                    <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * prog} y2={Y} stroke={C.goldHi} strokeWidth={6} />
                    <circle cx={X0} cy={Y} r={14} fill={C.goldHi} />
                    {msgs.map((m, i) => {
                      const p = r(b + m * 2.6 - 0.1, 0.3);
                      return (
                        <g key={i} transform={`translate(${X0 + (X1 - X0) * m},${Y - 110 + Math.sin(t * 2 + i) * 6})`} opacity={p * (i < 6 ? 1 : 0.5)}>
                          <rect x={-34} y={-24} width={68} height={48} rx={16} fill="rgba(125,255,176,0.85)" />
                          <path d="M-10,22 L-18,38 L4,22 Z" fill="rgba(125,255,176,0.85)" />
                        </g>
                      );
                    })}
                    <g transform={`translate(${X1},${Y})`} opacity={endHit}>
                      <path d="M-26,-60 L10,-10 L-14,10 L22,60" stroke={C.crimsonHi} strokeWidth={10} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.crimsonHi})`}} />
                    </g>
                  </g>
                </Svg>
                <Label o={r(b - 0.2, 0.4)} x={X0} y={Y + 40} text="付き合い始め" size={38} font={SANS} />
                <Label o={r(b - 0.2, 0.4)} x={X0 + 300} y={Y - 210} text="連絡" size={34} color={GREEN} font={SANS} />
                <BigNum o={r(b + 0.2, 0.4)} x={X1} y={Y + 40} v={`${months}`} unit="か月" size={80} color={C.crimsonHi} />
                <Chip o={r(S('230') + 0.3, 0.4)} x={700} y={760} text="あなたへの好意" mark="✕" color={PINK} size={38} />
                <Chip o={r(S('230') + 2.0, 0.4)} x={1260} y={760} text="あなたを手に入れたい" mark="✓" color={C.key} size={38} />
              </>
            );
          })()}
        </Shot>

        {/* 231〜232：磁石。振り向かせはするが、くっついたまま離さない道具ではない */}
        <Shot t={t} w={win('231', '232', 0.4, 0.6)} enter="zoom" exit="fade" cam={[1.06, 1.0]}>
          {(() => {
            const a = S('231'), b = S('232');
            const pull = ramp(t, a + 0.3, a + 1.6);
            const slip = ramp(t, b + 0.3, b + 2.2);
            const hx = 1400 - 420 * pull + 520 * slip;
            const hy = 500 + 260 * slip * slip;
            return (
              <>
                <Svg>
                  <g transform={`translate(620,500) rotate(${-90 + Math.sin(t * 3) * 3})`}>
                    <path d="M-120,-120 L-120,40 A120,120 0 0 0 120,40 L120,-120 L60,-120 L60,40 A60,60 0 0 1 -60,40 L-60,-120 Z" fill={C.crimson} stroke={C.crimsonHi} strokeWidth={4} />
                    <rect x={-120} y={-160} width={60} height={50} fill="#e8e8f0" />
                    <rect x={60} y={-160} width={60} height={50} fill="#e8e8f0" />
                  </g>
                  {[0, 1, 2].map((i) => (
                    <path key={i} d={`M${790 + ((t * 120 + i * 60) % 180)},${430} q20,70 0,140`} stroke={C.goldHi} strokeWidth={4} fill="none" opacity={(1 - slip) * 0.6 * (1 - ((t * 120 + i * 60) % 180) / 180)} />
                  ))}
                  <g transform={`translate(${hx},${hy}) rotate(${slip * 60})`}>
                    <path d={heartD(170)} fill={PINK} style={{filter: `drop-shadow(0 0 18px ${PINK})`}} />
                  </g>
                </Svg>
                <Chip o={r(a + 1.2, 0.4)} x={620} y={180} text="振り向かせる道具" mark="✓" color={GREEN} size={42} />
                <Chip o={r(b + 0.1, 0.4) * (1 - ramp(t, S('232') + 0.1, S('232') + 0.2))} x={1300} y={180} text="好きでいてもらう道具" mark="✕" color={C.crimsonHi} size={42} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 第3章 ===== */}
        {/* 301〜302：好意を全部ぶちまける → 足もとに落とし穴 */}
        <Shot t={t} w={[S('301') - 0.3, E('302') + 0.45]} enter="drop" exit="whipR" cam={[1.0, 1.06, 0, 0, 0, -20]}>
          {(() => {
            const a = S('301'), b = S('302');
            const tip = ramp(t, a + 1.2, a + 2.2);
            const pit = ramp(t, b + 0.1, b + 0.6);
            const fall = ramp(t, b + 0.5, b + 1.4);
            return (
              <>
                <Svg>
                  <ellipse cx={900} cy={830} rx={330 * pit} ry={60 * pit} fill="#000" stroke={C.crimsonHi} strokeWidth={pit > 0 ? 4 : 0} />
                  <g transform={`translate(0,${fall * 60})`} opacity={1 - fall * 0.4}>
                    <Person t={t} x={820} y={810} s={1.6} color={MAN} lean={-8 * tip} reach={tip} />
                    <g transform={`translate(950,480) rotate(${-120 * tip})`}>
                      <path d="M-70,-90 L70,-90 L50,60 L-50,60 Z" fill="rgba(217,179,106,0.3)" stroke={C.goldHi} strokeWidth={5} />
                      <text y={-10} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.goldHi} transform="rotate(0)">好意</text>
                    </g>
                  </g>
                  {scatter.map((h, i) => {
                    const p = r(a + 1.6 + i * 0.06, 0.6);
                    const x = 1000 + (h.x - 1000) * p, y = 400 + (h.y - 400) * p + Math.sin(t * 2 + h.ph) * 8;
                    return (
                      <g key={i} transform={`translate(${x},${y}) rotate(${h.rt}) scale(${h.s / 100})`} opacity={p * (1 - fall)}>
                        <path d={heartD(100)} fill={PINK} />
                      </g>
                    );
                  })}
                </Svg>
                <Label o={r(a + 0.2, 0.4) * (1 - pit)} x={960} y={110} text="駆け引きはやめて、好意を全部見せる" color={C.ink} size={50} />
              </>
            );
          })()}
        </Shot>

        {/* 303〜304：2007年 スピードデート。女性は座り、男性が4分ごとに回る */}
        <Shot t={t} w={win('303', '304')} enter="whipR" exit="flip" cam={[1.06, 1.0, 0, 0, 0, 0]}>
          {(() => {
            const a = S('303'), b = S('304');
            const N = 12, CX = 980, CY = 480;
            const step = (t - a) / 1.6;
            const rot = (Math.floor(step) + ramp(step - Math.floor(step), 0.6, 1.0)) * (Math.PI * 2 / N);
            const left = Math.max(0, 240 - (((t - b) * 120) % 241));
            const mm = Math.floor(left / 60), ss = Math.floor(left % 60);
            const show9 = cnt(b + 2.0, b + 3.2, 9);
            const show13 = cnt(b + 3.4, b + 4.4, 13, 9);
            const marks = ramp(t, b + 4.4, b + 5.6);
            return (
              <>
                <BigNum o={r(a - 0.2, 0.5)} x={260} y={120} v={`${cnt(a, a + 1.2, 2007, 1960)}`} unit="年" size={110} />
                <Label o={r(a + 1.2, 0.5)} x={260} y={290} text="ノースウェスタン大学など" size={32} font={SANS} />
                <Label o={r(a + 3.2, 0.5)} x={260} y={350} text="大学生のスピードデート" size={32} color={C.goldHi} font={SANS} />
                <Svg>
                  <g opacity={r(a + 0.4, 0.6)}>
                    <circle cx={CX} cy={CY} r={300} fill="none" stroke="rgba(243,236,224,0.15)" strokeWidth={60} />
                    {Array.from({length: N}, (_, i) => {
                      const an = (i / N) * Math.PI * 2;
                      const tx = CX + 300 * Math.cos(an), ty = CY + 300 * Math.sin(an);
                      const mx = CX + 400 * Math.cos(an + rot), my = CY + 400 * Math.sin(an + rot);
                      const chk = i < 13 && marks > 0 && (i * 7) % 5 !== 0;
                      return (
                        <g key={i}>
                          <rect x={tx - 26} y={ty - 26} width={52} height={52} rx={8} fill="rgba(217,179,106,0.35)" transform={`rotate(${(an * 180) / Math.PI},${tx},${ty})`} />
                          <circle cx={CX + 220 * Math.cos(an)} cy={CY + 220 * Math.sin(an) + Math.sin(t * 2 + i) * 3} r={26} fill={WOMAN} />
                          <circle cx={mx} cy={my} r={26} fill={MAN} />
                          {chk && <text x={mx} y={my - 36} textAnchor="middle" fontSize={30} fill={GREEN} opacity={marks}>✓</text>}
                        </g>
                      );
                    })}
                    <path d={`M${CX + 470},${CY - 60} A470,470 0 0 1 ${CX + 440},${CY + 160}`} stroke={C.goldHi} strokeWidth={5} fill="none" markerEnd="url(#arw7)" opacity={0.7} />
                    <defs>
                      <marker id="arw7" markerWidth={10} markerHeight={10} refX={5} refY={5} orient="auto">
                        <path d="M0,0 L10,5 L0,10 Z" fill={C.goldHi} />
                      </marker>
                    </defs>
                  </g>
                </Svg>
                <div style={{position: 'absolute', left: 1680, top: 150, transform: 'translateX(-50%)', opacity: r(b - 0.2, 0.4), textAlign: 'center'}}>
                  <div style={{fontFamily: SANS, fontSize: 30, color: C.dim}}>1人あたり</div>
                  <div style={{fontFamily: SERIF, fontSize: 100, color: C.goldHi, textShadow: `0 0 30px ${C.gold}`}}>{mm}:{String(ss).padStart(2, '0')}</div>
                  <div style={{fontFamily: SERIF, fontSize: 44, color: C.ink}}>4分間</div>
                </div>
                <BigNum o={r(b + 2.0, 0.4)} x={1680} y={520} v={b + 3.4 > t ? `${show9}` : `9〜${show13}`} unit="人" size={90} color={C.key} sub="次々に話す異性" />
                <Chip o={r(b + 4.4, 0.4)} x={980} y={830} text="「また会いたい」に印を付ける" color={GREEN} size={36} />
              </>
            );
          })()}
        </Shot>

        {/* 305：1晩で十数人 ≒ アプリで何人ともやり取り */}
        <Shot t={t} w={win('305', '305')} enter="flip" exit="whipL" cam={[1.0, 1.05]}>
          {(() => {
            const a = S('305');
            const sw = (t - a - 2.0) / 0.7;
            return (
              <>
                <Svg>
                  <g transform="translate(300,200)" opacity={r(a, 0.4)}>
                    <circle r={60} fill={C.goldHi} opacity={0.9} />
                    <circle cx={26} cy={-14} r={56} fill="#0b1122" />
                  </g>
                  {Array.from({length: 12}, (_, i) => (
                    <g key={i} opacity={r(a + 0.3 + i * 0.12, 0.3)}>
                      <Person t={t} x={180 + (i % 6) * 110} y={560 + Math.floor(i / 6) * 230} s={0.8} color={i % 2 ? WOMAN : MAN} female={i % 2 === 1} ph={i} />
                    </g>
                  ))}
                  <text x={960} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={120} fill={C.goldHi} opacity={r(a + 2.4, 0.4)}>≒</text>
                </Svg>
                <Label o={r(a + 0.2, 0.4)} x={500} y={130} text="1晩で十数人" size={50} color={C.goldHi} />
                <Phone x={1460} y={130} w={420} h={720} o={r(a + 2.2, 0.5)} title="マッチング">
                  <div style={{position: 'relative', height: 560}}>
                    {[0, 1, 2, 3].map((k) => {
                      const idx = Math.floor(Math.max(0, sw)) + k;
                      const fr = Math.max(0, sw) - Math.floor(Math.max(0, sw));
                      const out = k === 0 ? fr : 0;
                      return (
                        <div key={idx} style={{position: 'absolute', left: 20 + k * 6, top: 20 + k * 8, width: 320, height: 480, borderRadius: 22, background: idx % 2 ? 'linear-gradient(160deg,#3a2740,#1b1528)' : 'linear-gradient(160deg,#27344a,#151b2b)',
                          border: '2px solid rgba(243,236,224,0.3)', zIndex: 10 - k, transform: `translateX(${out * 420}px) rotate(${out * 20}deg)`, opacity: 1 - out}}>
                          <svg width={320} height={360} viewBox="-160 -180 320 360">
                            <circle cy={-40} r={70} fill={idx % 2 ? WOMAN : 'rgba(255,170,200,0.7)'} />
                            <path d="M-110,170 Q-110,50 0,50 Q110,50 110,170 Z" fill={idx % 2 ? WOMAN : 'rgba(255,170,200,0.7)'} />
                          </svg>
                          <div style={{fontFamily: SANS, fontSize: 30, color: C.ink, paddingLeft: 24}}>{['Aさん', 'Bさん', 'Cさん', 'Dさん', 'Eさん', 'Fさん', 'Gさん', 'Hさん'][idx % 8]}</div>
                        </div>
                      );
                    })}
                  </div>
                </Phone>
                <Label o={r(a + 3.0, 0.4)} x={1460} y={870} text="アプリでも、同じ状況" size={36} color={C.ink} font={SANS} />
              </>
            );
          })()}
        </Shot>

        {/* 306〜309：全員に「また会いたい」の判子 → 返ってこない。相手から見れば、自分あてではない */}
        <Shot t={t} w={win('306', '309')} enter="whipL" exit="zoomOut" cam={[1.0, 1.06, 0, 0, 0, -10]}>
          {(() => {
            const a = S('306'), b = S('307');
            const n = 8;
            const ret = ramp(t, b + 2.6, b + 3.6);
            const ghost = ramp(t, S('309') + 0.8, S('309') + 2.0);
            return (
              <>
                <div style={{position: 'absolute', left: 960, top: 380, transform: `translate(-50%,-50%) scale(${1 + 0.4 * (1 - r(a, 0.3))})`, opacity: ap(a - 0.1, b), fontFamily: SERIF, fontSize: 200, color: C.goldHi, textShadow: `0 0 40px ${C.gold}`}}>？！</div>
                {Array.from({length: n}, (_, i) => {
                  const at = b + 0.2 + i * 0.22;
                  const p = r(b - 0.2 + i * 0.05, 0.3);
                  const st = t >= at ? 1 : 0;
                  const pop = st ? 1 + 0.4 * Math.exp(-(t - at) * 10) : 1.5;
                  const back = i === 5;
                  return p > 0 ? (
                    <div key={i} style={{position: 'absolute', left: 170 + i * 215, top: 300 + Math.sin(t * 1.6 + i) * 6, width: 180, height: 250, borderRadius: 16, background: 'rgba(243,236,224,0.92)', opacity: p * (1 - ap(S('309') - 0.2, 1e9) * 0) , transform: `translateY(${(1 - p) * 60}px)`}}>
                      <svg width={180} height={140} viewBox="-90 -70 180 140">
                        <circle cy={-14} r={30} fill={i % 2 ? '#e58aa9' : '#d07898'} />
                        <path d="M-50,70 Q-50,20 0,20 Q50,20 50,70 Z" fill={i % 2 ? '#e58aa9' : '#d07898'} />
                      </svg>
                      {st > 0 && (
                        <div style={{position: 'absolute', left: 12, top: 140, width: 156, padding: '8px 0', border: `4px solid ${C.crimsonHi}`, borderRadius: 10, textAlign: 'center', fontFamily: SERIFB, fontSize: 22, whiteSpace: 'nowrap', color: C.crimsonHi, transform: `rotate(-8deg) scale(${pop})`, opacity: Math.min(1, 2 - pop)}}>
                          また会いたい
                        </div>
                      )}
                      {ret > 0 && (
                        <div style={{position: 'absolute', left: 90, top: -90 + 20 * (1 - ret), transform: 'translateX(-50%)', fontSize: 50, opacity: ret, color: back ? PINK : C.dim, fontFamily: SANS}}>{back ? '♥' : '・'}</div>
                      )}
                    </div>
                  ) : null;
                })}
                <Label o={r(b + 2.8, 0.5)} x={960} y={80} text="相手からは、あまり選ばれない" color={C.ink} size={48} />
                {ghost > 0 && (
                  <>
                    <div style={{position: 'absolute', left: 960, top: 630, transform: 'translateX(-50%)', opacity: ghost, display: 'flex', alignItems: 'center', gap: 30}}>
                      <svg width={130} height={180} viewBox="-65 -170 130 180">
                        <circle cy={-130} r={24} fill={WOMAN} />
                        <path d="M-34,0 L-20,-100 L20,-100 L34,0 Z" fill={WOMAN} />
                      </svg>
                      <div style={{padding: '16px 34px', borderRadius: 60, border: `2.5px dashed ${PINK}`, background: 'rgba(10,14,28,0.9)', fontFamily: SERIFB, fontSize: 40, color: C.ink}}>
                        誰にでも言ってる。<span style={{color: PINK}}>私あてじゃない</span>
                      </div>
                    </div>
                  </>
                )}
              </>
            );
          })()}
        </Shot>

        {/* 310〜311：1人を選ぶとき、好意は返ってくる。ばらまいた好意は壁で跳ね返る */}
        <Shot t={t} w={win('310', '311')} enter="iris" exit="whipR" cam={[1.02, 1.1, 0, -40]}>
          {(() => {
            const a = S('310'), b = S('311');
            const go = ramp(t, a + 1.5, a + 2.8);
            const back = ramp(t, a + 3.4, a + 4.8);
            const scat = ap(b - 0.2, E('311') + 0.6);
            return (
              <>
                <Svg>
                  <defs>
                    <radialGradient id="spot7">
                      <stop offset="0" stopColor="rgba(255,217,138,0.35)" />
                      <stop offset="1" stopColor="rgba(255,217,138,0)" />
                    </radialGradient>
                  </defs>
                  <g opacity={1 - scat}>
                    <ellipse cx={1340} cy={760} rx={260} ry={70} fill="url(#spot7)" opacity={r(a, 0.6)} />
                    <path d="M1240,0 L1440,0 L1600,760 L1080,760 Z" fill="url(#spot7)" opacity={0.6 * r(a, 0.6)} />
                    <Person t={t} x={520} y={780} s={1.6} color={MAN} />
                    {[0, 1, 2, 3].map((i) => (
                      <Person key={i} t={t} x={1000 + i * 230 - (i > 1 ? -100 : 0)} y={780} s={1.2} color={i === 1 ? WOMAN : 'rgba(255,150,185,0.3)'} female dir={-1} ph={i} />
                    ))}
                    <g transform={`translate(${620 + (1230 - 620) * go - (1230 - 620) * back},${420 - 140 * Math.sin(Math.PI * (go - back))})`} opacity={go > 0 ? 1 : 0}>
                      <path d={heartD(110)} fill={back > 0 ? C.goldHi : PINK} style={{filter: `drop-shadow(0 0 20px ${back > 0 ? C.goldHi : PINK})`}} />
                    </g>
                  </g>
                  <g opacity={scat}>
                    <rect x={1300} y={160} width={40} height={640} fill="rgba(243,236,224,0.4)" />
                    {Array.from({length: 7}, (_, i) => {
                      const ph = ((t - b) * 0.8 + i / 7) % 1;
                      const xx = ph < 0.6 ? 500 + (1280 - 500) * (ph / 0.6) : 1280 - 500 * ((ph - 0.6) / 0.4);
                      return <path key={i} d={heartD(60)} fill={PINK} opacity={ph < 0.6 ? 0.9 : 0.9 * (1 - (ph - 0.6) / 0.4)} transform={`translate(${xx},${220 + i * 85}) rotate(${ph * 200})`} />;
                    })}
                    <Person t={t} x={380} y={780} s={1.4} color={MAN} wave={1} />
                  </g>
                </Svg>
                <Label o={r(a + 0.6, 0.4) * (1 - scat)} x={1340} y={110} text="ほかの相手より、特に惹かれた" color={C.goldHi} size={42} />
                <Label o={r(a + 4.0, 0.4) * (1 - scat)} x={900} y={860} text="きちんと返ってきた" color={C.goldHi} size={40} font={SANS} />
                <Label o={scat} x={960} y={90} text="誰にでも向ける好意は、届かない" color={C.ink} size={48} />
              </>
            );
          })()}
        </Shot>

        {/* 312 は強調テロップ（背景にスポットライトのハート） */}
        <Shot t={t} w={win('312', '312')} enter="punch" exit="whipR" cam={[1.0, 1.1]}>
          <Svg>
            <g transform={`translate(960,470) scale(${1 + 0.05 * Math.sin(t * 5)})`}>
              <path d={heartD(420)} fill={C.goldHi} opacity={0.6} style={{filter: `drop-shadow(0 0 40px ${C.goldHi})`}} />
            </g>
          </Svg>
        </Shot>

        {/* 313〜317：1973年。3人の女性のカード（誰にでも／誰にも／自分にだけ） */}
        <Shot t={t} w={win('313', '317')} enter="whipR" exit="blur" cam={[1.0, 1.04, 0, 0, 10, -10]}>
          {(() => {
            const a = S('313'), b = S('314');
            const yr = cnt(a + 0.2, b + 0.8, 1973, 2007);
            const cardsIn = (i: number) => r(b + 1.4 + i * 0.3, 0.5);
            const focus = [ramp(t, S('315') - 0.1, S('315') + 0.4), ramp(t, S('316') - 0.1, S('316') + 0.4), ramp(t, S('317') - 0.1, S('317') + 0.4)];
            const cur = focus[2] > 0 ? 2 : focus[1] > 0 ? 1 : focus[0] > 0 ? 0 : -1;
            const cards = [
              {h: '誰にでもなびく', c: 'ありがたみがない', col: GRAY},
              {h: '誰にもなびかない', c: '近づく気が起きない', col: BLUE},
              {h: '自分にだけなびく', c: 'いちばん望ましい', col: C.goldHi},
            ];
            return (
              <>
                <BigNum o={ap(a - 0.2, S('315') - 0.1)} x={960} y={300 - 230 * ramp(t, b + 1.0, b + 1.8)} v={`${yr}`} unit="年" size={b + 1.0 > t ? 180 : 180 - 90 * ramp(t, b + 1.0, b + 1.8)} sub={b > t ? '半世紀前' : undefined} />
                {cards.map((cd, i) => {
                  const on = cur === i ? 1 : 0;
                  const seen = focus[i];
                  const x = 360 + i * 600;
                  return cardsIn(i) > 0 ? (
                    <div key={i} style={{position: 'absolute', left: x - 240, top: 250 + Math.sin(t * 1.4 + i) * 6, width: 480, height: 560, borderRadius: 26, border: `4px solid ${seen ? cd.col : 'rgba(243,236,224,0.3)'}`, background: 'rgba(8,10,20,0.85)',
                      opacity: cardsIn(i) * (cur >= 0 && !on ? 0.55 : 1), transform: `translateY(${(1 - cardsIn(i)) * 80}px) scale(${1 + 0.05 * on})`, boxShadow: on ? `0 0 40px ${cd.col}88` : undefined}}>
                      <svg width={480} height={330} viewBox="-240 -170 480 330">
                        <circle cx={0} cy={-90} r={36} fill={WOMAN} />
                        <path d="M-46,40 L-26,-56 L26,-56 L46,40 Z" fill={WOMAN} />
                        {i === 0 && seen > 0 && Array.from({length: 6}, (_, k) => {
                          const an = (k / 6) * Math.PI * 2 + t * 0.4;
                          const p = ((t * 0.8 + k / 6) % 1);
                          return (
                            <g key={k}>
                              <circle cx={170 * Math.cos(an)} cy={-20 + 110 * Math.sin(an)} r={16} fill={MAN} opacity={0.7} />
                              <path d={heartD(26)} fill={PINK} transform={`translate(${170 * Math.cos(an) * p},${-40 + 110 * Math.sin(an) * p})`} opacity={1 - p} />
                            </g>
                          );
                        })}
                        {i === 1 && seen > 0 && (
                          <g>
                            <rect x={-120} y={-150} width={240} height={210} rx={10} fill="rgba(127,216,255,0.12)" stroke={BLUE} strokeWidth={4} />
                            {Array.from({length: 4}, (_, k) => <circle key={k} cx={-190 + (k % 2) * 380} cy={-80 + Math.floor(k / 2) * 100} r={16} fill={MAN} opacity={0.6} />)}
                            {[0, 1, 2].map((k) => <path key={k} d="M0,-10 L0,10 M-9,-5 L9,5 M-9,5 L9,-5" stroke={BLUE} strokeWidth={3} transform={`translate(${-80 + k * 80},${-160 + ((t * 30 + k * 40) % 220)})`} />)}
                          </g>
                        )}
                        {i === 2 && seen > 0 && (
                          <g>
                            <circle cx={0} cy={120} r={20} fill={MAN} />
                            <text x={0} y={160} textAnchor="middle" fontFamily={SANS} fontSize={24} fill={C.goldHi}>自分</text>
                            {[-170, 170].map((xx) => <circle key={xx} cx={xx} cy={-30} r={16} fill={MAN} opacity={0.35} />)}
                            <path d={heartD(40)} fill={PINK} transform={`translate(0,${-20 + 120 * ((t * 0.7) % 1)})`} opacity={1 - ((t * 0.7) % 1) * 0.6} />
                            <path d="M-36,-196 L-22,-170 L0,-200 L22,-170 L36,-196 L30,-160 L-30,-160 Z" fill={C.goldHi} opacity={seen} />
                          </g>
                        )}
                      </svg>
                      <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: C.ink}}>{cd.h}</div>
                      <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 32, color: cd.col, marginTop: 20, opacity: seen}}>{cd.c}</div>
                    </div>
                  ) : null;
                })}
                <Label o={ap(b + 1.0, S('315') - 0.2)} x={960} y={850} text="男性が、女性を評価する" size={36} font={SANS} />
              </>
            );
          })()}
        </Shot>

        {/* 318〜319：天秤。好意の「量」より、自分に向いている「向き」 */}
        <Shot t={t} w={win('318', '319')} enter="rise" exit="iris" cam={[1.0, 1.06]}>
          {(() => {
            const a = S('318');
            const tilt = -10 * ramp(t, a + 0.6, a + 1.8);
            return (
              <>
                <Svg>
                  <g transform="translate(960,300)">
                    <path d="M-20,0 L20,0 L50,520 L-50,520 Z" fill="rgba(217,179,106,0.5)" />
                    <g transform={`rotate(${tilt + Math.sin(t * 2) * 1})`}>
                      <rect x={-460} y={-10} width={920} height={20} rx={10} fill={C.goldHi} />
                      <g transform="translate(-420,0)">
                        <line x1={0} y1={0} x2={-80} y2={200} stroke={C.gold} strokeWidth={3} />
                        <line x1={0} y1={0} x2={80} y2={200} stroke={C.gold} strokeWidth={3} />
                        <path d="M-120,200 L120,200 Q100,250 0,250 Q-100,250 -120,200 Z" fill="rgba(217,179,106,0.4)" />
                        {Array.from({length: 9}, (_, i) => <path key={i} d={heartD(48)} fill="rgba(255,122,168,0.55)" transform={`translate(${-80 + (i % 4) * 52 + (Math.floor(i / 4) % 2) * 26},${182 - Math.floor(i / 4) * 34})`} />)}
                      </g>
                      <g transform="translate(420,0)">
                        <line x1={0} y1={0} x2={-80} y2={200} stroke={C.gold} strokeWidth={3} />
                        <line x1={0} y1={0} x2={80} y2={200} stroke={C.gold} strokeWidth={3} />
                        <path d="M-120,200 L120,200 Q100,250 0,250 Q-100,250 -120,200 Z" fill="rgba(217,179,106,0.4)" />
                        <g transform={`translate(0,${150}) scale(${1 + 0.08 * Math.sin(t * 5)})`}>
                          <path d={heartD(90)} fill={PINK} style={{filter: `drop-shadow(0 0 16px ${PINK})`}} />
                        </g>
                        <path d="M0,40 L0,90 M-16,74 L0,92 L16,74" stroke={C.goldHi} strokeWidth={5} fill="none" />
                      </g>
                    </g>
                  </g>
                </Svg>
                <Label o={r(a + 0.2, 0.4)} x={540} y={140} text="好意の量" color={C.dim} size={50} />
                <Label o={r(a + 1.0, 0.4)} x={1380} y={140} text="自分に向いている" color={C.goldHi} size={50} />
              </>
            );
          })()}
        </Shot>

        {/* 320〜325：1回目の食事のあとの LINE。コピペの一文。名前も中身もない */}
        <Shot t={t} w={[S('320') - 0.4, duration]} enter="punch" exit="none" cam={[1.0, 1.05, 0, 0, 0, -10]}>
          {(() => {
            const a = S('320'), b = S('321'), c = S('322'), d = S('323'), e = S('324'), g = S('325');
            const msg = '今日は本当に楽しかったです。また絶対会いたいです';
            const typed = Math.floor(msg.length * cl((t - b) / 2.0));
            const stamp = t >= c + 3.0 ? 1 : 0;
            const sp = stamp ? 1 + 0.5 * Math.exp(-(t - c - 3.0) * 10) : 0;
            const copies = ap(c + 3.4, d + 0.1);
            const slot = r(g - 0.1, 0.5);
            return (
              <>
                <Phone x={560} y={110} w={460} h={780} title="LINE" rot={Math.sin(t * 0.8) * 1}>
                  <div style={{fontFamily: SANS, fontSize: 24, color: C.dim, textAlign: 'center', marginBottom: 18}}>1回目の食事のあと</div>
                  {typed > 0 && (
                    <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                      <div style={{maxWidth: '90%', padding: '18px 24px', borderRadius: 26, borderTopRightRadius: 6, background: 'rgba(125,255,176,0.92)', color: '#10131c', fontFamily: SANS, fontSize: 36, lineHeight: 1.5}}>
                        {slot > 0 && <span style={{display: 'inline-block', minWidth: 160, borderBottom: `4px dashed ${C.crimson}`, marginRight: 6, opacity: slot, color: C.crimson}}>　</span>}
                        {msg.slice(0, typed)}
                        {typed < msg.length && <span style={{opacity: Math.sin(t * 12) > 0 ? 1 : 0}}>｜</span>}
                      </div>
                    </div>
                  )}
                  <div style={{fontFamily: SANS, fontSize: 22, color: C.dim, textAlign: 'right', marginTop: 8, opacity: typed >= msg.length ? 1 : 0}}>既読</div>
                </Phone>
                {stamp > 0 && (
                  <div style={{position: 'absolute', left: 560, top: 640, transform: `translate(-50%,-50%) rotate(-12deg) scale(${sp})`, opacity: Math.min(1, 2 - sp), padding: '10px 44px', border: `8px solid ${C.crimsonHi}`, borderRadius: 16, fontFamily: SERIF, fontSize: 84, color: C.crimsonHi, letterSpacing: 10, boxShadow: '0 0 30px rgba(255,59,85,0.4)'}}>
                    コピペ
                  </div>
                )}
                <Chip o={ap(c - 0.1, c + 3.2)} x={1350} y={300} text="好意は、はっきり伝わる" mark="✓" color={GREEN} size={40} />
                {copies > 0 && (
                  <Svg>
                    {[0, 1, 2, 3, 4].map((i) => {
                      const p = r(c + 3.5 + i * 0.15, 0.4);
                      const x = 1060 + i * 170, y = 470 + (i % 2) * 120;
                      return (
                        <g key={i} opacity={copies * p} transform={`translate(${x},${y + Math.sin(t * 2 + i) * 6})`}>
                          <rect x={-54} y={-90} width={108} height={180} rx={18} fill="rgba(15,22,40,0.95)" stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
                          <rect x={-40} y={-40} width={80} height={36} rx={10} fill="rgba(125,255,176,0.85)" />
                          <circle cx={0} cy={140} r={18} fill={WOMAN} />
                          <path d="M-22,200 L-12,160 L12,160 L22,200 Z" fill={WOMAN} />
                        </g>
                      );
                    })}
                  </Svg>
                )}
                <Label o={copies} x={1400} y={250} text="どの女性にでも送れる" color={C.ink} size={44} />
                {(() => {
                  const o = r(d + 0.2, 0.4);
                  if (o <= 0) return null;
                  const rows: [string, number][] = [['彼女の名前', d + 0.6], ['彼女と話した中身', d + 1.8]];
                  return (
                    <div style={{position: 'absolute', left: 1050, top: 230, opacity: o}}>
                      {rows.map(([s, at], i) => (
                        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 34, fontFamily: SERIFB, fontSize: 52, color: C.ink, opacity: r(at - 0.3, 0.3)}}>
                          <span style={{width: 70, height: 70, borderRadius: 12, border: `4px solid ${C.crimsonHi}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C.crimsonHi, fontFamily: SANS, fontSize: 50,
                            transform: `scale(${1 + 0.4 * Math.exp(-Math.max(0, t - at) * 8)})`}}>{t >= at ? '✕' : ''}</span>
                          {s}
                        </div>
                      ))}
                      <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 40, fontFamily: SERIFB, fontSize: 46, color: C.dim, opacity: r(e - 0.1, 0.4)}}>
                        <span style={{textDecoration: `line-through ${C.crimsonHi} 5px`}}>好意を見せすぎた</span>
                        <span style={{fontFamily: SANS, fontSize: 34}}>← 問題はここではない</span>
                      </div>
                    </div>
                  );
                })()}
              </>
            );
          })()}
        </Shot>
      </AbsoluteFill>

      {/* 山場の光 */}
      <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.22 * flash, pointerEvents: 'none'}} />

      {/* 強調テロップ（型を変える。動かさない） */}
      {TT.map((x) => (
        <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />
      ))}

      <Subs t={t} subs={subs} telops={telops} />
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.4), ramp(t, duration - 0.6, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu7B: React.FC<Body7BProps> = (p) => <Body7B {...p} />;
