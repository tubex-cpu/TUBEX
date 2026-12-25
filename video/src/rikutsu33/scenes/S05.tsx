// 第3章の後半（05001〜05064）：女性の頭の中の時間経過（15分→45分→90分→解散直後）→ 情報交換と感情の共有の違い → 40代の逆転 → 心だけに触れる方程式 → 第4章へ
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter33';
import {C, F, Cam, Dim33, Label, P, Telop33, back, clock, io, lin, mix, out3, useT} from '../core';
import {Armor, Bubble, City, Foot, Glow, GOLDMAN, GRAY, HeadView, Heart, Lamp, Mask, Monitor, Near, Person, Restaurant, Room, Street, Svg, Train, Wine, Dish} from '../kit';

const {L, E, K, amp} = clock(5);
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

const jump = (a: number, b: number) => (q: number) => lin(q, a, b);

// 38 鉄の重り「年齢」を引きずる男。その鎖の先に、逆転の鍵
const R1: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('05001', '40代'), c = K('05001', '最大'), nx = L('05002'), x = mix(420, 780, lin(t, o, c));
  return <AbsoluteFill><Bg a="#2a2540" at="50% 60%" /><Svg><City t={t} y={200} h={640} px={-lin(t, o, nx)} /><rect y={838} width={1920} height={242} fill="#0a0c18" /><rect y={834} width={1920} height={5} fill="#5a5070" /><Glow x={x - 230} y={740} r={320} o={0.6 * on(t, c)} />
      <path d={`M${x - 40} 780Q${x - 100} 830 ${x - 150} 780`} stroke="#8d97b5" strokeWidth={12} strokeDasharray="20 9" fill="none" /><g transform={`translate(${x - 240},740) rotate(${x * 0.4})`}><circle r={98} fill={t > c ? '#8a6a34' : '#2f364d'} stroke="#8d97b5" strokeWidth={7} /></g><Tx x={x - 240} y={758} s={54} serif>年齢</Tx><Person t={t} who="m" x={x} y={390} s={1} col={GOLDMAN} walk={t < c ? 0.6 : 0} lean={12 * (1 - on(t, c))} /></Svg>
    <Label t={t} at={b} until={c} x={900} w={960} y={250} size={76} serif color={C.white}>40代以上の男だけが持つ</Label><Telop33 t={t} at={c - 0.1} until={nx + 0.1} fx="join" rows={[[['最大の', false]], [['逆転の秘密', true]]]} x={860} w={1020} y={230} size={128} /><Foot from={890} /></AbsoluteFill>;
};

// 39 若い男に重い箱を渡すと、膝が折れる。女は箱を引っこめる
const R2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05002', '踏み込んでも'), q = K('05002', '「この人'), z = K('05002', '浅い'), nx = L('05003'), g = on(t, o + 0.9, 1.6) * (1 - on(t, z - 0.5, 1.2)), sag = io(t, a - 0.3, z, 0.7), bx = mix(1180, 800, g);
  return <AbsoluteFill><Bg a="#20384a" at="40% 40%" /><Svg><rect y={840} width={1920} height={240} fill="#0b1520" /><rect y={836} width={1920} height={5} fill="#3f6076" /><Glow x={560} y={250} r={480} o={0.3} color="#8fd4ff" /><Person t={t} who="m" x={600} y={400 + 34 * sag} s={0.98} col="#a5d3e8" arm={0.95 * on(t, o + 0.5)} lean={-14 * sag} surprise={0.8 * sag * Math.abs(Math.sin(t * 11))} /><Person t={t} who="w" x={1400} y={432} s={0.91} look={-0.5} arm={0.9 * Math.max(io(t, o + 0.4, o + 2.6), io(t, z - 0.5, nx))} droop={0.6 * on(t, z)} />
      <g transform={`translate(${bx},${mix(560, 600, sag)}) rotate(${(-7 + 3 * Math.sin(t * 12)) * sag})`}><rect x={-120} y={-120} width={240} height={210} rx={12} fill="#6d4a34" stroke="#c99a5a" strokeWidth={7} /><path d="M-120 -40H120" stroke="#c99a5a" strokeWidth={7} /><Tx x={0} y={-62} s={40}>家族の話</Tx><Tx x={0} y={34} s={40}>過去の傷</Tx></g><Tx x={600} y={210} s={56} serif c="#bfe6f7" o={on(t, o + 0.2)}>20代の男</Tx></Svg>
    <Bubble t={t} at={q} until={nx} x={990} y={84} rows={['この人に話しても', '受け止めきれないだろうな']} think side="r" size={44} /><Foot from={890} /></AbsoluteFill>;
};

