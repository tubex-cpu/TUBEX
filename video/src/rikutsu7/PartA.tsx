// 恋と欲の化学 rikutsu-007「好意を隠して駆け引きする男が、女性に追いかけられる時と、そのまま忘れられる時の決定的な違い」パートA（冒頭・タイトル・通説の否定・第1章）。
// 社長 2026-12-07「動画制作して」（台本 v3.1）＋ 2026-12-06「動画のアニメーションは毎回同じで見ている人が単調と感じないように最高のエンタメ作品に仕上げて」。
// 006 と絵の発想を変える：スマホのトーク画面・左右分割（追われる男／忘れられる男）・分かれ道・プロフィールカード・スピードデートの図解・壁と信号・はずみ車。
// 文ごとの時間は episodes/rikutsu-007-vague-interest/video/partA_timeline.json。絵はすべて SVG/HTML の自作。数字は台本にあるものだけ（研究の数値は出さず、上がる・下がるの向きだけ示す）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, cl, ramp, fadeWin, rng, useFonts, LabBackground, Telop, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body7AProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const MAN = '#cfd8ea', WOMAN = '#f3c9c2', COLD = '#7fd8ff', WARM = '#ff9a4a', GRAY = '#6d7387';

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
/** 全身の人（呼吸・首・まばたき。walk で歩く） */
const Fig: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; walk?: number; ph?: number; o?: number; dir?: 1 | -1; lean?: number; droop?: number}> = ({t, x, y, s = 1, color, female, walk = 0, ph = 0, o = 1, dir = 1, lean = 0, droop = 0}) => {
  const a = Math.sin(t * 4.2 + ph) * walk;
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4 * walk + Math.sin(t * 1.7 + ph) * 2.2;
  const nod = Math.sin(t * 0.9 + ph * 2) * 4 + droop * 18;
  const blink = ((t + ph) % 3.4) < 0.12 ? 0.1 : 1;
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
        </g>
        <g transform={`rotate(${-a * 18 + Math.sin(t * 1.3 + ph) * 3},0,-130)`}><rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} /></g>
      </g>
    </g>
  );
};
const Heart: React.FC<{x: number; y: number; s?: number; color?: string; o?: number}> = ({x, y, s = 1, color = C.crimsonHi, o = 1}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
);
const Tag: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number; w?: number; strike?: number}> = ({x, y, o, text, color = C.gold, size = 34, w = 600, strike = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: C.ink, letterSpacing: 3, padding: '10px 26px', border: `1.5px solid ${color}`, borderRadius: 6, background: 'rgba(8,10,20,0.75)', whiteSpace: 'nowrap'}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );
/** はんこ（斜めに押される） */
const Stamp: React.FC<{x: number; y: number; p: number; text: string; color?: string; size?: number; rot?: number}> = ({x, y, p, text, color = C.crimsonHi, size = 64, rot = -12}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1 + 1.6 * (1 - p)})`, opacity: cl(p * 1.6), fontFamily: SERIF, fontSize: size, color, letterSpacing: 6,
      border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px', whiteSpace: 'nowrap', textShadow: `0 0 16px ${color}`, boxShadow: `0 0 26px ${color}55`}}>{text}</div>
  );
/** スマホ */
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 460, h = 820, o = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '5px solid rgba(255,245,230,0.8)', background: 'linear-gradient(170deg, #1a2140, #080a14)',
    boxShadow: '0 0 70px rgba(140,170,255,0.3)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: w / 2 - 50, top: 16, width: 100, height: 12, borderRadius: 6, background: 'rgba(255,245,230,0.4)'}} />
    {children}
  </div>
);

// ---------- 007 の部品 ----------
/** トークの吹き出し（me=自分＝右・明るい色） */
const Bubble: React.FC<{x: number; y: number; p: number; text: string; me?: boolean; size?: number; read?: number; w?: number; gray?: number}> = ({x, y, p, text, me, size = 30, read = 0, w = 380, gray = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: me ? x - w : x, top: y, width: w, display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 10,
      opacity: cl(p * 1.5), transform: `translateY(${(1 - p) * 26}px) scale(${0.85 + 0.15 * p})`, transformOrigin: me ? 'right bottom' : 'left bottom', filter: gray ? `grayscale(${gray})` : undefined}}>
      {me && read > 0 && <span style={{fontFamily: SANS, fontSize: 20, color: C.dim, opacity: read, whiteSpace: 'nowrap'}}>既読</span>}
      <span style={{fontFamily: SANS, fontSize: size, lineHeight: 1.35, padding: '14px 22px', borderRadius: 26, whiteSpace: 'nowrap',
        background: me ? '#e9dcc0' : '#2c3458', color: me ? '#2a2016' : C.ink, boxShadow: '0 8px 22px rgba(0,0,0,0.35)'}}>{text}</span>
    </div>
  );
/** 通知バナー（上から降りてくる） */
const Banner: React.FC<{x: number; y: number; p: number; title: string; text: string; w?: number; accent?: string}> = ({x, y, p, title, text, w = 440, accent = C.key}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: cl(p * 1.6), transform: `translateY(${(1 - p) * -60}px)`, borderRadius: 22, padding: '14px 20px',
      background: 'rgba(36,42,70,0.95)', border: `1.5px solid ${accent}`, boxShadow: `0 10px 30px rgba(0,0,0,0.5), 0 0 24px ${accent}44`}}>
      <div style={{fontFamily: SANS, fontSize: 18, color: accent, letterSpacing: 3}}>{title}</div>
      <div style={{fontFamily: SANS, fontSize: 30, color: C.ink, marginTop: 6, whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
/** 胸から上の人影（顔なしのシルエット） */
const Bust: React.FC<{x: number; y: number; s?: number; color: string; female?: boolean; o?: number; t: number; ph?: number}> = ({x, y, s = 1, color, female, o = 1, t, ph = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.6 + ph) * 3}) scale(${s})`} opacity={o}>
    <path d="M-80,90 Q-80,20 -40,8 L40,8 Q80,20 80,90 Z" fill={color} />
    <g transform={`rotate(${Math.sin(t * 0.8 + ph) * 4},0,-10)`}>
      <circle cx={0} cy={-36} r={40} fill={color} />
      {female && <path d="M-42,-40 Q-40,-92 4,-86 Q46,-84 44,-34 Q44,6 30,20 L22,-20 Q0,-60 -20,-20 L-30,22 Q-46,4 -42,-40 Z" fill={color} opacity={0.85} />}
    </g>
  </g>
);
/** プロフィールカード（アメリカの大学の実験） */
const ProfileCard: React.FC<{t: number; x: number; y: number; o: number; label: string; lp: number; glow?: number; dimv?: number; ph?: number}> = ({t, x, y, o, label, lp, glow = 0, dimv = 0, ph = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 170, top: y, width: 340, height: 470, opacity: o * (1 - 0.6 * dimv), transform: `translateY(${(1 - o) * 60 + Math.sin(t * 1.1 + ph) * 4}px) scale(${1 + 0.08 * glow})`,
      borderRadius: 18, background: 'linear-gradient(170deg, #1e2646, #0d1124)', border: `2px solid ${glow > 0 ? C.key : 'rgba(217,179,106,0.6)'}`,
      boxShadow: glow > 0 ? `0 0 ${60 * glow}px rgba(255,122,46,${0.6 * glow})` : '0 10px 30px rgba(0,0,0,0.5)'}}>
      <svg width={340} height={250} style={{position: 'absolute', top: 20}}>
        <circle cx={170} cy={120} r={96} fill="rgba(207,216,234,0.08)" />
        <Bust t={t} x={170} y={150} s={1.05} color={MAN} ph={ph} />
      </svg>
      {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 40, top: 290 + i * 34, width: i ? 170 : 250, height: 14, borderRadius: 7, background: 'rgba(243,236,224,0.25)'}} />)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 378, textAlign: 'center', opacity: lp, transform: `scale(${0.8 + 0.2 * lp})`}}>
        <span style={{fontFamily: SERIFB, fontSize: label.length > 8 ? 26 : 32, color: glow > 0 ? '#fff' : C.ink, padding: '10px 16px', borderRadius: 8, background: glow > 0 ? 'rgba(255,122,46,0.35)' : 'rgba(217,179,106,0.16)', whiteSpace: 'nowrap'}}>
          {label}
        </span>
      </div>
    </div>
  );
/** 上下の向きだけを示す棒（数値は出さない） */
const DirBar: React.FC<{x: number; base: number; h: number; color: string; label: string; up: boolean; o?: number; t: number}> = ({x, base, h, color, label, up, o = 1, t}) => (
  <g opacity={o}>
    <rect x={x - 60} y={base - h} width={120} height={h} rx={10} fill={color} opacity={0.85} style={{filter: `drop-shadow(0 0 14px ${color})`}} />
    <g transform={`translate(${x},${base - h - 50 + (up ? -1 : 1) * Math.abs(Math.sin(t * 3)) * 10})`}>
      <path d={up ? 'M0,-34 L30,6 L10,6 L10,34 L-10,34 L-10,6 L-30,6 Z' : 'M0,34 L30,-6 L10,-6 L10,-34 L-10,-34 L-10,-6 L-30,-6 Z'} fill={up ? C.key : COLD} />
    </g>
    <text x={x} y={base + 50} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.ink}>{label}</text>
  </g>
);
/** はずみ車（回り続ける心） */
const Wheel: React.FC<{x: number; y: number; ang: number; color: string; glow: number; r?: number}> = ({x, y, ang, color, glow, r = 170}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="none" stroke={color} strokeWidth={16} style={{filter: glow ? `drop-shadow(0 0 ${20 * glow}px ${color})` : undefined}} />
    <g transform={`rotate(${ang})`}>
      {Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 4) * (r - 8)} y2={Math.sin((i * Math.PI) / 4) * (r - 8)} stroke={color} strokeWidth={8} />)}
      <circle cx={r - 8} cy={0} r={16} fill={C.goldHi} />
    </g>
    <circle r={28} fill={color} />
  </g>
);
/** 分かれ道（章の扉・通説の否定で使う） */
const forkPaths = {
  stem: 'M960,1080 L960,700',
  left: 'M960,700 Q960,560 700,470 Q480,400 300,380',
  right: 'M960,700 Q960,560 1220,470 Q1440,400 1620,380',
};

// ---------- 章の扉（道が2つに分かれる） ----------
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string; size?: number}> = ({t, a, b, no, title, size = 72}) => {
  const o = fadeWin(t, a, b, 0.45);
  if (o <= 0) return null;
  const s = ramp(t, a, a + 0.7), br = ramp(t, a + 0.5, a + 1.6), p1 = ramp(t, a + 0.3, a + 0.9), p2 = ramp(t, a + 0.8, a + 1.5);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g transform="translate(0,390) scale(1,0.66)">
          <path d={forkPaths.stem} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray={`${s * 400} 600`} opacity={0.7} />
          <path d={forkPaths.left} fill="none" stroke={WARM} strokeWidth={6} strokeDasharray={`${br * 800} 900`} style={{filter: `drop-shadow(0 0 10px ${WARM})`}} />
          <path d={forkPaths.right} fill="none" stroke={COLD} strokeWidth={6} strokeDasharray={`${br * 800} 900`} style={{filter: `drop-shadow(0 0 10px ${COLD})`}} />
          <circle cx={300} cy={380} r={14 * br} fill={WARM} />
          <circle cx={1620} cy={380} r={14 * br} fill={COLD} />
        </g>
      </svg>
      <div style={{textAlign: 'center', marginTop: -300}}>
        <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, opacity: p1}}>{no}</div>
        <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 4, marginTop: 30, opacity: p2, transform: `scale(${0.94 + 0.06 * p2})`, textShadow: '0 0 30px rgba(255,190,120,0.3)', whiteSpace: 'nowrap'}}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 本体 ----------
