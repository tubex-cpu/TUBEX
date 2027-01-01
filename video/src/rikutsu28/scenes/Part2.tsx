// パート2（2001〜2032）「なぜ男は確信し、女は静かにシャッターを下ろすのか」。時刻は clock(2) の L／E／K で台本から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter28';
import {C, Cam, F, Label, P, Telop28, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble28, DinnerStage, Dish, Wine, Face, Foot, HeadView, Person, WOMAN28} from '../cast';

const {L, E, K} = clock(2);
const GOLD = '#ffe2a8', ASH = '#6d7387', COLD = '#8fb0e8', INK = '#1b1420';
const HEART = 'M0 34C-58 -8 -30 -44 0 -18C30 -44 58 -8 0 34z';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const ease = (x: number) => x * x * (3 - 2 * x);
const go = (t: number, a: number, d = 0.5) => out3(lin(t, a, a + d));
/** 足もとの高さ g で立たせる棒人間 */
const Stand: React.FC<{t: number; who: 'm' | 'w'; x: number; g?: number; s?: number; o?: number; ph?: number; col?: string} & Face> = ({g = 840, s = 0.9, ...p}) => <Person {...p} s={s} y={g - 440 * s} />;
const Tx: React.FC<{x: number; y: number; size?: number; fill?: string; o?: number; serif?: boolean; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, size = 40, fill = C.white, o = 1, serif, anchor = 'middle', children}) => <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={size} fill={fill} opacity={o} letterSpacing={1}>{children}</text>;
const Dim: React.FC<{k: number; o?: number}> = ({k, o = 0.78}) => <AbsoluteFill style={{background: '#03050b', opacity: k * o}} />;
const Heart: React.FC<{x: number; y: number; s?: number; o?: number; fill?: string; r?: number}> = ({x, y, s = 1, o = 1, fill = C.rose, r = 0}) => <path d={HEART} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} fill={fill} opacity={o} />;

// 扉：左は朝日を背に確信する男、右はブラインドが静かに下りていく彼女の窓
const S0: React.FC<P> = ({o}) => {
  const t = useT(o), sun = ease(lin(t, 0.4, 3.6)), bl = ease(lin(t, 1.5, 4.7));
  return <AbsoluteFill>
    <Svg>
      <defs><linearGradient id="p2-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2a1c" /><stop offset="1" stopColor="#e09a48" /></linearGradient><clipPath id="p2-wl"><rect x={150} y={250} width={740} height={440} /></clipPath><clipPath id="p2-wr"><rect x={1030} y={250} width={740} height={440} /></clipPath></defs>
      <g clipPath="url(#p2-wl)"><rect x={150} y={250} width={740} height={440} fill="#1a1426" /><rect x={150} y={250} width={740} height={440} fill="url(#p2-dawn)" opacity={0.3 + 0.7 * sun} />
        {Array.from({length: 14}, (_, i) => <path key={i} d="M0 0L-26 -700H26z" fill="#ffe9b8" opacity={0.2 * sun} transform={`translate(520,${mix(860, 540, sun)}) rotate(${i * 25.7 + t * 9})`} />)}
        <circle cx={520} cy={mix(860, 540, sun)} r={225} fill="#e8702e" />
        <Person t={t} who="m" x={500} y={510} s={1.05} col={sun > 0.6 ? GOLD : undefined} arm={1.7 * go(t, 2.0, 0.7)} surprise={Math.max(0, Math.sin(t * 5)) * go(t, 2.2)} /></g>
      <g clipPath="url(#p2-wr)"><rect x={1030} y={250} width={740} height={440} fill="#3b2430" /><circle cx={1630} cy={360} r={210} fill="#ffb65a" opacity={0.28 * (1 - bl)} /><path d="M1610 250V330M1570 370L1590 330H1630L1650 370z" stroke="#c98a3c" strokeWidth={5} fill="#c98a3c" />
        <Person t={t} who="w" x={1360} y={510} s={1.05} look={0.6} arm={0.9} dim={0.5 * bl} />
        {Array.from({length: 13}, (_, i) => { const y = 250 + i * 34 * bl + (bl < 1 ? 0 : 0); return <rect key={i} x={1030} y={y} width={740} height={mix(7, 30, bl)} fill={i % 2 ? '#59607a' : '#6d7590'} stroke="#2b3147" strokeWidth={2} />; })}</g>
      {[150, 1030].map((x) => <rect key={x} x={x} y={250} width={740} height={440} rx={6} fill="none" stroke="#4a2f2c" strokeWidth={16} />)}
    </Svg>
    <Label t={t} at={0.3} y={128} size={72} serif color={C.gold}>PART 2</Label>
    <Label t={t} at={0.9} x={120} y={735} w={800} size={62} serif color={C.cyan}>なぜ男は確信し</Label>
    <Label t={t} at={1.7} x={970} y={742} w={860} size={50} serif>女は静かにシャッターを下ろすのか</Label>
  </AbsoluteFill>;
};

// 2001-2002 彼の席から見た彼女。うれしい反応が1つずつ金貨になって手元に貯まる
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2001', 'とてもよく'), b = K('2002', '目を見て'), c = K('2002', '「そうなん'), d = K('2002', 'リアクション');
  const items: [string, number][] = [['よく笑ってくれた', a], ['目を見て聞いてくれた', b], ['リアクションもいい', d]];
  const lau = io(t, a, E('2001') + 0.4), sp = io(t, c, d, 0.3);
  return <AbsoluteFill>
    <Cam t={t} a={o} b={E('2002')} from={[1.3, -190, 40]} to={[1.48, -215, 60]}><DinnerStage t={t} eaten={0.4} wine={[0.5, 0.4]} man={{nod: 3}} woman={{blush: 0.7 * lau, lid: lau, surprise: lau * Math.max(0, Math.sin(t * 9)), talk: sp * 0.8, nod: (t > b ? Math.max(0, Math.sin(t * 3.6)) * 14 : 0), lean: t > b ? 5 * go(t, b) : 0}} /></Cam>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,6,12,0.94) 24%, rgba(5,6,12,0) 56%)'}} />
    <Svg>{items.map(([s, at], i) => { const k = ease(lin(t, at, at + 0.75)), x = mix(1250, 200, k), y = mix(420, 270 + i * 180, k) - Math.sin(k * Math.PI) * 130, sq = k < 1 ? Math.cos(t * 16) : 1; return t < at ? null : <g key={s}>
      <g transform={`translate(${x},${y}) scale(${Math.max(0.15, Math.abs(sq))},1)`}><circle r={62} fill="#d9a441" /><circle r={48} fill={C.cyan} /><path d={HEART} fill="#d9a441" transform="translate(0,4) scale(0.85)" /></g>
      <Tx x={290} y={288 + i * 180} size={50} anchor="start" o={lin(t, at + 0.6, at + 0.9)} fill={C.cyan}>{s}</Tx></g>; })}</Svg>
    <Bubble28 t={t} at={c} until={E('2002') + 0.3} x={1390} y={150} rows={['そうなんですね、', 'すごいですね']} size={42} tone="rose" />
    <Foot />
  </AbsoluteFill>;
};

// 2003-2004 お礼の手紙が最後の1枚になり、びんが金貨でいっぱいになって「手応え」に
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('2003', '「今日は'), dr = K('2003', '丁寧な'), po = L('2004'), h1 = K('2004', '「今日は'), h2 = K('2004', '「かなり'), full = lin(t, po, h1 + 0.3);
  const e = ease(lin(t, dr, dr + 1)), glow = go(t, h1, 0.8);
  return <AbsoluteFill>
    <Svg>
      <defs><radialGradient id="p2-jg"><stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0} /></radialGradient><clipPath id="p2-jar"><path d="M1150 330H1550V350C1550 390 1620 400 1620 470V780Q1620 830 1570 830H1130Q1080 830 1080 780V470C1080 400 1150 390 1150 350z" /></clipPath></defs>
      <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
      <circle cx={1350} cy={600} r={560 + 16 * Math.sin(t * 3)} fill="url(#p2-jg)" opacity={glow} />
      <g clipPath="url(#p2-jar)">{Array.from({length: 78}, (_, i) => { const row = Math.floor(i / 9), col = i % 9, at = i < 14 ? 0 : po + ((i - 14) / 64) * (h1 + 0.3 - po), k = lin(t, at, at + 0.35), y = 800 - row * 47; return t < at ? null : <g key={i} transform={`translate(${1112 + col * 59 + (row % 2) * 14},${mix(y - 420, y, k * k)}) rotate(${(i * 37) % 40 - 20})`}><ellipse rx={33} ry={27} fill="#d9a441" stroke="#8a5f1c" strokeWidth={3} /><ellipse rx={21} ry={16} fill={C.cyan} /></g>; })}</g>
      <path d="M1150 330H1550V350C1550 390 1620 400 1620 470V780Q1620 830 1570 830H1130Q1080 830 1080 780V470C1080 400 1150 390 1150 350z" fill="rgba(200,220,255,0.07)" stroke="rgba(235,240,255,0.75)" strokeWidth={8} /><path d="M1112 480V740" stroke="rgba(255,255,255,0.4)" strokeWidth={12} strokeLinecap="round" />
      <g opacity={glow} transform={`translate(1350,610) rotate(-3) scale(${0.7 + 0.3 * back(lin(t, h1, h1 + 0.5))})`}><rect x={-190} y={-76} width={380} height={152} rx={12} fill="#f3ece0" stroke="#8a5f1c" strokeWidth={5} /><Tx x={0} y={32} size={92} fill={INK} serif>手応え</Tx></g>
      <Stand t={t} who="m" x={480} s={1.0} col={full > 0.9 ? GOLD : undefined} look={0.8} arm={0.7 * glow} surprise={glow * Math.max(0, Math.sin(t * 6)) * 1.6} nod={full * Math.max(0, Math.sin(t * 5)) * 8} />
    </Svg>
    {t >= m && t < dr + 1.05 && <div style={{position: 'absolute', left: mix(720, 1010, e), top: mix(170, 330, e), transform: `scale(${(1 - 0.88 * e) * (0.8 + 0.2 * go(t, m))}) rotate(${-3 + 200 * e * e}deg)`, opacity: go(t, m, 0.3), width: 760, padding: '44px 40px', boxSizing: 'border-box', background: '#f3ece0', borderRadius: 12, borderTop: `14px solid ${C.rose}`, fontFamily: F.sans, fontWeight: 700, fontSize: 38, lineHeight: 1.7, color: INK, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', whiteSpace: 'nowrap'}}>今日は本当にありがとうございました！<br /><span style={{opacity: lin(t, K('2003', 'すごく'), K('2003', 'すごく') + 0.3), color: '#c81e36'}}>すごく楽しかったです</span></div>}
    <Bubble28 t={t} at={h1} until={h2 + 0.1} x={260} y={124} think rows={['今日は手応えがあった']} size={48} tone="gold" />
    <Bubble28 t={t} at={h2 + 0.15} x={210} y={124} think rows={['かなり好印象だったはずだ']} size={48} tone="gold" />
    <Foot from={840} />
  </AbsoluteFill>;
};

// 2005-2006 糸電話：返ってくる声の波が急に平らになり、彼女が離れていく
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), inv = K('2005', '次の誘い'), low = K('2005', '返信の'), q = K('2006', '「最近'), aw = K('2006', 'やんわり');
  const fall = go(t, low + 0.3, 0.7), away = ease(lin(t, aw - 0.3, E('2006') + 0.4)), wx = mix(1240, 1610, away), x1 = 510, x2 = wx - 118, amp = mix(74, 5, fall);
  let d = ''; for (let i = 0; i <= 90; i++) { const u = i / 90; d += `${i ? 'L' : 'M'}${mix(x1, x2, u)} ${432 + Math.sin(u * Math.PI) * mix(6, 86, fall * (1 - away)) + Math.sin(u * 40 + t * 9) * amp * Math.sin(u * Math.PI)}`; }
  const iv = lin(t, inv, low + 0.1);
  return <AbsoluteFill><Svg>
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
    <path d={d} fill="none" stroke={fall > 0.5 ? '#7d86a0' : C.rose} strokeWidth={mix(9, 5, fall)} strokeLinejoin="round" />
    <path d={`M${x1 - 62} 396L${x1} 384V480L${x1 - 62} 468z`} fill="#e9dcc4" /><path d={`M${x2 + 62} 396L${x2} 384V480L${x2 + 62} 468z`} fill="#e9dcc4" />
    <Stand t={t} who="m" x={400} look={0.8} s={0.95} talk={io(t, inv, low) * 0.9} droop={0.55 * fall} lean={6 * away} />
    <Stand t={t} who="w" x={wx} look={away > 0.05 && away < 0.98 ? -0.8 : -0.8} s={0.95} walk={away > 0.02 && away < 0.97 ? 0.9 : 0} dim={0.35 * fall} />
    {iv > 0 && iv < 1 && <g transform={`translate(${mix(x1, x2, iv)},${330 - Math.sin(iv * Math.PI) * 40})`}><rect x={-56} y={-38} width={112} height={76} rx={8} fill={C.cyan} /><path d="M-56 -34L0 8L56 -34" fill="none" stroke="#8a5f1c" strokeWidth={6} /></g>}
    <g opacity={lin(t, aw, aw + 0.4)}><path d={`M${560} 700H${wx - 150}`} stroke={C.rose} strokeWidth={6} strokeDasharray="18 14" /><path d={`M582 680L556 700L582 720M${wx - 172} 680L${wx - 146} 700L${wx - 172} 720`} fill="none" stroke={C.rose} strokeWidth={7} /><Tx x={(410 + wx) / 2} y={670} size={52} fill={C.rose} serif>距離を置かれる</Tx></g>
  </Svg>
    <Label t={t} at={K('2005', '翌日')} until={q} y={135} size={56} color={C.cyan}>翌日以降</Label>
    <Label t={t} at={low} until={q} x={440} w={760} y={570} size={44} serif color={COLD}>返信のトーンが急に落ちる</Label>
    <Bubble28 t={t} at={q} x={980} y={165} side="r" rows={['最近ちょっとバタバタしていて']} size={46} />
    <Foot from={840} />
  </AbsoluteFill>;
};

