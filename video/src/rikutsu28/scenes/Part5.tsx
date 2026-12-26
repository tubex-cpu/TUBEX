// パート5（5001〜5071）「ただのいい人」から引き上げる4つの設計。時刻は clock(5) の L／E／K で台本の行と言葉から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter28';
import {C, Cam, F, Label, P, Telop28, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble28, Candle28, DinnerStage, Dish, Face, Foot, HeadView, Person, Wine} from '../cast';

const {L, E, K} = clock(5);
const GR = '#6d7387', GO = '#ffe2a8', INK = '#1b1420', PAPER = '#f3ece0';
type Ch = {children?: React.ReactNode};
const Svg: React.FC<Ch> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const on = (t: number, a: number, d = 0.4) => out3(lin(t, a, a + d));
const hexMix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
/** SVG の文字 */
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; serif?: boolean} & Ch> = ({x, y, s = 40, c = C.white, o = 1, a = 'middle', serif, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o} letterSpacing={1}>{children}</text>;
/** 前へ出した手の先の位置（Person の arm と同じ計算） */
const hand = (x: number, y: number, s: number, arm: number, dir = 1): [number, number] => { const r = (arm * 75 * Math.PI) / 180; return [x + dir * Math.sin(r) * 178 * s, y + 48 * s + Math.cos(r) * 178 * s]; };
/** 線で書く大きな× */
const Cross: React.FC<{x: number; y: number; r?: number; t: number; at: number; w?: number}> = ({x, y, r = 90, t, at, w = 20}) => <g transform={`translate(${x},${y})`} fill="none" stroke={C.rose} strokeWidth={w} strokeLinecap="round">{t >= at && <path d={`M${-r} ${-r}L${r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at, 0.3)} />}{t >= at + 0.18 && <path d={`M${r} ${-r}L${-r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at + 0.18, 0.3)} />}</g>;
const Heart: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; fill?: number; id?: string}> = ({x, y, s = 1, c = C.rose, o = 1, fill, id}) => { const d = 'M0 44C-78 -8 -44 -62 0 -28C44 -62 78 -8 0 44z'; return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>{fill === undefined ? <path d={d} fill={c} /> : <><clipPath id={id}><path d={d} /></clipPath><rect x={-70} y={46 - 96 * fill} width={140} height={100} fill={c} clipPath={`url(#${id})`} /><path d={d} fill="none" stroke={c} strokeWidth={5} /></>}</g>; };
/** 一瞬暗くして強調テロップを出すための幕 */
const Dim: React.FC<{t: number; a: number; b: number; k?: number}> = ({t, a, b, k = 0.8}) => <AbsoluteFill style={{background: '#04060d', opacity: k * io(t, a - 0.3, b + 0.1, 0.35)}} />;
/** せりふを1文ずつ出す吹き出し。xr＝右端をそろえる位置（右の人物のせりふ用） */
const Say: React.FC<{t: number; end: number; x?: number; xr?: number; y: number; size?: number; side?: 'l' | 'r'; tone?: 'plain' | 'gold' | 'rose'; think?: boolean; list: [number, string[]][]}> = ({t, end, list, x = 0, xr, size = 40, ...b}) => <>{list.map(([at, rows], i) => { const nx = list[i + 1]?.[0], last = nx === undefined, u = last ? end : nx - 0.12, a = at - (i ? 0.12 : 0); return t >= a && t < u ? <Bubble28 key={i} t={t} at={a} until={last ? end : undefined} rows={rows} size={size} x={xr === undefined ? x : xr - Math.max(...rows.map((q) => q.length)) * size - 68} {...b} /> : null; })}</>;
/** 心電図の線：beats の x で跳ねる */
const ecg = (x0: number, x1: number, y: number, beats: [number, number][]) => { let d = `M${x0} ${y}`; for (const [x, h] of beats) d += `L${x - 34} ${y}L${x - 20} ${y - h * 0.16}L${x - 10} ${y + h * 0.14}L${x} ${y - h}L${x + 14} ${y + h * 0.42}L${x + 26} ${y}`; return d + `L${x1} ${y}`; };
/** 夜の街。sx＝流れる量 */
const Night: React.FC<{t: number; sx?: number; ground?: number}> = ({t, sx = 0, ground = 800}) => <g>
  <rect width={1920} height={1080} fill="#0b1020" />
  {Array.from({length: 15}, (_, i) => { const w = 150, h = 260 + ((i * 97) % 260), x = ((i * w - sx * 0.4) % 2250 + 2250) % 2250 - 170; return <g key={i}><rect x={x} y={ground - h} width={w - 8} height={h} fill={i % 2 ? '#151d36' : '#11182e'} />{Array.from({length: 8}, (_, j) => <rect key={j} x={x + 24 + (j % 2) * 58} y={ground - h + 30 + Math.floor(j / 2) * 56} width={30} height={26} fill="#ffcf7d" opacity={((i * 3 + j * 5) % 4 === 0 ? 0.5 : 0.09) * (0.85 + 0.15 * Math.sin(t + i + j))} />)}</g>; })}
  <rect y={ground} width={1920} height={1080 - ground} fill="#1b2136" /><path d={`M0 ${ground}H1920`} stroke="#3c4663" strokeWidth={5} />
</g>;
const Cup: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-46 -70H46L36 20Q34 34 20 34H-20Q-34 34 -36 20z" fill={PAPER} /><path d="M44 -52C86 -56 80 6 38 0" fill="none" stroke={PAPER} strokeWidth={12} /><ellipse cy={-70} rx={46} ry={10} fill="#5a3420" /><ellipse cy={40} rx={70} ry={10} fill="#cdbfa9" />{[-18, 14].map((q, i) => <path key={i} d={`M${q} -92q${10 * Math.sin(t * 2 + i)} -20 0 -36t0 -34`} fill="none" stroke="rgba(243,236,224,0.55)" strokeWidth={6} strokeLinecap="round" />)}</g>;
const Tea: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-14} y={-74} width={28} height={20} rx={4} fill="#ff7a2e" /><path d="M-14 -54H14L28 -30V62Q28 72 18 72H-18Q-28 72 -28 62V-30z" fill="#b98a3e" /><rect x={-28} y={-18} width={56} height={56} fill="#f3ece0" /><path d="M0 -8C20 2 16 24 0 30C-16 24 -20 2 0 -8z" fill="#5f9150" /></g>;
/** 設計1〜4 の見出し。文は台本の見出しの言葉 */
const SecHead: React.FC<{t: number; at: number; n: number; rows: [string, boolean][]; x: number; y: number; w: number; size?: number; align?: 'left' | 'center' | 'right'}> = ({t, at, n, rows, x, y, w, size = 76, align = 'left'}) => <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align}}>
  <div style={{display: 'inline-block', padding: '6px 30px', border: `3px solid ${C.cyan}`, borderRadius: 40, fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.cyan, letterSpacing: 6, opacity: on(t, at), transform: `translateY(${(1 - on(t, at)) * 20}px)`}}>設計{n}</div>
  {rows.map(([s, h], i) => <div key={i} style={{overflow: 'hidden', marginTop: i ? 0 : 20}}><div style={{fontFamily: F.serif, fontWeight: 900, fontSize: size, lineHeight: 1.4, whiteSpace: 'nowrap', color: h ? C.key : C.white, transform: `translateY(${(1 - on(t, at + 0.25 + i * 0.22, 0.6)) * 110}%)`}}>{s}</div></div>)}
</div>;

// 章の扉：沈んだ灰の男が、4段の階段を上がるにつれて金に変わる
const B0: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), c = lin(t, a + 0.9, a + 3.9), st = (i: number) => on(t, a + 0.3 + i * 0.25, 0.6);
  const q = c * 4, i = Math.min(4, Math.floor(q)), f = i === 4 ? 0 : q - i, top = (n: number) => (n === 0 ? 830 : 830 - n * 95), X = 800 + q * 205, Y = mix(top(i), top(Math.min(4, i + 1)), out3(f * 1.6));
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p5-st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a4a34" /><stop offset="1" stopColor="#171225" /></linearGradient></defs>
    <rect x={690} y={830} width={215} height={300} fill="#1b2136" /><rect x={690} y={830} width={215} height={10} fill={GR} />
    {[1, 2, 3, 4].map((n) => { const h = (1 - st(n - 1)) * 400; return <g key={n} transform={`translate(0,${h})`}><rect x={700 + n * 205} y={top(n)} width={n === 4 ? 320 : 207} height={600} fill="url(#p5-st)" /><rect x={700 + n * 205} y={top(n)} width={n === 4 ? 320 : 207} height={10} fill={c * 4 >= n - 0.3 ? C.key : C.gold} /><Tx x={802 + n * 205 + (n === 4 ? 56 : 0)} y={top(n) + 84} s={58} c={c * 4 >= n - 0.3 ? C.key : C.gray}>{n}</Tx></g>; })}
    <circle cx={X} cy={Y - 130} r={210} fill={GO} opacity={0.14 * c} style={{filter: 'blur(30px)'}} />
    <Person t={t} who="m" x={X} y={Y - 247} s={0.55} walk={c < 1 && c > 0 ? 1 : 0} col={hexMix(GR, GO, c)} droop={1 - c} arm={c >= 1 ? 0.3 : 0} />
  </Svg><Foot from={860} />
    <Label t={t} at={a} x={110} y={140} w={800} size={64} align="left" color={C.cyan}>PART 5</Label>
    <Label t={t} at={a + 0.3} x={110} y={235} w={1150} size={62} align="left" serif>「ただのいい人」から引き上げる</Label>
    <Label t={t} at={a + 0.7} x={110} y={335} w={800} size={124} align="left" serif color={C.key}>4つの設計</Label>
  </AbsoluteFill>;
};

// 5001 花束とキザなポーズの男。いらないものとして手放す
const B1: React.FC<P> = ({o}) => {
  const t = useT(o), up = K('5001', '恋愛対象'), a = K('5001', '派手な'), b = K('5001', '慣れない'), no = K('5001', '一切'), g = lin(t, no + 0.3, no + 1), [hx, hy] = hand(560, 420, 0.92, 1);
  const kz = io(t, b, no + 0.4);
  return <AbsoluteFill><Svg>
    <ellipse cx={1290} cy={838} rx={230} ry={30} fill={GR} opacity={0.7} /><ellipse cx={1660} cy={650} rx={170} ry={24} fill={C.cyan} opacity={0.75 * on(t, up)} />
    <path d="M1420 770Q1560 760 1610 690" fill="none" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, up, 0.8)} /><path d="M1586 706L1616 680L1622 720" fill="none" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" opacity={on(t, up + 0.6)} />
    <Person t={t} who="w" x={1290} y={425} s={0.92} look={-0.5} lean={-4 * kz} col={hexMix('#8d8790', '#f3c9c2', on(t, up, 1))} />
    <Person t={t} who="m" x={560} y={420} s={0.92} arm={on(t, a) * (1 - 0.8 * g)} lean={8 * kz} talk={io(t, a, b)} />
    <g transform={`translate(${hx},${hy + g * g * 520}) rotate(${20 + g * 70}) scale(${1.25 * on(t, a)})`} opacity={1 - lin(g, 0.7, 1)}><path d="M-52 -40L0 70L52 -40z" fill="#f3ece0" /><path d="M-14 38h28l-6 14h-16z" fill={C.gold} />{[[-38, -52], [0, -70], [38, -52], [-18, -34], [20, -34]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={24} fill={i % 2 ? '#ff5a6a' : '#d81f3d'} /><path d={`M${x - 10} ${y}q10-14 20 0q-10 14-20 0`} fill="none" stroke="#7d0f22" strokeWidth={4} /></g>)}</g>
    {[[420, 330], [700, 300], [380, 520], [760, 640]].map(([x, y], i) => <path key={i} d="M0 -30Q4 -4 30 0Q4 4 0 30Q-4 4 -30 0Q-4 -4 0 -30z" fill={C.cyan} opacity={kz} transform={`translate(${x},${y}) scale(${0.7 + 0.5 * Math.abs(Math.sin(t * 3 + i))}) rotate(${t * 40})`} />)}
    <Cross x={600} y={560} r={150} t={t} at={no} w={26} />
  </Svg><Foot from={860} />
    <Label t={t} at={o + 0.3} x={1090} y={150} w={400} size={42} color={C.gray}>グレーゾーンの女性</Label><Label t={t} at={up + 0.2} x={1480} y={540} w={360} size={48} serif color={C.cyan}>恋愛対象</Label>
    <Label t={t} at={a} x={200} y={130} w={720} size={52} color={t > no ? C.gray : C.white}>派手な口説き文句</Label><Label t={t} at={b} x={200} y={205} w={720} size={52} color={t > no ? C.gray : C.white}>慣れないキザな振る舞い</Label>
  </AbsoluteFill>;
};

// 5002-5003 安心感の土台の上に、小さな仕掛けを4つ置くと、彼女の頭の中へつながる
const B2: React.FC<P> = ({o}) => {
  const t = useT(o), base = K('5002', '「安心感'), head = K('5002', '気づけば'), four = K('5002', '小さな仕掛け'), s = L('5003'), se = K('5003', '具体的な'), mv = K('5003', '動き方'), xs = [380, 610, 1310, 1540], tel = K('5002', '4つだけ');
  return <AbsoluteFill><Svg>
    <HeadView x={960} y={530} s={1.15} who="w" flip><circle cy={-150} r={120} fill={C.key} opacity={0.12 + 0.1 * Math.sin(t * 3)} />{xs.map((_, i) => { const k = on(t, head + 0.3 + i * 0.25), a = t * 0.9 + i * 1.57; return <g key={i} transform={`translate(${Math.cos(a) * 78},${-150 + Math.sin(a) * 78}) rotate(${t * 60})`} opacity={k}><Gear r={28} c={i % 2 ? C.cyan : C.key} /></g>; })}</HeadView>
    <Person t={t} who="m" x={mix(140, 420, lin(t, o, base))} y={440} s={0.82} col={GO} walk={t < base ? 1 : 0} arm={0.3} o={1 - on(t, base + 0.1, 0.5)} />
    <g transform={`translate(0,${(1 - on(t, base, 0.7)) * 400})`}><rect x={210} y={690} width={1500} height={130} rx={10} fill="#3c4560" /><path d="M210 755H1710M510 690v65M860 690v65M1210 690v65M1510 690v65M360 755v65M690 755v65M1230 755v65M1560 755v65" stroke="#232a40" strokeWidth={5} /><rect x={760} y={722} width={400} height={66} rx={12} fill="#232a40" /><Tx x={960} y={770} s={42} c={C.cyan}>安心感という土台</Tx></g>
    {xs.map((x, i) => { const at = four + i * 0.22, k = back(lin(t, at, at + 0.5)), act = t > s && Math.floor((t - s) / 0.8) >= i; return t > at && <g key={i} transform={`translate(${x},${690 - (1 - k) * 260})`}><path d={`M0 -120Q${(960 - x) * 0.3} -360 ${(960 - x) * 0.78} -330`} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" strokeDashoffset={-t * 30} opacity={0.8 * on(t, at + 0.6)} /><rect x={-62} y={-96} width={124} height={96} rx={12} fill={act ? C.key : '#6a4a34'} stroke={C.gold} strokeWidth={4} /><Tx x={0} y={-28} s={60}>{i + 1}</Tx><g transform={`translate(74,-50) rotate(${t * 160})`}><path d="M0 0H26V-18" fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" /></g></g>; })}
  </Svg><Foot />
    <Label t={t} at={se} x={110} y={200} w={600} size={56} serif color={C.cyan} from="left">具体的なセリフ</Label><Label t={t} at={mv} x={1230} y={200} w={580} size={56} serif color={C.cyan} from="right">動き方</Label>
    <Dim t={t} a={tel + 0.2} b={s} /><Telop28 t={t} at={tel + 0.2} until={s} fx="spot" y={370} size={104} rows={[[['小さな仕掛けを', false]], [['4つだけ', true], ['置く', false]]]} />
  </AbsoluteFill>;
};
const Gear: React.FC<{r: number; c: string}> = ({r, c}) => <g>{Array.from({length: 8}, (_, i) => <rect key={i} x={-r * 0.2} y={-r * 1.25} width={r * 0.4} height={r * 0.5} fill={c} transform={`rotate(${i * 45})`} />)}<circle r={r} fill={c} /><circle r={r * 0.4} fill="#131a30" /></g>;

// 設計1：120分の文字盤。最後の4分の1だけが金色
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('sec1'), m = mix(0, 104, out3(lin(t, a + 0.2, a + 2.6))) + 5 * lin(t, a + 2.6, a + 6), z = on(t, a + 1.1, 0.8);
  const pt = (min: number, r: number) => { const q = (min / 120) * Math.PI * 2 - Math.PI / 2; return `${Math.cos(q) * r} ${Math.sin(q) * r}`; };
  return <AbsoluteFill><Svg><g transform="translate(500,475)">
    <circle r={310} fill="#101830" stroke={C.gold} strokeWidth={10} /><path d={`M0 0L${pt(90, 285)}A285 285 0 0 1 ${pt(119.9, 285)}z`} fill={C.key} opacity={0.75 * z} />
    {Array.from({length: 24}, (_, i) => <path key={i} d={`M0 -284V${i % 6 ? -264 : -244}`} stroke={C.white} strokeWidth={i % 6 ? 4 : 9} transform={`rotate(${i * 15})`} />)}
    <path d="M0 34V-236" stroke={C.white} strokeWidth={12} strokeLinecap="round" transform={`rotate(${m * 3})`} /><circle r={18} fill={C.key} />
    <Tx x={-150} y={62} s={46} c={C.cyan} o={z}>90分</Tx><Tx x={0} y={-332} s={46} c={C.cyan} o={z}>120分</Tx>
  </g></Svg>
    <SecHead t={t} at={a + 0.1} n={1} x={910} y={230} w={940} size={84} rows={[['「90〜120分の', false], ['余韻切り上げ」で', true], ['未完了を残す', false]]} />
    <Label t={t} at={K('5004', '時間設計')} x={910} y={705} w={900} size={48} align="left" color={C.cyan} from="left">まず、時間設計から変える</Label></AbsoluteFill>;
};

