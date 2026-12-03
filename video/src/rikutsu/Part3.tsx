// 恋と欲の化学 rikutsu-003 全編・後半（第6章〜第9章と締め・エンドカード）。社長 2026-12-02「動画を全て完成させてください」。
// part3_timeline.json の文ごとの時間で動かす。見た目は承認済みの前半（Part1.tsx）と同じ型：実験室の世界観・数字は液体と棒・調査記録カード・試薬びん。
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。数字は台本と 01_research.md の出典付きのものだけ。
// 強調テロップと同じ言葉を語る字幕は出さない（社長 2026-12-02 承認）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Flask, RecordCard, Cylinder, Telop, Subs, Line, Sub, TelopWin} from './Intro';

export type Body3Props = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const PINK = '#ff7aa8';
const BLUE = '#7fd8ff';

// ---------- 小さな部品（Part1.tsx と同じ形。Part1 を変えないため、ここに写した） ----------
const Drift: React.FC<{t: number; a: number; b: number; dx?: number; z?: number; children: React.ReactNode; dim?: number}> = ({t, a, b, dx = 30, z = 0.05, children, dim = 0}) => {
  const p = cl((t - a) / Math.max(1, b - a));
  return (
    <AbsoluteFill style={{transform: `scale(${1 + z * p}) translateX(${dx * (0.5 - p)}px)`, opacity: 1 - 0.78 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>{children}</AbsoluteFill>
  );
};

const Num: React.FC<{v: string; size?: number; color?: string; unit?: string; unitSize?: number}> = ({v, size = 150, color = C.crimsonHi, unit, unitSize}) => (
  <span style={{fontFamily: SERIF, fontSize: size, color, textShadow: `0 0 30px ${color}`, letterSpacing: 2}}>
    {v}
    {unit && <span style={{fontSize: unitSize ?? size * 0.42, marginLeft: 6}}>{unit}</span>}
  </span>
);

const Pict: React.FC<{x: number; y: number; s?: number; color: string; o?: number; t: number; ph?: number}> = ({x, y, s = 1, color, o = 1, t, ph = 0}) => {
  const bob = Math.sin(t * 2.2 + ph) * 3;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={-92} r={24} fill={color} />
      <path d="M-38,0 L-38,-34 Q-38,-62 -10,-62 L10,-62 Q38,-62 38,-34 L38,0 Z" fill={color} />
    </g>
  );
};

const Walker: React.FC<{t: number; x: number; y: number; s?: number; color: string; ph?: number; female?: boolean; o?: number; dir?: 1 | -1; still?: boolean}> = ({t, x, y, s = 1, color, ph = 0, female, o = 1, dir = 1, still}) => {
  const a = still ? Math.sin(t * 1.2 + ph) * 0.15 : Math.sin(t * 4.2 + ph);
  const bob = still ? Math.sin(t * 2 + ph) * 2 : Math.abs(Math.cos(t * 4.2 + ph)) * 4;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} />
      </g>
      <g transform={`rotate(${-a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} />
      </g>
      {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
      <circle cx={4} cy={-168} r={22} fill={color} />
      {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
      <g transform={`rotate(${-a * 18},0,-130)`}>
        <rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} />
      </g>
    </g>
  );
};

const Bottle: React.FC<{t: number; x: number; y: number; s?: number; fill: number; color: string; label: string; o?: number; glow?: number; num?: string}> = ({t, x, y, s = 1, fill, color, label, o = 1, glow = 1, num}) => {
  const top = -10, bot = 230, w = 150;
  const lv = bot - (bot - top - 10) * fill;
  const wave = (ph: number) => {
    let d = `M${-w / 2},${lv}`;
    for (let xx = -w / 2; xx <= w / 2; xx += 10) d += ` L${xx},${lv + Math.sin(xx / 18 + t * 2.4 + ph) * 4}`;
    return d + ` L${w / 2},${bot + 10} L${-w / 2},${bot + 10} Z`;
  };
  const id = `b3${Math.round(x)}${Math.round(y)}`;
  const body = 'M-30,-60 L-30,-20 Q-75,-10 -75,30 L-75,215 Q-75,230 -60,230 L60,230 Q75,230 75,215 L75,30 Q75,-10 30,-20 L30,-60 Z';
  return (
    <div style={{position: 'absolute', left: x - 130 * s, top: y, width: 260 * s, opacity: o}}>
      <svg width={260 * s} height={330 * s} viewBox="-130 -100 260 330" style={{overflow: 'visible'}}>
        <defs>
          <clipPath id={id}>
            <path d={body} />
          </clipPath>
        </defs>
        <ellipse cx={0} cy={110} rx={140} ry={150} fill={color} opacity={0.16 * fill * glow} style={{filter: 'blur(30px)'}} />
        <g clipPath={`url(#${id})`}>
          <rect x={-80} y={-70} width={160} height={310} fill="rgba(10,14,28,0.45)" />
          {fill > 0.001 && <path d={wave(0)} fill={color} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${color})`}} />}
          {fill > 0.001 && <path d={wave(1.7)} fill="#fff" opacity={0.08} />}
        </g>
        <path d={body} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
        <rect x={-36} y={-92} width={72} height={34} rx={6} fill={C.gold} opacity={0.85} />
        <rect x={-60} y={10} width={10} height={180} rx={5} fill="rgba(255,255,255,0.16)" />
        {num && (
          <g transform="translate(0,95)">
            <rect x={-44} y={-40} width={88} height={80} rx={6} fill="rgba(243,236,224,0.9)" />
            <text x={0} y={18} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill="#2a0a10">{num}</text>
          </g>
        )}
      </svg>
      <div style={{textAlign: 'center', fontFamily: SERIF, fontSize: 34 * Math.max(0.8, s), lineHeight: 1.25, color: C.ink, marginTop: -4, letterSpacing: 2, whiteSpace: 'pre-line', textShadow: '0 0 14px rgba(0,0,0,0.8)'}}>{label}</div>
    </div>
  );
};

const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string; sub?: string}> = ({t, a, b, no, title, sub}) => {
  const o = fadeWin(t, a, b, 0.5);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.7), p2 = ramp(t, a + 0.4, a + 1.2), ln = ramp(t, a + 0.2, a + 1.4);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.03 * ramp(t, a, b)})`}}>
      <div style={{textAlign: 'center', marginTop: -40}}>
        <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, opacity: p1}}>{no}</div>
        <div style={{width: 520 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
        <div style={{fontFamily: SERIF, fontSize: 92, color: C.ink, letterSpacing: 8, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`, textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>{title}</div>
        {sub && <div style={{fontFamily: SERIFB, fontSize: 44, color: C.goldHi, marginTop: 24, letterSpacing: 4, opacity: p2}}>{sub}</div>}
        <div style={{width: 520 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
      </div>
    </AbsoluteFill>
  );
};

const HBar: React.FC<{t: number; t0: number; label: string; pct: number; max?: number; color: string; y: number; x?: number; w?: number; noNum?: boolean; size?: number}> = ({t, t0, label, pct, max = 100, color, y, x = 260, w = 900, noNum, size = 40}) => {
  const p = ramp(t, t0, t0 + 1.4);
  const a = ramp(t, t0 - 0.4, t0);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: a, width: w + 360}}>
      <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, marginBottom: 12, letterSpacing: 2}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <div style={{width: w, height: 46, borderRadius: 23, background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,245,230,0.35)', overflow: 'hidden'}}>
          <div style={{width: `${(p * pct * 100) / max}%`, height: '100%', borderRadius: 23, background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 24px ${color}`}} />
        </div>
        {!noNum && <Num v={Math.round(p * pct).toString()} unit="%" size={78} color={color} />}
      </div>
    </div>
  );
};

const Skyline: React.FC<{t: number; o: number}> = ({t, o}) => {
  const b = useMemo(() => {
    const r = rng(91);
    let x = -60;
    const out: {x: number; w: number; h: number; win: {x: number; y: number; ph: number; c: string}[]}[] = [];
    while (x < W + 300) {
      const w = 110 + r() * 170, h = 260 + r() * 420;
      const win = [] as {x: number; y: number; ph: number; c: string}[];
      for (let yy = 30; yy < h - 40; yy += 42) for (let xx = 18; xx < w - 26; xx += 34) if (r() < 0.4) win.push({x: xx, y: yy, ph: r() * 9, c: r() < 0.7 ? '#ffcf8a' : '#ff6a7a'});
      out.push({x, w, h, win});
      x += w + 8 + r() * 30;
    }
    return out;
  }, []);
  return (
    <svg width={W} height={H} style={{position: 'absolute', opacity: o, transform: `translateX(${-t * 6}px)`}}>
      {b.map((bd, i) => (
        <g key={i}>
          <rect x={bd.x} y={900 - bd.h} width={bd.w} height={bd.h + 200} fill="#070a14" stroke="rgba(217,179,106,0.18)" strokeWidth={1.2} />
          {bd.win.map((w, k) => (
            <rect key={k} x={bd.x + w.x} y={900 - bd.h + w.y} width={16} height={20} fill={w.c} opacity={0.22 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.8 + w.ph))} />
          ))}
        </g>
      ))}
      <rect x={0} y={900} width={W + 400} height={200} fill="#04060c" />
      <rect x={0} y={898} width={W + 400} height={3} fill={C.crimsonHi} opacity={0.35} style={{filter: 'blur(3px)'}} />
    </svg>
  );
};

/** 顔のない人物アイコン。bot で線だけの網目になる（冒頭のボットの場面と同じ） */
const Avatar: React.FC<{x: number; y: number; r: number; bot: number; t: number}> = ({x, y, r, bot, t}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="rgba(196,22,46,0.25)" stroke={C.gold} strokeWidth={2} opacity={1 - bot * 0.6} />
    <g opacity={1 - bot}>
      <circle cy={-r * 0.22} r={r * 0.32} fill={C.goldHi} />
      <path d={`M${-r * 0.55},${r * 0.62} Q0,${r * 0.05} ${r * 0.55},${r * 0.62}`} fill={C.goldHi} />
      <path d={`M${-r * 0.38},${-r * 0.2} Q0,${-r * 0.85} ${r * 0.38},${-r * 0.2} L${r * 0.42},${r * 0.25} L${-r * 0.42},${r * 0.25} Z`} fill={C.goldHi} opacity={0.8} />
    </g>
    <g opacity={bot} stroke={BLUE} strokeWidth={1.6} fill="none">
      <circle r={r} strokeDasharray="6 5" transform={`rotate(${t * 30})`} />
      <circle cy={-r * 0.22} r={r * 0.32} />
      <path d={`M${-r * 0.55},${r * 0.62} Q0,${r * 0.05} ${r * 0.55},${r * 0.62}`} />
      {[-0.5, -0.25, 0, 0.25, 0.5].map((k) => (
        <line key={k} x1={-r * 0.8} x2={r * 0.8} y1={k * r * 1.6} y2={k * r * 1.6} opacity={0.35} />
      ))}
    </g>
  </g>
);