// 2007 同じ2時間の1枚の絵が、斜めに割れて金と青へずれていく
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), s2 = K('2007', '2人の'), rv = K('2007', '真逆'), k = ease(lin(t, s2, rv + 0.5)), v = go(t, rv, 0.6), dy = k * 46 + v * 24;
  const half = (left: boolean) => <div style={{position: 'absolute', inset: 0, transform: `translate(${(left ? -1 : 1) * k * 20}px,${(left ? -1 : 1) * dy}px)`, clipPath: left ? 'polygon(0 0,1080px 0,840px 100%,0 100%)' : 'polygon(1080px 0,100% 0,100% 100%,840px 100%)'}}>
    <div style={{position: 'absolute', inset: 0, filter: left ? `sepia(${0.62 * k}) saturate(${1 + 0.35 * k}) brightness(${1 + 0.04 * k})` : `saturate(${1 - 0.65 * k}) hue-rotate(${-130 * k}deg) brightness(${1 - 0.18 * k})`}}><DinnerStage t={t} eaten={0.9} wine={[0.2, 0.3]} gap={510} s={1.3} man={{nod: Math.max(0, Math.sin(t * 4)) * 10}} woman={{look: k > 0.6 ? 0.75 : -0.75, dim: 0.3 * k}} /></div></div>;
  return <AbsoluteFill style={{background: '#03050b'}}>
    {half(true)}{half(false)}
    <Svg><path d="M1080 0L840 1080" stroke={C.white} strokeWidth={5 + 8 * v} opacity={k} strokeDasharray={1} pathLength={1} strokeDashoffset={1 - k} />
      {v > 0 && [0, 1, 2, 3, 4].map((i) => { const u = (t * 0.45 + i * 0.2) % 1; return <Heart key={i} x={400 + i * 90} y={330 - u * 190} s={0.7} o={v * Math.sin(u * Math.PI)} fill={C.cyan} />; })}</Svg>
    <div style={{position: 'absolute', left: 660, top: 118, width: 600, height: 128, borderRadius: 64, background: 'rgba(5,6,12,0.82)', opacity: io(t, K('2007', '同じ'), rv)}} />
    <Label t={t} at={K('2007', '同じ')} until={rv} y={128} size={76} color={C.cyan}>同じ2時間</Label>
    <div style={{position: 'absolute', left: 560, top: 690, width: 800, height: 134, background: 'rgba(5,6,12,0.86)', opacity: v}} />
    <Label t={t} at={rv} y={700} size={84} serif><span style={{color: C.key}}>真逆</span>の認識</Label>
    <Foot from={850} />
  </AbsoluteFill>;
};

// 2008 男女の頭の中で、違う向きに回る歯車＝エラーマネジメント理論
const Gear: React.FC<{x: number; y: number; r: number; a: number; c: string}> = ({x, y, r, a, c}) => <g transform={`translate(${x},${y}) rotate(${a})`}>{Array.from({length: 10}, (_, i) => <rect key={i} x={-r * 0.15} y={-r * 1.22} width={r * 0.3} height={r * 0.4} rx={3} fill={c} transform={`rotate(${i * 36})`} />)}<circle r={r} fill={c} /><circle r={r * 0.42} fill="#131a30" /></g>;
const S5: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('2008', '「エラー'), b = K('2008', '男女の脳'), tel = io(t, w - 0.3, b + 0.1, 0.4), z = go(t, b, 0.8), a = (t - o) * 40 + 160 * z;
  return <AbsoluteFill>
    <Cam t={t} a={o} b={E('2008') + 0.5} from={[0.96, 0, 0]} to={[1.03, 0, 0]}><Svg>
      {(['m', 'w'] as const).map((who, i) => { const c1 = i ? C.rose : C.cyan, c2 = i ? '#b8475a' : '#c98a3c', d = i ? -1 : 1; return <HeadView key={who} who={who} x={i ? 1400 : 520} y={mix(720, 700, z)} s={1.62} flip={i === 1}><g opacity={0.45 + 0.55 * z}><Gear x={-44 * d} y={-190} r={52} a={a * d} c={c1} /><Gear x={42 * d} y={-128} r={40} a={-a * d * 1.3 + 14} c={c2} /><Gear x={-46 * d} y={-78} r={27} a={a * d * 1.8} c={C.white} /></g></HeadView>; })}
    </Svg></Cam><Foot from={760} />
    <Dim k={tel} />
    <Telop28 t={t} at={w} until={b + 0.1} fx="menu" x={300} w={1320} y={390} size={96} rows={[[['エラーマネジメント', true]], [['理論', false]]]} />
    <Label t={t} at={b} x={760} y={350} w={400} size={60} serif>根本的な<br /><span style={{color: C.key}}>仕組み</span></Label>
  </AbsoluteFill>;
};

