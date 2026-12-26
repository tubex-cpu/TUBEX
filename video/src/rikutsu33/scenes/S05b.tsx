// 第3章の後半（05001〜05064）：女性の頭の中の時間経過（15分→45分→90分→解散直後）→ 情報交換と感情の共有の違い → 40代の逆転 → 心だけに触れる方程式 → 第4章へ
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter33';
import {C, F, Cam, Dim33, Label, P, Telop33, back, clock, io, lin, mix, out3, useT} from '../core';
import {Armor, Bubble, City, Foot, Glow, GOLDMAN, GRAY, HeadView, Heart, Lamp, Mask, Monitor, Near, Person, Restaurant, Room, Street, Svg, Train, Wine, Dish} from '../kit';

const {L, E, K, amp} = clock(4);
const on = (t: number, a: number, d = 0.6) => out3(lin(t, a, a + d));
const INK = '#1a1426', PAPER = '#fbf6ea', COLD = '#7fa2e8';
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; serif?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 40, c = C.white, serif, a = 'middle', o = 1, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o}>{children}</text>;
/** 札（中心 x,y） */
const Card: React.FC<{x: number; y: number; w?: number; h?: number; r?: number; s?: number; o?: number; bg?: string; c?: string; k?: number; children: React.ReactNode}> = ({x, y, w = 230, h = 92, r = 0, s = 42, o = 1, bg = PAPER, c = INK, k = 1, children}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} opacity={o}><rect x={-w / 2 + 5} y={-h / 2 + 8} width={w} height={h} rx={14} fill="#000" opacity={0.35} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={bg} /><text y={s * 0.36} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={s} fill={c}>{children}</text></g>;
/** 店の時計：m＝始まってからの分。1周目は金、2周目は赤で塗り足す */
const Clk: React.FC<{x: number; y: number; r?: number; m: number; label?: string}> = ({x, y, r = 92, m, label}) => {
  const pie = (d: number, col: string) => { const a = Math.min(359.9, d) * Math.PI / 180; return d > 0.5 ? <path d={`M0 0V${-r + 12}A${r - 12} ${r - 12} 0 ${d > 180 ? 1 : 0} 1 ${(r - 12) * Math.sin(a)} ${-(r - 12) * Math.cos(a)}z`} fill={col} /> : null; };
  return <g transform={`translate(${x},${y})`}><circle r={r + 10} fill="#5b3a26" /><circle r={r} fill={PAPER} />{pie(Math.min(60, m) * 6, '#ecc274')}{pie(Math.max(0, m - 60) * 6, '#e0566a')}{Array.from({length: 12}, (_, i) => <rect key={i} x={-3} y={-r + 6} width={6} height={i % 3 ? 10 : 18} fill={INK} transform={`rotate(${i * 30})`} />)}<g transform={`rotate(${m * 6})`}><rect x={-5} y={-r + 20} width={10} height={r - 10} rx={5} fill={INK} /></g><circle r={11} fill={INK} />{label && <text y={r + 66} textAnchor="middle" fontFamily={F.serif} fontWeight={900} fontSize={50} fill={C.cyan}>{label}</text>}</g>;
};
/** 減っていくろうそく。h＝残りの長さ（px） */
const Wax: React.FC<{x: number; y: number; t: number; h: number; s?: number; fire?: number}> = ({x, y, t, h, s = 1, fire = 1}) => { const f = (1 + 0.1 * Math.sin(t * 9) + 0.06 * Math.sin(t * 21)) * fire; return <g transform={`translate(${x},${y}) scale(${s})`}><Glow x={0} y={-h - 26} r={190 * f} o={0.55} /><ellipse rx={44} ry={11} fill="#8a6a34" /><path d={`M-17 0V${-h}Q0 ${-h - 7} 17 ${-h}V0z`} fill="#f4e8cf" /><path d={`M-17 ${-h + 4}q-7 12 0 24M17 ${-h + 8}q8 14 1 ${20 + (120 - h) * 0.2}`} stroke="#fffaf0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={h > 40 ? 1 : 0} /><path d={`M0 ${-h - 52 * f}C18 ${-h - 28} 15 ${-h - 8} 0 ${-h - 4}C-15 ${-h - 8} -18 ${-h - 28} 0 ${-h - 52 * f}z`} fill="#ffc45e" /><path d={`M0 ${-h - 28 * f}C8 ${-h - 16} 6 ${-h - 8} 0 ${-h - 6}C-6 ${-h - 8} -8 ${-h - 16} 0 ${-h - 28 * f}z`} fill="#fff3cf" /></g>; };
const Steam: React.FC<{x: number; y: number; t: number; o?: number}> = ({x, y, t, o = 1}) => <g fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35 * o}>{[-24, 4, 30].map((d, i) => <path key={d} d={`M${x + d} ${y}q${12 * Math.sin(t * 2 + i)} -24 0 -46t${8 * Math.sin(t * 1.6 + i)} -40`} />)}</g>;
const Bg: React.FC<{a: string; b?: string; at?: string}> = ({a, b = '#070912', at = '50% 35%'}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at ${at}, ${a}, ${b} 72%)`}} />;
const Gap: React.FC<{a: number; b: number; y: number; o?: number}> = ({a, b, y, o = 1}) => <g opacity={o} stroke={C.cyan} strokeWidth={6} strokeLinecap="round"><path d={`M${a} ${y}H${b}`} strokeDasharray="4 16" /><path d={`M${a} ${y - 22}v44M${b} ${y - 22}v44`} /></g>;

const Cam0: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => <g transform={`translate(${1410 * (1 - (0.94 + 0.06 * k))},${500 * (1 - (0.94 + 0.06 * k))}) scale(${0.94 + 0.06 * k})`}>{children}</g>;

// 23-24 左＝札を渡し合う／右＝心を渡し合う。1つの「仕事の話題」が2つに割れる
const D1: React.FC<P> = ({o}) => {
  const t = useT(o), i0 = K('04013', '情報交換'), e0 = K('04013', '感情の'), d = K('04013', '決定的'), b = L('04014'), ss = K('04014', '2つは'), nx = L('04015'), dr = back(lin(t, b, b + 0.7)), sp = on(t, ss - 0.4, 0.9), pg = (t * 0.55) % 1;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(90deg,#16233f 49.6%,#d9b36a 49.7%,#d9b36a 50.3%,#4a1a28 50.4%)'}} /><Svg><Lamp x={480} y={130} t={t} s={1} cone={680} color="#bcd4ff" on={0.7} /><Lamp x={1440} y={130} t={t} s={1} cone={680} /><rect y={830} width={1920} height={250} fill="rgba(5,6,14,0.6)" />
      {[0, 960].map((x, i) => <g key={x} transform={`translate(${x},0)`}><Person t={t} who="m" x={220} y={510} s={0.72} arm={0.6 + 0.2 * Math.sin(t * 3)} col={i ? GOLDMAN : undefined} /><Person t={t} who="w" x={740} y={510} s={0.72} look={-0.5} arm={0.6 - 0.2 * Math.sin(t * 3)} blush={i * 0.7} surprise={i * 0.4 * Math.abs(Math.sin(t * 5))} /></g>)}
      <g opacity={on(t, i0)}>{[0, 0.5].map((q, i) => { const k = (pg + q) % 1; return <Card key={q} x={i ? mix(640, 320, k) : mix(320, 640, k)} y={(i ? 640 : 560) - 40 * Math.sin(Math.PI * k)} w={130} h={74} s={34} o={io(k, 0, 1, 0.12)} bg="#dbe5f4">情報</Card>; })}</g>
      <g opacity={on(t, e0)}>{[0, 0.5].map((q, i) => { const k = (pg + q) % 1; return <Heart key={q} t={t + i} x={i ? mix(1600, 1280, k) : mix(1280, 1600, k)} y={(i ? 640 : 560) - 40 * Math.sin(Math.PI * k)} s={0.62} o={io(k, 0, 1, 0.12)} />; })}</g>
      {t > b - 0.1 && [0, 1].map((s) => <g key={s} transform={`translate(${960 + (s ? 1 : -1) * 480 * sp},${mix(-60, 380, dr)})`}><clipPath id={`d1${s}`}><rect x={s && sp < 0.02 ? 0 : -400} y={-80} width={s === 0 && sp < 0.02 ? 400 : 800} height={160} /></clipPath><g clipPath={`url(#d1${s})`}><rect x={-190} y={-52} width={380} height={104} rx={52} fill={sp > 0.5 ? (s ? '#ffb9a8' : '#c3d3ee') : PAPER} /><Tx x={0} y={17} s={50} c={INK}>仕事の話題</Tx></g></g>)}</Svg>
    <Label t={t} at={i0} x={0} w={960} y={190} size={78} serif color="#c3d6ff">情報交換</Label><Label t={t} at={e0} x={960} w={960} y={190} size={78} serif color={C.cyan}>感情の共有</Label>
    <Dim33 t={t} at={d} until={b - 0.1} k={0.7} /><Telop33 t={t} at={d - 0.1} until={b + 0.05} fx="deep" rows={[[['決定的な', false], ['違い', true]]]} y={420} size={140} /><Foot from={880} /></AbsoluteFill>;
};