// 5005-5006 食事の時間が進む。90分〜2時間の帯で、男のほうから立つ
const B3: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('5005', '90分'), z2 = K('5005', '2時間'), st = K('5005', '男性側'), cut = K('5005', 'スマート'), X = mix(330, 1440, lin(t, o + 0.4, st) ** 0.8), up = on(t, st, 0.7), fun = K('5005', 'どれだけ');
  const w = lin(t, cut, cut + 2.2);
  return <AbsoluteFill><Svg>
    <defs><clipPath id="p5-fl"><rect width={1920} height={640} /></clipPath></defs>
    <rect x={160} y={690} width={1600} height={40} rx={20} fill="#262d45" /><rect x={160} y={690} width={Math.max(40, X - 160)} height={40} rx={20} fill="#7d6a5c" />
    <rect x={1360} y={690} width={400 * on(t, z, 0.6)} height={40} rx={20} fill={C.key} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${160 + i * 133.3} 742v16`} stroke={C.gray} strokeWidth={4} />)}
    <Tx x={1360} y={806} s={48} c={C.cyan} o={on(t, z)}>90分</Tx><Tx x={1720} y={806} s={48} c={C.cyan} o={on(t, z2)}>2時間</Tx>
    <path d={`M${X} 684l-20 -30h40z`} fill={C.white} />
    <g clipPath="url(#p5-fl)">
      <Person t={t} who="w" x={X + 150} y={440 - 0 * up} s={0.72} look={-0.6} talk={fun < t && t < st ? 0.7 : 0} nod={Math.sin(t * 5) * 6} surprise={io(t, st + 0.2, st + 0.8, 0.2)} />
      <Person t={t} who="m" x={X - 150 - w * 190} y={440 - up * 118} s={0.72} col={hexMix('#cfd8ea', GO, up)} look={w > 0.05 ? -0.6 : 0.6} walk={w > 0 && w < 1 ? 0.8 : 0} arm={up * (1 - w) * 0.6} talk={fun < t && t < st ? 0.5 : 0} />
      <path d={`M${X - 130} 545H${X + 130}`} stroke="#e9dcc8" strokeWidth={20} strokeLinecap="round" /><path d={`M${X} 550V640`} stroke="#8f7a68" strokeWidth={14} /><g transform={`translate(${X},536) scale(0.42)`}><Wine x={-120} y={0} fill={0.6 - 0.4 * lin(t, o, st)} t={t} /><Wine x={120} y={0} fill={0.6 - 0.3 * lin(t, o, st)} t={t} /><Candle28 x={0} y={0} t={t} s={0.9} /></g>
    </g>
    {[0, 1, 2, 3, 4].map((i) => { const u = ((t - fun) * 0.7 + i * 0.4) % 2; return t > fun && t < st + 0.3 && u > 0 && <g key={i} transform={`translate(${X + (i % 2 ? 120 : -120) + i * 14},${318 - u * 30}) scale(0.8)`} opacity={io(u, 0, 2, 0.5)}><rect x={-46} y={-30} width={92} height={50} rx={20} fill={i % 2 ? '#ffd3d8' : PAPER} /><path d="M-24 -10h48M-24 4h30" stroke="#8a7d78" strokeWidth={6} strokeLinecap="round" /></g>; })}
  </Svg>
    <Label t={t} at={fun} until={z} y={140} size={52} color={C.gray}>どれだけ会話が盛り上がっていても</Label><Label t={t} at={z} until={cut + 0.6} y={108} size={72} serif>90分から<span style={{color: C.key}}>長くても2時間以内</span></Label>
    <Dim t={t} a={cut + 0.6} b={E('5006') + 0.6} /><Telop28 t={t} at={cut + 0.6} until={E('5006') + 0.6} fx="pour" y={360} size={110} rows={[[['男性側から', true]], [['スマートに切り上げる', false]]]} />
  </AbsoluteFill>;
};

// 5007-5008 会話の盛り上がりの山。下り坂ではなく、頂上の少し手前に旗を立てる
const B4: React.FC<P> = ({o}) => {
  const t = useT(o), gap = K('5007', '少し間'), no = K('5007', 'のではありません'), b = L('5008'), g1 = K('5008', 'デザート'), g2 = K('5008', '2杯目'), pk = K('5008', 'ピーク'), w = K('5008', '時計'), fy = (x: number) => 730 - 400 * Math.exp(-(((x - 1090) / 330) ** 2));
  let d = `M180 ${fy(180)}`; for (let x = 200; x <= 1760; x += 20) d += `L${x} ${fy(x)}`;
  const X = t < b ? mix(700, 1500, lin(t, o + 0.2, gap + 0.4)) : mix(300, 960, lin(t, b, pk + 0.3)), P2 = t >= b;
  return <AbsoluteFill><Svg>
    <path d={d + 'V850H180z'} fill={P2 ? 'rgba(255,122,46,0.13)' : 'rgba(109,115,135,0.16)'} /><path d={d} fill="none" stroke={P2 ? C.key : GR} strokeWidth={10} strokeLinecap="round" />
    <Person t={t} who="w" x={X + 64} y={fy(X + 64) - 128} s={0.28} look={-0.6} talk={t < gap || P2 ? 0.8 : 0} droop={!P2 && t > gap ? 0.8 : 0} /><Person t={t} who="m" x={X - 64} y={fy(X - 64) - 128} s={0.28} look={0.6} col={P2 ? GO : GR} talk={t < gap ? 0.8 : 0} arm={P2 && t > w ? 1 : 0} droop={!P2 && t > gap ? 0.8 : 0} />
    {!P2 && <><Tx x={1500} y={fy(1500) - 200} s={70} c={C.gray} o={on(t, gap)}>…</Tx><Cross x={1500} y={fy(1500) - 80} r={105} t={t} at={no} /></>}
    <g opacity={on(t, g1)}><Dish x={280} y={262} s={1.35} eaten={lin(t, g1 + 0.3, g1 + 1.5)} /><Tx x={280} y={345} s={34}>デザートを食べ終える</Tx></g>
    <g opacity={on(t, g2)}><Wine x={650} y={292} s={1.35} fill={0.75 - 0.72 * lin(t, g2 + 0.4, g2 + 1.8)} t={t} /><Tx x={650} y={345} s={34}>2杯目のグラスが空</Tx></g>
    <g opacity={on(t, pk + 0.3)}><path d={`M960 ${fy(960)}V104`} stroke={C.cyan} strokeWidth={8} /><path d={`M960 104H${960 + 400 * on(t, pk + 0.3, 0.6)}V172H960z`} fill={C.cyan} /><Tx x={1160} y={155} s={46} c={INK} o={on(t, pk + 0.6)}>ピークの少し手前</Tx></g>
    <g transform="translate(1600,440)" opacity={on(t, w)}><path d="M-50 -170H50L40 170H-40z" fill="#4a3228" /><circle r={104} fill="#f3ece0" stroke={C.gold} strokeWidth={12} /><path d="M0 0V-62" stroke={INK} strokeWidth={10} strokeLinecap="round" transform="rotate(275)" /><path d="M0 0V-80" stroke={C.rose} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(t - w) * 24})`} /></g>
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.2} until={b} x={150} y={220} w={620} size={50} align="left">会話がひと段落して<br />少し間が空いてから帰る</Label>
    <Label t={t} at={o + 0.3} x={150} y={760} w={420} size={34} align="left" color={C.gray}>会話の盛り上がり</Label></AbsoluteFill>;
};

// 5009 席を立ちながらのひと言（寄り気味の2人席）
const B5: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('5009'), up = on(t, K('5009', '今日は'), 0.9), q = K('5009', '今日は');
  return <AbsoluteFill><Cam t={t} a={o} b={E('5009') + 0.6} from={[1.02, 0, 0]} to={[1.1, -30, 10]}>
    <DinnerStage t={t} eaten={1} wine={[0.05, 0.12]} man={{y: 600 - 110 * up, talk: 0.5, col: GO, arm: 0.15 + 0.3 * up, look: 0.8} as Face} woman={{smile: 0.6, nod: Math.sin(t * 3) * 5, surprise: io(t, q + 0.3, q + 1, 0.2)}} /></Cam>
    <Foot from={835} />
    <Say t={t} end={E('5009') + 0.5} x={450} y={150} size={58} tone="gold" list={[[a, ['いや、あっという間だったね。']], [K('5009', '名残惜しい'), ['名残惜しいくらいだけど、']], [K('5009', '明日も'), ['明日も仕事だし、']], [q, ['今日はこの辺で出ようか']]]} />
  </AbsoluteFill>;
};

// 5010-5011 頭の中で2つの現象。1つ目は、閉じきらない輪
const B6: React.FC<P> = ({o}) => {
  const t = useT(o), two = K('5010', '2つ'), z = L('5011'), n = K('5011', '「ツァイ'), m = on(t, z, 0.9), r = out3(lin(t, z + 0.3, z + 2)) * 0.82;
  return <AbsoluteFill><Svg><HeadView x={mix(960, 520, m)} y={690} s={1.6} who="w" flip={m < 0.5}>
    {Array.from({length: 9}, (_, i) => { const a = i * 0.7 + t * 1.3; return <circle key={`d${i}`} cx={Math.cos(a) * (118 - i * 5)} cy={-150 + Math.sin(a) * (118 - i * 5)} r={5 + (i % 3) * 3} fill={i % 2 ? C.cyan : C.rose} opacity={0.75 * (1 - m)} />; })}
    {[0, 1].map((i) => { const k = back(lin(t, two + i * 0.45, two + 0.6 + i * 0.45)); return <g key={i} transform={`translate(${mix(i ? 72 : -72, i ? 120 : 0, m)},${-150 + Math.sin(t * 3 + i * 2) * 8}) scale(${Math.max(0, k) * (i ? 1 - m : 1)})`} opacity={i ? 1 - m : 1 - m}><circle r={62} fill={i ? C.rose : C.key} opacity={0.25} /><circle r={48} fill={i ? C.rose : C.key} /><Tx x={0} y={20} s={56} c={INK}>{i + 1}</Tx></g>; })}
    <g opacity={m} transform="translate(0,-150)"><circle r={92} fill="none" stroke="#2b3350" strokeWidth={22} /><g transform={`rotate(${-90 + Math.sin(t * 2.4) * 10})`}><circle r={92} fill="none" stroke={C.key} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - r} opacity={r > 0.01 ? 1 : 0} /></g>{[0, 1, 2].map((i) => <circle key={i} cx={-36 + i * 36} cy={Math.sin(t * 5 - i) * 8} r={11} fill={C.white} />)}</g>
  </HeadView></Svg><Foot />
    <Label t={t} at={o + 0.3} until={z} x={110} y={180} w={460} size={52} align="left">女性の脳内</Label><Label t={t} at={K('5010', '強力な')} until={z} x={1350} y={300} w={480} size={56} serif align="left" color={C.cyan}>強力な現象が<br />同時に起きる</Label>
    <Label t={t} at={K('5011', '心理学')} x={900} y={310} w={900} size={48} align="left" color={C.gray}>心理学の</Label><Label t={t} at={n} x={900} y={385} w={960} size={92} align="left" serif color={C.key}>ツァイガルニク効果</Label>
  </AbsoluteFill>;
};

// 5012 読み終えた本は棚で色あせ、途中で途切れた本はめくられ続ける
const B7: React.FC<P> = ({o}) => {
  const t = useT(o), un = K('5012', '途中で'), un2 = K('5012', '「未完了'), st = K('5012', '強く'), rp = K('5012', '無意識'), f = lin(t, un - 0.3, un + 0.6), pg = (t * 0.55) % 1, open = back(lin(t, un, un + 0.7));
  return <AbsoluteFill><Svg>
    <g opacity={1 - 0.6 * f} transform="translate(480,470)"><path d="M-300 190H300" stroke="#6a4a34" strokeWidth={22} strokeLinecap="round" />{[-210, -150, 130, 190].map((x, i) => <rect key={i} x={x - 24} y={-20 - i * 12} width={48} height={198 + i * 12} rx={5} fill={['#3b4360', '#4b3a4a', '#38485a', '#4a4338'][i]} />)}<g transform={`translate(${0},${mix(-140, 10, on(t, o + 0.3, 1))}) rotate(${mix(-14, 0, on(t, o + 0.3, 1))})`}><rect x={-92} y={-110} width={184} height={278} rx={8} fill={hexMix('#a3182f', '#565b6e', f)} /><rect x={-92} y={-110} width={24} height={278} fill="rgba(0,0,0,0.25)" /><Tx x={14} y={46} s={56}>完</Tx></g></g>
    <g transform={`translate(1370,${450 + Math.sin(t * 1.5) * 6}) scale(${Math.max(0, open) * 0.98})`} opacity={on(t, un)}><circle r={300} fill={C.key} opacity={0.1 + 0.05 * Math.sin(t * 3)} style={{filter: 'blur(24px)'}} />
      <path d="M0 -110Q-110 -150 -220 -110V130Q-110 90 0 130z" fill={PAPER} /><path d="M0 -110Q60 -134 118 -132L96 -80L136 -30L92 20L128 76L104 104Q50 104 0 130z" fill={PAPER} />
      <path d="M-190 -76h150M-190 -36h150M-190 4h150M-190 44h110M26 -76h64M26 -36h84M26 4h60" stroke="#8a7d78" strokeWidth={8} strokeLinecap="round" /><Tx x={56} y={70} s={54} c={C.rose}>…</Tx>
      <path d={`M0 -110Q${-110 * Math.cos(pg * Math.PI) * -1} ${-160 - 40 * Math.sin(pg * Math.PI)} ${Math.cos(pg * Math.PI) * 118} ${-128 - 50 * Math.sin(pg * Math.PI)}V${110 - 50 * Math.sin(pg * Math.PI)}Q0 90 0 130z`} fill="#dfd3c0" opacity={t > rp ? 0.9 : 0} /></g>
    <g transform={`translate(1370,450) rotate(${t * 90}) scale(0.86)`} opacity={on(t, rp + 1.6)} fill="none" stroke={C.key} strokeWidth={12} strokeLinecap="round"><path d="M-300 0A300 300 0 0 1 0 -300M300 0A300 300 0 0 1 0 300" /><path d="M-30 -326L4 -300L-26 -270M30 326L-4 300L26 270" /></g>
  </Svg>
    <Label t={t} at={K('5012', '完了した')} x={180} y={730} w={600} size={48} color={C.gray}>完了した出来事</Label><Label t={t} at={un2} x={1070} y={762} w={600} size={52} serif color={C.key}>未完了の出来事</Label>
    <Dim t={t} a={st} b={st + 2.9} /><Telop28 t={t} at={st} until={st + 2.9} fx="plate" y={350} size={104} rows={[[['未完了', true], ['のほうを', false]], [['強く記憶する', false]]]} />
  </AbsoluteFill>;
};

// 5013 物足りなさを残して別れる → 夜の電車と翌朝、頭の中に彼が何度も浮かぶ
const B8: React.FC<P> = ({o}) => {
  const t = useT(o), b2 = K('5013', '「あの話'), sm = K('5013', '小さな物足りなさ'), tr = K('5013', '帰りの電車'), mo = K('5013', '翌朝'), cnt = K('5013', '彼女の頭'), inc = K('5013', '劇的'), w = lin(t, sm, tr), p = lin(t, tr - 0.3, tr + 0.2);
  const n = Math.floor(1 + 2 * lin(t, cnt, cnt + 0.8) + 12 * lin(t, cnt + 0.8, inc + 1.2));
  return <AbsoluteFill><Svg><g opacity={1 - p}><Night t={t} />
    {[420, 1500].map((x) => <g key={x}><path d={`M${x} 800V330`} stroke="#46506e" strokeWidth={12} /><circle cx={x} cy={320} r={150} fill="#ffcf7d" opacity={0.12} /><circle cx={x} cy={320} r={24} fill="#ffe6b0" /></g>)}
    <Person t={t} who="w" x={mix(780, 620, w)} y={440} s={0.8} look={w > 0.02 ? -0.6 : 0.6} walk={w > 0 ? 1 : 0} droop={0.3} /><Person t={t} who="m" x={mix(1180, 1560, w)} y={440} s={0.8} col={GO} look={w > 0 ? 0.6 : -0.6} walk={w > 0 ? 1 : 0} arm={w > 0 ? 0 : 0.6 + 0.3 * Math.sin(t * 6)} /></g>
    <defs><clipPath id="p5-pa"><rect x={110} y={130} width={830} height={480} rx={26} /></clipPath><clipPath id="p5-pb"><rect x={980} y={130} width={830} height={480} rx={26} /></clipPath></defs>
    <g opacity={on(t, tr - 0.1)} clipPath="url(#p5-pa)"><rect x={110} y={130} width={830} height={480} fill="#1a2138" /><rect x={150} y={170} width={750} height={210} rx={18} fill="#070b18" />{Array.from({length: 9}, (_, i) => { const x = ((i * 130 - t * 260) % 1170 + 1170) % 1170 + 20; return <rect key={i} x={x} y={300 - (i * 37) % 90} width={70} height={14} rx={7} fill="#ffcf7d" opacity={x > 160 && x < 830 ? 0.7 : 0} />; })}<rect x={110} y={440} width={830} height={170} fill="#5a3038" /><rect x={110} y={440} width={830} height={16} fill="#7b444d" /><Person t={t} who="w" x={340} y={420} s={0.66} droop={0.3} /></g>
    <g opacity={on(t, mo)} clipPath="url(#p5-pb)"><rect x={980} y={130} width={830} height={480} fill="#8a6a58" /><rect x={1040} y={165} width={330} height={270} rx={10} fill="#ffdca0" /><circle cx={1205} cy={330 - 40 * lin(t, mo, mo + 3)} r={52} fill="#fff6dc" /><path d="M1205 165v270M1040 300h330" stroke="#6b4c3c" strokeWidth={12} /><Person t={t} who="w" x={1250} y={420} s={0.66} arm={0.55} ph={1} /><rect x={980} y={560} width={830} height={50} fill="#5a4032" /><Cup x={1420} y={530} s={0.6} t={t} /></g>
    {([[tr + 0.5, 560, 210], [mo + 0.4, 1430, 210]] as [number, number, number][]).map(([at, x, y], i) => <g key={i} opacity={on(t, at)}>{[[0, 80, 84], [90, 50, 88], [180, 84, 84], [60, 116, 70], [130, 118, 70]].map(([a, b, r], j) => <circle key={j} cx={x + a} cy={y + b} r={r} fill={PAPER} />)}<circle cx={x - 74} cy={y + 160} r={17} fill={PAPER} /><circle cx={x - 110} cy={y + 184} r={10} fill={PAPER} /><Person t={t} who="m" x={x + 90} y={y + 40 + Math.sin(t * 3) * 4} s={0.27} col="#c98a3c" arm={0.6 + 0.3 * Math.sin(t * 6)} /></g>)}
    {Array.from({length: 15}, (_, i) => i < n && t > cnt && <Person key={i} t={t + i} who="m" x={200 + i * 108} y={780} s={0.52} body={false} col={GO} />)}
  </Svg>
    <Say t={t} end={tr} think x={640} y={150} size={46} list={[[L('5013'), ['もう少し話したかったな']], [b2, ['あの話の続き、どうなったんだろう']]]} />
    <Label t={t} at={cnt} x={110} y={632} w={1700} size={46} color={C.cyan} align="left">彼女の頭の中であなたが思い浮かぶ回数</Label>
    <Foot from={850} /></AbsoluteFill>;
};

// 5014 「下心のなさ＝大人の余裕」の証明書に、金の印が押される
const B9: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5014', '「下心'), b = K('5014', '大人の余裕'), s = K('5014', '最強'), q = on(t, s, 0.25), un = on(t, a - 0.5, 0.8);
  return <AbsoluteFill><Svg><Person t={t} who="m" x={350} y={430} s={0.98} col={GO} arm={0.95} />
    <g transform={`translate(1130,460) rotate(${Math.sin(t) * 1.2})`}><g transform={`scale(${un},1)`}><rect x={-560} y={-300} width={1120} height={600} rx={10} fill={PAPER} /><rect x={-530} y={-270} width={1060} height={540} fill="none" stroke={C.gold} strokeWidth={10} /><rect x={-508} y={-248} width={1016} height={496} fill="none" stroke={C.gold} strokeWidth={3} /></g>
      <Tx x={0} y={-100} s={96} c={INK} serif o={on(t, a)}>下心のなさ</Tx><Tx x={0} y={0} s={80} c={C.gold} o={on(t, b - 0.3)}>＝</Tx><Tx x={0} y={116} s={116} c="#c0451a" serif o={on(t, b)}>大人の余裕</Tx>
      <g transform={`translate(400,180) scale(${2.4 - 1.4 * q}) rotate(${-12 + Math.sin(t * 2)})`} opacity={q}><path d="M-34 50L-52 150L-16 128L4 150L10 50z" fill="#c81e36" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={Math.cos(i * 0.449) * 82} cy={Math.sin(i * 0.449) * 82} r={20} fill={C.gold} />)}<circle r={86} fill="#e9c06a" /><Tx x={0} y={20} s={56} c={INK} serif>証明</Tx></g></g>
  </Svg><Foot from={850} /></AbsoluteFill>;
};