// 41 重りだった「年齢」が金の台座にふくらみ、男を若い男たちの上へ持ち上げる
const R4: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05003', '一瞬で'), b = K('05003', '圧倒的'), nx = L('05004'), k = out3(lin(t, a - 0.1, a + 1.3)), h = mix(130, 230, k);
  return <AbsoluteFill><Bg a={k > 0.5 ? '#5a3a1c' : '#23263c'} at="50% 60%" /><Svg><Glow x={960} y={560} r={760} o={0.55 * k} /><rect y={850} width={1920} height={230} fill="#0a0a12" /><rect y={846} width={1920} height={5} fill="#6b5a44" />{[250, 480, 1440, 1670].map((x, i) => <Person key={x} t={t} who="m" x={x} y={850 - 450 * 0.72} s={0.72} col="#7fa3b5" look={x < 960 ? 0.5 : -0.5} ph={i} lean={-6 * k} nod={-18 * k} />)}
      <g><path d={`M${960 - mix(100, 210, k)} 848V${848 - h * 0.9}Q960 ${848 - h * 1.1} ${960 + mix(100, 210, k)} ${848 - h * 0.9}V848z`} fill={k > 0.4 ? '#c99a3e' : '#2f364d'} stroke={k > 0.4 ? '#ffe2a0' : '#8d97b5'} strokeWidth={8} /><Tx x={960} y={848 - h * 0.36} s={mix(54, 84, k)} serif c={k > 0.4 ? INK : C.white}>年齢</Tx></g><Person t={t} who="m" x={960} y={848 - h - 450 * 0.64} s={0.64} col={GOLDMAN} arm={0.15} /></Svg>
    <Label t={t} at={o + 0.4} until={a} x={760} w={400} y={240} size={54} color="#c3cbe0">ハンデだった</Label><Dim33 t={t} at={b} until={nx} k={0.3} /><Telop33 t={t} at={b - 0.1} until={nx + 0.1} fx="brush" rows={[[['圧倒的な包容力と色気', true]]]} y={84} size={92} /><Foot from={900} /></AbsoluteFill>;
};
// 40 バーのような落ち着いた灯り。男が先に鎧を置き、3つの箱を1つずつ受け取って微動だにしない
const R3: React.FC<P> = ({o}) => {
  const t = useT(o), ar = K('05003', '自分の失敗'), ks = [0, 0.55, 1.1].map((d) => K('05003', '女性の') + d), u = K('05003', '受け止めた'), nx = K('05003', 'それまで') - 0.1, off = on(t, ar - 0.2, 1.4), nm = ['幼少期の記憶', '家族との葛藤', '元カレの傷'];
  return <AbsoluteFill><Bg a="#4a2c20" b="#0e0a0c" at="45% 40%" /><Cam t={t} a={o} b={nx} from={[1, 0, 0]} to={[1.07, 0, -20]}><Svg>{[250, 420].map((y, r) => <g key={y} opacity={0.5}><rect x={60} y={y} width={1800} height={9} fill="#6b4630" />{Array.from({length: 20}, (_, i) => <rect key={i} x={90 + i * 90} y={y - 60 - ((i * 31 + r * 17) % 40)} width={30} height={60 + ((i * 31 + r * 17) % 40)} rx={5} fill={['#6d2b3a', '#8a6a34', '#2f4a6a', '#3d5a48'][(i * 3 + r) % 4]} />)}</g>)}<Lamp x={620} y={150} t={t} s={1.4} cone={720} /><Lamp x={1420} y={150} t={t} s={1.1} cone={720} on={0.7} />
      <rect y={860} width={1920} height={220} fill="#170d0a" /><Person t={t} who="m" x={560} y={390} s={1.05} col={GOLDMAN} arm={0.75 * on(t, ks[0] - 0.4)} nod={8 * on(t, u) * Math.max(0, Math.sin(t * 2.4))} /><Armor x={560} y={400} s={1} off={off} dir={-1} />
      <Person t={t} who="w" x={1440} y={410} s={1} look={-0.5} arm={0.7 * io(t, ks[0] - 0.4, u)} droop={0.7 * (1 - on(t, u))} blush={on(t, u)} />
      {nm.map((s, i) => { const k = lin(t, ks[i], ks[i] + 1.1), e = k * k * (3 - 2 * k); return <g key={s} transform={`translate(${mix(1300, 890, e)},${mix(560, 790 - i * 132, e) - 50 * Math.sin(Math.PI * e)})`} opacity={on(t, ks[i] - 0.1, 0.3)}><rect x={-165} y={-58} width={330} height={120} rx={12} fill="#6d4a34" stroke={C.gold} strokeWidth={6} /><Tx x={0} y={18} s={46}>{s}</Tx></g>; })}<Glow x={760} y={620} r={520} o={0.45 * on(t, u)} /></Svg></Cam>
    <Label t={t} at={ar + 0.5} until={ks[0]} x={760} w={640} y={210} size={56} serif color={C.cyan}>先に、自分の失敗を</Label><Label t={t} at={u} until={nx} x={630} w={760} y={200} size={72} serif color={C.white}>静かに受け止める</Label><Foot from={890} />{t > nx - 0.3 && <AbsoluteFill style={{opacity: lin(t, nx - 0.3, nx + 0.3)}}><R4 o={nx} /></AbsoluteFill>}</AbsoluteFill>;
};