/** 見出し（場面の上に小さく） */
const Caption: React.FC<{text: string; o: number; y?: number; color?: string}> = ({text, o, y = 120, color = C.gold}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: SANS, fontSize: 34, letterSpacing: 10, color, opacity: o}}>{text}</div>
);

/** 枠つきの言葉のカード */
const WordCard: React.FC<{x: number; y: number; w: number; text: string; o: number; color?: string; size?: number; h?: number}> = ({x, y, w, text, o, color = C.ink, size = 44, h = 120}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 16, border: `2px solid ${C.gold}`, background: 'rgba(20,26,48,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: SERIF, fontSize: size, color, opacity: o, textAlign: 'center', lineHeight: 1.3, whiteSpace: 'pre-line', boxShadow: '0 0 30px rgba(217,179,106,0.12)'}}>
    {text}
  </div>
);

/** 5つの欲求 */
const NEEDS: {short: string; label: string; color: string; root: string}[] = [
  {short: '体', label: '体', color: C.crimsonHi, root: '進化の戦略'},
  {short: '新', label: '新しさ', color: PINK, root: 'ドーパミンの回路'},
  {short: '男', label: '「男」として\n見られること', color: C.key, root: 'ほめられる報酬'},
  {short: '恋', label: '恋人の時間', color: '#ff4d7a', root: '恋の回路'},
  {short: '選', label: '選ばれること', color: C.goldHi, root: '男女の好みの違い'},
];