// 2009 草むらが揺れる夜。確かめに行かず、離れる方を選んだ祖先
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), kid = K('2009', '生き残り'), see = K('2009', '「事実を'), no = K('2009', 'のではなく'), av = K('2009', '「致命傷'), bi = K('2009', 'バイアス');
  const run = ease(lin(t, av, bi + 1.8)), wk = lin(t, o, see), x = mix(330, 900, ease(wk)) - 560 * run, rust = 1 + 1.6 * io(t, see, E('2009'), 0.6), walking = (wk < 0.97 ? 0.9 : 0) || (run > 0.01 && run < 0.97 ? 1.7 : 0);
  const lk = run > 0.01 ? -0.8 : 0.8, sg = run > 0.01 ? -1 : 1;
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p2-sav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1130" /><stop offset="1" stopColor="#5a3038" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#p2-sav)" /><circle cx={330} cy={260} r={76} fill="#f6e6c0" /><circle cx={330} cy={260} r={140} fill="#f6e6c0" opacity={0.1} />
    {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 733 + (i % 7) * 97) % 1920} cy={92 + (i * i * 37 + i * 61) % 340} r={2.5} fill="#fff" opacity={0.35 + 0.3 * Math.sin(t * 2 + i)} />)}
    <path d="M0 700L260 560L520 700L880 530L1250 700L1560 590L1920 700V1080H0z" fill="#23172a" /><rect y={800} width={1920} height={280} fill="#170f1c" />
    {/* 草むら */}
    <g transform={`translate(1480,830)`}>{Array.from({length: 34}, (_, i) => { const u = i / 33 - 0.5, h = 330 - Math.abs(u) * 330 + (i * 47) % 70; return <path key={i} d={`M${u * 520 - 16} 0Q${u * 540} ${-h * 0.6} ${u * 640 + Math.sin(t * 7 + i) * 9 * rust} ${-h}Q${u * 560 + 14} ${-h * 0.5} ${u * 520 + 16} 0z`} fill={i % 3 ? '#1d3426' : '#2b4a33'} />; })}
      {t > see && <g opacity={lin(t, see, see + 0.4)}><ellipse cx={-34 + Math.sin(t * 2) * 5} cy={-150} rx={17} ry={((t % 2.6) < 0.12 ? 2 : 11)} fill="#ffcf5a" /><ellipse cx={34 + Math.sin(t * 2) * 5} cy={-150} rx={17} ry={((t % 2.6) < 0.12 ? 2 : 11)} fill="#ffcf5a" /></g>}</g>
    {/* 事実を正確に見る＝測る枠 */}
    <g opacity={io(t, see, av + 0.3, 0.4)} transform="translate(1480,640)"><path d="M-230 -110V-190H-150M150 -190H230V-110M230 110V190H150M-150 190H-230V110" fill="none" stroke={C.white} strokeWidth={8} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-150 + i * 30} -190v${i % 5 ? 14 : 28}`} stroke={C.white} strokeWidth={4} />)}<path d={`M-230 ${-190 + 380 * ((t * 0.6) % 1)}H230`} stroke={C.cyan} strokeWidth={4} opacity={0.8} />
      <path d="M-230 -190L230 190M230 -190L-230 190" stroke={C.rose} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, no, no + 0.5)} opacity={lin(t, no, no + 0.05)} /></g>
    {t > kid && <><Stand t={t} who="w" x={x - sg * 170} g={835} s={0.72} look={lk} walk={walking} o={lin(t, kid, kid + 0.5)} ph={1} /><Stand t={t} who="m" x={x - sg * 300} g={835} s={0.42} look={lk} walk={walking} o={lin(t, kid + 0.8, kid + 1.3)} ph={2.4} /></>}
    <Stand t={t} who="m" x={x} g={835} s={0.8} look={lk} walk={walking} surprise={io(t, see, see + 0.7, 0.2) * 2} arm={0.5 * io(t, see, av, 0.4)} />
  </Svg>
    <Foot from={835} />
    <Label t={t} at={see} until={av + 0.2} x={1080} y={250} w={800} size={50} color={t > no ? C.gray : C.white}>事実を正確に見る</Label>
    <Label t={t} at={av} x={560} y={170} w={1200} size={72} serif color={C.key}>致命傷を避ける方向に</Label>
    <Label t={t} at={bi} x={560} y={280} w={1200} size={60} serif>バイアスをかけて判断</Label>
  </AbsoluteFill>;
};

// 2010 チャンスのバスが背中の後ろに止まり、気づかないまま行ってしまう
const S7: React.FC<P> = ({o}) => {
  const t = useT(o), ch = K('2010', '「本当は'), un = K('2010', '気づかず'), ms = K('2010', '見逃して');
  const inn = out3(lin(t, o + 0.4, ch + 0.5)), out = lin(t, un + 0.15, E('2010') + 0.3), bx = mix(-900, 860, inn) + out * out * 1700, turn = t > ms - 0.1, mv = (1 - inn) + out;
  return <AbsoluteFill><Svg>
    {Array.from({length: 13}, (_, i) => { const h = 260 + (i * 97) % 260; return <g key={i}><rect x={i * 152} y={800 - h} width={140} height={h} fill="#111832" />{Array.from({length: 6}, (_, j) => <rect key={j} x={i * 152 + 24 + (j % 2) * 56} y={830 - h + Math.floor(j / 2) * 62} width={28} height={32} fill="#ffcf7d" opacity={(i + j) % 3 ? 0.16 : 0.5} />)}</g>; })}
    <rect y={800} width={1920} height={280} fill="#141a2e" /><path d="M0 850H1920" stroke="#5a6380" strokeWidth={6} strokeDasharray="70 50" />
    <g transform={`translate(${bx},${Math.sin(t * 20) * 2 * Math.min(1, mv)})`}>
      <path d="M560 640L1100 560V800L560 720z" fill="#ffe9b0" opacity={0.18} />
      <rect x={-560} y={330} width={1130} height={430} rx={36} fill="#c23a50" stroke="#ffd0d6" strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-520 + i * 190} y={450} width={166} height={130} rx={12} fill="#ffe3a6" />)}<rect x={430} y={420} width={116} height={310} rx={10} fill="#ffe3a6" stroke="#7d2233" strokeWidth={6} /><path d="M488 420V730" stroke="#7d2233" strokeWidth={5} />
      <rect x={-300} y={350} width={600} height={78} rx={10} fill="#1b1420" /><Tx x={20} y={410} size={56} fill={C.cyan} o={lin(t, K('2010', 'チャンス'), K('2010', 'チャンス') + 0.25)}>チャンス</Tx><Heart x={-175} y={391} s={0.75} o={lin(t, K('2010', 'チャンス'), K('2010', 'チャンス') + 0.25)} />
      <Heart x={-30} y={660} s={1.5} fill="#ffd0d6" />
      {[-380, 330].map((x) => <g key={x} transform={`translate(${x},765) rotate(${bx * 0.6})`}><circle r={62} fill="#0b0e1a" /><circle r={28} fill="#8891a8" /><path d="M-28 0H28M0 -28V28" stroke="#0b0e1a" strokeWidth={6} /></g>)}
    </g>
    <g><path d="M330 850V330" stroke="#cfd5e2" strokeWidth={14} /><circle cx={330} cy={300} r={70} fill="#27324d" stroke="#cfd5e2" strokeWidth={8} /><path d="M294 280h72v42h-72zM304 334a8 8 0 1 0 .1 0M356 334a8 8 0 1 0 .1 0" fill="#cfd5e2" /></g>
    <Stand t={t} who="m" x={600 + 130 * ease(lin(t, ms, ms + 0.7))} g={862} s={1.0} look={turn ? 0.8 : -0.8} droop={turn ? 0.2 + 0.7 * lin(t, ms + 0.8, ms + 1.3) : 1} arm={turn ? 1.1 * io(t, ms, ms + 1.3, 0.35) : 0.65} walk={turn && t < ms + 0.7 ? 1.6 : 0} col={turn ? ASH : undefined} surprise={io(t, ms - 0.1, ms + 0.4, 0.15) * 2} />
    {!turn && <g transform="translate(436,548) rotate(-16)"><rect x={-24} y={-44} width={48} height={86} rx={8} fill="#0c1020" stroke="#cfd5e2" strokeWidth={5} /><rect x={-17} y={-34} width={34} height={64} fill="#9fc0ff" opacity={0.85} /></g>}
  </Svg><Foot from={850} />
    <Label t={t} at={o + 0.3} until={un} y={130} size={54}>男性の脳が恐れる<span style={{color: C.rose}}>致命傷</span></Label>
    <Label t={t} at={ms} y={140} size={92} serif color={C.rose}>見逃してしまうこと</Label>
  </AbsoluteFill>;
};

// 2011 振られても、失うのは小さなバッジと砂時計だけ。立ち直って歩き出す
const S8: React.FC<P> = ({o}) => {
  const t = useT(o), ap = K('2011', 'アプローチ'), rj = K('2011', '振られた'), p = K('2011', '一時的な'), h = K('2011', '少しの時間'), up = K('2011', 'だけです');
  const g = ease(lin(t, rj + 0.2, rj + 2)), dn = io(t, rj + 0.2, up, 0.5);
  return <AbsoluteFill><Svg>
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" /><path d="M170 842V220Q170 170 240 170" fill="none" stroke="#5b4636" strokeWidth={14} /><path d="M205 178L275 178L560 842H-40z" fill="#ffd98a" opacity={0.08} /><ellipse cx={240} cy={180} rx={44} ry={14} fill="#ffe0a0" />
    <Stand t={t} who="m" x={mix(300, 470, ease(lin(t, o, ap)))} look={0.8} s={0.95} walk={t < ap ? 0.8 : 0} arm={io(t, ap, rj + 0.8, 0.4) * 1.1} droop={dn} col={dn > 0.5 ? ASH : undefined} surprise={t > up ? Math.abs(Math.sin((t - up) * 5)) * 2.4 : 0} />
    <Heart x={mix(560, 690, go(t, ap))} y={500 + 310 * ease(lin(t, rj, rj + 0.7))} s={1.4 * go(t, ap, 0.3)} r={70 * lin(t, rj, rj + 0.7)} o={1 - lin(t, rj + 0.6, rj + 0.8)} />
    <Stand t={t} who="w" x={1000 + g * 1100} s={0.95} look={t > rj + 0.2 ? 0.8 : -0.8} walk={t > rj + 0.2 ? 1.2 : 0} nod={io(t, rj - 0.3, rj + 0.2, 0.2) * 20} />
    {/* 失うもの */}
    {t > p && <g transform={`translate(1000,${mix(300, 500, back(lin(t, p, p + 0.6)))}) rotate(${Math.sin(t * 2) * 5})`}><path d="M-34 40L-52 130L-18 108L0 138L18 108L52 130L34 40z" fill="#7a5a28" /><circle r={74} fill="#d9a441" /><circle r={56} fill={C.cyan} /><path d="M-30 -56L6 -12L-14 8L22 58" fill="none" stroke="#7a4a18" strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, p + 0.5, p + 0.9)} /></g>}
    {t > h && <g transform={`translate(1480,${mix(330, 530, back(lin(t, h, h + 0.6)))})`}><path d="M-58 -100H58M-58 100H58" stroke={C.gold} strokeWidth={16} strokeLinecap="round" /><path d="M-44 -92C-44 -30 -8 -20 -8 0C-8 20 -44 30 -44 92H44C44 30 8 20 8 0C8 -20 44 -30 44 -92z" fill="rgba(200,220,255,0.14)" stroke={C.white} strokeWidth={5} /><path d={`M-40 90Q0 ${70 - 40 * lin(t, h, h + 2)} 40 90z`} fill={C.cyan} /><path d="M0 0V84" stroke={C.cyan} strokeWidth={5} strokeDasharray="9 7" strokeDashoffset={-t * 60} /></g>}
  </Svg><Foot from={842} />
    <Label t={t} at={K('2011', '失うのは')} x={760} y={190} w={960} size={60} color={C.gray}>失うのは…</Label>
    <Label t={t} at={p} x={760} y={680} w={480} size={48}>一時的なプライド</Label>
    <Label t={t} at={h} x={1240} y={680} w={480} size={48}>少しの時間</Label>
    <Label t={t} at={up} x={1560} y={170} w={280} size={82} serif color={C.cyan}>だけ</Label>
  </AbsoluteFill>;
};

// 2012 力だめしの塔：彼女の小さな好意が台に乗るたび、玉が「恋愛感情」まで飛び上がる
const S9: React.FC<P> = ({o}) => {
  const t = useT(o), hit: [string, number, number][] = [['笑顔', K('2012', '女性の笑顔'), 0.5], ['優しさ', K('2012', '優しさ'), 0.66], ['好意的な態度', K('2012', 'ちょっとした'), 0.82]];
  const re = K('2012', '実際よりも'), lv = K('2012', '「自分への'), bias = K('2012', '「性的過大'), std = K('2012', '標準装備');
  let h = 0; hit.forEach(([, at, v]) => { const u = t - at - 0.55; if (u > 0) h = Math.max(h * 0, v * Math.max(0, out3(u / 0.3) * (1 - Math.pow(Math.max(0, u - 0.3) / 0.75, 2)))); });
  const top = go(t, lv - 0.1, 0.35); h = Math.max(h, top + (top >= 1 ? Math.sin(t * 14) * 0.006 : 0)); const y = 730 - h * 470, dim = io(t, bias - 0.3, E('2012') + 1, 0.4);
  return <AbsoluteFill><Svg>
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
    {top > 0 && Array.from({length: 12}, (_, i) => <path key={i} d="M0 -98V-136" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" opacity={0.75 * top} transform={`translate(1240,205) rotate(${i * 30 + t * 24}) scale(${1 + 0.08 * Math.sin(t * 8)})`} />)}
    <rect x={1182} y={250} width={116} height={560} rx={12} fill="#27203a" stroke={C.gold} strokeWidth={6} /><rect x={1226} y={262} width={28} height={530} rx={8} fill="#0b0e1a" /><rect x={1226} y={y} width={28} height={792 - y} fill={C.rose} opacity={0.75} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M1190 ${730 - i * 55}h26M1264 ${730 - i * 55}h26`} stroke={C.gold} strokeWidth={4} />)}
    <g transform={`rotate(${top * Math.sin(t * 22) * 6} 1240 160)`}><path d="M1168 232C1180 210 1176 150 1240 146C1304 150 1300 210 1312 232z" fill={C.cyan} stroke="#8a5f1c" strokeWidth={5} /><circle cx={1240} cy={238} r={13} fill="#8a5f1c" /></g>
    <Heart x={1240} y={y} s={1.15} />
    <path d="M1090 842L1110 806H1370L1390 842z" fill="#5b4636" /><rect x={1040} y={788} width={132} height={20} rx={8} fill={C.gold} />
    <g opacity={lin(t, re, re + 0.3)}><path d="M1190 700H1100" stroke={COLD} strokeWidth={7} /><path d="M1190 700l-22 -14v28z" fill={COLD} /><Tx x={1030} y={716} size={48} fill={COLD}>実際</Tx></g>
    <Stand t={t} who="w" x={290} s={0.9} look={0.8} nod={Math.max(0, Math.sin(t * 3)) * 8} arm={hit.reduce((m, [, at]) => Math.max(m, io(t, at, at + 0.7, 0.25)), 0)} />
    {hit.map(([s, at]) => { const k = lin(t, at, at + 0.55), w = s.length * 38 + 50; if (t < at || t > at + 0.75) return null; return <g key={s} transform={`translate(${mix(450, 1106, k)},${mix(520, 762, k * k) - Math.sin(k * Math.PI) * 160})`}><rect x={-w / 2} y={-34} width={w} height={62} rx={31} fill="#ffd3d8" /><Tx x={0} y={12} size={38} fill={INK}>{s}</Tx></g>; })}
    <Stand t={t} who="m" x={1620} s={0.95} look={-0.8} col={top > 0.5 ? GOLD : undefined} surprise={(top < 0.1 ? h * 2 : 0) + top * Math.abs(Math.sin(t * 6)) * 2} arm={top * 1.7} />
  </Svg><Foot from={842} />
    <Label t={t} at={lv} x={420} y={168} w={650} size={54} align="right" color={C.cyan} serif>自分への恋愛感情</Label>
    <Dim k={dim} o={0.84} />
    <Telop28 t={t} at={bias} until={E('2012') + 0.4} fx="spot" y={370} size={118} rows={[[['性的過大知覚', true], ['バイアス', false]]]} />
    <Label t={t} at={std} until={E('2012') + 0.4} y={570} size={58} color={C.cyan}>標準装備</Label>
  </AbsoluteFill>;
};