export const Body7A: React.FC<Body7AProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.35, post = 0.45) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const cnt = (n: number, t0: number, d = 1.4) => Math.round(ramp(t, t0, t0 + d) * n);

  // ---- 強調テロップ（表示中は背景を暗くぼかす。字幕はテロップ優先で消える） ----
  type TT = {a: number; b: number; parts: [string, boolean][]; size?: number; y?: number; text: string};
  const TEL: TT[] = [
    {a: S('h04') + 0.3, b: E('h04') + 0.4, size: 84, parts: [['LINEの駆け引きでは、', false], ['ひっくり返らない', true]], text: 'LINEの駆け引きでは、ひっくり返らない'},
    {a: S('143') + 0.2, b: E('143') + 0.5, size: 104, parts: [['第一印象は、', false], ['ひっくり返せない', true]], text: '第一印象は、ひっくり返せない'},
    {a: S('146') - 0.1, b: E('146') + 0.8, size: 100, parts: [['勝負は、', false], ['最初の食事で決まる', true]], text: '勝負は、最初の食事で決まる'},
    {a: S('o02') + 3.2, b: E('o02') + 0.3, size: 110, parts: [['女性から', false], ['秒で切られる', true]], text: '女性から秒で切られる'},
    {a: S('o05') + 1.6, b: E('o05') + 0.3, size: 104, parts: [['「', false], ['その他大勢', true], ['」に格下げ', false]], text: 'その他大勢に格下げ'},
    {a: S('008') + 1.2, b: E('008') + 0.4, parts: [['どちらも、', false], ['半分は外れている', true]], text: 'どちらも、半分は外れている'},
    {a: S('013') + 2.4, b: E('013') + 0.4, size: 96, parts: [['惹かれたのは、気持ちが', false], ['「分からない」', true], ['男性', false]], text: '惹かれたのは、気持ちが分からない男性'},
    {a: S('018') + 1.1, b: E('018') + 0.6, size: 100, parts: [['相手がもう、', false], ['あなたを選んでいたか', true]], text: '相手がもう、あなたを選んでいたか'},
    {a: S('117') + 3.0, b: E('117') + 0.3, size: 96, parts: [['つれなくされると、', false], ['もっと追いかけたい', true]], text: 'つれなくされると、もっと追いかけたい'},
    {a: S('120') + 2.0, b: E('120') + 0.4, size: 96, parts: [['追いたい気持ちも、好意も、', false], ['下がった', true]], text: '追いたい気持ちも、好意も、下がった'},
    {a: S('121') + 1.2, b: E('121') + 0.5, size: 160, parts: [['心理的な関与', true]], text: '心理的な関与'},
    {a: S('125') - 0.1, b: E('125') + 0.4, size: 96, parts: [['壁は', false], ['燃えさせ', true], ['、「脈なし」は', false], ['冷めさせる', true]], text: '壁は燃えさせ、脈なしは冷めさせる'},
    {a: S('129') + 0.2, b: E('129') + 0.4, size: 100, parts: [['わずかな関心まで、', false], ['きれいに消える', true]], text: 'わずかな関心まで、きれいに消える'},
    {a: S('134') - 0.1, b: E('134') + 0.4, size: 100, parts: [['彼女はまだ、あなたを', false], ['選んでいない', true]], text: '彼女はまだ、あなたを選んでいない'},
    {a: S('140') + 2.4, b: E('140') + 0.4, size: 96, parts: [['効くかどうかは、', false], ['受ける側の心', true], ['で決まる', false]], text: '効くかどうかは、受ける側の心で決まる'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // ---- 見せ場の衝撃（白い光と揺れ） ----
  const BEATS = [S('h04') + 0.3, S('143') + 0.2, S('o02') + 3.2, S('o05') + 1.6, S('013') + 2.4, S('120') + 0.4, S('125') - 0.1, S('137') + 0.2];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 7) : 0)));
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 6) : 0), 0);
  const shx = Math.sin(t * 90) * 14 * shake, shy = Math.cos(t * 77) * 10 * shake;

  const tA = S('title') - 0.2, tB = E('title');
  const at6 = (k: number) => S('h06') + (E('h06') - S('h06')) * k;
  const T0 = S('o01') - 1.2; // v3.2 で冒頭のフック（h01〜h06）を前に足したため、もとの冒頭の絵の時刻を o01 基準にずらす
  const endFade = 1 - ramp(t, duration - 2.2, duration - 0.3);

  const crowd = useMemo(() => {
    const r = rng(707);
    return Array.from({length: 26}, (_, i) => ({x: 200 + (i % 13) * 128 + (r() - 0.5) * 40, y: 640 + Math.floor(i / 13) * 150 + (r() - 0.5) * 30, s: 0.85 + r() * 0.3, ph: r() * 6}));
  }, []);
  const dust = useMemo(() => {
    const r = rng(1717);
    return Array.from({length: 140}, () => ({x: (r() - 0.5) * 110, y: -r() * 380, vx: (r() - 0.2) * 520, vy: -60 - r() * 260, s: 3 + r() * 6, d: r() * 0.5}));
  }, []);
  const papers = useMemo(() => {
    const r = rng(303);
    return Array.from({length: 10}, (_, i) => ({x: 260 + (i % 5) * 340 + (r() - 0.5) * 60, y: 300 + Math.floor(i / 5) * 290 + (r() - 0.5) * 50, rot: (r() - 0.5) * 24, ok: [0, 3, 4, 6, 9].includes(i), d: r() * 1.6}));
  }, []);
  const globeDots = useMemo(() => {
    const r = rng(42);
    return Array.from({length: 180}, () => ({lon: r() * Math.PI * 2, lat: (r() - 0.5) * Math.PI * 0.9}));
  }, []);

  // 第1章の結果図（追いたい気持ち・好意の向き）
  const upP = ramp(t, S('117') + 0.3, S('117') + 2.6);
  const dnP = ramp(t, S('120') + 0.3, S('120') + 2.0);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 700} warm={0.45 + 0.25 * Math.sin(t * 0.05)} />

          {/* ===== v3.2 冒頭のフック（h01〜h06。社長 2026-12-07 の経験則 E02・E03 と3組のサムネの約束）：絵文字だらけの丁寧な返信 → 誘うたびに「予定が合わない」「また今度」 ===== */}
          <Shot t={t} w={[0, E('h03') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.1, 0, 0, 20, -20]}>
            {(() => {
              const a = S('h01'), b = S('h02'), c = S('h03');
              const glow = 0.5 + 0.5 * Math.sin(t * 3);
              const cal = ramp(t, c, c + 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={330} y={960} s={1.6} color={MAN} droop={0.6 * ramp(t, b + 0.8, c + 1.2)} lean={0.2 * ramp(t, a + 1.0, a + 1.6) * (1 - ramp(t, b + 0.6, b + 1.2))} />
                    {Array.from({length: 4}, (_, i) => <Heart key={i} x={250 + i * 55} y={560 - ((t * 50 + i * 60) % 180)} s={0.55} o={ramp(t, a + 0.8, a + 1.3) * (1 - ramp(t, b + 0.4, b + 0.9)) * 0.9} />)}
                  </svg>
                  <Phone x={960} y={60} w={540} h={860}>
                    <div style={{position: 'absolute', left: 30, top: 50, fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 2}}>彼女</div>
                    <Bubble x={26} y={120} p={ramp(t, a + 0.1, a + 0.5)} text="今日はありがとうございました😊✨" size={27} w={470} />
                    <Bubble x={26} y={210} p={ramp(t, a + 0.6, a + 1.0)} text="とっても楽しかったです🍷💕" size={27} w={470} />
                    <Bubble x={514} y={300} p={ramp(t, a + 1.6, a + 2.0)} text="次の土曜、またご飯どうですか？" me read={ramp(t, a + 2.2, a + 2.5)} size={27} w={470} />
                    <Bubble x={26} y={400} p={ramp(t, b + 0.2, b + 0.6)} text="ごめんなさい、その日は予定が合わなくて🙏" size={26} w={480} gray={ramp(t, c, c + 0.6) * 0.6} />
                    <Bubble x={514} y={510} p={ramp(t, c + 0.1, c + 0.4)} text="じゃあ、来週は？" me read={1} size={27} w={470} />
                    <Bubble x={26} y={600} p={ramp(t, c + 0.7, c + 1.0)} text="また今度ぜひ😊" size={27} w={470} gray={0.6} />
                    <Bubble x={514} y={690} p={ramp(t, c + 1.4, c + 1.7)} text="再来週の金曜は？" me read={1} size={27} w={470} />
                    <Bubble x={26} y={780} p={ramp(t, c + 2.0, c + 2.3)} text="また連絡しますね〜🙌" size={27} w={470} gray={0.6} />
                  </Phone>
                  <div style={{position: 'absolute', left: 1330, top: 220, width: 480, opacity: cal}}>
                    <div style={{fontFamily: SERIFB, fontSize: 40, color: C.ink, marginBottom: 16, textAlign: 'center'}}>誘った日</div>
                    {['土曜', '来週', '再来週'].map((d, i) => {
                      const x = ramp(t, c + 0.3 + i * 0.7, c + 0.7 + i * 0.7);
                      return (
                        <div key={d} style={{position: 'relative', margin: '0 auto 18px', width: 300, height: 90, borderRadius: 10, border: `2px solid ${C.gold}`, background: 'rgba(8,10,20,0.75)', fontFamily: SERIFB, fontSize: 40, color: C.ink, lineHeight: '90px', textAlign: 'center'}}>
                          {d}
                          <svg width={300} height={90} style={{position: 'absolute', left: 0, top: 0}}><path d="M40,15 L260,75 M260,15 L40,75" stroke={C.crimsonHi} strokeWidth={7} strokeDasharray="240" strokeDashoffset={240 * (1 - x)} opacity={0.6 + 0.4 * glow} /></svg>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* h04：スマホにひびが入り、「駆け引き」の文字が砕ける */}
          <Shot t={t} w={win('h04', 'h04', 0.3, 0.4)} enter="punch" exit="zoomOut" cam={[1.0, 1.08]}>
            {(() => {
              const cr = ramp(t, S('h04') + 0.2, S('h04') + 0.7);
              return (
                <>
                  <Phone x={960} y={120} w={480} h={800}>
                    {['返信をわざと遅らせる', '既読のまま放置', '好意を隠す'].map((m, i) => (
                      <div key={i} style={{position: 'absolute', left: 40, top: 140 + i * 160, width: 400, padding: '20px 0', borderRadius: 18, border: `2px solid ${WARM}`, textAlign: 'center', fontFamily: SERIFB, fontSize: 36, color: C.ink,
                        transform: `translate(${cr * (i - 1) * 60}px, ${cr * (40 + i * 30)}px) rotate(${cr * (i - 1) * 14}deg)`, opacity: 1 - 0.6 * cr}}>{m}</div>
                    ))}
                  </Phone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M960,240 L900,380 L990,470 L910,620 L1000,760 L940,900" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="900" strokeDashoffset={900 * (1 - cr)} style={{filter: 'drop-shadow(0 0 12px #fff)'}} />
                    <path d="M990,470 L1120,520 M910,620 L800,660" fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - cr)} />
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* h05〜h06：分かれ道。追いかけられる男（条件＝？）と、本気になった女性が始める「ある行動」（＝？）。答えは伏せる */}
          <Shot t={t} w={win('h05', 'h06', 0.3, 0.4)} enter="iris" exit="whipL" cam={[1.02, 1.08, -20, 20]}>
            {(() => {
              const a = S('h05'), b = S('h06');
              const q1 = ramp(t, a + 0.6, a + 1.1), q2 = ramp(t, b + 0.2, b + 0.7), no = ramp(t, at6(0.55), at6(0.75));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={560} y={900} s={1.3} color={WOMAN} female walk={1} ph={1} />
                    <path d="M640,760 L960,760" stroke={C.key} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={-t * 90} opacity={q1} />
                    <Fig t={t} x={1060} y={900} s={1.3} color={MAN} dir={-1} ph={2} o={q1} />
                    <Fig t={t} x={1500} y={900} s={1.3} color={WOMAN} female lean={0.3 * q2} ph={3} o={q2} />
                  </svg>
                  <div style={{position: 'absolute', left: 860, top: 240, width: 400, textAlign: 'center', opacity: q1, fontFamily: SERIF, fontSize: 52, color: C.key}}>ある条件</div>
                  <div style={{position: 'absolute', left: 1300, top: 240, width: 400, textAlign: 'center', opacity: q2, fontFamily: SERIF, fontSize: 52, color: '#ff7aa8'}}>ある行動</div>
                  <div style={{position: 'absolute', left: 1300, top: 330, width: 400, textAlign: 'center', opacity: q2, fontFamily: SERIF, fontSize: 120, color: '#fff', textShadow: '0 0 30px rgba(255,122,168,0.8)'}}>？</div>
                  <div style={{position: 'absolute', left: 1220, top: 500, width: 560, height: 120, opacity: no}}>
                    <Tag x={140} y={0} o={1} text="返信の速さ" color={GRAY} size={32} w={260} strike={ramp(t, at6(0.62), at6(0.72))} />
                    <Tag x={420} y={0} o={1} text="絵文字の数" color={GRAY} size={32} w={260} strike={ramp(t, at6(0.72), at6(0.82))} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 冒頭1：彼女のスマホ。恋愛テクの通知が降り、トーク一覧から「あなた」が消される ===== */}
          <Shot t={t} w={[S('o01') - 0.6, E('o02') + 0.35]} enter="whipL" exit="punch" cam={[0.96, 1.12, 0, 0, 30, -20]}>
            {(() => {
              const del = ramp(t, S('o02') + 2.4, S('o02') + 3.0), gone = ramp(t, S('o02') + 3.1, S('o02') + 3.6);
              const rows = ['トモ', 'あなた', 'ケンジ', 'ユウ', 'ダイキ'];
              return (
                <>
                  {/* ネットにあふれる同じ助言（背景を流れる） */}
                  {Array.from({length: 10}, (_, i) => {
                    const p = ramp(t, S('o02') + i * 0.12, S('o02') + 0.6 + i * 0.12);
                    const y = 110 + Math.floor(i / 2) * 150, x = i % 2 ? 330 + (i % 4) * 40 : 1590 - (i % 3) * 40;
                    return (
                      <div key={i} style={{position: 'absolute', left: x - 170 + Math.sin(t * 0.7 + i) * 20, top: y - (t - S('o02')) * 14, width: 340, opacity: p * 0.5, filter: 'blur(1.5px)', fontFamily: SANS, fontSize: 24, color: C.ink,
                        padding: '10px 16px', borderRadius: 14, border: '1px solid rgba(255,122,46,0.5)', background: 'rgba(30,34,60,0.7)', whiteSpace: 'nowrap'}}>
                        {i % 2 ? '返信をわざと遅らせろ' : '好意は隠して、追わせろ'}
                      </div>
                    );
                  })}
                  <Phone x={960} y={90} w={520} h={740}>
                    <div style={{position: 'absolute', left: 30, top: 54, fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 2}}>トーク</div>
                    {rows.map((n, i) => {
                      const me = n === 'あなた';
                      const yy = 120 + i * 112 - (i > 1 ? gone * 112 : 0);
                      return (
                        <div key={n} style={{position: 'absolute', left: 0, top: yy, width: 510, height: 104, opacity: me ? 1 - gone : 1}}>
                          {me && <div style={{position: 'absolute', right: 0, top: 0, width: 180, height: 104, background: C.crimson, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 30, color: '#fff', opacity: del}}>削除</div>}
                          <div style={{position: 'absolute', left: me ? -del * 180 : 0, top: 0, width: 510, height: 104, background: me ? 'rgba(255,122,46,0.12)' : 'transparent', display: 'flex', alignItems: 'center'}}>
                            <div style={{width: 70, height: 70, borderRadius: 35, marginLeft: 26, background: me ? C.key : '#3b4466'}} />
                            <div style={{marginLeft: 20}}>
                              <div style={{fontFamily: SANS, fontSize: 30, color: C.ink}}>{n}</div>
                              <div style={{width: 200 + ((i * 47) % 100), height: 10, borderRadius: 5, marginTop: 12, background: 'rgba(243,236,224,0.2)'}} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    <Banner x={260} y={70} p={ramp(t, T0 + 1.2, T0 + 1.7) * (1 - ramp(t, T0 + 3.9, T0 + 4.3))} title="恋愛テクニック" text="返信をわざと遅らせろ" />
                    <Banner x={260} y={70 + 136 * ramp(t, T0 + 2.6, T0 + 3.0)} p={ramp(t, T0 + 2.6, T0 + 3.1) * (1 - ramp(t, T0 + 3.9, T0 + 4.3))} title="恋愛テクニック" text="好意は隠して、追わせろ" />
                  </Phone>
                </>
              );
            })()}
          </Shot>

          {/* ===== 冒頭2：1回目の食事（乾杯）→ 横に流れて、来ない返信 ===== */}
          <Shot t={t} w={win('o03', 'o03', 0.3, 0.4)} enter="whipL" exit="whipL" cam={[1.02, 1.1]}>
            {(() => {
              const slide = ramp(t, S('o03') + 2.4, S('o03') + 3.2);
              const clink = Math.exp(-Math.max(0, t - S('o03') - 0.9) * 5) * (t > S('o03') + 0.9 ? 1 : 0);
              const typing = fadeWin(t, S('o03') + 3.6, S('o03') + 4.9, 0.2);
              return (
                <>
                  <AbsoluteFill style={{transform: `translateX(${-slide * 1920}px)`}}>
                    <svg width={1920} height={1080}>
                      <ellipse cx={960} cy={760} rx={620} ry={90} fill="#2a2030" />
                      <rect x={340} y={760} width={1240} height={18} fill="#1c1622" />
                      {[0, 1].map((k) => {
                        const tilt = (k ? -1 : 1) * 12 * ramp(t, S('o03') + 0.3, S('o03') + 0.9);
                        return (
                          <g key={k} transform={`translate(${k ? 1010 : 910},640) rotate(${tilt},0,120)`}>
                            <path d="M-46,-120 L46,-120 Q40,-20 0,0 Q-40,-20 -46,-120 Z" fill="rgba(255,200,140,0.25)" stroke="rgba(255,245,230,0.8)" strokeWidth={3} />
                            <path d="M-38,-80 L38,-80 Q32,-18 0,-4 Q-32,-18 -38,-80 Z" fill="rgba(196,22,46,0.7)" />
                            <line x1={0} y1={0} x2={0} y2={110} stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                            <line x1={-30} y1={112} x2={30} y2={112} stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                          </g>
                        );
                      })}
                      {Array.from({length: 10}, (_, i) => {
                        const a = (i / 10) * Math.PI * 2;
                        return <circle key={i} cx={960 + Math.cos(a) * (40 + 120 * (1 - clink))} cy={510 + Math.sin(a) * (40 + 120 * (1 - clink))} r={6} fill={C.goldHi} opacity={clink} />;
                      })}
                      <Fig t={t} x={520} y={900} s={1.7} color={MAN} />
                      <Fig t={t} x={1400} y={900} s={1.6} color={WOMAN} female dir={-1} ph={1.2} />
                    </svg>
                    <Tag x={960} y={150} o={P('o03', 0.2)} text="1回目の食事" color={C.gold} size={40} w={500} />
                  </AbsoluteFill>
                  <AbsoluteFill style={{transform: `translateX(${(1 - slide) * 1920}px)`}}>
                    <Phone x={960} y={90} w={520} h={740}>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.ink}}>彼女</div>
                      <Bubble x={490} y={170} p={1} me text="今日はありがとう！" read={1} />
                      <Bubble x={30} y={270} p={1} text="こちらこそ楽しかったです" />
                      <Bubble x={490} y={390} p={1} me text="また連絡します" read={1} />
                      {/* 入力中…が出て、消える */}
                      <div style={{position: 'absolute', left: 30, top: 500, opacity: typing, padding: '16px 24px', borderRadius: 26, background: '#2c3458', display: 'flex', gap: 10}}>
                        {[0, 1, 2].map((i) => <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: C.ink, opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 5 + i))}} />)}
                      </div>
                    </Phone>
                    <Tag x={1520} y={420} o={P('o03', 4.9)} text="連絡が来ない" color={COLD} size={40} w={420} />
                  </AbsoluteFill>
                </>
              );
            })()}
          </Shot>

          {/* ===== 冒頭3：駆け引きの鍵が合わない → 「その他大勢」に沈む ===== */}
          <Shot t={t} w={win('o04', 'o05', 0.3, 0.4)} enter="zoom" exit="blur" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const k = P('o04', 0.1, 1.2), jam = P('o04', 1.4, 0.3);
              const wob = jam > 0 && jam < 1 ? Math.sin(t * 60) * 10 : 0;
              const keyOut = 1 - P('o05', -0.2, 0.5);
              const sink = P('o05', 0.2, 1.2), crowdIn = P('o05', 0, 0.8);
              return (
                <svg width={1920} height={1080}>
                  <g opacity={keyOut}>
                    {/* 錠 */}
                    <g transform="translate(1220,440)">
                      <path d="M-80,-60 L-80,-140 Q-80,-220 0,-220 Q80,-220 80,-140 L80,-60" fill="none" stroke="#9aa2c4" strokeWidth={26} />
                      <rect x={-150} y={-70} width={300} height={260} rx={30} fill="#2a3152" stroke="#9aa2c4" strokeWidth={6} />
                      <circle cy={30} r={26} fill="#0a0d1c" /><rect x={-10} y={30} width={20} height={70} fill="#0a0d1c" />
                    </g>
                    {/* 鍵（駆け引き） */}
                    <g transform={`translate(${560 + 520 * k + wob},470)`}>
                      <circle cx={-140} r={56} fill="none" stroke={C.goldHi} strokeWidth={18} style={{filter: `drop-shadow(0 0 16px ${C.goldHi})`}} />
                      <rect x={-90} y={-10} width={170} height={20} fill={C.goldHi} />
                      <rect x={40} y={10} width={16} height={34} fill={C.goldHi} /><rect x={66} y={10} width={14} height={24} fill={C.goldHi} />
                      {[0, 1, 2, 3].map((i) => <circle key={i} cx={-140 + Math.cos(t * 3 + i * 1.6) * 90} cy={Math.sin(t * 3 + i * 1.6) * 90} r={5} fill={C.goldHi} opacity={0.7} />)}
                      <text x={-140} y={-90} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.goldHi}>駆け引き</text>
                    </g>
                    <g transform="translate(1220,250)" opacity={jam}>
                      <path d="M-50,-50 L50,50 M50,-50 L-50,50" stroke={C.crimsonHi} strokeWidth={18} strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.crimsonHi})`}} />
                    </g>
                  </g>
                  {/* その他大勢 */}
                  {crowd.map((c, i) => <Fig key={i} t={t} x={c.x} y={c.y + (1 - crowdIn) * 300} s={c.s} color={GRAY} ph={c.ph} o={crowdIn * 0.8} />)}
                  <g opacity={1 - keyOut * 0}>
                    <Fig t={t} x={960} y={760 + sink * 160} s={1.5 - 0.5 * sink} color={sink > 0.5 ? GRAY : WARM} o={cl(1 - keyOut + 0.0) * (1 - 0.3 * sink)} />
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 冒頭4：鍵が合えば、女性のほうから歩いてくる ===== */}
          <Shot t={t} w={win('o06', 'o06', 0.3, 0.4)} enter="rise" exit="whipR" cam={[1.06, 1.0, -40, 40]}>
            {(() => {
              const open = P('o06', 0.3, 0.6), walk = ramp(t, S('o06') + 1.0, E('o06'));
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(960,260) scale(0.6)">
                    <path d={`M-80,-60 L-80,${-140 - 60 * open} Q-80,${-220 - 60 * open} 0,${-220 - 60 * open} Q80,${-220 - 60 * open} 80,${-140 - 60 * open} L80,-60`} fill="none" stroke={C.goldHi} strokeWidth={26} />
                    <rect x={-150} y={-70} width={300} height={260} rx={30} fill="#3a2a1c" stroke={C.goldHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 ${30 * open}px ${C.goldHi})`}} />
                  </g>
                  <Fig t={t} x={520} y={880} s={1.8} color={MAN} />
                  <Fig t={t} x={1500 - 620 * walk} y={880} s={1.7} color={WOMAN} female dir={-1} walk={walk < 1 ? 1 : 0} ph={0.7} />
                  {Array.from({length: 6}, (_, i) => {
                    const q = cl(walk * 1.3 - i * 0.12);
                    return q > 0 ? <Heart key={i} x={1500 - 620 * walk + 60 + i * 50} y={560 - i * 30 + Math.sin(t * 3 + i) * 10} s={0.8} o={q * (1 - i * 0.12)} /> : null;
                  })}
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 冒頭5：左右分割。追われる男／忘れられる男 ===== */}
          <Shot t={t} w={win('o07', 'o08', 0.3, 0.4)} enter="iris" exit="zoomOut" cam={[1.0, 1.06]}>
            {(() => {
              const sp = P('o07', 0, 0.7), n = cnt(3, S('o07') + 2.2, 1.6), gray = P('o07', 2.2, 2.0), mid = P('o08', 0, 0.5);
              return (
                <>
                  <AbsoluteFill style={{clipPath: `inset(0 ${50 + 50 * (1 - sp)}% 0 0)`, background: 'radial-gradient(ellipse 60% 60% at 25% 50%, rgba(255,122,46,0.18), transparent)'}}>
                    <div style={{position: 'absolute', left: 0, width: 960, top: 60, textAlign: 'center', fontFamily: SERIF, fontSize: 56, color: C.key, letterSpacing: 6}}>追われる男</div>
                    <Phone x={480} y={170} w={440} h={700}>
                      <Bubble x={410} y={110} p={1} me text="返信、遅れてすみません" read={1} size={26} w={360} />
                      {['怒ってますか？', '何かしちゃいました？', '会いたいです'].map((m, i) => <Bubble key={i} x={24} y={230 + i * 100} p={ramp(t, S('o07') + 1.4 + i * 0.6, S('o07') + 1.9 + i * 0.6)} text={m} size={28} />)}
                    </Phone>
                    <div style={{position: 'absolute', left: 640, top: 150, width: 76, height: 76, borderRadius: 38, background: C.crimsonHi, color: '#fff', fontFamily: SANS, fontSize: 44, textAlign: 'center', lineHeight: '76px', opacity: n > 0 ? 1 : 0,
                      transform: `scale(${1 + 0.25 * Math.exp(-((t - S('o07') - 2.2) % 0.55) * 8)})`}}>{n}</div>
                  </AbsoluteFill>
                  <AbsoluteFill style={{clipPath: `inset(0 0 0 ${50 + 50 * (1 - sp)}%)`, filter: `grayscale(${gray}) brightness(${1 - 0.35 * gray})`}}>
                    <div style={{position: 'absolute', left: 960, width: 960, top: 60, textAlign: 'center', fontFamily: SERIF, fontSize: 56, color: COLD, letterSpacing: 6}}>忘れられる男</div>
                    <Phone x={1440} y={170} w={440} h={700}>
                      <Bubble x={410} y={110} p={1} me text="返信、遅れてすみません" read={1} size={26} w={360} />
                      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.dim, opacity: gray}}>……</div>
                    </Phone>
                  </AbsoluteFill>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={960} y1={40} x2={960} y2={40 + 860 * sp} stroke={mid > 0 ? C.goldHi : 'rgba(217,179,106,0.6)'} strokeWidth={4 + 6 * mid} style={{filter: mid > 0 ? `drop-shadow(0 0 ${24 * mid}px ${C.goldHi})` : undefined}} />
                    <g transform={`translate(960,480) scale(${mid * (1 + 0.06 * Math.sin(t * 6))})`} opacity={mid}>
                      <circle r={80} fill="#0b1122" stroke={C.goldHi} strokeWidth={6} />
                      <text y={34} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill={C.goldHi}>?</text>
                    </g>
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 冒頭6：相手の脳の中（神経の網に火花が走る） ===== */}
          <Shot t={t} w={win('o09', 'o09', 0.3, 0.4)} enter="zoom" exit="iris" cam={[1.0, 1.18]}>
            {(() => {
              const nodes = Array.from({length: 22}, (_, i) => ({x: 960 + Math.cos(i * 2.39) * (60 + (i * 37) % 260), y: 470 + Math.sin(i * 2.39) * (40 + (i * 29) % 190)}));
              return (
                <svg width={1920} height={1080}>
                  <path d="M640,470 Q640,200 960,190 Q1290,180 1300,450 Q1310,600 1200,680 L1180,820 L760,820 L740,700 Q640,620 640,470 Z" fill="rgba(243,201,194,0.08)" stroke="rgba(243,201,194,0.5)" strokeWidth={4} />
                  {nodes.map((a, i) => nodes.slice(i + 1, i + 3).map((b, j) => {
                    const fire = Math.max(0, Math.sin(t * 4 - i * 0.6 - j));
                    return <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={fire > 0.7 ? C.goldHi : 'rgba(243,236,224,0.25)'} strokeWidth={fire > 0.7 ? 4 : 2} />;
                  }))}
                  {nodes.map((a, i) => <circle key={i} cx={a.x} cy={a.y} r={8 + 6 * Math.max(0, Math.sin(t * 4 - i * 0.6))} fill={i % 3 ? C.key : C.crimsonHi} style={{filter: `drop-shadow(0 0 10px ${C.key})`}} />)}
                  <text x={960} y={150} textAnchor="middle" fontFamily={SERIFB} fontSize={48} fill={C.ink} opacity={P('o09', 0.3)}>駆け引きが効いたとき</text>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 冒頭7：回る地球に香港とアメリカの印、虫めがねで見極める ===== */}
          <Shot t={t} w={win('o10', 'o10', 0.3, 0.3)} enter="iris" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const spin = t * 0.35, pinH = P('o10', 1.2, 0.5), pinU = P('o10', 2.0, 0.5), lens = P('o10', 3.6, 0.6);
              const proj = (lon: number, lat: number) => ({x: 960 + 300 * Math.cos(lat) * Math.sin(lon + spin), y: 500 - 300 * Math.sin(lat), z: Math.cos(lat) * Math.cos(lon + spin)});
              const hk = {x: 760, y: 430}, us = {x: 1160, y: 400};
              return (
                <svg width={1920} height={1080}>
                  <circle cx={960} cy={500} r={300} fill="#0c1430" stroke="rgba(127,216,255,0.5)" strokeWidth={3} />
                  {globeDots.map((d, i) => {
                    const p = proj(d.lon, d.lat);
                    return p.z > 0 ? <circle key={i} cx={p.x} cy={p.y} r={3} fill={COLD} opacity={0.25 + 0.5 * p.z} /> : null;
                  })}
                  {[[hk, '香港', pinH], [us, 'アメリカ', pinU]].map(([pt, name, p], i) => {
                    const q = p as number, pp = pt as {x: number; y: number};
                    return q > 0 ? (
                      <g key={i} transform={`translate(${pp.x},${pp.y - 80 * (1 - q)})`} opacity={q}>
                        <path d="M0,0 L-22,-46 A26,26 0 1 1 22,-46 Z" fill={C.key} style={{filter: `drop-shadow(0 0 12px ${C.key})`}} />
                        <circle cy={-58} r={10} fill="#fff" />
                        <text x={i ? 40 : -40} y={-50} textAnchor={i ? 'start' : 'end'} fontFamily={SERIFB} fontSize={48} fill={C.ink}>{name as string}</text>
                      </g>
                    ) : null;
                  })}
                  <g transform={`translate(${1460 - 40 * Math.sin(t * 1.5)},${720 + 20 * Math.cos(t * 1.5)}) scale(${lens})`} opacity={lens}>
                    <circle r={110} fill="rgba(255,217,138,0.12)" stroke={C.goldHi} strokeWidth={14} />
                    <line x1={78} y1={78} x2={170} y2={170} stroke={C.goldHi} strokeWidth={24} strokeLinecap="round" />
                    <Fig t={t} x={-26} y={70} s={0.55} color={WOMAN} female />
                    <Heart x={36} y={-30} s={0.9} o={0.5 + 0.5 * Math.sin(t * 4)} />
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== タイトル：左は温かく追われる男、右は冷えて消える男 ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.0, 1.03]}>
            {(() => {
              const p1 = ramp(t, tA + 0.2, tA + 1.0), p2 = ramp(t, tA + 0.8, tA + 1.6), p3 = ramp(t, tA + 1.3, tA + 2.1);
              const fade = ramp(t, tA + 1.5, tB);
              return (
                <AbsoluteFill>
                  <AbsoluteFill style={{background: `linear-gradient(100deg, rgba(255,122,46,${0.2 * p1}) 0%, transparent 42%, transparent 58%, rgba(127,216,255,${0.18 * p1}) 100%)`}} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={190} y={950} s={1.5} color={WARM} o={p1} />
                    {Array.from({length: 5}, (_, i) => <Heart key={i} x={110 + i * 50} y={620 - ((t * 60 + i * 50) % 200)} s={0.6} o={p1 * 0.8} />)}
                    <Fig t={t} x={1730} y={950} s={1.5} color={COLD} o={p1 * (1 - 0.75 * fade)} dir={-1} droop={0.4} />
                    {Array.from({length: 18}, (_, i) => <circle key={i} cx={1730 + Math.sin(i * 7) * 70 + fade * (i % 5) * 30} cy={700 - fade * (60 + (i % 7) * 40)} r={4} fill={COLD} opacity={fade * (1 - fade * 0.6)} />)}
                  </svg>
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{textAlign: 'center'}}>
                      <div style={{fontFamily: SANS, fontSize: 30, letterSpacing: 14, color: C.gold, marginBottom: 30, opacity: p1}}>恋と欲の化学</div>
                      <div style={{fontFamily: SERIF, fontSize: 62, color: C.ink, letterSpacing: 4, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`, whiteSpace: 'nowrap'}}>同じ駆け引きで、</div>
                      <div style={{fontFamily: SERIF, fontSize: 74, color: '#fff', letterSpacing: 4, marginTop: 24, opacity: p3, transform: `translateY(${(1 - p3) * 20}px)`, whiteSpace: 'nowrap', textShadow: '0 0 28px rgba(255,214,150,0.4)'}}>
                        女性に<span style={{color: C.key, textShadow: '0 0 36px rgba(255,90,30,0.85)'}}>追われる男</span>と、
                      </div>
                      <div style={{fontFamily: SERIF, fontSize: 74, color: '#fff', letterSpacing: 4, marginTop: 18, opacity: p3, transform: `translateY(${(1 - p3) * 20}px)`, whiteSpace: 'nowrap', textShadow: '0 0 28px rgba(255,214,150,0.4)'}}>
                        <span style={{color: COLD, textShadow: '0 0 36px rgba(127,216,255,0.85)'}}>忘れられる男</span>
                      </div>
                    </div>
                  </AbsoluteFill>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c0')} b={E('c0') + 0.2} no="通説の否定" title="「好意は隠せ」も「誠実に伝えろ」も、半分しか当たらない" size={60} />

          {/* ===== 否定1：分かれ道と2本の道しるべ ===== */}
          <Shot t={t} w={win('001', '003', 0.3, 0.4)} enter="rise" exit="whipL" cam={[1.0, 1.1, 0, 0, 40, -30]}>
            {(() => {
              const road = P('001', 0, 1.6), sl = P('002', 0, 0.6), sr = P('003', 0, 0.6);
              const Sign = ({x, p, color, big, small, dir}: {x: number; p: number; color: string; big: string; small: string; dir: 1 | -1}) => (
                <g transform={`translate(${x},${380 - 400 * (1 - p)}) rotate(${(1 - p) * dir * 20 + Math.sin(t * 1.4) * 1.2})`} opacity={cl(p * 2)}>
                  <rect x={-12} y={20} width={24} height={330} fill="#4a3a2a" />
                  <path d={dir < 0 ? 'M-300,-80 L260,-80 L260,90 L-300,90 L-360,5 Z' : 'M-260,-80 L300,-80 L360,5 L300,90 L-260,90 Z'} fill="#141a30" stroke={color} strokeWidth={6} style={{filter: `drop-shadow(0 0 18px ${color})`}} />
                  <text x={0} y={-6} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill={color}>{big}</text>
                  <text x={0} y={58} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.ink}>{small}</text>
                </g>
              );
              return (
                <svg width={1920} height={1080}>
                  <g opacity={0.9}>
                    <path d={forkPaths.stem} fill="none" stroke="rgba(217,179,106,0.5)" strokeWidth={70} strokeDasharray={`${road * 400} 600`} />
                    <path d={forkPaths.left} fill="none" stroke="rgba(255,122,46,0.35)" strokeWidth={50} strokeDasharray={`${road * 800} 900`} />
                    <path d={forkPaths.right} fill="none" stroke="rgba(127,216,255,0.35)" strokeWidth={50} strokeDasharray={`${road * 800} 900`} />
                  </g>
                  <Sign x={520} p={sl} color={WARM} big="好意は隠せ" small="曖昧にして、相手に追わせろ" dir={-1} />
                  <Sign x={1400} p={sr} color={COLD} big="誠実に伝えろ" small="駆け引きは小手先だ" dir={1} />
                  <Fig t={t} x={960} y={880} s={1.1} color={MAN} />
                  <text x={960} y={160} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.gold} opacity={road}>恋愛の助言は、2つに分かれる</text>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 否定2：検索すると、どちらの意見も山ほど ===== */}
          <Shot t={t} w={win('004', '004', 0.3, 0.4)} enter="whipL" exit="drop" cam={[1.04, 1.0, 0, 0, -20, 20]}>
            {(() => {
              const q = '恋愛　駆け引き';
              const typed = q.slice(0, Math.floor(P('004', 0, 1.0) * q.length + 0.001));
              const scroll = Math.max(0, t - S('004') - 1.0) * 260;
              return (
                <>
                  <div style={{position: 'absolute', left: 360, top: 80, width: 1200, height: 96, borderRadius: 48, background: '#f3ece0', display: 'flex', alignItems: 'center', paddingLeft: 40, fontFamily: SANS, fontSize: 44, color: '#1a1426'}}>
                    <svg width={44} height={44} viewBox="-22 -22 44 44"><circle cx={-4} cy={-4} r={13} stroke="#1a1426" strokeWidth={5} fill="none" /><line x1={6} y1={6} x2={17} y2={17} stroke="#1a1426" strokeWidth={6} /></svg>
                    <span style={{marginLeft: 20}}>{typed}<span style={{opacity: Math.floor(t * 3) % 2 ? 1 : 0}}>｜</span></span>
                  </div>
                  <div style={{position: 'absolute', left: 360, top: 210, width: 1200, height: 690, overflow: 'hidden'}}>
                    {Array.from({length: 16}, (_, i) => {
                      const hide = i % 2 === 0;
                      const o = ramp(t, S('004') + 1.0 + i * 0.12, S('004') + 1.3 + i * 0.12);
                      return (
                        <div key={i} style={{position: 'absolute', left: 0, top: i * 120 - scroll, width: 1200, height: 104, opacity: o, borderRadius: 14, background: 'rgba(20,26,48,0.85)', borderLeft: `10px solid ${hide ? WARM : COLD}`, display: 'flex', alignItems: 'center', paddingLeft: 30}}>
                          <span style={{fontFamily: SERIFB, fontSize: 36, color: hide ? C.key : COLD}}>{hide ? '好意は隠せ' : '誠実に伝えろ'}</span>
                          <span style={{marginLeft: 30, width: 400 + ((i * 83) % 300), height: 14, borderRadius: 7, background: 'rgba(243,236,224,0.2)'}} />
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 否定3：2つの扉の間を行ったり来たりする男 ===== */}
          <Shot t={t} w={win('005', '007', 0.3, 0.4)} enter="drop" exit="flip" cam={[1.08, 1.0]}>
            {(() => {
              const osc = 960 + 430 * Math.sin((t - S('005')) * 1.7);
              const toBlue = ramp(t, E('005') - 0.8, E('005') + 0.3);
              const toRed = ramp(t, S('006') + 1.6, E('006'));
              const back = ramp(t, S('007') + 1.6, E('007'));
              let x = osc * (1 - toBlue) + 1430 * toBlue;
              x = x * (1 - toRed) + 490 * toRed;
              x = x * (1 - back) + 1430 * back;
              const walking = (t > S('006') + 1.6 && t < E('006')) || (t > S('007') + 1.6 && t < E('007')) || t < E('005') ? 1 : 0;
              const dirv: 1 | -1 = (t > S('006') + 1.6 && t < E('006')) ? -1 : (t < E('005') ? (Math.cos((t - S('005')) * 1.7) >= 0 ? 1 : -1) : 1);
              const fail1 = fadeWin(t, S('006') + 0.6, S('006') + 2.4, 0.3), fail2 = fadeWin(t, S('007') + 0.6, S('007') + 2.4, 0.3);
              const Door = ({cx, color, label}: {cx: number; color: string; label: string}) => (
                <g transform={`translate(${cx},0)`}>
                  <rect x={-130} y={330} width={260} height={480} rx={14} fill="#121832" stroke={color} strokeWidth={6} style={{filter: `drop-shadow(0 0 16px ${color})`}} />
                  <circle cx={90} cy={580} r={12} fill={color} />
                  <text y={290} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={color}>{label}</text>
                </g>
              );
              return (
                <svg width={1920} height={1080}>
                  <Door cx={490} color={WARM} label="駆け引き" />
                  <Door cx={1430} color={COLD} label="素直に伝える" />
                  <path d="M620,220 Q960,80 1300,220" fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 60} />
                  <path d="M1300,220 l-12,-30 l34,8 Z" fill={C.gold} />
                  <path d="M1300,250 Q960,390 620,250" fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 60} opacity={0.6} />
                  <rect x={0} y={810} width={1920} height={8} fill="rgba(217,179,106,0.3)" />
                  <Fig t={t} x={x} y={810} s={1.45} color={MAN} walk={walking} dir={dirv} />
                  <g opacity={fail1} transform="translate(1430,420)"><circle r={70} fill="rgba(20,26,48,0.9)" stroke={C.dim} strokeWidth={4} /><text y={22} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.ink}>手応え</text><text y={-14} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.crimsonHi}>なし</text></g>
                  <g opacity={fail2} transform="translate(490,420)"><circle r={70} fill="rgba(20,26,48,0.9)" stroke={C.dim} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill={C.crimsonHi}>×</text></g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 否定4：どちらのカードも半分が○、半分が× ===== */}
          <Shot t={t} w={win('008', '008', 0.3, 0.4)} enter="flip" exit="whipR" cam={[1.0, 1.08]}>
            {(() => {
              const sp = P('008', 0.3, 0.7);
              const Card = ({x, color, label}: {x: number; color: string; label: string}) => (
                <g transform={`translate(${x},520)`}>
                  <g transform={`translate(${-sp * 30},0) rotate(${-sp * 4})`}>
                    <path d="M-220,-260 L0,-260 L0,260 L-220,260 Z" fill="rgba(20,26,48,0.95)" stroke={color} strokeWidth={5} />
                    <text x={-110} y={60} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill={C.goldHi} opacity={sp}>○</text>
                  </g>
                  <g transform={`translate(${sp * 30},0) rotate(${sp * 4})`}>
                    <path d="M0,-260 L220,-260 L220,260 L0,260 Z" fill="rgba(20,26,48,0.95)" stroke={color} strokeWidth={5} />
                    <text x={110} y={60} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill={C.crimsonHi} opacity={sp}>×</text>
                  </g>
                  <text y={-300} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={color}>{label}</text>
                </g>
              );
              return (
                <svg width={1920} height={1080}>
                  <Card x={600} color={WARM} label="好意は隠せ" />
                  <Card x={1320} color={COLD} label="誠実に伝えろ" />
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 否定5：駆け引き派の根拠。アメリカの大学 ===== */}
          <Shot t={t} w={win('009', '010', 0.3, 0.4)} enter="whipR" exit="zoom" cam={[1.0, 1.12, 0, -40, 0, 0]}>
            {(() => {
              const bld = P('010', 0.2, 0.9);
              return (
                <svg width={1920} height={1080}>
                  <g transform={`translate(560,${420 - 30 * (1 - P('009'))})`} opacity={P('009')}>
                    <rect x={-260} y={-90} width={520} height={180} rx={14} fill="#141a30" stroke={WARM} strokeWidth={5} />
                    <text y={-10} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={C.key}>駆け引き派の言い分</text>
                    <text y={56} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>確かな根拠がある</text>
                  </g>
                  <g transform="translate(1320,720)" opacity={bld}>
                    <path d={`M-300,0 L-300,${-200 * bld} L300,${-200 * bld} L300,0 Z`} fill="#1a2140" stroke={C.gold} strokeWidth={4} />
                    <path d={`M-340,${-200 * bld} L0,${-330 * bld} L340,${-200 * bld} Z`} fill="#222a4c" stroke={C.gold} strokeWidth={4} />
                    {[-220, -110, 0, 110, 220].map((cx) => <rect key={cx} x={cx - 18} y={-190 * bld} width={36} height={180 * bld} fill="rgba(217,179,106,0.35)" />)}
                    <text y={70} textAnchor="middle" fontFamily={SERIFB} fontSize={48} fill={C.ink}>アメリカの大学</text>
                  </g>
                  <g transform={`translate(560,700) rotate(${Math.sin(t * 1.2) * 3})`} opacity={P('010', 1.4)}>
                    <rect x={-160} y={-110} width={320} height={220} rx={10} fill="#e9dcc0" />
                    <line x1={0} y1={-110} x2={0} y2={110} stroke="#b8a77f" strokeWidth={4} />
                    {[0, 1, 2, 3].map((i) => <rect key={i} x={-140} y={-80 + i * 40} width={110} height={10} fill="#8a7a5a" />)}
                    {[0, 1, 2, 3].map((i) => <rect key={i} x={30} y={-80 + i * 40} width={110} height={10} fill="#8a7a5a" />)}
                    <text y={160} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.dim}>このチャンネルで以前紹介した実験</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 否定6：3枚のプロフィールカード ===== */}
          <Shot t={t} w={win('011', '014', 0.3, 0.4)} enter="zoom" exit="iris" cam={[1.0, 1.06, 0, -30, 0, 0]}>
            {(() => {
              const cards = P('011', 0.6, 0.8);
              const l1 = P('012', 2.6, 0.4), l2 = P('012', 4.4, 0.4), l3 = P('012', 5.4, 0.4);
              const pick = P('013', 0.6, 0.8), think = ramp(t, S('014') + 0.3, E('014'));
              const labels = ['とても気に入っている', 'ふつう', '分からない'];
              const lp = [l1, l2, l3];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={250} y={920} s={1.7} color={WOMAN} female ph={0.4} />
                    <text x={250} y={530} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.dim} opacity={P('011')}>女子学生</text>
                    {pick > 0 && <path d={`M330,640 Q${900},${300} ${1480 - 0},${420}`} fill="none" stroke={C.key} strokeWidth={6} strokeDasharray={`${pick * 1400} 1600`} style={{filter: `drop-shadow(0 0 12px ${C.key})`}} />}
                  </svg>
                  {[0, 1, 2].map((i) => (
                    <ProfileCard key={i} t={t} x={680 + i * 400} y={130} o={ramp(t, S('011') + 0.6 + i * 0.25, S('011') + 1.3 + i * 0.25) * cards} label={labels[i]} lp={lp[i]} glow={i === 2 ? pick : 0} dimv={i < 2 ? pick : 0} ph={i * 1.3} />
                  ))}
                  {/* 頭の中で考え続けた長さ（向きだけ） */}
                  <svg width={1920} height={1080} style={{position: 'absolute'}} opacity={think > 0 ? 1 : 0}>
                    {[0, 1, 2].map((i) => {
                      const len = [0.3, 0.25, 1][i] * 300 * think;
                      return <rect key={i} x={680 + i * 400 - 150} y={650} width={len} height={22} rx={11} fill={i === 2 ? C.key : GRAY} style={i === 2 ? {filter: `drop-shadow(0 0 10px ${C.key})`} : undefined} />;
                    })}
                    <text x={680} y={730} fontFamily={SANS} fontSize={30} fill={C.ink} textAnchor="middle" opacity={think}>頭の中で考え続けた時間</text>
                    <g transform="translate(1720,661)" opacity={think}>
                      <circle r={40} fill="none" stroke={C.key} strokeWidth={6} />
                      <line x1={0} y1={0} x2={Math.sin(t * 6) * 28} y2={-Math.cos(t * 6) * 28} stroke={C.key} strokeWidth={6} strokeLinecap="round" />
                    </g>
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 否定7：女性の頭の中に、読めない男が居座る ===== */}
          <Shot t={t} w={win('015', '015', 0.3, 0.4)} enter="iris" exit="whipL" cam={[1.12, 1.0]}>
            <svg width={1920} height={1080}>
              <path transform="translate(820,540) scale(1.3)" d="M-150,250 L-150,160 Q-230,100 -220,-20 Q-205,-200 -20,-230 Q170,-245 215,-80 Q230,-20 250,40 Q262,62 236,70 L222,74 Q232,110 214,128 Q226,150 204,170 Q186,212 120,206 L96,250 Z" fill="rgba(243,201,194,0.12)" stroke="rgba(243,201,194,0.6)" strokeWidth={4} />
              {[0, 1, 2].map((i) => <ellipse key={i} cx={830} cy={420} rx={170 + i * 30} ry={110 + i * 20} fill="none" stroke={C.key} strokeWidth={3} opacity={0.4} strokeDasharray="20 16" strokeDashoffset={-t * (40 + i * 20)} />)}
              <g transform={`translate(830,${420 + Math.sin(t * 1.4) * 8})`}>
                <rect x={-80} y={-110} width={160} height={210} rx={12} fill="#1e2646" stroke={C.key} strokeWidth={4} />
                <Bust t={t} x={0} y={-10} s={0.6} color={MAN} />
                <text y={80} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.key}>?</text>
              </g>
              <text x={1400} y={420} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.ink} opacity={P('015', 0.6)}>好意が読めない男は</text>
              <text x={1400} y={500} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.key} opacity={P('015', 1.4)}>頭の中に長く居座る</text>
            </svg>
          </Shot>

          {/* ===== 否定8：返信を遅らせた男は、粒になって消える ===== */}
          <Shot t={t} w={win('016', '017', 0.3, 0.4)} enter="whipL" exit="blur" cam={[1.0, 1.1, 0, 60, 0, 0]}>
            {(() => {
              const dis = ramp(t, S('017') + 0.4, E('017'));
              const hour = ramp(t, S('016') + 0.8, E('016'));
              return (
                <>
                  <Phone x={560} y={140} w={460} h={740}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.ink}}>あなた（返信待ち）</div>
                    <Bubble x={20} y={150} p={1} text="今日はごちそうさまでした" size={26} />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
                      <svg width={140} height={200} viewBox="-70 -100 140 200" style={{transform: `rotate(${Math.floor(hour * 3) * 180 + ramp((hour * 3) % 1, 0.8, 1) * 180}deg)`}}>
                        <path d="M-50,-90 L50,-90 L0,0 L50,90 L-50,90 L0,0 Z" fill="none" stroke={COLD} strokeWidth={6} />
                        <path d={`M${-40 * (1 - ((hour * 3) % 1))},${-80 + 70 * ((hour * 3) % 1)} L${40 * (1 - ((hour * 3) % 1))},${-80 + 70 * ((hour * 3) % 1)} L0,-6 Z`} fill={COLD} opacity={0.7} />
                        <path d={`M0,6 L${40 * ((hour * 3) % 1)},84 L${-40 * ((hour * 3) % 1)},84 Z`} fill={COLD} opacity={0.7} />
                      </svg>
                      <div style={{fontFamily: SANS, fontSize: 36, color: COLD, marginTop: 20}}>わざと返信しない</div>
                    </div>
                  </Phone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={1340} y={880} s={1.9} color={MAN} o={1 - dis} droop={0.3} />
                    {dust.map((d, i) => {
                      const q = cl((dis - d.d) * 2);
                      return q > 0 ? <circle key={i} cx={1340 + d.x * 1.9 + d.vx * q} cy={880 + d.y * 1.0 + d.vy * q} r={d.s * (1 - q * 0.6)} fill={MAN} opacity={(1 - q) * 0.9} /> : null;
                    })}
                    <text x={1340} y={200} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.ink} opacity={P('017', 0.2)}>同じ「読めない男」なのに</text>
                    <text x={1340} y={280} textAnchor="middle" fontFamily={SERIFB} fontSize={56} fill={COLD} opacity={P('017', 2.2)}>消えてしまう</text>
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 否定9：答えは1つ。指先がひとりを選ぶ ===== */}
          <Shot t={t} w={win('018', '018', 0.3, 0.5)} enter="punch" exit="fade" cam={[1.0, 1.08]}>
            {(() => {
              const sel = P('018', 0.4, 0.6);
              return (
                <svg width={1920} height={1080}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <g key={i}>
                      {i === 2 && <ellipse cx={960} cy={830} rx={150 * sel} ry={34 * sel} fill="none" stroke={C.key} strokeWidth={6} style={{filter: `drop-shadow(0 0 14px ${C.key})`}} />}
                      <Fig t={t} x={480 + i * 240} y={820} s={1.4} color={i === 2 ? (sel > 0.5 ? WARM : MAN) : GRAY} ph={i} o={i === 2 ? 1 : 1 - 0.5 * sel} />
                    </g>
                  ))}
                  <polygon points={`${960 - 260 * sel},0 ${960 + 260 * sel},0 ${960 + 170 * sel},840 ${960 - 170 * sel},840`} fill="rgba(255,217,138,0.12)" />
                </svg>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" title="駆け引きが効く相手、逆効果になる相手" size={74} />

          {/* ===== 第1章1：2014年、3つの大学 ===== */}
          <Shot t={t} w={win('101', '101', 0.3, 0.4)} enter="zoom" exit="whipL" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const digits = '2014'.split('').map(Number);
              const unis = ['香港中文大学', 'トロント大学', 'スタンフォード大学'];
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center', gap: 8}}>
                    {digits.map((d, i) => {
                      const p = ramp(t, S('101') + 0.2 + i * 0.15, S('101') + 1.4 + i * 0.15);
                      const v = d + 10 * (1 - p) * 2;
                      return (
                        <div key={i} style={{width: 120, height: 170, overflow: 'hidden', position: 'relative', borderRadius: 12, background: 'rgba(20,26,48,0.8)', border: `2px solid ${C.gold}`}}>
                          <div style={{position: 'absolute', left: 0, right: 0, top: -((v % 10) * 170), textAlign: 'center'}}>
                            {Array.from({length: 11}, (_, k) => <div key={k} style={{height: 170, lineHeight: '170px', fontFamily: SANS, fontSize: 130, color: C.goldHi}}>{k % 10}</div>)}
                          </div>
                        </div>
                      );
                    })}
                    <div style={{fontFamily: SERIF, fontSize: 90, color: C.ink, alignSelf: 'flex-end', marginLeft: 12}}>年</div>
                  </div>
                  {unis.map((u, i) => {
                    const p = ramp(t, S('101') + 2.4 + i * 0.7, S('101') + 3.0 + i * 0.7);
                    const x = [380, 960, 1540][i];
                    return (
                      <div key={u} style={{position: 'absolute', left: x - 260, top: 520 + (1 - p) * 80 + Math.sin(t * 1.2 + i) * 6, width: 520, opacity: p, textAlign: 'center'}}>
                        <svg width={160} height={130} viewBox="-80 -70 160 130">
                          <path d="M-70,-20 L0,-62 L70,-20 Z" fill={C.gold} />
                          {[-50, -17, 17, 50].map((cx) => <rect key={cx} x={cx - 8} y={-16} width={16} height={60} fill={C.gold} opacity={0.8} />)}
                          <rect x={-74} y={46} width={148} height={10} fill={C.gold} />
                        </svg>
                        <div style={{fontFamily: SERIF, fontSize: 48, color: C.ink, marginTop: 14, whiteSpace: 'nowrap'}}>{u}</div>
                      </div>
                    );
                  })}
                  <svg width={1920} height={1080} style={{position: 'absolute'}} opacity={P('101', 4.6, 0.6)}>
                    <path d="M380,800 L960,860 L1540,800" fill="none" stroke={C.key} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-t * 40} />
                    <circle cx={960} cy={860} r={10} fill={C.key} />
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 第1章2：ハード・トゥ・ゲット。手を伸ばすと遠ざかるハート ===== */}
          <Shot t={t} w={win('102', '102', 0.3, 0.4)} enter="whipL" exit="drop" cam={[1.06, 1.0, 0, 0, -30, 20]}>
            {(() => {
              const reach = 0.5 + 0.5 * Math.sin((t - S('102')) * 1.8);
              return (
                <svg width={1920} height={1080}>
                  <rect x={1060} y={300} width={600} height={20} rx={6} fill="#4a3a2a" />
                  <g transform={`translate(${1250 + reach * 220},${250})`}>
                    <Heart x={0} y={0} s={2.0} color={C.crimsonHi} />
                  </g>
                  <Fig t={t} x={760} y={900} s={2.1} color={MAN} lean={0.4} />
                  {(() => {
                    const sx = 760, sy = 900 - 2.1 * 130, hx = 1250 + reach * 220, hy = 250;
                    const d = Math.hypot(hx - sx, hy - sy), len = 230 + 90 * reach;
                    return <line x1={sx} y1={sy} x2={sx + ((hx - sx) / d) * len} y2={sy + ((hy - sy) / d) * len} stroke={MAN} strokeWidth={28} strokeLinecap="round" />;
                  })()}
                  <text x={1380} y={700} textAnchor="middle" fontFamily={SERIF} fontSize={72} fill={C.key} opacity={P('102', 0.3)}>ハード・トゥ・ゲット</text>
                  <text x={1380} y={780} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.ink} opacity={P('102', 3.0)}>手に入りにくいふりをする戦略</text>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章3：効く・効かないの論文が入り混じる → 虫めがね ===== */}
          <Shot t={t} w={win('103', '104', 0.3, 0.4)} enter="rise" exit="whipR" cam={[1.0, 1.08]}>
            {(() => {
              const lens = P('104', 0.2, 0.6), lx = 300 + ramp(t, S('104') + 0.4, E('104')) * 1300;
              return (
                <svg width={1920} height={1080}>
                  {papers.map((p, i) => {
                    const q = ramp(t, S('103') + p.d, S('103') + p.d + 0.5);
                    return (
                      <g key={i} transform={`translate(${p.x},${p.y - (1 - q) * 500}) rotate(${p.rot + Math.sin(t + i) * 2})`} opacity={q}>
                        <rect x={-130} y={-110} width={260} height={220} rx={8} fill="#e9dcc0" />
                        {[0, 1, 2].map((k) => <rect key={k} x={-100} y={-80 + k * 30} width={200 - k * 40} height={10} fill="#a89878" />)}
                        <g transform="translate(20,50) rotate(-12)">
                          <rect x={-90} y={-34} width={180} height={68} rx={8} fill="none" stroke={p.ok ? C.key : '#3a7aa8'} strokeWidth={6} />
                          <text y={14} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={p.ok ? C.key : '#3a7aa8'}>{p.ok ? '効く' : '効かない'}</text>
                        </g>
                      </g>
                    );
                  })}
                  <g transform={`translate(${lx},${520 + Math.sin(t * 2) * 40})`} opacity={lens}>
                    <circle r={130} fill="rgba(255,217,138,0.1)" stroke={C.goldHi} strokeWidth={14} />
                    <line x1={92} y1={92} x2={200} y2={200} stroke={C.goldHi} strokeWidth={26} strokeLinecap="round" />
                    <text y={20} textAnchor="middle" fontFamily={SERIF} fontSize={70} fill={C.goldHi}>?</text>
                  </g>
                  <text x={960} y={860} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.goldHi} opacity={lens}>食い違いの理由を突き止める</text>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章4：香港のスピードデート（並んだテーブルと砂時計）→ 相手は研究助手 ===== */}
          <Shot t={t} w={win('105', '107', 0.3, 0.4)} enter="whipR" exit="zoom" cam={[1.0, 1.0, 0, 0, 0, 0]}>
            {(() => {
              const zoom = ramp(t, S('107') - 0.2, S('107') + 0.8);
              const badge = P('107', 1.0, 0.5);
              return (
                <AbsoluteFill style={{transform: `scale(${1 + 1.1 * zoom}) translate(${-zoom * 180}px,${-zoom * 60}px)`, transformOrigin: '50% 60%'}}>
                  <svg width={1920} height={1080}>
                    <text x={960} y={140} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.gold} opacity={P('105') * (1 - zoom)}>香港の大学　スピードデート</text>
                    {[0, 1, 2].map((i) => {
                      const cx = 420 + i * 540;
                      return (
                        <g key={i} opacity={ramp(t, S('105') + 0.3 + i * 0.3, S('105') + 0.8 + i * 0.3)}>
                          <ellipse cx={cx} cy={760} rx={170} ry={40} fill="#2a2030" />
                          <rect x={cx - 8} y={760} width={16} height={130} fill="#1c1622" />
                          <Fig t={t} x={cx - 150} y={880} s={1.1} color={MAN} ph={i} />
                          <Fig t={t} x={cx + 150} y={880} s={1.05} color={WOMAN} female dir={-1} ph={i + 2} />
                          {/* 会話の吹き出し */}
                          <g opacity={P('106', i * 0.3)}>
                            <circle cx={cx - 70 + Math.sin(t * 3 + i) * 6} cy={520} r={10} fill={C.ink} opacity={0.6} />
                            <circle cx={cx + 70 + Math.cos(t * 3 + i) * 6} cy={500} r={10} fill={C.ink} opacity={0.6} />
                          </g>
                        </g>
                      );
                    })}
                    <g transform="translate(1700,260)">
                      <path d="M-40,-60 L40,-60 L0,0 L40,60 L-40,60 L0,0 Z" fill="none" stroke={C.goldHi} strokeWidth={5} transform={`rotate(${Math.floor((t - S('105')) / 2) * 180 + ramp((t - S('105')) % 2, 1.6, 2) * 180})`} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 1000, top: 620, opacity: badge, transform: `scale(${0.7 + 0.3 * badge}) scale(${1 / (1 + 1.1 * zoom)})`, transformOrigin: 'left top',
                    fontFamily: SERIFB, fontSize: 52, color: '#fff', padding: '12px 30px', borderRadius: 10, background: C.crimson, boxShadow: `0 0 30px ${C.crimsonHi}`, whiteSpace: 'nowrap'}}>訓練を受けた研究助手</div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* ===== 第1章5：反応のよい態度／つれない態度（左右で温度が違う） ===== */}
          <Shot t={t} w={win('108', '110', 0.3, 0.4)} enter="fade" exit="whipL" cam={[1.04, 1.0]}>
            {(() => {
              const lw = P('109', 0, 0.6), rc = P('110', 0, 0.6);
              return (
                <svg width={1920} height={1080}>
                  <text x={960} y={140} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.ink} opacity={P('108')}>男性によって、態度を変える</text>
                  <line x1={960} y1={200} x2={960} y2={960} stroke="rgba(217,179,106,0.4)" strokeWidth={3} />
                  {/* 左：反応がよい */}
                  <g opacity={0.35 + 0.65 * lw}>
                    <circle cx={480} cy={560} r={300} fill={`rgba(255,122,46,${0.12 * lw})`} />
                    <Fig t={t} x={330} y={880} s={1.5} color={MAN} />
                    <Fig t={t} x={640} y={880} s={1.45} color={WOMAN} female dir={-1} lean={0.25 * Math.sin(t * 5) * lw} />
                    {Array.from({length: 5}, (_, i) => <text key={i} x={560 + i * 30} y={500 - ((t * 80 + i * 40) % 160)} fontFamily={SANS} fontSize={40} fill={C.goldHi} opacity={lw * 0.8}>♪</text>)}
                    <text x={480} y={260} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill={C.key} opacity={lw}>反応のよい態度</text>
                  </g>
                  {/* 右：つれない */}
                  <g opacity={0.35 + 0.65 * rc}>
                    <circle cx={1440} cy={560} r={300} fill={`rgba(127,216,255,${0.1 * rc})`} />
                    <Fig t={t} x={1290} y={880} s={1.5} color={MAN} />
                    <Fig t={t} x={1600} y={880} s={1.45} color={WOMAN} female dir={rc > 0.5 ? 1 : -1} />
                    {Array.from({length: 12}, (_, i) => {
                      const y = 300 + ((t * 40 + i * 53) % 520);
                      return <path key={i} transform={`translate(${1200 + (i * 47) % 480},${y}) rotate(${t * 40 + i * 30})`} d="M0,-12 L0,12 M-10,-6 L10,6 M-10,6 L10,-6" stroke={COLD} strokeWidth={3} opacity={rc * 0.7} />;
                    })}
                    <text x={1440} y={260} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill={COLD} opacity={rc}>つれない態度</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章6：よくある実験 → めくると「もう1つの条件」 ===== */}
          <Shot t={t} w={win('111', '112', 0.3, 0.4)} enter="whipL" exit="flip" cam={[1.0, 1.1]}>
            {(() => {
              const flip = P('112', 0.8, 0.8);
              const ang = flip * 180;
              return (
                <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{width: 900, height: 520, position: 'relative', transform: `perspective(2000px) rotateY(${ang}deg)`, transformStyle: 'preserve-3d'}}>
                    <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 20, background: '#141a30', border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
                      <div style={{fontFamily: SANS, fontSize: 36, color: C.dim}}>反応のよい態度 ／ つれない態度</div>
                      <div style={{fontFamily: SERIF, fontSize: 80, color: C.ink, marginTop: 30}}>よくある実験</div>
                    </div>
                    <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 20, background: 'linear-gradient(160deg,#3a1a14,#141a30)', border: `3px solid ${C.key}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', boxShadow: `0 0 60px rgba(255,122,46,0.4)`}}>
                      <div style={{fontFamily: SANS, fontSize: 36, color: C.goldHi}}>会話の前に</div>
                      <div style={{fontFamily: SERIF, fontSize: 84, color: C.key, marginTop: 30}}>もう1つの条件</div>
                    </div>
                  </div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* ===== 第1章7：写真から自分で選ぶ／研究者に割り当てられる ===== */}
          <Shot t={t} w={win('113', '115', 0.3, 0.4)} enter="flip" exit="zoomOut" cam={[1.0, 1.05]}>
            {(() => {
              const grid = P('113', 0.4, 0.6), cur = ramp(t, S('113') + 1.2, S('113') + 3.0), chosen = P('113', 3.1, 0.4);
              const env = P('114', 0.4, 1.0);
              const both = P('115', 0, 0.6);
              const cx = 260 + cur * 380, cy = 330 + cur * 170;
              return (
                <svg width={1920} height={1080}>
                  {/* 左：写真のグリッド */}
                  <g transform={`translate(${-both * 0},0)`}>
                    <text x={470} y={160} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={C.key} opacity={grid}>自分で選んだ</text>
                    {Array.from({length: 6}, (_, i) => {
                      const gx = 250 + (i % 3) * 220, gy = 230 + Math.floor(i / 3) * 260;
                      const me = i === 4;
                      return (
                        <g key={i} opacity={grid * (me || chosen === 0 ? 1 : 1 - 0.55 * chosen)}>
                          <rect x={gx - 90} y={gy} width={180} height={230} rx={10} fill="#1e2646" stroke={me && chosen > 0 ? C.key : 'rgba(217,179,106,0.5)'} strokeWidth={me && chosen > 0 ? 6 : 2} />
                          <Bust t={t} x={gx} y={gy + 150} s={0.8} color={WOMAN} female ph={i} />
                        </g>
                      );
                    })}
                    <g transform={`translate(${cx},${cy})`} opacity={grid}>
                      <path d="M0,0 L0,46 L12,34 L22,56 L30,52 L20,30 L36,30 Z" fill="#fff" stroke="#000" strokeWidth={2} />
                    </g>
                    <g opacity={chosen} transform="translate(470,840)">
                      <rect x={-200} y={-44} width={400} height={88} rx={44} fill={C.key} />
                      <text y={14} textAnchor="middle" fontFamily={SANS} fontSize={38} fill="#fff">この人と話したい</text>
                    </g>
                  </g>
                  {/* 右：割り当て */}
                  <g opacity={env}>
                    <text x={1450} y={160} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={COLD}>割り当てられた</text>
                    <Fig t={t} x={1700} y={820} s={1.3} color="#b9c4d8" dir={-1} />
                    <text x={1700} y={480} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.dim}>研究者</text>
                    <g transform={`translate(${1640 - env * 300},${560 - 50 * Math.sin(env * Math.PI)}) rotate(${-8 + env * 8})`}>
                      <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#e9dcc0" />
                      <path d="M-120,-80 L0,10 L120,-80" fill="none" stroke="#a89878" strokeWidth={4} />
                    </g>
                    <Fig t={t} x={1130} y={820} s={1.3} color={MAN} />
                  </g>
                  <g opacity={both}>
                    <line x1={960} y1={140} x2={960} y2={960} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" />
                    <text x={960} y={90} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.goldHi}>違いは、それだけ</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章8：結果。つれなくされたとき、気持ちはどちらへ動いたか ===== */}
          <Shot t={t} w={win('116', '120', 0.3, 0.4)} enter="iris" exit="punch" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const show = P('116', 0.2, 0.7), rightIn = P('119', 0, 0.6);
              const st = fadeWin(t, S('118') - 0.1, E('118') + 0.6, 0.3);
              return (
                <svg width={1920} height={1080}>
                  <text x={960} y={110} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.dim} opacity={show}>つれなくされたとき</text>
                  {/* 左パネル */}
                  <g opacity={show}>
                    <rect x={130} y={160} width={780} height={760} rx={20} fill="rgba(20,26,48,0.75)" stroke={WARM} strokeWidth={3} />
                    <text x={520} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={C.key}>自分で選んだ男性</text>
                    <line x1={200} y1={700} x2={840} y2={700} stroke="rgba(243,236,224,0.4)" strokeWidth={3} />
                    <DirBar t={t} x={520} base={700} h={70 + 260 * upP} color={WARM} label="追いたい気持ち" up o={upP > 0 ? 1 : 0.3} />
                    {upP > 0.3 && Array.from({length: 6}, (_, i) => <path key={i} transform={`translate(${470 + i * 20},${700 - 70 - 260 * upP + 20 - ((t * 120 + i * 30) % 90)})`} d="M0,0 Q-8,-14 0,-26 Q8,-14 0,0 Z" fill={C.key} opacity={0.6} />)}
                  </g>
                  {/* 右パネル */}
                  <g opacity={rightIn * show}>
                    <rect x={1010} y={160} width={780} height={760} rx={20} fill="rgba(20,26,48,0.75)" stroke={COLD} strokeWidth={3} />
                    <text x={1400} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={COLD}>割り当てられた男性</text>
                    <line x1={1080} y1={700} x2={1720} y2={700} stroke="rgba(243,236,224,0.4)" strokeWidth={3} />
                    <DirBar t={t} x={1260} base={700} h={200 - 150 * dnP} color={COLD} label="追いたい気持ち" up={false} />
                    <DirBar t={t} x={1540} base={700} h={200 - 150 * dnP} color={COLD} label="好意" up={false} />
                  </g>
                  <g transform={`translate(520,820) rotate(-6) scale(${1 + 1.2 * (1 - st)})`} opacity={st}>
                    <rect x={-250} y={-44} width={500} height={88} rx={10} fill="none" stroke={C.key} strokeWidth={6} />
                    <text y={16} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill={C.key}>駆け引き派の言うとおり</text>
                  </g>
                  <g transform="translate(1400,820)" opacity={P('119', 0.6)}>
                    <text y={16} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={COLD}>正反対</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章9：心理的な関与。心の針がすでに相手へ向いているか ===== */}
          <Shot t={t} w={win('121', '122', 0.3, 0.4)} enter="zoom" exit="whipR" cam={[1.1, 1.0]}>
            {(() => {
              const lock = P('122', 0.4, 1.4);
              const needle = -120 + lock * 120 + Math.sin(t * 3) * (1 - lock) * 50;
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(700,560)">
                    <circle r={260} fill="rgba(20,26,48,0.8)" stroke={C.gold} strokeWidth={6} />
                    {Array.from({length: 24}, (_, i) => <line key={i} x1={0} y1={-240} x2={0} y2={-222} stroke={C.gold} strokeWidth={3} transform={`rotate(${i * 15})`} />)}
                    <g transform={`rotate(${needle})`}>
                      <path d="M0,-220 L16,0 L-16,0 Z" fill={C.crimsonHi} />
                      <path d="M0,60 L12,0 L-12,0 Z" fill="#9aa2c4" />
                    </g>
                    <Heart x={0} y={-4} s={1.0} />
                  </g>
                  <g transform="translate(1400,560)" opacity={lock}>
                    <Fig t={t} x={0} y={260} s={1.5} color={WOMAN} female dir={-1} />
                    <circle cx={0} cy={60} r={170 + 10 * Math.sin(t * 4)} fill="none" stroke={C.key} strokeWidth={5} opacity={0.6} />
                  </g>
                  <path d={`M960,560 L${960 + 220 * lock},560`} stroke={C.key} strokeWidth={8} strokeDasharray="16 12" strokeDashoffset={-t * 80} opacity={lock} />
                  <text x={960} y={160} textAnchor="middle" fontFamily={SERIFB} fontSize={48} fill={C.ink} opacity={P('122', 0.2)}>関係を進めたいと、すでに心が決まっているか</text>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章10：壁は人を燃えさせ、「脈なし」の合図は冷めさせる ===== */}
          <Shot t={t} w={win('123', '125', 0.3, 0.4)} enter="whipR" exit="drop" cam={[1.0, 1.06, 0, 0, 20, -10]}>
            {(() => {
              const L1 = P('123', 0, 0.6), R1 = P('124', 0, 0.6), burn = P('123', 1.6, 1.2), cold = P('124', 1.6, 1.2);
              const climb = ramp(t, S('123') + 1.6, S('125') + 1.0);
              return (
                <svg width={1920} height={1080}>
                  <line x1={960} y1={160} x2={960} y2={960} stroke="rgba(217,179,106,0.4)" strokeWidth={3} />
                  {/* 左：壁 */}
                  <g opacity={0.3 + 0.7 * L1}>
                    <text x={480} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={C.key}>関与している人</text>
                    {Array.from({length: 6}, (_, r) => Array.from({length: 3}, (_, c) => <rect key={`${r}-${c}`} x={560 + c * 90 + (r % 2) * 45 - 45} y={460 + r * 70} width={86} height={64} fill="#5a3a2a" stroke="#2a1a12" strokeWidth={4} />))}
                    <text x={650} y={440} textAnchor="middle" fontFamily={SANS} fontSize={32} fill={C.ink}>そっけなさ</text>
                    <Fig t={t} x={300 + climb * 220} y={880 - climb * 150} s={1.4} color={burn > 0.3 ? WARM : MAN} walk={climb < 1 && climb > 0 ? 1 : 0} />
                    {burn > 0 && Array.from({length: 7}, (_, i) => (
                      <path key={i} transform={`translate(${300 + climb * 220 - 40 + i * 13},${880 - climb * 150 - 300 - ((t * 140 + i * 37) % 90)})`} d="M0,0 Q-12,-22 0,-44 Q12,-22 0,0 Z" fill={i % 2 ? C.key : C.goldHi} opacity={burn * 0.8} />
                    ))}
                  </g>
                  {/* 右：脈なしの合図 */}
                  <g opacity={0.3 + 0.7 * R1}>
                    <text x={1440} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={COLD}>関与していない人</text>
                    <g transform="translate(1600,420)">
                      <rect x={-60} y={-150} width={120} height={300} rx={20} fill="#141a30" stroke="#9aa2c4" strokeWidth={4} />
                      <circle cy={-80} r={42} fill={R1 > 0.5 ? C.crimsonHi : '#3a1a20'} style={R1 > 0.5 ? {filter: `drop-shadow(0 0 24px ${C.crimsonHi})`} : undefined} />
                      <circle cy={10} r={42} fill="#2a2a14" />
                      <circle cy={100} r={42} fill="#14301a" />
                      <rect x={-8} y={150} width={16} height={300} fill="#3a4266" />
                      <text x={84} y={-68} textAnchor="start" fontFamily={SANS} fontSize={38} fill={C.crimsonHi} opacity={R1}>脈なし</text>
                    </g>
                    <Fig t={t} x={1300} y={880} s={1.4} color={cold > 0.5 ? COLD : MAN} droop={cold * 0.4} />
                    {cold > 0 && Array.from({length: 10}, (_, i) => {
                      const a = (i / 10) * Math.PI * 2 + t * 0.6;
                      return <path key={i} transform={`translate(${1300 + Math.cos(a) * 140},${700 + Math.sin(a) * 160})`} d="M0,-14 L0,14 M-12,-7 L12,7 M-12,7 L12,-7" stroke={COLD} strokeWidth={3} opacity={cold * 0.8} />;
                    })}
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章11：はずみ車。回っている心は押せば速まり、止まった心は押しても動かない ===== */}
          <Shot t={t} w={win('126', '129', 0.3, 0.4)} enter="drop" exit="whipL" cam={[1.0, 1.08]}>
            {(() => {
              const push1 = P('127', 0.3, 1.0), push2 = P('128', 0.3, 1.0), out = P('129', 0.4, 1.4);
              const ang1 = (t - S('126')) * (90 + 300 * push1) + 1000 * ramp(t, S('127') + 0.3, E('127'));
              const ang2 = 4 * Math.sin(push2 * Math.PI);
              const zero = P('126', 1.0, 0.5);
              return (
                <svg width={1920} height={1080}>
                  <text x={520} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={C.key}>動き始めている心</text>
                  <text x={1400} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={COLD}>まだ動いていない心</text>
                  <Wheel x={520} y={540} ang={ang1} color={WARM} glow={0.3 + 0.7 * push1} />
                  {push1 > 0 && Array.from({length: 3}, (_, i) => <path key={i} d={`M${520 - 220 - i * 22},540 A${220 + i * 22},${220 + i * 22} 0 0 1 520,${540 - 220 - i * 22}`} fill="none" stroke={C.key} strokeWidth={4} opacity={push1 * 0.5} />)}
                  <Wheel x={1400} y={540} ang={ang2} color={GRAY} glow={0} />
                  {/* わずかにあった関心（小さな火） */}
                  <g transform="translate(1400,320)" opacity={1 - out}>
                    <path d={`M0,0 Q-14,-26 0,${-50 - 6 * Math.sin(t * 9)} Q14,-26 0,0 Z`} fill={C.key} style={{filter: `drop-shadow(0 0 12px ${C.key})`}} />
                  </g>
                  {out > 0 && Array.from({length: 5}, (_, i) => <circle key={i} cx={1400 + Math.sin(i * 2 + t) * 20} cy={300 - out * (60 + i * 30)} r={10 + i * 3} fill="rgba(200,200,220,0.25)" opacity={1 - out} />)}
                  {/* 押す手（駆け引き） */}
                  {[[520, push1], [1400, push2]].map(([x, p], i) => (
                    <g key={i} transform={`translate(${(x as number) - 250 + 60 * Math.sin((p as number) * Math.PI)},720)`} opacity={(p as number) > 0 ? 1 : 0.4}>
                      <path d="M-120,0 L0,0" stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" />
                      <path d="M0,-30 L40,0 L0,30 Z" fill={C.goldHi} />
                      <text x={-60} y={-30} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.goldHi}>駆け引き</text>
                    </g>
                  ))}
                  <g transform="translate(1400,860)" opacity={zero}>
                    <text textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink}>ゼロから動かす技ではない</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章12：天秤。男女の違いではなく「もう選んでいたか」 ===== */}
          <Shot t={t} w={win('130', '131', 0.3, 0.4)} enter="whipL" exit="iris" cam={[1.0, 1.06, 0, 0, -20, 10]}>
            {(() => {
              const tilt = P('131', 1.5, 1.2) * 14, strike = P('131', 0.6, 0.6);
              return (
                <svg width={1920} height={1080}>
                  <g opacity={1 - 0.6 * P('131')} transform="translate(1660,620)">
                    <Fig t={t} x={0} y={260} s={1.2} color={MAN} />
                    {Array.from({length: 6}, (_, i) => <path key={i} transform={`translate(${-60 + i * 25},${-((t * 50 + i * 40) % 120)})`} d="M0,-10 L0,10 M-9,-5 L9,5 M-9,5 L9,-5" stroke={COLD} strokeWidth={3} />)}
                    <text y={-160} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.dim}>つれない態度を受けたのは男性</text>
                  </g>
                  <g transform="translate(740,300)">
                    <path d="M-30,560 L30,560 L10,20 L-10,20 Z" fill="#6b5a3a" />
                    <g transform={`rotate(${tilt})`}>
                      <rect x={-460} y={-8} width={920} height={16} rx={8} fill={C.gold} />
                      <g transform="translate(-420,0)">
                        <line x1={0} y1={0} x2={-80} y2={200} stroke={C.gold} strokeWidth={3} /><line x1={0} y1={0} x2={80} y2={200} stroke={C.gold} strokeWidth={3} />
                        <path d="M-120,200 L120,200 Q100,250 0,250 Q-100,250 -120,200 Z" fill="#2a3152" />
                        <g transform={`rotate(${-tilt})`}><text y={180} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.dim}>男女の違い</text>
                          <line x1={-120} y1={166} x2={-120 + 240 * strike} y2={166} stroke={C.crimsonHi} strokeWidth={8} /></g>
                      </g>
                      <g transform="translate(420,0)">
                        <line x1={0} y1={0} x2={-80} y2={200} stroke={C.gold} strokeWidth={3} /><line x1={0} y1={0} x2={80} y2={200} stroke={C.gold} strokeWidth={3} />
                        <path d="M-140,200 L140,200 Q120,250 0,250 Q-120,250 -140,200 Z" fill="#4a2a1c" style={{filter: `drop-shadow(0 0 20px ${C.key})`}} />
                        <g transform={`rotate(${-tilt})`}><text y={130} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.key}>もう相手を</text><text y={185} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.key}>選んでいたか</text></g>
                      </g>
                    </g>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第1章13：食事のあとの挨拶と、候補カードの束 ===== */}
          <Shot t={t} w={win('132', '135', 0.3, 0.4)} enter="iris" exit="whipR" cam={[1.0, 1.06]}>
            {(() => {
              const say = P('133', 0.2, 0.5), stamp = P('133', 3.6, 0.35);
              const fan = P('135', 0.2, 1.0);
              const away = ramp(t, S('135') - 0.3, S('135') + 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - away}>
                      {/* 店の外（夜の灯り） */}
                      <rect x={200} y={230} width={700} height={560} fill="#1a1426" stroke="#5a4a3a" strokeWidth={6} />
                      <rect x={260} y={290} width={580} height={300} fill={`rgba(255,200,120,${0.25 + 0.05 * Math.sin(t * 2)})`} />
                      {[0, 1, 2].map((i) => (
                        <g key={i} transform={`translate(${350 + i * 200},470)`}>
                          <line x1={0} y1={-180} x2={0} y2={-90} stroke="#3a2a1c" strokeWidth={3} />
                          <path d="M-30,-90 L30,-90 L18,-110 L-18,-110 Z" fill={C.goldHi} opacity={0.8 + 0.2 * Math.sin(t * 3 + i)} />
                          <ellipse cx={0} cy={60} rx={70} ry={14} fill="#3a2a1c" />
                          <circle cx={-40} cy={10} r={18} fill="#3a2a1c" /><circle cx={40} cy={14} r={18} fill="#3a2a1c" />
                        </g>
                      ))}
                      <rect x={200} y={180} width={700} height={60} fill="#3a2a1c" />
                      <text x={550} y={225} textAnchor="middle" fontFamily={SERIFB} fontSize={36} fill={C.goldHi}>1回目の食事</text>
                      <Fig t={t} x={1150} y={880} s={1.6} color={MAN} />
                      <Fig t={t} x={1500} y={880} s={1.55} color={WOMAN} female dir={-1} lean={0.3 * fadeWin(t, S('133') + 0.2, S('133') + 1.8, 0.3)} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 1180, top: 300, opacity: say * (1 - away), transform: `scale(${0.8 + 0.2 * say})`, transformOrigin: 'right bottom', padding: '22px 34px', borderRadius: 30, background: '#f3ece0', fontFamily: SERIFB, fontSize: 46, color: '#2a2016', whiteSpace: 'nowrap'}}>
                    楽しかったです。またぜひ
                  </div>
                  {stamp > 0 && away < 1 && (
                    <div style={{position: 'absolute', left: 1420, top: 440, transform: `translate(-50%,-50%) rotate(-10deg) scale(${1 + 1.4 * (1 - stamp)})`, opacity: cl(stamp * 1.6) * (1 - away), fontFamily: SERIF, fontSize: 52, color: COLD, border: `6px solid ${COLD}`, borderRadius: 10, padding: '6px 22px', whiteSpace: 'nowrap'}}>
                      礼儀正しい挨拶
                    </div>
                  )}
                  {/* アプリの候補カード */}
                  <svg width={1920} height={1080} style={{position: 'absolute'}} opacity={fan}>
                    {[0, 1, 3, 4, 2].map((i) => {
                      const a = (i - 2) * 14 * fan;
                      const me = i === 2;
                      return (
                        <g key={i} transform={`translate(960,${900}) rotate(${a}) translate(0,-420)`}>
                          <rect x={-140} y={-190} width={280} height={380} rx={18} fill={me ? '#2a2040' : '#1a2036'} stroke={me ? C.key : 'rgba(217,179,106,0.5)'} strokeWidth={me ? 6 : 2} />
                          <Bust t={t} x={0} y={0} s={0.9} color={me ? WARM : GRAY} ph={i} />
                          <text y={150} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={me ? C.key : C.dim}>{me ? 'あなた' : '候補'}</text>
                        </g>
                      );
                    })}
                    <text x={960} y={1000 - 30} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={C.ink} opacity={P('135', 1.6)}>あなたは、候補の1人にすぎない</text>
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 第1章14：選んでいない相手の3日間（日めくり）→ カードが色を失う ===== */}
          <Shot t={t} w={win('136', '137', 0.3, 0.4)} enter="whipR" exit="blur" cam={[1.04, 1.0, 30, -30]}>
            {(() => {
              const day = Math.max(1, cnt(3, S('136') + 0.8, 2.2));
              const fade = P('137', 0, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 日めくり */}
                    <g transform="translate(560,520)">
                      <rect x={-200} y={-240} width={400} height={440} rx={20} fill="#f3ece0" />
                      <rect x={-200} y={-240} width={400} height={90} rx={20} fill={C.crimson} />
                      <text y={-176} textAnchor="middle" fontFamily={SANS} fontSize={40} fill="#fff">連絡なし</text>
                      <text y={90} textAnchor="middle" fontFamily={SANS} fontSize={200} fill="#1a1426">{day}</text>
                      <text y={170} textAnchor="middle" fontFamily={SANS} fontSize={44} fill="#1a1426">日目</text>
                      {Array.from({length: 3}, (_, i) => {
                        const q = ramp(t, S('136') + 0.8 + i * 0.73, S('136') + 1.3 + i * 0.73);
                        return q > 0 && q < 1 ? <rect key={i} x={-200} y={-150} width={400} height={350} fill="#e4dac4" transform={`translate(0,${-150}) scale(1,${1 - q}) translate(0,${150})`} opacity={1 - q} /> : null;
                      })}
                    </g>
                    {/* 彼女の中のあなたのカード */}
                    <g transform="translate(1350,520)" style={{filter: `grayscale(${fade})`}} opacity={1 - 0.5 * fade}>
                      <rect x={-170} y={-230} width={340} height={460} rx={18} fill="#2a2040" stroke={fade > 0.5 ? GRAY : C.key} strokeWidth={5} />
                      <Bust t={t} x={0} y={-30} s={1.1} color={fade > 0.5 ? GRAY : WARM} />
                      <text y={150} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={fade > 0.5 ? C.dim : C.key}>あなた</text>
                    </g>
                    <text x={1350} y={160} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={C.ink} opacity={P('136', 0.4)}>彼女の中では、何も強まらない</text>
                  </svg>
                  <div style={{position: 'absolute', left: 1350 - 360, top: 800, width: 720, textAlign: 'center', opacity: P('137', 0.3), fontFamily: SERIFB, fontSize: 42, color: COLD, whiteSpace: 'nowrap'}}>「やっぱり、そこまでの人だった」</div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 第1章15：すでに選んでいる女性の3日間。不安がふくらみ、追いかけてくる ===== */}
          <Shot t={t} w={win('138', '139', 0.3, 0.4)} enter="rise" exit="zoom" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const b1 = P('138', 2.6, 0.5), b2 = P('138', 3.8, 0.5), send = ramp(t, S('139') + 0.3, S('139') + 1.4);
              const grow = ramp(t, S('138') + 2.6, E('138'));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={560} y={900} s={1.9} color={WOMAN} female ph={0.6} droop={0.2} />
                    <Heart x={560} y={480} s={1.2 + 0.2 * grow + 0.08 * Math.sin(t * 6)} o={0.9} />
                    <text x={560} y={200} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.key} opacity={P('138', 0.2)}>すでにあなたを選んでいる女性</text>
                    <Fig t={t} x={1580} y={900} s={1.8} color={MAN} dir={-1} />
                  </svg>
                  <div style={{position: 'absolute', left: 740, top: 300, opacity: b1, transform: `scale(${(0.7 + 0.3 * b1) * (1 + 0.2 * grow)})`, transformOrigin: 'left center', padding: '16px 28px', borderRadius: 40, background: 'rgba(243,236,224,0.92)', fontFamily: SERIFB, fontSize: 40, color: '#2a2016', whiteSpace: 'nowrap'}}>どうしたんだろう</div>
                  <div style={{position: 'absolute', left: 740, top: 430, opacity: b2, transform: `scale(${(0.7 + 0.3 * b2) * (1 + 0.15 * grow)})`, transformOrigin: 'left center', padding: '16px 28px', borderRadius: 40, background: 'rgba(243,236,224,0.92)', fontFamily: SERIFB, fontSize: 40, color: '#2a2016', whiteSpace: 'nowrap'}}>嫌われたのかな</div>
                  {send > 0 && (
                    <div style={{position: 'absolute', left: 740 + send * 560, top: 600 - Math.sin(send * Math.PI) * 120, opacity: cl(send * 3), padding: '18px 30px', borderRadius: 30, background: C.key, fontFamily: SANS, fontSize: 44, color: '#fff', whiteSpace: 'nowrap', boxShadow: `0 0 30px ${C.key}`}}>怒ってますか？</div>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 第1章16：仕掛けた側ではなく、受ける側の心で決まる ===== */}
          <Shot t={t} w={win('140', '140', 0.3, 0.45)} enter="flip" exit="whipL" cam={[1.0, 1.08]}>
            {(() => {
              const beam = ramp(t, S('140') + 0.3, S('140') + 1.6);
              const pairs = P('141', 0.2, 0.8), lit = P('142', 1.0, 0.8);
              const first = 1 - P('141', -0.2, 0.5);
              return (
                <svg width={1920} height={1080}>
                  <g opacity={first}>
                    <Fig t={t} x={420} y={860} s={1.6} color={MAN} o={0.6} />
                    <text x={420} y={420} textAnchor="middle" fontFamily={SERIF} fontSize={48} fill={C.dim}>仕掛けた側</text>
                    <path d={`M560,620 L${560 + 820 * beam},620`} stroke={C.goldHi} strokeWidth={8} strokeDasharray="18 12" strokeDashoffset={-t * 90} />
                    <Fig t={t} x={1500} y={860} s={1.6} color={WOMAN} female dir={-1} />
                    <Heart x={1500} y={600} s={1.4 + 0.1 * Math.sin(t * 5)} o={0.4 + 0.6 * beam} />
                    <text x={1500} y={420} textAnchor="middle" fontFamily={SERIF} fontSize={48} fill={C.key}>受ける側</text>
                  </g>
                  <g opacity={pairs}>
                    {[0, 1].map((i) => {
                      const y = 360 + i * 330;
                      const on = i === 0;
                      return (
                        <g key={i}>
                          <Fig t={t} x={520} y={y + 130} s={0.95} color={MAN} ph={i} />
                          <path d={`M600,${y} L1260,${y}`} stroke={on ? C.key : GRAY} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 70} />
                          <Fig t={t} x={1360} y={y + 130} s={0.95} color={WOMAN} female dir={-1} ph={i + 1} />
                          <Heart x={1460} y={y - 40} s={0.9} color={on ? C.crimsonHi : GRAY} o={on ? 0.5 + 0.5 * lit : 0.4} />
                          <text x={1560} y={y - 20} fontFamily={SANS} fontSize={34} fill={on ? C.key : C.dim}>{on ? 'すでに選んでいた' : 'まだ選んでいない'}</text>
                          <text x={380} y={y - 20} textAnchor="end" fontFamily={SERIF} fontSize={40} fill={on ? C.key : COLD}>{on ? '当たる' : '外れる'}</text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== v3.2 第1章の終わり（141〜146。社長の経験則 E02）：第一印象の大きな柱に、メッセージは少しだけ上乗せ／むしろ削る → 最初の食事で勝負あり ===== */}
          <Shot t={t} w={[S('141') - 0.3, duration]} enter="whipL" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('141'), b = S('142'), c = S('143'), d = S('144'), e = S('145'), f6 = S('146');
              const pillar = ramp(t, c, c + 0.8), plus = ramp(t, d + 0.3, d + 1.2), minus = ramp(t, e + 0.3, e + 1.4);
              const gavel = ramp(t, f6 + 0.6, f6 + 0.9);
              const msgs = ['おはようございます☀️', '今日もお仕事がんばってください！', '昨日の話の続きなんですが…', 'ちなみに僕は休日は…', '既読スルー（わざと）'];
              return (
                <>
                  <div style={{position: 'absolute', left: 140, top: 160, width: 760, opacity: ramp(t, a, a + 0.4) * (1 - ramp(t, c - 0.2, c + 0.3))}}>
                    {msgs.map((m, i) => (
                      <div key={i} style={{marginBottom: 20, opacity: ramp(t, a + 0.3 + i * 0.5, a + 0.6 + i * 0.5), display: 'inline-block', marginRight: 20, padding: '12px 22px', borderRadius: 22, background: i === 4 ? 'rgba(127,216,255,0.25)' : 'rgba(125,255,176,0.9)', color: i === 4 ? C.ink : '#10131c', fontFamily: SANS, fontSize: 30}}>{m}</div>
                    ))}
                    <div style={{fontFamily: SERIFB, fontSize: 44, color: C.ink, marginTop: 20, opacity: ramp(t, b, b + 0.4)}}>LINEの文面で、食いつかせる？</div>
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={pillar}>
                      <rect x={1180} y={900 - 560 * pillar} width={260} height={560 * pillar} rx={10} fill="rgba(255,190,120,0.35)" stroke={C.gold} strokeWidth={4} />
                      <text x={1310} y={940} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink}>第一印象</text>
                      <rect x={1180} y={340 - 40 * plus} width={260} height={40 * plus} rx={6} fill={C.key} opacity={plus} />
                      <text x={1480} y={330 - 30 * plus} fontFamily={SERIFB} fontSize={40} fill={C.key} opacity={plus}>＋ メッセージ</text>
                      <rect x={1180} y={340} width={260} height={120 * minus} fill="rgba(0,0,0,0.75)" stroke={C.crimsonHi} strokeWidth={3} opacity={minus} />
                      <text x={1480} y={420} fontFamily={SERIFB} fontSize={40} fill={C.crimsonHi} opacity={minus}>－ 凝った文面・駆け引き</text>
                    </g>
                    <g opacity={ramp(t, f6, f6 + 0.5)}>
                      <rect x={200} y={620} width={720} height={26} rx={10} fill="rgba(255,190,120,0.4)" />
                      <Fig t={t} x={330} y={760} s={1.0} color={MAN} ph={1} />
                      <Fig t={t} x={790} y={760} s={1.0} color={WOMAN} female dir={-1} ph={2} />
                      <text x={560} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={C.ink}>最初の食事</text>
                    </g>
                  </svg>
                  <Stamp x={560} y={430} p={gavel} text="勝負あり" size={70} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 衝撃の光 */}
        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.55, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) => (
          <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts} size={x.size ?? 100} y={x.y ?? 440} />
        ))}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu7A: React.FC<Body7AProps> = (p) => {
  useFonts();
  return <Body7A {...p} />;
};