// 42-43 照準が「体」から「心」へ移る。背を向けて手を後ろに引く男たち
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05004', '「触る場所'), nx = L('05005'), b = nx + 9, c = nx + 9, k = on(t, K('05004', '本当の') - 0.2, 1.3), X = mix(1380 + 46 * Math.sin(t * 1.6), 1330, k), Y = mix(500 + 26 * Math.cos(t * 2.1), 545, k), rr = mix(104, 92, k);
  return <AbsoluteFill><Bg a="#2a1830" at="68% 45%" /><Svg><Lamp x={1330} y={120} t={t} s={1.5} cone={820} on={0.8} /><rect y={860} width={1920} height={220} fill="#090812" /><Person t={t} who="w" x={1330} y={410} s={1.05} look={-0.5} />
      {[230, 430, 630].map((x, i) => <Person key={x} t={t} who="m" x={x + 40 * io(t, b, c) - 40 * on(t, c)} y={420 - i * 4} s={0.96} col={GRAY} ph={i * 1.3} arm={0.8 * io(t, b - 0.4, c + 0.2)} lean={-8 * on(t, c)} o={on(t, b - 0.7 + i * 0.12)} />)}
      <Heart t={t} x={1330} y={545} s={0.9} o={0.15 + 0.85 * k} beat={k * 1.3} warm={k} /><g transform={`rotate(${t * 26},${X},${Y})`}><circle cx={X} cy={Y} r={rr} fill="none" stroke={k > 0.6 ? C.cyan : '#8fb4ff'} strokeWidth={8} strokeDasharray="44 22" /></g><path d={`M${X - rr - 34} ${Y}h40M${X + rr - 6} ${Y}h40M${X} ${Y - rr - 34}v40M${X} ${Y + rr - 6}v40`} stroke={k > 0.6 ? C.cyan : '#8fb4ff'} strokeWidth={8} strokeLinecap="round" /><Gap a={800} b={1190} y={600} o={on(t, c)} /></Svg>
    <Label t={t} at={a} until={nx} x={140} w={900} y={300} size={118} serif color={C.white}>触る場所</Label><Label t={t} at={a + 0.6} until={nx} x={140} w={900} y={480} size={60} color={C.cyan}>体ではなく、心</Label><Foot from={890} /></AbsoluteFill>;
};

