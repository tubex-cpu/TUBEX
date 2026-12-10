// 恋と欲の化学 rikutsu-010「好条件でも選ばれない 40代・50代のマチアプ」パートC（第5章〈写真は唯一「先制パンチ」を打てる場所〉・第6章〈趣味欄と年収〉）。
// 社長 2026-12-09「この台本で動画制作して」（台本 v1.3）。
// この章の工夫：プロフィール写真そのものが主役。地雷の3枚が1枚ずつ出て、女性の頭の中の見え方が札で浮かび、3枚まとめて恋愛対象外フォルダへダイブする。
// 勝てる写真は4つのチェックが入るたびに暗い写真が明るい他撮りへ変わる。2枚目・3枚目はカードを順にめくり、最後にフィルムの帯（デートの予告編）になる。
// 第6章は趣味欄をタイピングの動きで書き換える（消す→打ち直す）、減点のドミノ、年収欄が金額を見せずに静かに光る「無言の武器」、審査3点の分かれ道。
// 文ごとの時間は episodes/rikutsu-010-app-long-message/video/partC_timeline.json。絵はすべて SVG/HTML の自作。アプリ名・実在アプリの画面は使わない。
// 数字は台本にあるものだけ（1枚目・3つ・4つ・2枚目・3枚目・1時間・1回・20代）。年収の金額は書かない。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  MAN, WOMAN, GRAY, out3, Shot, Fig, Bust, Heart, Tag, Stamp, Say, ChapterCard, Dinner, Glass, Card,
  APP, APP2, OK, NG, SCREEN, BigPhone, AppBar, ProfilePhoto, ProfileCard, NGFolder, TrapHUD, useBokeh,
} from './Kit10';

export type Body10CProps = {duration: number; lines: Line[]; subs: Sub[]};
type Mood = 'ok' | 'selfie' | 'blank' | 'dark' | 'plain';

// ---------- 小さな部品 ----------
/** 写真の額（HTML）。x,y は上辺の中心 */
const PhotoFrame: React.FC<{t: number; x: number; y: number; w: number; h: number; mood: Mood; o?: number; s?: number; rot?: number; ph?: number; border?: string; glow?: number; gray?: number; children?: React.ReactNode}> =
  ({t, x, y, w, h, mood, o = 1, s = 1, rot = 0, ph = 0, border = 'rgba(255,245,230,0.8)', glow = 0, gray = 0, children}) =>
    o <= 0 ? null : (
      <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, transform: `scale(${s}) rotate(${rot}deg)`, borderRadius: 18, overflow: 'hidden',
        border: `4px solid ${border}`, boxShadow: `0 20px 50px rgba(0,0,0,0.6)${glow ? `, 0 0 ${50 * glow}px ${border}` : ''}`, filter: gray ? `grayscale(${gray}) brightness(${1 - 0.3 * gray})` : undefined}}>
        <ProfilePhoto t={t} w={w} h={h} mood={mood} ph={ph} />
        {children}
      </div>
    );