// 2013-2014 彼女の側の致命傷：信じて踏み出した氷が割れて、冷たい水へ落ちる
const S10: React.FC<P> = ({o}) => {
  const t = useT(o), rv = K('2013', 'まったく逆'), a = L('2014'), dg = K('2014', '自分の安全'), be = K('2014', 'うっかり'), fall = K('2014', '心身とも'), big = K('2014', '大きなコスト');
  const x = mix(430, 1010, ease(lin(t, a, be + 0.7))), cr = lin(t, be, fall + 0.2), dp = ease(lin(t, fall, fall + 0.55)), sh = go(t, dg, 1.2), sink = dp * 265 + lin(t, big, E('2014')) * 34;
  const cracks = ['M1010 742L930 760L870 748L800 772', 'M1010 742L1080 764L1160 750L1240 776', 'M1010 742L990 800L1020 850', 'M1010 742L1100 800L1130 860', 'M1010 742L900 806L870 860'];
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p2-ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1430" /><stop offset="1" stopColor="#1d3560" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#p2-ice)" />
    <path d="M0 620L300 470L560 620L900 500L1300 640L1660 480L1920 600V760H0z" fill="#16264a" />
    {Array.from({length: 46}, (_, i) => { const y = (i * 97 + t * (40 + (i % 5) * 14)) % 760; return <circle key={i} cx={(i * 211 + Math.sin(t + i) * 30) % 1920} cy={y} r={2 + (i % 3) * 1.6} fill="#fff" opacity={0.55} />; })}
    <g opacity={lin(t, a, a + 0.6)}><g opacity={sh * 0.92}><circle cx={1590} cy={450} r={330 * sh} fill="#a3182f" opacity={0.3} /><Stand t={t} who="m" x={1610} g={745} s={0.82 + 0.34 * sh} look={-0.8} col="#04060e" arm={1.25} lean={6 * sh} /></g>
      <Stand t={t} who="m" x={1560} g={745} s={0.82} look={-0.8} col={ASH} arm={1} /><g transform={`translate(1408,${430 + Math.sin(t * 2) * 4})`}><path d="M0 0L16 92" stroke="#5f8f5a" strokeWidth={8} /><circle r={26} fill={C.rose} /><circle r={12} fill="#ffb0ba" /></g></g>
    <path d="M620 742H1920V1080H620z" fill="#12284f" />
    <Stand t={t} who="w" x={x} g={745 + sink} s={0.82} look={0.8} walk={t > a && t < be + 0.7 ? 0.9 : 0} arm={dp * 1.9 + dp * Math.sin(t * 8) * 0.2} surprise={io(t, fall - 0.25, fall + 0.2, 0.15) * 2} lean={dp * Math.sin(t * 5) * 7} dim={0.3 * dp} />
    <path d="M0 742H640L600 1080H0z" fill="#dfe8f5" />
    <g><path d="M620 742H1920V1080H600z" fill="#7fa3d6" opacity={mix(0.9, 0.62, dp)} /><path d="M620 742H1920V764H616z" fill="#cfe2fa" opacity={1 - 0.2 * dp} />
      {dp > 0 && <><ellipse cx={1010} cy={762} rx={dp * 215} ry={dp * 34} fill="#0a1a38" /><path d="M860 762q40 -14 80 0t80 0 80 0 60 0" transform={`translate(${Math.sin(t * 4) * 10},0)`} fill="none" stroke="#9fc4f5" strokeWidth={5} opacity={dp} /></>}
      {cracks.map((d, i) => <path key={i} d={d} fill="none" stroke={dp > 0.3 ? '#dcebff' : '#14305c'} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cr} opacity={cr > 0 ? 1 - 0.8 * dp : 0} transform={`translate(1010,742) scale(${1 + dp * 0.3}) translate(-1010,-742)`} />)}
      {dp > 0 && ([[-230, 10, 74], [-120, 40, 50], [140, 42, 56], [240, 8, 80]] as const).map(([dx, dy, w], i) => <path key={i} d={`M${-w} 0L${-w * 0.4} -15L${w * 0.8} -11L${w} 6L${w * 0.2} 19z`} fill="#e9f3ff" opacity={dp} transform={`translate(${1010 + dx * mix(0.4, 1, dp)},${762 + dy + Math.sin(t * 3 + i * 2) * 5}) rotate(${Math.sin(t * 2 + i) * 6 + (i - 1.5) * 5})`} />)}</g>
    {dp > 0 && lin(t, fall, fall + 0.8) < 1 && Array.from({length: 12}, (_, i) => { const u = lin(t, fall + 0.1, fall + 0.8); return <circle key={i} cx={1010 + (i - 5.5) * 44 * (0.4 + u)} cy={745 - Math.sin(u * Math.PI) * (120 + (i * 53) % 130)} r={10} fill="#cfe2fa" />; })}
  </Svg><Foot from={820} />
    <Label t={t} at={o + 0.3} until={a + 0.1} y={150} size={54}>女性の脳が恐れる<span style={{color: C.rose}}>致命傷</span></Label>
    <Label t={t} at={rv} until={a + 0.1} y={250} size={96} serif color={C.key}>まったく逆</Label>
    <Label t={t} at={fall} until={E('2014') + 0.5} x={90} y={150} w={1100} size={56}>取り返しのつかない</Label>
    <Label t={t} at={big} x={90} y={235} w={1100} size={112} serif color={C.rose}>大きなコスト</Label>
  </AbsoluteFill>;
};

// 2015 手荷物検査：男の優しさと言葉をX線で1つずつ調べる
const S11: React.FC<P> = ({o}) => {
  const t = useT(o), q: [string, number][] = [['下心がないか', K('2015', '「下心')], ['本音はどこにあるのか', K('2015', '「本音')], ['本当に信頼に足るのか', K('2015', '「この人は')]], ver = K('2015', '厳しく検証'), saf = K('2015', '「安全確認');
  const cur = t < q[0][1] ? -1 : t < q[1][1] ? 0 : t < q[2][1] ? 1 : 2, scan = ((t - o) * 0.55) % 1, dim = io(t, saf - 0.3, E('2015') + 1, 0.4);
  const bags: [string, number, number][] = [['優しさ', K('2015', '優しさ') - 0.1, q[1][1] - 0.4], ['言葉', K('2015', '言葉') - 0.1, ver + 0.4]];
  return <AbsoluteFill><Svg>
    <defs><clipPath id="p2-scr"><rect x={530} y={128} width={860} height={300} rx={16} /></clipPath></defs>
    <rect x={250} y={690} width={1420} height={36} rx={18} fill="#39435f" />{Array.from({length: 22}, (_, i) => <circle key={i} cx={278 + i * 65} cy={708} r={11} fill="#8891a8" />)}{[330, 1590].map((x) => <rect key={x} x={x - 14} y={724} width={28} height={118} fill="#27324d" />)}
    {bags.map(([s, a, b], i) => { const x = mix(330, 860 - i * 0, ease(lin(t, a, a + 1.6))) + 640 * ease(lin(t, b, b + 1.4)) + (i ? -170 * (1 - lin(t, bags[0][2], bags[0][2] + 0.8)) : 0); return <g key={s} transform={`translate(${x},690)`} opacity={lin(t, a, a + 0.25)}><path d="M-36 -142v-24h72v24" fill="none" stroke="#8a5f1c" strokeWidth={10} /><rect x={-94} y={-142} width={188} height={140} rx={16} fill={i ? '#c9854a' : '#d9a441'} stroke="#8a5f1c" strokeWidth={5} /><Tx x={0} y={-54} size={46} fill={INK}>{s}</Tx></g>; })}
    <path d="M690 470H1230Q1262 470 1262 502V842H1130V540H790V842H658V502Q658 470 690 470z" fill="#4b5673" /><rect x={790} y={540} width={340} height={150} fill="#0b0e1a" opacity={0.9} />{Array.from({length: 9}, (_, i) => <rect key={i} x={794 + i * 37} y={540} width={33} height={132 + Math.sin(t * 3 + i) * 5} fill="#1d2540" />)}<circle cx={960} cy={506} r={13} fill={cur >= 0 ? C.rose : '#6fae5a'} />
    {/* 画面 */}
    <rect x={518} y={116} width={884} height={324} rx={24} fill="#27324d" /><rect x={530} y={128} width={860} height={300} rx={16} fill="#07142a" /><path d="M930 440h60v32h-60z" fill="#27324d" />
    <g clipPath="url(#p2-scr)">{Array.from({length: 15}, (_, i) => <path key={i} d={`M${530 + i * 62} 128V428M530 ${128 + i * 40}H1390`} stroke="rgba(143,176,232,0.1)" strokeWidth={2} />)}
      <g transform="translate(700,290)" fill="none" stroke={COLD} strokeWidth={6}><path d="M-34 -96v-20h68v20" /><rect x={-116} y={-96} width={232} height={178} rx={16} fill="rgba(143,176,232,0.12)" />{cur < 1 && <path d={HEART} transform="scale(1.6)" fill="rgba(255,59,85,0.35)" stroke={C.rose} strokeWidth={3} />}{cur === 1 && <g transform={`rotate(${Math.sin(t * 3) * 14})`}><path d="M-44 -44H44V24H-4L-28 48V24H-44z" stroke={C.cyan} /><path d="M-24 -20H24M-24 2H10" stroke={C.cyan} /></g>}{cur === 2 && <g stroke={C.cyan}><circle cy={-34} r={24} /><path d="M-42 56C-42 0 42 0 42 56" /></g>}</g>
      <path d={`M${570 + scan * 260} 150V410`} stroke="#9ff0c0" strokeWidth={6} opacity={0.9} /><rect x={530 + scan * 260 - 40} y={150} width={80} height={260} fill="#9ff0c0" opacity={0.1} /></g>
    {q.map(([s, at], i) => <g key={s} opacity={cur === i ? go(t, at, 0.3) : t > at ? 0.42 : 0}><Tx x={890} y={210 + i * 76} size={42} anchor="start" fill={cur === i ? C.cyan : C.white}>{s}</Tx><Tx x={862} y={210 + i * 76} size={40} fill={C.rose}>？</Tx></g>)}
    <Stand t={t} who="m" x={150} s={0.85} look={0.8} arm={0.8 * io(t, bags[0][1] - 0.3, bags[1][1] + 1, 0.4)} /><Stand t={t} who="w" x={1760} s={0.85} look={-0.8} lean={5 + 3 * Math.sin(t)} arm={t > ver ? 0.9 : 0.35} nod={t > ver ? Math.sin(t * 6) * 5 : 0} />
  </Svg><Foot from={842} />
    <Dim k={dim} o={0.86} />
    <Telop28 t={t} at={saf} until={E('2015') + 0.4} fx="steam" y={400} size={130} rows={[[['安全確認', true], ['バイアス', false]]]} />
  </AbsoluteFill>;
};

// 2016 同じテーブル。男の視線は金のレンズを通ってハートに、女の視線は検査のレンズを通って警告になる
const S12: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('2016', '男性の脳は'), m2 = K('2016', '「脈あり'), w = K('2016', '女性の脳は'), w2 = K('2016', '「危険'), bm = go(t, m, 0.7), bw = go(t, w, 0.7), both = lin(t, w2 + 2, w2 + 2.4), om = bm * (1 - bw * mix(0.8, 0.45, both));
  const Lens: React.FC<{x: number; c: string; k: number}> = ({x, c, k}) => <g transform={`translate(${x},440) scale(${0.3 + 0.7 * k},${k})`} opacity={k}><ellipse rx={46} ry={176} fill={c} opacity={0.28} /><ellipse rx={46} ry={176} fill="none" stroke={c} strokeWidth={12} /><path d="M-16 -110Q-30 -30 -18 50" fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" /><path d="M0 176V246" stroke={c} strokeWidth={16} /></g>;
  return <AbsoluteFill><Cam t={t} a={o} b={E('2016') + 0.5} from={[1, 0, 0]} to={[1.04, 0, 0]}><Svg>
    <rect x={390} y={690} width={1140} height={30} rx={10} fill="#e6d9c5" /><path d="M930 720h60l16 122h-92z" fill="#8f7a68" /><Dish x={520} y={680} s={0.9} eaten={0.3} /><Dish x={1400} y={680} s={0.9} eaten={0.3} /><Wine x={880} y={692} s={0.9} fill={0.5} t={t} /><Wine x={1040} y={692} s={0.9} fill={0.5} t={t} />
    <g opacity={om}><path d="M372 398L700 290V590L372 412z" fill={C.cyan} opacity={0.13} /><path d={`M740 285L1480 340V560L740 595z`} fill={C.cyan} opacity={0.2} /></g>
    <g opacity={bw}><path d="M1548 398L1220 290V590L1548 412z" fill={COLD} opacity={0.13} /><path d="M1180 285L440 340V560L1180 595z" fill={COLD} opacity={0.17} /></g>
    <Stand t={t} who="m" x={310} g={900} s={1.0} look={0.8} lean={7 * bm} col={bm > 0.5 && bw < 0.5 ? GOLD : undefined} nod={Math.max(0, Math.sin(t * 4)) * 8 * bm} /><Stand t={t} who="w" x={1610} g={900} s={1.0} look={-0.8} lean={-0} blush={0.6 * bm * (1 - bw)} nod={Math.max(0, Math.sin(t * 3)) * 6} />
    <Lens x={720} c={C.cyan} k={go(t, m2 - 0.2, 0.6)} /><Lens x={1200} c={COLD} k={go(t, w2 - 0.2, 0.6)} />
    {t > m2 && Array.from({length: 7}, (_, i) => { const u = ((t - m2) * 0.42 + i / 7) % 1; return t - m2 < 0 ? null : <Heart key={i} x={mix(1480, 770, u)} y={440 + Math.sin(i * 2.4) * 84} s={0.75 + 0.35 * u} o={om * Math.sin(u * Math.PI)} fill={C.rose} />; })}
    {t > w2 && Array.from({length: 6}, (_, i) => { const u = ((t - w2) * 0.36 + i / 6) % 1; return <g key={i} transform={`translate(${mix(440, 1150, u)},${440 + Math.sin(i * 2.1 + 1) * 86}) scale(${0.7 + 0.35 * u})`} opacity={bw * Math.sin(u * Math.PI)}><path d="M0 -42L46 38H-46z" fill="#0b1122" stroke={COLD} strokeWidth={7} strokeLinejoin="round" /><path d="M0 -12V14M0 25V28" stroke={COLD} strokeWidth={8} strokeLinecap="round" /></g>; })}
    {t > w2 && <g transform={`translate(330,${400 + Math.sin(t * 1.8) * 100})`} opacity={bw * 0.9}><path d="M-130 0H130" stroke={COLD} strokeWidth={6} /><rect x={-130} y={-30} width={260} height={30} fill={COLD} opacity={0.14} /></g>}
  </Svg></Cam><Foot from={800} />
    <Label t={t} at={K('2016', '同じテーブル')} until={m} y={150} size={64} serif>同じテーブルを挟んで</Label>
    <Label t={t} at={m2} x={90} y={130} w={860} size={46} color={C.cyan}>脈ありの証拠を集めるフィルター</Label>
    <Label t={t} at={w2} x={970} y={130} w={880} size={46} color={COLD}>危険や違和感を見逃さないフィルター</Label>
  </AbsoluteFill>;
};