// 25-27 情報交換：冷えた灯りの店。卓の上の心電図は真っ平ら
const D2: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('04016'), b = L('04017'), nx = L('04018');
  return <AbsoluteFill><Restaurant t={t} warm={0.45} top={780} near={false} px={lin(t, o, nx) - 0.5}><Person t={t} who="m" x={400} y={530} s={1} talk={t < E('04016') ? amp(t) : 0} col={GRAY} /><Person t={t} who="w" x={1520} y={530} s={1} look={-0.5} talk={t > b ? amp(t) : 0} /><Mask t={t} x={1504} y={462} s={1.02} /></Restaurant>
    <Svg><Monitor t={t} x={540} y={560} w={840} h={350} level={() => 0} note="動いていない" /></Svg>
    <Label t={t} at={o} until={a} y={170} size={84} serif color="#c3d6ff">情報交換</Label><Label t={t} at={o + 0.7} until={a} y={300} size={46} color={C.white}>心が1ミリも動かない会話</Label>
    <Bubble t={t} at={a} until={nx} x={330} y={110} rows={['普段どんなお仕事', 'されてるんですか？']} size={52} /><Bubble t={t} at={b} until={nx} x={1060} y={280} rows={['広告の営業です']} side="r" size={52} tone="rose" /></AbsoluteFill>;
};