// 45 帰り道。背を向けて歩く男を、女が追いかける
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05005', '追いかけ') - 0.8, b = K('05005', 'たった1つ'), nx = L('05006'), k = on(t, a + 0.2, 2.6);
  return <AbsoluteFill><Street t={t} sx={(t - o) * 150} ground={840}><Person t={t} who="m" x={1240} y={840 - 450 * 0.95} s={0.95} walk={1} col={GOLDMAN} /><Person t={t * 1.5} who="w" x={mix(140, 900, k)} y={840 - 450 * 0.95} s={0.95} walk={1} lean={12} arm={0.9} blush={0.9} /><Heart t={t} x={mix(140, 900, k)} y={540} s={0.6} beat={1.6} o={on(t, a)} />{[0, 1, 2].map((i) => <path key={i} d={`M${mix(140, 900, k) - 130 - i * 26} ${520 + i * 70}h-90`} stroke={C.white} strokeWidth={6} strokeLinecap="round" opacity={0.5 * on(t, a)} />)}</Street>
    <Dim33 t={t} at={b} until={nx} k={0.35} /><Telop33 t={t} at={b - 0.1} until={nx + 0.1} fx="turn" rows={[[['たった1つの', false], ['方程式', true]]]} y={130} size={120} /><Foot from={890} /></AbsoluteFill>;
};

// 46-47 方程式：触れない ＋ 仮面を剥がして心の奥へ ＋ あっさり帰る
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('05007'), m = K('05007', '仮面'), h = K('05007', '一番'), g = K('05007', '何もせず'), nx = L('05008'), ks = [o + 0.1, b, g - 0.2], X = [340, 960, 1580], off = lin(t, m + 0.2, m + 1.5), wk = lin(t, g + 0.3, nx + 0.3);
  return <AbsoluteFill><Bg a="#241d38" /><Svg>{X.map((x) => <rect key={x} x={x - 270} y={140} width={540} height={560} rx={24} fill="rgba(255,255,255,0.03)" stroke={C.gold} strokeWidth={4} strokeDasharray="14 14" opacity={0.3} />)}{X.map((x, i) => { const q = on(t, ks[i]); return <g key={i} opacity={q} transform={`translate(${x},${470 + (1 - q) * 70})`}><clipPath id={`s4${i}`}><rect x={-270} y={-330} width={540} height={560} rx={24} /></clipPath><rect x={-270} y={-330} width={540} height={560} rx={24} fill={['#16233f', '#5a1c2c', '#1b2036'][i]} /><g clipPath={`url(#s4${i})`}><rect x={-270} y={170} width={540} height={70} fill="rgba(0,0,0,0.4)" />
        {i === 0 ? <><Person t={t} who="m" x={-150} y={-116} s={0.64} col={GOLDMAN} /><Person t={t} who="w" x={150} y={-116} s={0.64} look={-0.5} /><Gap a={-70} b={70} y={-20} /></> : i === 1 ? <><Glow x={70} y={0} r={330} o={0.55} color="#ff8a7a" /><Person t={t} who="w" x={70} y={-90} s={1.05} look={-0.5} blush={on(t, h)} /><Heart t={t} x={70} y={50} s={0.3 + 0.7 * on(t, h)} o={on(t, h - 0.3)} /><path d={`M-270 40C-160 40 -130 ${40 + 20 * Math.sin(t * 3)} ${-270 + 270 * on(t, h, 1.2)} 50`} stroke={C.cyan} strokeWidth={12} fill="none" strokeLinecap="round" opacity={on(t, h)} /><Mask t={t} x={56} y={-160} s={1.08} off={off} /></> : <><City t={t} x={-270} y={-260} w={540} h={440} /><Person t={t} who="w" x={-170} y={-116} s={0.64} arm={0.6 * wk} blush={0.8} /><Person t={t} who="m" x={mix(-20, 330, wk)} y={-116} s={0.64} walk={1} col={GOLDMAN} /></>}</g><rect x={-270} y={-330} width={540} height={560} rx={24} fill="none" stroke={C.gold} strokeWidth={6} /></g>; })}
      {[650, 1270].map((x, i) => <g key={x} opacity={on(t, ks[i + 1] - 0.1)} stroke={C.key} strokeWidth={16} strokeLinecap="round"><path d={`M${x - 26} 420h52M${x} 394v52`} /></g>)}</Svg>
    {[['体には', '指一本触れない'], ['仮面を剥がし', '心の奥まで触る'], ['何もせず', 'あっさり帰る']].map((r, i) => <Label key={i} t={t} at={ks[i] + 0.2 + (i === 1 ? 0.3 : 0)} x={X[i] - 300} w={600} y={724} size={52} serif color={i === 1 ? C.cyan : C.white}>{r[0]}<br />{r[1]}</Label>)}<Foot from={890} /></AbsoluteFill>;
};