// 2017 雨の中で傘を1本ひらく彼女＝低コストな防衛スキル
const S13: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2017', '「低コスト'), op = back(lin(t, o + 1.0, o + 1.6)), dim = io(t, a - 0.3, E('2017') + 1, 0.4);
  return <AbsoluteFill><Svg>
    {Array.from({length: 70}, (_, i) => { const x = (i * 137) % 1920, y = (i * 211 + t * (900 + (i % 5) * 80)) % 860, cov = Math.abs(x - 960) < 300 * op && y > 280; return cov ? null : <path key={i} d={`M${x} ${y}l-7 46`} stroke={COLD} strokeWidth={5} strokeLinecap="round" opacity={0.55} />; })}
    {Array.from({length: 14}, (_, i) => { const u = (t * 1.6 + i / 14) % 1, s = i % 2 ? 1 : -1; return <circle key={i} cx={960 + s * (180 + u * 230)} cy={290 + u * u * 220 - Math.sin(u * 3) * 40} r={6} fill="#cfe2fa" opacity={op * (1 - u)} />; })}
    <Stand t={t} who="w" x={905} s={0.92} look={0.8} arm={0.75} nod={Math.sin(t * 2) * 4} />
    <g transform="translate(1040,0)"><path d="M0 610V290" stroke="#e6d9c5" strokeWidth={10} strokeLinecap="round" /><g transform={`translate(-60,284) rotate(-4) scale(${0.12 + 0.88 * op},1)`}><path d="M-310 60C-290 -110 -130 -160 0 -162C130 -160 290 -110 310 60Q258 10 206 60Q155 10 103 60Q52 10 0 60Q-52 10 -103 60Q-155 10 -206 60Q-258 10 -310 60z" fill={C.rose} /><path d="M0 -162C-60 -90 -100 -20 -103 60M0 -162C60 -90 100 -20 103 60" fill="none" stroke="#9c1f33" strokeWidth={5} /></g></g>
    <path d="M100 842H1820" stroke="#39507e" strokeWidth={8} strokeLinecap="round" />
  </Svg><Foot from={842} />
    <Label t={t} at={K('2017', '大人の社会')} until={a} x={90} y={420} w={600} size={58} serif>大人の社会</Label>
    <Dim k={dim} o={0.8} />
    <Telop28 t={t} at={a} until={E('2017') + 0.35} fx="cutlery" y={400} size={112} rows={[[['低コスト', true], ['な防衛スキル', false]]]} />
  </AbsoluteFill>;
};