const jump = (a: number, b: number) => (q: number) => lin(q, a, b);
// 30-31 感情の共有：同じ店、同じ仕事の話。灯りがともり、線が跳ねはじめる
const D4: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('04021'), h = K('04021', '板挟み'), h2 = K('04021', '飲み込む'), nx = L('04022'), lv = (q: number) => 0.6 * lin(q, h - 0.3, h + 0.5) + 0.52 * lin(q, h2 - 0.2, h2 + 0.6);
  return <AbsoluteFill><Restaurant t={t} warm={mix(0.45, 1.15, on(t, o, 1.6))} top={780} near={false} px={lin(t, o, nx) - 0.5}><Person t={t} who="m" x={400} y={565} s={1} col={GOLDMAN} talk={t > a ? amp(t) : 0} arm={0.4 * on(t, a)} lean={5 * on(t, h)} /><Person t={t} who="w" x={1520} y={530} s={1} look={-0.5} surprise={lv(t) * 0.4 * Math.abs(Math.sin(t * 4))} blush={Math.min(1, lv(t))} lean={4 * lv(t)} /><Mask t={t} x={1504} y={462} s={1.02} crack={lin(t, h, h2 + 0.6)} /></Restaurant>
    <Svg><Monitor t={t} x={540} y={560} w={840} h={350} level={lv} note={lv(t) < 0.12 ? '動いていない' : '大きく振れた'} sec={4} /></Svg>
    <Label t={t} at={o} until={a} y={170} size={84} serif color={C.cyan}>感情の共有</Label><Label t={t} at={o + 0.7} until={a} y={300} size={46}>心が大きく揺れる会話</Label>
    <Bubble t={t} at={a} until={nx} x={420} y={84} rows={['広告の営業って、クライアントと', '社内の板挟みになって、', '本当は言いたいこと', '飲み込む場面多くない？']} size={46} tone="gold" /></AbsoluteFill>;
};

// 32 画面いっぱいの波。仮面が割れて落ちる
const D5: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('04022', '一番'), b = K('04022', '心が'), nx = L('04023'), off = lin(t, b, b + 1.3);
  return <AbsoluteFill><Bg a="#5a1c2c" /><Svg><Monitor t={t} x={70} y={410} w={1780} h={500} level={(q) => 0.75 + 0.42 * lin(q, a, b)} label="" sec={5} /><Tx x={960} y={885} s={34} c={C.rose}>彼女の心が、大きく振れた</Tx><Person t={t} who="m" x={230} y={580} s={0.72} col={GOLDMAN} talk={amp(t)} arm={0.45} /><Glow x={1620} y={520} r={360} o={0.5 * on(t, b)} /><Person t={t} who="w" x={1620} y={480} s={0.95} look={-0.5} surprise={0.8 * Math.abs(Math.sin(t * 5)) * on(t, a)} blush={on(t, b)} arm={0.5 * on(t, b)} /><Mask t={t} x={1606} y={414} s={0.97} crack={on(t, a, 0.4) } off={off} /></Svg>
    <Bubble t={t} at={o} until={nx} x={170} y={84} rows={['俺も昔そうだったから分かるんだけど、', '一番『うわ、もう無理』って', '心が折れそうになる瞬間って', 'どういうとき？']} size={46} tone="gold" /><Foot from={910} /></AbsoluteFill>;
};