/** 2つの写真の切り替え（a→b を p で） */
const PhotoMix: React.FC<{t: number; w: number; h: number; p: number; ph?: number}> = ({t, w, h, p, ph = 0}) => (
  <div style={{position: 'absolute', inset: 0, width: w, height: h, filter: `saturate(${0.2 + 0.8 * p})`}}>
    <ProfilePhoto t={t} w={w} h={h} mood="ok" ph={ph} />
    <div style={{position: 'absolute', inset: 0, opacity: 0.9 * (1 - p), background: 'linear-gradient(160deg,#1a1a22 0%,#0b0b10 100%)'}} />
  </div>
);
/** 全身の写真（2枚目）：明るい屋外に全身の人影。ジャケットの襟 */
const FullBodyPhoto: React.FC<{t: number; w: number; h: number}> = ({t, w, h}) => (
  <div style={{position: 'absolute', inset: 0, width: w, height: h, background: 'linear-gradient(170deg,#cfe3f2 0%,#9fb9d6 55%,#6f7f9e 100%)', overflow: 'hidden'}}>
    <svg width={w} height={h} style={{position: 'absolute'}}>
      <rect x={0} y={h * 0.78} width={w} height={h * 0.22} fill="#5f6b84" />
      {[0.12, 0.3, 0.72, 0.9].map((k, i) => <rect key={i} x={w * k - 18} y={h * 0.2 + (i % 2) * 30} width={36} height={h * 0.58} fill="rgba(255,255,255,0.18)" />)}
      <Fig t={t} x={w * 0.5} y={h * 0.86} s={h / 300} color="#2a2f46" ph={1.4} />
      <path d={`M${w * 0.5 - 16},${h * 0.86 - (h / 300) * 140} L${w * 0.5},${h * 0.86 - (h / 300) * 112} L${w * 0.5 + 16},${h * 0.86 - (h / 300) * 140}`} fill="none" stroke="#f3ece0" strokeWidth={3} />
    </svg>
  </div>
);
/** 休日の写真（3枚目）：海と夕日／食事の皿 */
const HolidayPhoto: React.FC<{t: number; w: number; h: number}> = ({t, w, h}) => (
  <div style={{position: 'absolute', inset: 0, width: w, height: h, background: 'linear-gradient(180deg,#ffb27a 0%,#ff8a6a 38%,#3d5c8f 62%,#1d2c4f 100%)', overflow: 'hidden'}}>
    <svg width={w} height={h} style={{position: 'absolute'}}>
      <circle cx={w * 0.66} cy={h * 0.36} r={w * 0.11} fill="#ffe2a8" opacity={0.95} />
      {Array.from({length: 5}, (_, i) => <line key={i} x1={w * 0.66 - 40 + Math.sin(t * 2 + i) * 6} x2={w * 0.66 + 40 + Math.sin(t * 2 + i) * 6} y1={h * 0.66 + i * 14} y2={h * 0.66 + i * 14} stroke="#ffe2a8" strokeWidth={3} opacity={0.6 - i * 0.1} />)}
      <ellipse cx={w * 0.32} cy={h * 0.88} rx={w * 0.26} ry={h * 0.07} fill="#f3ece0" />
      <ellipse cx={w * 0.32} cy={h * 0.87} rx={w * 0.17} ry={h * 0.045} fill="#c96a3a" />
      <Glass x={w * 0.72} y={h * 0.95} s={0.9} />
    </svg>
  </div>
);
/** 地雷マーク */
const Mine: React.FC<{x: number; y: number; s?: number; o?: number; t: number}> = ({x, y, s = 1, o = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s * (1 + 0.06 * Math.sin(t * 8))})`} opacity={o}>
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-6} y={-56} width={12} height={22} rx={3} fill={NG} transform={`rotate(${i * 45})`} />)}
    <circle r={40} fill="#2a0c12" stroke={NG} strokeWidth={6} style={{filter: `drop-shadow(0 0 14px ${NG})`}} />
    <circle cx={-12} cy={-12} r={8} fill={NG} opacity={0.4 + 0.6 * (Math.sin(t * 10) > 0 ? 1 : 0)} />
  </g>
);
/** ボクシンググローブ（先制パンチ） */
const Glove: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o} style={{filter: `drop-shadow(0 0 18px ${C.crimsonHi})`}}>
    <rect x={-150} y={-36} width={70} height={72} rx={10} fill="#f3ece0" />
    <path d="M-90,-60 Q-80,-96 -10,-96 Q80,-96 90,-20 Q96,40 40,70 Q-40,92 -90,60 Z" fill={C.crimson} stroke={C.crimsonHi} strokeWidth={4} />
    <path d="M-40,-60 Q20,-70 50,-30" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={8} strokeLinecap="round" />
    <path d="M-60,20 Q-20,0 20,30" fill="none" stroke="#7a0a1a" strokeWidth={5} />
  </g>
);
/** カメラ */
const Camera: React.FC<{x: number; y: number; s?: number; color?: string; o?: number}> = ({x, y, s = 1, color = C.goldHi, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} stroke={color} strokeWidth={6} fill="none" strokeLinejoin="round">
    <rect x={-70} y={-40} width={140} height={90} rx={14} />
    <path d="M-30,-40 L-20,-58 L20,-58 L30,-40" />
    <circle cx={0} cy={5} r={28} />
    <circle cx={0} cy={5} r={12} fill={color} />
  </g>
);
/** 鉛筆と紙（文章をこねくり回す） */
const Pencil: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={-110} width={180} height={230} rx={8} fill="#e9dcc0" />
    {Array.from({length: 7}, (_, i) => {
      const len = 30 + ((i * 53) % 100);
      return <g key={i}><line x1={-70} x2={-70 + len} y1={-80 + i * 28} y2={-80 + i * 28} stroke="#6a5a44" strokeWidth={5} /><line x1={-70} x2={-70 + len * 0.9} y1={-82 + i * 28} y2={-78 + i * 28} stroke={C.crimson} strokeWidth={3} opacity={i % 2 ? 0.8 : 0} /></g>;
    })}
    <g transform={`translate(${40 + Math.sin(t * 7) * 30},${-10 + Math.cos(t * 5) * 40}) rotate(35)`}>
      <rect x={-10} y={-90} width={20} height={110} fill={C.goldHi} />
      <path d="M-10,20 L0,44 L10,20 Z" fill="#e9dcc0" />
    </g>
  </g>
);
/** 時計（1時間） */
const Clock: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={60} fill="rgba(8,10,20,0.8)" stroke={C.gold} strokeWidth={5} />
    <line x1={0} y1={0} x2={0} y2={-38} stroke={C.ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 30})`} />
    <line x1={0} y1={0} x2={0} y2={-48} stroke={C.goldHi} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t * 360})`} />
  </g>
);
/** ゴルフ・釣り・車のアイコン */
const GolfIcon: React.FC<{c: string}> = ({c}) => (
  <g stroke={c} strokeWidth={6} fill="none" strokeLinecap="round"><line x1={-10} y1={44} x2={-10} y2={-46} /><path d="M-10,-46 L34,-32 L-10,-18 Z" fill={c} /><ellipse cx={0} cy={46} rx={40} ry={8} /><circle cx={26} cy={30} r={8} fill={c} /></g>
);
const FishIcon: React.FC<{c: string}> = ({c}) => (
  <g stroke={c} strokeWidth={6} fill="none" strokeLinejoin="round"><path d="M-44,0 Q-10,-34 30,0 Q-10,34 -44,0 Z" /><path d="M30,0 L52,-20 L52,20 Z" fill={c} /><circle cx={-22} cy={-4} r={4} fill={c} /><line x1={-44} y1={-60} x2={-44} y2={-14} strokeDasharray="6 6" /></g>
);
const CarIcon: React.FC<{c: string}> = ({c}) => (
  <g stroke={c} strokeWidth={6} fill="none" strokeLinejoin="round"><path d="M-56,16 L-56,-6 L-34,-10 L-18,-34 L26,-34 L40,-10 L56,-4 L56,16 Z" /><circle cx={-30} cy={20} r={12} fill={c} /><circle cx={30} cy={20} r={12} fill={c} /></g>
);
/** 記入欄（プロフィールの項目） */
const Field: React.FC<{label: string; o?: number; hi?: number; children?: React.ReactNode; top: number; h?: number; color?: string}> = ({label, o = 1, hi = 0, children, top, h = 120, color = APP}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: 22, right: 22, top, height: h, opacity: o, borderRadius: 14, background: hi ? `rgba(255,90,122,${0.08 + 0.1 * hi})` : 'rgba(255,255,255,0.05)', border: `2px solid ${hi ? color : 'rgba(255,255,255,0.12)'}`, boxShadow: hi ? `0 0 ${24 * hi}px ${color}` : undefined, padding: '12px 16px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: SANS, fontSize: 18, letterSpacing: 3, color: APP2}}>{label}</div>
      <div style={{fontFamily: SANS, fontSize: 24, color: '#fff', lineHeight: 1.45, marginTop: 6}}>{children}</div>
    </div>
  );
const Caret: React.FC<{t: number}> = ({t}) => <span style={{display: 'inline-block', width: 3, height: 26, marginLeft: 2, verticalAlign: -4, background: APP, opacity: (t * 2) % 1 < 0.55 ? 1 : 0}} />;
const typed = (s: string, p: number) => s.slice(0, Math.floor(s.length * cl(p)));

// ---------- 強調テロップ（型を使い分ける。暗い帯・黒枠なし） ----------
type Tok = [string, boolean];
type TK = 'warn' | 'line' | 'icon' | 'plain' | 'stamp' | 'title' | 'slamA' | 'slamB';
type TT = {a: number; b: number; kind: TK; rows: Tok[][]; size?: number; text: string; icon?: 'glove' | 'film' | 'blade'};
const keyStyle: React.CSSProperties = {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.7)'};
const SLAM_STEP = 0.2;
const slamLands = (x: TT) => x.rows.flat().map((_, i) => x.a + 0.15 + i * SLAM_STEP);
const TelopX: React.FC<{t: number; x: TT}> = ({t, x}) => {
  const o = fadeWin(t, x.a, x.b, 0.3);
  if (o <= 0) return null;
  const size = x.size ?? 100;
  const pop = ramp(t, x.a, x.a + 0.35);
  const base: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o, paddingBottom: 90};
  const rows = (font: string, ls = 6) =>
    x.rows.map((r, i) => (
      <div key={i} style={{fontFamily: font, fontSize: size, letterSpacing: ls, color: C.ink, lineHeight: 1.28, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
        {r.map(([s, k], j) => <span key={j} style={k ? keyStyle : undefined}>{s}</span>)}
      </div>
    ));
  if (x.kind === 'plain') return <div style={base}><div style={{transform: `translateY(${(1 - pop) * 24}px)`}}>{rows(SERIF)}</div></div>;
  if (x.kind === 'line') {
    const u = ramp(t, x.a + 0.1, x.a + 0.8);
    return (
      <div style={base}>
        {rows(SANS, 4)}
        <div style={{marginTop: 26, height: 6, width: 1000 * u, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${C.goldHi}, transparent)`, boxShadow: `0 0 20px ${C.gold}`}} />
      </div>
    );
  }
  if (x.kind === 'warn') {
    const u = ramp(t, x.a, x.a + 0.5), blink = Math.sin((t - x.a) * 9) > -0.2 ? 1 : 0.25;
    const stripe = (dir: 1 | -1) => (
      <div style={{width: 1500 * u, height: 26, margin: '0 auto', transform: `translateX(${dir * (1 - u) * 300}px)`,
        backgroundImage: `repeating-linear-gradient(-45deg, ${C.crimsonHi} 0 26px, #0a0a10 26px 52px)`, backgroundPosition: `${dir * (t - x.a) * 120}px 0`, boxShadow: `0 0 24px rgba(255,59,85,0.6)`}} />
    );
    return (
      <div style={base}>
        {stripe(1)}
        <div style={{display: 'flex', alignItems: 'center', gap: 46, margin: '36px 0 30px'}}>
          <svg width={140} height={128} viewBox="-75 -70 150 136" style={{opacity: blink, filter: `drop-shadow(0 0 ${18 * blink}px ${C.crimsonHi})`}}>
            <path d="M0,-62 L70,60 L-70,60 Z" fill="none" stroke={C.key} strokeWidth={10} strokeLinejoin="round" />
            <rect x={-7} y={-22} width={14} height={50} rx={6} fill={C.key} />
            <circle cx={0} cy={44} r={8} fill={C.key} />
          </svg>
          <div>{rows(SERIF)}</div>
        </div>
        {stripe(-1)}
      </div>
    );
  }
  if (x.kind === 'stamp') {
    return (
      <div style={base}>
        <div style={{padding: '18px 56px', border: `8px solid ${C.crimsonHi}`, borderRadius: 18, transform: `rotate(-4deg) scale(${1 + 0.8 * (1 - pop)})`, opacity: cl(pop * 2), boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)'}}>{rows(SERIF)}</div>
      </div>
    );
  }
  if (x.kind === 'title') {
    return (
      <div style={base}>
        <div style={{padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)', transform: `scale(${0.9 + 0.1 * pop})`}}>{rows(SERIF)}</div>
      </div>
    );
  }
  if (x.kind === 'icon') {
    // 自作のアイコンが飛び込んで止まり、その下に文字
    const ic = ramp(t, x.a, x.a + 0.45);
    return (
      <div style={base}>
        <svg width={360} height={200} viewBox="-180 -100 360 200" style={{marginBottom: 20, transform: `translateX(${(1 - out3(ic)) * -700}px)`}}>
          {x.icon === 'glove' && <Glove x={30} y={0} s={1.0} />}
          {x.icon === 'film' && (
            <g>
              <rect x={-170} y={-70} width={340} height={140} rx={8} fill="#14101c" stroke={C.goldHi} strokeWidth={4} />
              {Array.from({length: 8}, (_, i) => <g key={i}><rect x={-160 + i * 42} y={-62} width={22} height={12} fill={C.goldHi} /><rect x={-160 + i * 42} y={50} width={22} height={12} fill={C.goldHi} /></g>)}
              {[0, 1, 2].map((i) => <rect key={i} x={-150 + i * 104} y={-40} width={92} height={80} rx={4} fill={['#f08a6a', '#9fb9d6', '#ff9a6a'][i]} />)}
            </g>
          )}
          {x.icon === 'blade' && <Card x={0} y={0} s={1.4} rot={-8} />}
        </svg>
        {rows(SERIF)}
      </div>
    );
  }
  // 叩きつける文字：語ごとに上（slamA）／左右（slamB）から飛んできて止まる
  let gi = 0;
  return (
    <div style={base}>
      {x.rows.map((r, i) => (
        <div key={i} style={{fontFamily: SERIF, fontSize: size, letterSpacing: 4, lineHeight: 1.3, whiteSpace: 'nowrap', color: C.ink}}>
          {r.map(([s, k], j) => {
            const land = x.a + 0.15 + gi * SLAM_STEP;
            const side = gi % 2 ? 1 : -1;
            gi++;
            const p = ramp(t, land - 0.2, land);
            const tr = x.kind === 'slamA' ? `translateY(${-(1 - p) * 110}px) scale(${1 + 1.3 * (1 - p)})` : `translateX(${side * (1 - p) * 900}px) rotate(${side * (1 - p) * 12}deg)`;
            const flash = t > land ? Math.exp(-(t - land) * 6) : 0;
            return (
              <span key={j} style={{display: 'inline-block', opacity: cl(p * 2.5), transform: tr, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, ...(k ? keyStyle : {textShadow: `0 0 ${30 + 40 * flash}px rgba(255,220,180,${0.35 + 0.5 * flash})`})}}>{s}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ---------- 本体 ----------
const Body10C: React.FC<Body10CProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const W = (a: string, b: string, pre = 0.3, post = 0.4) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const bokeh = useBokeh(510, 20);

  const TEL: TT[] = [
    {a: S('502') + 1.2, b: E('502') + 0.35, kind: 'warn', size: 120, rows: [[['今すぐ', true], ['消してください', false]]], text: '今すぐ消してください'},
    {a: S('516') + 2.4, b: E('516') + 0.3, kind: 'line', size: 92, rows: [[['年齢の数字より先に', false]], [['「余裕があって', false], ['色気がある」', true]]], text: '年齢の数字より先に、余裕があって色気がある'},
    {a: S('519') - 0.05, b: E('519') + 0.35, kind: 'icon', icon: 'glove', size: 94, rows: [[['写真は、アプリの中で唯一', false]], [['「先制パンチ」', true], ['を打てる場所', false]]], text: '写真は、アプリの中で唯一「先制パンチ」を打てる場所'},
    {a: S('520') + 3.3, b: E('520') + 0.3, kind: 'plain', size: 96, rows: [[['写真を1枚撮り直すほうが', false]], [['何十倍も', true], ['効果がある', false]]], text: '写真を1枚撮り直すほうが、何十倍も効果がある'},
    {a: S('522') + 2.2, b: E('522') + 0.35, kind: 'stamp', size: 120, rows: [[['たった1回の', false], ['勝負', true]]], text: 'たった1回の勝負'},
    {a: S('531') - 0.1, b: E('531') + 0.4, kind: 'icon', icon: 'film', size: 104, rows: [[['写真の並びは、', false]], [['デートの予告編', true]]], text: '写真の並びは、デートの予告編'},
    {a: S('608') - 0.05, b: E('608') + 0.35, kind: 'slamB', size: 110, rows: [[['趣味欄は、', false]], [['休日の報告書', true], ['ではない', false]]], text: '趣味欄は、休日の報告書ではない'},
    {a: S('621') - 0.05, b: E('621') + 0.35, kind: 'line', size: 100, rows: [[['会ったら', false], ['楽しいかどうか', true]], [['それだけ', false]]], text: '会ったら楽しいかどうか。それだけ'},
    {a: S('626') + 2.5, b: E('626') + 0.35, kind: 'slamA', size: 110, rows: [[['最強のカード', true], ['を', false]], [['自分から', false], ['捨てている', false]]], text: '最強のカードを自分から捨てている'},
    {a: S('631') + 2.3, b: E('631') + 0.4, kind: 'title', size: 112, rows: [[['年収は', false], ['「無言の武器」', true]]], text: '年収は「無言の武器」'},
    {a: S('633') + 0.15, b: E('633') + 0.35, kind: 'slamA', size: 108, rows: [[['1通目を', false], ['読む前に、', false]], [['すでに', false], ['答えを出している', true]]], text: '1通目を読む前に、すでに答えを出している'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  // 揺れ：叩きつける文字の着地・フォルダが閉じる・一発アウトの判子
  const BEATS = [...TEL.filter((x) => x.kind === 'slamA' || x.kind === 'slamB').flatMap(slamLands), E('510') - 0.3, S('619') + 2.45];
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.7 : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const endFade = 1 - ramp(t, duration - 0.6, duration);
  const hud = Math.max(fadeWin(t, S('516') - 0.2, E('522') + 0.3, 0.4), fadeWin(t, S('627') - 0.2, E('627') + 0.3, 0.4)) * (1 - dim);
  const hudCur: 1 | 2 = t > S('601') ? 1 : 2;

  const dominos = useMemo(() => Array.from({length: 9}, (_, i) => i), []);

  // 地雷の3枚
  const MINES: {id: string; mood: Mood; name: string; sub: string; look: string[]; ph: number}[] = [
    {id: '503', mood: 'selfie', name: '自撮り', sub: '腕を伸ばして、下から', look: ['写真を撮ってくれる友達も', 'いない寂しい男'], ph: 0},
    {id: '504', mood: 'blank', name: '無表情', sub: '照れくさくて、真顔', look: ['機嫌が悪そうで', '面倒くさいおじさん'], ph: 1.3},
    {id: '505', mood: 'dark', name: '暗い室内', sub: '自分の部屋や車の中', look: ['生活に疲れた', '冴えない男'], ph: 2.1},
  ];
  const lookIdx = t < S('508') - 0.1 ? 0 : t < S('509') - 0.1 ? 1 : 2;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 2400} warm={0.5 + 0.25 * Math.sin(t * 0.05)} />
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.5}}>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.3 + b.ph) * 30} cy={b.y + Math.cos(t * 0.25 + b.ph) * 20} r={b.s} fill={b.c} opacity={0.05 + 0.04 * Math.sin(t + b.ph)} style={{filter: 'blur(8px)'}} />)}
          </svg>

          {/* ===== c5：第5章の扉 ===== */}
          <ChapterCard t={t} a={0} b={E('c5') + 0.3} no="第5章" num="5" title={['写真は、アプリの中で唯一', '「先制パンチ」を打てる場所']} color={APP} />

          {/* ===== 501〜502：あなたのプロフィールの1枚目。3つのどれかなら今すぐ消す ===== */}
          <Shot t={t} w={[S('501') - 0.3, S('503') - 0.1]} enter="zoom" exit="whipL" cam={[1.0, 1.08, 0, -40]}>
            {(() => {
              const hi = P('501', 0.5, 0.6), warn = P('502', 0.3, 0.6);
              return (
                <>
                  <BigPhone x={760} y={480} glow={0.4 + 0.3 * Math.sin(t * 3)}>
                    <AppBar title="プロフィール編集" />
                    <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 420, borderRadius: 20, overflow: 'hidden', border: `4px solid ${hi ? APP : 'transparent'}`, boxShadow: hi ? `0 0 ${30 * hi}px ${APP}` : undefined}}>
                      <ProfilePhoto t={t} w={342} h={420} mood="plain" />
                      {warn > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(255,59,85,${0.25 * warn * (0.6 + 0.4 * Math.sin(t * 9))})`}} />}
                    </div>
                    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 24 + i * 118, top: 540, width: 106, height: 130, borderRadius: 14, background: 'rgba(255,255,255,0.07)', border: '2px dashed rgba(255,255,255,0.2)'}} />)}
                    <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: SANS, fontSize: 22, color: APP2, letterSpacing: 3}}>写真を追加</div>
                  </BigPhone>
                  <Tag x={1340} y={250} o={hi} text="1枚目" color={APP} size={70} w={400} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d={`M1180,310 Q1060,310 ${990 + Math.sin(t * 4) * 6},330`} fill="none" stroke={APP} strokeWidth={6} strokeDasharray="14 10" opacity={hi} />
                    {[0, 1, 2].map((i) => <Mine key={i} t={t} x={1220 + i * 150} y={560} s={0.9} o={ramp(t, S('502') + 0.4 + i * 0.25, S('502') + 0.8 + i * 0.25)} />)}
                  </svg>
                  <Tag x={1370} y={660} o={warn} text="次の3つ、どれか1つでも" color={NG} size={40} w={640} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 503〜506：地雷の3枚（自撮り・無表情・暗い室内）を1枚ずつ。506 で3枚とも地雷 ===== */}
          <Shot t={t} w={W('503', '506')} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -20]}>
            {(() => {
              const mine = P('506', 0.3, 0.6);
              return (
                <>
                  {MINES.map((m, i) => {
                    const p = ramp(t, S(m.id) - 0.2, S(m.id) + 0.45);
                    const cur = t >= S(m.id) && (i === 2 ? t < E(m.id) + 0.3 : t < S(MINES[i + 1].id));
                    const x = 400 + i * 560;
                    return (
                      <React.Fragment key={m.id}>
                        <div style={{position: 'absolute', left: 0, top: 0, opacity: cl(p * 1.5), transform: `perspective(1600px) rotateY(${(1 - out3(p)) * 80}deg) translateY(${Math.sin(t * 1.3 + i) * 6}px)`, transformOrigin: `${x}px 400px`, width: 1920, height: 1080}}>
                          <PhotoFrame t={t} x={x} y={150} w={400} h={520} mood={m.mood} ph={m.ph} s={cur ? 1.06 : 1} border={mine > 0 ? NG : cur ? APP : 'rgba(255,245,230,0.7)'} glow={cur ? 0.6 : mine * 0.6} />
                          <div style={{position: 'absolute', left: x - 260, width: 520, top: 710, textAlign: 'center'}}>
                            <div style={{fontFamily: SANS, fontSize: 30, color: APP2, letterSpacing: 6}}>{`${i + 1}つ目`}</div>
                            <div style={{fontFamily: SERIFB, fontSize: 64, color: cur ? '#fff' : C.ink, letterSpacing: 4, marginTop: 4}}>{m.name}</div>
                            <div style={{fontFamily: SANS, fontSize: 28, color: C.dim, marginTop: 6, whiteSpace: 'nowrap'}}>{m.sub}</div>
                          </div>
                        </div>
                      </React.Fragment>
                    );
                  })}
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {MINES.map((_, i) => <Mine key={i} t={t} x={400 + i * 560 + 160} y={180} s={0.9} o={ramp(t, S('506') + 0.3 + i * 0.25, S('506') + 0.6 + i * 0.25)} />)}
                  </svg>
                  <Tag x={960} y={40} o={mine} text="女性が一瞬でドン引きする地雷" color={NG} size={48} w={900} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 507〜509：女性の目にはこう見える（写真が替わり、考えの吹き出しに札） ===== */}
          <Shot t={t} w={W('507', '509', 0.3, 0.35)} enter="fade" exit="zoom" cam={[1.0, 1.06, 20, -20]}>
            {(() => {
              const m = MINES[lookIdx];
              const sw = ramp(t, S(['507', '508', '509'][lookIdx]) - 0.25, S(['507', '508', '509'][lookIdx]) + 0.3);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `perspective(1600px) rotateY(${(1 - out3(sw)) * -70}deg)`, transformOrigin: '520px 420px'}}>
                    <PhotoFrame t={t} x={520} y={110} w={460} h={600} mood={m.mood} ph={m.ph} border={NG} glow={0.4} />
                    <div style={{position: 'absolute', left: 520 - 230, width: 460, top: 740, textAlign: 'center', fontFamily: SERIFB, fontSize: 54, color: C.ink, letterSpacing: 4}}>{m.name}</div>
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={1500} y={700} s={1.9} color={WOMAN} female ph={1.2} />
                    <path d={`M1340,520 Q1080,480 ${800 + Math.sin(t * 3) * 6},400`} fill="none" stroke={WOMAN} strokeWidth={4} strokeDasharray="10 12" strokeDashoffset={-t * 40} opacity={0.6} />
                  </svg>
                  <Say x={1400} y={250} p={sw} lines={m.look} size={50} think />
                </>
              );
            })()}
          </Shot>

          {/* ===== 510：3枚とも恋愛対象外フォルダへダイブ ===== */}
          <Shot t={t} w={W('510', '510')} enter="zoom" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const lid = ramp(t, E('510') - 0.6, E('510') - 0.3);
              const inN = MINES.filter((_, i) => t > S('510') + 0.8 + i * 0.55 + 0.7).length;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <NGFolder x={960} y={640} s={1.5} fill={inN / 3} lid={lid} />
                  </svg>
                  {MINES.map((m, i) => {
                    const t0 = S('510') + 0.8 + i * 0.55;
                    const q = ramp(t, t0, t0 + 0.7);
                    if (q >= 1) return null;
                    const x0 = 500 + i * 460, y0 = 110;
                    const x = x0 + (960 - x0) * q, y = y0 + (560 - y0) * q - Math.sin(q * Math.PI) * 160;
                    return <PhotoFrame key={m.id} t={t} x={x} y={y} w={220} h={290} mood={m.mood} ph={m.ph} s={1 - 0.6 * q} rot={(i - 1) * 10 + q * 200 * (i % 2 ? 1 : -1)} border={NG} o={1 - ramp(q, 0.8, 1)} />;
                  })}
                  <Tag x={960} y={950 - 30} o={P('510', 1.2)} text="自分から、ダイブしている" color={NG} size={44} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 511〜515：勝てる写真の4条件。チェックのたびに写真が明るい他撮りへ ===== */}
          <Shot t={t} w={W('511', '515')} enter="iris" exit="whipL" cam={[1.0, 1.05, 0, -30]}>
            {(() => {
              const items = [
                {id: '512', k: '他撮り', v: '誰かに撮ってもらう'},
                {id: '513', k: 'オシャレなロケーション', v: 'カフェ・ラウンジ・景色のいい屋外'},
                {id: '514', k: '清潔感のある髪型と服装', v: ''},
                {id: '515', k: '顔が明るく見える光', v: ''},
              ];
              const n = items.reduce((s, it) => s + ramp(t, S(it.id) + 0.3, S(it.id) + 0.8), 0);
              const head = P('511', 0, 0.5);
              return (
                <>
                  <BigPhone x={520} y={470} glow={n / 4}>
                    <AppBar />
                    <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 560, borderRadius: 22, overflow: 'hidden'}}>
                      <PhotoMix t={t} w={342} h={560} p={n / 4} />
                      {n >= 3.9 && Array.from({length: 6}, (_, i) => <div key={i} style={{position: 'absolute', left: 40 + i * 50, top: 60 + ((i * 70 + t * 40) % 300), width: 8, height: 8, borderRadius: 4, background: '#fff', opacity: 0.7, boxShadow: '0 0 12px #fff'}} />)}
                    </div>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: n >= 3.9 ? OK : C.dim, letterSpacing: 3}}>{n >= 3.9 ? '勝てる1枚' : '1枚目'}</div>
                  </BigPhone>
                  <div style={{position: 'absolute', left: 900, top: 120, width: 900, opacity: head}}>
                    <div style={{fontFamily: SERIFB, fontSize: 56, color: C.ink, letterSpacing: 4}}>勝てる写真は、<span style={{color: OK}}>その真逆</span></div>
                    <div style={{height: 2, background: `linear-gradient(90deg, ${OK}, transparent)`, margin: '20px 0 26px'}} />
                    {items.map((it, i) => {
                      const ap = ramp(t, S(it.id) - 0.3, S(it.id) + 0.1), ck = ramp(t, S(it.id) + 0.3, S(it.id) + 0.8);
                      const on = t >= S(it.id) && t < E(it.id) + 0.4;
                      return (
                        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, height: 120, opacity: 0.25 + 0.75 * ap, padding: '0 16px', borderRadius: 10, background: on ? 'rgba(95,224,168,0.1)' : 'transparent'}}>
                          <svg width={60} height={60}>
                            <rect x={4} y={4} width={52} height={52} rx={8} fill="none" stroke={on ? OK : 'rgba(255,245,230,0.6)'} strokeWidth={4} />
                            <path d="M14,32 L26,44 L48,14" fill="none" stroke={OK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - ck)} />
                          </svg>
                          <div>
                            <div style={{fontFamily: SERIFB, fontSize: 48, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{it.k}</div>
                            {it.v && <div style={{fontFamily: SANS, fontSize: 26, color: C.dim, whiteSpace: 'nowrap'}}>{it.v}</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 516：年齢の数字より先に「余裕と色気」が女性の頭に届く ===== */}
          <Shot t={t} w={W('516', '516')} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const fl = P('516', 0.4, 1.4), age = P('516', 1.6, 0.6);
              return (
                <>
                  <BigPhone x={560} y={470} glow={0.6}>
                    <AppBar />
                    <ProfileCard t={t} mood="ok" name="Kさん" age="44歳" lines={['落ち着いたカフェで']} ageGlow={0} />
                    {age > 0 && <div style={{position: 'absolute', left: 150, top: 410, width: 140, height: 60, borderRadius: 10, background: 'rgba(15,20,38,0.0)', border: `2px dashed rgba(255,255,255,${0.5 * age})`}} />}
                  </BigPhone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={1460} y={700} s={2.0} color={WOMAN} female ph={0.7} />
                    <circle cx={1460} cy={580} r={90 + 20 * fl} fill={C.goldHi} opacity={0.15 * fl} style={{filter: 'blur(20px)'}} />
                    {Array.from({length: 7}, (_, i) => {
                      const q = ((t - S('516')) * 0.8 + i / 7) % 1;
                      return <Heart key={i} x={800 + (1460 - 800) * q} y={380 + Math.sin(q * Math.PI) * -120 + i * 6} s={0.6} color={C.goldHi} o={fl * Math.sin(q * Math.PI)} />;
                    })}
                  </svg>
                  <Tag x={1460} y={150} o={fl} text="余裕・色気" color={C.goldHi} size={50} w={420} />
                  <Tag x={560} y={920 - 40} o={age} text="年齢の数字は、あと" color={GRAY} size={36} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 517〜518：リアルの落ち着きと清潔感を、画面の中で先に見せられるのは写真だけ ===== */}
          <Shot t={t} w={W('517', '518')} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a1 = P('517', 0.2, 0.6), a2 = P('518', 0.1, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={a1}><Dinner t={t} x={520} y={600} s={0.75} /></g>
                    <g opacity={a2}>
                      <path d={`M880,470 L${880 + 180 * a2},470`} stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" />
                      <path d={`M${1040 * 1 + 20 * a2},440 L${1080 + 20 * a2},470 L${1040 + 20 * a2},500`} fill="none" stroke={C.goldHi} strokeWidth={10} strokeLinejoin="round" />
                    </g>
                  </svg>
                  <Tag x={520} y={90} o={a1} text="リアルの出会いの武器" color={C.gold} size={40} w={600} />
                  <Tag x={340} y={800} o={P('517', 1.0)} text="落ち着き" color={C.goldHi} size={40} w={300} />
                  <Tag x={700} y={800} o={P('517', 1.5)} text="清潔感" color={C.goldHi} size={40} w={300} />
                  <BigPhone x={1440} y={470} s={0.92} o={a2} glow={0.5 * a2}>
                    <AppBar />
                    <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 560, borderRadius: 22, overflow: 'hidden'}}><ProfilePhoto t={t} w={342} h={560} mood="ok" /></div>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: OK, letterSpacing: 3}}>画面の中で、先に</div>
                  </BigPhone>
                  <Tag x={1000} y={560} o={P('518', 1.4)} text="写真しかない" color={APP} size={44} w={400} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 519：写真は唯一「先制パンチ」を打てる場所（画面からグローブが飛び出す） ===== */}
          <Shot t={t} w={W('519', '519')} enter="punch" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const pu = ramp(t, S('519') + 0.3, S('519') + 0.7);
              return (
                <>
                  <BigPhone x={700} y={470} glow={0.8}>
                    <AppBar />
                    <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 560, borderRadius: 22, overflow: 'hidden'}}><ProfilePhoto t={t} w={342} h={560} mood="ok" /></div>
                  </BigPhone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Glove x={760 + 520 * out3(pu)} y={430} s={1.3 + 0.4 * pu} rot={-6} />
                    {pu > 0.9 && Array.from({length: 10}, (_, i) => <line key={i} x1={1420} y1={430} x2={1420 + Math.cos(i * 0.63) * (140 + 40 * Math.sin(t * 9))} y2={430 + Math.sin(i * 0.63) * (140 + 40 * Math.sin(t * 9))} stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" />)}
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 520：文章を1時間こねくり回す vs 写真を1枚撮り直す（てんびん） ===== */}
          <Shot t={t} w={W('520', '520', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a1 = P('520', 0.1, 0.6), a2 = P('520', 1.9, 0.6), tilt = ramp(t, S('520') + 2.3, S('520') + 3.0);
              const ang = 16 * out3(tilt);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M960,820 L900,900 L1020,900 Z" fill={C.gold} />
                    <line x1={960} y1={820} x2={960} y2={420} stroke={C.gold} strokeWidth={10} />
                    <g transform={`rotate(${ang},960,420)`}>
                      <line x1={500} y1={420} x2={1420} y2={420} stroke={C.goldHi} strokeWidth={12} strokeLinecap="round" />
                      <g transform={`translate(500,420) rotate(${-ang})`}>
                        <line x1={0} y1={0} x2={0} y2={120} stroke={C.gold} strokeWidth={4} />
                        <g opacity={a1}><Pencil x={0} y={270} s={0.9} t={t} /><Clock x={110} y={180} s={0.8} t={t} /></g>
                      </g>
                      <g transform={`translate(1420,420) rotate(${-ang})`}>
                        <line x1={0} y1={0} x2={0} y2={120} stroke={C.gold} strokeWidth={4} />
                        <g opacity={a2}><Camera x={0} y={220} s={1.6} color={OK} /></g>
                      </g>
                    </g>
                  </svg>
                  <Tag x={480} y={110} o={a1} text="プロフィール文を1時間" color={GRAY} size={40} w={560} />
                  <Tag x={1440} y={110} o={a2} text="写真を1枚、撮り直す" color={OK} size={40} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 521〜522：「おじさん」のラベルを貼られる前の、たった1回の勝負 ===== */}
          <Shot t={t} w={W('521', '522')} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const near = ramp(t, S('521'), S('522') + 3.5);
              const bounce = ramp(t, S('522') + 1.6, S('522') + 2.2);
              const lx = 1500 - 560 * out3(near) + 700 * bounce, ly = 200 - 40 * near - 400 * bounce;
              return (
                <>
                  <BigPhone x={760} y={470} glow={0.5 + 0.5 * bounce}>
                    <AppBar />
                    <ProfileCard t={t} mood="ok" name="Kさん" age="44歳" lines={['1枚目']} />
                  </BigPhone>
                  <Tag x={1430} y={600} o={P('521', 0.4) * (1 - P('522', 0.6))} text="ただの顔確認ではない" color={C.gold} size={40} w={560} />
                  <div style={{position: 'absolute', left: lx - 140, top: ly, transform: `rotate(${-12 + 40 * bounce + Math.sin(t * 3) * 4}deg)`, opacity: P('521', 0.8) * (1 - bounce * 0.8),
                    padding: '14px 30px', borderRadius: 10, background: '#e9dcc0', color: '#5a3a20', fontFamily: SERIFB, fontSize: 52, letterSpacing: 6, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>おじさん</div>
                  <Tag x={1430} y={600} o={P('522', 1.0)} text="一人の男として見てもらう" color={APP} size={42} w={640} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 523〜524：撮り方（店の前で撮ってもらう／明るい屋外で少し引いて） ===== */}
          <Shot t={t} w={W('523', '524')} enter="fade" exit="whipL" cam={[1.0, 1.04, 0, -20]}>
            {(() => {
              const p1 = P('524', 0, 0.6), p2 = P('524', 2.6, 0.6);
              const zoomOut = ramp(t, S('524') + 3.0, E('524'));
              const snap = (a: number) => (t > a && t < a + 0.2 ? 1 - (t - a) / 0.2 : 0);
              return (
                <>
                  <Tag x={960} y={40} o={P('523', 0.1)} text="撮り方はシンプル" color={C.goldHi} size={50} w={600} />
                  {/* 店の前 */}
                  <div style={{position: 'absolute', left: 140, top: 170, width: 780, height: 560, borderRadius: 20, overflow: 'hidden', opacity: p1, transform: `translateY(${(1 - p1) * 60}px)`, background: 'linear-gradient(180deg,#2a2440,#141024)', border: `3px solid ${C.gold}`}}>
                    <svg width={780} height={560} style={{position: 'absolute'}}>
                      <rect x={120} y={120} width={540} height={360} fill="#3a2a22" stroke={C.gold} strokeWidth={3} />
                      {Array.from({length: 8}, (_, i) => <path key={i} d={`M${120 + i * 67.5},90 L${187.5 + i * 67.5},90 L${187.5 + i * 67.5},140 Q${153 + i * 67.5},160 ${120 + i * 67.5},140 Z`} fill={i % 2 ? '#c4162e' : '#f3ece0'} />)}
                      <rect x={170} y={200} width={160} height={200} fill="rgba(255,214,150,0.45)" />
                      <rect x={450} y={200} width={160} height={280} fill="#1d1420" stroke={C.gold} strokeWidth={2} />
                      <rect x={0} y={480} width={780} height={80} fill="#1a1626" />
                      <Fig t={t} x={390} y={500} s={1.5} color="#2a2f46" ph={0.4} />
                    </svg>
                    <div style={{position: 'absolute', inset: 30, border: '4px solid rgba(255,255,255,0.8)', borderRadius: 8, clipPath: 'polygon(0 0,15% 0,15% 4px,85% 4px,85% 0,100% 0,100% 15%,calc(100% - 4px) 15%,calc(100% - 4px) 85%,100% 85%,100% 100%,85% 100%,85% calc(100% - 4px),15% calc(100% - 4px),15% 100%,0 100%,0 85%,4px 85%,4px 15%,0 15%)'}} />
                    <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: snap(S('524') + 1.6)}} />
                  </div>
                  <div style={{position: 'absolute', left: 140, width: 780, top: 760, textAlign: 'center', fontFamily: SERIFB, fontSize: 44, color: C.ink, opacity: p1, whiteSpace: 'nowrap'}}>友人との食事、店の前で</div>
                  {/* 明るい屋外で少し引いて */}
                  <div style={{position: 'absolute', left: 1000, top: 170, width: 780, height: 560, borderRadius: 20, overflow: 'hidden', opacity: p2, transform: `translateY(${(1 - p2) * 60}px)`, background: 'linear-gradient(180deg,#9fd0f2,#e6f2fa 60%,#8fb07a 60%)', border: `3px solid ${C.gold}`}}>
                    <svg width={780} height={560} style={{position: 'absolute', transform: `scale(${1.35 - 0.35 * out3(zoomOut)})`, transformOrigin: '50% 70%'}}>
                      <circle cx={640} cy={90} r={50} fill="#fff4c2" />
                      <path d="M0,336 L160,200 L300,300 L460,170 L620,290 L780,220 L780,336 Z" fill="#6f8fa8" />
                      <Fig t={t} x={390} y={470} s={1.1} color="#2a2f46" ph={2.2} />
                    </svg>
                    <div style={{position: 'absolute', inset: 30 + 50 * (1 - zoomOut), border: '4px solid rgba(255,255,255,0.9)', borderRadius: 8}} />
                    <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: snap(E('524') - 0.4)}} />
                  </div>
                  <div style={{position: 'absolute', left: 1000, width: 780, top: 760, textAlign: 'center', fontFamily: SERIFB, fontSize: 44, color: C.ink, opacity: p2, whiteSpace: 'nowrap'}}>旅行先の明るい屋外で、少し引いて</div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 525〜526：軽く口角を上げるだけ →「不機嫌なおじさん」の枠から抜け出す ===== */}
          <Shot t={t} w={W('525', '526')} enter="whipL" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const no = P('525', 0.6, 0.5), smile = ramp(t, S('525') + 2.6, S('525') + 3.4);
              const out = ramp(t, S('526') + 1.0, S('526') + 2.2);
              const mouth = `M-34,${-30} Q0,${-30 + 22 * smile} 34,${-30}`;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 爆笑には×（大きく開いた口の記号） */}
                    <g transform="translate(420,420)" opacity={no * (1 - ramp(t, S('525') + 2.2, S('525') + 2.6))}>
                      <circle r={130} fill="rgba(8,10,20,0.7)" stroke={GRAY} strokeWidth={4} />
                      <path d="M-60,-10 Q0,90 60,-10 Z" fill="none" stroke={GRAY} strokeWidth={8} />
                      <line x1={-110} y1={-110} x2={110} y2={110} stroke={NG} strokeWidth={14} strokeLinecap="round" />
                      <line x1={110} y1={-110} x2={-110} y2={110} stroke={NG} strokeWidth={14} strokeLinecap="round" />
                    </g>
                    {/* 不機嫌なおじさんの枠 */}
                    <rect x={1060 - 260 + 0} y={170} width={520} height={600} rx={12} fill="none" stroke={NG} strokeWidth={6} strokeDasharray="20 14" opacity={P('526', 0.2) * (1 - 0.6 * out)} transform={`rotate(${-8 * out},1060,470)`} />
                    <g transform={`translate(${1060 + 360 * out3(out)},${0})`}>
                      <Bust t={t} x={0} y={640} s={2.4} color={C.ink} ph={0.6} />
                      <g transform="translate(0,640) scale(2.4)">
                        <path d={mouth} fill="none" stroke="#1a1426" strokeWidth={3.2} strokeLinecap="round" transform="translate(0,12)" />
                      </g>
                    </g>
                    {out > 0.5 && Array.from({length: 6}, (_, i) => <Heart key={i} x={1420 + Math.cos(i) * 180} y={360 + Math.sin(i * 1.7) * 120} s={0.6} color={C.goldHi} o={(out - 0.5) * 2 * (0.6 + 0.4 * Math.sin(t * 4 + i))} />)}
                  </svg>
                  <Tag x={420} y={620} o={no * (1 - ramp(t, S('525') + 2.2, S('525') + 2.6))} text="爆笑はいらない" color={GRAY} size={40} w={420} />
                  <Tag x={1060} y={70} o={ramp(t, S('525') + 2.4, S('525') + 2.9)} text="軽く口角を上げるだけ" color={OK} size={46} w={600} />
                  <Tag x={560} y={470} o={P('526', 0.3) * (1 - out)} text="不機嫌なおじさん" color={NG} size={42} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 527〜529：2枚目以降の役割。3枚のカードを順にめくる ===== */}
          <Shot t={t} w={W('527', '529')} enter="fade" exit="fade" cam={[1.0, 1.04, 0, -20]}>
            {(() => {
              const cards = [
                {at: S('527') + 0.2, n: '1枚目', k: '明るい他撮り', el: <ProfilePhoto t={t} w={420} h={540} mood="ok" />},
                {at: S('528'), n: '2枚目', k: '全身と服装の清潔感', el: <FullBodyPhoto t={t} w={420} h={540} />},
                {at: S('529'), n: '3枚目', k: '休日の雰囲気（景色・食事）', el: <HolidayPhoto t={t} w={420} h={540} />},
              ];
              const cur = cards.reduce((k, c, i) => (t >= c.at ? i : k), 0);
              return (
                <>
                  {cards.map((c, i) => {
                    const fl = ramp(t, c.at, c.at + 0.7);
                    const ang = 180 * (1 - out3(fl));
                    const front = ang < 90;
                    const x = 420 + i * 540;
                    return (
                      <React.Fragment key={i}>
                        <div style={{position: 'absolute', left: x - 210, top: 120, width: 420, height: 540, borderRadius: 20, overflow: 'hidden', transform: `perspective(1600px) rotateY(${front ? ang : 180 - ang}deg) scale(${i === cur ? 1.05 : 0.96}) translateY(${Math.sin(t * 1.2 + i) * 6}px)`,
                          border: `4px solid ${i === cur ? APP : 'rgba(255,245,230,0.6)'}`, boxShadow: i === cur ? `0 0 40px ${APP}` : '0 20px 40px rgba(0,0,0,0.5)', background: 'linear-gradient(160deg,#4a0a18,#1c0610)'}}>
                          {front ? c.el : <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 120, color: C.goldHi}}>{i + 1}</div>}
                        </div>
                        <div style={{position: 'absolute', left: x - 260, width: 520, top: 690, textAlign: 'center', opacity: front ? 1 : 0.3}}>
                          <div style={{fontFamily: SANS, fontSize: 30, color: APP2, letterSpacing: 6}}>{c.n}</div>
                          <div style={{fontFamily: SERIFB, fontSize: 40, color: C.ink, whiteSpace: 'nowrap', marginTop: 6}}>{front ? c.k : '　'}</div>
                        </div>
                      </React.Fragment>
                    );
                  })}
                  <Tag x={960} y={10} o={P('527', 0.3)} text="2枚目以降にも役割がある" color={C.gold} size={40} w={640} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 530〜531：女性は写真をめくりながら、デートの夜を思い描く → 写真の並びはデートの予告編 ===== */}
          <Shot t={t} w={[S('530') - 0.3, E('531') + 0.5]} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const film = P('530', 0.3, 0.9);
              const scroll = (t * 90) % 480;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={340} y={720} s={2.0} color={WOMAN} female ph={0.3} />
                    <rect x={600} y={180} width={1300} height={420} fill="#120e18" stroke={C.goldHi} strokeWidth={4} opacity={film} />
                    {Array.from({length: 18}, (_, i) => <g key={i} opacity={film}><rect x={610 + ((i * 74 - scroll * 0.6 + 1400) % 1300)} y={192} width={36} height={22} rx={3} fill={C.goldHi} /><rect x={610 + ((i * 74 - scroll * 0.6 + 1400) % 1300)} y={566} width={36} height={22} rx={3} fill={C.goldHi} /></g>)}
                  </svg>
                  <div style={{position: 'absolute', left: 620, top: 230, width: 1260, height: 320, overflow: 'hidden', opacity: film}}>
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const x = ((i * 420 - scroll * 1.0) % 2520 + 2520) % 2520 - 420;
                      return (
                        <div key={i} style={{position: 'absolute', left: x, top: 0, width: 400, height: 320, overflow: 'hidden', borderRadius: 6}}>
                          {i % 3 === 0 ? <ProfilePhoto t={t} w={400} h={320} mood="ok" /> : i % 3 === 1 ? <FullBodyPhoto t={t} w={400} h={320} /> : <HolidayPhoto t={t} w={400} h={320} />}
                        </div>
                      );
                    })}
                  </div>
                  <Say x={1200} y={660 - 0} p={P('530', 0.6) * (1 - film * 0)} lines={['この人とデートしたら、', 'どんな夜になるか']} size={42} think />
                </>
              );
            })()}
          </Shot>

          {/* ===== c6：第6章の扉 ===== */}
          <ChapterCard t={t} a={E('531') + 0.5} b={E('c6') + 0.3} no="第6章" num="6" title={['趣味欄と年収。女性が1通目より先に', 'チェックしているリアルな本音']} color={APP} size={70} />

          {/* ===== 601〜603：写真の次はプロフィールの中身。趣味欄「ゴルフ、釣り、ドライブ」 ===== */}
          <Shot t={t} w={W('601', '603')} enter="zoom" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const scr = ramp(t, S('601') + 0.8, S('601') + 2.2);
              const hb = P('602', 0, 0.5);
              const icons = [GolfIcon, FishIcon, CarIcon];
              const names = ['ゴルフ', '釣り', 'ドライブ'];
              const at = [S('603'), S('603') + 0.6, S('603') + 1.2];
              return (
                <>
                  <BigPhone x={620} y={470}>
                    <AppBar title="プロフィール" />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 74, height: 706, overflow: 'hidden'}}>
                      <div style={{position: 'absolute', left: 0, right: 0, top: -360 * out3(scr)}}>
                        <div style={{position: 'absolute', left: 24, top: 20, width: 342, height: 360, borderRadius: 18, overflow: 'hidden'}}><ProfilePhoto t={t} w={342} h={360} mood="ok" /></div>
                        <Field label="趣味" top={410} h={150} hi={hb}>{t > at[0] ? names.filter((_, i) => t > at[i]).join('、') : ''}</Field>
                        <Field label="自己紹介" top={580} h={170}>{'　'}</Field>
                        <Field label="年収" top={770} h={90}>{'　'}</Field>
                      </div>
                    </div>
                  </BigPhone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {icons.map((Ic, i) => {
                      const p = ramp(t, at[i], at[i] + 0.4);
                      return p > 0 ? <g key={i} transform={`translate(${1140 + i * 250},${420 + Math.sin(t * 2 + i) * 8}) scale(${1.4 * (0.6 + 0.4 * out3(p))})`} opacity={p}><Ic c={C.goldHi} /></g> : null;
                    })}
                  </svg>
                  {names.map((n, i) => <Tag key={i} x={1140 + i * 250} y={560} o={ramp(t, at[i], at[i] + 0.4)} text={n} color={C.gold} size={40} w={240} />)}
                  <Tag x={1390} y={170} o={P('601', 0.3) * (1 - hb)} text="写真の次に見るのは、中身" color={APP} size={42} w={640} />
                  <Tag x={1390} y={170} o={hb} text="まず、趣味欄" color={APP} size={46} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 604〜605：おじさん定番の3点セット → 減点のドミノが倒れる ===== */}
          <Shot t={t} w={W('604', '605')} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const set = P('605', 0.6, 0.5);
              const fall = ramp(t, S('605') + 2.6, S('605') + 4.8);
              const think = P('605', 2.4, 0.5);
              const icons = [GolfIcon, FishIcon, CarIcon];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {icons.map((Ic, i) => <g key={i} transform={`translate(${420 + i * 200},${300 + Math.sin(t * 2 + i) * 6}) scale(1.2)`}><Ic c={set > 0 ? NG : C.goldHi} /></g>)}
                    {dominos.map((i) => {
                      const q = cl(fall * dominos.length * 1.1 - i);
                      const x = 300 + i * 110;
                      return (
                        <g key={i} transform={`rotate(${78 * out3(q)},${x + 24},780)`}>
                          <rect x={x} y={600} width={48} height={180} rx={6} fill={q > 0 ? '#3a1820' : '#1d243d'} stroke={q > 0 ? NG : C.gold} strokeWidth={3} />
                          <text x={x + 24} y={700} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={q > 0 ? NG : C.dim}>−</text>
                        </g>
                      );
                    })}
                    <Bust t={t} x={1560} y={760} s={1.9} color={WOMAN} female ph={1.6} />
                  </svg>
                  <Stamp x={620} y={160} p={set} text="おじさん定番の3点セット" color={NG} size={50} rot={-6} />
                  <Tag x={620} y={860} o={fall > 0.05 ? 1 : 0} text="減点のドミノ" color={NG} size={42} w={420} />
                  <Say x={1500} y={260} p={think} lines={['やっぱり', 'おじさんじゃん']} size={46} think />
                  <Tag x={620} y={460} o={P('604', 0.3) * (1 - set)} text="今すぐ書き換える" color={APP} size={44} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 606〜607：悪い趣味ではない。写真で決めた先制パンチを、趣味欄で台無しにしている ===== */}
          <Shot t={t} w={W('606', '607')} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const ok = P('606', 0.3, 0.6), m = ramp(t, S('607') + 2.6, S('607') + 4.6), crack = ramp(t, S('607') + 4.6, S('607') + 5.2);
              return (
                <>
                  <div style={{position: 'absolute', left: 260, top: 130, width: 380, height: 500, borderRadius: 18, overflow: 'hidden', border: `4px solid ${OK}`, boxShadow: `0 0 30px ${OK}`, opacity: P('607', 0, 0.5)}}>
                    <ProfilePhoto t={t} w={380} h={500} mood="ok" />
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={P('607', 0.6, 0.5)}><Glove x={760} y={300} s={0.7} rot={-10} /></g>
                    <g opacity={ok * (1 - P('607', 0, 0.4))}>
                      {[GolfIcon, FishIcon].map((Ic, i) => <g key={i} transform={`translate(${760 + i * 400},400) scale(1.5)`}><Ic c={C.goldHi} /></g>)}
                    </g>
                    {/* おじさん感メーター */}
                    <g opacity={P('607', 1.8, 0.5)}>
                      <rect x={1000} y={480} width={720} height={70} rx={35} fill="rgba(8,10,20,0.75)" stroke={NG} strokeWidth={3} />
                      <rect x={1008} y={488} width={704 * out3(m)} height={54} rx={27} fill={NG} style={{filter: `drop-shadow(0 0 14px ${NG})`}} />
                    </g>
                    {crack > 0 && <path d="M450,130 L420,260 L480,330 L400,470 L460,630" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray={600} strokeDashoffset={600 * (1 - crack)} style={{filter: 'drop-shadow(0 0 8px #fff)'}} />}
                  </svg>
                  <Tag x={960} y={540} o={ok * (1 - P('607', 0, 0.4))} text="悪い趣味ではない" color={OK} size={48} w={520} />
                  <Tag x={450} y={680} o={P('607', 0.6)} text="写真で先制パンチ" color={OK} size={38} w={440} />
                  <Tag x={1360} y={360} o={P('607', 1.8)} text="趣味欄で「おじさん感」全開" color={NG} size={40} w={640} />
                  <Stamp x={1360} y={700} p={crack} text="台無し" color={NG} size={64} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 608：趣味欄は、休日の報告書ではない（報告書に線が引かれる） ===== */}
          <Shot t={t} w={W('608', '608')} enter="drop" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const st = P('608', 0.8, 0.6);
              return (
                <div style={{position: 'absolute', left: 660, top: 120, width: 600, height: 720, background: '#e9dcc0', borderRadius: 8, boxShadow: '0 20px 60px rgba(0,0,0,0.6)', transform: `rotate(-3deg)`, padding: 40, boxSizing: 'border-box'}}>
                  <div style={{fontFamily: SERIFB, fontSize: 52, color: '#3a2a18', textAlign: 'center', letterSpacing: 8}}>休日報告書</div>
                  {Array.from({length: 9}, (_, i) => <div key={i} style={{height: 8, width: `${60 + ((i * 37) % 40)}%`, background: '#8a7a60', margin: '34px 0 0', borderRadius: 4}} />)}
                  <div style={{position: 'absolute', left: -40, top: 340, width: `${st * 120}%`, height: 16, background: C.crimsonHi, transform: 'rotate(-18deg)', boxShadow: `0 0 18px ${C.crimsonHi}`}} />
                </div>
              );
            })()}
          </Shot>

          {/* ===== 609〜610：女性が「一緒に過ごしたら楽しそう」と妄想する場所。自分を登場させられる趣味を上へ ===== */}
          <Shot t={t} w={W('609', '610')} enter="fade" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const dream = P('609', 0.5, 0.8);
              const up = ramp(t, S('610') + 1.2, S('610') + 2.2);
              const rows = [
                {k: 'ゴルフ', her: false},
                {k: '釣り', her: false},
                {k: '「一緒に行きたい」趣味', her: true},
              ];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={330} y={860} s={2.6} color={WOMAN} female ph={0.8} />
                  </svg>
                  <div style={{position: 'absolute', left: 560, top: 100, opacity: dream, transform: `scale(${0.8 + 0.2 * out3(dream)})`, transformOrigin: '0% 100%'}}>
                    <div style={{width: 560, height: 300, borderRadius: 150, border: '3px dashed rgba(255,245,230,0.7)', background: 'rgba(26,32,58,0.85)', overflow: 'hidden', position: 'relative'}}>
                      <svg width={560} height={300} style={{position: 'absolute'}}>
                        <Dinner t={t} x={280} y={230} s={0.38} />
                      </svg>
                    </div>
                    <div style={{fontFamily: SERIFB, fontSize: 38, color: C.ink, marginTop: 14, textAlign: 'center', width: 560, whiteSpace: 'nowrap'}}>「この人と一緒に過ごしたら楽しそう」</div>
                  </div>
                  <div style={{position: 'absolute', left: 1260, top: 220, width: 520, opacity: P('610', 0.2, 0.6)}}>
                    <div style={{fontFamily: SANS, fontSize: 28, color: APP2, letterSpacing: 4, marginBottom: 12}}>趣味欄の並び</div>
                    {rows.map((r, i) => {
                      const pos = r.her ? 2 - 2 * out3(up) : i + out3(up);
                      return (
                        <div key={i} style={{position: 'absolute', left: 0, top: 60 + pos * 110, width: 520, height: 92, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px', boxSizing: 'border-box',
                          background: r.her ? 'rgba(255,90,122,0.18)' : 'rgba(255,255,255,0.06)', border: `2px solid ${r.her ? APP : 'rgba(255,255,255,0.2)'}`, boxShadow: r.her && up > 0.5 ? `0 0 26px ${APP}` : undefined}}>
                          <span style={{fontFamily: SERIFB, fontSize: 40, color: '#fff', whiteSpace: 'nowrap'}}>{r.k}</span>
                          {r.her && <svg width={50} height={60} style={{marginLeft: 'auto'}}><circle cx={25} cy={14} r={11} fill={WOMAN} /><path d="M8,58 L14,28 L36,28 L42,58 Z" fill={WOMAN} /></svg>}
                        </div>
                      );
                    })}
                  </div>
                  <Tag x={1520} y={640} o={ramp(t, S('610') + 2.4, S('610') + 2.9)} text="印象がガラッと変わる" color={APP} size={40} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 611〜616：タイピングで書き換える。女性の人影に「私も一緒に行きたい」 ===== */}
          <Shot t={t} w={W('611', '616')} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const OLD = 'ゴルフ、釣り、ドライブ';
              const N1 = '休日は気になっていた店を開拓しています。最近は、和食とワインの美味しい店にハマっています';
              const N2 = '海沿いの景色のいいカフェまで、車で出かけるのが好きです';
              const del1 = ramp(t, S('612') + 0.3, E('612'));
              const ty1 = ramp(t, S('613') + 0.1, E('613') - 0.2);
              const ty2 = ramp(t, S('615') + 0.1, E('615') - 0.2);
              const oldShown = t < S('612') + 0.3 ? OLD : OLD.slice(0, Math.ceil(OLD.length * (1 - del1)));
              const ill1 = fadeWin(t, S('613'), S('614') + 0.3, 0.4), ill2 = fadeWin(t, S('614'), S('616') + 0.2, 0.4), her = P('616', 0.2, 0.6);
              const typing = (t > S('612') && t < E('613')) || (t > S('614') && t < E('615'));
              return (
                <>
                  <BigPhone x={560} y={470} glow={0.4}>
                    <AppBar title="プロフィール編集" />
                    <Field label="趣味" top={100} h={300} hi={typing ? 1 : 0.4}>
                      {t < S('613') ? <>{oldShown}{typing && <Caret t={t} />}</> : <>{typed(N1, ty1)}{t < E('613') && <Caret t={t} />}</>}
                    </Field>
                    <Field label="趣味" top={420} h={240} hi={t > S('614') ? (t < E('615') ? 1 : 0.4) : 0} o={P('614', 0, 0.4)}>
                      {t < S('615') ? <span style={{textDecoration: t > S('614') + 0.4 ? 'line-through' : undefined, color: 'rgba(255,255,255,0.6)'}}>ドライブ</span> : <>{typed(N2, ty2)}{t < E('615') && <Caret t={t} />}</>}
                    </Field>
                    {/* キーボード */}
                    <div style={{position: 'absolute', left: 0, right: 0, top: 680, height: 100, background: 'rgba(255,255,255,0.06)'}}>
                      {Array.from({length: 20}, (_, i) => {
                        const press = typing && Math.floor(t * 12) % 20 === (i * 7) % 20;
                        return <div key={i} style={{position: 'absolute', left: 10 + (i % 10) * 37, top: 10 + Math.floor(i / 10) * 44, width: 32, height: 36, borderRadius: 6, background: press ? APP : 'rgba(255,255,255,0.14)'}} />;
                      })}
                    </div>
                  </BigPhone>
                  <Tag x={560} y={-10} o={P('611', 0.1) * (1 - P('613', 0))} text="たとえば、こう書き換える" color={APP} size={40} w={560} />
                  {/* 右側：書いた休日が絵になる */}
                  <div style={{position: 'absolute', left: 1010, top: 130, width: 820, height: 520, borderRadius: 22, overflow: 'hidden', opacity: ill1, border: `3px solid ${C.gold}`, background: 'linear-gradient(180deg,#2a1c22,#140c12)'}}>
                    <svg width={820} height={520} style={{position: 'absolute'}}>
                      <ellipse cx={410} cy={420} rx={360} ry={60} fill="#3a2a22" />
                      <ellipse cx={330} cy={400} rx={110} ry={30} fill="#f3ece0" />
                      <ellipse cx={330} cy={394} rx={70} ry={16} fill="#c96a3a" />
                      <line x1={430} y1={400} x2={520} y2={330} stroke="#c9a06a" strokeWidth={6} strokeLinecap="round" />
                      <line x1={440} y1={410} x2={530} y2={345} stroke="#c9a06a" strokeWidth={6} strokeLinecap="round" />
                      <Glass x={600} y={420} s={1.6} tilt={Math.sin(t * 1.5) * 3} />
                      <path d="M120,120 L240,120 L250,170 L110,170 Z" fill={C.crimson} />
                      <text x={180} y={160} textAnchor="middle" fontFamily={SANS} fontSize={30} fill="#fff">和食</text>
                    </svg>
                    <div style={{position: 'absolute', left: 0, right: 0, bottom: 20, textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: C.ink}}>和食とワインの店</div>
                  </div>
                  <div style={{position: 'absolute', left: 1010, top: 130, width: 820, height: 520, borderRadius: 22, overflow: 'hidden', opacity: ill2 * (1 - her), border: `3px solid ${C.gold}`, background: 'linear-gradient(180deg,#9fd0f2 0%,#e6f2fa 45%,#3d7fb0 45%,#1d4c70 100%)'}}>
                    <svg width={820} height={520} style={{position: 'absolute'}}>
                      {Array.from({length: 4}, (_, i) => <path key={i} d={`M0,${270 + i * 40} Q205,${255 + i * 40 + Math.sin(t * 2 + i) * 8} 410,${270 + i * 40} T820,${270 + i * 40}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={3} />)}
                      <rect x={520} y={110} width={220} height={120} fill="#f3ece0" />
                      <path d="M500,110 L760,110 L730,70 L530,70 Z" fill={C.crimson} />
                      <text x={630} y={180} textAnchor="middle" fontFamily={SANS} fontSize={30} fill="#3a2a18">CAFE</text>
                      <g transform={`translate(${160 + ((t - S('614')) * 60) % 300},380)`}><CarIcon c="#f3ece0" /></g>
                    </svg>
                    <div style={{position: 'absolute', left: 0, right: 0, bottom: 20, textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: '#fff'}}>海沿いのカフェまで、車で</div>
                  </div>
                  {/* 女性の人影と想像の吹き出し */}
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={her}><Fig t={t} x={1580} y={900} s={2.5} color={WOMAN} female ph={1.1} /></g>
                    {her > 0.5 && Array.from({length: 5}, (_, i) => <Heart key={i} x={1500 + i * 40} y={430 - ((t * 60 + i * 30) % 140)} s={0.5} o={her * (1 - ((t * 60 + i * 30) % 140) / 140)} />)}
                  </svg>
                  <Say x={1500} y={140} p={her} lines={['私も一緒に行きたい']} size={52} think gold />
                  <Tag x={1110} y={760} o={ramp(t, S('616') + 3.4, S('616') + 3.9)} text="反応は天と地ほど変わる" color={APP} size={38} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 617〜619：自己紹介の重い3文 → ×と「重いおじさん」で一発アウト ===== */}
          <Shot t={t} w={W('617', '619')} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const heavy = ['仕事一筋でやってきました', '真面目だけが取り柄です', '年齢的に、最後の恋愛にしたいと思っています'];
              const at = [S('618'), S('618') + 1.4, S('618') + 2.7];
              const x0 = S('619') + 0.2;
              const out = ramp(t, S('619') + 2.4, S('619') + 2.7);
              return (
                <>
                  <div style={{position: 'absolute', left: 260, top: 120, width: 1400, height: 640, borderRadius: 20, background: 'linear-gradient(160deg, rgba(20,26,48,0.95), rgba(8,10,20,0.95))', border: `2px solid ${out > 0 ? NG : APP}`, boxShadow: out > 0 ? `0 0 40px ${NG}` : undefined}}>
                    <div style={{position: 'absolute', left: 50, top: 30, fontFamily: SANS, fontSize: 32, color: APP2, letterSpacing: 6}}>自己紹介</div>
                    {heavy.map((h, i) => {
                      const p = ramp(t, at[i] - 0.2, at[i] + 0.3), xx = ramp(t, x0 + i * 0.35, x0 + i * 0.35 + 0.3);
                      return (
                        <div key={i} style={{position: 'absolute', left: 50, top: 120 + i * 150, display: 'flex', alignItems: 'center', gap: 30, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
                          <svg width={90} height={90} style={{opacity: xx}}>
                            <line x1={12} y1={12} x2={78} y2={78} stroke={NG} strokeWidth={12} strokeLinecap="round" />
                            <line x1={78} y1={12} x2={12} y2={78} stroke={NG} strokeWidth={12} strokeLinecap="round" />
                          </svg>
                          <span style={{fontFamily: SERIFB, fontSize: 52, color: xx > 0.5 ? 'rgba(243,236,224,0.55)' : C.ink, whiteSpace: 'nowrap'}}>「{h}」</span>
                        </div>
                      );
                    })}
                  </div>
                  <Stamp x={1380} y={700} p={ramp(t, S('619') + 1.3, S('619') + 1.7)} text="重いおじさん" color={NG} size={66} rot={-10} />
                  <Stamp x={760} y={850} p={out} text="一発アウト" color={C.crimsonHi} size={72} rot={-4} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 620〜621：人生の総括ではなく、会ったら楽しいかどうか ===== */}
          <Shot t={t} w={W('620', '621')} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const book = P('620', 0.3, 0.6), x = ramp(t, S('620') + 2.4, S('620') + 3.0);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform={`translate(760,460) rotate(${-6 + Math.sin(t) * 2})`} opacity={book}>
                      <rect x={-200} y={-260} width={400} height={520} rx={10} fill="#3a2a18" stroke={C.gold} strokeWidth={4} />
                      {Array.from({length: 8}, (_, i) => <rect key={i} x={200} y={-250 + i * 64} width={40} height={56} fill="#e9dcc0" opacity={0.8} />)}
                      <text x={0} y={-40} textAnchor="middle" fontFamily={SERIF} fontSize={60} fill={C.goldHi}>人生の</text>
                      <text x={0} y={50} textAnchor="middle" fontFamily={SERIF} fontSize={60} fill={C.goldHi}>苦労話</text>
                      <line x1={-230} y1={-280} x2={230} y2={280} stroke={NG} strokeWidth={16 * x} strokeLinecap="round" />
                    </g>
                    <Fig t={t} x={1360} y={900} s={2.7} color={WOMAN} female dir={-1} ph={0.5} />
                  </svg>
                  <Tag x={1360} y={140} o={P('620', 0.4)} text="初対面の女性が知りたいのは" color={APP} size={40} w={620} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 622〜624：そして年収。1通目の文章より先に「写真の雰囲気」と「年収」。比重はメッセージより重い ===== */}
          <Shot t={t} w={W('622', '624')} enter="zoom" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const order = [
                {k: '写真の雰囲気', at: S('623') + 2.4, c: C.goldHi},
                {k: '年収', at: S('623') + 3.4, c: C.goldHi},
                {k: '1通目の文章', at: S('623') + 1.4, c: GRAY},
              ];
              const scale = P('624', 0.1, 0.5), tilt = ramp(t, S('624') + 0.5, S('624') + 1.4);
              const ang = 18 * out3(tilt);
              return (
                <>
                  <Tag x={960} y={30} o={P('622', 0.1)} text="そして、年収" color={APP} size={56} w={500} />
                  <div style={{position: 'absolute', left: 200, top: 190, width: 640, opacity: 1 - scale}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: APP2, letterSpacing: 5, marginBottom: 18}}>女性が先にチェックする順</div>
                    {order.map((o, i) => {
                      const p = ramp(t, o.at - 0.2, o.at + 0.3);
                      const rank = i === 2 ? 2 : i;
                      return (
                        <div key={i} style={{position: 'absolute', top: 60 + rank * 120, left: 0, width: 640, height: 96, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', boxSizing: 'border-box', opacity: p,
                          border: `2px solid ${o.c}`, background: i < 2 ? 'rgba(255,217,138,0.1)' : 'rgba(255,255,255,0.04)', transform: `translateX(${(1 - p) * -60}px)`}}>
                          <span style={{fontFamily: SANS, fontSize: 34, color: i < 2 ? '#1a1426' : C.dim, background: i < 2 ? o.c : 'transparent', border: `2px solid ${o.c}`, borderRadius: 8, padding: '2px 12px'}}>{i < 2 ? '先' : '後'}</span>
                          <span style={{fontFamily: SERIFB, fontSize: 46, color: i < 2 ? '#fff' : C.dim, whiteSpace: 'nowrap'}}>{o.k}</span>
                        </div>
                      );
                    })}
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - scale}><Bust t={t} x={1460} y={700} s={2.0} color={WOMAN} female ph={2} /></g>
                    <g opacity={scale}>
                      <path d="M960,840 L900,920 L1020,920 Z" fill={C.gold} />
                      <line x1={960} y1={840} x2={960} y2={400} stroke={C.gold} strokeWidth={10} />
                      <g transform={`rotate(${-ang},960,400)`}>
                        <line x1={480} y1={400} x2={1440} y2={400} stroke={C.goldHi} strokeWidth={12} strokeLinecap="round" />
                        <g transform={`translate(480,400) rotate(${ang})`}>
                          <line x1={0} y1={0} x2={0} y2={150} stroke={C.gold} strokeWidth={4} />
                          <rect x={-150} y={150} width={300} height={130} rx={14} fill="#3a2a18" stroke={C.goldHi} strokeWidth={4} />
                          <text x={0} y={200} textAnchor="middle" fontFamily={SERIFB} fontSize={36} fill="#fff">写真の雰囲気</text>
                          <text x={0} y={256} textAnchor="middle" fontFamily={SERIFB} fontSize={36} fill={C.goldHi}>＋ 年収</text>
                        </g>
                        <g transform={`translate(1440,400) rotate(${ang})`}>
                          <line x1={0} y1={0} x2={0} y2={150} stroke={C.gold} strokeWidth={4} />
                          <rect x={-120} y={150} width={240} height={90} rx={14} fill="#1d243d" stroke={GRAY} strokeWidth={3} />
                          <text x={0} y={208} textAnchor="middle" fontFamily={SERIFB} fontSize={36} fill={C.dim}>メッセージ</text>
                        </g>
                      </g>
                    </g>
                  </svg>
                  <Tag x={1420} y={680} o={ramp(t, S('624') + 1.2, S('624') + 1.6)} text="メッセージより圧倒的に見られる" color={C.goldHi} size={42} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 625：年上の男にとって、年収は20代の男を力でねじ伏せられる数少ない武器 ===== */}
          <Shot t={t} w={W('625', '625')} enter="whipL" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const glow = P('625', 0.8, 0.8), push = ramp(t, S('625') + 2.2, S('625') + 3.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={640} y={820} s={2.2} color={MAN} ph={0.3} reach={0.9} />
                    <g transform={`translate(800,${430 + Math.sin(t * 2) * 8})`} style={{filter: `drop-shadow(0 0 ${30 * glow}px ${C.goldHi})`}}>
                      <Card x={0} y={0} s={1.3} rot={-10} />
                    </g>
                    <Fig t={t} x={1320 + 80 * push} y={820} s={2.0} color="#9fb4d8" dir={-1} lean={-0.5 * push} ph={1.7} />
                  </svg>
                  <Tag x={800} y={250} o={glow} text="年収" color={C.goldHi} size={52} w={260} />
                  <Tag x={640} y={850 - 20} o={P('625', 0.3)} text="年上の男" color={C.gold} size={40} w={300} />
                  <Tag x={1380} y={850 - 20} o={P('625', 1.2)} text="20代の男" color={GRAY} size={40} w={300} />
                  <Tag x={1100} y={90} o={push} text="数少ない武器" color={C.goldHi} size={46} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 626：空欄・謙遜は、最強のカードを捨てている ===== */}
          <Shot t={t} w={W('626', '626')} enter="fade" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const blank = P('626', 0.3, 0.5), blur = ramp(t, S('626') + 1.4, S('626') + 2.2), toss = ramp(t, S('626') + 2.2, S('626') + 3.4);
              return (
                <>
                  <BigPhone x={560} y={470}>
                    <AppBar title="プロフィール編集" />
                    <Field label="年収" top={120} h={140} hi={blank}>
                      <span style={{display: 'inline-block', width: 220, height: 34, borderRadius: 6, border: '2px dashed rgba(255,255,255,0.4)'}} />
                    </Field>
                    <div style={{position: 'absolute', left: 22, right: 22, top: 290, fontFamily: SANS, fontSize: 24, color: C.dim, opacity: blank}}>空欄のまま</div>
                    <Field label="年収" top={360} h={140} o={blur}>
                      <span style={{display: 'inline-block', width: 220, height: 34, borderRadius: 6, background: 'rgba(255,255,255,0.3)', filter: 'blur(6px)'}} />
                    </Field>
                    <div style={{position: 'absolute', left: 22, right: 22, top: 530, fontFamily: SANS, fontSize: 24, color: C.dim, opacity: blur}}>謙遜して、低めにぼかす</div>
                  </BigPhone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform="translate(1440,720)">
                      <path d="M-110,-110 L110,-110 L90,140 L-90,140 Z" fill="#1d243d" stroke={GRAY} strokeWidth={5} />
                      <rect x={-130} y={-140} width={260} height={30} rx={8} fill={GRAY} transform={`rotate(${-20 * toss},-130,-125)`} />
                      {[-50, 0, 50].map((x) => <line key={x} x1={x} y1={-80} x2={x * 0.8} y2={110} stroke="rgba(255,255,255,0.2)" strokeWidth={5} />)}
                    </g>
                    {toss < 1 && <g transform={`translate(${900 + 540 * toss},${300 + 300 * toss * toss - Math.sin(toss * Math.PI) * 160}) rotate(${toss * 300})`} opacity={1 - ramp(toss, 0.85, 1)} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}}><Card x={0} y={0} s={1.4} /></g>}
                  </svg>
                  <Tag x={1440} y={940 - 60} o={toss} text="最強のカード" color={C.goldHi} size={36} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 627：年齢という数字で不利 → 年収という数字で取り返す（てんびんが戻る） ===== */}
          <Shot t={t} w={W('627', '627')} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const down = P('627', 0.2, 0.8), back = ramp(t, S('627') + 2.4, S('627') + 3.4);
              const ang = 16 * out3(down) * (1 - out3(back));
              return (
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <path d="M960,840 L900,920 L1020,920 Z" fill={C.gold} />
                  <line x1={960} y1={840} x2={960} y2={400} stroke={C.gold} strokeWidth={10} />
                  <g transform={`rotate(${ang},960,400)`}>
                    <line x1={460} y1={400} x2={1460} y2={400} stroke={C.goldHi} strokeWidth={12} strokeLinecap="round" />
                    <g transform={`translate(460,400) rotate(${-ang})`}>
                      <line x1={0} y1={0} x2={0} y2={140} stroke={C.gold} strokeWidth={4} />
                      <rect x={-140} y={140} width={280} height={110} rx={14} fill="#1d243d" stroke={C.goldHi} strokeWidth={4} opacity={back} />
                      <text x={0} y={210} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={C.goldHi} opacity={back}>年収</text>
                    </g>
                    <g transform={`translate(1460,400) rotate(${-ang})`}>
                      <line x1={0} y1={0} x2={0} y2={140} stroke={C.gold} strokeWidth={4} />
                      <rect x={-140} y={140} width={280} height={110} rx={14} fill="#3a1820" stroke={NG} strokeWidth={4} />
                      <text x={0} y={210} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={NG}>年齢</text>
                    </g>
                  </g>
                  <text x={1460} y={200} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={NG} opacity={down * (1 - back)}>不利を背負う</text>
                  <text x={460} y={200} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={C.goldHi} opacity={back}>しっかり取り返す</text>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 628〜629：自慢にしてはいけない。収入や役職をペラペラ語る男は「痛いおじさん」 ===== */}
          <Shot t={t} w={W('628', '629')} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const talk = (k: number) => ramp(t, S('629') + 0.4 + k * 0.6, S('629') + 0.8 + k * 0.6);
              const back = ramp(t, S('629') + 1.8, S('629') + 3.4);
              const label = P('629', 2.6, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={560} y={900} s={2.6} color={MAN} lean={0.3} ph={0.2} reach={0.5 + 0.3 * Math.sin(t * 8)} />
                    <Fig t={t} x={1380 + 200 * back} y={900} s={2.5} color={WOMAN} female dir={-1} lean={-0.4 * back} ph={1.4} walk={back > 0 && back < 1 ? 1 : 0} />
                  </svg>
                  <Tag x={960} y={40} o={P('628', 0.2) * (1 - talk(0))} text="絶対に、自慢にしない" color={NG} size={50} w={640} />
                  {['僕の年収はね…', '役職はね…', 'それでね…'].map((s, k) => (
                    <div key={k} style={{position: 'absolute', left: 640 + k * 70, top: 120 + k * 110, opacity: talk(k), transform: `scale(${0.8 + 0.2 * talk(k)})`, padding: '14px 28px', borderRadius: 26, background: '#e9dcc0', color: '#2a2016', fontFamily: SANS, fontSize: 40, whiteSpace: 'nowrap', boxShadow: '0 8px 22px rgba(0,0,0,0.4)'}}>{s}</div>
                  ))}
                  <Stamp x={1400} y={230} p={label} text="痛いおじさん" color={NG} size={62} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 630〜631：所定の欄に正直に書く。それで終わり。年収欄が静かに光る「無言の武器」 ===== */}
          <Shot t={t} w={W('630', '631')} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const fill = P('630', 0.4, 1.0), done = P('630', 1.8, 0.4), glow = ramp(t, S('631') + 1.0, S('631') + 2.4);
              return (
                <>
                  <BigPhone x={760} y={470} glow={0.3 + 0.5 * glow}>
                    <AppBar title="プロフィール" />
                    <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 300, borderRadius: 18, overflow: 'hidden'}}><ProfilePhoto t={t} w={342} h={300} mood="ok" /></div>
                    <Field label="趣味" top={420} h={90}>和食とワインの店</Field>
                    <Field label="年収" top={530} h={110} hi={glow} color={C.goldHi}>
                      <span style={{display: 'inline-block', width: 200 * fill, height: 30, borderRadius: 6, background: `linear-gradient(90deg, ${C.gold}, ${C.goldHi})`, opacity: 0.85, boxShadow: glow ? `0 0 ${20 * glow}px ${C.goldHi}` : undefined}} />
                    </Field>
                    {done > 0 && <svg width={60} height={60} style={{position: 'absolute', left: 300, top: 556, opacity: done}}><path d="M10,32 L24,46 L50,14" fill="none" stroke={OK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </BigPhone>
                  <Tag x={1420} y={260} o={P('630', 0.3)} text="所定の欄に、正直に書く" color={OK} size={44} w={600} />
                  <Tag x={1420} y={380} o={done} text="それで終わり" color={C.gold} size={44} w={400} />
                  <Tag x={1420} y={540} o={P('631', 0.3)} text="ドヤ顔で語らない" color={GRAY} size={40} w={460} strike={P('631', 0.9, 0.5)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 632：その数字を見た女性が「この人、大人の余裕があるな」と勝手に感じる ===== */}
          <Shot t={t} w={W('632', '632')} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const look = P('632', 0.4, 0.8), feel = P('632', 3.0, 0.7);
              return (
                <>
                  <BigPhone x={620} y={470} s={0.95} glow={0.6} tilt={-4}>
                    <AppBar />
                    <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 420, borderRadius: 18, overflow: 'hidden'}}><ProfilePhoto t={t} w={342} h={420} mood="ok" /></div>
                    <Field label="年収" top={540} h={110} hi={0.6 + 0.4 * Math.sin(t * 2)} color={C.goldHi}>
                      <span style={{display: 'inline-block', width: 200, height: 30, borderRadius: 6, background: `linear-gradient(90deg, ${C.gold}, ${C.goldHi})`, opacity: 0.85}} />
                    </Field>
                  </BigPhone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={1440} y={720} s={2.1} color={WOMAN} female ph={0.9} />
                    <path d={`M1300,560 Q1100,${520 + Math.sin(t * 2) * 10} 880,560`} fill="none" stroke={WOMAN} strokeWidth={4} strokeDasharray="10 12" strokeDashoffset={-t * 40} opacity={look * 0.7} />
                  </svg>
                  <Tag x={1100} y={120 - 40} o={look * (1 - feel)} text="写真の雰囲気 ＋ 年収" color={C.goldHi} size={42} w={560} />
                  <Say x={1360} y={140} p={feel} lines={['この人、', '大人の余裕があるな']} size={48} think gold />
                </>
              );
            })()}
          </Shot>

          {/* ===== 633〜634：1通目を読む前に答えが出ている。審査の3点 ===== */}
          <Shot t={t} w={W('633', '634')} enter="zoom" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const items = [
                {k: '写真の雰囲気', at: S('634') + 0.1},
                {k: '趣味欄から浮かぶデート', at: S('634') + 1.0},
                {k: '年収', at: S('634') + 2.2},
              ];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 封をしたままの1通目 */}
                    <g transform={`translate(420,${420 + Math.sin(t * 1.4) * 8}) rotate(-6)`}>
                      <rect x={-200} y={-130} width={400} height={260} rx={14} fill="#e9dcc0" />
                      <path d="M-200,-130 L0,20 L200,-130" fill="none" stroke="#8a7a60" strokeWidth={5} />
                      <circle cx={0} cy={20} r={34} fill={C.crimson} stroke={C.crimsonHi} strokeWidth={3} />
                      <text x={0} y={110} textAnchor="middle" fontFamily={SANS} fontSize={34} fill="#5a4a30">1通目</text>
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 800, top: 170, width: 960}}>
                    <div style={{fontFamily: SANS, fontSize: 32, color: APP2, letterSpacing: 6, marginBottom: 14, opacity: P('634', 0, 0.4)}}>女性の審査</div>
                    {items.map((it, i) => {
                      const p = ramp(t, it.at - 0.2, it.at + 0.3), ck = ramp(t, it.at + 0.2, it.at + 0.6);
                      return (
                        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, height: 130, opacity: p}}>
                          <svg width={70} height={70}>
                            <rect x={4} y={4} width={62} height={62} rx={10} fill="none" stroke={C.goldHi} strokeWidth={4} />
                            <path d="M16,38 L30,52 L56,18" fill="none" stroke={C.key} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - ck)} />
                          </svg>
                          <span style={{fontFamily: SERIFB, fontSize: 58, color: C.ink, whiteSpace: 'nowrap'}}>{it.k}</span>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 635〜636：「会ってみたい大人の男」か「スルーするおじさん」か。審査を通過したあとにだけメッセージが読まれる ===== */}
          <Shot t={t} w={[S('635') - 0.3, duration + 1]} enter="iris" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const road = P('635', 0, 0.8), l = P('635', 0.4, 0.5), r = P('635', 1.6, 0.5);
              const go = ramp(t, S('636') + 0.2, S('636') + 2.2), open = ramp(t, S('636') + 2.2, S('636') + 2.8);
              const ex = 960 + (560 - 960) * out3(go), ey = 860 - 520 * out3(go);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M900,980 L1020,980 L1010,640 L940,640 Z" fill="rgba(217,179,106,0.18)" opacity={road} />
                    <path d={`M940,640 Q800,520 ${560},300`} fill="none" stroke={C.goldHi} strokeWidth={40} strokeLinecap="round" opacity={road * 0.5} />
                    <path d={`M1010,640 Q1140,520 ${1360},300`} fill="none" stroke={GRAY} strokeWidth={40} strokeLinecap="round" opacity={road * 0.4} />
                    {/* 通過の門 */}
                    <g opacity={l} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}}>
                      <rect x={440} y={170} width={20} height={200} fill={C.goldHi} />
                      <rect x={660} y={170} width={20} height={200} fill={C.goldHi} />
                      <rect x={420} y={150} width={280} height={26} rx={6} fill={C.goldHi} />
                    </g>
                    <g opacity={r}>
                      <rect x={1260} y={170} width={200} height={200} rx={12} fill="rgba(30,34,48,0.8)" stroke={GRAY} strokeWidth={4} />
                      <path d="M1300,270 L1420,270 M1390,240 L1420,270 L1390,300" fill="none" stroke={GRAY} strokeWidth={8} strokeLinecap="round" />
                    </g>
                    {/* メッセージ（封筒）が門をくぐって開く */}
                    <g transform={`translate(${ex},${ey}) scale(${0.7 - 0.15 * go})`} opacity={P('636', 0, 0.4)}>
                      <rect x={-110} y={-70} width={220} height={140} rx={10} fill="#e9dcc0" />
                      <path d={`M-110,-70 L0,${10 - 140 * open} L110,-70`} fill={open > 0.3 ? '#f3ece0' : 'none'} stroke="#8a7a60" strokeWidth={4} />
                      {open > 0.5 && <Heart x={0} y={-80 - 40 * open} s={0.9} o={open} />}
                    </g>
                  </svg>
                  <Tag x={560} y={420} o={l} text="会ってみたい大人の男" color={C.goldHi} size={44} w={600} />
                  <Tag x={1360} y={420} o={r} text="スルーするおじさん" color={GRAY} size={44} w={560} />
                  <Tag x={560} y={40} o={ramp(t, S('636') + 1.4, S('636') + 2.0)} text="審査を通過したあとだけ" color={APP} size={38} w={520} />
                </>
              );
            })()}
          </Shot>

          <TrapHUD t={t} o={hud} cur={hudCur} />
        </AbsoluteFill>

        {/* 強調テロップ */}
        {TEL.map((x, i) => <TelopX key={i} t={t} x={x} />)}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu10C: React.FC<Body10CProps> = (p) => {
  useFonts();
  return <Body10C {...p} />;
};
