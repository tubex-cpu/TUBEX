// 恋と欲の化学 rikutsu-018「両想いなのに始まらない大人の男女」パートA（冒頭 o01〜o09・タイトル・脈ありサイン c0〜013・第1章 c1〜121）。
// 台本 v5（episodes/rikutsu-018-mutual-feelings/03_script_narration.txt）。文ごとの時間は episodes/rikutsu-018-mutual-feelings/video/partA_timeline.json。
// 冒頭は「痛みの場面」を強く見せる：職場では楽しく話せる・連絡も続く → でも声をかけるのはいつも男から（スマホの履歴が全部自分発）
// → 夜、「ぜひ！」の返信を前に社交辞令か本気か揺れる → めくれ続けるカレンダー（半年）→ 1ミリも動かない物差し → その場で足踏みする男
// → 目盛りのない道（基準が分からない）。答え（心拍の同期・段階の名前・誘い方）は冒頭では出さない。
// 018 の工夫：2人の心拍ライン PulsePair（004 で小さく・ずれて出る → 007「心拍と、手の汗のリズム」で画面の真ん中に大きく、
// 効果音の2つの心音が重なる瞬間に1本に揃って金色 → 第1章の「放置」の場面ではずれて冷える）。
// このパートで初めて入れた工夫：表と裏がめくれ続ける札（社交辞令／脈あり）・全部が自分発のトーク履歴・目盛りのない道・
// 鍵のかかった2つのダイヤル（意識も操作もできない）・冷めていく3つの順番を上に並べる帯（名前は話したときに出す）・
// 「好き」が「冷め」に打ち直される入力欄・恋愛対象フォルダからゴミ箱へ・自分で切る赤い糸。
// 絵はすべて SVG/HTML の自作。人影は顔なし。研究の場面は概念図。数字は台本にある 1つ・2人 だけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Fig, Bust, Heart, Tag, Say, ChapterCard, Phone, Bubble, useBokeh, MAN, WOMAN, out3,
} from '../rikutsu10/Kit10';
import {PulsePair, Telop18, T18, t18win, keyv, win as fw, mix12, HIM, HER, GOLD18, KEYC18, COLD18} from './Kit18';

export type Body18AProps = {duration: number; lines: Line[]; subs: Sub[]};

const ICE = '#7fd8ff', GRAYC = '#8a90a2';

// ---------- 小物 ----------
const Bleed: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -300, top: -200, width: 2520, height: 1600, background: bg}} />;
const Glow: React.FC<{cx: number; cy: number; rx: number; ry: number; col: string; o?: number; id: string}> = ({cx, cy, rx, ry, col, o = 1, id}) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={col} stopOpacity={1} />
        <stop offset="0.45" stopColor={col} stopOpacity={0.5} />
        <stop offset="1" stopColor={col} stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
  </g>
);
const Sweat: React.FC<{x: number; y: number; t: number; o?: number; ph?: number}> = ({x, y, t, o = 1, ph = 0}) => {
  if (o <= 0) return null;
  const q = (t * 0.9 + ph) % 1;
  return <path transform={`translate(${x},${y + q * 60})`} opacity={o * (1 - q)} d="M0,-14 Q10,2 0,10 Q-10,2 0,-14 Z" fill="#bfe9ff" />;
};
/** 研究名のラベル（フラスコの印つき） */
const FactLabel: React.FC<{o: number; text: string; y: number}> = ({o, text, y}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontFamily: SERIFB, fontSize: 44, color: GOLD18, letterSpacing: 4, padding: '10px 30px', borderBottom: `2px solid ${C.gold}`, whiteSpace: 'nowrap'}}>
        <svg width={30} height={34} viewBox="-15 -17 30 34"><path d="M-5,-15 L5,-15 M-3,-15 L-3,-5 L-12,12 Q-13,15 -9,15 L9,15 Q13,15 12,12 L3,-5 L3,-15" stroke={C.gold} strokeWidth={2.2} fill="none" /><path d="M-9,7 L9,7 L11,12 L-11,12 Z" fill={HER} /></svg>
        {text}
      </div>
    </div>
  );
/** 大きめの札（文字＋色の枠） */
const Card18: React.FC<{x: number; y: number; o: number; text: string; col: string; size?: number; sub?: string; strike?: number; dim?: number}> = ({x, y, o, text, col, size = 44, sub, strike = 0, dim = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - out3(o)) * 24}px)`, opacity: cl(o * 1.4) * (1 - 0.55 * dim)}}>
      <div style={{position: 'relative', padding: '16px 34px', borderRadius: 18, border: `3px solid ${col}`, background: 'rgba(14,18,34,0.78)', boxShadow: `0 0 26px ${col}55`, textAlign: 'center'}}>
        {sub && <div style={{fontFamily: SANS, fontSize: size * 0.5, color: col, letterSpacing: 3, whiteSpace: 'nowrap', marginBottom: 4}}>{sub}</div>}
        <div style={{fontFamily: SERIFB, fontSize: size, color: C.ink, letterSpacing: 3, whiteSpace: 'nowrap'}}>{text}</div>
        {strike > 0 && <div style={{position: 'absolute', left: 16, top: '52%', height: 6, width: `calc(${strike * 100}% - 32px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </div>
    </div>
  );