// 33-35 4つの話題が札になって、引き出し「情報（データ）」にしまわれていく
const D6: React.FC<P> = ({o}) => {
  const t = useT(o), w = [['仕事の内容', '仕事'], ['好きな食べ物', '好きな']], ks = w.map((x) => K('04023', x[1])), b = K('04023', 'どれだけ'), al = K('04023', 'ただの'), nx = L('04024');
  return <AbsoluteFill><Bg a="#22304a" at="50% 60%" /><Cam t={t} a={o} b={nx} from={[1.05, 0, 10]} to={[1, 0, 0]}><Svg>
      <rect x={420} y={560} width={1080} height={330} rx={12} fill="#56617e" /><rect x={420} y={560} width={1080} height={26} fill="#8d97b5" /><path d="M470 590H1450L1500 660H420z" fill="#0c1224" />
      {w.map((x, i) => { const k = back(lin(t, ks[i] - 0.15, ks[i] + 0.4)), f = lin(t, b + 0.2 + i * 0.45, b + 0.9 + i * 0.45), e = f * f; return t > ks[i] - 0.15 ? <g key={i} opacity={1 - lin(f, 0.92, 1)}><Card x={mix(560 + i * 800, 780 + i * 360, e)} y={mix(330 + 10 * Math.sin(t * 2 + i), 700, e)} w={420} h={160} s={44} k={k * (1 - 0.42 * e)} r={(i % 2 ? 2 : -2) * (1 - f)} bg="#dbe5f4">{x[0]}</Card></g> : null; })}
      {t > al + 0.2 && Array.from({length: 7}, (_, i) => { const u = ((t - al - 0.2) * 0.9 + i / 7) % 1, st = t - al - 0.2 - (1 - i / 7) / 0.9; return i / 7 > 0.99 || (st < 0 && u > (t - al - 0.2) * 0.9) ? null : <Card key={i} x={600 + ((i * 3) % 7) * 120} y={mix(80, 690, u * u)} w={128} h={70} s={34} r={(i * 7) % 13 - 6} o={io(u, 0, 1, 0.1)} bg="#dbe5f4">情報</Card>; })}
      <rect x={400} y={680} width={1120} height={220} rx={14} fill="#6f7b9c" stroke="#a9b3cf" strokeWidth={6} /><rect x={900} y={846} width={120} height={20} rx={10} fill="#2b3147" /><rect x={620} y={716} width={680} height={104} rx={8} fill={PAPER} opacity={0.3 + 0.7 * on(t, al - 0.3)} /><Tx x={960} y={790} s={62} c={INK} o={on(t, al - 0.2)}>ただのデータ</Tx></Svg></Cam><Foot from={905} /></AbsoluteFill>;
};

// 36 データが2人の間をぐるぐる回る。真ん中の心は石のまま
const D7: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('04024', '恋は'), nx = L('04025');
  return <AbsoluteFill><Bg a="#1c2438" /><Svg><Person t={t} who="m" x={360} y={430} s={1} col={GRAY} arm={0.6 + 0.2 * Math.sin(t * 4)} /><Person t={t} who="w" x={1560} y={430} s={1} look={-0.5} arm={0.6 - 0.2 * Math.sin(t * 4)} /><ellipse cx={960} cy={560} rx={500} ry={210} fill="none" stroke="#46557e" strokeWidth={8} strokeDasharray="22 18" strokeDashoffset={-t * 120} />
      <g transform={`rotate(${Math.sin(t * 0.8) * 1.2},960,640)`}><Heart t={t} x={960} y={550} s={1.9} beat={0} warm={0} /><path d="M900 500l40 34 -20 40 46 30M1010 520l-20 44 30 26" fill="none" stroke="#3a4560" strokeWidth={8} /></g>
      {Array.from({length: 8}, (_, i) => { const a = t * 1.5 + i * Math.PI / 4; return <Card key={i} x={960 + 500 * Math.cos(a)} y={560 + 210 * Math.sin(a)} w={128} h={70} s={34} bg="#dbe5f4" k={0.85 + 0.2 * Math.sin(a)}>情報</Card>; })}</Svg>
    <Dim33 t={t} at={b} until={nx + 0.1} k={0.35} /><Telop33 t={t} at={b - 0.1} until={nx + 0.1} fx="ripple" rows={[[['恋は', false], ['始まらない', true]]]} y={130} size={104} /><Foot from={880} /></AbsoluteFill>;
};