// 5015 夜の路地。帰ろうとする彼女を、灰色の男たちが引き止める
const B10: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5015', '「もう1軒'), b = K('5015', '「まだ'), s = K('5015', '引き止め'), pull = on(t, a, 0.6);
  return <AbsoluteFill><Svg><Night t={t} />
    {[180, 560, 960].map((x, i) => <g key={i} opacity={0.7 + 0.3 * Math.sin(t * 2 + i)}><rect x={x} y={380} width={150} height={230} rx={14} fill="none" stroke={[C.rose, C.key, '#8fb0e8'][i]} strokeWidth={8} /><g transform={`translate(${x + 68},505) scale(0.9)`} fill="none" stroke={[C.rose, C.key, '#8fb0e8'][i]} strokeWidth={9} strokeLinejoin="round"><path d="M-36 -44H30V54H-36zM30 -20H56V30H30M-14 -20V32M8 -20V32" /></g></g>)}
    {[0, 1, 2].map((i) => <Person key={i} t={t} who="m" x={[330, 640, 960][i]} y={440 + (i === 1 ? -20 : 10)} s={0.82} ph={i * 1.3} col={i === 1 ? '#7b8198' : GR} arm={pull * (0.8 + 0.2 * Math.sin(t * 5 + i))} lean={8 * pull} talk={t > a ? 0.7 : 0} />)}
    <Person t={t} who="w" x={mix(1300, 1440, lin(t, o, a)) - 50 * on(t, s, 0.8)} y={440} s={0.82} look={t < a ? 0.6 : -0.6} walk={t < a ? 0.8 : 0} lean={t > a ? -8 : 0} droop={0.5 * on(t, s)} />
    <g transform="translate(1630,300)"><circle r={110} fill="#101830" stroke={C.gray} strokeWidth={7} /><path d="M0 0V-60" stroke={C.white} strokeWidth={10} strokeLinecap="round" transform={`rotate(${300 + (t - o) * 6})`} /><path d="M0 0V-88" stroke={C.rose} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(t - o) * 72})`} /></g>
  </Svg><Foot from={850} />
    <Bubble28 t={t} at={a} x={260} y={180} size={50} rows={['もう1軒行こうよ']} /><Bubble28 t={t} at={b} x={860} y={150} size={50} rows={['まだ早いじゃん']} /></AbsoluteFill>;
};

// 5016 スパッと切り上げる男。店の明かりの前で、彼女の心の声が3つ
const B11: React.FC<P> = ({o}) => {
  const t = useT(o), sp = K('5016', 'スパッ'), a = K('5016', '「え、'), b = K('5016', '私の時間'), c = K('5016', '余裕がある'), d = K('5016', '強い興味'), e = K('5016', '安心感'), w = lin(t, sp, a + 1.5);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0b1020" /><rect x={0} y={90} width={880} height={720} fill="#2a1a1e" /><path d="M60 170H820L850 270H30z" fill="#8c2f3c" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${136 + i * 190} 170h95l10 100h-112z`} fill="#f3ece0" opacity={0.85} />)}
    <rect x={90} y={330} width={330} height={360} rx={8} fill="#ffcf7d" opacity={0.75} /><path d="M255 330V690M90 510H420" stroke="#4a2f2c" strokeWidth={10} /><rect x={510} y={310} width={240} height={500} rx={8} fill="#5a3a2c" /><rect x={545} y={345} width={170} height={210} fill="#ffcf7d" opacity={0.8} />
    <rect y={808} width={1920} height={280} fill="#1b2136" /><path d="M0 808H1920" stroke="#3c4663" strokeWidth={5} /><ellipse cx={430} cy={850} rx={460} ry={34} fill="#ffcf7d" opacity={0.18} />
    <Person t={t} who="w" x={560} y={440} s={0.82} look={0.6} surprise={io(t, a, a + 0.7, 0.2)} blush={on(t, d) * 0.8} />
    <Person t={t} who="m" x={mix(900, 1560, w)} y={440} s={0.82} col={GO} look={w > 0 && w < 1 ? 0.6 : -0.6} walk={w > 0 && w < 1 ? 1 : 0} arm={w >= 1 ? 0.9 + 0.15 * Math.sin(t * 7) : 0.2} />
    {([[d, C.rose, '強い興味', 1010], [e, C.cyan, '安心感', 1290]] as [number, string, string, number][]).map(([at, col, s, x], i) => <g key={s} opacity={on(t, at)} transform={`translate(${x},${360 - 20 * on(t, at)})`}>{i ? <><path d="M0 -76L66 -52V0C66 48 30 74 0 88C-30 74 -66 48 -66 0V-52z" fill={col} /><path d="M-26 4L-6 26L32 -20" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" /></> : <Heart x={0} y={4} s={1.35 + 0.08 * Math.sin(t * 6)} c={col} />}<Tx x={0} y={150} s={44} c={col}>{s}</Tx></g>)}
  </Svg><Foot from={850} />
    <Say t={t} end={d + 0.2} think x={620} y={140} size={50} tone="rose" list={[[a, ['え、引き止めないんだ。']], [b, ['私の時間を大事にしてくれるし、']], [c, ['余裕がある人だな']]]} />
    <Label t={t} at={K('5016', '楽しい空気')} until={a} x={960} y={190} w={860} size={56} serif>楽しい空気のまま<span style={{color: C.key}}>スパッと</span></Label></AbsoluteFill>;
};

// 5017-5018 押すとハートは崖から落ちる。引くとハートは彼女のそばで光って残る
const B12: React.FC<P> = ({o}) => {
  const t = useT(o), psh = K('5017', '落とす') - 0.3, no = K('5017', 'のではなく'), pl = K('5017', '「ピーク'), hi = K('5017', '引いて'), f = lin(t, psh, psh + 0.9), bk = on(t, hi, 1);
  return <AbsoluteFill><Svg>
    <g opacity={1 - 0.65 * on(t, no)}><path d="M80 640H640V1080H80z" fill="#262d45" /><path d="M80 640H640" stroke={GR} strokeWidth={8} /><Person t={t} who="m" x={mix(270, 380, on(t, o + 0.2, 1))} y={370} s={0.6} arm={1} lean={8} col={GR} /><Heart x={mix(570, 760, f)} y={mix(570, 960, f * f)} s={1.2} c={hexMix('#ff3b55', '#59607a', f)} /></g>
    <path d="M960 160V830" stroke={C.line} strokeWidth={3} strokeDasharray="10 14" />
    <g opacity={on(t, pl)}><path d="M1010 640H1840V1080H1010z" fill="#33283a" /><path d="M1010 640H1840" stroke={C.gold} strokeWidth={8} /><Person t={t} who="m" x={mix(1450, 1160, bk)} y={370} s={0.6} arm={0.8 * (1 - bk)} walk={bk > 0.02 && bk < 0.97 ? 0.8 : 0} col={GO} /><circle cx={1520} cy={560} r={130} fill={C.key} opacity={0.35 * bk} style={{filter: 'blur(22px)'}} /><Heart x={1550} y={565} s={1.1 + 0.25 * bk + 0.08 * Math.sin(t * 5) * bk} /><Person t={t} who="w" x={1710} y={370} s={0.6} look={-0.6} blush={bk} /></g>
  </Svg><Foot from={860} />
    <Label t={t} at={o + 0.2} x={80} y={150} w={840} size={56} serif color={C.gray}>押して落とす</Label><Label t={t} at={pl} x={1000} y={150} w={840} size={56} serif color={C.cyan}>ピークの手前で引く</Label>
    <Dim t={t} a={E('5017') - 0.7} b={E('5018') + 0.4} /><Telop28 t={t} at={E('5017') - 0.7} until={E('5018') + 0.4} fx="steam" y={370} size={118} rows={[[['引いて', true], ['記憶に残す', false]]]} />
  </AbsoluteFill>;
};

// 設計2：10個のグラス。9つは同じ色、1つだけ跳ねて違う色
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('sec2');
  return <AbsoluteFill><Svg><path d="M110 430H1810" stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
    {Array.from({length: 10}, (_, i) => { const at = a + 0.1 + i * 0.08, k = back(lin(t, at, at + 0.5)), h = i === 7, j = h ? on(t, a + 1.2, 0.5) : 0, hop = h ? Math.abs(Math.sin((t - a) * 3)) * 34 * j : 0; return <g key={i} transform={`translate(${204 + i * 168},${426 - hop + (1 - k) * -160}) rotate(${j * 9})`} opacity={lin(t, at, at + 0.2)}><path d="M-52 -170H52L40 -6Q38 0 30 0H-30Q-38 0 -40 -6z" fill={h ? hexMix('#5b6a92', '#ff7a2e', j) : '#5b6a92'} /><path d="M-52 -170H52" stroke="rgba(255,255,255,0.7)" strokeWidth={6} /><path d="M-32 -140L-24 -40" stroke="rgba(255,255,255,0.35)" strokeWidth={8} strokeLinecap="round" /></g>; })}
  </Svg><SecHead t={t} at={a + 0.1} n={2} x={0} y={495} w={1920} size={82} align="center" rows={[['安心感の中に', false], ['「1割の意外性（ズレ）」を混ぜる', true]]} /></AbsoluteFill>;
};

// 5020 うなずき続ける男が、コンベアで「恋愛対象外フォルダ」へ運ばれる
const B13: React.FC<P> = ({o}) => {
  const t = useT(o), nico = K('5020', 'ずっと'), f = K('5020', '「2回目'), go = K('5020', '直行'), m = lin(t, nico, go + 0.5), X = mix(260, 1330, m), dn = lin(t, go + 0.2, go + 0.9);
  return <AbsoluteFill><Svg>
    <defs><clipPath id="p5-cv"><rect width={1920} height={712} /></clipPath></defs>
    <path d="M1130 380H1330L1380 440H1760V800H1130z" fill="#5a3038" opacity={0.4 + 0.6 * on(t, f)} />
    <g clipPath="url(#p5-cv)"><Person t={t} who="m" x={X} y={345 + dn * 380} s={0.8} col={GR} nod={18 * Math.max(0, Math.sin(t * 6))} /></g>
    <rect x={90} y={704} width={1010} height={50} rx={25} fill="#2b3350" />{Array.from({length: 13}, (_, i) => <circle key={i} cx={130 + i * 78} cy={729} r={16} fill="#59607a" />)}{Array.from({length: 13}, (_, i) => <path key={i} d={`M${130 + i * 78} 729l${14 * Math.cos(t * 5)} ${14 * Math.sin(t * 5)}`} stroke="#c3c9da" strokeWidth={5} />)}
    <path d="M1100 500H1790L1760 810H1130z" fill={hexMix('#3a2530', '#8c4a52', on(t, f))} stroke="#c98a8e" strokeWidth={4} /><g opacity={on(t, f)}><Tx x={1445} y={630} s={54}>2回目はなし</Tx><Tx x={1445} y={715} s={50} c="#ffd3d8">恋愛対象外フォルダ</Tx></g>
    {[0, 1, 2].map((i) => { const u = (t * 0.7 + i * 0.66) % 2; return t > nico && m < 0.9 && <path key={i} d={`M${X + 90} ${330 - i * 6}m0 ${-u * 60}q22 24 44 0`} stroke={C.gray} strokeWidth={9} fill="none" strokeLinecap="round" opacity={io(u, 0, 2, 0.6)} />; })}
  </Svg><Foot from={850} /><Label t={t} at={nico} x={110} y={140} w={900} size={56} align="left">ずっとニコニコ<span style={{color: C.cyan}}>全肯定</span></Label><Label t={t} at={go} x={1130} y={250} w={640} size={76} serif color={C.rose}>直行</Label></AbsoluteFill>;
};

// 5021 予測カードと反応カードが全部同じ形。100％予測できる
const B14: React.FC<P> = ({o}) => {
  const t = useT(o), h = K('5021', '100％'), sh = ['M0 -44L46 36H-46z', 'M-40 -40H40V40H-40z', 'M0 -48L46 0L0 48L-46 0z', 'M-44 0A44 44 0 1 0 44 0A44 44 0 1 0 -44 0'];
  return <AbsoluteFill><Svg>{[0, 1].map((r) => <Tx key={r} x={300} y={r ? 520 : 290} s={56} c={r ? C.white : C.cyan} o={on(t, o + 0.2 + r * 0.5)}>{r ? '相手の反応' : '予測'}</Tx>)}
    {[0, 1, 2, 3].flatMap((i) => [0, 1].map((r) => { const at = o + 0.3 + i * 0.35 + r * 0.55, k = back(lin(t, at, at + 0.4)); return <g key={`${i}${r}`} transform={`translate(${620 + i * 210},${r ? 500 : 270}) scale(${Math.max(0, k)})`}><rect x={-84} y={-94} width={168} height={188} rx={18} fill={r ? '#4d556d' : PAPER} /><path d={sh[i]} fill={r ? '#aeb5c8' : '#c98a3c'} /></g>; }))}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${596 + i * 210} 385l18 18l34 -38`} stroke={C.cyan} strokeWidth={11} fill="none" strokeLinecap="round" opacity={on(t, h - 0.3 + i * 0.12, 0.2)} />)}
    <Person t={t} who="w" x={1610} y={430} s={0.85} look={-0.6} lid={on(t, h + 0.6)} droop={0.6 * on(t, h + 0.4)} />
  </Svg><Foot from={850} /><Label t={t} at={h} x={300} y={645} w={1050} size={100} serif color={C.rose}>{Math.round(100 * out3(lin(t, h, h + 0.7)))}％<span style={{fontSize: 60, color: C.white}}>　予測できてしまう</span></Label></AbsoluteFill>;
};

// 5022 脳は安心、でも心電図のモニターは平らなまま
const B15: React.FC<P> = ({o}) => {
  const t = useT(o), an = K('5022', '安心'), hr = K('5022', '心拍数'), z = K('5022', '1ミリ'), sw = ((t - o) * 380) % 940;
  return <AbsoluteFill><Svg><HeadView x={440} y={670} s={1.3} who="w"><circle cy={-150} r={120} fill={C.cyan} opacity={0.14 + 0.1 * on(t, an)} />{[0, 1, 2].map((i) => <path key={i} d={Array.from({length: 23}, (_, j) => `${j ? 'L' : 'M'}${-110 + j * 10} ${-200 + i * 50 + Math.sin(j * 0.6 + t * 2) * 9}`).join('')} fill="none" stroke={C.cyan} strokeWidth={8} strokeLinecap="round" />)}</HeadView>
    <rect x={850} y={210} width={960} height={500} rx={28} fill="#070d14" stroke="#4a546e" strokeWidth={14} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${930 + i * 80} 217V703M857 ${260 + i * 40}H1803`} stroke="rgba(143,176,232,0.09)" strokeWidth={2} />)}
    <clipPath id="p5-mo"><rect x={860} y={220} width={sw} height={480} /></clipPath><path d={ecg(860, 1800, 500, [])} stroke={C.rose} strokeWidth={9} fill="none" opacity={0.35} /><path d={ecg(860, 1800, 500, [[1000, 26], [1200, 26], [1400, 26], [1600, 26]])} stroke={C.rose} strokeWidth={9} fill="none" strokeLinejoin="round" clipPath="url(#p5-mo)" /><circle cx={860 + sw} cy={500} r={13} fill={C.rose} />
    <Heart x={940} y={300} s={0.8} c={GR} o={on(t, hr)} /><Tx x={1010} y={318} s={46} a="start" o={on(t, hr)}>心拍数</Tx><Tx x={1330} y={650} s={62} c={C.rose} serif o={on(t, z)}>1ミリも上がらない</Tx>
  </Svg><Foot /><Label t={t} at={an} x={190} y={135} w={500} size={64} serif color={C.cyan}>安心</Label></AbsoluteFill>;
};

// 5023 「無難な優しさ」の額縁から、男がほんの少しだけはみ出す
const B16: React.FC<P> = ({o}) => {
  const t = useT(o), n = K('5023', '9割'), one = K('5023', 'たった1割'), fr = K('5023', '「無難な'), hz = K('5023', 'ハズす'), tel = K('5023', '「意外性'), h = back(lin(t, hz, hz + 0.6)) * (t > hz ? 1 : 0);
  return <AbsoluteFill><Svg>
    <defs><clipPath id="p5-fr"><path d="M0 0H1920V600H0z" /></clipPath></defs>
    <g opacity={on(t, n + 0.5)}><rect x={710} y={165} width={500} height={435} fill="#1a2138" stroke="#8d95ab" strokeWidth={22} /><rect x={690} y={145} width={540} height={475} fill="none" stroke="#4d556d" strokeWidth={6} /></g>
    <g clipPath="url(#p5-fr)"><g transform={`translate(${h * 235},0)`}><Person t={t} who="m" x={960} y={360} s={0.92} col={hexMix(GR, GO, Math.min(1, h))} lean={h * 9} arm={h * 0.9} o={on(t, n + 0.7)} /></g></g>
    <g opacity={1 - on(t, n)} transform="translate(0,-70)"><path d="M560 760Q960 600 1360 760z" fill="#6a4a34" /><Heart x={960} y={mix(130, 660, lin(t, o + 0.4, o + 1.8) ** 2)} s={0.55} /><path d="M560 760Q960 600 1360 760z" fill="#5a3e2c" transform="translate(0,26)" /></g>
    {Array.from({length: 10}, (_, i) => { const l = i === 9, at = l ? one : n + i * 0.1, k = back(lin(t, at, at + 0.4)); return <rect key={i} x={210 + i * 150 + (l ? h * 12 : 0)} y={705 - (l ? 14 * Math.abs(Math.sin(t * 3)) : 0)} width={138} height={92} rx={12} fill={l ? C.key : '#5b6a92'} opacity={Math.max(0, k)} transform={l ? `rotate(${h * 6} 1630 750)` : undefined} />; })}
    <Tx x={880} y={768} s={48} o={on(t, K('5023', '落ち着いた'))}>9割　落ち着いた安心感</Tx><Tx x={1629} y={768} s={46} c={INK} o={on(t, one + 0.2)}>1割</Tx>
  </Svg>
    <Label t={t} at={fr} x={110} y={330} w={560} size={54} serif color={C.gray} align="center">無難な優しさの枠</Label><Label t={t} at={hz} x={1420} y={330} w={420} size={62} serif color={C.key}>ハズす</Label>
    <Label t={t} at={o + 0.2} until={n} y={770} size={64} serif>恋愛感情の種をまく</Label>
    <Dim t={t} a={tel} b={E('5023') + 0.4} /><Telop28 t={t} at={tel} until={E('5023') + 0.4} fx="menu" y={340} size={96} rows={[[['1割だけ', true], ['混ぜる', false]], [['「意外性（ズレ）」', false]]]} />
  </AbsoluteFill>;
};

// 5024 イジる男・偉そうに否定する男。どちらもいらない
const B17: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5024', '無理に'), b = K('5024', '偉そう'), no = K('5024', '必要は'), jab = Math.max(0, Math.sin(t * 9));
  return <AbsoluteFill><Svg>
    <g opacity={on(t, a)}><Person t={t} who="m" x={330} y={440} s={0.8} col={GR} arm={0.8 + 0.2 * jab} lean={6 + 5 * jab} /><Person t={t} who="w" x={700} y={440} s={0.8} look={0.6} lean={6 * jab} droop={0.7} />{[0, 1, 2].map((i) => <path key={i} d="M0 0l34 -14l-8 18l34 -12" transform={`translate(${520 + jab * 20},${400 + i * 40}) rotate(${-20 + i * 20})`} stroke={C.rose} strokeWidth={8} fill="none" opacity={jab} />)}</g>
    <path d="M960 180V800" stroke={C.line} strokeWidth={3} />
    <g opacity={on(t, b)}><rect x={1080} y={570} width={270} height={236} fill="#4d3a2c" /><rect x={1060} y={550} width={310} height={30} fill={C.gold} /><Person t={t} who="m" x={1210} y={305} s={0.55} col={GR} arm={0.62 + 0.1 * Math.sin(t * 8)} lean={-6} talk={0.8} /><Person t={t} who="w" x={1610} y={500} s={0.68} look={-0.6} droop={1} /><path d={`M1350 430L1500 ${470 + 6 * Math.sin(t * 8)}M1340 480L1480 ${535 + 6 * Math.sin(t * 8)}`} stroke={C.rose} strokeWidth={9} strokeLinecap="round" /></g>
    <Cross x={510} y={560} r={150} t={t} at={no} w={26} /><Cross x={1430} y={560} r={150} t={t} at={no + 0.25} w={26} />
  </Svg><Foot from={850} /><Label t={t} at={a} x={110} y={150} w={810} size={56}>無理にイジる</Label><Label t={t} at={b} x={1000} y={150} w={810} size={56}>偉そうに否定する</Label></AbsoluteFill>;
};