// 53 映画館。きれいに終わった夜は「完」と出て、客は席を立ち、画面は真っ暗
const G1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05008', '完結'), b = K('05008', '3分'), nx = L('05009'), f = on(t, a, 0.5), dk = on(t, b, 1.2);
  return <AbsoluteFill><AbsoluteFill style={{background: '#0b0710'}} /><Svg><path d="M420 120H1500L1780 1080H140z" fill="#cfd8ff" opacity={0.07 * (1 - dk)} /><rect x={420} y={110} width={1080} height={520} fill={dk > 0.5 ? '#0a0c16' : '#5a3a3c'} stroke="#2b2033" strokeWidth={14} />
      <g opacity={1 - Math.max(f, dk)}><Lamp x={960} y={180} t={t} s={0.8} cone={420} /><Person t={t} who="m" x={740} y={350} s={0.52} nod={5 * Math.sin(t * 3)} /><Person t={t} who="w" x={1180} y={350} s={0.52} look={-0.5} /><rect x={427} y={490} width={1066} height={133} fill="#e9ddc9" /></g><g opacity={f * (1 - dk)}><rect x={427} y={117} width={1066} height={506} fill="#141019" /><Tx x={960} y={440} s={190} serif o={Math.max(0, 1 - dk * 2)}>完</Tx></g><Tx x={960} y={400} s={76} serif c="#8d97b5" o={Math.max(0, dk * 2 - 1)}>3分で、忘れる</Tx>
      <path d={`M0 0H${mix(150, 470, dk)}Q${mix(190, 520, dk)} 400 ${mix(150, 480, dk)} 700H0zM1920 0H${1920 - mix(150, 470, dk)}Q${1920 - mix(190, 520, dk)} 400 ${1920 - mix(150, 480, dk)} 700H1920z`} fill="#6b1a2c" />
      <Person t={t} who="w" x={mix(960, 1900, lin(t, b, nx + 0.6))} y={mix(730, 560, on(t, b - 0.2, 0.5))} s={0.86} walk={t > b ? 1 : 0} dim={0.35} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 290 - 60} 1080V850Q${i * 290 + 70} 800 ${i * 290 + 200} 850V1080z`} fill="#3d1220" stroke="#5a1c2e" strokeWidth={6} />)}</Svg><Foot from={860} /></AbsoluteFill>;
};

// 54 上段：心はぴったり近づく／下段：体の間は空いたまま男が帰る → 画面がずれて乱れる
const G2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05009', '体には'), b = K('05009', 'そのまま'), c = K('05009', '激しい') - 1.2, nx = L('05010'), k = on(t, o + 0.4, 2.6), wk = lin(t, b, b + 2.4), gl = io(t, c, nx + 0.3, 0.3);
  const body = <Svg><rect width={1920} height={450} fill="#4a1a2c" /><rect y={450} width={1920} height={630} fill="#131c33" /><rect y={446} width={1920} height={8} fill={C.gold} /><Glow x={960} y={280} r={420} o={0.6 * k} color="#ff7a7a" /><Heart t={t} x={mix(420, 890, k)} y={290} s={1.25} beat={1.2} /><Heart t={t} x={mix(1500, 1030, k)} y={290} s={1.25} beat={1.2} /><g opacity={1 - on(t, c, 0.5)}><Tx x={1690} y={170} s={64} serif c={C.cyan}>心の距離</Tx><Tx x={1690} y={560} s={64} serif c="#c3d6ff">体の距離</Tx></g><rect y={876} width={1920} height={204} fill="#0a1020" />
    <Person t={t} who="m" x={mix(680, -160, wk)} y={876 - 450 * 0.72} s={0.72} col={GOLDMAN} look={wk > 0 ? -0.5 : 0.5} walk={wk > 0 && wk < 1 ? 1 : 0} /><Person t={t} who="w" x={1240} y={876 - 450 * 0.72} s={0.72} look={-0.5} arm={0.6 * on(t, b + 0.8)} blush={1} surprise={gl * Math.abs(Math.sin(t * 9))} /><g opacity={on(t, a) * (1 - on(t, b + 0.1))}><Gap a={780} b={1130} y={650} /><Tx x={955} y={620} s={44} c={C.cyan}>指一本 触れず</Tx></g></Svg>;
  return <AbsoluteFill>{body}{gl > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const y0 = 100 + i * 135, h = 46 + (i * 29) % 50, dx = 70 * Math.sin(t * 2.3 + i * 2.1) * gl; return <AbsoluteFill key={i} style={{clipPath: `inset(${y0}px 0 ${1080 - y0 - h}px 0)`, transform: `translateX(${dx}px)`, filter: `hue-rotate(${i % 2 ? 60 : -50}deg)`}}>{body}</AbsoluteFill>; })}
    <Dim33 t={t} at={c + 1} until={nx + 0.1} k={0.76} /><Telop33 t={t} at={c + 1} until={nx + 0.1} fx="rise" rows={[[['女性の脳に、', false], ['激しいバグ', true]]]} y={400} size={116} /><Foot from={890} /></AbsoluteFill>;
};

// 55-56 帰りの電車。胸の渦が止まらない
const G3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05010', '胸の'), b = K('05010', '「あんなに私'), c = K('05010', 'なんで'), e = K('05010', '「あんなに心'), nx = L('05011'), q = on(t, a - 0.2, 1);
  return <AbsoluteFill><Cam t={t} a={o} b={nx} from={[1.04, 16, 0]} to={[1, 0, 0]}><Train t={t}><Person t={t} who="w" x={430} y={450} s={1.02} arm={0.35 + 0.25 * q} blush={0.8} surprise={0.3 * q * Math.abs(Math.sin(t * 4))} /><g transform="translate(430,590)" opacity={q}><Glow x={0} y={0} r={240} o={0.6} color="#ff6a7a" />{[0, 1, 2, 3].map((i) => { const R = 34 + i * 26; return <path key={i} d={'M' + Array.from({length: 73}, (_, n) => { const g = n * Math.PI / 36, rr = R + (5 + i * 2) * Math.sin(g * (6 + i) + t * (i % 2 ? 7 : -6)); return `${(rr * Math.cos(g)).toFixed(1)} ${(rr * Math.sin(g)).toFixed(1)}`; }).join('L') + 'z'} fill="none" stroke={i % 2 ? C.cyan : C.rose} strokeWidth={8} strokeLinejoin="round" opacity={1 - i * 0.18} />; })}<Heart t={t} x={0} y={0} s={0.4} beat={2} /></g><g opacity={0.55 * on(t, b)}><Person t={t} who="m" x={1650 + 70 * lin(t, b, nx)} y={258} s={0.48} col={GOLDMAN} walk={0.8} /></g></Train></Cam>
    <Bubble t={t} at={b} until={e} x={640} y={96} rows={['あんなに私の一番', '見られたくない部分まで', '見抜かれたのに、']} think side="l" size={48} /><Bubble t={t} at={e} until={K('05010', '胸の')} x={680} y={120} rows={['あんなに心が裸になった', '相手、他にいない……', 'またすぐ会いたい']} think side="l" size={54} tone="rose" /><Bubble t={t} at={c} until={e} x={1000} y={440} rows={['なんであの人は', '何もしてこなかったんだろう？']} think side="l" size={52} tone="rose" /><Foot from={890} /></AbsoluteFill>;
};

// 61-62 胸に貼りついていた恐怖の札が読まれるたびに並び、2つの鍵でいっせいに砕ける
const H1: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05012'), w: [string, string, string][] = [['空気が凍った', 'あとの後始末', '「空気'], ['0か100かの', '二択', '「0か']], ks = w.map((x) => K('05012', x[2])), g = K('05012', '具体的'), g2 = K('05012', '一瞬の'), z = K('05012', '今日で'), nx = L('05013'), br = lin(t, z - 0.1, z + 1.4), e = br * br;
  return <AbsoluteFill><Bg a={t > z ? '#5a3a20' : '#262040'} at="50% 50%" /><Svg><Glow x={960} y={480} r={620} o={0.2 + 0.5 * on(t, z)} /><rect y={870} width={1920} height={210} fill="#090812" /><Person t={t} who="m" x={960} y={420} s={1} droop={0.8 * (1 - on(t, z))} col={t > z ? GOLDMAN : undefined} arm={0.3 * on(t, z)} />
      {w.map((x, i) => { const L0 = i % 2 === 0, X = L0 ? 400 : 1520, Y = 430, q = back(lin(t, ks[i] - 0.1, ks[i] + 0.5)); return t > ks[i] - 0.1 ? <g key={i}><path d={`M960 560L${X + (L0 ? 210 : -210)} ${Y}`} stroke="#8d97b5" strokeWidth={11} strokeDasharray="22 9" opacity={lin(q, 0, 0.6) * (1 - lin(br, 0, 0.2))} />{[0, 1, 2].map((p) => <g key={p} transform={`translate(${X + (p - 1) * 60 * e * 3},${Y + e * (420 + p * 120)}) rotate(${(p - 1) * 60 * e})`} opacity={1 - lin(br, 0.6, 1)}><clipPath id={`h1${i}${p}`}><path d={['M-230 -110H-60L-100 110H-230z', 'M-60 -110H90L50 110H-100z', 'M90 -110H230V110H50z'][p]} /></clipPath><g clipPath={`url(#h1${i}${p})`} transform={`scale(${q})`}><rect x={-220} y={-100} width={440} height={200} rx={16} fill="#3b2f55" stroke="#a89cc8" strokeWidth={6} /><Tx x={0} y={-10} s={52} serif>{x[0]}</Tx><Tx x={0} y={62} s={52} serif>{x[1]}</Tx></g></g>)}</g> : null; })}
      {[[g, '型', 820], [g2, '言葉', 1100]].map(([k, s, X]) => <g key={s as string} opacity={io(t, k as number, nx + 1)} transform={`translate(${X},${190 + 6 * Math.sin(t * 2 + (X as number))}) rotate(${Math.sin(t) * 4})`}><circle r={62} fill={C.gold} /><circle r={48} fill="#3a2a14" /><rect x={-10} y={58} width={20} height={120} fill={C.gold} /><path d="M10 130h30v18H10zM10 160h22v18H10z" fill={C.gold} /><Tx x={0} y={14} s={s === '型' ? 52 : 38} c={C.cyan}>{s as string}</Tx></g>)}</Svg>
    <Label t={t} at={o} until={a} y={150} size={96} serif color={C.cyan}>安心してください</Label><Foot from={890} /></AbsoluteFill>;
};