// 37 女が自分の手で仮面を外す。隠していた素顔が、男の前でこぼれる
const D8: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('04025', '激しく'), b = K('04025', '普段は'), c = K('04025', '素顔'), d = K('04025', '思わず'), nx = L('tail'), off = lin(t, d - 0.3, d + 1.1), z = on(t, b - 0.2, 1.4), lv = (q: number) => 0.15 + 0.6 * io(q, a, b + 0.4) + 0.97 * lin(q, d - 0.2, d + 0.3);
  return <AbsoluteFill><Bg a={t > d ? '#6b2434' : '#3a1c30'} at="58% 40%" /><AbsoluteFill style={{transform: `translate(${-90 * z}px,${20 * z}px) scale(${1 + 0.16 * z})`, transformOrigin: '55% 40%'}}><Svg><Lamp x={1010} y={90} t={t} s={1.5} cone={860} on={0.8} /><Person t={t} who="m" x={500} y={500} s={1} col={GOLDMAN} nod={6 * Math.max(0, Math.sin(t * 1.6))} /><Glow x={1020} y={420} r={mix(120, 620, on(t, d))} o={0.6 * on(t, d)} color="#ff9a7a" />
      <Person t={t} who="w" x={1020} y={470} s={1.3} look={-0.5} arm={0.9 * io(t, c - 0.3, d + 1)} blush={on(t, d)} surprise={0.6 * io(t, d, d + 2) * Math.abs(Math.sin(t * 6))} /><Heart t={t} x={1020} y={640} s={0.4 + 0.75 * on(t, d)} o={0.3 + 0.7 * on(t, d)} beat={1.3} /><Mask t={t} x={1000} y={384} s={1.33} off={off} />
      <g opacity={io(t, a, b + 0.2)} stroke={C.rose} strokeWidth={9} strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map((i) => { const g = i * Math.PI / 3 + 0.4, r = 230 + 26 * Math.sin(t * 8 + i); return <path key={i} d={`M${1020 + r * Math.cos(g)} ${470 + r * Math.sin(g)}L${1020 + (r + 50) * Math.cos(g)} ${470 + (r + 50) * Math.sin(g)}`} />; })}</g></Svg></AbsoluteFill>
    <Svg><Monitor t={t} x={1290} y={180} w={560} h={300} level={lv} note={t > d ? '大きく振れた' : undefined} label="心の動き" sec={4} /></Svg>
    <Label t={t} at={c - 0.2} until={nx} x={1290} w={560} y={530} size={64} serif color={C.cyan}>誰にも見せない</Label><Label t={t} at={c + 0.2} until={nx} x={1290} w={560} y={620} size={84} serif color={C.white}>素顔</Label><Foot from={870} /></AbsoluteFill>;
};

const TL_END = L('tail') + 3;
// 28-29 会話が続いても、画面いっぱいの線は一度も跳ねない
const D3: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('04019'), nx = L('04020');
  return <AbsoluteFill><Bg a="#16233f" /><Svg><Monitor t={t} x={70} y={330} w={1780} h={570} level={() => 0} note="動いていない" sec={7} /><Person t={t} who="m" x={250} y={580} s={0.72} talk={t < E('04018') ? amp(t) : 0} col={GRAY} nod={10 * io(t, o, o + 1.2)} /><Person t={t} who="w" x={1670} y={580} s={0.72} look={-0.5} talk={t > b ? amp(t) : 0} /><Mask t={t} x={1658} y={532} s={0.74} /></Svg>
    <Bubble t={t} at={o} until={nx} x={150} y={100} rows={['大変そうですね！', '残業多いんですか？']} size={54} /><Bubble t={t} at={b} until={nx} x={1120} y={160} rows={['まあ月末は多いですね']} side="r" size={54} tone="rose" /><Foot from={910} /></AbsoluteFill>;
};

export const SCENES: Scene[] = [{from: '04013', comp: D1, in: 'wipe'}, {from: '04015', comp: D2}, {from: '04018', comp: D3}, {from: '04020', comp: D4, in: 'wipe'}, {from: '04022', comp: D5}, {from: '04023', comp: D6, in: 'up'}, {from: '04024', comp: D7}, {from: '04025', comp: D8}];