// 5025 胸の羅針盤から出る率直な本音／同じ高さから、殻の中の内面を照らす
const B18: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5025', '「自分の'), h = K('5025', '率直な'), b = K('5025', '「表面'), eq = K('5025', '対等'), sh = on(t, b + 0.3, 1);
  return <AbsoluteFill><Svg>
    <path d="M230 800H1690" stroke={C.cyan} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, eq, 0.8)} />
    <Person t={t} who="m" x={500} y={400} s={0.88} col={GO} arm={0.4 * on(t, h)} talk={t > h ? 0.5 : 0} />
    <g transform="translate(500,520)" opacity={on(t, a)}><circle r={66} fill="#101830" stroke={C.key} strokeWidth={9} /><path d="M0 -46L15 0L0 46L-15 0z" fill={C.key} transform={`rotate(${90 + Math.sin(t * 5) * 34 * (1 - on(t, a + 0.3, 1.4))})`} /></g>
    <path d={`M590 520H${mix(590, 880, on(t, h, 0.7))}`} stroke={C.key} strokeWidth={13} strokeLinecap="round" opacity={on(t, h)} /><path d="M856 492L890 520L856 548" fill="none" stroke={C.key} strokeWidth={13} strokeLinecap="round" opacity={on(t, h + 0.5)} />
    <g><path d="M556 344L1330 440V620z" fill={C.cyan} opacity={0.2 * sh} /><Person t={t} who="w" x={1400} y={400} s={0.88} look={-0.6} col={hexMix('#f3c9c2', '#8b7078', sh)} /><rect x={1220} y={250} width={360} height={560} rx={150} fill="rgba(243,236,224,0.1)" stroke={C.white} strokeWidth={5} strokeDasharray="16 14" strokeDashoffset={t * 20} opacity={on(t, b - 0.3)} /><circle cx={1400} cy={530} r={110} fill={C.key} opacity={0.45 * sh} style={{filter: 'blur(18px)'}} /><Heart x={1400} y={530} s={1 * sh + 0.06 * Math.sin(t * 6)} c={C.rose} /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={a} x={110} y={125} w={840} size={42} color={C.gray}>自分の価値観に基づいた</Label><Label t={t} at={h} x={110} y={180} w={840} size={64} serif color={C.key}>率直な本音</Label>
    <Label t={t} at={b} x={990} y={105} w={840} size={42} color={C.gray}>表面ではなく内面を見抜く</Label><Label t={t} at={eq} x={990} y={160} w={840} size={64} serif color={C.cyan}>対等なツッコミ</Label></AbsoluteFill>;
};

// 5026 同じ2人の席が、灰と金の2枚に割れる
const B19: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5026', 'ビフォー'), b = K('5026', 'アフター'), cut = on(t, a, 0.7);
  return <AbsoluteFill><Svg>
    {[0, 1].map((i) => <g key={i} transform={`translate(${(i ? 1 : -1) * cut * 24},0)`}><clipPath id={`p5-ba${i}`}><rect x={i ? 960 : 110} y={270} width={850} height={530} rx={26} /></clipPath><g clipPath={`url(#p5-ba${i})`}><rect x={110} y={270} width={1700} height={530} fill={i ? '#3a2620' : '#22283a'} /><g transform={`translate(${i ? 1385 : 535},0)`} opacity={cut}><circle cy={300} r={260} fill={i ? '#ffcf7d' : '#8d95ab'} opacity={0.16} /><Person t={t} who="m" x={-170} y={490} s={0.7} col={i && t > b ? GO : GR} droop={i ? 0 : 0.4} /><Person t={t} who="w" x={170} y={490} s={0.7} look={-0.6} col={i ? undefined : '#96888e'} nod={i ? Math.sin(t * 5) * 8 : 0} droop={i ? 0 : 0.4} /><rect x={-330} y={690} width={660} height={24} rx={12} fill={i ? C.gold : '#59607a'} /><rect x={-300} y={714} width={600} height={100} fill={i ? '#3a2620' : '#22283a'} /></g></g></g>)}
  </Svg><Foot from={810} /><Label t={t} at={o + 0.2} y={130} size={60} serif>具体的な会話で比べる</Label><Label t={t} at={a} x={110} y={300} w={300} size={48} color={C.gray}>ビフォー</Label><Label t={t} at={b} x={1510} y={300} w={300} size={48} color={C.key}>アフター</Label></AbsoluteFill>;
};

// 5027 職場の机。頼まれごとの紙が次々に積まれていく
const B20: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5027', '「最近'), b = K('5027', '断れなくて'), c = K('5027', '毎日'), n = Math.floor(lin(t, a, c + 1.8) * 16);
  return <AbsoluteFill><Svg><rect x={110} y={120} width={1700} height={690} rx={24} fill="#1c2338" />{[0, 1, 2, 3].map((i) => <rect key={i} x={170 + i * 420} y={160} width={330} height={210} rx={8} fill="#2a3452" />)}
    {[[330, 520], [1590, 520]].map(([x, y], i) => <Person key={i} t={t} who="m" x={x + (i ? 1 : -1) * 40 * (1 - on(t, a + 0.3))} y={y - 60} s={0.62} col="#46506e" look={i ? -0.6 : 0.6} arm={0.6 + 0.3 * Math.sin(t * 5 + i)} />)}
    <Person t={t} who="w" x={960} y={500} s={0.95} look={Math.sin(t * 2.2) > 0 ? 0.6 : -0.6} droop={0.7 * on(t, b)} arm={0.4 + 0.3 * Math.sin(t * 6)} />
    {[0, 1].flatMap((s) => Array.from({length: 8}, (_, i) => { const id = i * 2 + s, k = on(t, a + (id / 16) * (c + 1.8 - a), 0.35); return id <= n && t > a && <g key={id} transform={`translate(${(s ? 1290 : 620) + ((id * 37) % 30) - 15},${724 - i * 36 - (1 - k) * 260}) rotate(${((id * 53) % 14) - 7})`} opacity={k}><rect x={-120} y={-30} width={240} height={34} rx={4} fill={id % 3 ? PAPER : '#ffd3d8'} /><path d="M-90 -14h120" stroke="#9a8f86" strokeWidth={6} /></g>; }))}
    <rect x={300} y={726} width={1320} height={34} rx={8} fill="#8f6b4c" /><rect x={340} y={760} width={1240} height={230} fill="#5e452f" />
  </Svg><Foot from={810} />
    <Say t={t} end={E('5027') + 0.6} x={840} y={140} size={48} tone="rose" list={[[a, ['最近、仕事で頼まれると']], [b, ['断れなくて、']], [c, ['毎日バタバタしてるんです']]]} /></AbsoluteFill>;
};

/** カウンター席。gold=false は灰（ビフォー）、true は金（アフター）。同じ構図で比べる */
const Bar: React.FC<{t: number; gold?: boolean; man?: Face; woman?: Face} & Ch> = ({t, gold, man, woman, children}) => <Svg>
  <rect width={1920} height={1080} fill={gold ? '#2a1713' : '#1b2030'} />{[0, 1].map((r) => <g key={r}>{Array.from({length: 22}, (_, i) => { const h = 70 + ((i * 41 + r * 17) % 50); return <rect key={i} x={70 + i * 82} y={(r ? 420 : 270) - h} width={34} height={h} rx={8} fill={gold ? ['#8a4a2a', '#5f7a4a', '#b0853a'][i % 3] : ['#343b50', '#2e3548', '#3a4258'][i % 3]} opacity={0.6} />; })}<rect x={40} y={r ? 420 : 270} width={1840} height={12} fill={gold ? '#6a4430' : '#3a4258'} /></g>)}
  {[500, 1420].map((x) => <g key={x}><path d={`M${x} 0V96`} stroke="#5b4636" strokeWidth={5} /><path d={`M${x - 60} 146L${x - 24} 90H${x + 24}L${x + 60} 146z`} fill={gold ? C.gold : '#59607a'} /><path d={`M${x - 60} 146L${x - 300} 830H${x + 300}L${x + 60} 146z`} fill={gold ? '#ffcf7d' : '#aab3c8'} opacity={0.09} /></g>)}
  <Person t={t} who="m" x={520} y={570} s={1.1} col={gold ? GO : GR} look={0.6} {...man} /><Person t={t} who="w" x={1400} y={570} s={1.1} ph={2} look={-0.6} col={gold ? undefined : '#a3949a'} {...woman} />
  {children}
  <rect y={790} width={1920} height={40} fill={gold ? '#a8713f' : '#4d556d'} /><rect y={830} width={1920} height={250} fill={gold ? '#4a2c1c' : '#262c3e'} /><Wine x={760} y={800} s={1} fill={0.5} t={t} /><Wine x={1160} y={800} s={1} fill={0.4} t={t} />
</Svg>;

// 5028-5029 ビフォー：無難な先輩ポジション
const B21: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('5029');
  return <AbsoluteFill><Cam t={t} a={o} b={E('5029')} to={[1.05, 0, 8]}><Bar t={t} man={{talk: t > a ? 0.5 : 0, nod: Math.max(0, Math.sin(t * 4)) * 8}} woman={{nod: Math.max(0, Math.sin(t * 2)) * 6, droop: 0.4 * lin(t, a + 4, a + 7)}}>
    <g transform="translate(960,560)"><rect x={-190} y={-70} width={380} height={140} rx={16} fill="#0a0f1a" stroke="#59607a" strokeWidth={6} /><path d={ecg(-175, 175, 10, [[-90, 16], [0, 16], [90, 16]])} fill="none" stroke={GR} strokeWidth={6} /><circle cx={-175 + ((t * 120) % 350)} cy={10} r={9} fill={C.white} /></g></Bar></Cam><Foot from={840} />
    <Label t={t} at={o + 0.2} until={a} y={190} size={50} color={C.white}>2回目が消える</Label><Label t={t} at={K('5028', '「無難')} until={a} y={265} size={76} serif color={C.white}>「無難な先輩ポジション」の返し</Label>
    <Say t={t} end={E('5029') + 0.5} x={460} y={190} size={54} list={[[a, ['そうなんだ、大変だね。']], [K('5029', 'でも'), ['でも頼られるってことは', '信頼されてる証拠だし、']], [K('5029', 'すごく'), ['すごく頑張ってるんだね。']], [K('5029', 'あんまり'), ['あんまり無理しすぎないようにね']]]} /></AbsoluteFill>;
};

// 5030-5031 100点の答案。でも同じ返しが誰にでもコピーされる
const B22: React.FC<P> = ({o}) => {
  const t = useT(o), s = K('5030', '100点'), b = L('5031'), who = K('5031', '誰にでも'), z = K('5031', '1ミリ'), k = lin(t, b, b + 0.6);
  return <AbsoluteFill><Svg>
    <g transform={`translate(${mix(960, 330, out3(k))},${mix(470, 380, out3(k))}) scale(${mix(1, 0.62, out3(k))}) rotate(-4)`}><rect x={-330} y={-330} width={660} height={660} rx={8} fill={PAPER} /><path d="M-270 -40H270M-270 30H270M-270 100H270M-270 170H160" stroke="#cfc4b2" strokeWidth={8} /><Tx x={0} y={-120} s={170} c="#d81f3d" o={on(t, s)}>100点</Tx><path d="M-230 -86Q0 -50 230 -92M-200 -62Q0 -28 210 -68" stroke="#d81f3d" strokeWidth={9} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, s + 0.4, 0.6)} /><path d="M-240 230l40 40l80 -90" stroke="#d81f3d" strokeWidth={18} fill="none" opacity={on(t, K('5030', '優しい'))} /></g>
    <g opacity={k}><rect x={640} y={250} width={1170} height={34} rx={8} fill="#3a4258" />
    {[0, 1, 2].map((i) => { const at = who + i * 0.45, q = on(t, at, 0.6); return <g key={i}><Person t={t} who="w" x={840 + i * 390} y={510} s={0.62} ph={i * 2} look={-0.5} col={i === 1 ? undefined : '#96888e'} droop={0.4 * on(t, z)} /><g transform={`translate(${840 + i * 390},${mix(230, 340, q)})`} opacity={q}><rect x={-150} y={-54} width={300} height={84} rx={20} fill={PAPER} /><path d="M-20 28l20 24l20 -24z" fill={PAPER} /><Tx x={0} y={4} s={40} c={INK}>大変だね</Tx></g></g>; })}
    <rect x={640} y={690} width={1170} height={110} rx={14} fill="#070d14" stroke="#4a546e" strokeWidth={6} opacity={on(t, z - 0.6)} /><path d={ecg(660, 1790, 750, [[800, 10], [1000, 10], [1200, 10]])} stroke={GR} strokeWidth={8} fill="none" opacity={on(t, z - 0.6)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, z - 0.6, z + 1)} /></g>
  </Svg><Foot from={830} /><Label t={t} at={who} x={640} y={150} w={1170} size={56}>誰にでも言える<span style={{color: C.gray}}>予測通りの言葉</span></Label>
    <Label t={t} at={z} x={110} y={690} w={500} size={48} serif color={C.rose}>1ミリも動かない</Label></AbsoluteFill>;
};

// 5032-5034 アフター：同じ席が金色に変わり、電池切れの休日の絵が浮かぶ
const B23: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('5033'), bt = K('5033', '急に電池'), hm = K('5033', '家で'), g = lin(t, K('5032', '1割'), K('5032', '1割') + 1), jp = E('5033') - 0.3, full = 1 - 0.92 * lin(t, bt, bt + 1);
  const m: Face = {talk: t > a && t < E('5033') ? 0.6 : 0}, w: Face = {nod: t > K('5033', '休みの') ? 6 * Math.sin(t * 6) : 0, surprise: io(t, jp, jp + 0.8, 0.2), blush: on(t, jp)};
  return <AbsoluteFill><Bar t={t} man={m} woman={w} /><AbsoluteFill style={{clipPath: `inset(0 ${100 - 100 * g}% 0 0)`}}><Cam t={t} a={a} b={E('5034')} to={[1.04, 0, 6]}><Bar t={t} gold man={m} woman={w} /></Cam></AbsoluteFill>
    <Svg><g opacity={on(t, K('5033', '休みの'))} transform="translate(960,560) scale(0.76)"><rect x={-215} y={-150} width={430} height={300} rx={26} fill="#101830" stroke={C.gold} strokeWidth={5} />
      <g opacity={1 - on(t, hm)}><rect x={-120} y={-56} width={220} height={112} rx={16} fill="none" stroke={C.white} strokeWidth={9} /><rect x={104} y={-24} width={18} height={48} rx={6} fill={C.white} /><rect x={-106} y={-42} width={192 * full} height={84} rx={8} fill={full < 0.35 ? C.rose : '#8fc47a'} /></g>
      <g opacity={on(t, hm)}><rect x={-180} y={36} width={360} height={60} rx={20} fill="#6d3a42" /><rect x={-186} y={-30} width={50} height={126} rx={18} fill="#8c4a52" /><rect x={140} y={-10} width={46} height={106} rx={18} fill="#8c4a52" /><g transform={`translate(20,${16 + Math.sin(t * 2) * 2}) rotate(-90) scale(0.3)`}><Person t={0.5} who="w" x={0} y={-210} s={1} lid={1} /></g>{[0, 1, 2].map((i) => { const u = (t * 0.6 + i * 0.6) % 1.8; return <circle key={i} cx={-60 + u * 40} cy={-40 - u * 40} r={6 + u * 5} fill={C.gray} opacity={io(u, 0, 1.8, 0.5)} />; })}</g></g>
    </Svg><Foot from={840} />
    <Label t={t} at={K('5032', '1割')} until={a} y={210} size={84} serif>1割の<span style={{color: C.key}}>意外性（ズレ）</span></Label>
    <Say t={t} end={E('5034') + 0.4} x={460} y={190} size={54} tone="gold" list={[[a, ['それ、めちゃくちゃ真面目だね（笑）。']], [K('5033', '……でも'), ['……でもさ、']], [K('5033', '普段'), ['普段そうやって', 'ちゃんとしてる人ほど、']], [K('5033', '休みの'), ['休みの日とか急に電池切れて、']], [hm, ['家で一日中動けなくなってたりしない？']]]} /></AbsoluteFill>;
};

// 5035 台の上から降り、同じ高さで笑い、カーテンの奥の素顔へ一歩
const B24: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5035', '「偉い'), no = K('5035', 'のではなく'), eq = K('5035', '対等'), mj = K('5035', '「真面目'), in1 = K('5035', 'その裏側'), st = K('5035', '一歩'), d = on(t, eq - 0.2, 0.7), s = lin(t, st, st + 0.8), op = on(t, in1, 0.9);
  return <AbsoluteFill><Svg>
    <path d="M110 806H1810" stroke={C.gold} strokeWidth={8} /><g opacity={1 - d} transform={`translate(0,${d * 260})`}><rect x={300} y={592} width={300} height={214} fill="#4d3a2c" /><rect x={280} y={577} width={340} height={26} fill={C.gold} /></g>
    <rect x={1150} y={230} width={620} height={572} fill="#3a2620" opacity={op} /><circle cx={1460} cy={470} r={230} fill="#ffcf7d" opacity={0.25 * op} style={{filter: 'blur(30px)'}} />
    <Person t={t} who="w" x={1460} y={430} s={0.82} look={-0.6} arm={op * 0.3} nod={op * 8 * Math.sin(t * 5)} blush={op} />
    {[0, 1].map((i) => <path key={i} d={Array.from({length: 7}, (_, j) => { const w = mix(52, 15, op); return `${j ? 'L' : 'M'}${(i ? 1770 : 1150) + (i ? -1 : 1) * j * w} ${222}`; }).join('') + `L${(i ? 1770 - 6 * mix(52, 15, op) : 1150 + 6 * mix(52, 15, op))} 802H${i ? 1770 : 1150}z`} fill="#7d2f3c" stroke="#a5505c" strokeWidth={4} opacity={0.93} />)}{[0, 1].flatMap((i) => [1, 2, 3, 4, 5].map((j) => <path key={`${i}${j}`} d={`M${(i ? 1770 : 1150) + (i ? -1 : 1) * j * mix(52, 15, op)} 226V800`} stroke="#5a1f2a" strokeWidth={5} />))}<rect x={1110} y={206} width={700} height={18} rx={9} fill={C.gold} />
    <Person t={t} who="m" x={450 + s * 480 + d * 150} y={mix(217, 430, d)} s={0.82} col={hexMix(GR, GO, d)} walk={(d > 0.05 && d < 0.95) || (s > 0 && s < 1) ? 1 : 0} arm={d < 0.5 ? 0.35 : 0.2} talk={t < no || (t > mj && t < in1) ? 0.6 : 0} />
  </Svg><Foot from={850} />
    <Bubble28 t={t} at={a} until={eq} x={560} y={150} size={56} rows={['偉いね']} />{t > no && t < eq && <Svg><Cross x={690} y={200} r={60} t={t} at={no} w={18} /></Svg>}
    <Bubble28 t={t} at={mj} until={in1 + 0.3} x={620} y={190} size={56} tone="gold" rows={['真面目だね']} /><Label t={t} at={eq} x={110} y={330} w={420} size={56} serif color={C.cyan} align="left">対等な目線</Label><Label t={t} at={K('5035', '彼女の素顔')} x={1200} y={115} w={520} size={60} serif color={C.key}>彼女の素顔</Label></AbsoluteFill>;
};