// 2018 「その場の空気」のシャボン玉を、とげに当てずに運びきる
const S14: React.FC<P> = ({o}) => {
  const t = useT(o), air = K('2018', 'その場の'), sk = K('2018', '高度な'), sc = (t - o) * 330, bx = 1080, per = 720, ph = ((sc + bx - 1500) / per) * Math.PI * 2, by = 338 + 54 * Math.cos(ph);
  return <AbsoluteFill><Svg>
    {Array.from({length: 12}, (_, i) => { const x = ((i * 190 - sc * 0.3) % 2280 + 2280) % 2280 - 200; return <rect key={i} x={x} y={500 - (i * 67) % 140} width={130} height={340 + (i * 67) % 140} fill="#121932" />; })}
    <rect y={100} width={1920} height={24} fill="#39435f" />
    {Array.from({length: 8}, (_, i) => { const x = 1500 + i * per - sc; return x < -200 || x > 2100 ? null : <g key={i} transform={`translate(${x},112)`}><path d="M-66 0L0 146L66 0z" fill="#7d86a0" stroke="#cfd5e2" strokeWidth={5} strokeLinejoin="round" /><path d="M-18 6L0 112" stroke="#cfd5e2" strokeWidth={5} opacity={0.5} /></g>; })}
    <path d="M0 842H1920" stroke="#4a3a34" strokeWidth={8} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${((i * 160 - sc) % 2240 + 2240) % 2240 - 160} 860h70`} stroke="#4a3a34" strokeWidth={6} strokeLinecap="round" />)}
    <Stand t={t} who="w" x={860} s={0.85} look={0.8} walk={1.1} arm={1.15} />
    <path d={`M1016 ${512}Q${bx - 10} 540 ${bx} ${by + 104}`} fill="none" stroke="#e6d9c5" strokeWidth={5} />
    <g transform={`translate(${bx},${by}) scale(${1 + 0.03 * Math.sin(t * 5)},${1 - 0.03 * Math.sin(t * 5)})`}><circle r={108} fill="rgba(170,210,255,0.16)" stroke="#cfe2fa" strokeWidth={6} /><path d="M-74 -44Q-54 -80 -14 -88" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><path d="M60 74Q84 52 92 18" fill="none" stroke="#ffb0ba" strokeWidth={7} strokeLinecap="round" /><g opacity={lin(t, air, air + 0.3)}><Tx x={0} y={-4} size={36}>その場の</Tx><Tx x={0} y={46} size={46} fill={C.cyan}>空気</Tx></g></g>
  </Svg><Foot from={842} />
    <Label t={t} at={K('2018', '壊さずに')} until={sk} x={90} y={430} w={620} size={54} align="left">壊さずにやり過ごす</Label>
    <Label t={t} at={sk} x={90} y={410} w={660} size={54} align="left" serif color={C.key}>高度な<br />コミュニケーション能力</Label>
  </AbsoluteFill>;
};

// 2019 バーのカウンター。心の声は「対象ではない」、でも顔にも沈黙にも出さない
const S15: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2019', '「ちょっと'), f = K('2019', '不機嫌'), n = K('2019', '無言'), z = K('2019', 'ことはありません');
  const cards: [string, number, number][] = [['不機嫌な顔', f, 390], ['無言', n, 580]];
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#1a1019" />
    {[0, 1].map((r) => <g key={r}><rect x={0} y={330 + r * 210} width={1920} height={14} fill="#6b4630" />{Array.from({length: 22}, (_, i) => { const h = 80 + ((i * 41 + r * 23) % 60), x = 40 + i * 88; return <g key={i} opacity={0.55}><path d={`M${x} ${330 + r * 210}v${-h}q0 -16 12 -20v-30h18v30q12 4 12 20v${h}z`} fill={['#5a3038', '#2f4a3c', '#6d5a2c', '#2b3a5c'][(i + r) % 4]} /><path d={`M${x + 9} ${322 + r * 210}v${-h + 14}`} stroke="#fff" strokeWidth={4} opacity={0.12 + 0.12 * Math.sin(t * 1.5 + i)} /></g>; })}</g>)}
    <circle cx={620} cy={120} r={420} fill="#ffb65a" opacity={0.07} />
    <Person t={t} who="m" x={460} y={520} s={1.2} look={0.8} talk={0.4 + 0.4 * Math.sin(t * 6)} arm={0.25 + 0.2 * Math.sin(t * 2.2)} />
    <Person t={t} who="w" x={1040} y={520} s={1.2} look={-0.8} nod={Math.max(0, Math.sin(t * 3.4)) * 14} blush={0.35} ph={1.3} />
    <rect y={720} width={1920} height={360} fill="#4a2a1e" /><rect y={712} width={1920} height={26} fill="#a8713f" />
    {[640, 860].map((x, i) => <g key={x} transform={`translate(${x},714)`}><path d="M-30 -96H30L22 0H-22z" fill="rgba(220,235,255,0.2)" stroke="#e6eefc" strokeWidth={4} /><path d={`M-27 -60H27L22 -4H-22z`} fill={i ? '#ff9a7a' : '#d9a441'} opacity={0.85} /><rect x={-16} y={-56 + Math.sin(t * 2 + i) * 3} width={24} height={24} rx={4} fill="#fff" opacity={0.6} /></g>)}
    {cards.map(([s, at, y]) => <g key={s} transform={`translate(1600,${y}) rotate(${(1 - go(t, at)) * 12}) scale(${0.7 + 0.3 * back(lin(t, at, at + 0.4))})`} opacity={lin(t, at, at + 0.2)}><rect x={-200} y={-74} width={400} height={148} rx={18} fill="#2b3147" stroke="#7d86a0" strokeWidth={5} /><Tx x={0} y={22} size={62} fill="#cfd5e2">{s}</Tx><path d="M-180 -60L180 60M180 -60L-180 60" stroke={C.rose} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, z, z + 0.5)} opacity={lin(t, z, z + 0.05)} /></g>)}
  </Svg><Foot from={740} />
    <Bubble28 t={t} at={a} x={860} y={140} think rows={['ちょっと恋愛対象ではないな']} size={46} tone="rose" />
  </AbsoluteFill>;
};

// 2020 もし態度に出したら：気まずさのドミノが倒れて、面倒が彼女にのしかかる
const S16: React.FC<P> = ({o}) => {
  const t = useT(o), at = [o + 0.7, K('2020', '場が気まずく'), K('2020', '相手の機嫌'), K('2020', '面倒な')];
  const D: [string, number, number, number, string, number][] = [['無言', 200, 84, 250, '#59607a', 44], ['気まずい', 420, 104, 360, '#4f6796', 40], ['機嫌を損ねる', 720, 128, 500, '#a34a38', 47], ['面倒なこと', 1110, 170, 620, '#c81e36', 27]];
  const last = go(t, at[3], 0.6);
  return <AbsoluteFill style={{background: `rgba(60,10,20,${0.35 * last})`}}><Svg>
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
    {D.map(([s, x, w, h, c, a], i) => { const k = lin(t, at[i], at[i] + 0.45), rot = a * k * k + (i === 3 ? k * Math.sin(t * 7) * 1.2 : 0), sz = Math.min(w * 0.62, (h - 50) / s.length / 1.06); return <g key={s} transform={`rotate(${rot} ${x + w} 838)`}><rect x={x} y={838 - h} width={w} height={h} rx={12} fill={c} stroke="rgba(255,255,255,0.5)" strokeWidth={4} />{[...s].map((ch, j) => <Tx key={j} x={x + w / 2} y={838 - h / 2 - (s.length / 2 - j - 0.84) * sz * 1.06} size={sz} o={lin(t, at[i] - 0.05, at[i] + 0.2)}>{ch}</Tx>)}</g>; })}
    <Stand t={t} who="w" x={1660} s={0.95} look={-0.8} arm={1.35 * last} lean={8 * last} surprise={io(t, at[3], at[3] + 0.5, 0.15) * 2} walk={0} nod={last * Math.sin(t * 7) * 4} />
    {last > 0 && [0, 1, 2].map((i) => { const u = (t * 1.1 + i / 3) % 1; return <path key={i} d={`M${1740 + i * 22} ${430 + u * 110}q-12 22 0 30q12 -8 0 -30z`} fill="#9fc4f5" opacity={1 - u} />; })}
  </Svg><Foot from={842} />
    <Label t={t} at={o + 0.2} until={at[3]} y={140} size={54} color={C.gray}>そんなことをすれば…</Label>
  </AbsoluteFill>;
};

// 2021 礼儀の自動販売機：彼女が押すたび、笑顔・相槌・質問・お礼が出てくる
const S17: React.FC<P> = ({o}) => {
  const t = useT(o), items: [string, string, number][] = [['丁寧な', '笑顔', K('2021', '「丁寧な')], ['心地よい', '相槌', K('2021', '「心地')], ['相手を立てる', '質問', K('2021', '「相手を')], ['礼儀正しい', 'お礼', K('2021', '「礼儀')]], done = K('2021', '完璧に');
  const age = K('2021', '年上'), pos = K('2021', '立場の'), cols = ['#ff8a96', '#8fb0e8', '#7fc49a', C.cyan];
  const mx = mix(-120, 440, ease(lin(t, o + 0.2, pos + 0.2)));
  const press = items.reduce((m, i) => Math.max(m, io(t, i[2] - 0.15, i[2] + 0.45, 0.2)), 0);
  return <AbsoluteFill><Svg>
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
    <rect x={630} y={122} width={690} height={720} rx={26} fill="#7d2233" stroke="#ff8a96" strokeWidth={6} /><rect x={668} y={160} width={614} height={440} rx={14} fill="#fbeed6" /><rect x={668} y={160} width={614} height={440} rx={14} fill="#ffb65a" opacity={0.1 + 0.06 * Math.sin(t * 3)} />
    {Array.from({length: 15}, (_, i) => <circle key={i} cx={660 + i * 45} cy={141} r={8} fill={C.cyan} opacity={0.3 + 0.7 * Math.pow(Math.max(0, Math.sin(t * 4 - i * 0.7)), 2)} />)}
    {items.map(([a, b, at], i) => { const x = 820 + (i % 2) * 310, y = 160 + Math.floor(i / 2) * 218, k = lin(t, at, at + 0.25); return <g key={b}>
      <g transform={`translate(${x},${y + 88})`}><rect x={-126} y={-70} width={252} height={140} rx={18} fill={k > 0 ? cols[i] : '#cfc4b0'} /><g opacity={k}><Tx x={0} y={-16} size={34} fill={INK}>{a}</Tx><Tx x={0} y={42} size={56} fill={INK}>{b}</Tx></g></g>
      <rect x={x - 60} y={y + 174} width={120} height={30} rx={15} fill={t > at && t < at + 0.8 ? C.key : t > at ? '#c9854a' : '#a89c88'} /></g>; })}
    <rect x={720} y={650} width={510} height={136} rx={16} fill="#0b0e1a" stroke="#4d1420" strokeWidth={6} />
    {items.map(([, b, at], i) => { const f = lin(t, at + 0.3, at + 0.7), sl = ease(lin(t, at + 0.8, at + 1.5)), x = mix(980, 150 + (i % 2) * 112, sl), y = mix(mix(630, 742, f * f), 800 - Math.floor(i / 2) * 84, sl); return t < at + 0.3 ? null : <g key={b} transform={`translate(${x},${y}) rotate(${-360 * sl})`} opacity={lin(t, at + 0.3, at + 0.4)}><rect x={-46} y={-38} width={92} height={76} rx={14} fill={cols[i]} stroke="#fff" strokeWidth={4} /><Tx x={0} y={13} size={34} fill={INK}>{b}</Tx></g>; })}
    <Stand t={t} who="m" x={mx} s={0.85} look={0.8} walk={mx < 438 ? 1 : 0} col={t > done ? GOLD : undefined} nod={t > items[0][2] ? Math.max(0, Math.sin(t * 4)) * 10 : 0} />
    <g opacity={lin(t, pos, pos + 0.3)} transform="translate(112,80)"><path d="M334 400l-10 14 8 10 -12 82 18 20 18 -20 -12 -82 8 -10 -10 -14z" fill="#c81e36" /></g>
    <Stand t={t} who="w" x={1560} s={0.95} look={-0.8} arm={0.35 + 0.9 * press} nod={press * 8} />
  </Svg><Foot from={842} />
    <Label t={t} at={age} x={100} y={170} w={460} size={52} color={C.gray}>年上</Label>
    <Label t={t} at={pos} x={80} y={240} w={500} size={52} color={C.cyan}>立場のある大人</Label>
    <Label t={t} at={done} x={1340} y={180} w={480} size={76} serif color={C.key}>完璧</Label>
  </AbsoluteFill>;
};

// 2022 口説きの垂れ幕は外れ、2時間のフライトが静かに安全に着陸する
const S18: React.FC<P> = ({o}) => {
  const t = useT(o), ap = K('2022', 'あなたを'), no = K('2022', 'ではなく'), two = K('2022', '「この2時間'), saf = K('2022', '安全に'), lc = K('2022', '低コスト');
  const inn = out3(lin(t, o, ap + 0.8)), ds = ease(lin(t, two - 0.2, saf + 0.5)), px = mix(2300, 1290, 1 - 0) * 0 + mix(-500, 1220, inn) + 120 * ds, py = mix(330, 690, ds) + Math.sin(t * 2) * 8 * (1 - ds), drop = lin(t, no + 0.3, no + 1.5), rot = 7 * Math.sin(ds * Math.PI), sp = (t - o) * mix(1, 1, ds) * 520;
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1436" /><stop offset="1" stopColor="#3d3358" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#p2-sky)" />
    {Array.from({length: 7}, (_, i) => { const x = ((i * 380 - sp * 0.35) % 2660 + 2660) % 2660 - 300; return <g key={i} opacity={0.16} transform={`translate(${x},${200 + (i * 127) % 340})`}><ellipse rx={130} ry={30} fill="#fff" /><ellipse cx={-30} cy={-24} rx={60} ry={34} fill="#fff" /></g>; })}
    <rect y={808} width={1920} height={280} fill="#1a1c2c" />{Array.from({length: 13}, (_, i) => { const x = ((i * 170 - sp) % 2210 + 2210) % 2210 - 150; return <g key={i}><circle cx={x} cy={816} r={9} fill={C.cyan} /><circle cx={x} cy={816} r={24} fill={C.cyan} opacity={0.18} /><rect x={x} y={866} width={90} height={9} fill="#cfd5e2" opacity={0.5} /></g>; })}
    {/* 垂れ幕 */}
    <g transform={`translate(${px - 330 - drop * 500},${py + drop * drop * 620}) rotate(${-26 * drop})`} opacity={(1 - lin(t, no + 0.75, no + 1.05)) * lin(t, o + 0.3, o + 0.7)}><path d="M0 0H90" stroke="#cfd5e2" strokeWidth={4} opacity={1 - lin(drop, 0, 0.05)} /><path d={`M-790 ${-52 + Math.sin(t * 5) * 8}Q-400 ${-66 + Math.sin(t * 5 + 1) * 10} 0 -50V50Q-400 ${38 + Math.sin(t * 5 + 1) * 10} -790 ${52 + Math.sin(t * 5) * 8}z`} fill="#ffd3d8" /><Tx x={-395} y={14} size={46} fill={INK} o={lin(t, ap, ap + 0.4)}>あなたを落とすためのアプローチ</Tx><path d="M-770 0H-20" stroke={C.rose} strokeWidth={13} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, no - 0.1, no + 0.35)} opacity={lin(t, no - 0.1, no - 0.05)} /></g>
    {/* 飛行機 */}
    <g transform={`translate(${px},${py}) rotate(${rot})`}><g opacity={lin(ds, 0.55, 0.8)}>{[-110, 190].map((x) => <g key={x}><path d={`M${x} 50V100`} stroke="#8891a8" strokeWidth={10} /><circle cx={x} cy={106} r={19} fill="#0b0e1a" stroke="#8891a8" strokeWidth={5} /></g>)}</g>
      <path d="M-230 -30L-310 -170H-240L-120 -50z" fill="#c23a50" /><path d="M-300 -20Q-270 -70 -160 -70H190Q300 -66 340 10Q320 62 200 66H-140Q-250 50 -300 -20z" fill="#f3ece0" /><path d="M-300 -20Q-250 50 -140 66H200Q300 62 334 22H-262z" fill="#d9cdbb" /><path d="M-40 26L-170 128H-90L110 26z" fill="#8891a8" />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={-150 + i * 48} cy={-22} r={14} fill="#27324d" />)}<path d="M222 -52Q276 -44 300 -6H222z" fill="#27324d" /><g transform="translate(244,-22)"><circle r={15} fill={WOMAN28} /></g></g>
    {ds > 0.93 && [0, 1, 2, 3].map((i) => { const u = (t * 1.3 + i / 4) % 1; return <ellipse key={i} cx={px - 180 - u * 260} cy={796 - u * 20} rx={24 + u * 50} ry={10 + u * 14} fill="#fff" opacity={0.22 * (1 - u) * (1 - lin(t, saf + 1.4, saf + 2.2))} />; })}
  </Svg><Foot from={850} />
    <Label t={t} at={two} x={110} y={150} w={800} size={66} align="left" color={C.cyan}>この2時間を</Label>
    <Label t={t} at={K('2022', '穏便に')} x={110} y={245} w={1200} size={62} align="left" serif>穏便に<span style={{opacity: lin(t, saf, saf + 0.3)}}>、安全に終わらせる</span></Label>
    <Label t={t} at={lc} x={110} y={350} w={900} size={84} align="left" serif color={C.key}>低コストな礼儀</Label>
  </AbsoluteFill>;
};

// 2023-2024 帰り道。彼女が通り過ぎるたび、街灯が静かに消えていく
const S19: React.FC<P> = ({o}) => {
  const t = useT(o), cr = K('2023', '一番残酷'), pr = K('2024', '静かに'), sc = (t - o) * 210, X = 1000;
  return <AbsoluteFill style={{background: 'linear-gradient(#060916,#141a33)'}}><Svg>
    {Array.from({length: 13}, (_, i) => { const x = ((i * 210 - sc * 0.4) % 2730 + 2730) % 2730 - 260, h = 170 + (i * 83) % 150; return <g key={i}><path d={`M${x} 800V${800 - h}l85 -60l85 60V800z`} fill="#1a2445" /><rect x={x + 62} y={840 - h} width={44} height={44} fill="#ffcf7d" opacity={x > X - 150 ? 0.4 : 0.05} /></g>; })}
    <rect y={800} width={1920} height={280} fill="#0b0f1e" />
    {Array.from({length: 9}, (_, i) => { const x = 380 + i * 400 - sc, on = 1 - ease(lin(X - 60 - x, 0, 90)); return x < -300 || x > 2200 ? null : <g key={i}><path d={`M${x + 58} 296L${x - 130} 838H${x + 246}z`} fill="#ffd98a" opacity={0.17 * on} /><ellipse cx={x + 58} cy={838} rx={190} ry={20} fill="#ffd98a" opacity={0.2 * on} /><path d={`M${x} 838V290Q${x} 268 ${x + 58} 268`} fill="none" stroke="#3d4663" strokeWidth={13} /><path d={`M${x + 24} 292L${x + 40} 262H${x + 76}L${x + 92} 292z`} fill="#3d4663" /><ellipse cx={x + 58} cy={294} rx={30} ry={9} fill={on > 0.5 ? '#fff0c4' : '#2b3147'} /></g>; })}
    <Stand t={t} who="w" x={X} s={0.9} look={0.8} walk={0.9} dim={0.15} />
  </Svg><Foot from={850} />
    <Label t={t} at={cr} until={L('2024')} y={140} size={80} serif color={C.rose}>一番残酷なポイント</Label>
    <Label t={t} at={K('2024', '女性の心')} y={108} size={42} color={C.gray}>女性の心の中</Label>
    <Label t={t} at={pr} y={164} size={56} serif>静かに処理が進んでいる</Label>
  </AbsoluteFill>;
};

// 2025 心電図：いいところは全部○なのに、ときめきの線だけがずっと平ら
const S20: React.FC<P> = ({o}) => {
  const t = useT(o), good: [string, number][] = [['優しくて感じのいい人', K('2025', 'すごく')], ['お店も素敵', K('2025', 'お店')], ['話も聞いてくれた', K('2025', '話も')], ['嫌なところは一つもない', K('2025', '嫌な')]];
  const but = K('2025', 'でも、'), dk = K('2025', 'ドキッと'), non = K('2025', '一度も'), th = K('2025', '波風'), end = K('2025', '次は'), off = ease(lin(t, end + 0.5, end + 1.4)), f = lin(t, but, but + 0.6);
  let d = ''; for (let x = 0; x <= 1040; x += 8) { const p = ((x / 1040) - (t - o) * 0.22) * 6, u = ((p % 1) + 1) % 1; d += `${x ? 'L' : 'M'}${770 + x} ${640 - (u < 0.05 ? Math.sin(u / 0.05 * Math.PI) * 13 : 0)}`; }
  const gh = 'M1080 640H1210L1240 610L1262 660L1300 470L1342 740L1370 640H1500';
  return <AbsoluteFill><Svg>
    <Person t={t} who="w" x={370} y={400} s={1.0} look={0.7} nod={good.reduce((m, g) => Math.max(m, io(t, g[1], g[1] + 0.7, 0.3)), 0) * 14} lid={0.6 * off} droop={0.35 * off} />
    <g transform="translate(372,492)"><Heart x={0} y={0} s={0.95 * (1 + 0.05 * Math.max(0, Math.sin(t * 5)))} fill={off > 0.5 ? ASH : C.rose} /></g><path d="M406 492C560 492 560 640 706 640" fill="none" stroke="#39435f" strokeWidth={9} />
    <rect x={700} y={120} width={1140} height={716} rx={34} fill="#2b3147" /><rect x={728} y={148} width={1084} height={660} rx={18} fill="#07101f" />
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M${728 + i * 62} 470V808`} stroke="rgba(143,176,232,0.09)" strokeWidth={2} />)}{Array.from({length: 7}, (_, i) => <path key={i} d={`M728 ${470 + i * 56}H1812`} stroke="rgba(143,176,232,0.09)" strokeWidth={2} />)}<path d="M728 470H1812" stroke="#2b3147" strokeWidth={6} />
    <g opacity={1 - 0.55 * f}>{good.map(([s, at], i) => <g key={s} transform={`translate(${776 + (i % 2) * 525},${250 + Math.floor(i / 2) * 116})`} opacity={lin(t, at, at + 0.25)}><circle cx={18} cy={-14} r={26 * back(lin(t, at, at + 0.4))} fill="none" stroke={C.cyan} strokeWidth={9} /><Tx x={62} y={2} size={38} anchor="start">{s}</Tx></g>)}</g>
    <path d={d} fill="none" stroke={off > 0.6 ? ASH : '#9ff0c0'} strokeWidth={7} strokeLinejoin="round" opacity={1 - 0.5 * off} />
    <path d={gh} fill="none" stroke={C.rose} strokeWidth={7} strokeDasharray="14 12" opacity={io(t, dk, non + 0.4, 0.4)} strokeLinejoin="round" strokeDashoffset={-t * 40} />
  </Svg><Foot from={850} />
    <Label t={t} at={dk} until={non + 0.1} x={740} y={490} w={400} size={42} color={C.rose}>ドキッとする瞬間</Label>
    <Label t={t} at={non} until={th} x={728} y={690} w={1084} size={74} serif color={C.rose}>一度もなかった</Label>
    <Label t={t} at={th} until={end} x={728} y={700} w={1084} size={48}>波風立てずに　きちんとお礼</Label>
    <Label t={t} at={end} x={728} y={690} w={1084} size={74} serif>次はもういいかな</Label>
  </AbsoluteFill>;
};

