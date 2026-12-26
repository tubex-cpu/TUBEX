// 恋と欲の化学 rikutsu-007「曖昧な好意」パートC（第4章・第5章・第6章・結び・エンドカード）。
// 社長 2026-12-07「動画制作して」（台本 v3.1、03_script_narration.txt 140〜231行目）。006 の指示「動画のアニメーションは毎回同じで見ている人が単調と感じないように最高のエンタメ作品に仕上げて」も守る。
// 文ごとの時間は episodes/rikutsu-007-vague-interest/video/partC_timeline.json。
// 006 と違う発想で作る：会話の枝分かれ・スピードデートの席・応答性の三角・予想と結果のめくり・コピー機・アプリの候補一覧・消えるカード・
// コピペ検出の走査線・メタ分析の点の集まり・強さのはしご・LINE のチェックリスト・不安の壁・3段階の道のり・1文字ずつ打つ LINE。
// 章の扉も 006（心電図）と変え、大きな章番号と光の帯で題を開く。強調テロップは型（札・判子・警告・問い・明朝・吹き出し）を続けて同じにしない。
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。画面の数字は台本と 01_research.md（V08・V09）にあるものだけ（2017年・3つの研究・2018年・309・5,422人）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body7CProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const PINK = '#ff7aa8';
const BLUE = '#7fd8ff';
const GREEN = '#7dffb0';
const VIOLET = '#b9a4ff';
const MAN = '#cfd8ea';
const WOMAN = '#f3c9c2';
const GRAY = 'rgba(150,160,185,0.85)';

// ---------- 場面の入り方・出方とカメラ ----------
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
const SAFE = 0.88;
const Shot: React.FC<{t: number; w: readonly [number, number]; enter?: Enter; exit?: Exit; cam?: [number, number, number?, number?, number?, number?]; children: React.ReactNode}> = ({t, w, enter = 'fade', exit = 'fade', cam = [1, 1.04], children}) => {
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
      {/* 字幕の安全域：絵と図の文字を全体に少し縮めて上へ寄せ、下の字幕と重ならないようにする（社長 2026-12-07「字幕とテロップ被りがあったためそこだけ修正して」） */}
      <AbsoluteFill style={{transform: `scale(${SAFE})`, transformOrigin: '50% 0%'}}>
        <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${z})`}}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 小さな部品 ----------
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {children}
  </svg>
);

/** 全身の人（呼吸・首・まばたき。walk で歩く、talk で口元が動く） */
const Fig: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; walk?: number; ph?: number; o?: number; dir?: 1 | -1; lean?: number; droop?: number; talk?: number; wave?: number}> = ({
  t, x, y, s = 1, color, female, walk = 0, ph = 0, o = 1, dir = 1, lean = 0, droop = 0, talk = 0, wave = 0,
}) => {
  const a = Math.sin(t * 4.2 + ph) * walk;
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4 * walk + Math.sin(t * 1.7 + ph) * 2.2;
  const nod = Math.sin(t * 0.9 + ph * 2) * 4 + droop * 18 + talk * Math.sin(t * 7 + ph) * 4;
  const blink = (t + ph) % 3.4 < 0.12 ? 0.1 : 1;
  const arm = wave > 0 ? -130 + 20 * Math.sin(t * 7 + ph) : -a * 18 + Math.sin(t * 1.3 + ph) * 3 + talk * Math.sin(t * 3 + ph) * 14;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${a * 22},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} /></g>
      <g transform={`rotate(${-a * 22},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} /></g>
      <g transform={`rotate(${lean * 14},0,-60)`}>
        {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
        <g transform={`rotate(${nod + lean * 8},0,-150)`}>
          <circle cx={4} cy={-168} r={22} fill={color} />
          {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
          <ellipse cx={14} cy={-170} rx={3} ry={4 * blink} fill="#1a1426" />
          {talk > 0 && <ellipse cx={18} cy={-156} rx={4} ry={1 + 3 * Math.abs(Math.sin(t * 11 + ph)) * talk} fill="#1a1426" />}
        </g>
        <g transform={`rotate(${arm},0,-130)`}><rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} /></g>
      </g>
    </g>
  );
};

const heartD = (s: number) =>
  `M0,${s * 0.42} C${-s * 0.66},${s * 0.02} ${-s * 0.58},${-s * 0.56} 0,${-s * 0.2} C${s * 0.58},${-s * 0.56} ${s * 0.66},${s * 0.02} 0,${s * 0.42} Z`;

/** 枠付きの札（x は中心） */
const Tag: React.FC<{x: number; y: number; o: number; text: React.ReactNode; color?: string; size?: number; strike?: number; mark?: '✓' | '✕' | ''; font?: string}> = ({x, y, o, text, color = C.gold, size = 34, strike = 0, mark = '', font = SERIFB}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap'}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: font, fontSize: size, color: C.ink, letterSpacing: 3, padding: '10px 26px', border: `2px solid ${color}`, borderRadius: 8, background: 'rgba(8,10,20,0.78)'}}>
        {mark && <span style={{color: mark === '✓' ? GREEN : C.crimsonHi, marginRight: 14}}>{mark}</span>}
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );

const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3}}>{text}</div>
  );

/** 吹き出し（x は中心） */
const Bubble: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; tail?: 'l' | 'r' | 'c' | 'none'; dim?: number}> = ({o, x, y, text, size = 44, color = C.gold, tail = 'c', dim = 0}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 16}px) scale(${0.85 + 0.15 * o})`, opacity: o * (1 - 0.6 * dim), whiteSpace: 'nowrap', textAlign: 'center', padding: '16px 32px',
      borderRadius: 22, background: 'rgba(10,14,28,0.9)', border: `2.5px solid ${color}`, fontFamily: SERIFB, fontSize: size, color: C.ink, lineHeight: 1.35, boxShadow: `0 0 26px ${color}44`}}>
      {text}
      {tail !== 'none' && (
        <div style={{position: 'absolute', bottom: -14, left: tail === 'l' ? '22%' : tail === 'r' ? '78%' : '50%', width: 24, height: 24, marginLeft: -12, background: 'rgb(10,14,28)', borderRight: `2.5px solid ${color}`, borderBottom: `2.5px solid ${color}`, transform: 'rotate(45deg)'}} />
      )}
    </div>
  );
};

/** スマホ（x は中心、y は上端） */
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; title?: string; tilt?: number; children?: React.ReactNode}> = ({x, y, w = 460, h = 800, o = 1, title, tilt = 0, children}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '4px solid rgba(243,236,224,0.6)', background: 'linear-gradient(170deg, #141c34, #070a14)',
      boxShadow: '0 0 60px rgba(127,216,255,0.18)', overflow: 'hidden', transform: tilt ? `perspective(1600px) rotateY(${tilt}deg)` : undefined}}>
      <div style={{width: 120, height: 22, borderRadius: 11, background: '#000', margin: '14px auto 0'}} />
      {title && <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.dim, marginTop: 10, letterSpacing: 2, borderBottom: '1px solid rgba(243,236,224,0.15)', paddingBottom: 12}}>{title}</div>}
      <div style={{padding: '22px 26px'}}>{children}</div>
    </div>
  );

/** LINE の吹き出し（l＝相手、r＝自分） */
const Msg: React.FC<{o: number; side: 'l' | 'r'; text: React.ReactNode; size?: number; read?: number; strike?: number; glow?: string}> = ({o, side, text, size = 32, read = 0, strike = 0, glow}) =>
  o <= 0 ? null : (
    <div style={{display: 'flex', justifyContent: side === 'l' ? 'flex-start' : 'flex-end', alignItems: 'flex-end', gap: 10, marginBottom: 18, opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>
      {side === 'r' && read > 0 && <span style={{fontFamily: SANS, fontSize: 22, color: C.dim, opacity: read}}>既読</span>}
      <div style={{position: 'relative', maxWidth: '86%', padding: '16px 22px', borderRadius: 26, borderTopLeftRadius: side === 'l' ? 6 : 26, borderTopRightRadius: side === 'r' ? 6 : 26,
        background: side === 'l' ? 'rgba(243,236,224,0.93)' : 'rgba(125,255,176,0.9)', color: '#10131c', fontFamily: SANS, fontSize: size, lineHeight: 1.5, boxShadow: glow ? `0 0 30px ${glow}` : undefined}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 12, top: '50%', height: 5, width: `calc(${strike * 100}% - 24px)`, background: C.crimsonHi}} />}
      </div>
      {side === 'l' && read > 0 && <span style={{fontFamily: SANS, fontSize: 22, color: C.dim, opacity: read}}>既読</span>}
    </div>
  );

/** 1日に送る数を決めている人：時計と「1日3通」 */
const IconBox: React.FC<{t: number}> = ({t}) => (
  <svg width={520} height={260} style={{overflow: 'visible'}}>
    <g transform="translate(110,120)">
      <circle r={90} fill="none" stroke={BLUE} strokeWidth={7} />
      <line x1={0} y1={0} x2={0} y2={-62} stroke={BLUE} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 40})`} />
      <line x1={0} y1={0} x2={40} y2={0} stroke={BLUE} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 4})`} />
    </g>
    {[0, 1, 2].map((i) => <rect key={i} x={260} y={40 + i * 66} width={220} height={46} rx={23} fill="rgba(243,236,224,0.85)" />)}
  </svg>
);
/** 内側の話が始まった瞬間に、胸元にともる光 */
const Heart2: React.FC<{t: number; o: number}> = ({t, o}) =>
  o <= 0 ? null : (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <path transform={`translate(960,${790 - 6 * Math.sin(t * 3)}) scale(${1.3 + 0.12 * Math.sin(t * 5)})`} d={heartD(60)} fill={PINK} opacity={o} style={{filter: `drop-shadow(0 0 ${20 + 10 * Math.sin(t * 4)}px ${PINK})`}} />
    </svg>
  );

// ---------- 自作アイコン ----------
const IconEar: React.FC<{c: string}> = ({c}) => (
  <g fill="none" stroke={c} strokeWidth={9} strokeLinecap="round">
    <path d="M-30,30 C-50,-10 -40,-60 0,-62 C40,-62 52,-20 34,8 C22,26 6,26 6,46 C6,62 -14,66 -22,52" />
    <path d="M-10,-6 C-10,-30 22,-30 20,-6 C18,6 4,8 4,20" />
  </g>
);
const IconBulb: React.FC<{c: string; on: number}> = ({c, on}) => (
  <g>
    <circle cx={0} cy={-14} r={60} fill={c} opacity={0.18 * on} />
    <path d="M-34,-18 C-34,-60 34,-60 34,-18 C34,6 16,16 16,34 L-16,34 C-16,16 -34,6 -34,-18 Z" fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-14,48 L14,48 M-10,60 L10,60" stroke={c} strokeWidth={8} strokeLinecap="round" />
  </g>
);
const IconHands: React.FC<{c: string}> = ({c}) => (
  <g fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-62,-6 L-40,40 Q-30,56 -8,56 L8,56 Q30,56 40,40 L62,-6" />
    <path d={heartD(56)} transform="translate(0,-18)" fill={c} stroke="none" />
  </g>
);
const IconClock: React.FC<{c: string; t: number; spin?: number}> = ({c, t, spin = 1}) => (
  <g>
    <circle r={52} fill="rgba(8,10,20,0.7)" stroke={c} strokeWidth={7} />
    <path d="M0,0 L0,-36" stroke={c} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 40 * spin})`} />
    <path d="M0,0 L24,0" stroke={c} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 6 * spin})`} />
  </g>
);

// ---------- 章の扉（大きな章番号と、光の帯で題が開く） ----------
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; num: string; title: string; size?: number; color: string}> = ({t, a, b, no, num, title, size = 74, color}) => {
  const o = fadeWin(t, a, b, 0.4);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.6), wipe = ramp(t, a + 0.35, a + 1.5), ln = ramp(t, a + 0.9, a + 2.0);
  const drift = (t - a) * 18;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 50% at 50% 46%, ${color}26 0%, transparent 70%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: SERIF, fontSize: 520, lineHeight: 1, color: 'transparent', WebkitTextStroke: `3px ${color}`, opacity: 0.22 * p1, transform: `translateX(${(1 - p1) * -160 + drift}px)`, letterSpacing: 30}}>{num}</div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{textAlign: 'center', marginTop: -70}}>
          <div style={{fontFamily: SANS, fontSize: 36, letterSpacing: 18, color, opacity: p1, transform: `translateY(${(1 - p1) * -20}px)`}}>{no}</div>
          <div style={{position: 'relative', marginTop: 34, display: 'inline-block'}}>
            <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 5, whiteSpace: 'nowrap', clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`, textShadow: `0 0 28px ${color}55`}}>{title}</div>
            {wipe > 0 && wipe < 1 && <div style={{position: 'absolute', top: -20, bottom: -20, left: `${wipe * 100}%`, width: 10, marginLeft: -5, background: color, boxShadow: `0 0 40px 12px ${color}`, opacity: 0.9}} />}
            <div style={{height: 4, marginTop: 26, width: `${ln * 100}%`, background: `linear-gradient(90deg, transparent, ${color}, transparent)`}} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 強調テロップ（型を変える。暗い帯・黒枠なし、要の語は赤〜オレンジ） ----------