// 5036 「ちゃんとしてる人」の名札が外れて笑う。1人だけ違う角度からの光
const B25: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5036', '「えっ'), b = K('5036', '「この人'), c = K('5036', '「他の人'), an = K('5036', '違う角度'), off = K('5036', '見抜いて'), f = lin(t, off, off + 0.9), ph = on(t, c, 0.6);
  return <AbsoluteFill><Svg>
    {[0, 1, 2].map((i) => <g key={i} opacity={ph}><path d={`M${190 + (i % 2) * 90} ${298 + i * 130}L880 ${520}V${600}z`} fill={GR} opacity={0.35} /><Person t={t} who="m" x={150 + (i % 2) * 90} y={320 + i * 130} s={0.45} col={i === 1 ? '#7b8198' : GR} /></g>)}
    <g opacity={on(t, an)}><path d="M1560 330L1010 470L1050 640z" fill={C.key} opacity={0.45} /><Person t={t} who="m" x={1620} y={330} s={0.7} look={-0.6} col={GO} arm={0.6} /></g>
    <Person t={t} who="w" x={960} y={450} s={1.02} look={t > an ? 0.6 : -0.6} nod={12 * Math.max(0, Math.sin(t * 7)) * (1 - ph)} surprise={io(t, a, a + 0.8, 0.2)} blush={on(t, a)} arm={0.4 * io(t, a, b)} />
    <g transform={`translate(${960 + f * 220},${600 + f * f * 380}) rotate(${f * 60 + Math.sin(t * 2) * 2})`} opacity={(1 - lin(f, 0.8, 1)) * on(t, o + 0.2)}><path d="M-60 -36L0 -120L60 -36" stroke={C.gray} strokeWidth={5} fill="none" /><rect x={-170} y={-38} width={340} height={78} rx={12} fill={PAPER} stroke={C.gold} strokeWidth={5} /><Tx x={0} y={15} s={38} c={INK}>ちゃんとしてる人</Tx></g>
  </Svg><Foot />
    <Bubble28 t={t} at={a} until={b} x={150} y={150} size={58} side="r" tone="rose" rows={['えっ、なんで分かるんですか！']} />
    <Bubble28 t={t} at={b} until={c} think x={1080} y={150} size={44} rows={['この人、私が', '「ちゃんとしてる人」を', '演じてるのを見抜いてるな']} />
    <Bubble28 t={t} at={c} think x={440} y={125} size={44} side="r" rows={['他の人とは違う角度で', '私を見てくれてるな']} /></AbsoluteFill>;
};

// 5037 分単位の手帳（彼女）と、宿だけ決めた地図（彼）。違いを1回だけ出す
const B26: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5037', '「分単位'), b = K('5037', '「分かるよ'), no = K('5037', 'のではなく'), c = K('5037', '「へえ'), inn = K('5037', '宿だけ'), wd = K('5037', '行き当たり'), d = K('5037', '〇〇さん'), one = K('5037', 'あえて1回'), p = on(t, c - 0.2, 0.8), hs = ['9:00', '9:15', '9:40', '10:05', '10:30', '10:50', '11:20'];
  const wx = lin(t, wd, wd + 3);
  return <AbsoluteFill><Svg>
    <g transform={`translate(${mix(960, 480, p)},560) scale(0.85) rotate(-2)`}><rect x={-400} y={-300} width={800} height={590} rx={16} fill="#6d3a42" /><rect x={-380} y={-284} width={374} height={558} fill={PAPER} /><rect x={6} y={-284} width={374} height={558} fill={PAPER} /><path d="M0 -290V280" stroke="#4a2228" strokeWidth={12} />
      {[0, 1].flatMap((pg) => hs.map((h, i) => { const at = a + (pg * 7 + i) * 0.2, k = on(t, at, 0.25); return <g key={`${pg}${i}`} opacity={k}><rect x={(pg ? 118 : -268)} y={-262 + i * 76} width={mix(20, [220, 150, 236, 180, 228, 160, 200][(i + pg * 3) % 7], k)} height={52} rx={8} fill={['#e58b95', '#8fb0e8', '#e9c06a', '#8fc47a'][(i + pg) % 4]} /><path d={`M${pg ? 28 : -358} ${-232 + i * 76}h64`} stroke="#8a7d78" strokeWidth={10} strokeLinecap="round" /></g>; }))}</g>
    <g transform={`translate(${mix(2400, 1420, p)},560) rotate(2) scale(0.88)`}><rect x={-390} y={-280} width={780} height={560} rx={10} fill="#dfd0ae" /><path d="M-130 -280V280M130 -280V280" stroke="#c4b48f" strokeWidth={5} /><path d="M-390 120Q-200 40 -60 130T390 60V280H-390z" fill="#9dbdcf" /><path d="M-390 -120Q-100 -60 80 -190T390 -160M-240 -280Q-200 0 -90 90" stroke="#c9a875" strokeWidth={16} fill="none" />
      <g opacity={on(t, inn)} transform={`translate(230,${-60 - 26 * (1 - back(lin(t, inn, inn + 0.4)))})`}><path d="M-66 0L0 -58L66 0V70H-66z" fill="#8c3040" /><rect x={-18} y={20} width={36} height={50} fill="#ffcf7d" /><Tx x={0} y={118} s={44} c={INK}>宿</Tx></g>
      <path d="M-320 -190C-160 -260 -120 -60 -250 -20S-120 90 0 0S60 -210 -40 -190S20 60 150 -20" fill="none" stroke={C.rose} strokeWidth={10} strokeLinecap="round" strokeDasharray="4 22" opacity={wx > 0 ? 1 : 0} pathLength={undefined} style={{clipPath: `inset(-300px ${100 - 100 * wx}% -300px -20px)`}} /></g>
    <g opacity={io(t, one, E('5037') + 0.8)}><path d={`M${880} 560h140`} stroke={C.key} strokeWidth={12} strokeLinecap="round" /><path d="M900 530L870 560L900 590M1000 530L1030 560L1000 590" stroke={C.key} strokeWidth={12} strokeLinecap="round" fill="none" /></g>
    <Person t={t} who="w" x={mix(240, 130, p)} y={620} s={0.6} talk={t > a && t < b ? 0.7 : 0} nod={t > d ? 8 * Math.sin(t * 5) : 0} blush={on(t, d + 1)} /><Person t={t} who="m" x={mix(1690, 1790, p)} y={620} s={0.6} look={-0.6} col={t > c - 0.2 ? GO : GR} talk={t > b && t < one ? 0.6 : 0} nod={t > b && t < c ? 10 * Math.max(0, Math.sin(t * 8)) : 0} />
  </Svg><Foot />
    <Label t={t} at={o + 0.2} until={a} y={130} size={52} color={C.gray}>旅行の計画の話</Label>
    <Say t={t} end={b} x={180} y={120} size={44} tone="rose" list={[[a, ['分単位でスケジュールを', 'きっちり組む派なんです']]]} />
    <Say t={t} end={c - 0.1} xr={1780} y={250} side="r" size={48} list={[[b, ['分かるよ、僕も同じ']]]} />{t < c - 0.1 && <Svg><Cross x={1530} y={300} r={66} t={t} at={no} /></Svg>}
    <Say t={t} end={one} xr={1840} y={112} side="r" size={42} tone="gold" list={[[c, ['へえ、僕は逆に']], [inn, ['宿だけ決めて']], [K('5037', 'あとは'), ['あとは行き当たりばったり派なんだよね。']], [d, ['〇〇さんはそういうところ、', 'すごく几帳面なんだね']]]} />
    <Label t={t} at={one} y={150} size={66} serif>あえて<span style={{color: C.key}}>1回だけ</span>違いをさらっと出す</Label></AbsoluteFill>;
};

// 5038-5039 風になびく男たちの中で、軸のある男は揺れない。彼女の話には笑う
const B27: React.FC<P> = ({o}) => {
  const t = useT(o), ax = K('5038', '軸'), kb = K('5038', '媚びて'), b = L('5039'), p = on(t, b, 0.8), wind = 16 + 8 * Math.sin(t * 3);
  return <AbsoluteFill><Svg>
    {Array.from({length: 7}, (_, i) => { const x = ((t * 700 + i * 380) % 2500) - 300; return <path key={i} d={`M${x} ${220 + i * 80}q80 -26 160 0t160 0`} stroke="rgba(143,176,232,0.35)" strokeWidth={7} fill="none" strokeLinecap="round" opacity={1 - p} />; })}
    {[380, 660, 1260, 1540].map((x, i) => <g key={x} opacity={(1 - p) * 0.8}><Person t={t} who="m" x={x} y={455} s={0.76} ph={i} col={GR} lean={wind + i * 2} droop={on(t, kb)} /></g>)}
    <g transform={`translate(${-330 * p},0)`}><ellipse cx={960} cy={806} rx={150} ry={22} fill={C.key} opacity={0.5 * on(t, ax)} /><Person t={t} who="m" x={960} y={430} s={0.84} col={GO} nod={p * 14 * Math.max(0, Math.sin(t * 7))} lean={p * 5 * Math.sin(t * 7)} /><path d="M960 790V470" stroke={C.key} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, ax, 0.6)} opacity={1 - p} /></g>
    <g opacity={p}><Person t={t} who="w" x={1290} y={430} s={0.84} look={-0.6} talk={0.8} arm={0.5 + 0.3 * Math.sin(t * 4)} />{[0, 1, 2, 3].map((i) => { const u = ((t * 0.9 + i * 0.5) % 2) / 2; return <g key={i} transform={`translate(${1180 - u * 420},${360 - Math.sin(u * Math.PI) * 90}) rotate(${u * 200})`} opacity={io(u, 0, 1, 0.2)}><path d="M0 -34L10 -11L34 -8L16 9L21 33L0 20L-21 33L-16 9L-34 -8L-10 -11z" fill={[C.key, C.cyan, C.rose, '#8fc47a'][i]} /></g>; })}</g>
  </Svg><Foot from={850} /><Label t={t} at={ax} until={b} x={1010} y={140} w={700} size={62} serif align="left" color={C.key}>自分の軸</Label><Label t={t} at={kb} until={b} x={1010} y={225} w={700} size={50} align="left">媚びてこない</Label>
    <Label t={t} at={K('5039', 'おもしろ')} y={112} size={60} serif color={C.cyan}>自分の話をおもしろがってくれる</Label></AbsoluteFill>;
};

// 5040 エレベーターが「優しい先輩」の階から「気になる異性」の階へ
const B28: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5040', '「優しい'), b = K('5040', '「次も'), up = K('5040', '引き上げ'), k = lin(t, b - 0.5, up + 0.8), e = k * k * (3 - 2 * k), Y = mix(590, 210, e);
  return <AbsoluteFill><Svg>
    <rect x={720} y={120} width={330} height={700} fill="#101830" stroke="#4a546e" strokeWidth={10} />{[[480, GR, 0], [160, C.key, 1]].map(([y, c], i) => <g key={i}><path d={`M1050 ${(y as number) + 330}H1820`} stroke={c as string} strokeWidth={8} opacity={i ? on(t, b) : on(t, a)} /></g>)}
    <path d={`M885 120V${Y}`} stroke={C.gold} strokeWidth={8} /><g transform={`translate(885,${Y})`}><rect x={-140} y={0} width={280} height={225} rx={10} fill={hexMix('#2b3350', '#6a4430', e)} stroke={C.gold} strokeWidth={6} /><Person t={t} who="m" x={0} y={70} s={0.34} col={hexMix(GR, GO, e)} droop={1 - e} /></g>
    <g transform="translate(610,470)"><circle r={54} fill="#101830" stroke={C.key} strokeWidth={7} /><path d="M0 -26L26 18H-26z" fill={C.key} opacity={0.5 + 0.5 * k} transform={`translate(0,${-6 * Math.abs(Math.sin(t * 4)) * (k > 0 && k < 1 ? 1 : 0)})`} /></g>
    <g transform={`translate(330,470) rotate(${Math.sin(t * 1.6) * 6})`}><rect x={-90} y={-90} width={180} height={180} rx={20} fill={C.key} /><Tx x={0} y={24} s={72} c={INK}>1割</Tx></g><Tx x={330} y={630} s={50}>ズレ</Tx><path d="M440 470H540" stroke={C.key} strokeWidth={10} strokeDasharray="4 18" strokeLinecap="round" strokeDashoffset={-t * 60} />
    <Heart x={1740} y={330} s={0.9 + 0.1 * Math.sin(t * 6)} o={on(t, up + 0.5)} />
  </Svg><Foot from={850} /><Label t={t} at={a} x={1090} y={650} w={740} size={50} align="left" color={C.gray}>優しい先輩・ただの同僚</Label><Label t={t} at={b} x={1090} y={300} w={640} size={62} serif align="left" color={C.key}>次も会いたい<br />気になる異性</Label></AbsoluteFill>;
};

// 設計3：会計のトレイに、彼女の手から小さなコインが1枚
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('sec3'), k = lin(t, a + 0.9, a + 1.6), z = K('5041', '「投資ゼロ'), pop = 1 - out3(lin(t, a + 1.6, a + 2.4));
  return <AbsoluteFill><SecHead t={t} at={a + 0.1} n={3} x={110} y={130} w={1000} size={76} rows={[['女性に', false], ['「小さな投資」をさせる', true], ['会計と会話の設計', false]]} />
    <Svg><Person t={t} who="w" x={1650} y={330} s={1.0} look={-0.6} arm={0.95} />
      <g transform="translate(1290,730)"><path d="M-260 -40H260L220 40H-220z" fill="#3a1a22" stroke={C.gold} strokeWidth={7} strokeLinejoin="round" /><rect x={-190} y={-112} width={150} height={84} rx={10} fill="#5b6a92" transform="rotate(-5)" /></g>
      <g transform={`translate(${mix(1480, 1380, k)},${mix(430, 668, k * k)})`}><circle r={150 * (1 - pop) + 40} fill="none" stroke={C.key} strokeWidth={8} opacity={k >= 1 ? pop : 0} /><ellipse rx={46 * Math.abs(Math.cos(t * 2.4)) + 6} ry={46} fill={C.key} stroke={C.cyan} strokeWidth={6} /></g></Svg><Foot from={810} />
    <Label t={t} at={K('5041', '女性が')} x={110} y={600} w={980} size={44} align="left" color={C.gray}>女性が何もしないまま終わる</Label><Label t={t} at={z} x={110} y={660} w={980} size={66} serif align="left" color={C.rose}>「投資ゼロ」を防ぐ</Label></AbsoluteFill>;
};

// 5042-5043 天秤：彼の皿に全額。彼女は手ぶらで立ったまま
const B29: React.FC<P> = ({o}) => {
  const t = useT(o), g = K('5042', 'ごちそう'), ok = K('5042', '大人のスマート'), b = L('5043'), full = K('5043', '「全額'), z = K('5043', 'お返しゼロ'), tel = K('5043', '完結'), n = Math.floor(3 * lin(t, o + 1, g + 0.6) + 5 * lin(t, full, full + 1)), tilt = -4 * lin(t, o + 1, g + 1) - 11 * on(t, full + 0.2, 1);
  const r = (tilt * Math.PI) / 180, lx = -430 * Math.cos(r), ly = -430 * Math.sin(r);
  return <AbsoluteFill><Svg><g transform="translate(960,330)"><path d="M0 0V470M-130 470H130" stroke={C.gold} strokeWidth={18} strokeLinecap="round" /><path d={`M${lx} ${ly}L${-lx} ${-ly}`} stroke={C.gold} strokeWidth={14} strokeLinecap="round" /><circle r={22} fill={C.gold} />
    {[1, -1].map((s) => <g key={s} transform={`translate(${s * lx},${s * ly})`}><path d="M0 0L-130 210M0 0L130 210" stroke="#a88a5a" strokeWidth={5} /><path d="M-160 210H160Q130 270 0 272Q-130 270 -160 210z" fill="#6a4a34" stroke={C.gold} strokeWidth={5} />{s === 1 ? Array.from({length: 8}, (_, i) => i < n && <g key={i} transform={`translate(${-74 + (i % 3) * 72 + (Math.floor(i / 3) % 2) * 20},${182 - Math.floor(i / 3) * 40})`}><rect x={-44} y={-18} width={88} height={40} rx={6} fill="#cfe0c2" stroke="#6b8a5c" strokeWidth={4} /><circle cy={2} r={10} fill="#6b8a5c" /></g>) : <Tx x={0} y={195} s={96} c={C.rose} serif o={on(t, z)}>0</Tx>}</g>)}</g>
    <Person t={t} who="m" x={200} y={490} s={0.72} col={hexMix('#cfd8ea', GR, on(t, b))} arm={0.6} /><Person t={t} who="w" x={1720} y={490} s={0.72} look={-0.6} arm={0.15 + 0.15 * Math.sin(t * 3)} droop={on(t, z)} />
  </Svg><Foot from={840} /><Label t={t} at={g} until={b} y={130} size={56}>ごちそうする</Label><Label t={t} at={ok} until={b} y={205} size={56} serif color={C.cyan}>大人のスマートさ　悪くない</Label><Label t={t} at={full} until={tel - 0.1} x={110} y={130} w={800} size={60} serif align="left" color={C.white}>全額出して</Label>
    <Dim t={t} a={z + 0.8} b={E('5043') + 0.5} /><Telop28 t={t} at={z + 0.8} until={E('5043') + 0.5} fx="napkin" y={360} size={92} rows={[[['お返しゼロ', true], ['で', false]], [['完結させてしまう', false]]]} /></AbsoluteFill>;
};

// 5044 彼が並べたタイルに1マスだけ穴をあけ、彼女が小さな1枚をはめる
const B30: React.FC<P> = ({o}) => {
  const t = useT(o), inv = K('5044', '女性があなた'), sp = K('5044', '「小さく'), mk = K('5044', '作って'), hole = 7, op = on(t, inv, 0.6), k = lin(t, sp + 0.2, mk);
  return <AbsoluteFill><Svg><rect x={660} y={225} width={600} height={456} rx={14} fill="#0b1020" stroke={C.gold} strokeWidth={8} />
    {Array.from({length: 12}, (_, i) => { const at = o + 0.2 + i * 0.13, a = on(t, at, 0.4), h = i === hole; return <rect key={i} x={676 + (i % 4) * 143 + (h ? 120 * op : 0)} y={240 + Math.floor(i / 4) * 143 - (1 - a) * 120 + (h ? 260 * op : 0)} width={138} height={138} rx={10} fill={i % 2 ? '#5b6a92' : '#4b5880'} opacity={a * (h ? 1 - op : 1)} />; })}
    <rect x={1105} y={383} width={138} height={138} rx={10} fill="none" stroke={C.key} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={t * 24} opacity={op} />
    <Person t={t} who="m" x={440} y={400} s={0.86} col={GO} arm={0.9 * (1 - op)} /><Person t={t} who="w" x={1580} y={400} s={0.86} look={-0.6} arm={0.95 * on(t, sp)} blush={on(t, mk)} />
    <g transform={`translate(${mix(1420, 1105, out3(k))},${mix(410, 383, k)})`} opacity={on(t, sp)}><rect width={138} height={138} rx={10} fill={C.key} /><Heart x={69} y={72} s={0.9 + 0.08 * Math.sin(t * 6)} c={C.cyan} /></g>
  </Svg><Foot from={840} /><Label t={t} at={K('5044', '会計の')} until={inv} y={120} size={54} color={C.gray}>会計のタイミングや会話の中で</Label><Label t={t} at={sp} y={115} size={70} serif>「小さく<span style={{color: C.key}}>投資できる余白</span>」</Label></AbsoluteFill>;
};