// ---------- 本編・後半 ----------
export const Body3: React.FC<Body3Props> = ({lines, subs, duration}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const show = (w: readonly [number, number]) => fadeWin(t, w[0], w[1], 0.5);
  const tel = (a: number, b: number) => fadeWin(t, a, b, 0.3);

  // 場面の時間
  const gG1 = win('g1', 'g4'), gG2 = win('g5', 'g5'), gG3 = win('g6', 'g11'), gG4 = win('g12', 'g15'), gG5 = win('g16', 'g16', 0.45, 0.3);
  const gO1 = win('o1', 'o5'), gO2 = win('o6', 'o11'), gO3 = win('o12', 'o15'), gO4 = win('o16', 'o21'), gO5 = win('o22', 'o25'), gO6 = win('o26', 'o30'), gO7 = win('o31', 'o34', 0.45, 0.3);
  const gY1 = win('y1', 'y5'), gY2 = win('y6', 'y10'), gY3 = win('y11', 'y18'), gY4 = win('y19', 'y21'), gY5 = win('y23', 'y30'), gY6 = win('y31', 'y34', 0.45, 0.3);
  const gZ1 = win('z1', 'z9'), gZ2 = win('z10', 'z16'), gZ3 = win('z17', 'z20'), gZ4 = win('z21', 'z22'), gZ5 = win('z23', 'z27'), gZ6 = win('z28', 'z30', 0.45, 0.8);
  const gEnd = [S('z31') - 0.4, duration] as const;

  // 強調テロップ（表示中は背景を暗くぼかす。字幕は同じ言葉なら出さない）
  const TT: {id: string; a: number; b: number; parts: [string, boolean][]; size?: number; y?: number; type?: 'serif' | 'num'}[] = [
    {id: 'g13', a: S('g13') - 0.1, b: E('g13') + 0.4, parts: [['経済力を見せて、', false], ['選ばれる', true]], size: 100},
    {id: 'g15', a: S('g15') - 0.1, b: S('g15') + 2.6, parts: [['5つ目の欲求　', false], ['選ばれること', true]], size: 100},
    {id: 'o5', a: S('o5') - 0.1, b: E('o5') + 0.5, parts: [['その差は、', false], ['どこから', true], ['来るのか', false]], size: 104},
    {id: 'o12', a: S('o12') - 0.1, b: E('o12') + 0.4, parts: [['男性の脳の中の', false], ['綱引き', true]], size: 104},
    {id: 'o21', a: S('o21') - 0.1, b: E('o21') + 0.5, parts: [['相手を探すモードを、', false], ['自分で下げる', true]], size: 92},
    {id: 'o24', a: S('o24') - 0.1, b: E('o24') + 0.4, parts: [['体はまだ、', false], ['探すモードのまま', true]], size: 96},
    {id: 'o33', a: S('o33') - 0.1, b: E('o33') + 0.5, parts: [['浮気の遺伝子', true], ['と呼ぶのは早い', false]], size: 100},
    {id: 'y2', a: S('y2') - 0.1, b: E('y2') + 0.4, parts: [['「体を買う店に行かなければ、', false], ['浮気ではない', true], ['」', false]], size: 76},
    {id: 'y10', a: S('y10') + 2.0, b: E('y10') + 0.7, parts: [['気持ちが動いたら浮気　女性 ', false], ['71%', true]], size: 88, type: 'num'},
    {id: 'y21', a: S('y21') + 0.2, b: E('y21') + 0.6, parts: [['会っていなくても、', false], ['すでに不倫', true]], size: 100},
    {id: 'y34', a: S('y34') - 0.1, b: E('y34') + 0.8, parts: [['女性の側では、', false], ['切り分けられていない', true]], size: 92},
    {id: 'z16', a: S('z16') - 0.1, b: E('z16') + 0.4, parts: [['気持ちの', false], ['正体', true], ['が分かる', false]], size: 104},
    {id: 'z17', a: S('z17') + 0.6, b: E('z17') + 0.4, parts: [['新しさは、', false], ['夫婦の間でも', true], ['作れる', false]], size: 96},
    {id: 'z22', a: S('z22') - 0.1, b: E('z22') + 0.5, parts: [['「恋の回路」は', false], ['消えるとは限らない', true]], size: 88},
    {id: 'z27', a: S('z27') - 0.1, b: E('z27') + 0.5, parts: [['女性の側から見れば', false], ['浮気', true]], size: 104},
    {id: 'z29', a: S('z29') - 0.1, b: E('z29') + 0.7, parts: [['反応すること', false], ['と、', false], ['行動に移すこと', true], ['は別', false]], size: 88},
  ];
  const T = (id: string) => TT.find((x) => x.id === id)!;
  const telOf = (...ids: string[]) => Math.max(0, ...ids.map((id) => tel(T(id).a, T(id).b)));
  // 強調テロップに加え、場面の中の大きな言葉（字幕と同じ内容）も、表示中は字幕を出さない（社長 2026-12-02「テロップ優先」）
  const BIG: TelopWin[] = [
    {a: S('g4') - 0.1, b: E('g4') + 0.5, text: 'パパ活'},
    {a: S('y4'), b: E('y4') + 0.3, text: '「ただ飲んだだけ」「体は何もない」'},
    {a: S('o32') - 0.2, b: E('o32') + 0.3, text: 'この遺伝子の型で、一人一人の行動は予測できない'},
    {a: S('o34') + 2, b: E('o34') + 0.3, text: 'どちらに歩くかを決めるのは、遺伝子ではない'},
    {a: S('y17') - 0.2, b: E('y18') + 0.3, text: 'どれも恋の回路＝気持ちを動かす行動／女性の7割は「気持ちが動いたら浮気」'},
    {a: S('y22') - 0.3, b: E('y22') + 0.8, text: '7割。多い？少ない？'},
    {a: S('y26') - 0.2, b: E('y26') + 0.3, text: '「女は心、男は体」'},
    {a: S('z10') + 1, b: E('z10') + 0.3, text: 'あなたが本当に欲しいのは、どれか'},
    {a: S('z30') - 0.3, b: E('z30') + 0.6, text: '恋にも欲にも、化学がある'},
    {a: S('z20') - 0.2, b: gZ3[1], text: '満足度を下げる理由の1つは「退屈」'},  // 社長 2026-12-03「テロップと字幕の被り→字幕消して」
  ];
  const telops: TelopWin[] = [...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})), ...BIG];
  const Tel = ({id}: {id: string}) => {
    const x = T(id);
    return <Telop t={t} a={x.a} b={x.b} parts={x.parts} size={x.size ?? 100} y={x.y ?? 420} type={x.type} />;
  };

  // 都心の二人
  const pairX = 300 + (t - gG1[0]) * 70;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <LabBackground t={t + 400} warm={0.6} />

      <ChapterCard t={t} a={S('c6') - 0.1} b={E('c6') + 0.2} no="第6章" title="5つ目の欲求「選ばれること」" sub="パパ活" />

      {/* g1〜g4：週末の都心の、不自然なペア */}
      {show(gG1) > 0 && (
        <AbsoluteFill style={{opacity: show(gG1)}}>
          <Drift t={t} a={gG1[0]} b={gG1[1]} dx={30}>
            <Skyline t={t} o={0.9} />
            <svg width={W} height={H} style={{position: 'absolute'}}>
              {[0, 1, 2, 3].map((i) => (
                <Walker key={i} t={t} ph={i * 1.3} x={((1600 - (t - gG1[0]) * (60 + i * 12) + i * 520) % 2300 + 2300) % 2300 - 200} y={905} s={0.9} color="rgba(243,236,224,0.16)" dir={-1} female={i % 2 === 1} />
              ))}
              <Walker t={t} x={pairX} y={905} s={1.25} color="rgba(217,179,106,0.85)" ph={0} />
              <Walker t={t} x={pairX + 70} y={905} s={1.05} color="rgba(255,122,168,0.85)" ph={0.6} female />
              {(() => {
                const a = ramp(t, S('g3') - 0.2, S('g3') + 0.5) * (1 - ramp(t, S('g4') - 0.3, S('g4')));
                return (
                  <g opacity={a}>
                    <path d={`M${pairX - 20},640 L${pairX + 90},640`} stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 6" />
                    <text x={pairX + 35} y={620} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.goldHi}>親子？　恋人？</text>
                  </g>
                );
              })()}
              <g opacity={ramp(t, S('g4') - 0.1, S('g4') + 0.5)}>
                <text x={pairX + 35} y={610} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={C.ink} style={{filter: `drop-shadow(0 0 14px ${C.crimson})`}}>パパ活</text>
              </g>
            </svg>
          </Drift>
        </AbsoluteFill>
      )}

      {/* g5：言葉の年表 */}
      {show(gG2) > 0 && (
        <AbsoluteFill style={{opacity: show(gG2)}}>
          <Drift t={t} a={gG2[0]} b={gG2[1]}>
            <Caption text="言葉が広がるまで" o={1} y={250} />
            <svg width={W} height={H} style={{position: 'absolute'}}>
              <line x1={360} x2={360 + 1200 * ramp(t, S('g5'), S('g5') + 2.4)} y1={540} y2={540} stroke={C.gold} strokeWidth={4} />
              {([['2015年ごろ', '「パパ活」の言葉が広がる', 0.3, 520], ['2017年ごろ', '専用のアプリが登場', 2.2, 1420]] as const).map(([y, d, dt, x]) => {
                const a = ramp(t, S('g5') + dt, S('g5') + dt + 0.5);
                return (
                  <g key={y} opacity={a}>
                    <circle cx={x} cy={540} r={18 + 4 * Math.sin(t * 3)} fill={C.crimsonHi} style={{filter: `drop-shadow(0 0 12px ${C.crimsonHi})`}} />
                    <text x={x} y={480} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill={C.goldHi}>{y}</text>
                    <text x={x} y={620} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill={C.ink}>{d}</text>
                  </g>
                );
              })}
            </svg>
          </Drift>
        </AbsoluteFill>
      )}

      {/* g6〜g11：37の文化圏の調査と、45か国の追試 */}
      {show(gG3) > 0 && (
        <AbsoluteFill style={{opacity: show(gG3)}}>
          <Drift t={t} a={gG3[0]} b={gG3[1]}>
            {(() => {
              const second = ramp(t, S('g11') - 0.3, S('g11') + 0.4);
              return (
                <>
                  <div style={{opacity: 1 - second}}>
                    <RecordCard t={t} t0={S('g7')} no="07" x={150} y={240} rows={[['年', '1989'], ['種類', '結婚相手の好み'], ['対象', '37の文化圏'], ['人数', '1万47人']]} />
                  </div>
                  <div style={{opacity: second}}>
                    <RecordCard t={t} t0={S('g11') - 0.2} no="08" x={150} y={240} rows={[['年', '2020'], ['種類', '同じ調査の追試'], ['対象', '45か国'], ['人数', '1万4399人']]} />
                  </div>
                  {/* 女性→経済力、男性→若さ・見た目 */}
                  {[['g9', '女性が、男性より求めた', '経済力', C.goldHi, 300], ['g10', '男性が、女性より求めた', '若さと見た目', PINK, 600]].map(([id, a1, a2, col, y]) => {
                    const a = ramp(t, S(id as string) - 0.2, S(id as string) + 0.5);
                    return (
                      <div key={id as string} style={{position: 'absolute', left: 900, top: y as number, width: 880, opacity: a * (1 - 0.3 * second), transform: `translateX(${(1 - a) * 40}px)`}}>
                        <div style={{fontFamily: SANS, fontSize: 32, color: C.dim, letterSpacing: 4}}>{a1 as string}</div>
                        <div style={{fontFamily: SERIF, fontSize: 96, color: col as string, textShadow: `0 0 26px ${col}`, marginTop: 6}}>{a2 as string}</div>
                      </div>
                    );
                  })}
                  {second > 0 && (
                    <svg width={W} height={H} style={{position: 'absolute', opacity: second}}>
                      {Array.from({length: 45}, (_, i) => {
                        const a = ramp(t, S('g11') + 0.4 + i * 0.05, S('g11') + 0.7 + i * 0.05);
                        return <circle key={i} cx={930 + (i % 15) * 48} cy={830 + Math.floor(i / 15) * 40} r={10} fill={C.goldHi} opacity={0.25 + 0.75 * a} style={{filter: a > 0.5 ? `drop-shadow(0 0 8px ${C.gold})` : undefined}} />;
                      })}
                      <text x={1640} y={888} fontFamily={SERIF} fontSize={46} fill={C.goldHi}>{Math.round(45 * ramp(t, S('g11') + 0.4, S('g11') + 2.7))}か国</text>
                    </svg>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* g12〜g15：2つの好みが、お金を通して出会う → 5本目のびん */}
      {show(gG4) > 0 && (
        <AbsoluteFill style={{opacity: show(gG4)}}>
          <Drift t={t} a={gG4[0]} b={gG4[1]} dim={telOf('g13', 'g15')}>
            {(() => {
              const meet = ramp(t, S('g12') + 0.4, S('g12') + 2.4);
              const shelf = ramp(t, S('g15') - 0.4, S('g15') + 0.3);
              const fill5 = ramp(t, S('g15') + 2.4, E('g15') + 0.4);
              return (
                <>
                  <div style={{opacity: 1 - shelf}}>
                    <svg width={W} height={H} style={{position: 'absolute'}}>
                      <Pict t={t} x={420 + 200 * meet} y={640} s={2.2} color="rgba(217,179,106,0.9)" />
                      <Pict t={t} x={1500 - 200 * meet} y={640} s={1.9} color="rgba(255,122,168,0.9)" ph={1} />
                      {[0, 1, 2].map((k) => (
                        <g key={k} transform={`translate(${620 + 300 * meet + k * 26},${560 - k * 18 + Math.sin(t * 2 + k) * 6})`}>
                          <circle r={26} fill={C.gold} stroke={C.goldHi} strokeWidth={3} />
                          <circle r={12} fill="none" stroke="#7a4a10" strokeWidth={3} />
                        </g>
                      ))}
                      <path d={`M${560 + 200 * meet},700 Q960,${780 - 60 * meet} ${1360 - 200 * meet},700`} stroke={C.goldHi} strokeWidth={5} fill="none" opacity={meet} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                    </svg>
                    <div style={{position: 'absolute', left: 220, top: 760, width: 560, textAlign: 'center', fontFamily: SERIF, fontSize: 46, color: C.goldHi}}>経済力を見せる</div>
                    <div style={{position: 'absolute', left: 1140, top: 760, width: 560, textAlign: 'center', fontFamily: SERIF, fontSize: 46, color: PINK}}>若さを求められる側が選ぶ</div>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: SERIF, fontSize: 52, color: C.ink, opacity: ramp(t, S('g14') - 0.2, S('g14') + 0.5)}}>
                      負担の小さい側が、<span style={{color: C.key}}>選ばれよう</span>とする
                    </div>
                  </div>
                  {shelf > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: shelf}}>
                      <div style={{position: 'absolute', left: 140, right: 140, top: 700, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
                      {NEEDS.map((n, i) => (
                        <Bottle key={i} t={t} x={360 + i * 300} y={330} s={0.95} fill={i < 4 ? 0.82 : 0.08 + 0.8 * fill5} color={n.color} label={`${i + 1}つ目`} num={n.short} glow={i === 4 ? 1.6 : 0.7} o={i === 4 ? 1 : 0.6} />
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Tel id="g13" />
          <Tel id="g15" />
        </AbsoluteFill>
      )}

      {/* g16：年収と性風俗の経験（数字なし：出典に割合の数字がないため、傾きだけ） */}
      {show(gG5) > 0 && (
        <AbsoluteFill style={{opacity: show(gG5)}}>
          <Drift t={t} a={gG5[0]} b={gG5[1]}>
            <Caption text="日本の全国調査（20〜49歳の男性4,000人）" o={1} y={180} />
            <svg width={W} height={H} style={{position: 'absolute'}}>
              {[0, 1, 2, 3].map((i) => {
                const a = ramp(t, S('g16') + 0.4 + i * 0.4, S('g16') + 1.2 + i * 0.4);
                const h = (120 + i * 90) * a;
                return (
                  <g key={i}>
                    <rect x={560 + i * 220} y={700 - h} width={140} height={h} rx={10} fill={C.crimsonHi} opacity={0.5 + i * 0.15} style={{filter: `drop-shadow(0 0 14px ${C.crimson})`}} />
                  </g>
                );
              })}
              <line x1={520} x2={1460} y1={700} y2={700} stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
              <path d="M560,760 L1420,760 M1395,742 L1422,760 L1395,778" stroke={C.gold} strokeWidth={4} fill="none" />
              <text x={990} y={830} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill={C.goldHi}>年収が高い</text>
              <text x={500} y={440} textAnchor="end" fontFamily={SERIF} fontSize={40} fill={C.ink}>経験率</text>
            </svg>
          </Drift>
        </AbsoluteFill>
      )}

      <ChapterCard t={t} a={S('c7') - 0.3} b={E('c7') + 0.2} no="第7章" title="通う男性と、通わない男性" />

      {/* o1〜o5：5つのびん → 通う男性と通わない男性 */}
      {show(gO1) > 0 && (
        <AbsoluteFill style={{opacity: show(gO1)}}>
          <Drift t={t} a={gO1[0]} b={gO1[1]} dim={telOf('o5')}>
            {(() => {
              const split = ramp(t, S('o3') - 0.3, S('o3') + 0.4);
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: 1 - split}}>
                    <div style={{position: 'absolute', left: 140, right: 140, top: 700, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
                    {NEEDS.map((n, i) => {
                      const a = ramp(t, S('o2') + i * 0.7, S('o2') + 0.5 + i * 0.7);
                      return <Bottle key={i} t={t} x={360 + i * 300} y={330} s={0.95} fill={0.82} color={n.color} label={n.label} num={n.short} glow={0.6 + a} o={0.5 + 0.5 * a} />;
                    })}
                  </div>
                  {split > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: split}}>
                      <div style={{position: 'absolute', left: 0, width: 960, top: 0, height: H, opacity: 0.7}}>
                        <Skyline t={t} o={0.8} />
                      </div>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        <line x1={960} x2={960} y1={180} y2={900} stroke={C.gold} strokeWidth={2} strokeDasharray="10 8" opacity={0.6} />
                        {[0, 1, 2].map((i) => (
                          <Walker key={'a' + i} t={t} ph={i} x={820 - ((t - S('o3')) * 55 + i * 170) % 640} y={905} s={1.05} color="rgba(255,59,85,0.85)" dir={-1} />
                        ))}
                        {[0, 1, 2].map((i) => (
                          <Walker key={'b' + i} t={t} ph={i + 2} x={1100 + ((t - S('o3')) * 55 + i * 170) % 640} y={905} s={1.05} color="rgba(217,179,106,0.85)" />
                        ))}
                        <g transform={`translate(1700,700)`} opacity={0.9}>
                          <path d="M-90,0 L0,-80 L90,0 L90,110 L-90,110 Z" fill="none" stroke={C.goldHi} strokeWidth={4} />
                          <rect x={-22} y={40} width={44} height={70} fill={C.goldHi} opacity={0.3 + 0.2 * Math.sin(t * 2)} />
                        </g>
                      </svg>
                      <div style={{position: 'absolute', left: 140, top: 180, width: 700, textAlign: 'center', fontFamily: SERIF, fontSize: 56, color: C.crimsonHi}}>通う男性</div>
                      <div style={{position: 'absolute', left: 1080, top: 180, width: 700, textAlign: 'center', fontFamily: SERIF, fontSize: 56, color: C.goldHi}}>通わない男性</div>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Tel id="o5" />
        </AbsoluteFill>
      )}

      {/* o6〜o11：オキシトシンと、女性との距離・恋人の顔 */}
      {show(gO2) > 0 && (
        <AbsoluteFill style={{opacity: show(gO2)}}>
          <Drift t={t} a={gO2[0]} b={gO2[1]}>
            {(() => {
              const mol = fadeWin(t, S('o6') - 0.4, S('o7') + 0.6, 0.5);
              const exp = fadeWin(t, S('o7') + 0.2, E('o10') + 0.4, 0.5);
              const face = ramp(t, S('o11') - 0.3, S('o11') + 0.4);
              const mp = ramp(t, S('o6'), E('o6'));
              return (
                <>
                  {mol > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: mol}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {(() => {
                          // オキシトシン（社長 2026-12-03「オキシトシンは平面の化学式で表示して」）：9つのアミノ酸の平面の配列図。
                          // Cys-Tyr-Ile-Gln-Asn-Cys が S–S 結合（ジスルフィド結合）で輪になり、Pro-Leu-Gly-NH₂ が尾。分子式 C₄₃H₆₆N₁₂O₁₂S₂
                          const P = (i: number) => [960 + 175 * Math.cos((i / 6) * Math.PI * 2 - Math.PI / 2), 455 + 175 * Math.sin((i / 6) * Math.PI * 2 - Math.PI / 2)];
                          const nodes: [number[], string][] = [[P(1), 'Cys'], [P(0), 'Tyr'], [P(5), 'Ile'], [P(4), 'Gln'], [P(3), 'Asn'], [P(2), 'Cys'], [[1250, 650], 'Pro'], [[1410, 600], 'Leu'], [[1570, 650], 'Gly']];
                          const bonds: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]];
                          const a = (i: number) => cl(mp * 11 - i);
                          return (
                            <g>
                              {bonds.map(([x, y], k) => (
                                <line key={k} x1={nodes[x][0][0]} y1={nodes[x][0][1]} x2={nodes[y][0][0]} y2={nodes[y][0][1]} stroke={C.gold} strokeWidth={4} opacity={a(y)} />
                              ))}
                              {/* S–S 結合（1番目と6番目のシステインをつなぐ） */}
                              <g opacity={a(9)}>
                                <line x1={nodes[0][0][0] + 6} y1={nodes[0][0][1]} x2={nodes[5][0][0] + 6} y2={nodes[5][0][1]} stroke={C.goldHi} strokeWidth={3} />
                                <line x1={nodes[0][0][0] - 6} y1={nodes[0][0][1]} x2={nodes[5][0][0] - 6} y2={nodes[5][0][1]} stroke={C.goldHi} strokeWidth={3} />
                                <rect x={nodes[0][0][0] - 38} y={(nodes[0][0][1] + nodes[5][0][1]) / 2 - 24} width={76} height={48} rx={8} fill="rgba(10,14,28,0.95)" stroke={C.goldHi} strokeWidth={2} />
                                <text x={nodes[0][0][0]} y={(nodes[0][0][1] + nodes[5][0][1]) / 2 + 10} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.goldHi}>S–S</text>
                              </g>
                              {nodes.map(([p, nm], i) => (
                                <g key={i} opacity={a(i)}>
                                  <circle cx={p[0]} cy={p[1]} r={46} fill="rgba(20,24,40,0.95)" stroke={C.goldHi} strokeWidth={3} />
                                  <text x={p[0]} y={p[1] + 10} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.ink}>{nm}</text>
                                </g>
                              ))}
                              <text x={nodes[8][0][0]} y={nodes[8][0][1] + 82} textAnchor="middle" fontFamily={SANS} fontSize={26} fill={C.dim} opacity={a(9)}>–NH₂</text>
                              <text x={960} y={175} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.goldHi} opacity={a(10)}>
                                {[['C', '43'], ['H', '66'], ['N', '12'], ['O', '12'], ['S', '2']].map(([e, n], k) => (
                                  <React.Fragment key={k}><tspan>{e}</tspan><tspan fontSize={28} dy={10}>{n}</tspan><tspan dy={-10}>{'\u200a'}</tspan></React.Fragment>
                                ))}
                              </text>
                            </g>
                          );
                        })()}
                      </svg>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: SERIF, fontSize: 64, color: C.goldHi, textShadow: `0 0 20px ${C.gold}`, opacity: mp}}>オキシトシン</div>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 850, textAlign: 'center', fontFamily: SANS, fontSize: 32, color: C.dim, letterSpacing: 6, opacity: mp}}>絆の物質</div>
                    </div>
                  )}
                  {exp > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: exp * (1 - face)}}>
                      <RecordCard t={t} t0={S('o7') + 0.2} no="09" x={110} y={170} width={520} rows={[['年', '2012'], ['種類', '実験'], ['対象', '健康な男性'], ['人数', '86人']]} />
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {[['恋人がいる男性', 420, true, S('o9')], ['独身の男性', 760, false, S('o10')]].map(([lab, y, shift, t0]) => {
                          const a = ramp(t, (t0 as number) - 0.6, (t0 as number) - 0.1);
                          const walk = ramp(t, (t0 as number) - 0.1, (t0 as number) + 1.6);
                          const stopPl = 1180, stopOx = shift ? 1050 : 1180;
                          const xm = 780 + (stopOx - 780) * walk;
                          return (
                            <g key={lab as string} opacity={a}>
                              <text x={720} y={(y as number) + 70} fontFamily={SERIF} fontSize={40} fill={shift ? C.crimsonHi : C.ink}>{lab as string}</text>
                              <line x1={720} x2={1760} y1={(y as number) + 10} y2={(y as number) + 10} stroke="rgba(255,245,230,0.3)" strokeWidth={2} />
                              <Walker t={t} x={xm} y={(y as number)} s={0.72} color="rgba(217,179,106,0.9)" still={walk >= 1} />
                              <Walker t={t} x={1600} y={(y as number)} s={0.72} color="rgba(255,122,168,0.9)" female dir={-1} still />
                              <line x1={stopPl} x2={stopPl} y1={(y as number) - 140} y2={(y as number) + 20} stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" />
                              <text x={stopPl} y={(y as number) - 150} textAnchor="middle" fontFamily={SANS} fontSize={24} fill={C.dim}>偽薬のとき</text>
                              {shift ? (
                                <g opacity={ramp(t, (t0 as number) + 1.4, (t0 as number) + 2)}>
                                  <path d={`M${stopOx + 10},${(y as number) - 170} L${stopPl - 10},${(y as number) - 170}`} stroke={C.key} strokeWidth={4} />
                                  <text x={(stopOx + stopPl) / 2} y={(y as number) - 186} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.key}>10〜15cm 遠く</text>
                                </g>
                              ) : (
                                <text x={1180} y={(y as number) - 170} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.ink} opacity={ramp(t, (t0 as number) + 1.4, (t0 as number) + 2)}>変わらない</text>
                              )}
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  )}
                  {face > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: face * fadeWin(t, S('o11') - 0.3, E('o11') + 0.6, 0.4)}}>
                      <RecordCard t={t} t0={S('o11')} no="10" x={110} y={220} width={520} rows={[['年', '2013'], ['種類', '脳の実験'], ['対象', '恋人のいる男性'], ['人数', '20人']]} />
                      {[['知り合いの女性の顔', 0.42, 'rgba(243,236,224,0.6)', 0], ['恋人の顔', 0.9, C.crimsonHi, 1]].map(([lab, v, col, k]) => {
                        const p = ramp(t, S('o11') + 1 + (k as number) * 0.6, S('o11') + 2.6 + (k as number) * 0.6);
                        return (
                          <div key={lab as string} style={{position: 'absolute', left: 820 + (k as number) * 480, top: 260, width: 380, textAlign: 'center'}}>
                            <svg width={380} height={420} viewBox="-190 -210 380 420">
                              <circle r={120} fill="rgba(20,26,48,0.8)" stroke={C.gold} strokeWidth={2} />
                              <circle cy={-30} r={44} fill={col as string} opacity={0.8} />
                              <path d="M-80,90 Q0,0 80,90" fill={col as string} opacity={0.8} />
                              <rect x={-120} y={160} width={240 * (v as number) * p} height={26} rx={13} fill={col as string} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
                              <rect x={-120} y={160} width={240} height={26} rx={13} fill="none" stroke="rgba(255,245,230,0.4)" />
                            </svg>
                            <div style={{fontFamily: SERIF, fontSize: 38, color: C.ink, marginTop: -6}}>{lab as string}</div>
                          </div>
                        );
                      })}
                      <div style={{position: 'absolute', left: 820, width: 860, top: 780, textAlign: 'center', fontFamily: SANS, fontSize: 32, letterSpacing: 6, color: C.gold}}>報酬系の反応</div>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* o12〜o15：綱引き */}
      {show(gO3) > 0 && (
        <AbsoluteFill style={{opacity: show(gO3)}}>
          <Drift t={t} a={gO3[0]} b={gO3[1]} dim={telOf('o12')}>
            {(() => {
              const k = Math.sin(t * 1.3) * 60 + Math.sin(t * 3.1) * 14;
              const l = ramp(t, S('o13') - 0.2, S('o13') + 0.5), r = ramp(t, S('o14') - 0.2, S('o14') + 0.5);
              return (
                <svg width={W} height={H} style={{position: 'absolute'}}>
                  <path d={`M260,560 Q${960 + k},${600 + Math.sin(t * 2) * 10} 1660,560`} stroke={C.ink} strokeWidth={10} fill="none" opacity={0.8} />
                  <circle cx={960 + k} cy={585} r={22} fill={C.key} style={{filter: `drop-shadow(0 0 14px ${C.key})`}} />
                  <line x1={960} x2={960} y1={430} y2={740} stroke={C.gold} strokeWidth={2} strokeDasharray="8 8" opacity={0.6} />
                  <g opacity={l}>
                    <circle cx={260} cy={560} r={110 + 6 * Math.sin(t * 2.4)} fill="rgba(255,59,85,0.18)" stroke={C.crimsonHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 20px ${C.crimson})`}} />
                    <text x={260} y={545} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.crimsonHi}>ドーパミン</text>
                    <text x={260} y={592} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.crimsonHi}>の回路</text>
                    <text x={260} y={740} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.ink}>新しい相手へ</text>
                  </g>
                  <g opacity={r}>
                    <circle cx={1660} cy={560} r={110 + 6 * Math.sin(t * 2.4 + 2)} fill="rgba(217,179,106,0.18)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 20px ${C.gold})`}} />
                    <text x={1660} y={545} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.goldHi}>絆の</text>
                    <text x={1660} y={592} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.goldHi}>回路</text>
                    <text x={1660} y={740} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.ink}>今の相手へ</text>
                  </g>
                </svg>
              );
            })()}
          </Drift>
          <Tel id="o12" />
        </AbsoluteFill>
      )}

      {/* o16〜o21：セブ市の追跡調査（父親になると男性ホルモンが下がる） */}
      {show(gO4) > 0 && (
        <AbsoluteFill style={{opacity: show(gO4)}}>
          <Drift t={t} a={gO4[0]} b={gO4[1]} dim={telOf('o21')}>
            <RecordCard t={t} t0={S('o17')} no="11" x={110} y={200} width={560} rows={[['国', 'フィリピン'], ['場所', 'セブ市'], ['対象', '独身・平均21歳'], ['人数', '465人'], ['期間', '4年半']]} />
            {(() => {
              const t0 = S('o18'), t1 = S('o19');
              const rows: [string, number, number][] = [['朝の値', 26, 12], ['夜の値', 34, 14]];
              return (
                <svg width={W} height={H} style={{position: 'absolute'}}>
                  <text x={1260} y={160} textAnchor="middle" fontFamily={SANS} fontSize={32} letterSpacing={6} fill={C.gold}>テストステロンの下がり方</text>
                  {rows.map(([lab, fa, si], k) => {
                    const pf = ramp(t, t0 + 0.6 + k * 1.2, t0 + 2 + k * 1.2), ps = ramp(t, t1 + 0.2 + k * 0.9, t1 + 1.4 + k * 0.9);
                    const x0 = 820 + k * 460;
                    return (
                      <g key={lab}>
                        <text x={x0 + 160} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.ink}>{lab}</text>
                        {[['父親になった', fa, pf, C.crimsonHi], ['独身のまま', si, ps, 'rgba(243,236,224,0.7)']].map(([nm, v, p, col], j) => {
                          const hgt = 10 * (v as number) * (p as number);
                          return (
                            <g key={j}>
                              <rect x={x0 + j * 190} y={360} width={130} height={hgt} rx={8} fill={col as string} opacity={0.85} style={{filter: `drop-shadow(0 0 12px ${col})`}} />
                              <path d={`M${x0 + j * 190 + 65},${370 + hgt} l0,18 m-14,-14 l14,14 l14,-14`} stroke={col as string} strokeWidth={4} fill="none" opacity={p as number} />
                              <text x={x0 + j * 190 + 65} y={460 + 10 * (v as number)} textAnchor="middle" fontFamily={SERIF} fontSize={58} fill={col as string} opacity={p as number}>−{Math.round((v as number) * (p as number))}%</text>
                              <text x={x0 + j * 190 + 65} y={335} textAnchor="middle" fontFamily={SERIF} fontSize={28} fill={C.ink}>{nm as string}</text>
                            </g>
                          );
                        })}
                      </g>
                    );
                  })}
                  <g opacity={ramp(t, S('o20') - 0.2, S('o20') + 0.5)}>
                    <rect x={130} y={740} width={560} height={150} rx={14} fill="rgba(20,26,48,0.85)" stroke={C.gold} strokeWidth={2} />
                    <text x={410} y={802} textAnchor="middle" fontFamily={SERIF} fontSize={36} fill={C.ink}>1日3時間以上、子どもの世話</text>
                    <text x={410} y={858} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.key}>→ さらに低い</text>
                  </g>
                </svg>
              );
            })()}
          </Drift>
          <Tel id="o21" />
        </AbsoluteFill>
      )}

      {/* o22〜o25：例外（縛られない関係を強く望む男性） */}
      {show(gO5) > 0 && (
        <AbsoluteFill style={{opacity: show(gO5)}}>
          <Drift t={t} a={gO5[0]} b={gO5[1]} dim={telOf('o24')}>
            <Caption text="テストステロンの高さ（数字ではなく、比べた結果）" o={1} y={170} />
            {(() => {
              const p = ramp(t, S('o23') + 1.2, S('o23') + 3.2);
              const cols: [string, number, string][] = [['独身の男性', 0.78, 'rgba(243,236,224,0.75)'], ['相手がいて\n縛られない関係を\n強く望む男性', 0.78, C.crimsonHi], ['相手がいる\nほかの男性', 0.5, C.goldHi]];
              return (
                <svg width={W} height={H} style={{position: 'absolute'}}>
                  {cols.map(([nm, v, col], i) => {
                    const a = ramp(t, S('o23') + 0.3 + i * 0.4, S('o23') + 0.8 + i * 0.4);
                    const hgt = 420 * v * p;
                    return (
                      <g key={i} opacity={a}>
                        <rect x={520 + i * 340} y={740 - hgt} width={170} height={hgt} rx={10} fill={col} opacity={0.8} style={{filter: `drop-shadow(0 0 14px ${col})`}} />
                        {nm.split('\n').map((s, q) => (
                          <text key={q} x={605 + i * 340} y={800 + q * 42} textAnchor="middle" fontFamily={SERIF} fontSize={34} fill={C.ink}>{s}</text>
                        ))}
                      </g>
                    );
                  })}
                  <line x1={480} x2={1500} y1={740} y2={740} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                  <path d={`M520,${740 - 420 * 0.78 * p} L1030,${740 - 420 * 0.78 * p}`} stroke={C.key} strokeWidth={3} strokeDasharray="10 8" opacity={ramp(t, S('o23') + 3, S('o23') + 3.6)} />
                  <text x={775} y={720 - 420 * 0.78 * p - 20} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.key} opacity={ramp(t, S('o23') + 3.2, S('o23') + 3.8)}>同じくらい</text>
                </svg>
              );
            })()}
          </Drift>
          <Tel id="o24" />
        </AbsoluteFill>
      )}

      {/* o26〜o30：遺伝子の3つの研究 */}
      {show(gO6) > 0 && (
        <AbsoluteFill style={{opacity: show(gO6)}}>
          <Drift t={t} a={gO6[0]} b={gO6[1]}>
            {(() => {
              const sw = fadeWin(t, S('o27') - 0.4, E('o27') + 0.4, 0.4);
              const us = fadeWin(t, S('o28') - 0.3, E('o29') + 0.4, 0.4);
              const fi = ramp(t, S('o30') - 0.3, S('o30') + 0.3);
              return (
                <>
                  {sw > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: sw}}>
                      <RecordCard t={t} t0={S('o27')} no="12" x={110} y={220} width={560} rows={[['国', 'スウェーデン'], ['対象', '双子と配偶者'], ['人数', '552組'], ['遺伝子', 'バソプレシン']]} />
                      <div style={{position: 'absolute', left: 840, top: 76, width: 900, textAlign: 'center', fontFamily: SANS, fontSize: 30, letterSpacing: 4, color: C.gold}}>この1年に結婚の危機を経験した男性</div>
                      <Cylinder t={t} t0={S('o27') + 2.2} pct={15} color="g" label="型を持たない" x={980} y={270} />
                      <Cylinder t={t} t0={S('o27') + 3.6} pct={34} color="r" label="型を2つ持つ" x={1440} y={270} />
                    </div>
                  )}
                  {us > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: us}}>
                      <RecordCard t={t} t0={S('o28')} no="13" x={110} y={220} width={560} rows={[['国', 'アメリカ'], ['対象', '大学の若者'], ['人数', '181人'], ['遺伝子', 'ドーパミン受容体']]} />
                      <div style={{position: 'absolute', left: 840, top: 76, width: 900, textAlign: 'center', fontFamily: SANS, fontSize: 30, letterSpacing: 4, color: C.gold}}>一夜限りの関係を持った経験</div>
                      <Cylinder t={t} t0={S('o28') + 3.2} pct={45} color="r" label="長い型を持つ" x={980} y={270} />
                      <Cylinder t={t} t0={S('o29') + 0.2} pct={24} color="g" label="持たない" x={1440} y={270} />
                    </div>
                  )}
                  {fi > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: fi}}>
                      <RecordCard t={t} t0={S('o30')} no="14" x={110} y={220} width={560} rows={[['国', 'フィンランド'], ['対象', '双子とその兄弟'], ['人数', '7,378人'], ['内容', '1年間の浮気']]} />
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {(() => {
                          const p = ramp(t, S('o30') + 2.4, S('o30') + 4.4) * 0.62;
                          const R = 220, cx = 1290, cy = 560;
                          const a = p * Math.PI * 2 - Math.PI / 2;
                          const large = p > 0.5 ? 1 : 0;
                          return (
                            <g>
                              <circle cx={cx} cy={cy} r={R} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                              {p > 0.001 && <path d={`M${cx},${cy} L${cx},${cy - R} A${R},${R} 0 ${large} 1 ${cx + R * Math.cos(a)},${cy + R * Math.sin(a)} Z`} fill={C.crimsonHi} opacity={0.85} style={{filter: `drop-shadow(0 0 16px ${C.crimson})`}} />}
                              <text x={cx} y={cy + 30} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill={C.ink}>約{Math.round(p * 100)}%</text>
                              <text x={cx} y={cy + R + 70} textAnchor="middle" fontFamily={SERIF} fontSize={36} fill={C.ink}>男性の違いのうち、遺伝で説明できる割合</text>
                            </g>
                          );
                        })()}
                      </svg>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* o31〜o34：念押し */}
      {show(gO7) > 0 && (
        <AbsoluteFill style={{opacity: show(gO7)}}>
          <Drift t={t} a={gO7[0]} b={gO7[1]} dim={telOf('o33')}>
            <svg width={W} height={H} style={{position: 'absolute'}}>
              {/* 綱引きの綱と、それを引く力を少し変えるだけの遺伝子（小さな重り） */}
              <path d={`M300,600 Q${960 + Math.sin(t * 1.1) * 40},630 1620,600`} stroke={C.ink} strokeWidth={8} fill="none" opacity={0.7} />
              <circle cx={960 + Math.sin(t * 1.1) * 40} cy={615} r={18} fill={C.key} />
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${500 + i * 120},${640 + Math.sin(t * 2 + i) * 6})`} opacity={ramp(t, S('o34') + i * 0.3, S('o34') + 0.5 + i * 0.3)}>
                  <rect x={-24} y={0} width={48} height={40} rx={6} fill={C.gold} opacity={0.7} />
                </g>
              ))}
            </svg>
            <WordCard x={460} y={260} w={1000} h={130} text="この遺伝子の型で、一人一人の行動は予測できない" o={ramp(t, S('o32') - 0.2, S('o32') + 0.5)} size={46} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: SERIF, fontSize: 56, color: C.ink, opacity: ramp(t, S('o34') + 2, S('o34') + 2.8)}}>
              どちらに歩くかを決めるのは、<span style={{color: C.key}}>遺伝子ではない</span>
            </div>
          </Drift>
          <Tel id="o33" />
        </AbsoluteFill>
      )}

      <ChapterCard t={t} a={S('c8') - 0.3} b={E('c8') + 0.2} no="第8章" title="女性は、どこからを浮気と呼ぶか" />

      {/* y1〜y5：リビングのテーブルで光るスマホ */}
      {show(gY1) > 0 && (
        <AbsoluteFill style={{opacity: show(gY1)}}>
          <Drift t={t} a={gY1[0]} b={gY1[1]} dim={telOf('y2')}>
            {(() => {
              const ping = ramp(t, S('y5') + 2.4, S('y5') + 2.8);
              const freeze = ramp(t, S('y5') + 3.2, E('y5') + 0.4);
              return (
                <>
                  <svg width={W} height={H} style={{position: 'absolute'}}>
                    {/* ソファ・テーブル・二人（夫は座る、妻は立って見る） */}
                    <rect x={260} y={560} width={720} height={200} rx={40} fill="#1a1426" stroke="rgba(217,179,106,0.3)" strokeWidth={2} />
                    <rect x={240} y={500} width={80} height={260} rx={30} fill="#1a1426" />
                    <rect x={920} y={500} width={80} height={260} rx={30} fill="#1a1426" />
                    <Pict t={t} x={560} y={600} s={1.7} color="rgba(217,179,106,0.75)" />
                    <Walker t={t} x={1500} y={900} s={1.3} color="rgba(255,122,168,0.75)" female dir={-1} still />
                    <rect x={1040} y={760} width={520} height={24} rx={8} fill="#2a2238" />
                    <rect x={1080} y={784} width={20} height={120} fill="#2a2238" />
                    <rect x={1500} y={784} width={20} height={120} fill="#2a2238" />
                    <g transform="translate(1290,742)">
                      <rect x={-46} y={-14} width={92} height={18} rx={4} fill="#0b0e18" stroke={ping ? BLUE : 'rgba(255,245,230,0.3)'} strokeWidth={2} />
                      <rect x={-40} y={-11} width={80} height={12} rx={3} fill={BLUE} opacity={ping * (0.6 + 0.4 * Math.sin(t * 8))} style={{filter: `drop-shadow(0 0 16px ${BLUE})`}} />
                    </g>
                    {ping > 0 && (
                      <g transform={`translate(1210,${620 - 20 * ping})`} opacity={ping}>
                        <rect x={0} y={0} width={180} height={70} rx={16} fill="rgba(127,216,255,0.9)" />
                        <circle cx={34} cy={35} r={18} fill="#0b0e18" />
                        <rect x={64} y={22} width={96} height={10} rx={5} fill="#0b0e18" opacity={0.6} />
                        <rect x={64} y={42} width={70} height={10} rx={5} fill="#0b0e18" opacity={0.4} />
                      </g>
                    )}
                  </svg>
                  {['「ただ飲んだだけ」', '「体は何もない」'].map((s, i) => (
                    <div key={s} style={{position: 'absolute', left: 280 + i * 360, top: 300 - i * 40, fontFamily: SERIF, fontSize: 48, color: C.goldHi, opacity: fadeWin(t, S('y4') + i * 1.0, E('y5') - 2, 0.4)}}>{s}</div>
                  ))}
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(127,216,255,0.0) 30%, rgba(127,216,255,0.28) 100%)', opacity: freeze}} />
                </>
              );
            })()}
          </Drift>
          <Tel id="y2" />
        </AbsoluteFill>
      )}

      {/* y6〜y10：2,000人の調査 */}
      {show(gY2) > 0 && (
        <AbsoluteFill style={{opacity: show(gY2)}}>
          <Drift t={t} a={gY2[0]} b={gY2[1]} dim={telOf('y10')}>
            <RecordCard t={t} t0={S('y7')} no="15" x={110} y={220} width={560} rows={[['年', '2023'], ['種類', '民間調査'], ['対象', '20〜59歳の男女'], ['人数', '2,000人']]} />
            {(() => {
              const a1 = ramp(t, S('y8') - 0.2, S('y8') + 0.3);
              const a2 = ramp(t, S('y10') - 0.2, S('y10') + 0.3);
              return (
                <>
                  <div style={{position: 'absolute', left: 760, top: 120, fontFamily: SERIF, fontSize: 44, color: C.goldHi, opacity: a1}}>性風俗に行くのは浮気</div>
                  <HBar t={t} t0={S('y8') + 2.0} label="男性" pct={40} color={C.goldHi} y={190} x={760} w={640} size={32} />
                  <HBar t={t} t0={S('y8') + 3.0} label="女性" pct={47} color={PINK} y={310} x={760} w={640} size={32} />
                  <div style={{opacity: a2}}>
                    <div style={{position: 'absolute', left: 760, top: 500, fontFamily: SERIF, fontSize: 44, color: C.crimsonHi}}>「気持ちが動いたら浮気」</div>
                    <HBar t={t} t0={S('y10') + 0.4} label="男性" pct={39} color={C.goldHi} y={570} x={760} w={640} size={32} />
                    <HBar t={t} t0={S('y10') + 1.6} label="女性" pct={71} color={C.crimsonHi} y={690} x={760} w={640} size={32} />
                  </div>
                  <div style={{position: 'absolute', left: 760, top: 455, width: 1000, height: 2, background: `linear-gradient(90deg, ${C.gold}, transparent)`, opacity: a1 * a2}} />
                </>
              );
            })()}
          </Drift>
          <Tel id="y10" />
        </AbsoluteFill>
      )}

      {/* y11〜y18：男性が安全だと思った行動 → どれも恋の回路 */}
      {show(gY3) > 0 && (
        <AbsoluteFill style={{opacity: show(gY3)}}>
          <Drift t={t} a={gY3[0]} b={gY3[1]}>
            {(() => {
              const items = [['y12', 'キャバクラで\n「男」として見られる'], ['y13', 'レンタル彼女と\n恋人の時間'], ['y14', '画面の向こうの\n女性とつながる'], ['y15', 'マッチングアプリに\n登録する'], ['y16', 'SNSのDMで\nやり取りする']];
              const link = ramp(t, S('y17') - 0.2, S('y17') + 1.2);
              const seven = ramp(t, S('y18') - 0.2, S('y18') + 0.6);
              return (
                <>
                  <Caption text="男性が「安全だ」と思った行動" o={ramp(t, S('y11') - 0.3, S('y11') + 0.4)} y={110} />
                  {items.map(([id, s], i) => (
                    <WordCard key={id} x={60 + i * 356} y={200} w={340} h={150} text={s} size={29} o={ramp(t, S(id) - 0.2, S(id) + 0.4)} />
                  ))}
                  <svg width={W} height={H} style={{position: 'absolute'}}>
                    {items.map((_, i) => (
                      <path key={i} d={`M${230 + i * 356},360 Q${230 + i * 356},520 960,600`} stroke={C.crimsonHi} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - link} opacity={0.8} />
                    ))}
                    <g transform={`translate(960,660) scale(${1 + 0.05 * Math.sin(t * 3)})`} opacity={link}>
                      <path d="M0,40 C-110,-40 -70,-130 0,-80 C70,-130 110,-40 0,40 Z" fill="rgba(255,59,85,0.35)" stroke={C.crimsonHi} strokeWidth={5} style={{filter: `drop-shadow(0 0 20px ${C.crimson})`}} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center', fontFamily: SERIF, fontSize: 56, color: C.ink, opacity: link}}>
                    どれも<span style={{color: C.crimsonHi}}>恋の回路</span>＝気持ちを動かす行動
                  </div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: SERIF, fontSize: 48, color: C.goldHi, opacity: seven}}>女性の7割は「気持ちが動いたら浮気」</div>
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* y19〜y21：2026年の調査（アプリ・DM） */}
      {show(gY4) > 0 && (
        <AbsoluteFill style={{opacity: show(gY4)}}>
          <Drift t={t} a={gY4[0]} b={gY4[1]} dim={telOf('y21')}>
            <RecordCard t={t} t0={S('y19')} no="16" x={110} y={220} width={560} rows={[['年', '2026'], ['種類', '民間調査'], ['対象', '30〜60代の既婚者'], ['人数', '1,004人']]} />
            <div style={{position: 'absolute', left: 840, top: 76, width: 900, textAlign: 'center', fontFamily: SANS, fontSize: 30, letterSpacing: 4, color: C.gold}}>「不倫にあたる」と答えた割合</div>
            <Cylinder t={t} t0={S('y19') + 3.0} pct={74} color="r" label="アプリ登録" x={980} y={270} />
            <Cylinder t={t} t0={S('y20') + 2.0} pct={72} color="r" label="やり取り" x={1440} y={270} />
          </Drift>
          <Tel id="y21" />
        </AbsoluteFill>
      )}

      {/* y22：7割。多いと感じますか、少ないと感じますか（台本 v10 で追加） */}
      {(() => {
        const o = fadeWin(t, S('y22') - 0.4, E('y22') + 0.8, 0.5);
        if (o <= 0) return null;
        return (
          <AbsoluteFill style={{opacity: o}}>
            <Drift t={t} a={S('y22') - 0.4} b={E('y22') + 0.8}>
              <svg width={W} height={H} style={{position: 'absolute'}}>
                {Array.from({length: 10}, (_, i) => {
                  const lit = i < 7 ? ramp(t, S('y22') + i * 0.12, S('y22') + 0.5 + i * 0.12) : 0;
                  const x = 420 + i * 120, y0 = 330, hh = 300;
                  return (
                    <g key={i}>
                      <rect x={x} y={y0 + hh * (1 - 0.85 * lit)} width={70} height={hh * 0.85 * lit} rx={10} fill={C.crimsonHi} opacity={0.9} style={{filter: lit ? `drop-shadow(0 0 12px ${C.crimson})` : undefined}} />
                      <rect x={x} y={y0} width={70} height={hh} rx={12} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                    </g>
                  );
                })}
              </svg>
              <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: SERIF, fontSize: 120, color: C.crimsonHi, textShadow: `0 0 30px ${C.crimson}`}}>7割</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: SERIF, fontSize: 72, color: C.ink, opacity: ramp(t, S('y22') + 1.0, S('y22') + 1.6)}}>
                <span style={{color: C.goldHi}}>多い</span>と感じますか。<span style={{color: C.goldHi}}>少ない</span>と感じますか。
              </div>
            </Drift>
          </AbsoluteFill>
        );
      })()}

      {/* y23〜y30：体の浮気か、心の浮気か（1992→2002→2023） */}
      {show(gY5) > 0 && (
        <AbsoluteFill style={{opacity: show(gY5)}}>
          <Drift t={t} a={gY5[0]} b={gY5[1]}>
            {(() => {
              const s1 = fadeWin(t, S('y24') - 0.3, E('y27') + 0.3, 0.4);
              const s2 = fadeWin(t, S('y28') - 0.3, E('y28') + 0.3, 0.4);
              const s3 = ramp(t, S('y29') - 0.3, S('y29') + 0.3);
              return (
                <>
                  {s1 > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: s1}}>
                      <RecordCard t={t} t0={S('y24')} no="17" x={110} y={220} width={560} rows={[['年', '1992'], ['種類', '二択の質問'], ['対象', 'アメリカの大学生'], ['問い', 'どちらがつらいか']]} />
                      <div style={{position: 'absolute', left: 840, top: 76, width: 900, textAlign: 'center', fontFamily: SANS, fontSize: 30, letterSpacing: 4, color: C.gold}}>体の浮気のほうがつらい</div>
                      <Cylinder t={t} t0={S('y25') + 0.4} pct={60} color="g" label="男子学生" x={980} y={270} />
                      <Cylinder t={t} t0={S('y25') + 1.8} pct={17} color="r" label="女子学生" x={1440} y={270} />
                      <div style={{position: 'absolute', left: 130, top: 720, width: 560, textAlign: 'center', fontFamily: SERIF, fontSize: 60, color: C.ink, opacity: ramp(t, S('y26') - 0.2, S('y26') + 0.4)}}>「女は心、男は体」</div>
                    </div>
                  )}
                  {s2 > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: s2}}>
                      <RecordCard t={t} t0={S('y28')} no="18" x={110} y={220} width={560} rows={[['年', '2002'], ['種類', '点数で答える'], ['結果', '男女の差が消えた']]} />
                      {(() => {
                        const p = ramp(t, S('y28') + 3, S('y28') + 4.6);
                        return (
                          <svg width={W} height={H} style={{position: 'absolute'}}>
                            <text x={1290} y={200} textAnchor="middle" fontFamily={SANS} fontSize={30} letterSpacing={4} fill={C.gold}>体の浮気への嫉妬（点数）</text>
                            {[['男性', C.goldHi], ['女性', PINK]].map(([nm, col], i) => (
                              <g key={nm}>
                                <rect x={1040 + i * 320} y={760 - 380 * p} width={170} height={380 * p} rx={10} fill={col} opacity={0.8} style={{filter: `drop-shadow(0 0 14px ${col})`}} />
                                <text x={1125 + i * 320} y={820} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.ink}>{nm}</text>
                              </g>
                            ))}
                            <line x1={1000} x2={1580} y1={760} y2={760} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                            <text x={1290} y={360 - 0} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.key} opacity={ramp(t, S('y28') + 4.6, S('y28') + 5.2)}>どちらも、体の浮気に強く嫉妬</text>
                          </svg>
                        );
                      })()}
                    </div>
                  )}
                  {s3 > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: s3}}>
                      <RecordCard t={t} t0={S('y29')} no="19" x={110} y={220} width={560} rows={[['年', '2023'], ['国', '日本'], ['対象', '恋人がいる大学生'], ['問い', 'どちらがつらいか']]} />
                      <Cylinder t={t} t0={S('y29') + 2.4} pct={47} color="r" label="女性" x={980} y={270} />
                      <Cylinder t={t} t0={S('y30') + 0.2} pct={48} color="g" label="男性" x={1440} y={270} />
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* y31〜y34：男性の脳は切り分ける、女性の側は切り分けない */}
      {show(gY6) > 0 && (
        <AbsoluteFill style={{opacity: show(gY6)}}>
          <Drift t={t} a={gY6[0]} b={gY6[1]} dim={telOf('y34')}>
            {(() => {
              const a1 = ramp(t, S('y32') - 0.2, S('y32') + 0.5), a2 = ramp(t, S('y33') - 0.2, S('y33') + 0.5), a3 = ramp(t, S('y34') - 0.2, S('y34') + 0.6);
              const gap = 60 * (1 - a3 * 0) ;
              return (
                <svg width={W} height={H} style={{position: 'absolute'}}>
                  <text x={520} y={230} textAnchor="middle" fontFamily={SANS} fontSize={34} letterSpacing={8} fill={C.gold}>男性の脳</text>
                  <text x={1400} y={230} textAnchor="middle" fontFamily={SANS} fontSize={34} letterSpacing={8} fill={C.gold} opacity={a3}>女性の側</text>
                  <g transform={`translate(520,560)`}>
                    <g transform={`translate(${-gap},0)`} opacity={a1}>
                      <path d="M-10,-200 A200,200 0 0 0 -10,200 Z" fill="rgba(255,59,85,0.3)" stroke={C.crimsonHi} strokeWidth={4} />
                      <text x={-110} y={16} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill={C.crimsonHi}>体</text>
                    </g>
                    <g transform={`translate(${gap},0)`} opacity={a2}>
                      <path d="M10,-200 A200,200 0 0 1 10,200 Z" fill="rgba(255,122,168,0.3)" stroke={PINK} strokeWidth={4} />
                      <text x={110} y={16} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill={PINK}>心</text>
                    </g>
                  </g>
                  <g transform={`translate(1400,560) scale(${1 + 0.02 * Math.sin(t * 2)})`} opacity={a3}>
                    <circle r={200} fill="rgba(217,179,106,0.18)" stroke={C.goldHi} strokeWidth={5} style={{filter: `drop-shadow(0 0 18px ${C.gold})`}} />
                    <text x={0} y={-10} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill={C.goldHi}>体も心も</text>
                    <text x={0} y={60} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill={C.goldHi}>浮気</text>
                  </g>
                </svg>
              );
            })()}
          </Drift>
          <Tel id="y34" />
        </AbsoluteFill>
      )}

      <ChapterCard t={t} a={S('c9') - 0.3} b={E('c9') + 0.2} no="第9章　結論" title="あなたが本当に欲しいものは何か" />

      {/* z1〜z9：5つの欲求のびんと、その裏の仕組み */}
      {show(gZ1) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ1)}}>
          <Drift t={t} a={gZ1[0]} b={gZ1[1]}>
            <div style={{position: 'absolute', left: 140, right: 140, top: 640, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
            {NEEDS.map((n, i) => {
              const id = `z${4 + i}`;
              const lit = ramp(t, S(id) - 0.15, S(id) + 0.4);
              const root = ramp(t, S('z9') + 1.0 + i * 0.9, S('z9') + 1.5 + i * 0.9);
              return (
                <React.Fragment key={i}>
                  <Bottle t={t} x={360 + i * 300} y={270} s={0.9} fill={0.82} color={n.color} label={n.label} num={n.short} glow={0.5 + 1.2 * lit} o={0.45 + 0.55 * lit} />
                  <div style={{position: 'absolute', left: 360 + i * 300 - 140, top: 820, width: 280, textAlign: 'center', fontFamily: SERIFB, fontSize: 32, color: n.color, opacity: root}}>{n.root}</div>
                </React.Fragment>
              );
            })}
          </Drift>
        </AbsoluteFill>
      )}

      {/* z10〜z16：あなたが欲しいのは、どれか */}
      {show(gZ2) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ2)}}>
          <Drift t={t} a={gZ2[0]} b={gZ2[1]} dim={telOf('z16')}>
            <div style={{position: 'absolute', left: 140, right: 140, top: 640, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
            {NEEDS.map((n, i) => {
              const id = `z${11 + i}`;
              const on = fadeWin(t, S(id) - 0.15, E(id) + 0.35, 0.2);
              return <Bottle key={i} t={t} x={360 + i * 300} y={270 - 30 * on} s={0.9 + 0.08 * on} fill={0.82} color={n.color} label={n.label} num={on > 0.3 ? '？' : n.short} glow={0.4 + 1.6 * on} o={0.35 + 0.65 * on} />;
            })}
            <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: SERIF, fontSize: 54, color: C.ink, opacity: ramp(t, S('z10') + 1, S('z10') + 1.8)}}>
              あなたが本当に欲しいのは、<span style={{color: C.key}}>どれか</span>
            </div>
          </Drift>
          <Tel id="z16" />
        </AbsoluteFill>
      )}

      {/* z17〜z20：夫婦で7分間の新しい課題 */}
      {show(gZ3) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ3)}}>
          <Drift t={t} a={gZ3[0]} b={gZ3[1]} dim={telOf('z17')}>
            <RecordCard t={t} t0={S('z18')} no="20" x={110} y={220} width={560} rows={[['年', '2000'], ['種類', '実験'], ['対象', '夫婦・恋人'], ['時間', '7分間']]} />
            {(() => {
              const sec = ramp(t, S('z18') + 1.5, E('z18')) * 7;
              const res = ramp(t, S('z19') - 0.2, S('z19') + 0.4);
              return (
                <svg width={W} height={H} style={{position: 'absolute'}}>
                  <g opacity={1 - res}>
                    <Walker t={t} x={1090} y={760} s={1.2} color="rgba(217,179,106,0.85)" />
                    <Walker t={t} x={1260} y={760} s={1.05} color="rgba(255,122,168,0.85)" female ph={1} />
                    <g transform="translate(1550,420)">
                      <circle r={110} fill="rgba(20,26,48,0.85)" stroke={C.goldHi} strokeWidth={4} />
                      <path d={`M0,0 L0,-110 A110,110 0 ${sec > 3.5 ? 1 : 0} 1 ${110 * Math.sin((sec / 7) * Math.PI * 2)},${-110 * Math.cos((sec / 7) * Math.PI * 2)} Z`} fill={C.key} opacity={0.7} />
                      <text x={0} y={175} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill={C.ink}>{Math.ceil(sec) || 0}分</text>
                    </g>
                    <text x={1175} y={850} textAnchor="middle" fontFamily={SERIF} fontSize={36} fill={C.ink}>初めての、少し刺激的な課題を二人で</text>
                  </g>
                  <g opacity={res}>
                    <text x={1290} y={260} textAnchor="middle" fontFamily={SANS} fontSize={30} letterSpacing={4} fill={C.gold}>関係の満足度</text>
                    {[['ありふれた課題', 0.45, 'rgba(243,236,224,0.6)'], ['初めての課題', 0.85, C.key]].map(([nm, v, col], i) => {
                      const p = ramp(t, S('z19') + 0.4 + i * 0.6, S('z19') + 1.8 + i * 0.6);
                      return (
                        <g key={i}>
                          <rect x={1040 + i * 320} y={760 - 420 * (v as number) * p} width={170} height={420 * (v as number) * p} rx={10} fill={col as string} opacity={0.85} style={{filter: `drop-shadow(0 0 14px ${col})`}} />
                          <text x={1125 + i * 320} y={820} textAnchor="middle" fontFamily={SERIF} fontSize={36} fill={C.ink}>{nm as string}</text>
                        </g>
                      );
                    })}
                    <line x1={1000} x2={1580} y1={760} y2={760} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <text x={1290} y={930} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.goldHi} opacity={ramp(t, S('z20') - 0.2, S('z20') + 0.5)}>満足度を下げる理由の1つは「退屈」</text>
                  </g>
                </svg>
              );
            })()}
          </Drift>
          <Tel id="z17" />
        </AbsoluteFill>
      )}

      {/* z21〜z22：結婚して平均21年の夫婦の脳 */}
      {show(gZ4) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ4)}}>
          <Drift t={t} a={gZ4[0]} b={gZ4[1]} dim={telOf('z22')}>
            <RecordCard t={t} t0={S('z21')} no="21" x={110} y={220} width={560} rows={[['種類', '脳の実験'], ['対象', '強い恋心が続く人'], ['結婚', '平均21年'], ['人数', '17人']]} />
            <svg width={W} height={H} style={{position: 'absolute'}}>
              {(() => {
                const p = ramp(t, S('z21') + 3, S('z21') + 5);
                return (
                  <g transform="translate(1290,540)">
                    {/* 頭の横顔の輪郭と、ドーパミンを分泌する領域の光 */}
                    <path d="M-170,120 C-230,-40 -150,-230 40,-230 C190,-230 260,-110 240,0 C235,40 260,70 250,95 C240,120 215,115 210,140 C205,175 170,190 130,185 L120,250 L-110,250 C-110,200 -140,170 -170,120 Z" fill="rgba(20,26,48,0.6)" stroke={C.gold} strokeWidth={3} />
                    <circle cx={-10} cy={40} r={30 + 40 * p} fill={C.crimsonHi} opacity={0.25 + 0.5 * p} style={{filter: `blur(${10 + 10 * p}px)`}} />
                    <circle cx={-10} cy={40} r={16} fill={C.crimsonHi} opacity={0.4 + 0.6 * p} />
                    <text x={0} y={330} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.ink}>ドーパミンを分泌する領域が働いた</text>
                    <g transform="translate(-330,-160)" opacity={ramp(t, S('z21') + 2, S('z21') + 2.6)}>
                      <rect x={-70} y={-90} width={140} height={180} rx={8} fill="rgba(243,236,224,0.9)" />
                      <circle cy={-20} r={34} fill="#2a0a10" opacity={0.6} />
                      <path d="M-50,70 Q0,0 50,70" fill="#2a0a10" opacity={0.6} />
                      <text x={0} y={130} textAnchor="middle" fontFamily={SANS} fontSize={26} fill={C.goldHi}>配偶者の写真</text>
                    </g>
                  </g>
                );
              })()}
            </svg>
          </Drift>
          <Tel id="z22" />
        </AbsoluteFill>
      )}

      {/* z23〜z27：存在しない女性を追いかけた男たち → どれを選んでも浮気 */}
      {show(gZ5) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ5)}}>
          <Drift t={t} a={gZ5[0]} b={gZ5[1]} dim={telOf('z27')}>
            {(() => {
              const s1 = fadeWin(t, S('z23') - 0.4, E('z23') + 0.4, 0.4);
              const s2 = ramp(t, S('z24') - 0.2, S('z24') + 0.4);
              return (
                <>
                  {s1 > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: s1}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        <Avatar x={1240} y={500} r={170} bot={ramp(t, S('z23') + 2.4, S('z23') + 4)} t={t} />
                        <Walker t={t} x={520 + (t - S('z23')) * 40} y={820} s={1.3} color="rgba(217,179,106,0.8)" />
                      </svg>
                      <div style={{position: 'absolute', left: 110, top: 200, fontFamily: SERIF, fontSize: 52, color: C.ink}}>
                        2015年　<span style={{color: C.crimsonHi}}>3600万人</span>
                      </div>
                    </div>
                  )}
                  {s2 > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: s2}}>
                      <div style={{position: 'absolute', left: 140, right: 140, top: 640, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
                      {NEEDS.map((n, i) => {
                        const on = i === 0 ? ramp(t, S('z24'), S('z24') + 0.6) : ramp(t, S('z25') + (i - 1) * 0.9, S('z25') + 0.5 + (i - 1) * 0.9);
                        return <Bottle key={i} t={t} x={360 + i * 300} y={270} s={0.9} fill={0.82} color={n.color} label={n.label} num={n.short} glow={0.4 + on} o={0.4 + 0.6 * on} />;
                      })}
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Tel id="z27" />
        </AbsoluteFill>
      )}

      {/* z28〜z30：脳の化学反応と、行動は別 → 恋にも欲にも、化学がある */}
      {show(gZ6) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ6)}}>
          <Drift t={t} a={gZ6[0]} b={gZ6[1]} dim={telOf('z29')}>
            {(() => {
              const fl = fadeWin(t, S('z28') - 0.4, E('z29') + 0.4, 0.5);
              const fm = ramp(t, S('z30') - 0.3, S('z30') + 0.4);
              const p1 = ramp(t, S('z30') - 0.2, S('z30') + 0.4), p2 = ramp(t, S('z30') + 0.2, S('z30') + 0.8), p3 = ramp(t, S('z30') + 0.6, S('z30') + 1.3);
              const glyph = (s: string, p: number, col: string, size = 150) => (
                <span style={{display: 'inline-block', opacity: p, color: col, fontFamily: SERIF, fontSize: size, margin: '0 26px', textShadow: `0 0 40px ${col}`}}>{s}</span>
              );
              return (
                <>
                  {fl > 0 && (
                    <div style={{position: 'absolute', left: 960 - 450, top: 80, opacity: fl * (1 - fm)}}>
                      <Flask t={t} fill={0.55 + 0.1 * Math.sin(t)} swirl={0.6} scale={1.0} />
                    </div>
                  )}
                  {fm > 0 && (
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
                  )}
                </>
              );
            })()}
          </Drift>
          <Tel id="z29" />
        </AbsoluteFill>
      )}

      {/* z31〜最後：エンドカード（チャンネル名・反応式・チャンネル登録・クレジット） */}
      {t >= gEnd[0] && (
        <AbsoluteFill style={{opacity: ramp(t, gEnd[0], gEnd[0] + 0.8), alignItems: 'center', justifyContent: 'center'}}>
          {(() => {
            const pBtn = ramp(t, S('z32') + 0.8, S('z32') + 1.6);
            const press = fadeWin(t, S('z32') + 2.6, S('z32') + 3.4, 0.2);
            return (
              <div style={{textAlign: 'center', marginTop: -40}}>
                <div style={{fontFamily: SERIF, fontSize: 140, color: '#fff', letterSpacing: 14, marginTop: 20, textShadow: '0 0 40px rgba(255,190,120,0.45)'}}>
                  恋と欲の<span style={{color: C.key}}>化学</span>
                </div>
                <div style={{marginTop: 18, fontFamily: SERIF, fontSize: 64, letterSpacing: 6}}>
                  <span style={{color: C.crimsonHi}}>恋</span>
                  <span style={{color: C.ink, margin: '0 20px'}}>＋</span>
                  <span style={{color: C.goldHi}}>欲</span>
                  <span style={{color: C.goldHi, margin: '0 20px'}}>→</span>
                  <span style={{color: C.ink}}>？</span>
                </div>
                <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 22, padding: '22px 56px', borderRadius: 60, background: `linear-gradient(90deg, ${C.crimson}, ${C.crimsonHi})`,
                  boxShadow: `0 0 ${30 + 30 * press}px ${C.crimsonHi}`, opacity: pBtn}}>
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

      <Subs t={t} subs={subs} telops={telops} />
      {/* 最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: ramp(t, duration - 1.2, duration)}} />
    </AbsoluteFill>
  );
};

export const RikutsuPart3: React.FC<Body3Props> = (p) => <Body3 {...p} />;