type TType = 'serif' | 'stamp' | 'warn' | 'title' | 'question' | 'chat';
const Telop2: React.FC<{t: number; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number}> = ({t, a, b, parts, type, size = 104}) => {
  const o = fadeWin(t, a, b, 0.3);
  if (o <= 0) return null;
  const pop = ramp(t, a, a + 0.35);
  const text = (
    <span>
      {parts.map(([s, k], i) => (
        <span key={i} style={k ? {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.65)'} : undefined}>{s}</span>
      ))}
    </span>
  );
  const base: React.CSSProperties = {fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink, textShadow: '0 0 30px rgba(255,190,120,0.35)', whiteSpace: 'nowrap'};
  const stripes = <div style={{width: 1000, height: 18, margin: '0 auto', background: `repeating-linear-gradient(45deg, ${C.crimsonHi} 0 22px, transparent 22px 44px)`, opacity: 0.85}} />;
  let inner: React.ReactNode;
  if (type === 'stamp')
    inner = <div style={{...base, display: 'inline-block', padding: '18px 56px', border: `8px solid ${C.crimsonHi}`, borderRadius: 18, transform: `rotate(-4deg) scale(${1 + 0.8 * (1 - pop)})`, boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)'}}>{text}</div>;
  else if (type === 'title')
    inner = <div style={{...base, display: 'inline-block', padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)', transform: `scale(${0.9 + 0.1 * pop})`}}>{text}</div>;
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
        <div style={{width: 150, height: 150, margin: '0 auto 26px', borderRadius: '50%', border: `5px solid ${C.goldHi}`, fontFamily: SERIF, fontSize: 104, lineHeight: '146px', color: C.goldHi, textShadow: '0 0 30px rgba(255,217,138,0.6)', transform: `rotate(${(1 - pop) * -90}deg)`}}>？</div>
        <div style={base}>{text}</div>
      </div>
    );
  else if (type === 'chat')
    inner = (
      <div style={{position: 'relative', display: 'inline-block', padding: '30px 64px', borderRadius: 60, border: `4px solid ${GREEN}`, boxShadow: `0 0 40px ${GREEN}55`, transform: `scale(${0.8 + 0.2 * pop})`}}>
        <div style={base}>{text}</div>
        <div style={{position: 'absolute', bottom: -22, left: '18%', width: 40, height: 40, borderRight: `4px solid ${GREEN}`, borderBottom: `4px solid ${GREEN}`, transform: 'rotate(45deg)', background: 'rgb(6,10,20)'}} />
      </div>
    );
  else inner = <div style={{...base, transform: `translateY(${(1 - pop) * 24}px)`}}>{text}</div>;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o}}>
      <div style={{marginTop: -90, textAlign: 'center'}}>{inner}</div>
    </AbsoluteFill>
  );
};