// 5045-5047 レジ前。恐縮する彼女へ、次のカフェのコーヒーを頼む
const B31: React.FC<P> = ({o}) => {
  const t = useT(o), pay = K('5046', '「ここは'), sm = K('5046', 'スマートに'), th = K('5046', '「すみません'), a = L('5047'), ex = K('5047', '……じゃあ'), cf = K('5047', '〇〇さんが'), end = E('5047'), c = on(t, cf, 0.8), card = lin(t, sm, sm + 0.6);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#1d1420" /><rect y={90} width={1920} height={500} fill="#2a1a22" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={90 + i * 310} y={120} width={240} height={420} fill="#33212a" />)}
    <Person t={t} who="m" x={620} y={450} s={0.95} look={t > a || t < sm - 0.4 ? 0.6 : -0.6} col={GO} arm={t < a ? 0.9 * io(t, sm - 0.2, sm + 1.6) : 0.25} talk={(t > pay && t < sm) || t > a ? 0.5 : 0} />
    <Person t={t} who="w" x={1160} y={450} s={0.95} look={-0.6} droop={t < a ? 0.9 * io(t, th - 0.1, a + 0.3) : 0} lean={t < a ? 16 * io(t, th, a) : 0} nod={t > cf ? 10 * Math.max(0, Math.sin(t * 5)) : 0} blush={on(t, cf + 1)} />
    <g><rect x={90} y={640} width={350} height={240} fill="#5e452f" /><rect x={70} y={620} width={390} height={28} rx={8} fill="#a8713f" /><path d="M150 620V520H330V620z" fill="#39435f" /><rect x={170} y={535} width={140} height={44} rx={6} fill={card >= 1 ? '#8fc47a' : '#8fb0e8'} />{card >= 1 && <path d="M222 556l12 12l26 -24" stroke={INK} strokeWidth={8} fill="none" />}<rect x={mix(470, 330, card)} y={570} width={100} height={62} rx={8} fill={C.cyan} opacity={io(t, sm, sm + 1.6)} /></g>
    <rect y={840} width={1920} height={240} fill="#120c16" />
    <g opacity={c} transform={`translate(1590,${560 + 30 * (1 - c)})`}><circle r={210} fill="#3a2620" stroke={C.gold} strokeWidth={7} /><path d="M-210 0A210 210 0 0 1 210 0" fill="none" /><Cup x={0} y={40} s={1.5} t={t} /></g>
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.2} until={pay} x={0} y={170} size={64} serif color={C.cyan}>会計の場面</Label>
    <Say t={t} end={th} x={560} y={170} size={56} tone="gold" list={[[pay, ['ここは僕が出すよ']]]} /><Say t={t} end={a} x={1000} y={95} size={52} tone="rose" list={[[th, ['すみません、', 'ありがとうございます！']]]} />
    <Say t={t} end={end + 0.5} x={560} y={112} size={52} tone="gold" list={[[a, ['いやいや、誘ったのは僕だしね。']], [ex, ['……じゃあその代わり、']], [K('5047', 'もしまた'), ['もしまた今度会えるなら、']], [cf, ['〇〇さんが好きなカフェの', 'コーヒーだけごちそうしてくれる？']]]} /></AbsoluteFill>;
};

// 5048-5049 夜道のコンビニ。彼女の手から温かいお茶
const B32: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('5049'), tea = K('5049', '温かい'), eff = K('5049', '軽く頼んで'), wk = lin(t, o, a + 1.6), sx = wk * 900, buy = lin(t, tea + 0.4, eff), [hx, hy] = hand(1010, 430, 0.86, 0.95, -1), g = on(t, eff + 0.4, 0.8);
  return <AbsoluteFill><Svg><Night t={t} sx={sx} />
    <g transform={`translate(${1980 - sx * 0.95},0)`}><rect x={0} y={330} width={900} height={472} fill="#dfe7f2" /><rect x={0} y={330} width={900} height={84} fill="#2f7a55" /><rect x={0} y={360} width={900} height={22} fill={C.key} /><rect x={40} y={450} width={400} height={300} fill="#fff6dc" /><rect x={560} y={450} width={240} height={350} fill="#fff6dc" stroke="#8d95ab" strokeWidth={8} /><path d="M680 450V800" stroke="#8d95ab" strokeWidth={6} />{Array.from({length: 18}, (_, i) => <rect key={i} x={66 + (i % 6) * 60} y={476 + Math.floor(i / 6) * 92} width={36} height={62} rx={5} fill={['#e58b95', '#8fb0e8', '#b98a3e'][i % 3]} />)}<path d="M-120 802H1000L1080 900H-240z" fill="#fff6dc" opacity={0.16} /></g>
    <Person t={t} who="m" x={620} y={430} s={0.86} col={GO} walk={wk < 1 ? 1 : 0} arm={t > a ? 0.35 + 0.4 * g : 0} talk={t > a && t < eff ? 0.5 : 0} /><Person t={t} who="w" x={1010} y={430} s={0.86} ph={1} look={wk < 1 ? 0.6 : -0.6} walk={wk < 1 ? 1 : 0} arm={0.95 * on(t, tea + 0.3)} nod={t > tea ? 6 * Math.sin(t * 5) : 0} blush={g} />
    <g opacity={on(t, tea + 0.4)}><circle cx={mix(hx, 770, g)} cy={hy - 20} r={90} fill={C.key} opacity={0.3} style={{filter: 'blur(16px)'}} /><Tea x={mix(hx, 770, g)} y={hy - 20 - Math.sin(buy * Math.PI) * 30} s={1.05} rot={Math.sin(t * 2) * 4} /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={o + 0.2} until={a} y={150} size={56} serif>帰り道に少し歩くなら</Label>
    <Say t={t} end={eff} x={560} y={112} size={52} tone="gold" list={[[a, ['じゃあこのあと、']], [K('5049', '向こう'), ['向こうのコンビニで']], [tea, ['温かいお茶だけ1本', '買ってくれる？']]]} /><Label t={t} at={K('5049', '非常に')} y={150} size={64} serif color={C.key}>非常に効果的</Label></AbsoluteFill>;
};

// 5050-5051 効果1：背中の重りが風船に変わって飛んでいく
const B33: React.FC<P> = ({o}) => {
  const t = useT(o), th = K('5050', '3つ'), a = L('5051'), b1 = K('5051', '「奢られ'), b2 = K('5051', '見返り'), hv = K('5051', '心理的'), go = K('5051', '一瞬'), p = on(t, a - 0.1, 0.6), f = lin(t, go, go + 1.5), e = on(t, go, 0.5);
  return <AbsoluteFill><Svg>
    <g opacity={1 - p}>{[0, 1, 2].map((i) => { const k = back(lin(t, th + i * 0.25, th + 0.5 + i * 0.25)), q = (-50 + i * 50) * (Math.PI / 180); return <g key={i} opacity={Math.max(0, Math.min(1, k))}><path d={`M${960 + Math.sin(q) * 130} ${640 - Math.cos(q) * 110}L${960 + Math.sin(q) * 430 * k} ${640 - Math.cos(q) * 290 * k}`} stroke={C.cyan} strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" strokeDashoffset={-t * 40} /><circle cx={960 + Math.sin(q) * 520 * k} cy={640 - Math.cos(q) * 330 * k} r={76} fill={C.key} /><Tx x={960 + Math.sin(q) * 520 * k} y={666 - Math.cos(q) * 330 * k} s={74} c={INK}>{i + 1}</Tx></g>; })}<Tea x={900} y={660} s={1.6} rot={-8} /><Cup x={1060} y={710} s={1.3} t={t} /></g>
    <g opacity={p}><path d="M200 806H1720" stroke="#3c4663" strokeWidth={6} />
      <Person t={t} who="w" x={960} y={420} s={0.86} look={0.6} lean={mix(22 * on(t, b1, 0.6), 0, e)} droop={mix(1, 0, e)} arm={0.8 * e} surprise={io(t, go, go + 0.7, 0.2)} blush={e} />
      <g transform={`translate(${mix(850, 640, f)},${mix(mix(-200, 350, on(t, b1, 0.5)), -260, f * f)}) rotate(${f * -20})`}><path d={e < 0.5 ? 'M-190 90L-150 -90L-60 -140H90L170 -70L190 90z' : 'M0 130C-190 60 -200 -150 0 -160C200 -150 190 60 0 130z'} fill={e < 0.5 ? '#4d4456' : C.rose} stroke={e < 0.5 ? '#2b2433' : '#ffd3d8'} strokeWidth={8} />{e > 0.5 && <path d={`M0 130q${20 * Math.sin(t * 4)} 60 0 120`} stroke={C.white} strokeWidth={5} fill="none" />}<Tx x={0} y={10} s={e < 0.5 ? 60 : 48} o={on(t, hv)}>心理的負債</Tx></g></g>
  </Svg><Foot from={850} />
    <Label t={t} at={th} until={a} y={125} size={64} serif>3つの大きな<span style={{color: C.key}}>効果</span></Label>
    <Label t={t} at={a} x={110} y={125} w={300} size={64} serif align="left" color={C.key}>1つ目</Label>
    <Say t={t} end={hv} think x={1120} y={200} size={46} list={[[b1, ['奢られっぱなしで', '申し訳ない']], [b2, ['見返りを求められたら', 'どうしよう']]]} /><Label t={t} at={go} x={1180} y={330} w={640} size={76} serif color={C.cyan}>一瞬で消える</Label></AbsoluteFill>;
};

// 5052 効果2：数百円のコインが水になり、好意の芽が育つ
const B34: React.FC<P> = ({o}) => {
  const t = useT(o), y = K('5052', '数百円'), ch = K('5052', '「私が'), inv = K('5052', '小さな投資'), gr = K('5052', '好意が'), g = out3(lin(t, inv, gr + 2)), [hx, hy] = hand(560, 420, 0.88, 0.9);
  const leaf = (yy: number, s: number, at: number) => { const k = Math.max(0, back(lin(g, at, at + 0.2))); return <path d="M0 0C30 -60 110 -60 130 -20C90 20 40 20 0 0z" fill="#8fc47a" transform={`translate(0,${yy}) scale(${s * k},${k}) rotate(${Math.sin(t * 2 + yy) * 4})`} />; };
  return <AbsoluteFill><Svg><Person t={t} who="w" x={560} y={420} s={0.88} arm={0.9} blush={g} nod={t > ch ? 5 * Math.sin(t * 4) : 0} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const at = y + i * 0.4, k = lin(t, at, at + 1.1); return t > at && k < 1 && <g key={i} transform={`translate(${mix(hx, 1240, k)},${mix(hy, 660, k * k) - Math.sin(k * Math.PI) * 160})`}><ellipse rx={34 * Math.abs(Math.cos(t * 6 + i)) + 5} ry={34} fill={k > 0.6 ? '#8fb0e8' : C.key} stroke={C.cyan} strokeWidth={4} /></g>; })}
    <g transform="translate(1240,700)"><path d={`M0 0Q${14 * Math.sin(t)} ${-160 * g} 0 ${-20 - 380 * g}`} stroke="#6fae5a" strokeWidth={16} fill="none" strokeLinecap="round" />{leaf(-70, 1, 0.1)}{leaf(-130, -1, 0.25)}{leaf(-210, 1.1, 0.42)}{leaf(-280, -1.1, 0.58)}<Heart x={0} y={-30 - 400 * g} s={0.3 + 1.5 * on(t, gr, 1.4)} o={on(t, gr, 0.3)} /><path d="M-130 0H130L100 130H-100z" fill="#9c4a2c" /><rect x={-146} y={-16} width={292} height={36} rx={8} fill="#b8613c" /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={o + 0.1} x={110} y={125} w={300} size={64} serif align="left" color={C.key}>2つ目</Label>
    <Say t={t} end={inv} x={620} y={140} size={48} tone="rose" list={[[ch, ['私がこの人のために', '選んだ・払った']]]} /><Label t={t} at={inv} until={gr + 0.2} x={640} y={150} w={620} size={62} serif align="left">小さな投資</Label><Label t={t} at={gr} x={1390} y={330} w={440} size={62} serif color={C.rose} align="left">彼女の<br />好意が育つ</Label></AbsoluteFill>;
};

// 5053 効果3：カレンダーに「次」のカフェの予定が自然に入る
const B35: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5053', '「次は'), two = K('5053', '2回目'), tel = two + 0.2, r = on(t, a + 0.6, 0.9), D0 = 9, D1 = 18;
  const pos = (d: number): [number, number] => [560 + (d % 7) * 134, 330 + Math.floor(d / 7) * 116];
  const [x0, y0] = pos(D0), [x1, y1] = pos(D1);
  return <AbsoluteFill><Svg><g transform={`translate(72,52) scale(0.92) rotate(${Math.sin(t) * 0.5} 960 480)`}><rect x={470} y={165} width={980} height={650} rx={20} fill={PAPER} /><path d="M470 185Q470 165 490 165H1430Q1450 165 1450 185V260H470z" fill={C.rose} />{[600, 780, 1140, 1320].map((x) => <rect key={x} x={x} y={140} width={18} height={60} rx={9} fill="#cfd5e2" />)}
    {Array.from({length: 28}, (_, i) => { const [x, y] = pos(i), k = on(t, o + 0.1 + i * 0.025, 0.3); return <rect key={i} x={x - 60} y={y - 48} width={120} height={102} rx={10} fill="#e2d7c5" opacity={k} />; })}
    <g transform={`translate(${x0},${y0})`} opacity={on(t, o + 0.8)}><rect x={-60} y={-48} width={120} height={102} rx={10} fill="#5b6a92" /><path d="M-14 -30v22q0 10 6 12v26M-22 -30v20M-6 -30v20M20 -30q14 14 4 34v26" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    <path d={`M${x0 + 40} ${y0 + 60}Q${(x0 + x1) / 2 + 20} ${y1 + 10} ${x1 - 80} ${y1}`} fill="none" stroke={C.key} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, a, 0.9)} opacity={t > a ? 1 : 0} />
    <g transform={`translate(${x1},${y1})`} opacity={on(t, a + 0.4)}><rect x={-60} y={-48} width={120} height={102} rx={10} fill="#ffcf9f" /><Cup x={-4} y={24} s={0.62} t={t} /><circle r={88} cy={2} fill="none" stroke={C.rose} strokeWidth={10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r} transform="rotate(-90)" /></g></g>
    <Person t={t} who="m" x={260} y={450} s={0.78} col={GO} arm={0.6} /><Person t={t} who="w" x={1660} y={450} s={0.78} look={-0.6} arm={0.8 * on(t, a)} nod={t > a ? 8 * Math.max(0, Math.sin(t * 5)) : 0} />
  </Svg><Foot from={840} /><Label t={t} at={o + 0.1} x={110} y={125} w={320} size={64} serif align="left" color={C.key}>3つ目</Label>
    <Bubble28 t={t} at={a} until={tel} x={1330} y={112} side="r" size={48} tone="rose" rows={['次はカフェに行こう']} />
    <Dim t={t} a={tel} b={tel + 3} /><Telop28 t={t} at={tel} until={tel + 3} fx="cutlery" y={390} size={100} rows={[[['2回目', true], ['への自然な口実', false]]]} /></AbsoluteFill>;
};

// 5054-5055 教壇から教える男 → 甘いものに詳しい彼女に、手土産の店を1つ頼る
const B36: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5055', 'すべて'), no = K('5055', 'のではなく'), b = K('5055', '「〇〇'), c = K('5055', '今度'), d = K('5055', '1つだけ'), sm = K('5055', '小さく頼って'), p = on(t, b - 0.2, 0.7);
  const cakes = [0, 1, 2, 3];
  return <AbsoluteFill><Svg>
    <g opacity={1 - p}><rect x={560} y={150} width={900} height={440} rx={10} fill="#24483c" stroke="#8f6b4c" strokeWidth={16} /><path d="M640 250h420M640 330h560M640 410h360M640 490h500" stroke="rgba(243,236,224,0.7)" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, o, a + 2)} /><Person t={t} who="m" x={400} y={430} s={0.86} col={GR} arm={0.95 + 0.1 * Math.sin(t * 5)} talk={0.8} /><Person t={t} who="w" x={1620} y={500} s={0.7} look={-0.6} droop={0.9 * on(t, a + 0.8)} /><Cross x={960} y={380} r={170} t={t} at={no} w={28} /></g>
    <g opacity={p}><rect x={760} y={400} width={860} height={410} rx={14} fill="#4a2c2c" /><rect x={790} y={430} width={800} height={250} rx={8} fill="#fff1d4" opacity={0.92} /><path d="M790 560H1590" stroke="#d9b98a" strokeWidth={8} /><rect x={740} y={690} width={900} height={26} rx={8} fill={C.gold} />
      {cakes.map((i) => { const pick = i === 2 && t > d, k = pick ? on(t, d, 0.5) : 0; return <g key={i} transform={`translate(${890 + i * 200},${650 - k * 26}) scale(${1 + k * 0.45})`}>{pick && <circle cy={-40} r={92} fill={C.key} opacity={0.35} style={{filter: 'blur(12px)'}} />}{i === 0 && <><path d="M-56 0V-50L56 -78V0z" fill="#f7d9a8" /><path d="M-56 -50L56 -78V-58L-56 -28z" fill="#ff8a94" /><circle cx={30} cy={-90} r={14} fill="#d81f3d" /></>}{i === 1 && <><path d="M-40 -46H40L30 0H-30z" fill="#b8613c" /><path d="M-48 -46Q0 -120 48 -46z" fill="#f3ece0" /></>}{i === 2 && <><rect x={-60} y={-66} width={120} height={66} rx={6} fill="#c81e36" /><path d="M0 -66V0M-60 -34H60" stroke={C.cyan} strokeWidth={10} /><path d="M0 -66C-40 -110 -50 -66 0 -66C50 -66 40 -110 0 -66" fill="none" stroke={C.cyan} strokeWidth={9} /></>}{i === 3 && <><ellipse cy={-26} rx={54} ry={26} fill="#c98a3c" /><ellipse cy={-34} rx={54} ry={22} fill="#ff8a94" /><ellipse cy={-36} rx={16} ry={7} fill="#fff1d4" /></>}</g>; })}
      <Person t={t} who="m" x={360} y={430} s={0.86} col={GO} talk={t < sm ? 0.5 : 0} nod={t > d ? 6 * Math.sin(t * 4) : 0} /><Person t={t} who="w" x={1740} y={430} s={0.86} look={-0.6} arm={0.95 * on(t, c)} nod={7 * Math.max(0, Math.sin(t * 5))} blush={on(t, d)} /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={o + 0.2} until={a} x={560} y={620} w={900} size={54} serif color={C.cyan}>会話の中でも同じ</Label><Label t={t} at={a} until={b - 0.1} x={560} y={620} w={900} size={54} color={C.gray}>すべて自分がリードして教える</Label>
    <Say t={t} end={K('5055', '彼女が得意')} x={300} y={112} size={48} tone="gold" list={[[b, ['〇〇さんって、甘いもの詳しいって', '言ってたよね。']], [c, ['今度、手土産で失敗しない店を']], [d, ['1つだけ教えてよ']]]} />
    <Label t={t} at={K('5055', '彼女が得意')} y={150} size={66} serif>彼女が得意な領域で<span style={{color: C.key}}>小さく頼る</span></Label></AbsoluteFill>;
};