// 2026 男は表彰台を駆け上がり、紙吹雪の中で「成功」を確信する
const S21: React.FC<P> = ({o}) => {
  const t = useT(o), at = [K('2026', '「嫌な'), K('2026', '笑顔も'), K('2026', '成功')], hs = [130, 250, 360], xs = [360, 760, 1160], win = lin(t, at[2], at[2] + 0.3);
  let mx = 190, my = 838; at.forEach((a, i) => { const k = lin(t, a + 0.15, a + 0.6); if (k > 0) { const px = i ? xs[i - 1] + 200 : 190, py = i ? 838 - hs[i - 1] : 838; mx = mix(px, xs[i] + 200, k); my = mix(py, 838 - hs[i], k) - Math.sin(k * Math.PI) * 90; } });
  return <AbsoluteFill><Svg>
    {win > 0 && Array.from({length: 16}, (_, i) => <path key={i} d="M0 0L-46 -1300H46z" fill={C.cyan} opacity={0.1 * win} transform={`translate(1360,340) rotate(${i * 22.5 + t * 12})`} />)}
    {xs.map((x, i) => { const k = out3(lin(t, at[i] - 0.15, at[i] + 0.25)), h = hs[i] * k; return <g key={x}><rect x={x} y={838 - h} width={400} height={h} fill={['#6d5228', '#96722f', '#c99a3c'][i]} /><rect x={x} y={838 - h} width={400} height={Math.min(h, 18)} fill={C.cyan} /><g opacity={k > 0.9 ? lin(t, at[i] + 0.1, at[i] + 0.35) : 0}><Tx x={x + 200} y={i === 2 ? 705 : 838 - h + 88} size={i === 2 ? 120 : 44} fill={i === 2 ? INK : C.white} serif={i === 2}>{['嫌なところ なし', '笑顔も絶えない', '成功'][i]}</Tx></g></g>; })}
    <Stand t={t} who="m" x={mx} g={my + 2} s={0.62} look={0.8} col={win > 0.5 ? GOLD : undefined} arm={win * 1.8} surprise={win * Math.abs(Math.sin(t * 6)) * 2} walk={t < at[0] ? 0.8 : 0} />
    {win > 0 && Array.from({length: 46}, (_, i) => { const y = (t - at[2]) * (300 + (i % 6) * 50) - 60 - (i * 61) % 700; return <rect key={i} x={(i * 173) % 1920 + Math.sin(t * 2 + i) * 26} y={y + 100} width={18} height={11} fill={[C.rose, C.cyan, '#f3ece0', C.key][i % 4]} transform={`rotate(${t * 200 + i * 40} ${(i * 173) % 1920 + 9} ${y + 105})`} opacity={y > 0 ? 0.9 : 0} />; })}
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
  </Svg><Foot from={842} />
    <Label t={t} at={K('2026', '確信して')} x={150} y={250} w={860} size={84} serif align="left" color={C.cyan}>確信している</Label>
  </AbsoluteFill>;
};

// 2027 その裏で：閉店する店。名札が仕分けられ、シャッターが静かに下りきる
const S22: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2027', '「無難で'), b = K('2027', '2回目'), so = K('2027', '仕分け'), sh = K('2027', 'シャッター'), k = ease(lin(t, so - 0.2, E('2027') + 0.1)), dim = io(t, b - 0.3, so + 0.1, 0.35), y = mix(200, 838, k), done = lin(t, sh + 0.6, sh + 1.2);
  return <AbsoluteFill style={{background: '#080b18'}}><Svg>
    <defs><clipPath id="p2-shop"><rect x={760} y={200} width={900} height={638} /></clipPath></defs>
    <rect x={690} y={110} width={1040} height={732} fill="#241722" /><rect x={760} y={200} width={900} height={638} fill="#5a3426" />
    <g clipPath="url(#p2-shop)"><circle cx={1210} cy={250} r={520} fill="#ffb65a" opacity={0.3} />{[330, 470].map((yy) => <g key={yy}><rect x={1330} y={yy} width={300} height={12} fill="#a8713f" />{[0, 1, 2, 3].map((i) => <rect key={i} x={1350 + i * 68} y={yy - 60} width={42} height={60} rx={6} fill={['#c9854a', '#8fb0e8', '#ff8a96', '#7fc49a'][i]} opacity={0.75} />)}</g>)}
      <Stand t={t} who="w" x={1080} g={836} s={1.0} look={-0.8} arm={t > so - 0.4 ? mix(1.8, 0.4, k) : 0.2} nod={io(t, a, a + 1.4, 0.4) * 14} /></g>
    <path d={`M760 ${y}H480L560 838H760z`} fill="#ffb65a" opacity={0.13 * (1 - k)} />
    <g clipPath="url(#p2-shop)">{Array.from({length: 20}, (_, i) => { const yy = y - (i + 1) * 34; return <g key={i}><rect x={760} y={yy} width={900} height={32} fill={i % 2 ? '#7d86a0' : '#8a93ad'} /><rect x={760} y={yy + 27} width={900} height={6} fill="#4d5673" /></g>; })}<rect x={760} y={y - 12} width={900} height={18} fill="#cfd5e2" /></g>
    <rect x={720} y={140} width={980} height={66} rx={10} fill="#39435f" />
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
    <Stand t={t} who="m" x={mix(400, 430, k)} s={1.0} look={0.8} col={k > 0.55 ? ASH : GOLD} droop={done * 0.7} arm={0.5 * (1 - k)} />
    {t > a && <g transform={`translate(395,${mix(150, 215, back(lin(t, a, a + 0.5)))}) rotate(-2)`} opacity={lin(t, a, a + 0.2) * (1 - dim)}><rect x={-270} y={-50} width={540} height={100} rx={12} fill="#f3ece0" /><Tx x={0} y={16} size={44} fill={INK}>無難で感じはいいけれど</Tx></g>}
  </Svg><Foot from={842} />
    <Dim k={dim} o={0.72} />
    <Telop28 t={t} at={b} until={so + 0.1} fx="napkin" y={330} size={108} rows={[[['2回目はなし', true], ['の', false]], [['恋愛対象外', false]]]} />
  </AbsoluteFill>;
};