// 13 0と100の間に階段が現れる。1段ごとに4つの領域の名前が灯る
const H2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05013', '「4つ'), z = K('05013', '完全実演'), nx = L('05014'), nm = ['自分の本音', '幼少期と学生時代', '家族', '過去の恋愛'], ks = nm.map((_, i) => mix(a, z + 0.9, i / 3)), p = ks.reduce((s, k) => s + out3(lin(t, k - 0.2, k + 0.6)), 0), fx = 240 + p * 250, st = Math.min(4, Math.floor((fx - 240 + 125) / 250)), Y = (i: number) => 420 + i * 95;
  return <AbsoluteFill><Bg a="#3a1c34" at="30% 70%" /><Cam t={t} a={o} b={nx} from={[1.05, 20, 10]} to={[1, 0, 0]}><Svg>{[0, 1, 2, 3, 4].map((i) => { const q = i ? on(t, ks[i - 1] - 0.3) : 1; return <g key={i} opacity={q}><rect x={115 + i * 250} y={Y(i) + (1 - q) * 90} width={252} height={1080 - Y(i)} fill={`rgb(${60 + i * 34},${64 - i * 7},${104 - i * 11})`} /><rect x={115 + i * 250} y={Y(i) + (1 - q) * 90} width={252} height={9} fill={C.gold} />{i > 0 && <><circle cx={241 + i * 250} cy={Y(i) + 80} r={36} fill={C.gold} /><Tx x={241 + i * 250} y={Y(i) + 96} s={44} c={INK}>{i}</Tx></>}</g>; })}<Tx x={240} y={530} s={78} serif>0</Tx><rect x={1365} y={Y(4) + 60} width={560} height={400} fill="#8a1c32" /><Tx x={1640} y={Y(4) + 170} s={78} serif>100</Tx>
      <Person t={t} who="m" x={fx} y={Y(st) - 450 * 0.5} s={0.5} col={GOLDMAN} walk={ks.some((k) => t > k - 0.2 && t < k + 0.5) ? 1 : 0} /></Svg></Cam>
    {nm.map((r, i) => { const q = on(t, ks[i]); return <div key={i} style={{position: 'absolute', left: 860 + i * 90 + (1 - q) * 120, top: 84 + i * 118, opacity: q, padding: '10px 36px', borderRadius: 18, background: PAPER, borderLeft: `14px solid ${C.rose}`, fontFamily: F.serif, fontWeight: 900, fontSize: 56, color: INK, whiteSpace: 'nowrap', boxShadow: '0 20px 40px rgba(0,0,0,.4)'}}>{`${i + 1}　${r}`}</div>; })}<Foot from={920} /></AbsoluteFill>;
};