// 5056-5057 頼られると心の扉が開く → 彼の皿だらけの食卓から1枚どけて、彼女の場所をあける
const B37: React.FC<P> = ({o}) => {
  const t = useT(o), tr = K('5056', '自分を頼って'), yk = K('5056', '自分が役に'), op0 = K('5056', '自然と'), b = L('5057'), st = K('5057', 'やめて'), sp = K('5057', '「彼女があなた'), dr = on(t, op0, 1.4), p = on(t, b, 0.7), out = on(t, st, 0.8), pu = on(t, sp, 0.9), tel = K('5057', '余白');
  return <AbsoluteFill><Svg>
    <g opacity={1 - p}><rect x={740} y={130} width={440} height={680} rx={16} fill="#5a3038" /><rect x={775} y={165} width={370} height={645} fill="#ffdca0" opacity={0.2 + 0.8 * dr} /><Heart x={960} y={430} s={1.7 + 0.1 * Math.sin(t * 5)} o={dr} /><Tx x={960} y={630} s={70} c="#a03044" serif o={dr}>心</Tx><g transform={`translate(775,0) scale(${1 - 0.82 * dr},1)`}><rect y={165} width={370} height={645} fill="#8c4a52" stroke="#c98a8e" strokeWidth={6} /><rect x={50} y={220} width={270} height={220} fill="none" stroke="#c98a8e" strokeWidth={6} /><rect x={50} y={490} width={270} height={250} fill="none" stroke="#c98a8e" strokeWidth={6} /><circle cx={325} cy={470} r={18} fill={C.gold} /></g>
      <Person t={t} who="m" x={330} y={430} s={0.84} col={GO} arm={0.5 * on(t, tr)} lean={4} />{([[tr, 1, C.key, '？'], [yk, -1, C.rose, '']] as [number, number, string, string][]).map(([at, dir, c, q]) => { const u = lin(t, at, at + 1.4); return u > 0 && u < 1 && <g key={at} transform={`translate(${960 - dir * 480 + dir * 960 * u},${520 - Math.sin(u * Math.PI) * 170})`} opacity={io(u, 0, 1, 0.12)}><circle r={58} fill={c} />{q ? <Tx x={0} y={22} s={62} c={INK}>{q}</Tx> : <Heart x={0} y={5} s={0.6} c={PAPER} />}</g>; })}<Person t={t} who="w" x={1560} y={430} s={0.84} look={-0.6} arm={0.6 * on(t, yk)} nod={t > yk ? 9 * Math.max(0, Math.sin(t * 5)) : 0} blush={dr} /></g>
    <g opacity={p}><Person t={t} who="m" x={400} y={450} s={0.95} col={GO} arm={0.9 - 0.5 * out} /><Person t={t} who="w" x={1520} y={450} s={0.95} look={-0.6} arm={0.9 * pu} droop={0.8 * (1 - pu)} blush={pu} /><ellipse cx={960} cy={744} rx={640} ry={120} fill="#8f7a68" /><ellipse cx={960} cy={720} rx={640} ry={120} fill="#f0e4d2" />
      {[[560, 690], [760, 650], [980, 640], [700, 760], [930, 750]].map(([x, y], i) => <Dish key={i} x={x} y={y} s={1.02} />)}<g transform={`translate(${-out * 700},${-out * 60})`} opacity={1 - lin(out, 0.6, 1)}><Dish x={1200} y={715} s={1.1} /></g>
      <ellipse cx={1200} cy={715} rx={110} ry={32} fill="rgba(255,122,46,0.18)" stroke={C.key} strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={t * 20} opacity={out} /><g transform={`translate(${mix(1400, 1200, pu)},${mix(560, 712, pu)})`} opacity={pu}><circle r={100} fill={C.key} opacity={0.3} style={{filter: 'blur(14px)'}} /><Cup x={0} y={0} s={0.95} t={t} /></g></g>
  </Svg><Foot from={840} />
    <Label t={t} at={tr} until={b} x={90} y={150} w={620} size={50}>自分を頼ってくれた相手</Label><Label t={t} at={yk} until={b} x={1220} y={150} w={620} size={50}>自分が役に立てた相手</Label><Label t={t} at={K('5057', '完璧に')} until={sp} y={150} size={58} serif color={C.gray}>完璧に与えようとするのをやめる</Label>
    <Dim t={t} a={tel - 0.7} b={E('5057') + 0.5} /><Telop28 t={t} at={tel - 0.7} until={E('5057') + 0.5} fx="glass" y={360} size={98} rows={[[['彼女が何かしてあげられる', false]], [['余白を残す', true]]]} /></AbsoluteFill>;
};

// 設計4：小さな一言の札を1枚置いて、男はすっと引く
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('sec4'), k = on(t, a + 0.7, 0.7), bk = lin(t, a + 1.7, a + 3.4), one = K('5058', 'たった一言');
  return <AbsoluteFill><Svg><path d="M150 800H930" stroke="#a8713f" strokeWidth={16} strokeLinecap="round" /><Person t={t} who="m" x={mix(360, 210, bk)} y={410} s={0.86} col={GO} arm={0.95 * (1 - bk)} />
    <circle cx={650} cy={620} r={190} fill={C.key} opacity={0.22 * k + 0.05 * Math.sin(t * 3)} style={{filter: 'blur(26px)'}} /><g transform={`translate(${mix(480, 650, k)},${mix(470, 680, k)}) rotate(${mix(-20, -3, k)})`} opacity={k}><path d="M-130 100L-110 -80H110L130 100z" fill={PAPER} stroke={C.gold} strokeWidth={6} /><path d="M-50 -14Q0 -40 50 -14V20Q10 34 -14 34L-34 56V30Q-50 24 -50 20z" fill={C.key} transform="scale(1.2)" /></g></Svg><Foot from={830} />
    <SecHead t={t} at={a + 0.1} n={4} x={860} y={130} w={960} size={62} align="right" rows={[['「人としての褒め」ではなく、', false], ['「普段とのギャップ」を', true], ['一言だけ置いて引く', false]]} />
    <Label t={t} at={K('5058', '異性として')} x={960} y={590} w={860} size={46} align="right" color={C.gray}>異性としてのスイッチを入れる</Label><Label t={t} at={one} x={960} y={655} w={860} size={64} serif align="right" color={C.cyan}>たった一言の置き方</Label></AbsoluteFill>;
};

// 5059-5060 褒め方の振り子が端へ振れ、仕事のメダルばかりが増える
const B38: React.FC<P> = ({o}) => {
  const t = useT(o), ex = K('5059', '極端'), b = L('5060'), ms: [string, number][] = [['仕事できるね', K('5060', '「仕事')], ['優しいね', K('5060', '「優しい')], ['気配り上手だね', K('5060', '「気配り')]], up = K('5060', '安心感は'), no = K('5060', '恋愛感情'), p = on(t, b - 0.1, 0.6), ang = 46 * Math.sin((t - ex + 0.35) * 2.6) * (0.3 + 0.7 * on(t, ex - 0.6, 0.6));
  return <AbsoluteFill><Svg>
    <g opacity={1 - p}><path d="M560 160H1360" stroke={C.gold} strokeWidth={16} strokeLinecap="round" /><g transform={`rotate(${ang} 960 160)`}><path d="M960 160V600" stroke={C.gray} strokeWidth={8} /><circle cx={960} cy={650} r={84} fill={C.key} /><Tx x={960} y={668} s={48} c={INK}>褒め</Tx></g><path d="M440 560Q960 1000 1480 560" stroke={C.line} strokeWidth={6} strokeDasharray="10 16" fill="none" /></g>
    <g opacity={p}><Person t={t} who="w" x={520} y={430} s={0.88} look={0.5} nod={4 * Math.sin(t * 3)} />
      {ms.map(([s, at], i) => { const k = back(lin(t, at, at + 0.5)); return <g key={s} transform={`translate(${880},${225 + i * 175 - (1 - k) * 60})`} opacity={lin(t, at, at + 0.2)}><path d="M-34 -70L-10 -20M34 -70L10 -20" stroke="#5b6a92" strokeWidth={20} /><circle cy={20} r={52} fill="#c9ccd6" stroke="#8d95ab" strokeWidth={7} /><path d="M-20 22l14 16l28 -32" stroke="#5b6a92" strokeWidth={9} fill="none" /><Tx x={82} y={38} s={48} a="start">{s}</Tx></g>; })}
      {([['安心感', C.cyan, up, 0.9, 1460], ['恋愛感情', C.rose, no, 0.06, 1690]] as [string, string, number, number, number][]).map(([s, c, at, v, x]) => <g key={s} opacity={on(t, up - 0.6)}><rect x={x - 46} y={210} width={92} height={480} rx={46} fill="#101830" stroke={C.gray} strokeWidth={5} /><rect x={x - 32} y={676 - 452 * (0.06 + (v - 0.06) * on(t, at, 1.2))} width={64} height={452 * (0.06 + (v - 0.06) * on(t, at, 1.2))} rx={26} fill={c} /><Tx x={x} y={760} s={46} c={c} o={on(t, at)}>{s}</Tx></g>)}</g>
  </Svg><Foot from={850} /><Label t={t} at={ex} until={b} y={760} size={60} serif color={C.cyan}>褒め方が極端になりがち</Label><Label t={t} at={K('5060', '人としての')} x={140} y={125} w={620} size={48} color={C.gray}>人としての褒め言葉</Label></AbsoluteFill>;
};

// 5061 外見の褒め言葉が連射され、彼女の前に盾が立つ
const B39: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5061', '「可愛い'), b = K('5061', '「綺麗'), r = K('5061', '連発'), c = K('5061', '「遊び'), d = K('5061', '「下心'), g = K('5061', '警戒心'), sh = on(t, c - 0.5, 0.5);
  const shots = [[a, '可愛いね'], [b, '綺麗だね'], ...Array.from({length: 9}, (_, i) => [r + i * 0.5, i % 2 ? '綺麗だね' : '可愛いね'])] as [number, string][];
  return <AbsoluteFill><Svg><Person t={t} who="m" x={mix(130, 330, lin(t, o, a - 0.2))} walk={t < a - 0.2 ? 1 : 0} y={420} s={0.9} col={GR} arm={0.7 + 0.2 * Math.sin(t * 9)} lean={8} talk={0.8} /><Person t={t} who="w" x={1540} y={420} s={0.9} look={-0.6} lean={sh * -7} droop={0.4 * sh} />
    {shots.map(([at, s], i) => { const u = lin(t, at, at + 1.3), hit = sh > 0.5 && u > 0.78, X = 470 + u * 860, Y = 400 + ((i * 67) % 210) + (hit ? (u - 0.78) * 1100 : 0); return t > at && u < 1 && <g key={i} transform={`translate(${hit ? 1141 - (u - 0.78) * 500 : X},${Y}) rotate(${hit ? (u - 0.78) * 300 : 0})`} opacity={1 - lin(u, 0.85, 1)}><rect x={-120} y={-42} width={240} height={84} rx={42} fill="#ffb3bd" /><Tx x={0} y={15} s={44} c="#8c1a30">{s}</Tx></g>; })}
    <g transform={`translate(1330,540) scale(${sh},${sh})`} opacity={sh}><path d="M-60 -210C-20 -230 40 -230 60 -200V120C40 200 -10 230 -40 240C-60 180 -70 -60 -60 -210z" fill="#5b6a92" stroke="#cfd5e2" strokeWidth={10} /><path d="M0 -130V130M-40 0H44" stroke="#cfd5e2" strokeWidth={10} /></g>
  </Svg><Foot from={850} /><Label t={t} at={o + 0.2} until={a} y={170} size={52} color={C.gray}>2人きりの席で急に</Label><Label t={t} at={K('5061', '外見を')} until={c - 0.1} y={150} size={64} serif color={C.rose}>外見を連発する</Label>
    <Say t={t} end={g} think side="r" x={1080} y={150} size={50} list={[[c, ['遊び慣れてるのかな']], [d, ['下心があるのかな']]]} /><Label t={t} at={g} y={150} size={72} serif color={C.rose}>警戒心を刺激</Label></AbsoluteFill>;
};

// 5062 ファインダーがふとした表情をとらえ、一言だけの1枚。話は次のページへ
const B40: React.FC<P> = ({o}) => {
  const t = useT(o), g = K('5062', '「普段'), m = K('5062', 'ふとした'), s = K('5062', '具体的に'), one = K('5062', '一言だけ'), nx = K('5062', 'すぐ次'), f = on(t, m, 0.8), sn = on(t, s, 0.6), pg = on(t, nx, 0.9), W = mix(900, 420, f), H = mix(500, 400, f), cy = mix(510, 350, f);
  return <AbsoluteFill><Svg><g transform={`translate(${-420 * sn},0)`}><circle cx={960} cy={420} r={300} fill="#ffcf7d" opacity={0.14 + 0.1 * f} style={{filter: 'blur(40px)'}} /><Person t={t} who="w" x={960} y={400} s={0.95} look={mix(-0.6, 0.6, f) || 0.5} nod={f * 10 * Math.max(0, Math.sin(t * 6))} blush={f} />
    <g fill="none" stroke={C.white} strokeWidth={9} strokeLinecap="round" opacity={on(t, g - 0.6) * (1 - sn)}>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} d={`M${960 + a * W / 2} ${cy + b * (H / 2 - 70)}V${cy + b * H / 2}H${960 + a * (W / 2 - 70)}`} />)}<circle cx={960 + W / 2 - 40} cy={cy - H / 2 + 40} r={11} fill={C.rose} stroke="none" /></g></g>
    <g transform={`translate(${1250 - 60 * pg},${mix(-260, 470, sn)}) rotate(${-5 - 3 * pg})`}><rect x={-160} y={-190} width={320} height={380} rx={10} fill={PAPER} /><rect x={-138} y={-168} width={276} height={270} fill="#6a4430" /><Person t={t} who="w" x={0} y={-10} s={0.95} body={false} blush={1} /><Tx x={0} y={160} s={42} c="#c0451a" o={on(t, one)}>一言だけ</Tx></g>
    <g opacity={pg} transform={`translate(${1610 + 80 * (1 - pg)},470)`}><path d="M-90 0H70M20 -54L78 0L20 54" stroke={C.key} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" transform={`translate(${10 * Math.sin(t * 5)},0)`} /><Tx x={0} y={130} s={46} c={C.key}>次の話題</Tx></g>
  </Svg><Foot />
    <Label t={t} at={K('5062', 'もっとも')} until={g} y={130} size={56} serif color={C.cyan}>もっとも品よく　確実に意識させる褒め方</Label><Label t={t} at={g} until={m + 0.3} y={130} size={62} serif>普段のイメージとの<span style={{color: C.key}}>ギャップ</span></Label><Label t={t} at={m + 0.3} until={s + 0.2} x={1230} y={300} w={600} size={50} align="left">ふとした瞬間の<br />表情・空気感</Label>
    <Dim t={t} a={E('5062') - 1.9} b={E('5062') + 0.55} /><Telop28 t={t} at={E('5062') - 1.9} until={E('5062') + 0.55} fx="slideKey" y={380} size={104} rows={[[['一言だけ', true], ['伝えて', false], ['すぐ引く', true]]]} /></AbsoluteFill>;
};

// 5063-5064 食事の途中（彼女に寄る）→ 職場の彼女と、いま笑う彼女の2枚
const B41: React.FC<P> = ({o}) => {
  const t = useT(o), sp = K('5063', '目を輝かせ'), a = L('5064'), b = K('5064', 'そうやって'), c = K('5064', '全然'), d = K('5064', 'なんか'), p = on(t, a - 0.2, 0.7), q = on(t, b, 0.6);
  return <AbsoluteFill><AbsoluteFill style={{opacity: 1 - p}}><Cam t={t} a={o} b={a} from={[1.3, -215, 60]} to={[1.5, -312, 90]}><DinnerStage t={t} eaten={0.4} man={{nod: 6 * Math.sin(t * 3), col: GO} as Face} woman={{talk: 0.7, blush: 0.7 * on(t, sp), arm: 0.3 + 0.3 * Math.sin(t * 4), nod: 5 * Math.sin(t * 6)}}>{[0, 1, 2, 3, 4, 5].map((i) => { const an = i * 1.05 + t * 0.5; return <path key={i} d="M0 -26Q3 -3 26 0Q3 3 0 26Q-3 3 -26 0Q-3 -3 0 -26z" fill={C.cyan} opacity={on(t, sp)} transform={`translate(${1380 + Math.cos(an) * 170},${525 + Math.sin(an) * 150}) scale(${0.7 + 0.4 * Math.sin(t * 4 + i)})`} />; })}</DinnerStage></Cam></AbsoluteFill>
    <Svg><defs><clipPath id="p5-ga"><rect x={420} y={330} width={500} height={480} rx={20} /></clipPath><clipPath id="p5-gb"><rect x={1130} y={300} width={560} height={510} rx={20} /></clipPath></defs><g opacity={p}>
      <g clipPath="url(#p5-ga)"><rect x={420} y={330} width={500} height={480} fill="#2c3650" /><rect x={450} y={360} width={150} height={110} fill="#4b5a80" /><rect x={740} y={360} width={150} height={110} fill="#4b5a80" /><Person t={t * 0.3} who="w" x={670} y={530} s={0.72} col="#b9a6a8" /><rect x={420} y={720} width={500} height={100} fill="#59607a" /><path d="M560 720V620H760V720z" fill="#1b2136" stroke="#8d95ab" strokeWidth={6} /></g>
      <path d="M950 560H1080M1050 526L1088 560L1050 594" stroke={C.key} strokeWidth={14} strokeLinecap="round" fill="none" opacity={q} transform={`translate(${8 * Math.sin(t * 5)},0)`} />
      <g opacity={q} clipPath="url(#p5-gb)"><rect x={1130} y={300} width={560} height={510} fill="#6a3f2a" /><circle cx={1410} cy={480} r={260} fill="#ffcf7d" opacity={0.35} /><g transform={`rotate(${4 * Math.sin(t * 7)} 1410 700)`}><Person t={t} who="w" x={1410} y={520} s={0.95} nod={14 * Math.max(0, Math.sin(t * 7))} blush={1} arm={0.35} lid={0.9} /></g></g><rect x={1130} y={300} width={560} height={510} rx={20} fill="none" stroke={C.gold} strokeWidth={8} opacity={q} />
      <Person t={t} who="m" x={230} y={480} s={0.7} col={GO} talk={0.5} /></g></Svg><Foot from={820} />
    <Label t={t} at={o + 0.3} until={a} x={110} y={150} w={900} size={54} serif align="left">好きなものの話をして<br /><span style={{color: C.cyan}}>目を輝かせたとき</span></Label>
    <Label t={t} at={a + 0.3} x={420} y={744} w={500} size={44} color={C.white}>職場</Label>
    <Say t={t} end={E('5064') + 0.5} x={190} y={140} size={48} tone="gold" list={[[a, ['職場だとすごく落ち着いて', 'しっかりしてるイメージだったけど、']], [b, ['そうやって笑うと']], [c, ['全然雰囲気違うね。']], [d, ['なんか、そっちのほうが', 'すごく魅力的だな']]]} /></AbsoluteFill>;
};

// 5065 アプリの丁寧な文面のスマホから、笑う本人が出てくる
const B42: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5065', '「メッセージ'), b = K('5065', '実際に'), c = K('5065', '雰囲気'), d = K('5065', 'そっち'), ap = K('5065', 'そのまま応用'), k = on(t, b, 0.8), rows = [[0, 360], [1, 250], [0, 400], [0, 300], [1, 330]];
  return <AbsoluteFill><Svg><g transform="rotate(-3 640 480)"><rect x={400} y={130} width={480} height={700} rx={48} fill="#0c1020" stroke="#2b3147" strokeWidth={12} /><circle cx={470} cy={200} r={28} fill="#f3c9c2" /><path d="M520 200h150" stroke={C.gray} strokeWidth={14} strokeLinecap="round" /><path d="M406 246H874" stroke={C.line} strokeWidth={3} />
      {rows.map(([me, w], i) => { const q = on(t, o + 0.4 + i * 0.55, 0.4); return <g key={i} opacity={q * (1 - 0.6 * k)} transform={`translate(0,${(1 - q) * 24})`}><rect x={me ? 850 - w : 430} y={272 + i * 104} width={w} height={84} rx={22} fill={me ? C.cyan : PAPER} /><path d={`M${(me ? 850 - w : 430) + 28} ${302 + i * 104}h${w - 60}M${(me ? 850 - w : 430) + 28} ${328 + i * 104}h${(w - 60) * 0.6}`} stroke="#9a8f86" strokeWidth={9} strokeLinecap="round" /></g>; })}</g>
    <circle cx={1010} cy={520} r={260} fill="#ffcf7d" opacity={0.25 * k} style={{filter: 'blur(36px)'}} /><Person t={t} who="w" x={mix(650, 1060, k)} y={mix(470, 420, k)} s={mix(0.35, 0.9, k)} o={k} nod={13 * Math.max(0, Math.sin(t * 7))} blush={k} arm={0.4} look={0.5} /><Person t={t} who="m" x={1560} y={420} s={0.9} look={-0.6} col={GO} talk={t > a && t < ap ? 0.5 : 0} />
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.3} until={a} x={960} y={160} w={860} size={50}>マッチングアプリや知人の紹介</Label>
    <Say t={t} end={ap} side="r" xr={1640} y={130} size={44} tone="gold" list={[[a, ['メッセージだとすごく丁寧で', '真面目な印象だったけど、']], [b, ['実際に笑うと']], [c, ['雰囲気違うね。']], [d, ['そっちのほうが', 'すごく魅力的だな']]]} /><Label t={t} at={ap} x={960} y={170} w={860} size={64} serif color={C.cyan}>そのまま応用できる</Label></AbsoluteFill>;
};