// 2028 「脈あり」の道しるべを信じて歩いた先は、行き止まり
const S23: React.FC<P> = ({o}) => {
  const t = useT(o), sg: [string, number][] = [['よく笑うなら', K('2028', '「よく笑う')], ['目が合うなら', K('2028', '「目が')], ['お礼が来たら', K('2028', '「帰宅後')]], w = K('2028', '大人の恋愛'), non = K('2028', 'まったく'), V = 330;
  const sc = V * (Math.min(t, w + 0.3) - o), stop = t > w + 0.3, fall = lin(t, non, non + 0.5), wx = 1010 + V * (w + 0.3 - o) - sc;
  return <AbsoluteFill><Svg>
    {Array.from({length: 11}, (_, i) => { const x = ((i * 260 - sc * 0.3) % 2860 + 2860) % 2860 - 300; return <path key={i} d={`M${x} 842L${x + 150} ${520 + (i * 57) % 110}L${x + 330} 842z`} fill="#10172e" />; })}
    <rect y={838} width={1920} height={10} fill="#4a3a34" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${((i * 160 - sc) % 2240 + 2240) % 2240 - 160} 866h80`} stroke="#4a3a34" strokeWidth={6} strokeLinecap="round" />)}
    {sg.map(([s, at], i) => { const x = 1240 + V * (at - o) - sc, k = go(t, at - 0.1, 0.35); return x < -400 || x > 2300 ? null : <g key={s} transform={`translate(${x},838) rotate(${fall * fall * (i % 2 ? -78 : -84)})`}><rect x={-12} y={-560} width={24} height={560} fill="#7a5638" /><g transform={`translate(0,-566) scale(${0.72 + 0.12 * k})`}><path d="M-190 -92H150L230 0L150 92H-190z" fill={fall > 0.3 ? '#59607a' : C.rose} stroke="#ffd0d6" strokeWidth={6} strokeLinejoin="round" /><g opacity={k}><Tx x={-10} y={-20} size={42}>{s}</Tx><Tx x={-10} y={56} size={66} fill={C.cyan}>脈あり</Tx></g></g></g>; })}
    {fall > 0 && sg.map(([s], i) => { const q = lin(t, non + i * 0.22, non + 0.55 + i * 0.22), y = mix(-200, 770 - i * 6, q * q); return <g key={s} transform={`translate(${190 + i * 215},${y}) rotate(${[-24, 13, -9][i] * q + Math.sin(t * 9) * 2 * (1 - lin(t, non + 1, non + 1.6))}) scale(0.62)`}><path d="M-190 -92H150L230 0L150 92H-190z" fill="#59607a" stroke="#a9b0c4" strokeWidth={6} strokeLinejoin="round" /><Tx x={-10} y={-20} size={42} fill="#cfd5e2">{s}</Tx><Tx x={-10} y={56} size={66} fill="#cfd5e2">脈あり</Tx></g>; })}
    {wx < 2000 && <g transform={`translate(${wx},0)`}><rect x={0} y={300} width={900} height={542} fill="#5a3038" />{Array.from({length: 40}, (_, i) => { const r = Math.floor(i / 5); return <rect key={i} x={(i % 5) * 184 - (r % 2) * 90 + 4} y={304 + r * 68} width={176} height={60} rx={5} fill={i % 3 ? '#7a434c' : '#6a3740'} />; })}<rect x={-100} y={300} width={100} height={542} fill="#080b18" opacity={0} /></g>}
    <Stand t={t} who="m" x={mix(760, 880, stop ? ease(lin(t, w + 0.3, w + 0.8)) : 0)} s={0.8} look={0.8} walk={t < w + 0.7 ? 1.3 : 0} col={fall > 0.3 ? ASH : GOLD} droop={fall} surprise={io(t, w + 0.75, w + 1.2, 0.12) * 2.5} lean={-10 * io(t, w + 0.75, w + 1.3, 0.2)} nod={fall * Math.sin(t * 3) * 6} />
  </Svg><Foot from={842} />
    <Label t={t} at={o + 0.2} until={w} y={110} size={44} color={C.gray}>ネットに溢れている表面的なサイン集</Label>
    <Label t={t} at={non} x={1030} y={150} w={820} size={76} serif color={C.rose}>まったく機能しない</Label>
  </AbsoluteFill>;
};

// 2029 大人の女性なら誰でも同じ札を出せる＝礼儀の範囲内
const S24: React.FC<P> = ({o}) => {
  const t = useT(o), who = K('2029', '大人の女性'), low = K('2029', '低コスト'), re = K('2029', '「礼儀」'), rng = K('2029', '範囲内');
  return <AbsoluteFill><Svg>
    <path d="M100 842H1820" stroke="#4a3a34" strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((i) => { const x = 330 + i * 300, a = who + i * 0.14, k = go(t, a, 0.5), r = go(t, low + i * 0.12, 0.35), f = lin(t, re + i * 0.08, re + 0.3 + i * 0.08); return <g key={i}><Stand t={t} who="w" x={x} g={840 + (1 - k) * 60} s={0.76} o={k} look={0.7} ph={i * 1.3} arm={r * 1.75} nod={Math.max(0, Math.sin(t * 3 + i)) * 6} />
      <g transform={`translate(${x + 128},${mix(520, 400, r)}) rotate(${Math.sin(t * 2 + i) * 4})`} opacity={r}><rect x={-72} y={-56} width={144} height={104} rx={14} fill={C.gold} stroke="#fff3cf" strokeWidth={5} /><Tx x={0} y={18} size={56} fill={INK} serif o={f}>礼儀</Tx><Heart x={0} y={-2} s={0.9} o={1 - f} /></g></g>; })}
    <rect x={150} y={264} width={1640} height={594} rx={90} fill="none" stroke={C.key} strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - go(t, rng - 0.2, 1)} opacity={lin(t, rng - 0.2, rng - 0.1)} />
  </Svg><Foot from={862} />
    <Label t={t} at={who} until={re} y={140} size={56}>大人の女性なら<span style={{color: C.cyan}}>誰でも</span></Label>
    <Label t={t} at={re} y={128} size={76} serif color={C.key}>礼儀の範囲内</Label>
  </AbsoluteFill>;
};

// 2030 礼儀と本物の好意。同じカップをかぶせて混ぜられたら、見分けがつかない
const S25: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('2030') + 0.35, b = K('2030', '本物の'), cv = K('2030', '私たち'), q = K('2030', 'どうやって'), dn = ease(lin(t, cv - 0.5, cv)), rot = Math.max(0, t - cv) * 3.6;
  const c = Math.cos(rot), dep = Math.sin(rot);
  const cup = (i: number) => { const s = i ? 1 : -1, x = 960 + s * c * 330, z = s * dep; return {x, z, el: <g key={i} transform={`translate(${x},${700 + z * 34}) scale(${1.05 + z * 0.12})`}>
    <g opacity={1 - dn}><g opacity={lin(t, i ? b : a, (i ? b : a) + 0.3)}>{i ? <Heart x={0} y={-44} s={1.7} /> : <g><rect x={-74} y={-92} width={148} height={92} rx={12} fill={C.gold} /><path d="M-74 -86L0 -30L74 -86" fill="none" stroke="#8a5f1c" strokeWidth={6} /></g>}</g></g>
    <g transform={`translate(0,${-330 * (1 - dn)})`} opacity={lin(t, o, o + 0.4)}><path d="M-86 -220H86L126 0H-126z" fill="#c23a50" stroke="#ffd0d6" strokeWidth={6} strokeLinejoin="round" /><path d="M-118 -44H118M-92 -186H92" stroke="#ffd0d6" strokeWidth={7} opacity={0.6} /></g></g>}; };
  const cs = [cup(0), cup(1)].sort((p, r) => p.z - r.z);
  return <AbsoluteFill><Svg>
    <Person t={t} who="m" x={960} y={330} s={0.92} look={dn < 1 ? (t > b ? 0.8 : -0.8) : cs[1].x > 960 ? 0.8 : -0.8} droop={0.35} nod={Math.sin(t * 6) * 4} />
    <path d="M330 640H1590L1760 800H160z" fill="#7a4a30" /><path d="M160 800H1760V834H160z" fill="#4a2a1e" />
    {cs.map((x) => x.el)}
  </Svg><Foot from={834} />
    <Label t={t} at={a} until={cv} x={430} y={712} w={400} size={54} serif color={C.cyan}>礼儀</Label>
    <Label t={t} at={b} until={cv} x={1090} y={712} w={400} size={54} serif color={C.rose}>本物の好意</Label>
    <Label t={t} at={q} x={1220} y={180} w={600} size={62} serif color={C.key}>どうやって<br />見分ける？</Label>
    <Label t={t} at={q + 0.3} x={200} y={150} w={400} size={190} serif color={C.white}>？</Label>
  </AbsoluteFill>;
};

// 2031-2032 舞台のライトが「愛想」の風船から離れ、布のかかった別の基準へ
const S26: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2031', '「愛想'), b = L('2032'), k0 = K('2032', 'まったく別'), look = K('2032', '目を向ける'), mv = ease(lin(t, b, k0 + 0.9)), sx = mix(500, 1420, mv), dim = io(t, a - 0.3, b + 0.1, 0.35), lift = ease(lin(t, k0 + 0.6, look + 1.4)), df = lin(t, b, b + 1.2);
  return <AbsoluteFill><Svg>
    <defs><radialGradient id="p2-hid"><stop offset="0" stopColor="#ffd98a" stopOpacity={0.75} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="#0a0710" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 82} 0q${20 + Math.sin(t + i) * 4} 400 0 780h82q${20 + Math.sin(t + i + 1) * 4} -380 0 -780z`} fill={i % 2 ? '#2a0f18' : '#3a1520'} />)}
    <rect y={780} width={1920} height={300} fill="#1d1218" />
    <path d={`M${sx * 0.35 + 600} -20L${sx - 250} 838H${sx + 250}L${sx * 0.35 + 660} -20z`} fill="#ffe9b0" opacity={0.2} /><ellipse cx={sx} cy={838} rx={270} ry={34} fill="#ffe9b0" opacity={0.32} />
    {/* 愛想の風船 */}
    <g opacity={mix(1, 0.4, mv)}><rect x={410} y={690} width={180} height={150} fill="#4a3a34" /><rect x={396} y={676} width={208} height={24} rx={6} fill="#6b4630" /><path d={`M500 676Q${490 + Math.sin(t * 2) * 10} 600 500 ${mix(540, 600, df)}`} fill="none" stroke="#e6d9c5" strokeWidth={4} /><g transform={`translate(${500 + Math.sin(t * 1.4) * 10},${mix(430, 560, df)}) scale(${1 - 0.5 * df},${1 - 0.55 * df}) rotate(${df * 24})`}><path d="M0 116C-150 20 -110 -130 0 -128C110 -130 150 20 0 116z" fill="#ff8a96" /><path d="M-60 -60Q-44 -94 -14 -100" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.7} /><Tx x={0} y={16} size={72} fill={INK} serif o={lin(t, b - 0.3, b)}>愛想</Tx></g></g>
    {/* 布の下の別の基準 */}
    <g opacity={0.25 + 0.75 * mv}><circle cx={1420} cy={600} r={360 + Math.sin(t * 3) * 14} fill="url(#p2-hid)" opacity={lift} />{Array.from({length: 10}, (_, i) => <path key={i} d="M0 0L-22 -420H22z" fill={C.cyan} opacity={0.13 * lift} transform={`translate(1420,640) rotate(${-90 + i * 20 + Math.sin(t) * 6})`} />)}
      <rect x={1310} y={690} width={220} height={150} fill="#4a3a34" /><rect x={1294} y={676} width={252} height={24} rx={6} fill={C.gold} /><rect x={1330} y={600} width={180} height={76} fill="#ffe9b0" opacity={lift} />
      <path d={`M1280 ${690 - lift * 60}Q1300 460 1420 ${410 - lift * 34}Q1540 460 1560 ${690 - lift * 60 + Math.sin(t * 3) * 5}q-35 -26 -70 0t-70 0t-70 0t-70 0z`} fill="#8c2f45" stroke="#c98a8e" strokeWidth={4} /><path d={`M1360 ${660 - lift * 60}Q1370 520 1410 450M1480 ${660 - lift * 60}Q1470 540 1436 450`} fill="none" stroke="#5a1a2a" strokeWidth={6} /></g>
    <Stand t={t} who="m" x={mix(900, 1110, ease(lin(t, k0 + 0.3, look + 1.2)))} s={0.92} look={mv > 0.35 ? 0.8 : -0.8} walk={t > k0 + 0.3 && t < look + 1.1 ? 0.8 : 0} arm={0.9 * lin(t, look + 0.9, look + 1.4)} col={lift > 0.5 ? GOLD : undefined} />
  </Svg><Foot from={842} />
    <Dim k={dim} o={0.86} />
    <Telop28 t={t} at={a} until={b + 0.1} fx="slideKey" y={360} size={112} rows={[[['見るべきは', false]], [['愛想', true], ['ではない', false]]]} />
    <Label t={t} at={k0} y={140} size={84} serif color={C.cyan}>まったく別の基準</Label>
  </AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: S0}, {from: '2001', comp: S1}, {from: '2003', comp: S2}, {from: '2005', comp: S3, in: 'slide'}, {from: '2007', comp: S4},
  {from: '2008', comp: S5, source: 'Haselton & Buss, 2000'}, {from: '2009', comp: S6, source: 'Haselton & Buss, 2000', in: 'wipe'}, {from: '2010', comp: S7}, {from: '2011', comp: S8, in: 'slide'}, {from: '2012', comp: S9},
  {from: '2013', comp: S10, in: 'wipe'}, {from: '2015', comp: S11}, {from: '2016', comp: S12, in: 'slide'}, {from: '2017', comp: S13}, {from: '2018', comp: S14, in: 'wipe'}, {from: '2019', comp: S15},
  {from: '2020', comp: S16, in: 'slide'}, {from: '2021', comp: S17}, {from: '2022', comp: S18, in: 'wipe'}, {from: '2023', comp: S19}, {from: '2025', comp: S20}, {from: '2026', comp: S21, in: 'slide'},
  {from: '2027', comp: S22}, {from: '2028', comp: S23, in: 'wipe'}, {from: '2029', comp: S24}, {from: '2030', comp: S25, in: 'slide'}, {from: '2031', comp: S26},
];