// ---------- 本体 ----------
export const Body7C: React.FC<Body7CProps> = ({lines, subs, duration}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k; // 文の途中（割合）
  const cnt = (n: number, t0: number, d = 1.4, from = 0) => Math.round(from + (n - from) * ramp(t, t0, t0 + d));
  const fmt = (n: number) => n.toLocaleString('en-US');

  // ---- 強調テロップ（1分に2〜3回、型を続けて同じにしない） ----
  type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
  const TT: TTx[] = [
    {id: '408', a: S('408') - 0.1, b: E('408') + 0.5, parts: [['フォローアップの質問', true]], type: 'title', size: 112},
    {id: '416', a: S('416') + 0.2, b: E('416') + 0.4, parts: [['「', false], ['話を聞いていました', true], ['」の証拠', false]], type: 'chat', size: 92},
    {id: '417', a: S('417') + 0.4, b: E('417') + 0.4, parts: [['皮肉な', false], ['発見', true]], type: 'question', size: 110},
    {id: '421', a: at('421', 0.5), b: E('421') + 0.6, parts: [['「', false], ['誰にでも同じ話をする人', true], ['」', false]], type: 'serif', size: 96},
    {id: '505', a: S('505') - 0.1, b: E('505') + 0.8, parts: [['正反対', true]], type: 'stamp', size: 150},
    {id: '511', a: at('511', 0.35), b: E('511') + 0.6, parts: [['駆け引きではなく、', false], ['いなくなった', true]], type: 'warn', size: 92},
    {id: '514', a: at('514', 0.6), b: E('514') + 0.5, parts: [['一発で', false], ['見抜かれる', true]], type: 'serif', size: 124},
    {id: '518', a: S('518') - 0.1, b: E('518') + 0.6, parts: [['「', false], ['覚えている', true], ['」という証拠', false]], type: 'title', size: 96},
    {id: '611', a: at('611', 0.45), b: E('611') + 0.5, parts: [['自分から', false], ['近づき、話しかける', true]], type: 'stamp', size: 92},
    {id: '616', a: S('616') + 0.4, b: E('617') - 1.2, parts: [['丁寧さ・絵文字は', false], ['当てにならない', true]], type: 'warn', size: 90},
    {id: 'x04', a: at('x04', 0.62), b: E('x04') + 0.6, parts: [['ほぼ', false], ['脈なし', true]], type: 'stamp', size: 140},
    {id: 'x10', a: S('x10') - 0.1, b: E('x10') + 0.7, parts: [['自分のことを話し始めたら、', false], ['もう落ちている', true]], type: 'serif', size: 78},
    {id: '619', a: S('619') + 0.2, b: S('619') + 3.4, parts: [['断られる', true], ['不安', true]], type: 'question', size: 110},
    {id: '909', a: at('909', 0.45), b: E('909') + 0.4, parts: [['選ばれる前の余白は、', false], ['あなたを消す', true]], type: 'warn', size: 88},
    {id: '917', a: at('917', 0.45), b: E('917') + 0.4, parts: [['ほかの誰でもなく、', false], ['彼女を選んだ', true]], type: 'serif', size: 96},
    {id: '922', a: S('922') - 0.1, b: E('922') + 0.3, parts: [['好意を、', false], ['誰に向けたのか', true]], type: 'title', size: 100},
  ];
  const dim = Math.max(0, ...TT.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // 画面に語りと同じ言葉を出している間は字幕を出さない
  const BIG: TelopWin[] = [
    {a: S('410') - 0.1, b: E('410') + 0.2, text: '「京都に行ったんです」'},
    {a: S('515') - 0.1, b: E('515') + 0.3, text: '「今日は楽しかったです」「また会いたいです」「お仕事お疲れさまです」'},
    {a: S('915') - 0.1, b: E('915') + 0.3, text: '一緒に行きませんか'},
    {a: S('923') - 0.1, b: E('923') + 0.4, text: '恋にも欲にも、理屈があります'},
  ];
  const telops: TelopWin[] = [...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})), ...BIG];

  // ---- 山場の衝撃（白い光と揺れ） ----
  const BEATS = [at('407', 0.2), S('505'), at('510', 0.5), at('514', 0.45), at('606', 0.55), at('x04', 0.62), S('x10'), at('909', 0.45), S('920')];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 8) : 0)));
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 6) : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;

  // 章ごとの色（背景のにじみ）
  const tint = t < S('c5') ? GREEN : t < S('c6') ? BLUE : t < S('c9') ? PINK : C.goldHi;

  const women = useMemo(() => {
    const q = rng(71);
    return Array.from({length: 6}, (_, i) => ({x: 1020 + i * 150 + (q() - 0.5) * 20, y: 860, ph: q() * 6}));
  }, []);
  const tiles = useMemo(() => {
    const q = rng(503);
    return Array.from({length: 18}, () => ({c: [WOMAN, BLUE, VIOLET, GREEN, C.goldHi][Math.floor(q() * 5)], w: 0.4 + q() * 0.5, ph: q() * 6}));
  }, []);
  const papers = useMemo(() => {
    const q = rng(605);
    return Array.from({length: 24}, () => ({x: 1000 + q() * 760, y: 140 + q() * 560, rot: (q() - 0.5) * 50, ph: q() * 6, d: q() * 1.2}));
  }, []);

  // ---- 場面の時間 ----
  const g = {
    A1: win('401', '403'), A2: win('404', '405'), A3: win('406', '408', 0.45, 0.2), A4: win('409', '409', 0.3, 0.4), A5: win('410', '410', 0.3, 0.4), A6: win('411', '412'),
    A7: win('413', '416'), A8: win('417', '418', 0.45, 0.4), A9: win('419', '421'), A10: win('422', '422', 0.4, 0.6),
    B1: win('501', '503'), B2: win('504', '507'), B3: win('508', '511'), B4: win('512', '516'), B5: win('517', '518', 0.45, 0.6),
    D1: win('601', '603'), D2: win('604', '606'), D3: win('607', '611'), D4: win('612', '617'), X1: win('x01', 'x03'), X2: win('x04', 'x05', 0.35, 0.5), X3: win('x06', 'x10', 0.35, 0.6), D5: win('618', '622', 0.45, 0.6),
    Z1: win('901', '909'), Z2: win('910', '912'), Z3: win('913', '915'), Z4: win('916', '919'), Z5: win('920', '922'), Z6: win('923', '923', 0.3, 0.3),
  };
  const gEnd = [S('end') - 0.3, duration] as const;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
        <LabBackground t={t + 500} warm={0.4 + 0.25 * Math.sin(t * 0.07)} />
        <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${50 + 20 * Math.sin(t * 0.05)}% 40%, ${tint}14 0%, transparent 70%)`}} />

        <ChapterCard t={t} a={S('c4') - 0.4} b={E('c4') + 0.2} no="第4章" num="04" title="「選んだ好意」は、どうすれば伝わるのか" size={74} color={GREEN} />
        <ChapterCard t={t} a={S('c5') - 0.2} b={E('c5') + 0.2} no="第5章" num="05" title="アプリとLINEが生んだ「早すぎる駆け引き」" size={70} color={BLUE} />
        <ChapterCard t={t} a={S('c6') - 0.2} b={E('c6') + 0.2} no="第6章" num="06" title="相手がもう「あなたを選んでいる」かの見分け方" size={66} color={PINK} />
        <ChapterCard t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} no="結び" num="終" title="送るべきだった一文" size={88} color={C.goldHi} />

        {/* 401〜403：「あなただけです」は、コピーされて誰にでも届く（円で開く） */}
        <Shot t={t} w={g.A1} enter="iris" exit="whipL" cam={[1.02, 1.08, 0, -30]}>
          {(() => {
            const a = S('402'), sp = S('403');
            return (
              <>
                <Svg>
                  <Fig t={t} x={420} y={880} s={1.7} color={MAN} talk={fadeWin(t, a, E('402'), 0.2)} />
                  {women.map((w, i) => (
                    <Fig key={i} t={t} x={w.x} y={w.y} s={0.95} color={WOMAN} female ph={w.ph} o={r(S('401') + 0.2 + i * 0.12, 0.5)} dir={-1} />
                  ))}
                </Svg>
                <Bubble o={r(a, 0.35)} x={640} y={250} text="「あなただけです」" size={58} color={C.goldHi} tail="l" />
                {women.map((w, i) => {
                  const p = ramp(t, sp + 0.3 + i * 0.22, sp + 1.1 + i * 0.22);
                  if (p <= 0) return null;
                  const x = 640 + (w.x - 640) * p, y = 250 + ((i % 2 ? 470 : 360) - 250) * p;
                  return <Bubble key={i} o={cl(p * 3)} x={x} y={y} text="あなただけです" size={24 + 6 * (1 - p)} color={GRAY} tail="none" />;
                })}
                <Tag x={1380} y={86} o={r(sp + 1.8, 0.4)} text="誰にでも言える言葉" color={C.crimsonHi} size={40} />
              </>
            );
          })()}
        </Shot>

        {/* 404〜405：2017年 ハーバード大学、3つの研究（横から流れ込む） */}
        <Shot t={t} w={g.A2} enter="whipL" exit="zoomOut" cam={[1.0, 1.06]}>
          {(() => {
            const a = S('404'), b = S('405');
            const n3 = t < b + 0.8 ? 0 : t < b + 1.6 ? 1 : t < b + 2.4 ? 2 : 3;
            return (
              <>
                <div style={{position: 'absolute', left: 150, top: 230, width: 720, opacity: r(a - 0.2, 0.5)}}>
                  <div style={{fontFamily: SERIF, color: C.goldHi, fontSize: 190, lineHeight: 1, textShadow: `0 0 30px ${C.gold}`}}>
                    {cnt(2017, a + 0.2, 1.3, 1990)}
                    <span style={{fontSize: 70, color: C.ink}}>年</span>
                  </div>
                  <div style={{fontFamily: SERIF, fontSize: 62, color: C.ink, marginTop: 20}}>ハーバード大学</div>
                  <div style={{fontFamily: SANS, fontSize: 36, color: C.dim, marginTop: 16, letterSpacing: 3}}>初対面どうしの「会話」を分析</div>
                </div>
                {[0, 1, 2].map((i) => {
                  const p = ramp(t, b + 0.8 * (i + 1) - 0.4, b + 0.8 * (i + 1));
                  const fan = (i - 1) * 8 + Math.sin(t * 1.2 + i) * 1.5;
                  return (
                    <div key={i} style={{position: 'absolute', left: 1120 + i * 150, top: 250 + i * 40, width: 380, height: 470, borderRadius: 18, border: `3px solid ${GREEN}`, background: 'rgba(8,14,24,0.9)', opacity: p,
                      transform: `translateY(${(1 - p) * -300}px) rotate(${fan}deg)`, boxShadow: `0 0 26px ${GREEN}44`}}>
                      <div style={{fontFamily: SANS, fontSize: 32, color: GREEN, padding: '22px 30px', letterSpacing: 4}}>研究 {i + 1}</div>
                      <svg width={380} height={300}>
                        {[0, 1, 2, 3].map((k) => (
                          <rect key={k} x={k % 2 ? 140 : 40} y={30 + k * 62} width={200} height={44} rx={22} fill={k % 2 ? 'rgba(125,255,176,0.55)' : 'rgba(243,236,224,0.6)'} opacity={0.5 + 0.5 * Math.sin(t * 2 + k + i)} />
                        ))}
                      </svg>
                    </div>
                  );
                })}
                <div style={{position: 'absolute', left: 1180, top: 740, opacity: r(b + 0.6, 0.3), fontFamily: SERIF, fontSize: 64, color: C.ink}}>
                  <span style={{fontSize: 130, color: C.goldHi}}>{n3}</span>つの研究
                </div>
              </>
            );
          })()}
        </Shot>

        {/* 406〜408：質問が多いほど好かれる（右肩上がりの矢印、「？」が飛ぶ） */}
        <Shot t={t} w={g.A3} enter="punch" exit="fade" cam={[1.06, 1.0]}>
          {(() => {
            const a = S('406'), b = S('407');
            const grow = ramp(t, b, b + 2.2);
            const ox = 300, oy = 820, wx = 760, hy = 560;
            return (
              <>
                <Svg>
                  <path d={`M${ox},${oy - hy} L${ox},${oy} L${ox + wx},${oy}`} stroke="rgba(243,236,224,0.6)" strokeWidth={5} fill="none" opacity={r(a, 0.5)} />
                  <path d={`M${ox + 20},${oy - 30} Q${ox + wx * 0.5},${oy - 80} ${ox + wx * grow - 20},${oy - 30 - (hy - 90) * grow}`} stroke={C.key} strokeWidth={14} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.key})`}} opacity={grow > 0 ? 1 : 0} />
                  {grow > 0.98 && <path d={`M${ox + wx - 70},${oy - hy + 80} l50,-20 l-10,52`} stroke={C.key} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
                  <text x={ox + wx / 2} y={oy + 64} textAnchor="middle" fill={C.ink} fontFamily={SANS} fontSize={36} opacity={r(a, 0.5)}>質問の数</text>
                  <text x={ox - 40} y={oy - hy / 2} textAnchor="middle" fill={C.ink} fontFamily={SANS} fontSize={36} opacity={r(a, 0.5)} transform={`rotate(-90,${ox - 40},${oy - hy / 2})`}>好かれる</text>
                  <Fig t={t} x={1260} y={860} s={1.35} color={MAN} talk={0.6} />
                  <Fig t={t} x={1640} y={860} s={1.35} color={WOMAN} female dir={-1} ph={2} />
                  {Array.from({length: 7}, (_, i) => {
                    const ph = ((t - b) * 0.8 + i / 7) % 1;
                    if (t < b) return null;
                    const x = 1310 + 280 * ph, y = 560 - Math.sin(ph * Math.PI) * 120;
                    return <text key={i} x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill={C.goldHi} opacity={Math.sin(ph * Math.PI)}>？</text>;
                  })}
                  <g transform={`translate(1640,${430 - 10 * Math.sin(t * 3)}) scale(${0.4 + 0.8 * grow})`} opacity={grow}>
                    <path d={heartD(110)} fill={PINK} style={{filter: `drop-shadow(0 0 18px ${PINK})`}} />
                  </g>
                </Svg>
                <Tag x={1450} y={130} o={r(b - 0.2, 0.4)} text="質問が多い人ほど、好かれた" color={C.key} size={42} />
              </>
            );
          })()}
        </Shot>

        {/* 409：フォローアップ＝掘り下げる（地層を矢印が掘り進む） */}
        <Shot t={t} w={g.A4} enter="drop" exit="flip" cam={[1.0, 1.05, 0, 0, 0, -20]}>
          {(() => {
            const a = S('409');
            const dig = ramp(t, a + 0.8, E('409'));
            const layers = ['相手が話したこと', 'もう1歩', 'さらに奥'];
            return (
              <>
                <Svg>
                  {layers.map((s, i) => (
                    <g key={i} opacity={r(a + i * 0.25, 0.4)}>
                      <rect x={560} y={260 + i * 170} width={800} height={160} rx={10} fill={['rgba(217,179,106,0.22)', 'rgba(217,179,106,0.14)', 'rgba(217,179,106,0.08)'][i]} stroke="rgba(217,179,106,0.4)" strokeWidth={2} />
                      <text x={600} y={350 + i * 170} fill={C.ink} fontFamily={SERIFB} fontSize={38} opacity={0.9}>{s}</text>
                    </g>
                  ))}
                  <g transform={`translate(1150,${200 + dig * 470})`}>
                    <path d="M0,60 L-34,-10 L-14,-10 L-14,-120 L14,-120 L14,-10 L34,-10 Z" fill={C.key} style={{filter: `drop-shadow(0 0 16px ${C.key})`}} transform={`rotate(${Math.sin(t * 30) * 4 * (dig > 0 && dig < 1 ? 1 : 0)})`} />
                  </g>
                  {Array.from({length: 10}, (_, i) => {
                    const ph = (t * 1.6 + i / 10) % 1;
                    return <circle key={i} cx={1150 + (i % 2 ? 1 : -1) * (30 + ph * 90)} cy={260 + dig * 470 - ph * 80} r={6} fill={C.gold} opacity={(1 - ph) * (dig > 0 && dig < 1 ? 0.8 : 0)} />;
                  })}
                </Svg>
                <Label o={r(a - 0.2, 0.4)} x={960} y={130} text="掘り下げる質問" color={C.key} size={60} />
              </>
            );
          })()}
        </Shot>

        {/* 410：「京都に行ったんです」→ 終わる返事と、続く返事（会話の枝分かれ。めくって入る） */}
        <Shot t={t} w={g.A5} enter="flip" exit="whipR" cam={[1.0, 1.04]}>
          {(() => {
            const a = S('410');
            const q1 = at('410', 0.16), q2 = at('410', 0.5), q3 = at('410', 0.72);
            const endL = ramp(t, q2 - 0.6, q2);
            return (
              <>
                <Svg>
                  <path d={`M960,250 C960,330 520,300 520,400`} stroke={GRAY} strokeWidth={6} fill="none" strokeDasharray={`${r(q1, 0.5) * 700} 900`} />
                  <path d={`M520,520 L520,${520 + 200 * endL}`} stroke={GRAY} strokeWidth={6} strokeDasharray="6 14" fill="none" />
                  <path d={`M960,250 C960,330 1400,300 1400,400`} stroke={GREEN} strokeWidth={8} fill="none" strokeDasharray={`${r(q2, 0.5) * 700} 900`} style={{filter: `drop-shadow(0 0 10px ${GREEN})`}} />
                  <path d={`M1400,510 L1400,${510 + 90 * r(q3 - 0.3, 0.4)}`} stroke={GREEN} strokeWidth={8} fill="none" />
                  <path d={`M1400,700 L1400,${700 + 120 * r(q3 + 0.8, 0.6)}`} stroke={GREEN} strokeWidth={8} fill="none" strokeDasharray="4 16" strokeLinecap="round" />
                </Svg>
                <Bubble o={r(a, 0.3)} x={960} y={110} text="「京都に行ったんです」" size={50} color={PINK} tail="none" />
                <Bubble o={r(q1 + 0.3, 0.3)} x={520} y={410} text="「京都、いいですね」" size={40} color={GRAY} tail="none" dim={endL} />
                <Label o={endL} x={520} y={740} text="― 会話が終わる ―" color={C.dim} size={34} font={SANS} />
                <Bubble o={r(q2 + 0.3, 0.3)} x={1400} y={410} text="「1人で行ったんですか」" size={40} color={GREEN} tail="none" />
                <Bubble o={r(q3, 0.3)} x={1400} y={600} text="「どこがいちばん良かったですか」" size={40} color={GREEN} tail="none" />
                <Label o={r(q3 + 1.2, 0.4)} x={1400} y={840} text="話が続いていく" color={GREEN} size={36} font={SANS} />
              </>
            );
          })()}
        </Shot>

        {/* 411〜412：スピードデート（席が並び、タイマーが回る）。掘り下げた人に「また会いたい」 */}
        <Shot t={t} w={g.A6} enter="whipR" exit="iris" cam={[1.08, 1.0, 40, -40]}>
          {(() => {
            const a = S('411'), b = S('412');
            const yes = ramp(t, at('412', 0.45), at('412', 0.75));
            const tm = ((t - a) % 4) / 4;
            return (
              <>
                <Svg>
                  <g transform="translate(960,170)" opacity={r(a, 0.4)}>
                    <circle r={58} fill="rgba(8,10,20,0.8)" stroke={C.goldHi} strokeWidth={6} />
                    <path d={`M0,0 L0,-58 A58,58 0 ${tm > 0.5 ? 1 : 0} 1 ${58 * Math.sin(tm * Math.PI * 2)},${-58 * Math.cos(tm * Math.PI * 2)} Z`} fill={C.goldHi} opacity={0.45} />
                  </g>
                  {[0, 1].map((k) => {
                    const cx = k ? 1340 : 580;
                    return (
                      <g key={k} opacity={r(a + 0.2 + k * 0.3, 0.5)}>
                        <rect x={cx - 230} y={700} width={460} height={26} rx={8} fill="rgba(217,179,106,0.5)" />
                        <rect x={cx - 12} y={726} width={24} height={130} fill="rgba(217,179,106,0.35)" />
                        <Fig t={t} x={cx - 150} y={860} s={1.15} color={MAN} talk={k ? 0.8 : 0.2} ph={k * 2} />
                        <Fig t={t} x={cx + 150} y={860} s={1.15} color={WOMAN} female dir={-1} ph={1 + k} lean={k ? -0.25 * yes : 0.15 * yes} />
                      </g>
                    );
                  })}
                  {Array.from({length: 4}, (_, i) => {
                    const ph = ((t - a) * 0.7 + i / 4) % 1;
                    return t > a + 0.8 ? <text key={i} x={1190 + 260 * ph} y={560 - Math.sin(ph * Math.PI) * 90} textAnchor="middle" fontFamily={SERIF} fontSize={48} fill={GREEN} opacity={Math.sin(ph * Math.PI)}>？</text> : null;
                  })}
                  {t > a + 0.8 && <text x={580} y={540 + 6 * Math.sin(t * 2)} textAnchor="middle" fontFamily={SERIF} fontSize={48} fill={GRAY}>…</text>}
                </Svg>
                <Tag x={580} y={250} o={r(a + 1.0, 0.4)} text="質問が少ない" color={GRAY} size={34} />
                <Tag x={1340} y={250} o={r(a + 1.3, 0.4)} text="フォローアップの質問が多い" color={GREEN} size={34} />
                <Bubble o={yes} x={1560} y={360} text="「また会いたい」" size={42} color={PINK} tail="r" />
              </>
            );
          })()}
        </Shot>

        {/* 413〜416：応答性＝聞く・理解する・受け止める（三角に結ばれる） */}
        <Shot t={t} w={g.A7} enter="zoom" exit="blur" cam={[1.0, 1.07]}>
          {(() => {
            const a = S('413'), b = S('414'), c = S('415');
            const pts = [
              {x: 960, y: 250, k: 0.3, lab: '聞く', col: BLUE},
              {x: 640, y: 720, k: 0.48, lab: '理解する', col: C.goldHi},
              {x: 1280, y: 720, k: 0.66, lab: '受け止める', col: PINK},
            ];
            const join = ramp(t, c, c + 1.2);
            return (
              <>
                <Svg>
                  <g opacity={1 - r(b, 0.4)} transform={`translate(960,470) rotate(${Math.sin(t * 2) * 8}) scale(${1 + 0.05 * Math.sin(t * 4)})`}>
                    <text textAnchor="middle" y={80} fontFamily={SERIF} fontSize={260} fill={C.goldHi} style={{filter: `drop-shadow(0 0 30px ${C.gold})`}}>？</text>
                  </g>
                  <path d={`M${pts[0].x},${pts[0].y} L${pts[1].x},${pts[1].y} L${pts[2].x},${pts[2].y} Z`} fill={`rgba(125,255,176,${0.08 * join})`} stroke={GREEN} strokeWidth={5} strokeDasharray={`${join * 1900} 2000`} style={{filter: `drop-shadow(0 0 12px ${GREEN})`}} />
                  {pts.map((p, i) => {
                    const o = r(at('414', p.k), 0.4);
                    return (
                      <g key={i} transform={`translate(${p.x},${p.y + Math.sin(t * 1.5 + i) * 6}) scale(${0.6 + 0.4 * o})`} opacity={o}>
                        <circle r={104} fill="rgba(8,10,20,0.9)" stroke={p.col} strokeWidth={5} />
                        {i === 0 ? <IconEar c={p.col} /> : i === 1 ? <IconBulb c={p.col} on={0.6 + 0.4 * Math.sin(t * 3)} /> : <IconHands c={p.col} />}
                      </g>
                    );
                  })}
                </Svg>
                <Label o={r(a, 0.4) * (1 - r(b, 0.4))} x={960} y={150} text="なぜ、質問が効くのか" size={56} color={C.ink} />
                {pts.map((p, i) => (
                  <Label key={i} o={r(at('414', p.k) + 0.2, 0.4)} x={p.x} y={p.y + (i === 0 ? -190 : 120)} text={p.lab} size={44} color={p.col} font={SERIFB} />
                ))}
                <div style={{position: 'absolute', left: 960, top: 520, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * join})`, opacity: join, fontFamily: SERIF, fontSize: 86, color: GREEN, letterSpacing: 8, textShadow: `0 0 30px ${GREEN}`}}>応答性</div>
              </>
            );
          })()}
        </Shot>

        {/* 417〜418：皮肉な発見。「予想」と「結果」のカードをめくる */}
        <Shot t={t} w={g.A8} enter="rise" exit="whipL" cam={[1.04, 1.0]}>
          {(() => {
            const a = S('418');
            const fl = ramp(t, at('418', 0.45), at('418', 0.7));
            const card = (x: number, head: string, body: React.ReactNode, col: string, rot: number) => (
              <div style={{position: 'absolute', left: x - 300, top: 220, width: 600, height: 520, borderRadius: 26, border: `4px solid ${col}`, background: 'rgba(8,10,20,0.9)', textAlign: 'center',
                transform: `perspective(1600px) rotateY(${rot}deg)`, backfaceVisibility: 'hidden', boxShadow: `0 0 40px ${col}44`}}>
                <div style={{fontFamily: SANS, fontSize: 38, color: col, letterSpacing: 10, marginTop: 40}}>{head}</div>
                <div style={{fontFamily: SERIF, fontSize: 56, color: C.ink, marginTop: 70, lineHeight: 1.5}}>{body}</div>
              </div>
            );
            return (
              <div style={{opacity: r(a - 0.4, 0.4)}}>
                {card(560, '人の予想', <>質問する<br />↓<br /><span style={{color: GRAY}}>好かれるとは思わない</span></>, GRAY, 0)}
                {card(1360, '実際の結果', <>質問する<br />↓<br /><span style={{color: C.key}}>好かれる</span></>, C.key, -180 + 180 * fl)}
                {card(1360, '？', <span style={{fontSize: 160, color: C.dim}}>？</span>, GRAY, 180 * fl)}
              </div>
            );
          })()}
        </Shot>

        {/* 419〜421：好かれたい場面ほど自分の話。コピー機から同じ話が何枚も出てくる（右へ流す） */}
        <Shot t={t} w={g.A9} enter="whipR" exit="zoomOut" cam={[1.02, 1.08, -40, 40]}>
          {(() => {
            const a = S('419'), b = S('420'), c = S('421');
            const topics = ['仕事のこと', '趣味のこと', '経験のこと'];
            const copy = ramp(t, c + 0.4, c + 3.2);
            return (
              <>
                <Svg>
                  <Fig t={t} x={360} y={880} s={1.6} color={MAN} talk={1} />
                  <Fig t={t} x={780} y={880} s={1.5} color={WOMAN} female dir={-1} droop={0.4 * r(b, 1.5)} />
                  <g transform="translate(1380,520)" opacity={r(c, 0.5)}>
                    <rect x={-240} y={-60} width={480} height={200} rx={20} fill="rgba(30,36,60,0.95)" stroke="rgba(243,236,224,0.5)" strokeWidth={4} />
                    <rect x={-200} y={-90} width={400} height={40} rx={8} fill="rgba(243,236,224,0.25)" />
                    <rect x={-180} y={30 + Math.sin(t * 20) * 2} width={360} height={14} fill={GREEN} opacity={0.5 + 0.5 * Math.sin(t * 9)} />
                  </g>
                  {Array.from({length: 6}, (_, i) => {
                    const p = cl(copy * 6 - i);
                    if (p <= 0) return null;
                    return (
                      <g key={i} transform={`translate(${1380 + p * (i - 2.5) * 80},${640 + p * 160 + i * 6}) rotate(${(i - 2.5) * 6 * p})`} opacity={cl(p * 3)}>
                        <rect x={-110} y={-70} width={220} height={140} rx={8} fill="rgba(243,236,224,0.92)" />
                        {[0, 1, 2].map((k) => <rect key={k} x={-80} y={-40 + k * 34} width={160 - k * 30} height={14} rx={7} fill="#2a3048" opacity={0.7} />)}
                      </g>
                    );
                  })}
                </Svg>
                <Tag x={560} y={130} o={r(a, 0.4)} text="好かれたい場面ほど、自分の話" color={C.goldHi} size={40} />
                {topics.map((s, i) => (
                  <Bubble key={i} o={fadeWin(t, at('420', i * 0.3), c + 0.6, 0.25)} x={330 + i * 70} y={300 + i * 110} text={s} size={36} color={C.goldHi} tail="none" />
                ))}
                <Label o={r(c + 0.2, 0.4)} x={1380} y={320} text="同じ話を、誰にでも" size={44} color={C.dim} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* 422：覚えていて、掘り下げたか（メモ帳にチェックが入る） */}
        <Shot t={t} w={g.A10} enter="blur" exit="fade" cam={[1.0, 1.06, 0, 0, 20, -10]}>
          {(() => {
            const a = S('422');
            const items = ['京都に行った', '1人で行った', 'いちばん良かった場所'];
            return (
              <>
                <div style={{position: 'absolute', left: 320, top: 180, width: 640, height: 640, borderRadius: 14, background: 'rgba(243,236,224,0.93)', transform: `rotate(-3deg) translateY(${Math.sin(t * 1.2) * 6}px)`,
                  backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 78px, rgba(60,80,140,0.25) 78px 80px)', boxShadow: '0 0 50px rgba(255,217,138,0.25)'}}>
                  <div style={{fontFamily: SANS, fontSize: 36, color: '#40465e', padding: '34px 50px 10px', letterSpacing: 4}}>彼女の話</div>
                  {items.map((s, i) => {
                    const p = r(a + 0.6 + i * 0.7, 0.4);
                    return (
                      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 50px', fontFamily: SERIFB, fontSize: 44, color: '#1a1e2e', opacity: r(a + 0.3 + i * 0.6, 0.4)}}>
                        <span style={{display: 'inline-block', width: 50, height: 50, borderRadius: 8, border: '4px solid #1a1e2e', textAlign: 'center', lineHeight: '44px', color: C.crimson, fontSize: 46}}>{p > 0.5 ? '✓' : ''}</span>
                        {s}
                      </div>
                    );
                  })}
                </div>
                <div style={{position: 'absolute', left: 1080, top: 300, opacity: r(a + 2.2, 0.5), fontFamily: SERIF, color: C.ink, fontSize: 56, lineHeight: 1.7}}>
                  <div>覚えている</div>
                  <div style={{color: C.goldHi}}>× 掘り下げた</div>
                  <div style={{fontSize: 70, color: C.key, marginTop: 20, textShadow: `0 0 26px ${C.key}`}}>＝ 選んだ好意</div>
                </div>
              </>
            );
          })()}
        </Shot>

        {/* 501〜503：アプリの候補一覧（同じ時期に何人も。まだ誰も選んでいない） */}
        <Shot t={t} w={g.B1} enter="rise" exit="whipL" cam={[1.0, 1.05, 20, -20]}>
          {(() => {
            const a = S('501'), c = S('503');
            const scroll = ((t - a) * 40) % 240;
            const none = r(c + 0.4, 0.6);
            return (
              <>
                <Phone x={1300} y={110} w={560} h={820} title="マッチング">
                  <div style={{height: 660, overflow: 'hidden', position: 'relative'}}>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, transform: `translateY(${-scroll}px)`}}>
                      {tiles.map((x, i) => (
                        <div key={i} style={{height: 224, borderRadius: 18, background: 'rgba(243,236,224,0.08)', border: `2px solid ${none > 0.5 ? GRAY : 'rgba(243,236,224,0.2)'}`, opacity: r(a + 0.05 * i, 0.4), position: 'relative'}}>
                          <div style={{width: 74, height: 74, borderRadius: 37, background: x.c, margin: '30px auto 16px', transform: `scale(${1 + 0.05 * Math.sin(t * 2 + x.ph)})`}} />
                          <div style={{width: `${x.w * 100}%`, height: 12, borderRadius: 6, background: 'rgba(243,236,224,0.4)', margin: '0 auto 10px'}} />
                          <div style={{width: '50%', height: 12, borderRadius: 6, background: 'rgba(243,236,224,0.22)', margin: '0 auto'}} />
                        </div>
                      ))}
                    </div>
                  </div>
                </Phone>
                <div style={{position: 'absolute', left: 180, top: 300, width: 620}}>
                  <div style={{fontFamily: SERIF, fontSize: 58, color: C.ink, opacity: r(a, 0.4)}}>出会いの多くは</div>
                  <div style={{fontFamily: SERIF, fontSize: 96, color: BLUE, opacity: r(a + 0.4, 0.4), textShadow: `0 0 26px ${BLUE}`}}>アプリから</div>
                  <Tag x={300} y={250} o={r(S('502') + 0.4, 0.4)} text="同じ時期に、何人もの候補" color={C.goldHi} size={40} />
                  <Tag x={300} y={350} o={none} text="まだ誰も選んでいない" color={GRAY} size={40} />
                </div>
              </>
            );
          })()}
        </Shot>

        {/* 504〜507：ネットの恋愛テクニック → 順番が正反対 → 「返信が遅い人」 */}
        <Shot t={t} w={g.B2} enter="whipL" exit="drop" cam={[1.05, 1.0]}>
          {(() => {
            const a = S('504'), c = S('505'), d = S('506');
            const art = (i: number, txt: string) => {
              const p = r(at('504', 0.35 + i * 0.25), 0.4);
              return (
                <div key={i} style={{position: 'absolute', left: 300 + i * 700, top: 220 + i * 30, width: 620, padding: '26px 34px', borderRadius: 16, background: 'rgba(243,236,224,0.94)', opacity: p * (1 - r(c - 0.3, 0.4)),
                  transform: `translateX(${(1 - p) * 300}px) rotate(${i ? 2 : -2}deg)`}}>
                  <div style={{fontFamily: SANS, fontSize: 26, color: '#c4162e', letterSpacing: 4}}>恋愛テクニック</div>
                  <div style={{fontFamily: SERIF, fontSize: 60, color: '#10131c', marginTop: 10}}>「{txt}」</div>
                  {[0, 1].map((k) => <div key={k} style={{height: 12, width: `${80 - k * 25}%`, background: 'rgba(16,19,28,0.2)', borderRadius: 6, marginTop: 14}} />)}
                </div>
              );
            };
            const ord = r(c - 0.2, 0.5) * (1 - r(d - 0.3, 0.4));
            const flat = r(d - 0.2, 0.5);
            return (
              <>
                {art(0, '返信を遅らせろ')}
                {art(1, '好意を隠せ')}
                <div style={{position: 'absolute', inset: 0, opacity: ord}}>
                  {[
                    {y: 280, h: '実験が示した順番', s: ['選ばれる', '駆け引き'], c: GREEN},
                    {y: 560, h: 'ネットの教え', s: ['駆け引き', '選ばれる'], c: C.crimsonHi},
                  ].map((row, i) => (
                    <div key={i} style={{position: 'absolute', left: 260, top: row.y, display: 'flex', alignItems: 'center', gap: 40}}>
                      <div style={{width: 380, fontFamily: SANS, fontSize: 36, color: row.c, letterSpacing: 3}}>{row.h}</div>
                      {row.s.map((s, k) => (
                        <React.Fragment key={k}>
                          <div style={{padding: '18px 40px', border: `3px solid ${row.c}`, borderRadius: 14, fontFamily: SERIF, fontSize: 52, color: C.ink, background: 'rgba(8,10,20,0.8)'}}>{k + 1}. {s}</div>
                          {k === 0 && <div style={{fontFamily: SERIF, fontSize: 60, color: row.c}}>→</div>}
                        </React.Fragment>
                      ))}
                    </div>
                  ))}
                </div>
                <div style={{position: 'absolute', inset: 0, opacity: flat}}>
                  <Svg>
                    <Fig t={t} x={520} y={880} s={1.55} color={MAN} droop={0.3} />
                    <g transform="translate(620,420)"><IconClock c={GRAY} t={t} spin={3} /></g>
                    <Fig t={t} x={1300} y={880} s={1.5} color={WOMAN} female dir={-1} ph={2} />
                    <rect x={1500} y={340} width={300} height={130} rx={14} fill="rgba(8,10,20,0.8)" stroke={PINK} strokeWidth={3} />
                    <path d={`M1520,410 L1780,410`} stroke={PINK} strokeWidth={5} opacity={0.7} />
                    <circle cx={1520 + ((t * 120) % 260)} cy={410} r={7} fill={PINK} />
                    <text x={1650} y={510} textAnchor="middle" fill={C.dim} fontFamily={SANS} fontSize={30}>気持ちは強まらない</text>
                  </Svg>
                  <div style={{position: 'absolute', left: 520, top: 260, transform: `translate(-50%,0) translateY(${(1 - r(S('507'), 0.35)) * -200}px) rotate(-6deg)`, opacity: r(S('507'), 0.3)}}>
                    <span style={{display: 'inline-block', padding: '12px 30px', fontFamily: SERIF, fontSize: 52, color: C.ink, border: `4px solid ${GRAY}`, borderRadius: 10, background: 'rgba(20,24,40,0.9)'}}>「返信が遅い人」</span>
                  </div>
                </div>
              </>
            );
          })()}
        </Shot>

        {/* 508〜511：（経験則）既読のまま返さない → 候補の山から、あなたが1枚消える */}
        <Shot t={t} w={g.B3} enter="fade" exit="iris" cam={[1.0, 1.05, 0, 0, -10, 10]}>
          {(() => {
            const a = S('508'), b = S('509'), c = S('510');
            const gone = ramp(t, at('510', 0.35), at('510', 0.75));
            return (
              <>
                <div style={{position: 'absolute', left: 70, top: 60, opacity: r(a, 0.4), padding: '10px 26px', border: `2px solid ${C.goldHi}`, borderRadius: 30, fontFamily: SANS, fontSize: 30, color: C.goldHi, letterSpacing: 4}}>
                  経験則（研究ではない）
                </div>
                <Phone x={560} y={150} w={500} h={760} title="彼女">
                  <Msg o={r(b - 0.2, 0.3)} side="l" text="今日はありがとうございました！" size={30} read={r(b + 0.8, 0.3)} />
                  <div style={{textAlign: 'center', marginTop: 120, opacity: r(b + 1.2, 0.4)}}>
                    <svg width={140} height={140} viewBox="-70 -70 140 140"><IconClock c={GRAY} t={t} spin={4} /></svg>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.dim, marginTop: 14}}>返信しない…</div>
                  </div>
                </Phone>
                <Svg>
                  {Array.from({length: 6}, (_, i) => {
                    const me = i === 3;
                    const p = r(a + 0.4 + i * 0.12, 0.4);
                    const off = me ? gone : 0;
                    const y0 = 220 + i * 92 - (i > 3 ? 92 * ramp(t, at('510', 0.75), at('510', 0.95)) : 0);
                    return (
                      <g key={i} transform={`translate(${1340 + off * 420 + Math.sin(t * 1.3 + i) * 4},${y0}) rotate(${(i % 2 ? 1 : -1) * 2})`} opacity={p * (1 - off)}>
                        <rect x={-260} y={-40} width={520} height={80} rx={14} fill="rgba(8,10,20,0.9)" stroke={me ? C.goldHi : 'rgba(243,236,224,0.35)'} strokeWidth={me ? 4 : 2} />
                        <circle cx={-210} cy={0} r={26} fill={me ? MAN : [BLUE, VIOLET, GREEN, MAN, BLUE, VIOLET][i]} opacity={0.85} />
                        <rect x={-160} y={-12} width={me ? 120 : 200 - i * 12} height={24} rx={12} fill="rgba(243,236,224,0.4)" />
                        {me && <text x={20} y={12} fill={C.goldHi} fontFamily={SANS} fontSize={30}>あなた</text>}
                      </g>
                    );
                  })}
                </Svg>
                <Label o={r(a + 0.6, 0.4)} x={1340} y={110} text="彼女の候補" size={40} color={C.dim} font={SANS} />
                <Label o={r(at('510', 0.8), 0.4)} x={1340} y={800} text="1人、消えただけ" size={46} color={C.crimsonHi} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* 512〜516：文字だけでは表情も声も見えない → テンプレの文面はコピペと見抜かれる（走査線） */}
        <Shot t={t} w={g.B4} enter="punch" exit="whipR" cam={[1.03, 1.0]}>
          {(() => {
            const a = S('512'), b = S('513'), c = S('514'), d = S('515'), e = S('516');
            const first = 1 - r(c - 0.3, 0.4);
            const scan = ramp(t, at('514', 0.15), at('514', 0.6));
            const tmpl = ['今日は楽しかったです', 'また会いたいです', 'お仕事お疲れさまです'];
            return (
              <>
                <div style={{position: 'absolute', inset: 0, opacity: first}}>
                  <Svg>
                    <Fig t={t} x={500} y={860} s={1.5} color={WOMAN} female ph={1} />
                    <circle cx={506} cy={608} r={70} fill="rgba(10,14,28,0.85)" opacity={r(b, 0.5)} style={{filter: 'blur(10px)'}} />
                    {[0, 1].map((k) => (
                      <g key={k} transform={`translate(${1150 + k * 330},450)`} opacity={r(b + 0.4 + k * 0.5, 0.4)}>
                        <circle r={110} fill="rgba(8,10,20,0.85)" stroke={GRAY} strokeWidth={4} />
                        {k === 0 ? (
                          <g stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round"><circle cx={-30} cy={-16} r={8} fill={C.ink} /><circle cx={30} cy={-16} r={8} fill={C.ink} /><path d="M-36,30 Q0,58 36,30" /></g>
                        ) : (
                          <g stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round"><path d="M-40,-20 L-40,20 M-20,-40 L-20,40 M0,-25 L0,25 M20,-50 L20,50 M40,-15 L40,15" /></g>
                        )}
                        <path d="M-80,-80 L80,80" stroke={C.crimsonHi} strokeWidth={10} strokeLinecap="round" opacity={r(b + 1.0 + k * 0.4, 0.3)} />
                      </g>
                    ))}
                  </Svg>
                  <Label o={r(b + 0.6, 0.4)} x={1150} y={600} text="表情" size={40} font={SANS} />
                  <Label o={r(b + 1.1, 0.4)} x={1480} y={600} text="声の調子" size={40} font={SANS} />
                  <Tag x={960} y={110} o={r(a, 0.4)} text="アプリ・LINE＝文字だけのやり取り" color={BLUE} size={40} />
                </div>
                <div style={{position: 'absolute', inset: 0, opacity: r(c - 0.3, 0.4)}}>
                  {[0, 1, 2, 3].map((k) => (
                    <Phone key={k} x={330 + k * 420} y={140} w={360} h={560} o={1} tilt={(k - 1.5) * 6}>
                      <div style={{fontFamily: SANS, fontSize: 22, color: C.dim, textAlign: 'center', marginBottom: 16}}>{['Aさん', 'Bさん', 'Cさん', 'Dさん'][k]}へ</div>
                      {tmpl.map((s, i) => (
                        <Msg key={i} o={r(at('514', 0.1) + 0.1 * k + i * 0.15, 0.3)} side="r" text={s} size={24} glow={t > d - 0.2 ? `rgba(255,59,85,${0.4 + 0.3 * Math.sin(t * 6)})` : undefined} />
                      ))}
                    </Phone>
                  ))}
                  <Svg>
                    <rect x={120} y={140 + 560 * scan - 6} width={1680} height={12} fill={C.crimsonHi} opacity={scan > 0 && scan < 1 ? 0.85 : 0} style={{filter: `drop-shadow(0 0 16px ${C.crimsonHi})`}} />
                  </Svg>
                  <div style={{position: 'absolute', left: 960, top: 760, transform: `translate(-50%,0) rotate(-5deg) scale(${1 + 1.2 * (1 - r(at('514', 0.62), 0.3))})`, opacity: r(at('514', 0.62), 0.3) * (1 - r(d - 0.4, 0.3)),
                    padding: '8px 40px', border: `7px solid ${C.crimsonHi}`, borderRadius: 12, fontFamily: SERIF, fontSize: 80, color: C.crimsonHi, letterSpacing: 10}}>コピペ</div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', gap: 34, opacity: r(e - 0.2, 0.4)}}>
                    {[['丁寧', '✓'], ['感じがいい', '✓'], ['誰にでも送れる', '✕']].map(([s, m], i) => (
                      <span key={i} style={{opacity: r(e + i * 0.6, 0.3), padding: '12px 32px', border: `2.5px solid ${m === '✓' ? GREEN : C.crimsonHi}`, borderRadius: 40, background: 'rgba(8,10,20,0.8)', fontFamily: SANS, fontSize: 38, color: C.ink}}>
                        <span style={{color: m === '✓' ? GREEN : C.crimsonHi, marginRight: 12}}>{m}</span>{s}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            );
          })()}
        </Shot>

        {/* 517〜518：タイミングを操るのではなく、「覚えている」証拠を入れる（虫めがね） */}
        <Shot t={t} w={g.B5} enter="flip" exit="fade" cam={[1.0, 1.06]}>
          {(() => {
            const a = S('517'), b = S('518');
            const lens = ramp(t, b + 0.4, b + 1.6);
            return (
              <>
                <Svg>
                  <g transform={`translate(480,470) scale(${1.6})`} opacity={r(a, 0.4)}>
                    <IconClock c={C.ink} t={t} spin={2} />
                  </g>
                  <path d="M340,330 L620,610" stroke={C.crimsonHi} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${r(at('517', 0.5), 0.4) * 400} 500`} />
                  <g transform={`translate(${1120 + 300 * lens},${560 - 60 * lens})`} opacity={r(b, 0.4)}>
                    <circle r={96} fill="rgba(255,217,138,0.12)" stroke={C.goldHi} strokeWidth={10} />
                    <path d="M68,68 L140,140" stroke={C.goldHi} strokeWidth={18} strokeLinecap="round" />
                  </g>
                </Svg>
                <Label o={r(a + 0.2, 0.4)} x={480} y={720} text="返信のタイミングを操る" size={40} color={C.dim} font={SERIFB} />
                <div style={{position: 'absolute', left: 1020, top: 330, width: 760, opacity: r(b - 0.2, 0.4)}}>
                  <Msg o={1} side="r" size={36} text={<>この前話してくれた<span style={{background: `rgba(255,122,46,${0.25 + 0.45 * lens})`, borderRadius: 6, padding: '0 6px'}}>京都の話</span>が…</>} />
                </div>
                <Label o={lens} x={1400} y={600} text="あなたのことを覚えている" size={46} color={C.goldHi} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* 601〜603：実験「自分で選んだか」→ 現実「自分から動いているか」（足あと） */}
        <Shot t={t} w={g.D1} enter="zoom" exit="whipL" cam={[1.0, 1.05, 30, -30]}>
          {(() => {
            const a = S('601'), b = S('602'), c = S('603');
            const walk = ramp(t, c + 0.2, E('603') + 0.4);
            return (
              <>
                <div style={{position: 'absolute', left: 140, top: 190, width: 700, opacity: r(b - 0.2, 0.4), transform: `rotate(-2deg)`, padding: '30px 40px', borderRadius: 18, border: `3px solid ${GRAY}`, background: 'rgba(8,10,20,0.85)'}}>
                  <div style={{fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 6}}>実験</div>
                  <div style={{fontFamily: SERIF, fontSize: 52, color: C.ink, marginTop: 14}}>自分で相手を<span style={{color: PINK}}>選んだか</span></div>
                </div>
                <Svg>
                  <path d="M860,330 L1000,330" stroke={PINK} strokeWidth={8} strokeDasharray={`${r(c - 0.2, 0.4) * 140} 200`} />
                  <path d="M980,310 L1004,330 L980,350" stroke={PINK} strokeWidth={8} fill="none" opacity={r(c, 0.2)} />
                  {Array.from({length: 6}, (_, i) => (
                    <ellipse key={i} cx={1680 - i * 90} cy={880 - (i % 2) * 22} rx={20} ry={11} fill={WOMAN} opacity={walk * 6 > i + 1 ? 0.5 : 0} />
                  ))}
                  <Fig t={t} x={1720 - 480 * walk} y={870} s={1.45} color={WOMAN} female dir={-1} walk={walk > 0.02 && walk < 0.98 ? 1 : 0} />
                  <Fig t={t} x={1110} y={870} s={1.5} color={MAN} ph={2} />
                </Svg>
                <div style={{position: 'absolute', left: 1060, top: 190, width: 720, opacity: r(c - 0.1, 0.4), padding: '30px 40px', borderRadius: 18, border: `3px solid ${PINK}`, background: 'rgba(8,10,20,0.85)', boxShadow: `0 0 30px ${PINK}44`}}>
                  <div style={{fontFamily: SANS, fontSize: 30, color: PINK, letterSpacing: 6}}>現実の恋愛</div>
                  <div style={{fontFamily: SERIF, fontSize: 52, color: C.ink, marginTop: 14}}>相手が<span style={{color: PINK}}>自分から動いているか</span></div>
                </div>
                <Label o={r(a, 0.4) * (1 - r(b - 0.3, 0.3))} x={960} y={420} text="もう、あなたを選んでいる？" size={64} color={C.ink} />
              </>
            );
          })()}
        </Shot>

        {/* 604〜606：2018年 デイトン大学など。研究をまとめて分析 → 309の結果、5,422人（点が集まる） */}
        <Shot t={t} w={g.D2} enter="drop" exit="zoomOut" cam={[1.06, 1.0]}>
          {(() => {
            const a = S('605'), b = S('606');
            const gather = ramp(t, at('605', 0.55), at('605', 0.95));
            const n309 = cnt(309, at('606', 0.08), 1.6);
            const n5422 = cnt(5422, at('606', 0.5), 1.6);
            const rows = Math.floor(n5422 / 110), rem = n5422 % 110;
            return (
              <>
                <div style={{position: 'absolute', left: 140, top: 160, width: 760, opacity: r(S('604'), 0.4)}}>
                  <div style={{fontFamily: SERIF, color: PINK, fontSize: 170, lineHeight: 1, textShadow: `0 0 30px ${PINK}`, opacity: r(a - 0.2, 0.4)}}>
                    {cnt(2018, a, 1.2, 1995)}<span style={{fontSize: 64, color: C.ink}}>年</span>
                  </div>
                  <div style={{fontFamily: SERIF, fontSize: 54, color: C.ink, marginTop: 18, opacity: r(a + 0.4, 0.4)}}>アメリカ・デイトン大学など</div>
                  <div style={{fontFamily: SANS, fontSize: 34, color: C.dim, marginTop: 16, opacity: r(a + 1.2, 0.4)}}>惹かれているときの行動の研究を、まとめて分析</div>
                </div>
                <Svg>
                  {papers.map((p, i) => {
                    const g2 = cl(gather * 1.3 - p.d * 0.3);
                    const x = p.x + (1380 - p.x) * g2, y = p.y + (420 - p.y) * g2;
                    return (
                      <g key={i} transform={`translate(${x},${y + Math.sin(t * 1.4 + p.ph) * 8 * (1 - g2)}) rotate(${p.rot * (1 - g2)}) scale(${1 - 0.6 * g2})`} opacity={r(a + 0.2 + i * 0.04, 0.3) * (1 - r(b - 0.3, 0.4))}>
                        <rect x={-50} y={-64} width={100} height={128} rx={6} fill="rgba(243,236,224,0.85)" />
                        {[0, 1, 2, 3].map((k) => <rect key={k} x={-34} y={-44 + k * 24} width={68 - k * 10} height={8} rx={4} fill="#2a3048" opacity={0.6} />)}
                      </g>
                    );
                  })}
                  <g opacity={r(b - 0.2, 0.4)}>
                    {Array.from({length: n309}, (_, i) => (
                      <circle key={i} cx={1010 + (i % 21) * 22} cy={180 + Math.floor(i / 21) * 22} r={7} fill={PINK} opacity={0.85} />
                    ))}
                    <defs>
                      <pattern id="ppl7" x={1100} y={560} width={6} height={6} patternUnits="userSpaceOnUse">
                        <circle cx={3} cy={3} r={2.2} fill={C.goldHi} />
                      </pattern>
                    </defs>
                    <rect x={1100} y={560} width={660} height={rows * 6} fill="url(#ppl7)" />
                    <rect x={1100} y={560 + rows * 6} width={rem * 6} height={6} fill="url(#ppl7)" />
                  </g>
                </Svg>
                <div style={{position: 'absolute', left: 140, top: 560, opacity: r(b - 0.2, 0.4)}}>
                  <div style={{fontFamily: SERIF, fontSize: 60, color: C.ink}}>
                    <span style={{fontSize: 140, color: PINK, textShadow: `0 0 26px ${PINK}`}}>{n309}</span>の結果
                  </div>
                  <div style={{fontFamily: SERIF, fontSize: 60, color: C.ink, opacity: r(at('606', 0.45), 0.3)}}>
                    参加者 <span style={{fontSize: 120, color: C.goldHi, textShadow: `0 0 26px ${C.gold}`}}>{fmt(n5422)}</span>人
                  </div>
                </div>
              </>
            );
          })()}
        </Shot>

        {/* 607〜611：強さのはしご。間接（目線・笑顔・まね）より、直接（近づく・話しかける） */}
        <Shot t={t} w={g.D3} enter="whipR" exit="punch" cam={[1.0, 1.05, 0, 0, 30, -20]}>
          {(() => {
            const a = S('607'), b = S('608'), c = S('610');
            const up = ramp(t, at('609', 0.1), at('609', 0.5));
            const low = [['目を合わせる', 'eye'], ['笑う', 'smile'], ['しぐさをまねる', 'mirror']] as const;
            const high = [['相手に近づく', 'step'], ['相手に話しかける', 'talk']] as const;
            const icon = (k: string, col: string) => {
              switch (k) {
                case 'eye': return <g><ellipse rx={30} ry={18} fill="none" stroke={col} strokeWidth={5} /><circle r={9 * ((t % 3) < 0.12 ? 0.2 : 1)} fill={col} /></g>;
                case 'smile': return <g fill="none" stroke={col} strokeWidth={5} strokeLinecap="round"><circle r={28} /><path d="M-14,4 Q0,20 14,4" /><circle cx={-10} cy={-8} r={2} fill={col} /><circle cx={10} cy={-8} r={2} fill={col} /></g>;
                case 'mirror': return <g fill="none" stroke={col} strokeWidth={5} strokeLinecap="round"><path d={`M-30,0 L-6,0 M-14,-8 L-6,0 L-14,8`} transform={`translate(${Math.sin(t * 3) * 3},0)`} /><path d="M30,0 L6,0 M14,-8 L6,0 L14,8" transform={`translate(${-Math.sin(t * 3) * 3},0)`} /></g>;
                case 'step': return <g fill={col}><ellipse cx={-10} cy={8 + Math.sin(t * 5) * 3} rx={9} ry={15} /><ellipse cx={12} cy={-8 - Math.sin(t * 5) * 3} rx={9} ry={15} /></g>;
                default: return <g><rect x={-30} y={-22} width={60} height={38} rx={14} fill="none" stroke={col} strokeWidth={5} /><path d="M-12,16 L-18,28 L0,16" fill={col} /></g>;
              }
            };
            return (
              <>
                <Svg>
                  <g opacity={r(a, 0.4)}>
                    <path d="M260,880 L260,170" stroke="rgba(243,236,224,0.6)" strokeWidth={6} />
                    <path d="M236,200 L260,160 L284,200" stroke="rgba(243,236,224,0.6)" strokeWidth={6} fill="none" />
                    <text x={300} y={190} fill={C.ink} fontFamily={SANS} fontSize={30}>惹かれる気持ちと、強く結びつく</text>
                    <rect x={330} y={600} width={1340} height={200} rx={20} fill="rgba(127,216,255,0.06)" stroke="rgba(127,216,255,0.35)" strokeWidth={3} />
                    <text x={360} y={650} fill={BLUE} fontFamily={SANS} fontSize={30}>間接的な行動</text>
                  </g>
                  <g opacity={r(b, 0.4)}>
                    <rect x={330} y={270} width={1340} height={200} rx={20} fill={`rgba(255,122,168,${0.06 + 0.08 * up})`} stroke={PINK} strokeWidth={3 + 3 * up} style={{filter: up > 0.5 ? `drop-shadow(0 0 ${14 * up}px ${PINK})` : undefined}} />
                    <text x={360} y={320} fill={PINK} fontFamily={SANS} fontSize={30}>直接的な行動</text>
                    <path d="M1600,580 L1600,500" stroke={PINK} strokeWidth={8} opacity={up} />
                    <path d="M1580,520 L1600,490 L1620,520" stroke={PINK} strokeWidth={8} fill="none" opacity={up} />
                    <text x={1600} y={560} textAnchor="end" dx={-30} fill={PINK} fontFamily={SERIFB} fontSize={34} opacity={up}>より強い</text>
                  </g>
                  {low.map(([, k], i) => (
                    <g key={i} transform={`translate(${520 + i * 380},720)`} opacity={r(at('607', 0.3 + i * 0.22), 0.3)}>{icon(k, BLUE)}</g>
                  ))}
                  {high.map(([, k], i) => (
                    <g key={i} transform={`translate(${620 + i * 520},390)`} opacity={r(S('609') + i * 1.4, 0.3)}>{icon(k, PINK)}</g>
                  ))}
                </Svg>
                {low.map(([s], i) => (
                  <Label key={i} o={r(at('607', 0.3 + i * 0.22), 0.3)} x={520 + i * 380} y={760} text={s} size={34} font={SERIFB} />
                ))}
                {high.map(([s], i) => (
                  <Label key={i} o={r(S('609') + i * 1.4, 0.3)} x={620 + i * 520} y={430} text={s} size={44} font={SERIFB} color={C.ink} />
                ))}
                <Tag x={1000} y={815} o={r(c + 0.3, 0.4)} text="礼儀でも、愛想でも出てくる" color={GRAY} size={34} />
              </>
            );
          })()}
        </Shot>

        {/* 612〜617：LINE で見るべき3つ（チェックが入る）→ 丁寧さ・絵文字は当てにならない */}
        <Shot t={t} w={g.D4} enter="iris" exit="whipL" cam={[1.0, 1.04, -20, 20]}>
          {(() => {
            const a = S('612');
            const items = [['613', '相手から、質問が返ってくる'], ['614', '相手から、話題を広げてくる'], ['615', '次に会う日の候補を、相手が出す']];
            const fake = r(S('616') - 0.2, 0.4);
            return (
              <>
                <Phone x={480} y={120} w={520} h={800} title="彼女">
                  <Msg o={r(at('613', 0.4), 0.3)} side="l" text="〇〇さんは、休みの日は何してるんですか？" size={26} />
                  <Msg o={r(at('614', 0.4), 0.3)} side="l" text="そういえば、あのお店の近くにも…" size={26} />
                  <Msg o={r(at('615', 0.5), 0.3)} side="l" text="来週の土曜なら空いてます！" size={26} />
                </Phone>
                <div style={{position: 'absolute', left: 860, top: 170, opacity: r(a, 0.4)}}>
                  <div style={{fontFamily: SERIF, fontSize: 56, color: C.ink, marginBottom: 30}}>LINEで見るべき<span style={{color: PINK, fontSize: 80}}>3</span>つ</div>
                  {items.map(([id, s], i) => {
                    const p = r(S(id) + 0.2, 0.3), ck = r(at(id, 0.6), 0.25);
                    return (
                      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, marginBottom: 30, opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
                        <div style={{width: 64, height: 64, borderRadius: 12, border: `4px solid ${PINK}`, fontSize: 52, lineHeight: '58px', textAlign: 'center', color: PINK, fontFamily: SANS, transform: `scale(${1 + 0.3 * (ck > 0 && ck < 1 ? 1 : 0)})`}}>{ck > 0.5 ? '✓' : ''}</div>
                        <div style={{fontFamily: SERIFB, fontSize: 46, color: C.ink}}>{s}</div>
                      </div>
                    );
                  })}
                </div>
                <div style={{position: 'absolute', left: 860, top: 640, display: 'flex', gap: 24, opacity: fake}}>
                  <Tag x={180} y={0} o={1} text="丁寧な返信" color={GRAY} size={36} strike={r(S('616') + 1.2, 0.4)} />
                  <Tag x={500} y={0} o={1} text="絵文字の多さ" color={GRAY} size={36} strike={r(S('616') + 1.6, 0.4)} />
                </div>
                <Label o={r(S('617') + 0.6, 0.4)} x={1200} y={760} text="＝ 笑顔や目線と同じ、礼儀でも出る行動" size={38} color={C.dim} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* x01〜x03（v3.2・社長の経験則 E03）：丁寧で絵文字の多い LINE の正体＝社交辞令・義務感・キープ。彼女の肩に「返さなきゃ」の荷物 */}
        <Shot t={t} w={g.X1} enter="whipL" exit="blur" cam={[1.02, 1.08, 20, -20]}>
          {(() => {
            const a = S('x01'), b = S('x02'), c = S('x03');
            const kinds = ['社交辞令', '「とりあえず返さなきゃ」', 'キープ'];
            const load = r(at('x03', 0.3), 0.8);
            return (
              <>
                <Phone x={430} y={110} w={500} h={780} title="彼女">
                  <Msg o={r(a + 0.1, 0.3)} side="l" text="今日はありがとうございました😊✨" size={27} />
                  <Msg o={r(a + 0.7, 0.3)} side="l" text="とっても楽しかったです🍷💕" size={27} />
                  <Msg o={r(a + 1.3, 0.3)} side="r" text="こちらこそ！また行きましょう" size={27} read={1} />
                  <Msg o={r(a + 1.9, 0.3)} side="l" text="ぜひぜひ〜🙌🌸" size={27} />
                </Phone>
                {kinds.map((k, i) => {
                  const p = r(at('x02', 0.05 + i * 0.3), 0.35);
                  return <Tag key={i} x={1250} y={200 + i * 130} o={p} text={k} color={i === 2 ? C.crimsonHi : PINK} size={50} />;
                })}
                <Svg>
                  <Fig t={t} x={1250} y={980} s={1.25} color={WOMAN} female droop={0.5 * load} lean={0.25 * load} ph={1} />
                  <g transform={`translate(1250,${700 + (1 - load) * -260})`} opacity={load}>
                    <rect x={-150} y={-70} width={300} height={90} rx={10} fill="rgba(60,40,50,0.92)" stroke={C.crimsonHi} strokeWidth={3} />
                    <text x={0} y={-12} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink}>返さなきゃ</text>
                  </g>
                </Svg>
                <Label o={r(c + 0.2, 0.4) * (b > 0 ? 1 : 1)} x={1250} y={548} text="あなたのLINE ＝ 返す負担" size={40} color={C.dim} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* x04〜x05（E03）：デートの打診 → 「予定が合わない」「また今度」で先延ばし。砂時計が落ち切る */}
        <Shot t={t} w={g.X2} enter="drop" exit="whipR" cam={[1.0, 1.06]}>
          {(() => {
            const a = S('x04'), b = S('x05');
            const asks = [['土曜、ご飯どうですか？', 'ごめんなさい、その日は予定が合わなくて🙏'], ['来週はどうでしょう？', 'また今度ぜひ😊'], ['再来週の金曜は？', 'ちょっとバタバタしてて…また連絡しますね']];
            const sand = r(b, Math.max(0.5, E('x05') - b));
            return (
              <>
                <div style={{position: 'absolute', left: 120, top: 120, width: 1000}}>
                  {asks.map(([q, ans], i) => {
                    const p = r(a + 0.4 + i * 1.6, 0.3), p2 = r(a + 1.1 + i * 1.6, 0.3);
                    return (
                      <div key={i} style={{marginBottom: 34}}>
                        <div style={{display: 'flex', justifyContent: 'flex-end'}}><div style={{opacity: p, fontFamily: SANS, fontSize: 30, padding: '12px 22px', borderRadius: 22, background: 'rgba(125,255,176,0.9)', color: '#10131c'}}>{q}</div></div>
                        <div style={{opacity: p2, marginTop: 12, fontFamily: SANS, fontSize: 30, padding: '12px 22px', borderRadius: 22, background: 'rgba(243,236,224,0.93)', color: '#10131c', display: 'inline-block', filter: `grayscale(${p2})`}}>{ans}</div>
                      </div>
                    );
                  })}
                </div>
                <Svg>
                  <g transform="translate(1520,520)">
                    <path d="M-120,-260 L120,-260 L10,-10 L120,240 L-120,240 L-10,-10 Z" fill="none" stroke={C.gold} strokeWidth={6} />
                    <path d={`M${-100 + 90 * sand},${-240 + 220 * sand} L${100 - 90 * sand},${-240 + 220 * sand} L0,-14 Z`} fill={C.goldHi} opacity={0.85} />
                    <path d={`M-100,220 L100,220 L${60 - 60 * sand},${220 - 200 * sand} L${-60 + 60 * sand},${220 - 200 * sand} Z`} fill={C.goldHi} opacity={0.85} />
                    <rect x={-3} y={-14} width={6} height={230} fill={C.goldHi} opacity={sand < 1 ? 0.7 : 0} />
                  </g>
                </Svg>
                <Label o={r(b + 0.3, 0.4)} x={1520} y={800} text="お互いの時間の無駄" size={44} color={C.crimsonHi} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* x06〜x10（E01）：本気になった女性に起きる変化。返信の速さ・回数は人それぞれ → 会話が「表面」から「内側」へ変わる */}
        <Shot t={t} w={g.X3} enter="iris" exit="fade" cam={[1.0, 1.06, 0, 0, 10, -10]}>
          {(() => {
            const a = S('x06'), b = S('x07'), c = S('x08'), d = S('x09'), e = S('x10');
            const fast = r(b + 0.3, 0.4), slow = r(at('x07', 0.5), 0.4), gone = r(c - 0.3, 0.5);
            const surface = ['今日は寒いですね', 'お疲れさまです😊', 'いいですね！'];
            const inner = ['実は、仕事でずっと悩んでて…', '家族のことなんですけど…', '昔付き合ってた人がね…', '誰にも言ったことないんだけど…'];
            const dive = r(d, Math.max(0.6, E('x09') - d));
            return (
              <>
                <Label o={r(a, 0.4) * (1 - gone)} x={960} y={110} text="本気になった女性に、必ず起きる変化" size={56} font={SERIF} />
                <div style={{position: 'absolute', left: 260, top: 250, width: 600, opacity: fast * (1 - gone)}}>
                  <div style={{fontFamily: SERIFB, fontSize: 40, color: C.ink, marginBottom: 20}}>すぐ返す人</div>
                  {[0, 1, 2, 3].map((i) => <div key={i} style={{width: 360 - i * 40, height: 44, borderRadius: 22, marginBottom: 14, background: 'rgba(243,236,224,0.85)', opacity: r(b + 0.4 + i * 0.25, 0.2)}} />)}
                </div>
                <div style={{position: 'absolute', left: 1080, top: 250, width: 600, opacity: slow * (1 - gone)}}>
                  <div style={{fontFamily: SERIFB, fontSize: 40, color: C.ink, marginBottom: 20}}>1日に送る数を決めている人</div>
                  <IconBox t={t} />
                </div>
                <Tag x={960} y={680} o={r(at('x07', 0.85), 0.3) * (1 - gone)} text="速さ・回数は、人それぞれ" color={GRAY} size={44} />
                <Svg>
                  <g opacity={r(c, 0.4)}>
                    <line x1={960} y1={160} x2={960} y2={900} stroke={C.gold} strokeWidth={2} strokeDasharray="10 10" opacity={0.5} />
                    <text x={560} y={190} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.dim}>表面の会話</text>
                    <text x={1360} y={190} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={PINK}>自分の内側の話</text>
                    <Fig t={t} x={960} y={1000} s={1.1} color={WOMAN} female talk={dive} ph={2} />
                  </g>
                </Svg>
                {surface.map((m, i) => (
                  <div key={'s' + i} style={{position: 'absolute', left: 340, top: 260 + i * 110, opacity: r(c + 0.2 + i * 0.2, 0.3) * (1 - 0.6 * dive), fontFamily: SANS, fontSize: 30, padding: '12px 22px', borderRadius: 22, background: 'rgba(243,236,224,0.6)', color: '#10131c', filter: `grayscale(${dive})`}}>{m}</div>
                ))}
                {inner.map((m, i) => (
                  <div key={'i' + i} style={{position: 'absolute', left: 1080, top: 250 + i * 120, opacity: r(d + i * 0.45, 0.35), transform: `translateX(${(1 - r(d + i * 0.45, 0.35)) * 60}px)`, fontFamily: SANS, fontSize: 30, padding: '12px 22px', borderRadius: 22, background: 'rgba(255,122,168,0.92)', color: '#10131c', boxShadow: `0 0 ${18 + 14 * Math.sin(t * 3 + i)}px ${PINK}`}}>{m}</div>
                ))}
                <Heart2 t={t} o={r(e, 0.5)} />
              </>
            );
          })()}
        </Shot>

        {/* 618〜622：断られる不安の壁。「選んだ理由」が届くと壁が消え、相手が自分から動く（上がる） */}
        <Shot t={t} w={g.D5} enter="rise" exit="iris" cam={[1.05, 1.0]}>
          {(() => {
            const a = S('619'), b = S('620'), c = S('621'), d = S('622');
            const card = ramp(t, at('621', 0.35), at('621', 0.8));
            const melt = ramp(t, at('622', 0.2), at('622', 0.6));
            const go = ramp(t, at('622', 0.5), E('622') + 0.4);
            const bounce = (k: number) => {
              const ph = ((t - a) * 0.6 + k * 0.5) % 1;
              return ph;
            };
            return (
              <>
                <Svg>
                  <Fig t={t} x={500} y={880} s={1.55} color={MAN} wave={card > 0 && card < 1 ? 1 : 0} />
                  <Fig t={t} x={1500 - 420 * go} y={880} s={1.5} color={WOMAN} female dir={-1} ph={1} walk={go > 0.02 && go < 0.98 ? 1 : 0} droop={0.3 * (1 - melt)} />
                  <g opacity={r(a - 0.2, 0.5) * (1 - melt)}>
                    {Array.from({length: 9}, (_, i) => (
                      <rect key={i} x={1110 + Math.sin(t * 2 + i) * 4 + melt * (i - 4) * 30} y={250 + i * 70 + melt * 200} width={44} height={60} rx={6} fill={`rgba(185,164,255,${0.3 + 0.15 * Math.sin(t * 3 + i)})`} stroke={VIOLET} strokeWidth={2} />
                    ))}
                    <text x={1132} y={225} textAnchor="middle" fill={VIOLET} fontFamily={SERIFB} fontSize={38}>断られる不安</text>
                  </g>
                  {t > a + 3.4 && t < c &&
                    [0, 1].map((k) => {
                      const ph = bounce(k);
                      const x = 1420 - 280 * Math.sin(ph * Math.PI);
                      return (
                        <g key={k} transform={`translate(${x},${470 + k * 150})`} opacity={0.8}>
                          <path d="M30,0 L-30,0 M-14,-14 L-30,0 L-14,14" stroke={PINK} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="8 6" />
                        </g>
                      );
                    })}
                  <g transform={`translate(${620 + 480 * card},${540 - Math.sin(card * Math.PI) * 140}) rotate(${-8 + 16 * card})`} opacity={r(at('621', 0.3), 0.3) * (1 - r(at('622', 0.4), 0.4))}>
                    <rect x={-120} y={-70} width={240} height={140} rx={14} fill="rgba(255,217,138,0.95)" />
                    <text y={12} textAnchor="middle" fill="#2a1a08" fontFamily={SERIF} fontSize={36}>選んだ理由</text>
                  </g>
                </Svg>
                {t > a + 3.4 && t < c && (
                  <>
                    <Label o={1} x={1290} y={400} text="近づく" size={32} color={PINK} font={SANS} />
                    <Label o={1} x={1290} y={550} text="話しかける" size={32} color={PINK} font={SANS} />
                  </>
                )}
                <div style={{position: 'absolute', left: 1500, top: 120, transform: 'translateX(-50%)', opacity: fadeWin(t, b, c + 0.4, 0.3), display: 'flex', gap: 16}}>
                  {[1, 0, 0].map((v, i) => (
                    <div key={i} style={{width: 70, height: 70, borderRadius: 12, border: `4px solid ${v ? PINK : GRAY}`, fontSize: 56, lineHeight: '64px', textAlign: 'center', color: PINK, fontFamily: SANS}}>{v ? '✓' : ''}</div>
                  ))}
                </div>
                <Label o={fadeWin(t, b + 0.3, c + 0.4, 0.3)} x={1500} y={220} text="すぐにはそろわない" size={36} color={C.dim} font={SERIFB} />
                <Tag x={960} y={110} o={r(S('618'), 0.4) * (1 - r(a - 0.2, 0.3))} text="もう1つの注意点" color={C.crimsonHi} size={44} />
                <Label o={go} x={1080} y={150} text="相手が、自分から動きやすくなる" size={48} color={PINK} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* 901〜909：3段階の道のり（選ばれる前 → 動き始め → 選ばれた後）。光の玉が進む */}
        <Shot t={t} w={g.Z1} enter="blur" exit="whipR" cam={[1.0, 1.06, 40, -40]}>
          {(() => {
            const a = S('901');
            const nodes = [{x: 360, lab: '選ばれる前', c: BLUE}, {x: 960, lab: '動き始め', c: GREEN}, {x: 1560, lab: '選ばれた後', c: PINK}];
            const pos = S('905') > t ? 0 : t < S('907') ? ramp(t, S('905') - 0.3, S('905') + 0.6) : 1 + ramp(t, S('909') - 0.2, S('909') + 0.8);
            const bx = 360 + 600 * pos;
            const s1 = fadeWin(t, S('903') - 0.1, S('905') - 0.1, 0.3), s2 = fadeWin(t, S('906') - 0.2, S('909') - 0.2, 0.3);
            return (
              <>
                <Svg>
                  <path d="M360,440 L1560,440" stroke="rgba(243,236,224,0.35)" strokeWidth={8} strokeDasharray="20 14" opacity={r(a, 0.4)} />
                  <path d={`M360,440 L${bx},440`} stroke={C.goldHi} strokeWidth={8} />
                  {nodes.map((n, i) => (
                    <g key={i} opacity={r(a + i * 0.3, 0.4)}>
                      <circle cx={n.x} cy={440} r={46} fill="rgba(8,10,20,0.9)" stroke={n.c} strokeWidth={6} />
                      <text x={n.x} y={456} textAnchor="middle" fill={n.c} fontFamily={SERIF} fontSize={44}>{i + 1}</text>
                    </g>
                  ))}
                  <circle cx={bx} cy={440} r={20 + 4 * Math.sin(t * 6)} fill={C.goldHi} style={{filter: `drop-shadow(0 0 22px ${C.goldHi})`}} opacity={r(S('902'), 0.3)} />
                </Svg>
                {nodes.map((n, i) => (
                  <Label key={i} o={r(a + i * 0.3, 0.4)} x={n.x} y={300} text={n.lab} size={48} color={n.c} font={SERIFB} />
                ))}
                <div style={{position: 'absolute', left: 360, top: 540, transform: 'translateX(-30%)', opacity: s1}}>
                  <Tag x={200} y={0} o={r(S('903') + 1.5, 0.3)} text="「選んだ理由」を伝える" color={BLUE} size={40} />
                  <div style={{position: 'absolute', left: -20, top: 110, display: 'flex', gap: 14, whiteSpace: 'nowrap', fontFamily: SERIFB, fontSize: 36, color: C.ink, opacity: r(S('904'), 0.3)}}>
                    {['覚える', '掘り下げる', '次の約束'].map((s, i) => (
                      <span key={i} style={{opacity: r(S('904') + i * 0.7, 0.3)}}>{i ? <span style={{color: C.goldHi, margin: '0 10px'}}>→</span> : null}{s}</span>
                    ))}
                  </div>
                </div>
                <div style={{position: 'absolute', left: 960, top: 540, transform: 'translateX(-50%)', opacity: s2, textAlign: 'center'}}>
                  <div style={{fontFamily: SERIFB, fontSize: 36, color: C.ink, whiteSpace: 'nowrap'}}>質問・話題・次の日程が、相手から</div>
                  <div style={{marginTop: 30, opacity: r(S('907'), 0.4), display: 'inline-flex', alignItems: 'center', gap: 24, padding: '14px 34px', border: `3px solid ${GREEN}`, borderRadius: 40}}>
                    <svg width={70} height={70} viewBox="-55 -55 110 110"><IconClock c={GREEN} t={t} spin={1} /></svg>
                    <span style={{fontFamily: SERIF, fontSize: 48, color: GREEN}}>ここで初めて、少しの余白</span>
                  </div>
                  <div style={{marginTop: 24, fontFamily: SANS, fontSize: 32, color: C.dim, opacity: r(S('908'), 0.4)}}>LINEを少し遅らせる／誘いに全部は飛びつかない</div>
                </div>
              </>
            );
          })()}
        </Shot>

        {/* 910〜912：余白は使いすぎない。「欲しい」は上がるが「好き」は上がらない → 「好き」を育てる側に戻る */}
        <Shot t={t} w={g.Z2} enter="whipR" exit="flip" cam={[1.04, 1.0]}>
          {(() => {
            const a = S('910'), b = S('911'), c = S('912');
            const want = 0.25 + 0.55 * ramp(t, a + 0.3, b + 1.5);
            const like = 0.3 + 0.5 * ramp(t, at('912', 0.5), E('912') + 0.4);
            const bar = (x: number, v: number, col: string, lab: string) => (
              <g>
                <rect x={x - 90} y={260} width={180} height={520} rx={16} fill="rgba(8,10,20,0.7)" stroke="rgba(243,236,224,0.3)" strokeWidth={3} />
                <rect x={x - 76} y={774 - 506 * v} width={152} height={506 * v} rx={10} fill={col} opacity={0.85} style={{filter: `drop-shadow(0 0 16px ${col})`}} />
                <text x={x} y={850} textAnchor="middle" fill={col} fontFamily={SERIF} fontSize={60}>{lab}</text>
              </g>
            );
            return (
              <>
                <Svg>
                  {bar(760, want, C.goldHi, '欲しい')}
                  {bar(1160, like, PINK, '好き')}
                  {t > c && <g transform={`translate(1360,${300 + Math.sin(t * 2) * 8})`} opacity={r(c + 0.4, 0.4)}>
                    <path d="M-50,40 L-50,-10 L40,-10 L60,40 Z" fill="none" stroke={GREEN} strokeWidth={6} />
                    <path d="M40,-10 L90,-50" stroke={GREEN} strokeWidth={6} />
                    {[0, 1, 2].map((k) => <circle key={k} cx={-60 - k * 14} cy={60 + ((t * 80 + k * 20) % 60)} r={5} fill={BLUE} opacity={0.8} />)}
                  </g>}
                </Svg>
                <Tag x={960} y={110} o={r(a - 0.2, 0.4)} text="余白は、使いすぎない" color={C.goldHi} size={44} />
                <Label o={r(b + 0.6, 0.4) * (1 - r(c - 0.2, 0.3))} x={1500} y={470} text="駆け引きで上がるのは、こっちだけ" size={36} color={C.goldHi} font={SERIFB} />
                <Label o={r(c + 0.6, 0.4)} x={1500} y={470} text="「好き」を育てる側に戻る" size={42} color={PINK} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* 913〜915：1回目の食事のあとの LINE。「また絶対会いたいです」を消し、1文字ずつ打ち直す */}
        <Shot t={t} w={g.Z3} enter="drop" exit="fade" cam={[1.0, 1.05, 0, 0, 10, -10]}>
          {(() => {
            const a = S('913'), b = S('914'), c = S('915');
            const old = 1 - r(at('914', 0.75), 0.5);
            const msg = '〇〇さんが話してくれた、学生時代に1人で行った京都の話が面白くて、帰りの電車でもずっと思い出していました。次は、その時に行けなかったと言っていた店に、一緒に行きませんか';
            const chars = Array.from(msg);
            const n = Math.floor(chars.length * cl((t - c - 0.1) / Math.max(1, E('915') - c - 0.9)));
            const caret = Math.floor(t * 2) % 2 === 0;
            return (
              <>
                <Phone x={960} y={70} w={900} h={840} title="彼女">
                  <div style={{fontFamily: SANS, fontSize: 24, color: C.dim, textAlign: 'center', marginBottom: 20, opacity: r(a, 0.3)}}>1回目の食事のあと</div>
                  <div style={{opacity: old}}>
                    <Msg o={r(a + 0.4, 0.3)} side="r" text="また絶対会いたいです" size={38} strike={r(at('914', 0.35), 0.4)} />
                  </div>
                  {t > c - 0.2 && (
                    <div style={{marginTop: -60}}>
                      <Msg o={r(c - 0.2, 0.3)} side="r" size={36} glow={n >= chars.length ? 'rgba(255,217,138,0.6)' : undefined}
                        text={<>{chars.slice(0, n).join('')}<span style={{opacity: caret && n < chars.length ? 1 : 0}}>｜</span></>} />
                    </div>
                  )}
                </Phone>
                <Tag x={960} y={560} o={fadeWin(t, b + 0.2, c - 0.2, 0.3)} text="代わりに送るべき一文は？" color={C.goldHi} size={36} />
              </>
            );
          })()}
        </Shot>

        {/* 916〜919：好意の量は同じ。違いは中身（文に札が付く） */}
        <Shot t={t} w={g.Z4} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
          {(() => {
            const a = S('916'), b = S('917'), c = S('918'), d = S('919');
            const hl = (on: number, col: string) => ({background: `rgba(${col},${0.15 + 0.5 * on})`, borderRadius: 6, padding: '0 4px'});
            const p1 = r(at('917', 0.2), 0.4), p2 = r(at('917', 0.55), 0.4), p3 = r(c + 0.4, 0.4), p4 = r(d + 0.2, 0.4);
            return (
              <>
                <Svg>
                  {[480, 1310].map((x, i) => (
                    <g key={i} transform={`translate(${x},${220 + Math.sin(t * 2 + i) * 5}) scale(${1 + 0.04 * Math.sin(t * 4)})`} opacity={r(a + i * 0.3, 0.4)}>
                      <path d={heartD(150)} fill={PINK} style={{filter: `drop-shadow(0 0 20px ${PINK})`}} />
                    </g>
                  ))}
                  <text x={895} y={240} textAnchor="middle" fill={C.ink} fontFamily={SERIF} fontSize={90} opacity={r(a + 0.8, 0.4)}>＝</text>
                </Svg>
                <Label o={r(a + 0.4, 0.4)} x={895} y={80} text="好意の量は、ほとんど同じ" size={44} color={C.ink} font={SERIFB} />
                <div style={{position: 'absolute', left: 250, top: 380, width: 460, opacity: r(a, 0.4)}}>
                  <Msg o={1} side="r" text="また絶対会いたいです" size={34} />
                </div>
                <div style={{position: 'absolute', left: 840, top: 340, width: 900, opacity: r(a + 0.3, 0.4)}}>
                  <Msg o={1} side="r" size={30} text={<>
                    〇〇さんが話してくれた、<span style={hl(p1, '127,216,255')}>学生時代に1人で行った京都の話</span>が面白くて、帰りの電車でもずっと思い出していました。次は、
                    <span style={hl(p3, '255,122,46')}>その時に行けなかったと言っていた店</span>に、<span style={hl(Math.max(p2, p4), '255,122,168')}>一緒に行きませんか</span>
                  </>} />
                </div>
                <Tag x={820} y={680} o={p1} text="彼女の話を、聞いていた" color={BLUE} size={34} />
                <Tag x={1460} y={680} o={p2} text="ほかの誰でもなく、彼女を選んだ" color={PINK} size={34} />
                <Tag x={820} y={780} o={p3} text="＝ フォローアップの質問" color={C.key} size={34} />
                <Tag x={1460} y={780} o={p4} text="次の約束＝彼女のための予定" color={C.goldHi} size={34} />
              </>
            );
          })()}
        </Shot>

        {/* 920〜922：追われる男と、忘れられる男（左右に割れる） */}
        <Shot t={t} w={g.Z5} enter="punch" exit="iris" cam={[1.05, 1.0]}>
          {(() => {
            const a = S('920');
            const fade = ramp(t, a + 0.6, a + 3.5);
            const come = ramp(t, a + 0.4, a + 3.4);
            return (
              <>
                <Svg>
                  <rect x={958} y={120} width={4} height={780} fill="rgba(243,236,224,0.3)" />
                  <Fig t={t} x={300} y={860} s={1.45} color={MAN} />
                  <Fig t={t} x={820 - 340 * come} y={860} s={1.4} color={WOMAN} female dir={-1} walk={come < 0.98 ? 1 : 0} ph={1} />
                  {Array.from({length: 5}, (_, i) => {
                    const ph = (t * 0.5 + i / 5) % 1;
                    return <path key={i} d={heartD(40)} transform={`translate(${360 + i * 40},${600 - ph * 300})`} fill={PINK} opacity={Math.sin(ph * Math.PI) * come} />;
                  })}
                  <g opacity={1 - 0.85 * fade}>
                    <Fig t={t} x={1440} y={860} s={1.45} color={MAN} droop={0.5} />
                  </g>
                  {Array.from({length: 26}, (_, i) => {
                    const q = (i * 37) % 26 / 26;
                    return <circle key={i} cx={1420 + (q - 0.5) * 120 + fade * (q - 0.5) * 260} cy={640 + (i % 7) * 30 - fade * 200 * q} r={5} fill={MAN} opacity={fade * (1 - fade * 0.7)} />;
                  })}
                </Svg>
                <Label o={r(a, 0.3)} x={480} y={150} text="追われる男" size={70} color={PINK} />
                <Label o={r(a + 0.6, 0.3)} x={1440} y={150} text="忘れられる男" size={70} color={GRAY} />
                <Tag x={1440} y={280} o={r(S('921'), 0.4)} text="好意を隠したかどうか、ではない" color={GRAY} size={34} strike={0} mark="✕" />
              </>
            );
          })()}
        </Shot>

        {/* 923：恋にも欲にも、理屈があります */}
        <Shot t={t} w={g.Z6} enter="blur" exit="fade" cam={[1.0, 1.05]}>
          {(() => {
            const a = S('923');
            const ch = Array.from('恋にも欲にも、理屈があります');
            return (
              <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                <div style={{marginTop: -60, fontFamily: SERIF, fontSize: 104, letterSpacing: 8, whiteSpace: 'nowrap'}}>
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

        {/* エンドカード（チャンネル名・チャンネル登録） */}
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
                  <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 22, padding: '22px 56px', borderRadius: 60, background: `linear-gradient(90deg, ${C.crimson}, ${C.crimsonHi})`, boxShadow: `0 0 ${30 + 30 * press}px ${C.crimsonHi}`, opacity: pBtn, transform: `scale(${1 - 0.06 * press})`}}>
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
      <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.2 * flash, pointerEvents: 'none'}} />

      {/* 強調テロップ */}
      {TT.map((x) => (
        <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />
      ))}

      <Subs t={t} subs={subs} telops={telops} />
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu7C: React.FC<Body7CProps> = (p) => <Body7C {...p} />;