// 5066 長々と補足・ジロジロ見る（灰）→ 季節の輪をくるっと回して話題を戻す
const B43: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5066', '照れ隠し'), j = K('5066', '反応を'), no = K('5066', '見たりせず'), b = K('5066', '「で、'), q = K('5066', 'どの季節'), e = K('5066', 'さらっと'), p = on(t, b - 0.2, 0.6), len = lin(t, a, j), rot = mix(-200, 0, out3(lin(t, b, q + 1.2))) + 6 * (t - q);
  const S = (i: number) => [<g key={0}>{[0, 1, 2, 3, 4].map((n) => <ellipse key={n} cy={-30} rx={17} ry={28} fill="#ffb3c8" transform={`rotate(${n * 72})`} />)}<circle r={12} fill="#ffe08a" /></g>, <g key={1}><circle r={34} fill="#ffb02e" />{Array.from({length: 8}, (_, n) => <path key={n} d="M0 -46V-64" stroke="#ffb02e" strokeWidth={10} strokeLinecap="round" transform={`rotate(${n * 45})`} />)}</g>, <path key={2} d="M0 -62L14 -30L48 -40L34 -8L62 14L26 20L20 48L0 26L-20 48L-26 20L-62 14L-34 -8L-48 -40L-14 -30z" fill="#e2552c" />, <g key={3} stroke="#cfe6ff" strokeWidth={9} strokeLinecap="round">{[0, 60, 120].map((n) => <path key={n} d="M0 -58V58M-16 -46L0 -32L16 -46M-16 46L0 32L16 46" fill="none" transform={`rotate(${n})`} />)}</g>][i];
  return <AbsoluteFill><Svg>
    <g opacity={1 - p}><Person t={t} who="m" x={380} y={430} s={0.88} col={GR} talk={t < j ? 0.9 : 0} lean={12 * on(t, j)} blush={0.8} /><Person t={t} who="w" x={1560} y={430} s={0.88} look={0.6} droop={0.5} lean={6 * on(t, j)} />
      <g opacity={on(t, a) * (1 - 0.7 * on(t, j))}><rect x={430} y={160} width={mix(160, 1180, len)} height={110} rx={40} fill={PAPER} />{Array.from({length: 16}, (_, i) => 200 + i * 70 < mix(160, 1180, len) + 100 && <path key={i} d={`M${478 + i * 70} 215q16 -18 32 0t32 0`} stroke="#8a7d78" strokeWidth={8} fill="none" />)}</g>
      <path d="M470 372L1470 340V430z" fill={C.rose} opacity={0.38 * on(t, j) * (0.8 + 0.2 * Math.sin(t * 6))} /><Cross x={960} y={480} r={150} t={t} at={no} w={28} /></g>
    <g opacity={p}><g transform={`translate(960,560) rotate(${rot})`}><circle r={250} fill="#101830" stroke={C.gold} strokeWidth={9} /><path d="M-177 -177L177 177M177 -177L-177 177" stroke={C.gold} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${i * 90}) translate(0,-160) rotate(${-i * 90 - rot})`}>{S(i)}</g>)}<circle r={26} fill={C.gold} /></g>
      <Person t={t} who="m" x={400} y={430} s={0.88} col={GO} arm={0.7} talk={t < e ? 0.5 : 0} /><Person t={t} who="w" x={1520} y={430} s={0.88} look={-0.6} nod={7 * Math.max(0, Math.sin(t * 5))} blush={0.8} talk={t > e ? 0.6 : 0} /></g>
  </Svg><Foot from={840} />
    <Label t={t} at={a} until={j} y={300} size={54} color={C.gray}>照れ隠しの長い補足</Label><Label t={t} at={j} until={b - 0.2} y={690} size={60} serif color={C.rose}>反応をジロジロ見る</Label>
    <Say t={t} end={e} x={350} y={112} size={52} tone="gold" list={[[b, ['で、その旅行って', 'どの季節に行ったの？']]]} /><Label t={t} at={e} y={150} size={72} serif><span style={{color: C.key}}>さらっと</span>話題を戻す</Label></AbsoluteFill>;
};

// 5067-5068 平らな線が1か所だけ跳ねる → 会話は流れ続け、一言の札だけが残る
const B44: React.FC<P> = ({o}) => {
  const t = useT(o), dk = K('5067', 'ドキッ'), b = L('5068'), nm = K('5068', '気まずく'), ose = K('5068', '「ただの'), no = K('5068', '流すことも'), X = 160 + lin(t, o, b + 0.4) * 1600, bx = 160 + ((dk + 0.15 - o) / (b + 0.4 - o)) * 1600, p = on(t, b, 0.6), try1 = lin(t, ose, ose + 0.7), bn = back(lin(t, no, no + 0.6));
  return <AbsoluteFill><Svg>
    <g opacity={1 - p}><clipPath id="p5-dk"><rect width={X} height={1080} /></clipPath><path d={ecg(160, 1760, 560, [[300, 14], [500, 14], [bx, 330], [1650, 14]])} stroke={C.rose} strokeWidth={13} fill="none" strokeLinejoin="round" clipPath="url(#p5-dk)" /><circle cx={X} cy={560} r={16} fill={C.white} opacity={Math.abs(X - bx) < 45 ? 0 : 1} /><Heart x={bx + 210} y={330} s={1.6 + 0.5 * io(t, dk, dk + 0.7, 0.25)} o={on(t, dk)} /></g>
    <g opacity={p}><Person t={t} who="m" x={250} y={430} s={0.86} col={GO} talk={0.6} /><Person t={t} who="w" x={1670} y={430} s={0.86} look={-0.6} talk={Math.sin(t * 2) > 0 ? 0.6 : 0} blush={1} />
      {Array.from({length: 6}, (_, i) => { const u = ((t * 0.28 + i / 6) % 1); return <g key={i} transform={`translate(${mix(440, 1480, u)},${650 + 30 * Math.sin(u * 9 + i)})`} opacity={io(u, 0, 1, 0.12) * 0.85}><rect x={-76} y={-32} width={152} height={64} rx={26} fill={i % 2 ? '#ffd3d8' : PAPER} /><path d="M-46 0q12 -12 24 0t24 0t24 0t20 0" stroke="#8a7d78" strokeWidth={7} fill="none" /></g>; })}
      <g transform={`translate(${960 + 150 * try1 * (1 - Math.min(1, Math.max(0, bn)))},${350 + 100 * try1 * (1 - Math.min(1, Math.max(0, bn))) + Math.sin(t * 2) * 6})`}><circle r={210} fill={C.key} opacity={0.22} style={{filter: 'blur(26px)'}} /><rect x={-230} y={-70} width={460} height={140} rx={18} fill={C.cyan} stroke={C.key} strokeWidth={7} /><Tx x={0} y={20} s={58} c={INK}>雰囲気違うね</Tx></g>
      <g opacity={on(t, ose)}><path d="M1240 440H1420L1400 590H1260z" fill="#39435f" stroke="#8d95ab" strokeWidth={6} /><Tx x={1330} y={424} s={40}>お世辞</Tx><Cross x={1330} y={515} r={70} t={t} at={no + 0.2} w={18} /></g></g>
  </Svg><Foot from={850} /><Label t={t} at={dk} until={b} x={160} y={170} w={700} size={110} serif color={C.rose} align="left">ドキッ</Label><Label t={t} at={K('5068', '普通に会話')} until={ose} y={140} size={54}>普通に会話が続く</Label><Label t={t} at={no} y={140} size={60} serif color={C.key}>ただのお世辞として流せない</Label></AbsoluteFill>;
};

// 5069 夜の部屋。窓辺の彼女の頭の中で、一言が波紋のように広がる
const B45: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5069', '「……'), b = K('5069', '雰囲気違う'), j = K('5069', 'じわじわ'), z = on(t, j - 0.5, 1);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#151226" /><rect x={1080} y={130} width={640} height={480} rx={10} fill="#0b1430" stroke="#4a3a4a" strokeWidth={16} /><circle cx={1530} cy={250} r={62} fill="#ffe9b8" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={1110 + (i * 97) % 580} cy={160 + (i * 61) % 240} r={3 + (i % 3)} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}<path d="M1400 130V610M1080 370H1720" stroke="#4a3a4a" strokeWidth={11} />
    <path d={`M1040 110H1180Q${1130 + 10 * Math.sin(t)} 400 1160 660H1040z M1760 110H1640Q${1680 + 10 * Math.sin(t + 1)} 400 1650 660H1760z`} fill="#6d3a52" />
    <rect x={1040} y={100} width={730} height={580} fill="#151226" opacity={0.65 * z} />
    <rect x={980} y={700} width={860} height={150} rx={26} fill="#4a3a6a" /><rect x={960} y={680} width={860} height={70} rx={30} fill="#8a78a8" /><rect x={1660} y={620} width={150} height={80} rx={26} fill="#f3ece0" />
    {[0, 1, 2, 3, 4].map((i) => { const u = ((t - a) * 0.35 + i / 5) % 1; return t > a && <circle key={i} cx={620} cy={430} r={150 + u * 520 * (0.6 + 0.5 * z)} fill="none" stroke={C.key} strokeWidth={9 * (1 - u)} opacity={(1 - u) * 0.6} />; })}
    <HeadView x={620} y={650} s={1.4} who="w"><circle cy={-150} r={150 * z} fill={C.key} opacity={0.3} />{[0, 1, 2].map((i) => <circle key={i} cx={-46 + i * 46} cy={-150 + Math.sin(t * 3 - i) * 12} r={14} fill={PAPER} opacity={0.8 * (1 - on(t, b))} />)}<g opacity={on(t, b)} transform={`translate(0,-150) scale(${0.85 + 0.15 * z + 0.02 * Math.sin(t * 3)})`}><rect x={-132} y={-52} width={264} height={104} rx={16} fill={C.cyan} /><Tx x={0} y={14} s={38} c={INK}>雰囲気違うね</Tx></g></HeadView>
  </Svg><Foot />
    <Label t={t} at={o + 0.3} until={a} x={110} y={130} w={860} size={50} align="left">食事が終わったあと</Label>
    <Say t={t} end={j - 0.4} think x={800} y={150} size={46} tone="rose" list={[[a, ['……あのとき、']], [b, ['雰囲気違うって', '言ってくれたな']]]} /><Label t={t} at={j} x={960} y={400} w={860} size={74} serif><span style={{color: C.key}}>じわじわ</span>と心に残る</Label></AbsoluteFill>;
};

// 5070 4つの設計を1画面に
const B46: React.FC<P> = ({o}) => {
  const t = useT(o), at = [L('5070'), K('5070', '「9割'), K('5070', '「小さく'), K('5070', '「ギャップ')], cap = ['90〜120分で未完了を残す', '9割の安心感に1割の意外性', '小さく投資させる余白', 'ギャップの一言を置いて引く'];
  return <AbsoluteFill>{at.map((_, i) => <div key={`f${i}`} style={{position: 'absolute', left: 130 + (i % 2) * 845, top: 118 + Math.floor(i / 2) * 366, width: 815, height: 346, borderRadius: 24, border: `3px dashed ${C.line}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '340px', fontFamily: F.serif, fontWeight: 900, fontSize: 130, color: 'rgba(243,236,224,0.16)', opacity: 1 - on(t, at[i], 0.4)}}>{i + 1}</div>)}{at.map((a, i) => { const k = on(t, a, 0.6), cur = t >= a && (i === 3 || t < at[i + 1]); return <div key={i} style={{position: 'absolute', left: 130 + (i % 2) * 845, top: 118 + Math.floor(i / 2) * 366 + (1 - k) * 50, width: 815, height: 346, borderRadius: 24, overflow: 'hidden', background: '#101830', border: `4px solid ${cur ? C.key : C.line}`, opacity: k}}>
    <svg width={815} height={262} viewBox="-407 -131 815 262" style={{position: 'absolute', top: 0}}>
      {i === 0 && <><path d={'M-360 100' + Array.from({length: 37}, (_, j) => `L${-360 + j * 20} ${100 - 180 * Math.exp(-(((-360 + j * 20 - 40) / 150) ** 2))}`).join('')} stroke={C.key} strokeWidth={9} fill="none" /><path d={`M-50 ${100 - 180 * Math.exp(-((90 / 150) ** 2))}V-112H80L58 -88L80 -64H-50`} fill={C.cyan} stroke={C.cyan} strokeWidth={6} /><Person t={t} who="m" x={mix(-300, -110, lin(t, a, a + 1.6))} y={mix(40, -46, lin(t, a, a + 1.6) ** 2)} s={0.2} col={GO} walk={t < a + 1.6 ? 1 : 0} /><g transform="translate(290,-20)"><circle r={66} fill="none" stroke={C.gold} strokeWidth={8} /><path d="M0 0V-46" stroke={C.white} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(t - a) * 60})`} /></g></>}
      {i === 1 && Array.from({length: 10}, (_, j) => { const h = j === 7, q = on(t, a + j * 0.06, 0.3); return <rect key={j} x={-352 + j * 71} y={-40 - (h ? 34 * Math.abs(Math.sin(t * 3)) : 0)} width={62} height={100} rx={10} fill={h ? C.key : '#5b6a92'} opacity={q} transform={h ? `rotate(8 ${-320 + j * 71} 10)` : undefined} />; })}
      {i === 2 && <><Person t={t} who="w" x={250} y={-40} s={0.5} look={-0.6} arm={0.95} /><Person t={t} who="m" x={-250} y={-40} s={0.5} col={GO} arm={0.5} /><Tea x={mix(150, -90, out3(lin(t, a + 0.4, a + 1.8)))} y={10} s={0.95} rot={6 * Math.sin(t * 3)} /></>}
      {i === 3 && <><Person t={t} who="m" x={mix(-120, -270, lin(t, a + 0.8, a + 1.8))} y={-40} s={0.5} col={GO} arm={1 - lin(t, a + 0.8, a + 1.4)} /><Person t={t} who="w" x={270} y={-40} s={0.5} look={-0.6} blush={1} /><g transform={`translate(40,${30 + 4 * Math.sin(t * 3)}) rotate(-4)`}><circle r={90} fill={C.key} opacity={0.25} style={{filter: 'blur(12px)'}} /><rect x={-84} y={-48} width={168} height={96} rx={14} fill={C.cyan} /><Heart x={0} y={4} s={0.6} /></g></>}
    </svg>
    <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 84, background: '#0a1020', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white, whiteSpace: 'nowrap'}}><span style={{color: C.key, fontSize: 54}}>{i + 1}</span>{cap[i]}</div></div>; })}</AbsoluteFill>;
};

// 5071 派手な衣装を脱ぐと、いつもの上着がぴたりと合う。彼女が並んで歩き出す
const B47: React.FC<P> = ({o}) => {
  const t = useT(o), ch = K('5071', '無理に'), no = K('5071', '必要がなく'), ad = K('5071', '落ち着いた'), hm = K('5071', 'もっとも'), f = lin(t, no, no + 0.8), g = on(t, ad, 0.8), w = on(t, hm, 0.9), dz = lin(t, hm + 0.6, E('5071') + 1);
  const mx = 960 - 210 * w;
  return <AbsoluteFill><Svg><circle cx={mx} cy={480} r={380} fill="#ffcf7d" opacity={0.2 * g} style={{filter: 'blur(50px)'}} /><path d="M250 806H1670" stroke={C.gold} strokeWidth={7} opacity={0.6} />
    <Person t={t} who="m" x={mx} y={420} s={0.86} col={hexMix('#aab3c8', GO, g)} walk={0.7 * lin(dz, 0, 0.05)} droop={0.5 * (1 - g)} arm={0.1} />
    <g opacity={w}><Person t={t} who="w" x={960 + mix(560, 170, w)} y={420} s={0.86} look={w > 0.95 ? 0.6 : -0.6} walk={0.7} blush={0.8} /></g>
    <g transform={`translate(${mx + f * 420},${420 + f * f * 420}) rotate(${f * 70})`} opacity={on(t, ch) * (1 - lin(f, 0.75, 1))}><path d="M-104 -124H104M-62 -124L-54 -226H54L62 -124" fill="#7d2fa0" stroke="#e9c06a" strokeWidth={10} strokeLinejoin="round" /><path d="M-70 20L-190 330H190L70 20Q0 60 -70 20z" fill="#a3182f" stroke="#e9c06a" strokeWidth={8} opacity={0.92} />{[[-90, 180], [20, 240], [96, 160], [-20, 120]].map(([x, y], i) => <path key={i} d="M0 -26Q3 -3 26 0Q3 3 0 26Q-3 3 -26 0Q-3 -3 0 -26z" fill={C.cyan} transform={`translate(${x},${y}) scale(${0.7 + 0.4 * Math.sin(t * 5 + i)})`} />)}</g>
  </Svg><Foot from={850} />
    <Label t={t} at={ch} until={ad} x={1250} y={300} w={580} size={58} serif align="left" color={t > no ? C.gray : C.white}>無理にキャラを作る<br />必要はない</Label><Label t={t} at={ad} until={hm - 0.1} y={125} size={64} serif color={C.cyan}>落ち着いた大人の男性だからこそ</Label>
    <Telop28 t={t} at={hm - 0.1} until={E('5071') + 1.5} fx="thread" y={120} size={96} rows={[[['もっとも', false], ['自然にハマる', true], ['設計', false]]]} /></AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: B0}, {from: '5001', comp: B1}, {from: '5002', comp: B2, in: 'slide'}, {from: 'sec1', comp: S1, in: 'wipe'}, {from: '5005', comp: B3}, {from: '5007', comp: B4}, {from: '5009', comp: B5}, {from: '5010', comp: B6}, {from: '5012', comp: B7, in: 'slide'}, {from: '5013', comp: B8}, {from: '5014', comp: B9, in: 'wipe'}, {from: '5015', comp: B10}, {from: '5016', comp: B11, in: 'slide'}, {from: '5017', comp: B12},
  {from: 'sec2', comp: S2, in: 'wipe'}, {from: '5020', comp: B13}, {from: '5021', comp: B14, in: 'slide'}, {from: '5022', comp: B15}, {from: '5023', comp: B16}, {from: '5024', comp: B17, in: 'slide'}, {from: '5025', comp: B18}, {from: '5026', comp: B19, in: 'wipe'}, {from: '5027', comp: B20}, {from: '5028', comp: B21}, {from: '5030', comp: B22, in: 'slide'}, {from: '5032', comp: B23}, {from: '5035', comp: B24, in: 'wipe'}, {from: '5036', comp: B25}, {from: '5037', comp: B26, in: 'slide'}, {from: '5038', comp: B27}, {from: '5040', comp: B28, in: 'wipe'},
  {from: 'sec3', comp: S3, in: 'slide'}, {from: '5042', comp: B29}, {from: '5044', comp: B30}, {from: '5045', comp: B31, in: 'wipe'}, {from: '5048', comp: B32, in: 'slide'}, {from: '5050', comp: B33}, {from: '5052', comp: B34, in: 'slide'}, {from: '5053', comp: B35}, {from: '5054', comp: B36, in: 'wipe'}, {from: '5056', comp: B37},
  {from: 'sec4', comp: S4, in: 'slide'}, {from: '5059', comp: B38}, {from: '5061', comp: B39}, {from: '5062', comp: B40, in: 'wipe'}, {from: '5063', comp: B41}, {from: '5065', comp: B42, in: 'slide'}, {from: '5066', comp: B43}, {from: '5067', comp: B44, in: 'wipe'}, {from: '5069', comp: B45}, {from: '5070', comp: B46, in: 'slide'}, {from: '5071', comp: B47},
];