// ---------- 背景 ----------
/** 夕方〜夜の職場（窓の外に街の灯り・ブラインド・天井の照明）。dusk：窓の夕焼け、cold：青く冷える */
const Office: React.FC<{t: number; dusk?: number; cold?: number; seed?: number}> = ({t, dusk = 0.5, cold = 0, seed = 3}) => {
  const lights = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: 70}, () => ({w: Math.floor(r() * 3), x: r() * 380, y: 200 + r() * 300, s: 5 + r() * 8, ph: r() * 6}));
  }, [seed]);
  const id = `of18${seed}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix12('#1b2448', '#101a30', cold)} />
          <stop offset="1" stopColor={mix12(mix12('#3a2f4a', '#d9894a', dusk), '#2a3a52', cold)} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={1100} fill={mix12('#1e1a26', '#0f1626', cold)} />
      {[200, 760, 1320].map((x, w) => (
        <g key={w}>
          <rect x={x} y={100} width={400} height={440} fill={`url(#${id})`} opacity={0.85} />
          {/* 街の建物と灯り */}
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={x + k * 80 + 6} y={400 - ((k * 37 + w * 23) % 90)} width={66} height={140 + ((k * 37 + w * 23) % 90)} fill="#0c0f1c" opacity={0.85} />)}
          {lights.filter((l) => l.w === w).map((l, i) => <rect key={i} x={x + l.x + 6} y={l.y + 120} width={l.s * 0.8} height={l.s} fill={mix12('#ffd29a', ICE, cold)} opacity={(0.35 + 0.25 * Math.sin(t * 0.7 + l.ph)) * (l.y > 260 ? 1 : 0)} />)}
          {Array.from({length: 11}, (_, i) => <rect key={i} x={x} y={100 + i * 40} width={400} height={6} fill="#0b0d16" opacity={0.35} />)}
          <rect x={x} y={100} width={400} height={440} fill="none" stroke="#2c2836" strokeWidth={14} />
        </g>
      ))}
      {[480, 1440].map((x) => <rect key={x} x={x - 160} y={30} width={320} height={14} rx={7} fill={mix12('#fff1d6', ICE, cold)} opacity={0.55} style={{filter: 'blur(1px)'}} />)}
      <rect x={-400} y={780} width={2720} height={700} fill={mix12('#17131c', '#0b0f1a', cold)} />
      <rect x={-400} y={780} width={2720} height={3} fill="#3a3346" opacity={0.6} />
    </g>
  );
};
/** 事務机（モニターつき）。y は天板の高さ */
const Desk: React.FC<{x: number; y: number; w?: number; mon?: boolean; cold?: number; flip?: boolean}> = ({x, y, w = 420, mon = true, cold = 0, flip}) => (
  <g>
    {mon && (
      <g transform={`translate(${x + (flip ? -1 : 1) * w * 0.18},${y})`}>
        <rect x={-90} y={-150} width={180} height={116} rx={8} fill="#141a2a" stroke="#3a4258" strokeWidth={4} />
        <rect x={-80} y={-140} width={160} height={96} rx={4} fill={mix12('#3a5a8a', '#29406a', cold)} opacity={0.75} />
        <rect x={-8} y={-34} width={16} height={30} fill="#2a2f40" />
        <rect x={-40} y={-6} width={80} height={8} rx={4} fill="#2a2f40" />
      </g>
    )}
    <rect x={x - w / 2} y={y} width={w} height={18} rx={4} fill={mix12('#5a4632', '#3a4252', cold)} />
    <rect x={x - w / 2 + 16} y={y + 18} width={12} height={120} fill="#241e28" />
    <rect x={x + w / 2 - 28} y={y + 18} width={12} height={120} fill="#241e28" />
  </g>
);
/** 夜の自室（窓に月・ベッド・スタンド） */
const NightRoom: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1100} fill="#0d1224" />
    <rect x={1260} y={120} width={420} height={460} fill="#16224a" />
    <circle cx={1540} cy={250} r={46} fill="#f3ead2" opacity={0.85} style={{filter: 'drop-shadow(0 0 30px #f3ead2)'}} />
    <rect x={1260} y={120} width={420} height={460} fill="none" stroke="#252c44" strokeWidth={14} />
    <line x1={1470} y1={120} x2={1470} y2={580} stroke="#252c44" strokeWidth={10} />
    <g transform="translate(330,600)">
      <path d="M-30,0 L30,0 L60,-90 L-60,-90 Z" fill="#3a2e22" />
      <ellipse cx={0} cy={-40} rx={150} ry={150} fill="#ffcf8a" opacity={0.08 + 0.02 * Math.sin(t * 2)} />
      <rect x={-6} y={0} width={12} height={200} fill="#2a2430" />
    </g>
    <rect x={-400} y={800} width={2720} height={600} fill="#0a0d1a" />
    <rect x={520} y={760} width={880} height={120} rx={20} fill="#1c2340" />
    <rect x={540} y={730} width={300} height={60} rx={24} fill="#2a3358" />
  </g>
);
/** 夜の通り（ビルの窓・街灯） */
const Street: React.FC<{t: number; cold?: number; seed?: number}> = ({t, cold = 0, seed = 5}) => {
  const b = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: 12}, (_, i) => ({x: -200 + i * 200 + r() * 40, w: 150 + r() * 70, h: 280 + r() * 360, win: Array.from({length: 14}, () => [r(), r(), r() * 6] as const)}));
  }, [seed]);
  return (
    <g>
      <rect x={-400} y={-300} width={2720} height={1100} fill={mix12('#141a34', '#0c1424', cold)} />
      {b.map((q, i) => (
        <g key={i}>
          <rect x={q.x} y={780 - q.h} width={q.w} height={q.h} fill="#0a0d1a" />
          {q.win.map(([a, c, ph], k) => <rect key={k} x={q.x + 14 + a * (q.w - 40)} y={800 - q.h + c * (q.h - 80)} width={14} height={18} fill={mix12('#ffd29a', ICE, cold)} opacity={0.3 + 0.2 * Math.sin(t * 0.6 + ph)} />)}
        </g>
      ))}
      {[260, 1660].map((x, i) => (
        <g key={i}>
          <rect x={x - 5} y={330} width={10} height={460} fill="#2a2a38" />
          <path d={`M${x},330 q40,-10 70,10`} fill="none" stroke="#2a2a38" strokeWidth={8} />
          <ellipse cx={x + 70} cy={346} rx={22} ry={8} fill="#ffe2a8" style={{filter: 'drop-shadow(0 0 18px #ffe2a8)'}} />
          <path d={`M${x + 50},350 L${x + 90},350 L${x + 220},790 L${x - 80},790 Z`} fill="#ffe2a8" opacity={0.06} />
        </g>
      ))}
      <rect x={-400} y={780} width={2720} height={700} fill={mix12('#16141e', '#0b0e18', cold)} />
      <rect x={-400} y={780} width={2720} height={4} fill="#3a3a4a" opacity={0.6} />
    </g>
  );
};
/** 喫茶店（レンガの壁・棚・ペンダント照明） */
const Kissa: React.FC<{t: number; cold?: number}> = ({t, cold = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1100} fill={mix12('#2a1a16', '#121a28', cold)} />
    {Array.from({length: 14}, (_, r) => Array.from({length: 18}, (_, c) => (
      <rect key={`${r}-${c}`} x={-120 + c * 130 + (r % 2) * 65} y={40 + r * 52} width={120} height={44} rx={4} fill={mix12('#3a2620', '#1a2232', cold)} opacity={0.28} />
    )))}
    {[[200, 360], [1500, 360]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x} y={y} width={240} height={10} fill="#4a3220" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={x + 20 + k * 54} y={y - 60 - (k % 2) * 14} width={34} height={60 + (k % 2) * 14} rx={4} fill={['#9a6a3a', '#5a7a5a', '#b88a4a', '#6a5a8a'][k]} opacity={0.6} />)}
      </g>
    ))}
    {[640, 1280].map((x, i) => (
      <g key={i}>
        <line x1={x} y1={-100} x2={x} y2={150} stroke="#2a2430" strokeWidth={3} />
        <path d={`M${x - 46},180 Q${x},120 ${x + 46},180 Z`} fill="#3a2a1c" stroke={C.gold} strokeWidth={2} />
        <path d={`M${x - 30},180 L${x + 30},180 L${x + 300},820 L${x - 300},820 Z`} fill={mix12('#ffd29a', ICE, cold)} opacity={0.06 + 0.01 * Math.sin(t * 3 + i)} />
        <ellipse cx={x} cy={182} rx={20} ry={6} fill={mix12('#ffd29a', ICE, cold)} style={{filter: 'drop-shadow(0 0 14px #ffd29a)'}} />
      </g>
    ))}
    <rect x={-400} y={780} width={2720} height={700} fill={mix12('#1a100e', '#0a0e18', cold)} />
  </g>
);
/** 胸から下を隠す前景の帯 */
const Front: React.FC<{y: number; col?: string}> = ({y, col = '#120c10'}) => (
  <g>
    <defs>
      <linearGradient id={`fr18${col.slice(1)}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={col} stopOpacity={0} />
        <stop offset="0.12" stopColor={col} stopOpacity={1} />
        <stop offset="1" stopColor={col} stopOpacity={1} />
      </linearGradient>
    </defs>
    <rect x={-400} y={y - 30} width={2720} height={800} fill={`url(#fr18${col.slice(1)})`} />
  </g>
);
const Table18: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 700}) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={22} rx={8} fill="#5a3a24" />
    <rect x={x - w / 2} y={y} width={w} height={4} fill="#ffd29a" opacity={0.35} />
    <rect x={x - 14} y={y + 22} width={28} height={200} fill="#2a1a12" />
  </g>
);
const Cup18: React.FC<{x: number; y: number; t: number; steam?: number}> = ({x, y, t, steam = 1}) => (
  <g transform={`translate(${x},${y})`}>
    {steam > 0 && [0, 1].map((i) => <path key={i} d={`M${-8 + i * 16},-40 q${8 + Math.sin(t * 2 + i) * 6},-20 0,-40 q${-8},-20 0,-40`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.18 * steam} />)}
    <path d="M-26,-34 L26,-34 L20,0 L-20,0 Z" fill="#efe6d6" />
    <path d="M26,-26 q16,2 12,14 q-4,8 -16,6" fill="none" stroke="#efe6d6" strokeWidth={5} />
    <ellipse cx={0} cy={2} rx={36} ry={6} fill="#d8ccb8" />
  </g>
);
/** 胸の小さな光（鼓動） */
const ChestGlow: React.FC<{x: number; y: number; t: number; col: string; o: number; bpm?: number; off?: number; id: string}> = ({x, y, t, col, o, bpm = 66, off = 0, id}) => {
  if (o <= 0) return null;
  const ph = t * (bpm / 60) + off, q = ph - Math.floor(ph), b = q < 0.18 ? Math.sin((q / 0.18) * Math.PI) : 0;
  return (
    <g opacity={o}>
      <Glow cx={x} cy={y} rx={60 + 30 * b} ry={60 + 30 * b} col={col} o={0.5 + 0.4 * b} id={id} />
      <Heart x={x} y={y - 10} s={0.55 + 0.12 * b} color={col} />
    </g>
  );
};
/** 南京錠 */
const Padlock: React.FC<{x: number; y: number; s?: number; o?: number; shake?: number}> = ({x, y, s = 1, o = 1, shake = 0}) => (
  <g transform={`translate(${x + shake},${y}) scale(${s})`} opacity={o}>
    <path d="M-26,-10 L-26,-36 Q-26,-62 0,-62 Q26,-62 26,-36 L26,-10" fill="none" stroke={GOLD18} strokeWidth={9} />
    <rect x={-40} y={-12} width={80} height={64} rx={10} fill={GOLD18} />
    <circle cx={0} cy={14} r={8} fill="#3a2a10" />
    <rect x={-3} y={14} width={6} height={18} fill="#3a2a10" />
  </g>
);
/** 店のシャッター（down：0〜1 で下りる） */
const Shutter: React.FC<{x: number; y: number; w: number; h: number; down: number; t: number; inner?: React.ReactNode}> = ({x, y, w, h, down, t, inner}) => (
  <g>
    <rect x={x - 20} y={y - 40} width={w + 40} height={h + 50} rx={8} fill="#1a1824" stroke="#3a3648" strokeWidth={4} />
    <rect x={x} y={y} width={w} height={h} fill="#ffd9a8" opacity={0.18 + 0.03 * Math.sin(t * 2)} />
    {inner}
    <g>
      <rect x={x} y={y} width={w} height={h * down} fill="#8a90a2" />
      {Array.from({length: Math.max(0, Math.floor((h * down) / 26))}, (_, i) => <rect key={i} x={x} y={y + i * 26 + 20} width={w} height={4} fill="#5a6072" />)}
      <rect x={x} y={y + h * down - 14} width={w} height={14} fill="#6a7082" />
      <rect x={x + w / 2 - 40} y={y + h * down - 10} width={80} height={8} rx={4} fill="#3a3e4c" />
    </g>
    <rect x={x - 26} y={y - 46} width={w + 52} height={40} rx={6} fill="#2a2836" />
  </g>
);
/** 物差し（目盛りあり／なし） */
const Ruler: React.FC<{x: number; y: number; w: number; ticks?: boolean; o?: number}> = ({x, y, w, ticks = true, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={46} rx={6} fill="#e8d9b0" opacity={0.9} />
    {ticks && Array.from({length: Math.floor(w / 20) + 1}, (_, i) => <rect key={i} x={x + i * 20} y={y} width={2} height={i % 5 ? 14 : 26} fill="#5a4a2a" />)}
  </g>
);

// =====================================================================
// 本体
// =====================================================================
export const Body18A: React.FC<Body18AProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.3, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const kw = (id: string, k: string, endOf = true) => {
    const l = L(id), j = Math.max(0, l.text.indexOf(k));
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };
  const K = (id: string, k: string, pre = 0.35, d = 0.4) => ramp(t, kw(id, k, false) - pre, kw(id, k, false) - pre + d);
  const subHas = (txt: string, fb: number) => subs.find((s) => s.text.includes(txt))?.start ?? fb;
  const subEnd = (txt: string, fb: number) => subs.find((s) => s.text.includes(txt))?.end ?? fb;

  // ---- 強調テロップ（8個。key は fill と beat だけ。fx は続けて同じにしない・同じ fx×key を使わない） ----
  const TEL: T18[] = [
    {a: S('o06') - 0.05, b: E('o06') + 0.38, fx: 'ink', key: 'fill', size: 112, rows: [[['この関係は', false]], [['1ミリも', true], ['動きません', false]]]},
    {a: subHas('関係を壊さずに', S('o09')) - 0.02, b: E('o09') + 0.3, fx: 'door', key: 'beat', size: 108, rows: [[['関係を壊さずに踏み切る', false]], [['判断基準', true]]]},
    {a: S('o10') - 0.05, b: E('o10') + 0.35, fx: 'pulse', key: 'fill', size: 108, rows: [[['リスクのない', false]], [['たった1回の', false], ['テスト', true]]]},
    {a: subHas('今の関係を保ったまま', S('o12')) - 0.02, b: E('o12') + 0.3, fx: 'thread', key: 'beat', size: 104, rows: [[['今の関係を保ったまま', false]], [['本心だけを', false], ['安全に確かめる', true]]]},
    {a: S('003') - 0.05, b: E('003') + 0.35, fx: 'tilt', key: 'fill', size: 112, rows: [[['まったく', false], ['当てになりません', true]]]},
    {a: subHas('隠そうとしても', S('010')) + 0.01, b: E('010') + 0.38, fx: 'ecg', key: 'beat', size: 104, rows: [[['隠そうとしても', false]], [['隠せない', true], ['ところに出ます', false]]]},
    {a: subHas('隠せない「相手', S('013')) + 0.01, b: E('013') + 0.5, fx: 'bloom', key: 'fill', size: 104, rows: [[['隠せない', false], ['「相手の行動」', true]], [['だけで判定してください', false]]]},
    {a: S('108') - 0.05, b: E('108') + 0.35, fx: 'orbit', key: 'beat', size: 110, rows: [[['「誘われたら乗る」という', false]], [['安全地帯', true]]]},
    {a: subHas('多くの男がやってしまう', S('109')) + 0.01, b: E('109') + 0.35, fx: 'shadow', key: 'fill', size: 108, rows: [[['多くの男がやってしまう', false]], [['最悪の一手', true]]]},
    {a: subHas('試しに引いた瞬間に', S('121')) + 0.01, b: Math.min(E('121') + 0.7, duration - 0.6), fx: 'breath', key: 'beat', size: 108, rows: [[['試しに引いた瞬間に', false]], [['自分で', false], ['関係を殺している', true]]]},
  ];
  // 画面の札・吹き出しに同じ言葉が出ている間は字幕を出さない（社長 2026-12-13）
  const HIDE: TelopWin[] = [
    {a: S('002') + 0.02, b: E('002') - 0.02, text: ''},
    {a: subHas('相手はあなたをどれくらい', S('104') + 2.8) + 0.02, b: subEnd('相手はあなたをどれくらい', S('104') + 4.6) - 0.02, text: ''},
    {a: subHas('楽しかったのは自分だけ', S('106')) + 0.02, b: subEnd('楽しかったのは自分だけ', E('106')) - 0.02, text: ''},
    {a: S('110') + 0.02, b: subEnd('この関係も終わるのか', S('110') + 3) - 0.02, text: ''},
    {a: subHas('相手の気持ちを確かめるための試し', S('113')) + 0.02, b: E('113') - 0.02, text: ''},
    {a: subHas('あれ、私なにか', S('114')) + 0.02, b: subEnd('あれ、私なにか', E('114')) - 0.02, text: ''},
    {a: S('117') + 0.02, b: subEnd('こっちから引こう', E('117')) - 0.02, text: ''},
    {a: S('120') + 0.02, b: subEnd('思わせぶりなだけの人', E('120')) - 0.02, text: ''},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const bgDim = dim;

  // ---- 閃光 ----
  const HB0 = S('007') - 0.3, BEAT = 60 / 66, LOCK = HB0 + 5 * BEAT; // 効果音の2つの心音が重なる瞬間（narration.py の heart(7, 66, 0.33)）
  const BEATS = [S('title') + 0.1, LOCK];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 6) : 0)));
  const endFade = 1 - ramp(t, duration - 0.9, duration - 0.05);
  const bokeh = useBokeh(1818, 26);

  // ---- 2人の心拍ライン：004 で小さく出る（ずれ）→ 007 で真ん中に大きく → 心音が重なる瞬間に揃う → 009 で消える／第1章の放置で冷える ----
  const pIn = kw('004', '心拍', false) - 0.2;
  const pulseO = Math.max(fw(t, pIn, E('009') + 0.25, 0.5), fw(t, kw('110', 'わざと', false) - 0.2, E('111') - 0.3, 0.5), fw(t, S('119') - 0.1, E('119') + 0.2, 0.4)) * (1 - 0.92 * dim);
  const sync =
    t < S('110') - 2 ? 0.14 + 0.86 * cl((t - HB0) / (LOCK + 0.45 - HB0)) // 線形（ramp はイーズがかかるので使わない）。 金色になる（sync>0.92）のが、ちょうど心音が重なる瞬間
    : t < S('119') - 1 ? 0.1 * (1 - ramp(t, kw('110', 'わざと', false), E('110')))
    : 0;
  const big = ramp(t, S('007') - 0.45, S('007') + 0.25) * (1 - ramp(t, LOCK + 0.7, LOCK + 1.4)); // 心音が重なって金色に揃うまで真ん中に大きく出す
  const coldP = t > S('110') - 2 ? 1 : 0;
  const pY = coldP ? (t > S('112') ? 165 : 105) : 210 + (470 - 210) * out3(big), pAmp = coldP ? 28 : 34 + (100 - 34) * out3(big), pX = 260 - 100 * out3(big), pW = 1400 + 200 * out3(big);
  const coldK = t > S('110') - 2 ? 1 : 0;

  // ---- 冷めていく3つの順番（上の帯）。名前は話したときに出す ----
  const COOL = [['112', '違和感と自己否定'], ['115', 'プライドを守るためのシャッター'], ['118', '恋愛対象からの強制削除']] as const;
  const coolAt = COOL.map(([id, k]) => kw(id, k, false) - 0.15);
  const coolO = fw(t, S('112') - 0.3, E('120') + 0.3, 0.4) * (1 - 0.92 * dim);
  const thermo = keyv(t, [[0, 1], [S('112'), 0.72], [S('115'), 0.45], [S('118'), 0.22], [kw('119', '冷め', false), 0.06]], 0.8);

  const tA = S('title') - 0.2, tB = E('title') + 0.1;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * bgDim, filter: bgDim > 0.01 ? `blur(${bgDim * 7}px)` : undefined}}>
          <LabBackground t={t + 1800} warm={0.4} />

          {/* ===== o01：ただの社交辞令か、脈ありか（夕方の職場。彼女の上で表と裏がめくれ続ける札） ===== */}
          <Shot t={t} w={[0, E('o01') + 0.35]} enter="fade" exit="whipL" cam={[1.12, 1.0, 0, 0, -10, 10]}>
            {(() => {
              const p = ramp(t, 0.6, 1.3);
              const ang = Math.max(0, t - 1.0) * Math.PI * 1.3, c = Math.cos(ang), front = c >= 0;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Office t={t} dusk={0.7} seed={11} />
                    <Desk x={1420} y={700} w={460} />
                    <Fig t={t} x={600} y={900} s={2.15} color={MAN} ph={0.3} />
                    <Fig t={t} x={1240} y={900} s={2.05} color={WOMAN} female dir={-1} ph={1.4} />
                  </svg>
                  <div style={{position: 'absolute', left: 1240 - 210, top: 170, width: 420, height: 150, opacity: p, transform: `scaleX(${Math.max(0.04, Math.abs(c))}) translateY(${Math.sin(t * 1.6) * 8}px)`}}>
                    <div style={{width: '100%', height: '100%', borderRadius: 22, border: `4px solid ${front ? '#9aa8c6' : HER}`, background: front ? 'rgba(40,48,72,0.9)' : 'rgba(80,30,50,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: `0 0 40px ${front ? '#9aa8c655' : HER + '77'}`, fontFamily: SERIFB, fontSize: 64, color: front ? '#d6deef' : '#ffd6e2', letterSpacing: 6, whiteSpace: 'nowrap'}}>{front ? '社交辞令' : '脈あり'}</div>
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}} opacity={p}>
                    <path d="M1240,330 L1240,380" stroke="#fff" strokeWidth={3} strokeDasharray="6 8" opacity={0.5} />
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== o02：話しかければ楽しく返してくれる。連絡も途切れず続く（職場の給湯室での立ち話 → スマホのやりとりが続く） ===== */}
          <Shot t={t} w={win('o02', 'o02', 0.35, 0.3)} enter="whipL" exit="blur" cam={[1.0, 1.06, 20, -20]}>
            {(() => {
              const talk = P('o02', 0, 0.5), laugh = K('o02', '楽しく', 0.3, 0.5), ph = K('o02', '連絡', 0.6, 0.5);
              const chat: [boolean, string][] = [[false, 'おつかれさまです！'], [true, '会議、長かったね'], [false, 'ほんとに！笑'], [true, '明日もよろしく'], [false, 'はい！また明日'], [true, 'おやすみ']];
              const c0 = kw('o02', '連絡', false) - 0.4;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Office t={t} dusk={0.4} seed={12} />
                    {/* 給湯室のカウンター */}
                    <rect x={120} y={620} width={760} height={30} rx={6} fill="#4a3a2c" />
                    <rect x={140} y={650} width={720} height={240} fill="#221a20" />
                    <Cup18 x={430} y={620} t={t} />
                    <Fig t={t} x={330} y={900} s={2.0} color={MAN} ph={0.2} lean={0.06} />
                    <Fig t={t} x={720} y={900} s={1.92} color={WOMAN} female dir={-1} ph={1.1} lean={-0.12 * laugh * (0.5 + 0.5 * Math.sin(t * 7))} />
                    {laugh > 0 && [0, 1, 2].map((i) => {
                      const q = (t * 0.8 + i / 3) % 1;
                      return <text key={i} x={760 + i * 40} y={460 - q * 120} fontFamily={SERIFB} fontSize={46} fill={HER} opacity={laugh * (1 - q)}>♪</text>;
                    })}
                  </svg>
                  <Say x={420} y={250} p={talk} lines={['今日、寒いですね']} size={38} tail="l" />
                  <Say x={760} y={330} p={laugh} lines={['ほんとですね！']} size={38} tail="r" />
                  <Phone x={1450} y={120} w={440} h={760} o={ph}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: SANS, fontSize: 24, color: C.dim}}>彼女</div>
                    {chat.map(([me, s], i) => {
                      const a = c0 + i * 0.42;
                      const sc = Math.max(0, (t - c0) * 70 - 120);
                      return <Bubble key={i} x={me ? 420 : 20} y={100 + i * 100 - sc} p={ramp(t, a, a + 0.3)} text={s} me={me} size={26} w={400} />;
                    })}
                  </Phone>
                </>
              );
            })()}
          </Shot>

          {/* ===== o03：声をかけるのも、距離を縮めるのも、いつも男から。向こうから誘われたことは一度もない（全部が自分発のトーク履歴・一方通行の矢印） ===== */}
          <Shot t={t} w={win('o03', 'o03', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const ph = P('o03', -0.2, 0.5);
              const log: ([0, string] | [1, string] | [2, string])[] = [[2, '月曜日'], [1, 'おつかれさま！'], [0, 'おつかれさまです〜'], [2, '水曜日'], [1, 'この前の話の続き'], [0, 'あ、はい！'], [2, '金曜日'], [1, '週末なにしてるの？'], [0, '特に予定ないです！']];
              const a0 = S('o03') + 0.2, step = (kw('o03', '向こうから', false) - a0 - 0.3) / log.length;
              const ar = [K('o03', '声をかける', 0.2, 0.5), K('o03', '距離を縮め', 0.2, 0.5), K('o03', 'いつも男', 0.2, 0.5)];
              const none = K('o03', '向こうから', 0.1, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Street t={t} seed={31} />
                    <Fig t={t} x={1180} y={900} s={1.95} color={MAN} ph={0.4} droop={0.6 * none} />
                    <Fig t={t} x={1700} y={900} s={1.85} color={WOMAN} female dir={-1} ph={1.6} />
                    {ar.map((p, i) => (
                      <g key={i} opacity={p}>
                        <line x1={1250} y1={460 + i * 80} x2={1250 + 330 * out3(p)} y2={460 + i * 80} stroke={GOLD18} strokeWidth={8} strokeLinecap="round" />
                        <path d={`M${1250 + 330 * out3(p)},${460 + i * 80} l-26,-16 l0,32 z`} fill={GOLD18} />
                      </g>
                    ))}
                    {/* 向こうからの矢印：点線の空っぽ */}
                    <g opacity={none * (0.6 + 0.4 * Math.sin(t * 5))}>
                      <line x1={1620} y1={720} x2={1280} y2={720} stroke="#9aa3b8" strokeWidth={6} strokeDasharray="14 14" />
                      <path d="M1280,720 l26,-16 l0,32 z" fill="none" stroke="#9aa3b8" strokeWidth={4} />
                    </g>
                  </svg>
                  {['声をかける', '距離を縮める', 'いつも男のあなたから'].map((s, i) => (
                    <div key={i} style={{position: 'absolute', left: 1260, top: 395 + i * 80, opacity: ar[i], fontFamily: SERIFB, fontSize: 30, color: GOLD18, whiteSpace: 'nowrap'}}>{s}</div>
                  ))}
                  <div style={{position: 'absolute', left: 1290, top: 650, opacity: none, fontFamily: SERIFB, fontSize: 28, color: '#c0c6d6', whiteSpace: 'nowrap'}}>向こうから……一度もない</div>
                  <Phone x={520} y={70} w={520} h={880} o={ph}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.dim}}>トーク履歴</div>
                    {log.map(([k, s], i) => {
                      const p = ramp(t, a0 + i * step, a0 + i * step + 0.25);
                      if (k === 2) return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 96 + i * 82, textAlign: 'center', opacity: p, fontFamily: SANS, fontSize: 20, color: C.dim}}>— {s} —</div>;
                      const me = k === 1;
                      return (
                        <React.Fragment key={i}>
                          <Bubble x={me ? 500 : 20} y={90 + i * 82} p={p} text={s} me={me} size={26} w={470} />
                          {me && <div style={{position: 'absolute', left: 14, top: 104 + i * 82, opacity: p * ramp(t, a0 + 1.6, a0 + 2.2), fontFamily: SANS, fontSize: 20, color: '#2a2016', background: GOLD18, borderRadius: 14, padding: '4px 12px', whiteSpace: 'nowrap'}}>あなたから</div>}
                        </React.Fragment>
                      );
                    })}
                  </Phone>
                </>
              );
            })()}
          </Shot>

          {/* ===== o04：ただの社交辞令なのか。それとも、向こうも気になっているのか（夜の自室。「ぜひ！」の返信を前に、2つの読み方の間で揺れる） ===== */}
          <Shot t={t} w={win('o04', 'o04', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.04, 1.0, 0, 0, 0, 10]}>
            {(() => {
              const p = P('o04', -0.1, 0.5), a = K('o04', '社交辞令', 0.3, 0.5), b = K('o04', 'それとも', 0.2, 0.5);
              const sw = Math.sin((t - S('o04')) * 2.6);
              const hl = b > 0 ? sw : -1;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <NightRoom t={t} />
                    <Bust t={t} x={900} y={640} s={1.9} color={mix12(MAN, '#9aa8c6', 0.3)} ph={0.4} bow={0.35} />
                    <rect x={870} y={720} width={60} height={96} rx={10} fill="#bcd6ff" style={{filter: 'drop-shadow(0 0 30px #9fd4ff)'}} />
                    <Front y={820} col="#0a0d1a" />
                    {/* 振り子 */}
                    <g transform={`rotate(${sw * 26 * b},960,120)`} opacity={b}>
                      <line x1={960} y1={120} x2={960} y2={330} stroke={C.gold} strokeWidth={3} />
                      <circle cx={960} cy={340} r={14} fill={GOLD18} style={{filter: `drop-shadow(0 0 12px ${GOLD18})`}} />
                    </g>
                  </svg>
                  <Bubble x={760} y={80} p={p} text="ぜひ！" size={56} w={400} />
                  <Card18 x={520} y={360} o={a} text="ただの社交辞令？" col="#9aa8c6" size={46} dim={b * (hl > 0 ? 1 : 0)} />
                  <Card18 x={1400} y={360} o={b} text="向こうも気になっている？" col={HER} size={46} dim={hl < 0 ? 1 : 0} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o05：もう半年、何も起きていない（めくれ続けるカレンダー。スマホの新着はゼロのまま） ===== */}
          <Shot t={t} w={win('o05', 'o05', 0.3, 0.3)} enter="fade" exit="blur" cam={[1.0, 1.08]}>
            {(() => {
              const p = P('o05', -0.2, 0.4), fl = ramp(t, S('o05'), E('o05') - 0.1) * 6, n = Math.floor(fl), q = fl - n;
              const h = K('o05', '半年', 0.2, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g transform="translate(700,560)" opacity={p}>
                      <rect x={-230} y={-260} width={460} height={480} rx={18} fill="#efe6d6" />
                      <rect x={-230} y={-260} width={460} height={90} rx={18} fill={C.crimson} />
                      {Array.from({length: 5}, (_, r) => Array.from({length: 7}, (_, c) => <rect key={`${r}${c}`} x={-200 + c * 58} y={-140 + r * 64} width={40} height={40} rx={6} fill="#c9bfae" opacity={0.6} />))}
                      {/* めくれていく1枚 */}
                      {n < 6 && (
                        <g transform={`translate(0,-260) scale(1,${Math.cos(q * Math.PI)})`} opacity={1 - q * 0.3}>
                          <rect x={-230} y={0} width={460} height={480} rx={18} fill={q < 0.5 ? '#f6efe2' : '#d8cfbf'} />
                          <rect x={-230} y={0} width={460} height={90} rx={18} fill={C.crimsonHi} opacity={q < 0.5 ? 1 : 0.3} />
                        </g>
                      )}
                      {[-120, 120].map((x) => <rect key={x} x={x - 8} y={-280} width={16} height={46} rx={8} fill="#5a5a6a" />)}
                    </g>
                    <Fig t={t} x={1150} y={900} s={1.8} color={mix12(MAN, '#8a90a2', 0.5)} ph={0.2} droop={0.8} />
                  </svg>
                  <Phone x={1520} y={260} w={330} h={560} o={p}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.dim}}>新着メッセージ</div>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: '#9aa3b8'}}>なし</div>
                  </Phone>
                  <div style={{position: 'absolute', left: 60, top: 420, width: 400, textAlign: 'center', opacity: h, transform: `scale(${0.8 + 0.2 * out3(h)})`, fontFamily: SERIF, fontSize: 110, color: GOLD18, letterSpacing: 16, textShadow: `0 0 30px ${GOLD18}88`}}>半年</div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o06：このまま待っていても、この関係は1ミリも動きません（夜の通り。2人の間の物差しの針が動かない） ===== */}
          <Shot t={t} w={win('o06', 'o06', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const jit = Math.sin(t * 30) * 2;
              return (
                <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                  <Street t={t} seed={61} cold={0.3} />
                  <Fig t={t} x={620} y={900} s={2.1} color={MAN} ph={0.3} />
                  <Fig t={t} x={1300} y={900} s={2.0} color={WOMAN} female dir={-1} ph={1.2} />
                  <Ruler x={720} y={560} w={480} />
                  <path d={`M${730 + jit},540 l-14,-30 l28,0 z`} fill={C.crimsonHi} />
                </svg>
              );
            })()}
          </Shot>

          {/* ===== o07：大人の男がここで足踏みする理由は、たった1つ（同じ場所で足踏みする男・伏せた理由の札） ===== */}
          <Shot t={t} w={win('o07', 'o07', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.06, 20, 0]}>
            {(() => {
              const one0 = subHas('たった1つ', kw('o07', 'たった1つ', false)), p = P('o07', -0.1, 0.5), one = ramp(t, one0 - 0.1, one0 + 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Street t={t} seed={71} />
                    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={720 + (i % 2 ? 16 : -16)} cy={910 + (i % 3) * 3} rx={40 + i * 10} ry={10 + i * 2} fill="none" stroke={GOLD18} strokeWidth={2} opacity={(0.5 - i * 0.08) * p} />)}
                    <Fig t={t} x={720} y={900} s={2.3} color={MAN} walk={1} ph={0.3} />
                  </svg>
                  <Tag x={720} y={120} o={p} text="大人の男" color={C.gold} size={48} w={460} />
                  <div style={{position: 'absolute', left: 1380 - 220, top: 260, width: 440, height: 440, opacity: cl(one * 1.4), transform: `perspective(1400px) rotateY(${(1 - out3(one)) * 70}deg)`,
                    borderRadius: 26, border: `4px solid ${GOLD18}`, background: 'rgba(30,24,16,0.85)', boxShadow: `0 0 50px ${GOLD18}44`, textAlign: 'center'}}>
                    <div style={{fontFamily: SANS, fontSize: 34, color: GOLD18, marginTop: 40, letterSpacing: 8}}>足踏みする理由</div>
                    <div style={{fontFamily: SERIF, fontSize: 200, color: C.ink, lineHeight: 1.2, whiteSpace: 'nowrap'}}>
                      <span style={{color: KEYC18}}>{Math.max(0, Math.round(out3(one)))}</span><span style={{fontSize: 90}}>つ</span>
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o08：どこまでいけば脈ありと確信していいのか、基準が分からない（彼女へ続く道に、目盛りも標識もない） ===== */}
          <Shot t={t} w={win('o08', 'o08', 0.3, 0.3)} enter="fade" exit="whipR" cam={[1.0, 1.1, 0, 0, 0, 20]}>
            {(() => {
              const p = P('o08', -0.1, 0.6), sg = K('o08', '基準', 0.2, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <rect x={-400} y={-300} width={2720} height={1100} fill="#0f1530" />
                    <Glow cx={960} cy={430} rx={700} ry={200} col="#ff8fb1" o={0.18} id="o8hz" />
                    <rect x={-400} y={430} width={2720} height={1000} fill="#0b0e1c" />
                    <path d="M900,430 L1020,430 L1500,1100 L420,1100 Z" fill="#1c2036" />
                    {Array.from({length: 8}, (_, i) => {
                      const k = ((i / 8 + t * 0.06) % 1), y = 440 + k * k * 660, w = 4 + k * 22;
                      return <rect key={i} x={960 - w / 2} y={y} width={w} height={6 + k * 30} fill="#e8d9b0" opacity={0.35 * p} />;
                    })}
                    <Fig t={t} x={960} y={436} s={0.42} color={WOMAN} female dir={-1} ph={1} />
                    {/* 標識（何も書いていない） */}
                    {[[1120, 560, 0.6], [1330, 720, 0.85], [840, 530, 0.55]].map(([x, y, s], i) => (
                      <g key={i} transform={`translate(${x},${y}) scale(${s})`} opacity={p}>
                        <rect x={-5} y={-10} width={10} height={170} fill="#5a5a6a" />
                        <rect x={-110} y={-110} width={220} height={100} rx={10} fill="#2a3048" stroke="#9aa3b8" strokeWidth={4} />
                        <text y={-38} textAnchor="middle" fontFamily={SERIFB} fontSize={64} fill="#9aa3b8">？</text>
                      </g>
                    ))}
                    <Fig t={t} x={560} y={960} s={2.3} color={MAN} ph={0.3} lean={0.05} />
                  </svg>
                  <Card18 x={1450} y={300} o={sg} text="基準？" col={GOLD18} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o09：社交辞令なのか、気になっている・好きなのかを見極め、関係を壊さずに踏み切る判断基準を解き明かす（揺れ続ける天秤・鍵のかかった箱） ===== */}
          <Shot t={t} w={win('o09', 'o09', 0.3, 0.3)} enter="whipR" exit="fade" cam={[1.04, 1.0]}>
            {(() => {
              const p = P('o09', -0.1, 0.5), b = K('o09', 'あなたを気になって', 0.3, 0.5), lens = K('o09', '見極め', 0.3, 0.5);
              const tilt = Math.sin(t * 1.7) * 12 * p;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g opacity={p}>
                      <rect x={952} y={540} width={16} height={330} fill={C.gold} />
                      <path d="M900,880 L1020,880 L990,860 L930,860 Z" fill={C.gold} />
                      <g transform={`rotate(${tilt},960,560)`}>
                        <rect x={560} y={552} width={800} height={12} rx={6} fill={GOLD18} />
                        {[600, 1320].map((x, i) => (
                          <g key={i} transform={`rotate(${-tilt},${x},560)`}>
                            <line x1={x} y1={560} x2={x - 110} y2={720} stroke={C.gold} strokeWidth={3} />
                            <line x1={x} y1={560} x2={x + 110} y2={720} stroke={C.gold} strokeWidth={3} />
                            <path d={`M${x - 130},720 Q${x},790 ${x + 130},720 Z`} fill={i ? HER : '#9aa8c6'} opacity={0.8} />
                          </g>
                        ))}
                      </g>
                    </g>
                    <g transform={`translate(1540,${300 + Math.sin(t * 2) * 10})`} opacity={lens}>
                      <circle r={70} fill="rgba(160,200,255,0.12)" stroke="#cfe2ff" strokeWidth={10} />
                      <line x1={50} y1={50} x2={110} y2={110} stroke="#cfe2ff" strokeWidth={16} strokeLinecap="round" />
                    </g>
                  </svg>
                  <Tag x={960} y={220} o={p} text="彼女の本心" color={GOLD18} size={50} w={340} fg={GOLD18} />
                  <Tag x={600} y={820} o={p} text="社交辞令" color="#9aa8c6" size={40} w={260} />
                  <Tag x={1320} y={820} o={b} text="気になっている・好き" color={HER} size={40} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o10：答えは、リスクのないたった1回のテストで出せます（1枚のカードを差し出す→裏返ると答え） ===== */}
          <Shot t={t} w={win('o10', 'o10', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -8]}>
            {(() => {
              const p = P('o10', -0.1, 0.5), fl = K('o10', 'テスト', 0.2, 0.6), ang = 180 * (1 - fl);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g opacity={p}>
                      <Fig t={t} x={430} y={930} s={1.9} color={MAN} ph={0.2} lean={0.04} />
                      <Fig t={t} x={1500} y={930} s={1.85} color={WOMAN} female dir={-1} ph={1.1} />
                      <ChestGlow x={430} y={930 - 215} t={t} col={HIM} o={0.7 * p} id="o10H" />
                      <ChestGlow x={1500} y={930 - 205} t={t} col={HER} o={0.7 * p} off={0.37} id="o10W" />
                    </g>
                  </svg>
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{width: 360, height: 480, marginTop: 40, opacity: p, transform: `translateY(${(1 - p) * 60}px) perspective(900px) rotateY(${ang}deg)`, transformStyle: 'preserve-3d', position: 'relative'}}>
                      <div style={{position: 'absolute', inset: 0, borderRadius: 26, border: `4px solid ${GOLD18}`, background: 'linear-gradient(160deg,#2b2433,#16121d)', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 150, color: GOLD18}}>?</div>
                      <div style={{position: 'absolute', inset: 0, borderRadius: 26, border: `4px solid ${GOLD18}`, background: 'linear-gradient(160deg,#3a2a35,#1d1520)', backfaceVisibility: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, boxShadow: `0 0 ${60 * fl}px rgba(255,210,122,0.5)`}}>
                        <div style={{fontFamily: SANS, fontSize: 40, letterSpacing: 8, color: C.ink}}>答え合わせ</div>
                        <div style={{display: 'flex', gap: 22}}>
                          <div style={{fontFamily: SANS, fontSize: 46, padding: '10px 22px', borderRadius: 14, background: HER, color: '#1a1018'}}>脈あり</div>
                          <div style={{fontFamily: SANS, fontSize: 46, padding: '10px 22px', borderRadius: 14, border: '3px solid #9aa8c6', color: '#9aa8c6'}}>社交辞令</div>
                        </div>
                        <div style={{fontFamily: SANS, fontSize: 34, color: GOLD18}}>1回で分かる</div>
                      </div>
                    </div>
                  </AbsoluteFill>
                </>
              );
            })()}
          </Shot>

          {/* ===== o11：確信は頭の中で悩んでも手に入らない。相手の反応で確かめる（男の頭上で渦巻く「?」→彼女から返ってくる光の波） ===== */}
          <Shot t={t} w={win('o11', 'o11', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.02, 1.08, 10, 0]}>
            {(() => {
              const p = P('o11', -0.1, 0.5), rv = K('o11', '相手の反応', 0.3, 0.6), swirl = 1 - rv;
              const qs = Array.from({length: 7}, (_, i) => i);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g opacity={p}>
                      <Fig t={t} x={520} y={940} s={1.95} color={MAN} ph={0.4} lean={-0.05} />
                      <Fig t={t} x={1420} y={940} s={1.9} color={WOMAN} female dir={-1} ph={1.3} />
                      {qs.map((i) => {
                        const a = t * 1.6 + (i * Math.PI * 2) / 7, r = 120 + 18 * Math.sin(t * 2 + i);
                        return <text key={i} x={520 + Math.cos(a) * r} y={330 + Math.sin(a) * r * 0.45} fontFamily={SERIF} fontSize={54} fill="#9aa8c6" opacity={0.75 * swirl} textAnchor="middle">?</text>;
                      })}
                      {[0, 1, 2].map((k) => {
                        const ph = ((t * 0.9 + k / 3) % 1);
                        return <path key={k} d={`M${1360 - ph * 760},${600 - 60 * Math.sin(ph * Math.PI)} q 30,-40 0,-80`} fill="none" stroke={HER} strokeWidth={8} strokeLinecap="round" opacity={rv * (1 - ph) * 0.9} />;
                      })}
                      <circle cx={520} cy={700} r={30 + 26 * rv} fill={HER} opacity={0.35 * rv} />
                    </g>
                  </svg>
                  <Tag x={520} y={160} o={p * (0.4 + 0.6 * swirl)} text="頭の中で悩む" color="#9aa8c6" size={42} w={340} />
                  <Tag x={1420} y={300} o={rv} text="相手の反応で確かめる" color={HER} size={42} w={460} fg={HER} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o12：告白して玉砕するのとは違い、今の関係を保ったまま本心だけを安全に確かめる（崖へ続く道に×／2人をつなぐ橋は残る） ===== */}
          <Shot t={t} w={[S('o12') - 0.3, tA + 0.3]} enter="fade" exit="fade" cam={[1.05, 1.0]}>
            {(() => {
              const p = P('o12', -0.1, 0.5), x = K('o12', '玉砕', 0.1, 0.4), safe = K('o12', '今の関係を保ったまま', 0.3, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g opacity={p * (1 - 0.55 * safe)}>
                      <path d="M120,820 L640,820 L700,1080 L120,1080 Z" fill="#1d1a24" />
                      <path d="M120,820 L640,820" stroke="#5a566a" strokeWidth={6} />
                      <text x={380} y={760} fontFamily={SANS} fontSize={46} fill="#9aa8c6" textAnchor="middle">いきなり告白</text>
                      <g opacity={x} transform="translate(560,660)">
                        <line x1={-70} y1={-70} x2={70} y2={70} stroke={C.crimsonHi} strokeWidth={18} strokeLinecap="round" />
                        <line x1={70} y1={-70} x2={-70} y2={70} stroke={C.crimsonHi} strokeWidth={18} strokeLinecap="round" />
                      </g>
                    </g>
                    <g opacity={safe}>
                      <Fig t={t} x={1000} y={900} s={1.7} color={MAN} ph={0.3} />
                      <Fig t={t} x={1700} y={900} s={1.65} color={WOMAN} female dir={-1} ph={1.0} />
                      <path d="M1060,760 Q1350,700 1640,760" fill="none" stroke={GOLD18} strokeWidth={10} strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - safe)} />
                      <ChestGlow x={1700} y={900 - 190} t={t} col={HER} o={0.9 * safe} off={0.37} id="o12W" />
                      <ChestGlow x={1000} y={900 - 195} t={t} col={HIM} o={0.9 * safe} id="o12H" />
                    </g>
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== タイトル：両想いなのに／始まらない大人の男女（向かい合う2人の間に、灯らない電球の列） ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.05, 1.0]}>
            {(() => {
              const p1 = ramp(t, tA + 0.2, tA + 0.9), p2 = ramp(t, tA + 0.7, tA + 1.6), p3 = ramp(t, tA + 1.5, tA + 2.4), p4 = ramp(t, tA + 2.0, tA + 3.0);
              return (
                <AbsoluteFill>
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse 45% 50% at 50% 46%, rgba(255,143,177,0.14) 0%, transparent 70%)'}} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.4 + b.ph) * 14} cy={b.y} r={b.s} fill={i % 3 ? HER : GOLD18} opacity={(0.05 + 0.04 * Math.sin(t * 1.1 + b.ph)) * p1} />)}
                    <g opacity={p4}>
                      <Fig t={t} x={170} y={940} s={2.1} color={MAN} ph={0.3} lean={-0.06} />
                      <Fig t={t} x={1750} y={940} s={2.0} color={WOMAN} female dir={-1} ph={1.2} lean={-0.06} />
                      <ChestGlow x={170} y={940 - 230} t={t} col={HIM} o={0.8} id="tgH" />
                      <ChestGlow x={1750} y={940 - 220} t={t} col={HER} o={0.8} off={0.37} id="tgW" />
                      {/* 2人の間の電球の列（灯らない） */}
                      <path d="M250,700 Q960,830 1670,700" fill="none" stroke="#3a3648" strokeWidth={3} />
                      {Array.from({length: 11}, (_, i) => {
                        const k = (i + 1) / 12, x = 250 + 1420 * k, y = 700 + 4 * 130 * k * (1 - k);
                        return <circle key={i} cx={x} cy={y + 14} r={10} fill="#2a2834" stroke="#5a566a" strokeWidth={2} />;
                      })}
                    </g>
                  </svg>
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{textAlign: 'center', marginTop: -150}}>
                      <div style={{fontFamily: SANS, fontSize: 32, letterSpacing: 16, color: C.gold, marginBottom: 30, opacity: p1}}>恋と欲の化学</div>
                      <div style={{fontFamily: SERIF, fontSize: 116, color: C.ink, letterSpacing: 10, opacity: p2, transform: `translateY(${(1 - p2) * 30}px)`, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,143,177,0.45)'}}>
                        <span style={{color: HER}}>両想い</span>なのに
                      </div>
                      <div style={{fontFamily: SERIF, fontSize: 110, letterSpacing: 10, marginTop: 14, opacity: p3, whiteSpace: 'nowrap', clipPath: `inset(-20% ${100 - out3(p3) * 100}% -20% 0)`,
                        background: `linear-gradient(100deg, ${GOLD18} 0%, ${C.key} 60%, ${C.crimsonHi} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,120,50,0.5))'}}>始まらない大人の男女</div>
                    </div>
                  </AbsoluteFill>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c0')} b={E('c0') + 0.2} no="脈ありサイン" num="00" title={['笑顔も目線も、', '実験では当てにならなかった']} size={76} color={HER} />

          {/* ===== 001：脈ありサインについて調べると、どこも同じことが書いてある（検索結果の記事が全部同じ形） ===== */}
          <Shot t={t} w={win('001', '001', 0.3, 0.3)} enter="zoom" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const p = P('001', 0, 0.5), q = 'ありサイン', typed = Math.floor(ramp(t, S('001') + 0.2, S('001') + 1.2) * 6), same = K('001', '同じ', 0.4, 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: 360, top: 110, width: 1200, height: 90, borderRadius: 45, background: 'rgba(240,236,228,0.95)', opacity: p, display: 'flex', alignItems: 'center', paddingLeft: 40, boxSizing: 'border-box',
                    fontFamily: SANS, fontSize: 42, color: '#1a1426', boxShadow: '0 10px 40px rgba(0,0,0,0.4)'}}>
                    <svg width={44} height={44} viewBox="-22 -22 44 44" style={{marginRight: 20}}><circle cx={-4} cy={-4} r={12} fill="none" stroke="#4a4a5a" strokeWidth={4} /><line x1={5} y1={5} x2={16} y2={16} stroke="#4a4a5a" strokeWidth={5} /></svg>
                    {('脈' + q).slice(0, typed)}<span style={{opacity: Math.sin(t * 8) > 0 ? 1 : 0}}>｜</span>
                  </div>
                  {[0, 1, 2, 3].map((i) => {
                    const a = ramp(t, S('001') + 1.0 + i * 0.25, S('001') + 1.4 + i * 0.25);
                    return (
                      <div key={i} style={{position: 'absolute', left: 230 + i * 375, top: 270, width: 340, height: 520, borderRadius: 18, background: 'rgba(26,32,58,0.92)', border: `2px solid ${same > 0 ? mix12('#5a6078', GOLD18, same) : '#5a6078'}`, opacity: a,
                        transform: `translateY(${(1 - a) * 30 + Math.sin(t * 1.3 + i) * 5}px)`, padding: 26, boxSizing: 'border-box'}}>
                        <div style={{height: 150, borderRadius: 10, background: 'linear-gradient(135deg,#3a3048,#5a3a52)'}} />
                        <div style={{fontFamily: SERIFB, fontSize: 30, color: C.ink, marginTop: 18, whiteSpace: 'nowrap'}}>脈ありサイン</div>
                        {[0, 1, 2].map((k) => (
                          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20}}>
                            <div style={{width: 18, height: 18, borderRadius: 9, background: HER}} />
                            <div style={{height: 16, width: 200 - k * 30, borderRadius: 8, background: 'rgba(243,236,224,0.35)'}} />
                          </div>
                        ))}
                      </div>
                    );
                  })}
                  <Tag x={960} y={840} o={same} text="どこも同じ" color={GOLD18} size={46} w={320} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 002〜003：よく目が合う・よく笑ってくれる・しぐさをまねしてくる → まったく当てにならない（3枚の札が割れて落ちる） ===== */}
          <Shot t={t} w={[S('002') - 0.3, E('003') + 0.3]} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const at = [kw('002', 'よく目が合う', false), kw('002', 'よく笑って', false), kw('002', 'しぐさ', false)];
              const brk = ramp(t, S('003') - 0.2, S('003') + 0.6);
              const items: [string, (o: number) => React.ReactNode][] = [
                ['よく目が合う', (o) => (
                  <g opacity={o}><path d="M-80,0 Q0,-60 80,0 Q0,60 -80,0 Z" fill="none" stroke={C.ink} strokeWidth={7} /><circle r={24} fill={C.ink} /><circle r={9} cx={6} cy={-6} fill="#1a1426" /></g>
                )],
                ['よく笑ってくれる', (o) => (
                  <g opacity={o}><circle r={70} fill="none" stroke={C.ink} strokeWidth={6} strokeDasharray="8 10" /><path d="M-40,0 Q0,46 40,0" fill="none" stroke={HER} strokeWidth={10} strokeLinecap="round" /></g>
                )],
                ['しぐさをまねしてくる', (o) => (
                  <g opacity={o} transform="scale(0.85) translate(0,95)">
                    <Fig t={t} x={-70} y={0} s={1} color={MAN} ph={0.2} reach={0.6 + 0.3 * Math.sin(t * 2)} />
                    <Fig t={t} x={70} y={0} s={1} color={WOMAN} female dir={-1} ph={0.2} reach={0.6 + 0.3 * Math.sin(t * 2)} />
                  </g>
                )],
              ];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {items.map(([s, ic], i) => {
                      const o = ramp(t, at[i] - 0.25, at[i] + 0.2);
                      const cx = 420 + i * 540, fall = brk * brk * (260 + i * 60), rot = brk * (i - 1) * 18;
                      return (
                        <g key={i} transform={`translate(${cx},${470 + fall}) rotate(${rot})`} opacity={o * (1 - 0.7 * brk)}>
                          <rect x={-220} y={-260} width={440} height={520} rx={26} fill="rgba(26,32,58,0.92)" stroke={mix12(HER, '#6a7082', brk)} strokeWidth={4} />
                          <g transform="translate(0,-60)">{ic(1)}</g>
                          <text y={170} textAnchor="middle" fontFamily={SERIFB} fontSize={i === 2 ? 40 : 46} fill={C.ink}>{s}</text>
                          {brk > 0 && <path d="M-40,-260 L10,-120 L-30,-20 L30,90 L-10,260" fill="none" stroke="#0a0c16" strokeWidth={8 * brk} />}
                        </g>
                      );
                    })}
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 004：ライデン大学。初対面の男女に、目線を追う眼鏡と心拍・手の汗を測る装置を着けてデート（概念図） ===== */}
          <Shot t={t} w={win('004', '004', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.04, 0, 10]}>
            {(() => {
              const h = P('004', 0, 0.5), two = K('004', '初対面', 0.3, 0.5), gl = K('004', '眼鏡', 0.6, 0.5), dv = K('004', '装置', 0.8, 0.5), dt = K('004', 'デート', 0.4, 0.5);
              const mx = 700, wx = 1220, fy = 900, s = 2.0;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g opacity={two}>
                      <Fig t={t} x={mx} y={fy} s={s} color={MAN} ph={0.3} />
                      <Fig t={t} x={wx} y={fy} s={s * 0.96} color={WOMAN} female dir={-1} ph={1.3} />
                      <Table18 x={960} y={700} w={420} />
                      <Cup18 x={880} y={700} t={t} steam={dt} />
                      <Cup18 x={1040} y={700} t={t} steam={dt} />
                    </g>
                    {/* 眼鏡 */}
                    <g opacity={gl}>
                      <rect x={mx + 4 * s} y={fy - 178 * s} width={34 * s} height={12 * s} rx={5} fill="none" stroke={ICE} strokeWidth={5} />
                      <rect x={wx - 38 * s} y={fy * 1 - 178 * s * 0.96} width={34 * s} height={12 * s} rx={5} fill="none" stroke={ICE} strokeWidth={5} />
                      <path d={`M${mx + 40 * s},${fy - 172 * s} L${(mx + wx) / 2},${fy - 172 * s}`} stroke={ICE} strokeWidth={3} strokeDasharray="10 10" />
                      <path d={`M${wx - 40 * s},${fy - 166 * s} L${(mx + wx) / 2},${fy - 166 * s}`} stroke={ICE} strokeWidth={3} strokeDasharray="10 10" />
                    </g>
                    {/* 装置（手首と胸） */}
                    <g opacity={dv}>
                      {[[mx, 1], [wx, -1]].map(([x, d], i) => (
                        <g key={i}>
                          <rect x={x + d * 10 - 14} y={fy - 80 * s} width={28} height={20} rx={5} fill={HER} />
                          <circle cx={x} cy={fy - 120 * s} r={9} fill={HER} />
                          <path d={`M${x},${fy - 120 * s} Q${x + d * 80},${fy - 60 * s} ${x + d * 10},${fy - 70 * s}`} fill="none" stroke={HER} strokeWidth={3} />
                        </g>
                      ))}
                    </g>
                  </svg>
                  <FactLabel o={h} text="オランダ・ライデン大学" y={30} />
                  <Tag x={300} y={420} o={gl} text="目線を追う眼鏡" color={ICE} size={36} w={330} fg={ICE} />
                  <Tag x={1660} y={560} o={dv} text="心拍・手の汗を測る装置" color={HER} size={36} w={430} fg={HER} />
                  <Tag x={960} y={870} o={two} text="初対面の男女" color={C.gold} size={38} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 005：笑顔の回数も、笑い声も、目が合う回数も、しぐさのまねも、惹かれたかどうかとは一切結びつかなかった（4本の線が切れる） ===== */}
          <Shot t={t} w={win('005', '005', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const keys = ['笑顔の回数', '笑い声', '目が合う回数', 'しぐさのまね'];
              const at = keys.map((k) => kw('005', k, false));
              const cut = K('005', '一切', 0.2, 0.5), hv = P('005', 0, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {keys.map((_, i) => {
                      const o = ramp(t, at[i] - 0.3, at[i] + 0.1), y = 330 + i * 140;
                      const gap = cut * 70;
                      return (
                        <g key={i} opacity={o}>
                          <path d={`M720,${y} C980,${y} 1060,560 ${1290 - 0 * gap},560`} fill="none" stroke={mix12(GOLD18, '#5a6078', cut)} strokeWidth={5} strokeDasharray={cut > 0 ? `${280 - 0}, ${gap * 2}, 999` : undefined} />
                          {cut > 0 && <text x={990} y={y + (560 - y) * 0.5 + 14} textAnchor="middle" fontFamily={SANS} fontSize={44} fill={C.crimsonHi} opacity={cut}>×</text>}
                        </g>
                      );
                    })}
                    <g transform="translate(1440,560)" opacity={hv}>
                      <circle r={130} fill="rgba(255,143,177,0.12)" stroke={HER} strokeWidth={4} />
                      <Heart x={0} y={-30} s={2.2} color={HER} />
                    </g>
                    <text x={1440} y={760} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={HER} opacity={hv}>惹かれたかどうか</text>
                  </svg>
                  {keys.map((s, i) => (
                    <div key={i} style={{position: 'absolute', left: 300, top: 330 + i * 140 - 40, width: 420, textAlign: 'right', opacity: ramp(t, at[i] - 0.3, at[i] + 0.1) * (1 - 0.5 * cut), fontFamily: SERIFB, fontSize: 48, color: C.ink, whiteSpace: 'nowrap'}}>{s}</div>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 006：惹かれ合った2人に揃っていたのは、まったく別のもの（向かい合う2人の間に伏せた箱） ===== */}
          <Shot t={t} w={win('006', '006', 0.3, 0.2)} enter="fade" exit="fade" cam={[1.0, 1.08, 0, 30]}>
            {(() => {
              const p = P('006', 0, 0.5), box = K('006', 'まったく別', 0.2, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Glow cx={960} cy={640} rx={520} ry={260} col={GOLD18} o={0.2 * p} id="g006" />
                    <Fig t={t} x={620} y={920} s={2.2} color={MAN} ph={0.3} o={p} />
                    <Fig t={t} x={1300} y={920} s={2.1} color={WOMAN} female dir={-1} ph={1.2} o={p} />
                    <g transform={`translate(960,${700 - 20 * out3(box)})`} opacity={box}>
                      <rect x={-130} y={-110} width={260} height={220} rx={18} fill="#2a2234" stroke={GOLD18} strokeWidth={4} style={{filter: `drop-shadow(0 0 24px ${GOLD18})`}} />
                      <text y={40} textAnchor="middle" fontFamily={SERIF} fontSize={130} fill={GOLD18}>？</text>
                    </g>
                  </svg>
                  <Tag x={960} y={430} o={box} text="まったく別のもの" color={GOLD18} size={46} w={420} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 007：心拍と、手の汗のリズムでした（心拍ラインが真ん中に大きく。2人の胸の光が線と同じリズムで打つ） ===== */}
          <Shot t={t} w={[S('007') - 0.35, LOCK + 1.2]} enter="fade" exit="fade" cam={[1.0, 1.03]}>
            {(() => {
              const p = P('007', -0.3, 0.5), hb = K('007', '心拍', 0.1, 0.4), sw = K('007', '手の汗', 0.1, 0.4);
              const lk = ramp(t, LOCK - 0.2, LOCK + 0.3);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 50% 40% at 50% 46%, rgba(255,210,122,${0.04 + 0.16 * lk}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Fig t={t} x={150} y={980} s={1.7} color={MAN} ph={0.3} o={p * 0.9} />
                    <Fig t={t} x={1770} y={980} s={1.65} color={WOMAN} female dir={-1} ph={1.2} o={p * 0.9} />
                    <ChestGlow x={150} y={980 - 190} t={t - (LOCK - 0.15)} col={lk > 0.5 ? GOLD18 : HIM} o={p} id="c7a" />
                    <ChestGlow x={1770} y={980 - 185} t={t - (LOCK - 0.15)} col={lk > 0.5 ? GOLD18 : HER} o={p} off={0.3 * (1 - lk)} id="c7b" />
                  </svg>
                  <Tag x={760} y={200} o={hb} text="心拍" color={lk > 0.5 ? GOLD18 : HER} size={56} w={220} fg={lk > 0.5 ? GOLD18 : C.ink} />
                  <Tag x={1180} y={200} o={sw} text="手の汗のリズム" color={lk > 0.5 ? GOLD18 : ICE} size={56} w={460} fg={lk > 0.5 ? GOLD18 : C.ink} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 008：惹かれ合う2人ほど、心臓のリズムと手の汗の出方が、本人たちも気づかないうちに揃っていた（喫茶店で話す2人。胸の光が同じリズム） ===== */}
          <Shot t={t} w={[LOCK + 0.7, E('008') + 0.3]} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, 10]}>
            {(() => {
              const p = ramp(t, LOCK + 0.7, LOCK + 1.2), un = K('008', '本人たちも', 0.3, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Kissa t={t} />
                    <Bust t={t} x={640} y={640} s={1.75} color={MAN} ph={0.4} bow={-0.1 * Math.sin(t * 1.3)} />
                    <Bust t={t} x={1280} y={644} s={1.7} color={WOMAN} female ph={1.6} bow={-0.1} />
                    <ChestGlow x={640} y={720} t={t - (LOCK - 0.15)} col={GOLD18} o={p} id="c8a" />
                    <ChestGlow x={1280} y={722} t={t - (LOCK - 0.15)} col={GOLD18} o={p} id="c8b" />
                    <Front y={820} col="#1a100e" />
                    <Table18 x={960} y={800} w={820} />
                    <Cup18 x={820} y={800} t={t} />
                    <Cup18 x={1100} y={800} t={t} />
                    {[0, 1].map((i) => <Sweat key={i} x={i ? 1150 : 770} y={830} t={t * 1.1} o={p * 0.8} ph={0} />)}
                  </svg>
                  <Say x={640} y={340} p={p} lines={['それでね…']} size={40} tail="b" />
                  <Say x={1280} y={340} p={ramp(t, LOCK + 1.2, LOCK + 1.6)} lines={['えー、ほんとに？']} size={40} tail="b" />
                  <Tag x={960} y={480} o={un} text="本人たちも気づかないうちに" color={GOLD18} size={42} w={600} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 009：どちらも、自分では意識も操作もできない反応（鍵のかかった2つのダイヤルに手が届かない） ===== */}
          <Shot t={t} w={win('009', '009', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('009', 0, 0.5), tr = K('009', '操作', 0.6, 0.6);
              const shake = Math.sin(t * 40) * 6 * tr * (1 - ramp(t, kw('009', '操作') + 0.3, kw('009', '操作') + 0.8));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {[[700, '心拍'], [1220, '手の汗']].map(([x, s], i) => (
                      <g key={i} opacity={p} transform={`translate(${x},480)`}>
                        <circle r={180} fill="#1a2036" stroke={GOLD18} strokeWidth={6} />
                        {Array.from({length: 12}, (_, k) => {
                          const a = (k / 12) * Math.PI * 2;
                          return <line key={k} x1={Math.cos(a) * 150} y1={Math.sin(a) * 150} x2={Math.cos(a) * 168} y2={Math.sin(a) * 168} stroke={C.gold} strokeWidth={4} />;
                        })}
                        <g transform={`rotate(${shake * 0.6 + Math.sin(t * 2 + i) * 2})`}>
                          <circle r={110} fill="#2a3048" />
                          <rect x={-8} y={-108} width={16} height={60} rx={6} fill={i ? ICE : HER} />
                        </g>
                        <text y={250} textAnchor="middle" fontFamily={SERIFB} fontSize={52} fill={C.ink}>{s}</text>
                        <Padlock x={0} y={20} s={1.2} shake={shake} />
                      </g>
                    ))}
                    {/* 伸びる手 */}
                    <g opacity={tr}>
                      <line x1={2150} y1={760} x2={1460 - 40 * out3(tr) + shake} y2={600} stroke={MAN} strokeWidth={46} strokeLinecap="round" />
                      <circle cx={1460 - 40 * out3(tr) + shake} cy={600} r={38} fill={MAN} />
                    </g>
                  </svg>
                  <Tag x={960} y={120} o={K('009', '意識', 0.3, 0.5)} text="意識も操作もできない" color={GOLD18} size={46} w={520} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 010：両想いのサインは、笑顔のように作れるところではなく、隠そうとしても隠せないところに出る（仮面と胸の光） ===== */}
          <Shot t={t} w={win('010', '010', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const m = K('010', '笑顔', 0.3, 0.5), h = K('010', 'ではなく', 0.1, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g transform="translate(600,480)" opacity={m}>
                      <path d="M-130,-150 Q0,-200 130,-150 Q160,40 0,170 Q-160,40 -130,-150 Z" fill="#e8dcc8" stroke={C.gold} strokeWidth={4} />
                      <path d="M-80,-40 Q-50,-64 -20,-40" fill="none" stroke="#3a2a20" strokeWidth={8} strokeLinecap="round" />
                      <path d="M20,-40 Q50,-64 80,-40" fill="none" stroke="#3a2a20" strokeWidth={8} strokeLinecap="round" />
                      <path d="M-60,50 Q0,110 60,50" fill="none" stroke={C.crimson} strokeWidth={10} strokeLinecap="round" />
                      <rect x={150} y={-20} width={140} height={14} rx={7} fill="#c8a868" transform="rotate(20)" />
                    </g>
                    <g opacity={h}>
                      <Bust t={t} x={1320} y={470} s={2.0} color={WOMAN} female ph={1} />
                      <ChestGlow x={1320} y={560} t={t} col={HER} o={1} id="c10" />
                    </g>
                  </svg>
                  <Tag x={600} y={800} o={m} text="作れる" color="#c8b89a" size={46} w={220} />
                  <Tag x={1320} y={800} o={h} text="隠せない" color={HER} size={46} w={260} fg={HER} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 011：愛想のいい女性は、誰にでも笑う（受付カウンター。来る人みんなに同じ笑顔の光） ===== */}
          <Shot t={t} w={win('011', '011', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05, -20, 0]}>
            {(() => {
              const p = P('011', -0.1, 0.5);
              const cyc = (t - S('011')) / 0.7;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Office t={t} dusk={0.1} seed={14} />
                    <Fig t={t} x={560} y={860} s={2.0} color={WOMAN} female ph={1.1} lean={-0.08 * Math.max(0, Math.sin(t * 4.5))} />
                    <rect x={300} y={660} width={520} height={240} rx={10} fill="#3a2e28" stroke={C.gold} strokeWidth={2} />
                    {[0, 1, 2].map((i) => {
                      const k = cl(cyc - i * 0.9);
                      return <Fig key={i} t={t} x={1700 - k * 600 + i * 210} y={900} s={1.9} color={[MAN, '#b8c4dc', '#a9b8d6'][i]} dir={-1} walk={k > 0 && k < 1 ? 1 : 0} ph={i} o={p} />;
                    })}
                    {[0, 1, 2].map((i) => {
                      const k = cl(cyc - i * 0.9 - 0.6);
                      return k > 0 && k < 1 ? [0, 1, 2].map((j) => <path key={`${i}${j}`} transform={`translate(${700 + j * 60 + k * 200},${420 - k * 80 - j * 30}) scale(${1 - k * 0.3})`} d="M0,-18 Q2,-2 18,0 Q2,2 0,18 Q-2,2 -18,0 Q-2,-2 0,-18 Z" fill={HER} opacity={1 - k} />) : null;
                    })}
                  </svg>
                  <Tag x={1350} y={300} o={K('011', '誰にでも', 0.3, 0.5)} text="誰にでも" color={HER} size={52} w={280} fg={HER} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 012：目が合うのは、あなたが見ているから（男の視線の線は出しっぱなし。彼女が振り向いた瞬間にだけ重なる） ===== */}
          <Shot t={t} w={win('012', '012', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('012', -0.1, 0.5);
              const look = cl(Math.sin((t - S('012')) * 3.2 - 1.2) * 3 - 1.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Office t={t} dusk={0.3} seed={15} />
                    <Desk x={1400} y={700} w={420} flip />
                    <Fig t={t} x={520} y={900} s={2.1} color={MAN} ph={0.3} />
                    <Fig t={t} x={1260} y={900} s={2.0} color={WOMAN} female dir={look > 0.5 ? -1 : 1} ph={1.2} />
                    <line x1={560} y1={900 - 170 * 2.1} x2={1240} y2={900 - 168 * 2.0} stroke={GOLD18} strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={-t * 60} opacity={p} />
                    {look > 0 && (
                      <g opacity={look}>
                        <line x1={1240} y1={900 - 168 * 2.0 + 10} x2={560} y2={900 - 170 * 2.1 + 10} stroke={HER} strokeWidth={4} />
                        <Glow cx={900} cy={555} rx={80} ry={50} col={HER} o={0.8} id="g012" />
                      </g>
                    )}
                  </svg>
                  <Tag x={520} y={250} o={p} text="あなたが見ている" color={GOLD18} size={44} w={420} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 013：心拍は測れません。だから作れる「愛想」を数えるのをやめて、隠せない「相手の行動」だけで判定（計測器は「？」・愛想の数取り器を捨てる） ===== */}
          <Shot t={t} w={win('013', '013', 0.3, 0.6)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const m = P('013', -0.1, 0.4), cnt = ramp(t, subHas('だから作れる', S('013') + 0.5) - 0.1, subHas('だから作れる', S('013') + 0.5) + 0.3), stop = K('013', 'やめて', 0.3, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g transform="translate(640,480) scale(1.3)" opacity={m}>
                      <rect x={-260} y={-180} width={520} height={360} rx={24} fill="#141a2a" stroke="#5a6078" strokeWidth={5} />
                      <rect x={-230} y={-150} width={460} height={250} rx={10} fill="#0a1020" />
                      <path d="M-220,-20 L220,-20" stroke="#3a4a5a" strokeWidth={3} />
                      <text y={60} textAnchor="middle" fontFamily={SERIF} fontSize={170} fill="#5a6a8a">？</text>
                      <line x1={-200} y1={-130} x2={200} y2={80} stroke={C.crimsonHi} strokeWidth={10} strokeLinecap="round" opacity={ramp(t, S('013') + 0.3, S('013') + 0.6)} />
                    </g>
                    <g transform={`translate(1340,${480 + stop * stop * 300}) rotate(${stop * 30})`} opacity={cnt * (1 - stop * 0.8)}>
                      <rect x={-130} y={-100} width={260} height={200} rx={40} fill="#c0c6d6" />
                      <rect x={-90} y={-60} width={180} height={70} rx={8} fill="#1a1426" />
                      <text y={-8} textAnchor="middle" fontFamily={SANS} fontSize={48} fill={GREENISH}>{String(Math.floor((t - S('013')) * 6) % 100).padStart(3, '0')}</text>
                      <circle cx={0} cy={-130} r={30} fill="#c0c6d6" />
                    </g>
                  </svg>
                  <Tag x={640} y={800} o={m} text="測れない" color="#9aa3b8" size={42} w={260} />
                  <Tag x={1340} y={260} o={cnt} text="「愛想」" color="#c0c6d6" size={46} w={240} strike={stop} />
                </>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" num="01" title={['なぜ向こうから誘わないのか', 'そして「放置」すると女性はどうなるのか']} size={64} color={GOLD18} />

          {/* ===== 101：ここで、一番引っかかる疑問に入ります（釣り針に引っかかった大きな「？」が揺れる） ===== */}
          <Shot t={t} w={win('101', '101', 0.3, 0.3)} enter="zoom" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const p = P('101', 0, 0.5), sw = Math.sin(t * 2.2) * 10;
              return (
                <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                  <Glow cx={960} cy={520} rx={420} ry={340} col={GOLD18} o={0.18 * p} id="g101" />
                  <g transform={`rotate(${sw},960,-40)`} opacity={p}>
                    <line x1={960} y1={-40} x2={960} y2={250} stroke="#cfd8ea" strokeWidth={3} />
                    <path d="M960,250 L960,300 Q960,350 1000,350 Q1030,350 1030,320" fill="none" stroke="#cfd8ea" strokeWidth={8} strokeLinecap="round" />
                    <text x={980} y={700} textAnchor="middle" fontFamily={SERIF} fontSize={420} fill={GOLD18} style={{filter: `drop-shadow(0 0 30px ${GOLD18})`}}>？</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 102：普段はあんなに冗談を言い合えるのに、なぜ女性のほうからは一度も誘ってこないのか（隣の席で笑い合う → 彼女のスマホで打っては消す） ===== */}
          <Shot t={t} w={win('102', '102', 0.3, 0.3)} enter="whipL" exit="blur" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const p = P('102', -0.1, 0.5), q = K('102', 'なぜ', 0.3, 0.6);
              const draft = '今度ごはんでも';
              const tq = (t - kw('102', 'なぜ', false)) / 1.6;
              const nch = tq < 0 ? 0 : tq < 0.6 ? Math.floor((tq / 0.6) * draft.length) : Math.max(0, Math.floor(draft.length * (1 - (tq - 0.75) / 0.35)));
              const sh = cl(tq * 1.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Office t={t} dusk={0.2} seed={16} />
                    <Desk x={560} y={700} w={440} />
                    <Desk x={1060} y={700} w={440} flip />
                    <Bust t={t} x={500} y={600} s={1.4} color={MAN} ph={0.4} bow={-0.12 * Math.max(0, Math.sin(t * 5))} />
                    <Bust t={t} x={1120} y={604} s={1.35} color={WOMAN} female ph={1.6} bow={-0.15 * Math.max(0, Math.sin(t * 5 + 1))} />
                    {p > 0 && [0, 1, 2, 3].map((i) => {
                      const k = (t * 0.7 + i / 4) % 1;
                      return <text key={i} x={760 + (i % 2) * 120 + Math.sin(t + i) * 20} y={420 - k * 140} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={GOLD18} opacity={p * (1 - k) * (1 - q)}>はは</text>;
                    })}
                  </svg>
                  <Phone x={1560} y={150 + (1 - out3(sh)) * 100} w={380} h={640} o={q}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: SANS, fontSize: 22, color: C.dim}}>彼女のスマホ</div>
                    <div style={{position: 'absolute', left: 20, right: 20, bottom: 40, height: 70, borderRadius: 35, background: 'rgba(240,236,228,0.92)', display: 'flex', alignItems: 'center', paddingLeft: 24,
                      fontFamily: SANS, fontSize: 28, color: '#1a1426', whiteSpace: 'nowrap'}}>{draft.slice(0, nch)}<span style={{opacity: Math.sin(t * 9) > 0 ? 1 : 0}}>｜</span></div>
                  </Phone>
                </>
              );
            })()}
          </Shot>

          {/* ===== 103：誰もが陥る心理のバイアス（2人の間のゆがんだレンズ。相手が小さく遠く見える） ===== */}
          <Shot t={t} w={win('103', '103', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const p = P('103', -0.1, 0.5), b = K('103', 'バイアス', 0.4, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Fig t={t} x={420} y={900} s={2.2} color={MAN} ph={0.3} o={p} />
                    <Fig t={t} x={1500} y={900} s={2.1} color={WOMAN} female dir={-1} ph={1.2} o={p * (1 - 0.6 * b)} />
                    <g opacity={b}>
                      <ellipse cx={960} cy={560} rx={150} ry={320} fill="rgba(160,200,255,0.10)" stroke="#cfe2ff" strokeWidth={8} />
                      <ellipse cx={940} cy={500} rx={40} ry={140} fill="#fff" opacity={0.08} />
                      <g transform={`translate(960,600) scale(${0.45 + 0.05 * Math.sin(t * 2)},${0.35})`}>
                        <Fig t={t} x={0} y={300} s={2.1} color={WOMAN} female dir={-1} ph={1.2} />
                      </g>
                    </g>
                    <path d="M520,560 L800,560" stroke={GOLD18} strokeWidth={4} strokeDasharray="10 10" opacity={b} />
                  </svg>
                  <Tag x={960} y={130} o={b} text="心理のバイアス" color={GOLD18} size={50} w={420} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 104：イェール大学などの研究。人は「自分が思っているより、ずっと相手から好かれている」（予想と実際の2つのハート。値は出さない） ===== */}
          <Shot t={t} w={win('104', '104', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const h = P('104', 0, 0.5), qq = K('104', '相手はあなたを', 0.3, 0.5), res = K('104', '自分が思っているより', 0.3, 0.8);
              const heartFill = (cx: number, v: number, col: string, label: string, o: number, id: string) => (
                <g opacity={o}>
                  <defs>
                    <clipPath id={id}><rect x={cx - 200} y={720 - 380 * v} width={400} height={400} /></clipPath>
                  </defs>
                  <g transform={`translate(${cx},420) scale(5.2)`}>
                    <path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill="none" stroke={col} strokeWidth={0.8} />
                  </g>
                  <g clipPath={`url(#${id})`}>
                    <g transform={`translate(${cx},420) scale(5.2)`}>
                      <path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={col} opacity={0.85} />
                    </g>
                  </g>
                  <text x={cx} y={700} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={col}>{label}</text>
                </g>
              );
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g opacity={h * (1 - res)}>
                      <Bust t={t} x={640} y={640} s={1.6} color={MAN} ph={0.4} />
                      <Bust t={t} x={1280} y={644} s={1.55} color={WOMAN} female ph={1.6} />
                    </g>
                    {heartFill(700, 0.28 * out3(res), '#9aa8c6', '自分の予想', res, 'hf1')}
                    {heartFill(1220, 0.86 * out3(ramp(t, kw('104', 'ずっと', false) - 0.2, kw('104', 'ずっと', false) + 0.8)), HER, '実際', res, 'hf2')}
                  </svg>
                  <FactLabel o={h} text="アメリカ・イェール大学などの研究" y={30} />
                  <Say x={960} y={190} p={qq * (1 - res)} lines={['相手はあなたを', 'どれくらい気に入ったと思うか']} size={42} />
                  <Tag x={960} y={830} o={ramp(t, kw('104', 'ずっと', false), kw('104', 'ずっと', false) + 0.5)} text="ずっと相手から好かれている" color={HER} size={44} w={600} fg={HER} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 105：「好かれていないと思い込むズレ」は、初対面だけでなく、何ヶ月も一緒にいる間柄でも消えない（時間が進んでも縮まらない2本の線） ===== */}
          <Shot t={t} w={win('105', '105', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const zu = K('105', 'ズレ', 0.6, 0.6), dr = ramp(t, kw('105', '初対面', false) - 0.2, kw('105', '消えません', false));
              const x0 = 300, x1 = 1640, xe = x0 + (x1 - x0) * dr;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <line x1={x0} y1={760} x2={x1 + 40} y2={760} stroke="#cfd8ea" strokeWidth={4} opacity={zu} />
                    <path d={`M${x1 + 40},760 l-20,-12 l0,24 z`} fill="#cfd8ea" opacity={zu} />
                    <line x1={x0} y1={360} x2={Math.max(x0, xe)} y2={360} stroke={HER} strokeWidth={10} strokeLinecap="round" opacity={zu} />
                    <line x1={x0} y1={580} x2={Math.max(x0, xe)} y2={580} stroke="#9aa8c6" strokeWidth={8} strokeDasharray="22 14" opacity={zu} />
                    {/* ズレの幅（どこでも同じ） */}
                    {[0.15, 0.5, 0.85].map((k, i) => (dr > k ? (
                      <g key={i} opacity={cl((dr - k) * 6)}>
                        <line x1={x0 + (x1 - x0) * k} y1={380} x2={x0 + (x1 - x0) * k} y2={560} stroke={GOLD18} strokeWidth={4} />
                        <path d={`M${x0 + (x1 - x0) * k - 12},392 l12,-16 l12,16 M${x0 + (x1 - x0) * k - 12},548 l12,16 l12,-16`} fill="none" stroke={GOLD18} strokeWidth={4} />
                      </g>
                    ) : null))}
                    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={cl(dr * 6 - i)}><rect x={x0 + i * 260 - 24} y={790} width={48} height={44} rx={6} fill="#efe6d6" /><rect x={x0 + i * 260 - 24} y={790} width={48} height={12} rx={4} fill={C.crimson} /></g>)}
                  </svg>
                  <div style={{position: 'absolute', left: x0 - 260, top: 330, width: 240, textAlign: 'right', opacity: zu, fontFamily: SERIFB, fontSize: 38, color: HER}}>実際</div>
                  <div style={{position: 'absolute', left: x0 - 260, top: 550, width: 240, textAlign: 'right', opacity: zu, fontFamily: SERIFB, fontSize: 38, color: '#9aa8c6'}}>思い込み</div>
                  <Tag x={x0 + 40} y={880} o={K('105', '初対面', 0.2, 0.4)} text="初対面" color={C.gold} size={38} w={200} />
                  <Tag x={x1 - 80} y={880} o={K('105', '何ヶ月', 0.2, 0.4)} text="何ヶ月も一緒" color={C.gold} size={38} w={320} />
                  <Tag x={960} y={200} o={zu} text="ズレ" color={GOLD18} size={50} w={180} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 106：女性もあなたと同じように「楽しかったのは自分だけかもしれない」と思い込んでいる（帰り道の2人が同じことを考えている） ===== */}
          <Shot t={t} w={win('106', '106', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const p = P('106', -0.1, 0.5), th = K('106', '楽しかった', 0.4, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Street t={t} seed={106} />
                    <rect x={954} y={-100} width={12} height={1300} fill="#000" opacity={0.6} />
                    <Fig t={t} x={520 - (t - S('106')) * 30} y={900} s={2.0} color={WOMAN} female dir={-1} walk={1} ph={1.2} o={p} />
                    <Fig t={t} x={1400 + (t - S('106')) * 30} y={900} s={2.1} color={MAN} walk={1} ph={0.3} o={p} />
                  </svg>
                  <Say x={520} y={180} p={th} lines={['楽しかったのは', '自分だけかもしれない']} size={42} think />
                  <Say x={1400} y={180} p={ramp(t, kw('106', '楽しかった', false) - 0.1, kw('106', '楽しかった', false) + 0.4)} lines={['楽しかったのは', '自分だけかもしれない']} size={42} think />
                  <Tag x={520} y={830} o={p} text="女性" color={HER} size={38} w={140} fg={HER} />
                  <Tag x={1400} y={830} o={p} text="あなた" color={HIM} size={38} w={160} fg={HIM} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 107：大人の女性には「必死な女・軽い女と思われたくない」という防衛本能（彼女の前に光の盾。言葉が跳ね返る） ===== */}
          <Shot t={t} w={win('107', '107', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('107', -0.1, 0.5), sh = P('107', 0.4, 0.8), lb = K('107', '防衛本能', 0.4, 0.5), wd = K('107', '必死な女', 0.4, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Fig t={t} x={760} y={900} s={2.2} color={WOMAN} female ph={1.2} o={p} lean={0.05} />
                    <rect x={700} y={640} width={60} height={96} rx={10} fill="#bcd6ff" opacity={p} style={{filter: 'drop-shadow(0 0 20px #9fd4ff)'}} />
                    <path d="M980,300 Q1120,560 980,860" fill="none" stroke={ICE} strokeWidth={14} opacity={sh} style={{filter: `drop-shadow(0 0 20px ${ICE})`}} />
                    <path d="M980,300 Q1120,560 980,860 L960,860 Q1090,560 960,300 Z" fill={ICE} opacity={0.15 * sh} />
                  </svg>
                  {['必死な女', '軽い女'].map((s, i) => {
                    const k = cl((t - kw('107', s, false) + 0.4) / 1.4);
                    const x = k < 0.5 ? 1700 - k * 2 * 600 : 1100 + (k - 0.5) * 2 * 500, y = 400 + i * 220 + (k > 0.5 ? (k - 0.5) * 2 * (i ? 120 : -120) : 0);
                    return (
                      <div key={i} style={{position: 'absolute', left: x, top: y, opacity: wd * (k > 0 ? 1 : 0) * (1 - ramp(k, 0.8, 1) * 0.5), fontFamily: SERIFB, fontSize: 50, color: '#e8b0c0', whiteSpace: 'nowrap', transform: `rotate(${k > 0.5 ? (i ? 14 : -14) : 0}deg)`}}>「{s}」</div>
                    );
                  })}
                  <Tag x={1040} y={170} o={lb} text="防衛本能" color={ICE} size={50} w={300} fg={ICE} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 108：「誘われたら乗る」という安全地帯から、一歩も出られない（床の光の円から出られない彼女） ===== */}
          <Shot t={t} w={win('108', '108', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('108', -0.2, 0.5);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                  <ellipse cx={1200} cy={905} rx={300} ry={60} fill="rgba(127,216,255,0.12)" stroke={ICE} strokeWidth={6} opacity={p} style={{filter: `drop-shadow(0 0 16px ${ICE})`}} />
                  <Fig t={t} x={1200} y={900} s={2.2} color={WOMAN} female dir={-1} ph={1.2} o={p} lean={-0.1 * Math.max(0, Math.sin(t * 1.5))} />
                  <Fig t={t} x={520} y={900} s={2.2} color={MAN} ph={0.3} o={p} />
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 109：多くの男がやってしまう最悪の一手（赤いボタンに手を伸ばす男） ===== */}
          <Shot t={t} w={win('109', '109', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const p = P('109', -0.1, 0.5);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                  <Fig t={t} x={760} y={900} s={2.3} color={MAN} ph={0.3} reach={0.5 + 0.2 * Math.sin(t * 2)} o={p} />
                  <g transform="translate(1160,700)" opacity={p}>
                    <rect x={-120} y={0} width={240} height={200} rx={14} fill="#2a2a38" />
                    <ellipse cx={0} cy={0} rx={110} ry={36} fill="#5a1a22" />
                    <ellipse cx={0} cy={-16} rx={90} ry={30} fill={C.crimsonHi} style={{filter: `drop-shadow(0 0 20px ${C.crimsonHi})`}} />
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 110：「声をかけるのをやめたら、この関係も終わるのか？」と不安になり、わざと距離を置いたり、誘わずに放置してみる ===== */}
          <Shot t={t} w={win('110', '110', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const p = P('110', -0.1, 0.5), th = P('110', 0, 0.5), away = ramp(t, kw('110', 'わざと', false) - 0.2, kw('110', '放置', false) + 0.4), neg = K('110', '放置', 0.5, 0.5);
              const mx = 760 - 520 * away;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Office t={t} dusk={0.8} cold={0.3 * away} seed={110} />
                    <Desk x={1360} y={700} w={440} cold={0.3 * away} />
                    <Fig t={t} x={1260} y={900} s={2.0} color={WOMAN} female dir={-1} ph={1.2} />
                    <Fig t={t} x={mx} y={900} s={2.1} color={MAN} dir={away > 0.05 ? -1 : 1} walk={away > 0.02 && away < 0.98 ? 1 : 0} ph={0.3} o={p} />
                    {/* 机に伏せたスマホ */}
                    <g opacity={neg} transform="translate(1520,690)">
                      <rect x={-50} y={-14} width={100} height={14} rx={6} fill="#2a2a38" />
                    </g>
                    {away > 0.1 && (
                      <g opacity={away}>
                        <line x1={mx + 60} y1={980} x2={1200} y2={980} stroke={ICE} strokeWidth={4} />
                        <path d={`M${mx + 60},980 l18,-12 l0,24 z M1200,980 l-18,-12 l0,24 z`} fill={ICE} />
                      </g>
                    )}
                  </svg>
                  <Say x={760} y={190} p={th * (1 - away)} lines={['自分から声をかけるのをやめたら', 'この関係も終わるのか？']} size={42} think />
                  <Tag x={1250} y={300} o={K('110', 'わざと', 0.2, 0.5)} text="わざと距離を置く" color={ICE} size={44} w={400} fg={ICE} />
                  <Tag x={1250} y={390} o={neg} text="誘わずに放置" color={ICE} size={44} w={340} fg={ICE} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 111：女性の気持ちは次の順番で完全に冷め切る（下がる温度計と、まだ伏せた3つの順番） ===== */}
          <Shot t={t} w={win('111', '111', 0.3, 0.3)} enter="fade" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const p = P('111', -0.1, 0.5), dn = ramp(t, kw('111', '完全に', false) - 0.3, E('111'));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g transform="translate(560,500)" opacity={p}>
                      <rect x={-40} y={-330} width={80} height={560} rx={40} fill="#1a2036" stroke="#cfd8ea" strokeWidth={5} />
                      <circle cx={0} cy={270} r={80} fill={mix12(HER, ICE, dn)} stroke="#cfd8ea" strokeWidth={5} />
                      <rect x={-22} y={-300 + 500 * (0.1 + 0.8 * dn)} width={44} height={540 - 500 * (0.1 + 0.8 * dn)} rx={22} fill={mix12(HER, ICE, dn)} />
                    </g>
                    {[0, 1, 2].map((i) => {
                      const o = ramp(t, S('111') + 0.3 + i * 0.3, S('111') + 0.7 + i * 0.3);
                      return (
                        <g key={i} opacity={o} transform={`translate(1120,${300 + i * 200})`}>
                          <rect x={-300} y={-70} width={600} height={140} rx={20} fill="rgba(26,32,58,0.92)" stroke={ICE} strokeWidth={3} />
                          <text x={-240} y={18} fontFamily={SANS} fontSize={44} fill={ICE}>{i + 1}</text>
                          <text x={30} y={26} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill="#5a6a8a">？</text>
                        </g>
                      );
                    })}
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 112：最初に起きるのは「違和感と自己否定」（席の彼女の上に、ひびの入った「？」） ===== */}
          <Shot t={t} w={win('112', '112', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, 10]}>
            {(() => {
              const p = P('112', 0, 0.5), q = K('112', '違和感', 0.2, 0.6);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                  <Office t={t} dusk={0.6} cold={0.4} seed={112} />
                  <Desk x={1060} y={720} w={480} cold={0.4} flip />
                  <Bust t={t} x={900} y={640} s={1.8} color={mix12(WOMAN, '#a8a2b0', 0.5 * q)} female ph={1} bow={0.4 * q} />
                  <Front y={860} col="#0b0f1a" />
                  <g transform={`translate(900,${300 + Math.sin(t * 1.5) * 8})`} opacity={p}>
                    <text textAnchor="middle" fontFamily={SERIF} fontSize={200} fill={ICE} opacity={0.85}>？</text>
                    <path d="M-30,-150 L0,-90 L-20,-50 L20,0" fill="none" stroke="#0b0f1a" strokeWidth={8 * q} />
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 113：あなたにとっては、相手の気持ちを確かめるための試し（ストップウォッチを手に様子を見る男） ===== */}
          <Shot t={t} w={win('113', '113', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('113', -0.1, 0.5);
              const ang = (t - S('113')) * 120;
              return (
                <>
                  <Bleed bg="radial-gradient(ellipse 50% 50% at 40% 50%, rgba(255,210,122,0.12) 0%, transparent 70%)" />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Fig t={t} x={620} y={900} s={2.3} color={MAN} ph={0.3} reach={0.55} o={p} />
                    <g transform="translate(1180,480)" opacity={p}>
                      <circle r={190} fill="#efe6d6" stroke={GOLD18} strokeWidth={10} />
                      <rect x={-24} y={-240} width={48} height={50} rx={8} fill={GOLD18} />
                      {Array.from({length: 12}, (_, k) => {
                        const a = (k / 12) * Math.PI * 2;
                        return <line key={k} x1={Math.cos(a) * 150} y1={Math.sin(a) * 150} x2={Math.cos(a) * 172} y2={Math.sin(a) * 172} stroke="#3a2a20" strokeWidth={5} />;
                      })}
                      <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * 140} y2={-Math.cos((ang * Math.PI) / 180) * 140} stroke={C.crimson} strokeWidth={8} strokeLinecap="round" />
                      <circle r={12} fill="#3a2a20" />
                    </g>
                  </svg>
                  <Tag x={1180} y={800} o={K('113', '確かめる', 0.3, 0.5)} text="相手の気持ちを確かめるための試し" color={GOLD18} size={42} w={700} fg={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 114：女性から見えるのは「何も言わずに帰った」「急に連絡が来なくなった」という冷たい現実。「あれ、私なにか変なこと言ったかな？」と不安が膨らむ ===== */}
          <Shot t={t} w={win('114', '114', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const b1 = kw('114', '急に連絡', false) - 0.3, b2 = kw('114', '女性の頭', false) - 0.3;
              const pa = fw(t, S('114') - 0.3, b1 + 0.2, 0.35), pb = fw(t, b1, b2 + 0.2, 0.35), pc = fw(t, b2, E('114') + 0.6, 0.35);
              const walkK = ramp(t, kw('114', 'いつも声', false), kw('114', '帰った', true));
              const mx = 380 + walkK * 1300;
              const sw = ramp(t, kw('114', 'あれ', false) - 0.2, E('114'));
              return (
                <>
                  {pa > 0 && (
                    <AbsoluteFill style={{opacity: pa}}>
                      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                        <Office t={t} dusk={0.8} cold={0.35} seed={114} />
                        <rect x={1700} y={300} width={200} height={500} fill="#0a0c16" stroke="#3a3648" strokeWidth={6} />
                        <Desk x={960} y={720} w={460} cold={0.35} />
                        <Bust t={t} x={900} y={640} s={1.5} color={WOMAN} female ph={1} bow={walkK > 0.5 ? -0.25 : 0} />
                        <Front y={840} col="#0b0f1a" />
                        <Fig t={t} x={mx} y={980} s={2.0} color={MAN} walk={walkK > 0.02 && walkK < 0.98 ? 1 : 0} ph={0.3} o={1 - ramp(walkK, 0.92, 1)} />
                      </svg>
                      <Tag x={960} y={150} o={K('114', '今日は', 0.3, 0.5)} text="今日は何も言わずに帰った" color={ICE} size={44} w={560} fg={ICE} />
                    </AbsoluteFill>
                  )}
                  {pb > 0 && (
                    <AbsoluteFill style={{opacity: pb}}>
                      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                        <NightRoom t={t} />
                      </svg>
                      <Phone x={760} y={150} w={480} h={780}>
                        <div style={{position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: SANS, fontSize: 24, color: C.dim}}>トーク</div>
                        <Bubble x={20} y={120} p={1} text="おつかれさまです！" size={26} w={440} />
                        <Bubble x={460} y={210} p={1} text="おつかれ、また明日" me size={26} w={440} gray={0.6} />
                        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 330 + i * 120, textAlign: 'center', opacity: ramp(t, b1 + 0.3 + i * 0.4, b1 + 0.6 + i * 0.4), fontFamily: SANS, fontSize: 22, color: C.dim}}>— 新着なし —</div>)}
                      </Phone>
                      <Tag x={1450} y={300} o={K('114', '急に連絡', 0.1, 0.5)} text="急に連絡が来なくなった" color={ICE} size={44} w={500} fg={ICE} />
                    </AbsoluteFill>
                  )}
                  {pc > 0 && (
                    <AbsoluteFill style={{opacity: pc}}>
                      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                        <NightRoom t={t} />
                        <Bust t={t} x={960} y={660} s={1.9} color={mix12(WOMAN, '#a8a2b0', sw)} female ph={1} bow={0.4 * sw} />
                        <Front y={840} col="#0a0d1a" />
                      </svg>
                      <div style={{transform: `scale(${0.85 + 0.35 * out3(sw)})`, transformOrigin: '50% 40%', position: 'absolute', inset: 0}}>
                        <Say x={960} y={210} p={ramp(t, kw('114', 'あれ', false) - 0.3, kw('114', 'あれ', false) + 0.1)} lines={['あれ、私なにか', '変なこと言ったかな？']} size={50} think />
                      </div>
                    </AbsoluteFill>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 115：次に起きるのは「プライドを守るためのシャッター」（明かりのついた窓にシャッターが半分下りる） ===== */}
          <Shot t={t} w={win('115', '115', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const d = 0.5 * K('115', 'シャッター', 0.3, 1.0);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                  <Shutter x={660} y={300} w={600} h={520} down={d} t={t} inner={<Heart x={960} y={540} s={3} color={HER} />} />
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 116：不安が続くと、大人の女性は傷つく前に自分を守ろうとする（彼女のまわりに殻ができる） ===== */}
          <Shot t={t} w={win('116', '116', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, 10]}>
            {(() => {
              const p = P('116', -0.1, 0.5), sh = K('116', '守ろう', 0.6, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Street t={t} seed={116} cold={0.5} />
                    <Fig t={t} x={960} y={900} s={2.3} color={mix12(WOMAN, '#a8a2b0', 0.3)} female ph={1} droop={0.6} o={p} />
                    <ellipse cx={960} cy={680} rx={260} ry={300} fill="rgba(127,216,255,0.08)" stroke={ICE} strokeWidth={5} strokeDasharray={`${1800 * sh} 2000`} opacity={sh} style={{filter: `drop-shadow(0 0 14px ${ICE})`}} />
                  </svg>
                  <Tag x={960} y={150} o={sh} text="傷つく前に自分を守る" color={ICE} size={46} w={500} fg={ICE} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 117：「勝手に勘違いして浮かれてただけだ」「こっちから引こう」と、心のシャッターを下ろし始める ===== */}
          <Shot t={t} w={win('117', '117', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const q1 = P('117', 0, 0.5), q2 = ramp(t, subHas('これ以上期待して', S('117') + 2.5) - 0.2, subHas('これ以上期待して', S('117') + 2.5) + 0.3);
              const d = 0.5 + 0.5 * ramp(t, subHas('心のシャッター', E('117') - 1.5) - 0.2, E('117') + 0.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Shutter x={1180} y={360} w={460} h={440} down={d} t={t} inner={<Heart x={1410} y={580} s={2.4} color={HER} />} />
                    <Fig t={t} x={980} y={900} s={1.9} color={mix12(WOMAN, '#a8a2b0', 0.4)} female dir={1} ph={1} droop={0.4} />
                  </svg>
                  <Say x={560} y={170} p={q1} lines={['あ、私が勝手に好意があると', '勘違いして浮かれてただけだ']} size={36} think />
                  <Say x={560} y={480} p={q2} lines={['これ以上期待して恥ずかしい思いをする前に、', 'こっちから引こう']} size={32} think />
                </>
              );
            })()}
          </Shot>

          {/* ===== 118：最後に起きるのは「恋愛対象からの強制削除」（恋愛対象フォルダとゴミ箱） ===== */}
          <Shot t={t} w={win('118', '118', 0.3, 0.3)} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('118', -0.1, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Folder x={700} y={540} o={p} label="恋愛対象" t={t} card={1} />
                    <Trash x={1260} y={560} o={p} open={K('118', '強制削除', 0.2, 0.5)} />
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 119：女性の気持ちは「好き」から「冷め」へ上書きされる（入力欄の文字が打ち直される） ===== */}
          <Shot t={t} w={win('119', '119', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('119', -0.1, 0.5), a = kw('119', '「好き」', false), b = kw('119', '「冷め」', false);
              const del = ramp(t, a + 0.5, b - 0.05), typ = ramp(t, b, b + 0.5);
              const w1 = '好き', w2 = '冷め';
              const shown = typ > 0 ? w2.slice(0, Math.ceil(typ * 2)) : w1.slice(0, Math.max(0, Math.round(2 * (1 - del))));
              return (
                <>
                  <div style={{position: 'absolute', left: 460, top: 360, width: 1000, height: 240, borderRadius: 24, border: `4px solid ${typ > 0 ? ICE : HER}`, background: 'rgba(14,18,34,0.85)', opacity: p,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${typ > 0 ? ICE : HER}55`}}>
                    <span style={{fontFamily: SERIF, fontSize: 150, color: typ > 0 ? ICE : HER, letterSpacing: 20}}>{shown}</span>
                    <span style={{fontFamily: SANS, fontSize: 150, color: C.ink, opacity: Math.sin(t * 9) > 0 ? 0.8 : 0}}>｜</span>
                  </div>
                  <div style={{position: 'absolute', left: 460, top: 300, fontFamily: SANS, fontSize: 30, color: C.dim, opacity: p}}>女性の気持ち</div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 650, textAlign: 'center', fontFamily: SERIFB, fontSize: 46, color: ICE, opacity: typ}}>上書き</div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 120：「その場限りの気まぐれだった」「思わせぶりなだけの人だった」と結論づけられ、恋愛対象フォルダから削除。慌てて誘い直しても元の温度には戻らない ===== */}
          <Shot t={t} w={win('120', '120', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const c1 = kw('120', '恋愛対象フォルダ', false) - 0.4, c2 = kw('120', 'こうなると', false) - 0.2;
              const pa = fw(t, S('120') - 0.3, c1 + 0.2, 0.35), pb = fw(t, c1, c2 + 0.2, 0.35), pc = fw(t, c2, E('120') + 0.6, 0.35);
              const drag = ramp(t, c1 + 0.2, kw('120', '削除', false));
              const run = ramp(t, kw('120', '慌てて', false) - 0.3, kw('120', '二度と', false));
              return (
                <>
                  {pa > 0 && (
                    <AbsoluteFill style={{opacity: pa}}>
                      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                        <Bust t={t} x={960} y={720} s={1.8} color={mix12(WOMAN, '#a8a2b0', 0.6)} female ph={1} bow={0.3} />
                        <Front y={880} col="#0a0d1a" />
                      </svg>
                      <Say x={560} y={200} p={P('120', 0, 0.4)} lines={['結局、その場限りの', '気まぐれだったんだ']} size={50} think />
                      <Say x={1360} y={330} p={ramp(t, subHas('思わせぶり', S('120') + 2) - 0.2, subHas('思わせぶり', S('120') + 2) + 0.2)} lines={['思わせぶりなだけの人だった']} size={50} think />
                    </AbsoluteFill>
                  )}
                  {pb > 0 && (
                    <AbsoluteFill style={{opacity: pb}}>
                      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                        <Folder x={620} y={540} o={1} label="恋愛対象" t={t} card={1 - drag} />
                        <Trash x={1340} y={560} o={1} open={drag > 0.6 ? 1 : drag / 0.6} />
                        {drag > 0 && drag < 1 && (
                          <g transform={`translate(${620 + 720 * out3(drag)},${470 - 220 * Math.sin(drag * Math.PI)}) rotate(${drag * 30}) scale(${1 - 0.5 * drag})`}>
                            <PersonCard />
                          </g>
                        )}
                      </svg>
                      <Tag x={960} y={150} o={ramp(t, kw('120', '削除', false) - 0.2, kw('120', '削除', false) + 0.2)} text="完全に削除" color={ICE} size={50} w={340} fg={ICE} />
                    </AbsoluteFill>
                  )}
                  {pc > 0 && (
                    <AbsoluteFill style={{opacity: pc}}>
                      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                        <Street t={t} seed={120} cold={0.7} />
                        <Fig t={t} x={300 + 600 * run} y={900} s={2.1} color={MAN} walk={run > 0 && run < 1 ? 1.4 : 0} ph={0.3} reach={0.5} />
                        <Fig t={t} x={1380} y={900} s={2.0} color={mix12(WOMAN, '#a8a2b0', 0.6)} female dir={-1} ph={1} />
                        {/* 温度計：元の温度の線には二度と届かない */}
                        <g transform="translate(1720,520)">
                          <rect x={-30} y={-300} width={60} height={460} rx={30} fill="#1a2036" stroke="#cfd8ea" strokeWidth={4} />
                          <circle cx={0} cy={200} r={60} fill={ICE} stroke="#cfd8ea" strokeWidth={4} />
                          <rect x={-16} y={110} width={32} height={60} rx={16} fill={ICE} />
                          <line x1={-60} y1={-240} x2={60} y2={-240} stroke={HER} strokeWidth={5} strokeDasharray="10 8" />
                        </g>
                      </svg>
                      <Say x={760} y={250} p={run} lines={['今度、どうかな？']} size={42} tail="l" />
                      <Tag x={1720} y={210} o={K('120', '元の温度', 0.3, 0.5)} text="元の温度" color={HER} size={36} w={220} fg={HER} />
                    </AbsoluteFill>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 121：脈がないから始まらないのではない。試しに引いた瞬間に、自分で関係を殺している（2人の間の赤い糸を、男が引いて切る） ===== */}
          <Shot t={t} w={[S('121') - 0.3, duration + 1]} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const p = P('121', -0.1, 0.5), pull = ramp(t, kw('121', '試しに', false) - 0.6, kw('121', '試しに', false)), snap = ramp(t, kw('121', '試しに', false), kw('121', '試しに', false) + 0.5);
              const mx = 700 - 160 * pull;
              const yM = 900 - 110 * 2.2, yW = 900 - 110 * 2.1;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Fig t={t} x={mx} y={900} s={2.2} color={MAN} ph={0.3} lean={-0.15 * pull} o={p} />
                    <Fig t={t} x={1240} y={900} s={2.1} color={WOMAN} female dir={-1} ph={1.2} o={p} />
                    {snap < 0.05 ? (
                      <path d={`M${mx + 30},${yM} Q${(mx + 1210) / 2},${yM + 60 - 60 * pull + Math.sin(t * 3) * 8} 1210,${yW}`} fill="none" stroke="#ff4f5e" strokeWidth={6} opacity={p} style={{filter: 'drop-shadow(0 0 10px #ff4f5e)'}} />
                    ) : (
                      <g opacity={1 - snap * 0.6}>
                        <path d={`M${mx + 30},${yM} Q${mx + 150},${yM + 80 * snap} ${mx + 240},${yM + 220 * snap}`} fill="none" stroke="#ff4f5e" strokeWidth={6} />
                        <path d={`M1210,${yW} Q1100,${yW + 80 * snap} 1000,${yW + 220 * snap}`} fill="none" stroke="#ff4f5e" strokeWidth={6} />
                      </g>
                    )}
                  </svg>
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 2人の心拍ライン（004〜009 と、第1章の放置の場面） */}
        {pulseO > 0 && (
          <div style={{position: 'absolute', inset: 0, filter: coldK ? 'saturate(0.35) brightness(0.8)' : undefined}}>
            <PulsePair t={t - (LOCK - 0.15)} o={pulseO} sync={sync} x={pX} y={pY} w={pW} amp={pAmp} labels={sync < 0.8} />
          </div>
        )}

        {/* 冷めていく3つの順番（上の帯。名前は話したときに出す） */}
        {coolO > 0 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 26, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: coolO}}>
            <svg width={40} height={70} viewBox="-20 -35 40 70">
              <rect x={-7} y={-32} width={14} height={48} rx={7} fill="none" stroke="#cfd8ea" strokeWidth={2.5} />
              <circle cx={0} cy={22} r={11} fill={mix12(ICE, HER, thermo)} />
              <rect x={-4} y={16 - 44 * thermo} width={8} height={44 * thermo} fill={mix12(ICE, HER, thermo)} />
            </svg>
            {COOL.map(([, name], i) => {
              const lit = ramp(t, coolAt[i], coolAt[i] + 0.4), cur = lit > 0 && (i === 2 || t < coolAt[i + 1]);
              return (
                <React.Fragment key={i}>
                  {i > 0 && <div style={{width: 30, height: 3, background: lit > 0 ? ICE : 'rgba(255,255,255,0.25)'}} />}
                  <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: 14, border: `2px solid ${cur ? ICE : lit > 0 ? 'rgba(127,216,255,0.5)' : 'rgba(255,255,255,0.25)'}`,
                    background: cur ? 'rgba(127,216,255,0.16)' : 'rgba(14,18,34,0.55)', boxShadow: cur ? `0 0 ${18 + 10 * Math.sin(t * 4)}px rgba(127,216,255,0.6)` : 'none', transform: `scale(${cur ? 1 + 0.08 * (1 - lit) : 1})`}}>
                    <span style={{fontFamily: SANS, fontSize: 24, color: ICE}}>{i + 1}</span>
                    <span style={{fontFamily: SERIFB, fontSize: 30, color: lit > 0 ? C.ink : 'rgba(255,255,255,0.45)', whiteSpace: 'nowrap'}}>{lit > 0 ? name : '？'}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        )}

        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.25, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) => <Telop18 key={i} t={t} x={x} />)}

        <Subs t={t} subs={subs} telops={[...TEL.map(t18win), ...HIDE]} quoteColor={GOLD18} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const GREENISH = '#7dffb0';
/** 人のカード（顔なしの影＋名前の線） */
const PersonCard: React.FC = () => (
  <g>
    <rect x={-90} y={-60} width={180} height={120} rx={12} fill="#efe6d6" stroke={GOLD18} strokeWidth={3} />
    <circle cx={-40} cy={-12} r={20} fill={MAN} />
    <path d="M-72,40 Q-72,10 -40,10 Q-8,10 -8,40 Z" fill={MAN} />
    <rect x={10} y={-20} width={60} height={12} rx={6} fill="#b8ae9c" />
    <rect x={10} y={4} width={44} height={12} rx={6} fill="#b8ae9c" />
  </g>
);
/** フォルダ（中に人のカード） */
const Folder: React.FC<{x: number; y: number; o: number; label: string; t: number; card: number}> = ({x, y, o, label, t, card}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d="M-220,-160 L-80,-160 L-50,-120 L220,-120 L220,160 L-220,160 Z" fill="#c8a868" />
    {card > 0.02 && <g transform={`translate(0,${-60 + Math.sin(t * 2) * 4})`} opacity={card}><PersonCard /></g>}
    <path d="M-220,-80 L220,-80 L220,160 L-220,160 Z" fill="#e0c488" />
    <text y={60} textAnchor="middle" fontFamily={SERIFB} fontSize={56} fill="#4a3418">{label}</text>
  </g>
);
/** ゴミ箱 */
const Trash: React.FC<{x: number; y: number; o: number; open: number}> = ({x, y, o, open}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d="M-120,-80 L120,-80 L96,180 L-96,180 Z" fill="#3a4258" stroke="#9aa3b8" strokeWidth={4} />
    {[-50, 0, 50].map((dx) => <line key={dx} x1={dx} y1={-50} x2={dx * 0.85} y2={150} stroke="#9aa3b8" strokeWidth={4} opacity={0.6} />)}
    <g transform={`rotate(${-35 * open},-130,-90)`}>
      <rect x={-136} y={-108} width={272} height={26} rx={8} fill="#5a6278" stroke="#9aa3b8" strokeWidth={4} />
      <rect x={-30} y={-128} width={60} height={22} rx={6} fill="#5a6278" />
    </g>
  </g>
);

export const Rikutsu18A: React.FC<Body18AProps> = (p) => {
  useFonts();
  return <Body18A {...p} />;
};