// 14 実演の扉が開き、金の光が男に当たる
const H3: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05014') + 0.3, b = K('05014', '聞き逃'), k = on(t, o + 0.2, 2.2);
  return <AbsoluteFill><Bg a="#1c1626" b="#05050a" /><Svg><Glow x={960} y={470} r={mix(200, 900, k)} o={0.75 * k} /><rect x={700} y={140} width={520} height={720} fill="#ffe2a6" />{[0, 1].map((s) => <g key={s} transform={`translate(${s ? 1220 : 700},0) scale(${(s ? -1 : 1) * (1 - 0.8 * k)},1)`}><rect y={140} width={260} height={720} fill="#5d2434" /><rect x={24} y={172} width={212} height={656} fill="none" stroke={C.gold} strokeWidth={6} /><circle cx={232} cy={520} r={15} fill={C.gold} /></g>)}<path d={`M700 860H1220L${mix(1220, 1560, k)} 1080H${mix(700, 360, k)}z`} fill="#ffd98a" opacity={0.35 * k} /><Person t={t} who="m" x={960} y={470} s={0.9} col="#3a2a34" walk={t < b ? 0.5 : 0} /></Svg>
    <Dim33 t={t} at={a} until={TL_END} k={0.68} /><Telop33 t={t} at={a - 0.1} until={TL_END} fx="dial" rows={[[['一言一句', true]], [['聞き逃さないで', false]]]} y={300} size={136} /><Foot from={890} /></AbsoluteFill>;
};
const TL_END = L('tail') + 3;
export const SCENES: Scene[] = [{from: '05001', comp: R1}, {from: '05002', comp: R2}, {from: '05003', comp: R3}, {from: '05004', comp: S1}, {from: '05005', comp: S3}, {from: '05006', comp: S4, in: 'up'}, {from: '05008', comp: G1}, {from: '05009', comp: G2, in: 'wipe'}, {from: '05010', comp: G3}, {from: '05011', comp: H1}, {from: '05013', comp: H2, in: 'up'}, {from: '05014', comp: H3}];
