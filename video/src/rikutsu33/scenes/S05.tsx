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

// 1 女の心の扉の前。伸ばした手を引いて頭を下げる男。「踏み込めない」の札が裏返ると「誠実さ」
const A: React.FC<P> = ({o}) => {
  const t = useT(o), s = K('05001', 'それだけ'), u = K('05001', '裏返し'), re = io(t, o + 0.3, s + 0.2, 0.9), f = out3(lin(t, u - 0.5, u + 0.5)), sx = Math.cos(f * Math.PI);
  return <AbsoluteFill><Bg a="#2c1c34" at="75% 45%" /><Cam t={t} a={o} b={L('05002')} from={[1.08, -40, 0]} to={[1, 0, 0]}><Svg><rect y={850} width={1920} height={230} fill="#0b0a14" /><rect y={846} width={1920} height={6} fill="#6a4454" />
    <Glow x={1400} y={520} r={560} o={0.5} color="#ff8a7a" /><rect x={1190} y={190} width={420} height={660} rx={210} fill="#ffb9a0" /><Heart t={t} x={1500} y={540} s={0.8} beat={0.8} /><path d={`M1190 850V400A210 210 0 0 1 1400 190L${1520} 250V850z`} fill="#5d2434" stroke={C.gold} strokeWidth={7} /><circle cx={1470} cy={560} r={17} fill={C.gold} />
    <Person t={t} who="m" x={870} y={400} s={1} arm={0.95 * re} lean={7 * re + 12 * io(t, s + 0.3, u + 1, 0.8)} nod={34 * io(t, s + 0.3, u + 1, 0.8)} />
    <g transform={`translate(430,420) scale(${sx},1)`}><rect x={-230} y={-150} width={460} height={300} rx={18} fill={sx > 0 ? '#3b4260' : PAPER} stroke={C.gold} strokeWidth={8} /><g transform={sx > 0 ? undefined : 'scale(-1,1)'}>{sx > 0 ? <Tx x={0} y={24} s={64} serif>踏み込めない</Tx> : <><Tx x={0} y={4} s={92} serif c="#a8182f">誠実さ</Tx><Tx x={0} y={78} s={36} c={INK}>相手を傷つけない</Tx></>}</g></g></Svg></Cam><Foot from={880} /></AbsoluteFill>;
};

// 2-3 残酷な現実 → 無菌室のガラスの中の2人、足もとに5つのブレーキ → 女の胸へ寄り、心が冷えていく4つの駅
const B: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05003'), br = K('05003', '5つの'), mu = K('05003', '無菌室'), me = K('05003', '目の前'), tl = K('05003', '次の'), z = on(t, me - 0.1, 1.2), cold = lin(t, me + 0.6, E('05003'));
  return <AbsoluteFill><Bg a="#1b2a3c" />
    <AbsoluteFill style={{opacity: 1 - z, transform: `scale(${1 + 1.1 * z})`, transformOrigin: '66% 50%'}}><Svg><Lamp x={960} y={150} t={t} s={1.2} cone={640} color="#d8ecff" /><rect y={820} width={1920} height={260} fill="#0a101b" />
      <Person t={t} who="m" x={660} y={420} s={0.92} nod={6 * Math.max(0, Math.sin(t * 2))} /><Person t={t} who="w" x={1260} y={420} s={0.92} look={-0.5} nod={7 * Math.max(0, Math.sin(t * 2 + 1))} /><path d="M560 640H1360V668H560zM940 668h40V820h-40z" fill="#dfe8f2" /><Wine x={830} y={644} t={t} s={0.8} /><Wine x={1090} y={644} t={t} s={0.8} />
      <g opacity={on(t, mu - 0.2)}><path d="M430 820V420Q430 130 960 130T1490 420V820z" fill="rgba(190,225,255,0.10)" stroke="#cfe6ff" strokeWidth={8} /><path d="M500 640V430Q510 280 660 220" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.5} /></g>
      {[0, 1, 2, 3, 4].map((i) => { const p = back(lin(t, br + i * 0.22, br + 0.4 + i * 0.22)); return <g key={i} transform={`translate(${520 + i * 220},${790 + 34 * p})`} opacity={on(t, br - 0.3)}><rect x={-60} y={0} width={120} height={64} rx={12} fill="#8d2236" stroke="#ffb0b0" strokeWidth={5} /><path d="M-34 20H34M-34 40H34" stroke="#ffb0b0" strokeWidth={6} strokeLinecap="round" /></g>; })}</Svg></AbsoluteFill>
    <AbsoluteFill style={{opacity: z}}><Bg a={cold < 0.5 ? '#4a1a2c' : '#1c2740'} /><Svg><Person t={t} who="w" x={420} y={350} s={1.25} droop={0.8 * cold} dim={0.4 * cold} /><Heart t={t} x={420} y={500} s={0.95} beat={1 - cold} warm={1 - cold} />
      <path d="M760 520H1760" stroke="#3a4668" strokeWidth={14} strokeLinecap="round" /><path d={`M760 520H${760 + 1000 * lin(t, tl - 0.4, E('05003') + 0.2)}`} stroke={C.rose} strokeWidth={14} strokeLinecap="round" />{['15分', '45分', '90分', '解散'].map((s, i) => { const k = back(lin(t, tl - 0.3 + i * 0.55, tl + 0.2 + i * 0.55)); return <g key={s} transform={`translate(${800 + i * 310},520) scale(${k})`}><circle r={40} fill="#0c1020" stroke={C.cyan} strokeWidth={8} /><circle r={16} fill={[C.rose, '#c4566c', '#7d6b88', '#5a6484'][i]} /><Tx x={0} y={-70} s={58} serif>{s}</Tx></g>; })}</Svg></AbsoluteFill>
    <Dim33 t={t} at={o + 0.2} until={a + 0.1} k={0.78} /><Telop33 t={t} at={o + 0.25} until={a + 0.1} fx="peel" rows={[[['残酷な', false], ['現実', true]]]} y={380} size={140} /><Foot from={870} /></AbsoluteFill>;
};

// 4-7 開始15分：料理の湯気、長いろうそく。小さく波打つ心電図。最後に接客の仮面をそっと着ける
const T15: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('05006'), c = L('05007'), mk = on(t, K('05007', '丁寧') - 0.3, 0.8), px = lin(t, o, L('05008')) * 1.2 - 0.6;
  return <AbsoluteFill><Restaurant t={t} px={px} top={780} near={false} front={<><Dish x={780} y={842} /><Steam x={780} y={800} t={t} /><Dish x={1140} y={842} /><Steam x={1140} y={800} t={t} /><Wine x={620} y={852} t={t} fill={0.85} /><Wine x={1310} y={852} t={t} fill={0.85} /><Wax x={960} y={818} t={t} h={120} /></>}>
      <Clk x={1750} y={230} m={15 * on(t, o + 0.1, 1.4)} label="開始15分" /><Person t={t} who="m" x={620} y={545} s={1} nod={5 * Math.max(0, Math.sin(t * 2))} arm={0.25 + 0.15 * Math.sin(t)} /><Person t={t} who="w" x={1310} y={545} s={1} look={-0.5} lean={5 * io(t, b, c)} nod={6 * io(t, b, c) * Math.sin(t * 3)} />
      {mk > 0 && <Mask t={t} x={1296} y={mix(650, 478, mk)} s={mix(0.5, 1, mk)} o={lin(mk, 0, 0.2)} />}</Restaurant>
    <Svg><Monitor t={t} x={60} y={110} w={520} h={230} level={(q) => (q < c ? 0.55 : 0.4)} note="動いている" label="心の動き" /></Svg>
    <Bubble t={t} at={L('05005')} until={b} x={870} y={170} rows={['落ち着いた感じの', 'いい人だな']} think side="r" size={46} /><Bubble t={t} at={b} until={c} x={890} y={100} rows={['年上の大人の男性だし、', '同世代の男とは違う', '深い話ができるのかな']} think side="r" size={42} /><Bubble t={t} at={c} until={L('05008')} x={890} y={150} rows={['まずは失礼がないように', '丁寧に対応しよう']} think side="r" size={42} /></AbsoluteFill>;
};

// 8-9 開始45分：男の口から出た「仕事」「食べ物」の札だけが、2人の間に積み上がる
const T45: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05009'), nx = L('05010');
  return <AbsoluteFill><Bg a="#3a2430" b="#0d0910" /><Cam t={t} a={o} b={nx} from={[1, 0, 0]} to={[1.05, 0, -14]}><Svg><Lamp x={960} y={90} t={t} s={1.2} cone={760} on={0.75} />
      <Person t={t} who="m" x={330} y={520} s={1.4} talk={0.5 + 0.4 * Math.sin(t * 5)} arm={0.4} /><Person t={t} who="w" x={1570} y={520} s={1.4} look={-0.5} droop={0.35 * on(t, a)} nod={5 * Math.max(0, Math.sin(t * 2))} /><Mask t={t} x={1548} y={424} s={1.42} />
      <rect y={800} width={1920} height={280} fill="#dccdb6" /><rect y={796} width={1920} height={14} fill="#fff8ea" />
      {Array.from({length: 8}, (_, i) => { const s0 = o + 0.5 + i * 0.68, k = lin(t, s0, s0 + 0.75), row = Math.floor(i / 2), X = 850 + (i % 2) * 230 + [6, -14, 10, -4][row], Y = 756 - row * 96; return k > 0 ? <Card key={i} x={mix(470, X, k)} y={mix(430, Y, k) - 10 * Math.sin(Math.PI * k)} r={mix(-24, [3, -4, -2, 5, 4, -3, -4, 3][i], k)} w={222} bg={i % 2 ? '#f3dcc0' : '#dbe5f4'} s={44}>{i % 2 ? '食べ物' : '仕事'}</Card> : null; })}
      <Dish x={1330} y={850} s={1.2} eaten={0.6} /><Dish x={560} y={850} s={1.2} eaten={0.5} /></Svg></Cam>
    <Svg><Clk x={650} y={200} m={mix(15, 45, on(t, o, 1.6))} label="開始45分" /></Svg>
    <Bubble t={t} at={a} until={nx} x={880} y={96} rows={['あれ……', 'ずっと仕事の話と食べ物の話', 'しかしてこないな']} think side="r" size={42} /><Foot from={890} /></AbsoluteFill>;
};

// 10 男の質問が、プロフィール欄の項目へ1つずつ重なる。もう載っていることばかり
const Pf: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('05010', 'どれも'), nx = L('05011'), it = ['仕事', '休日の場所', '好きな食べ物', '観た映画'];
  return <AbsoluteFill><Bg a="#232f4d" at="30% 45%" /><Svg><Glow x={400} y={480} r={620} o={0.3} color="#8fb4ff" />
      <Person t={t} who="m" x={1640} y={540} s={1.05} look={-0.5} talk={0.5} arm={0.5 + 0.3 * Math.sin(t * 2.5)} /><Person t={t} who="w" x={1010} y={540} s={1.05} look={-0.5} droop={0.4 * on(t, q)} /><rect x={760} y={800} width={1160} height={280} fill="#cdbfa9" /><rect x={760} y={796} width={1160} height={12} fill="#fff8ea" />
      <g transform={`rotate(${-2 + Math.sin(t * 0.8)},400,500)`}><rect x={130} y={120} width={560} height={790} rx={54} fill="#0c1020" stroke="#56648c" strokeWidth={10} /><rect x={160} y={156} width={500} height={718} rx={30} fill={PAPER} /><circle cx={256} cy={250} r={62} fill="#f3c9c2" /><Tx x={345} y={266} s={44} a="start" c={INK}>プロフィール</Tx>
        {it.map((s, i) => { const h = on(t, o + 1.7 + i * 1.25, 0.4); return <g key={s} transform={`translate(190,${350 + i * 126})`}><rect width={440} height={102} rx={16} fill={h > 0.5 ? '#ffd98a' : '#e6dfd0'} /><Tx x={26} y={66} s={42} a="start" c={INK}>{s}</Tx><path d="M360 52l20 22 40 -46" fill="none" stroke="#a8182f" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - h} opacity={h > 0 ? 1 : 0} /></g>; })}</g>
      {it.map((s, i) => { const k = lin(t, o + 0.6 + i * 1.25, o + 1.7 + i * 1.25), e = k * k * (3 - 2 * k); return k > 0 && k < 1 ? <Card key={s} x={mix(1480, 406, e)} y={mix(640, 400 + i * 126, e) - 60 * Math.sin(Math.PI * e)} w={440} h={102} s={42} o={lin(k, 0, 0.12)} bg="#dbe5f4">{s}</Card> : null; })}</Svg>
    <Bubble t={t} at={o + 0.1} until={nx} x={800} y={110} rows={['質問してくれるのは優しいけど、', 'どれもプロフィール欄を見れば', '分かる『情報』ばっかり']} think side="l" size={42} /><Foot from={900} /></AbsoluteFill>;
};

// 11-12 綺麗に包まれた箱を渡される。開けると、からっぽ
const Bx: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('05011', '綺麗'), b = L('05012'), nx = L('05013'), mv = on(t, o + 0.3, 1.4), op = on(t, w + 0.5, 0.8), X = mix(720, 1130, mv);
  return <AbsoluteFill><Bg a="#33203c" at="60% 50%" /><Svg><Lamp x={1130} y={140} t={t} s={1.3} cone={700} on={0.9} /><Person t={t} who="m" x={480} y={470} s={1.2} arm={0.8 * io(t, o, w, 0.7)} nod={8 * io(t, o + 0.4, w)} /><Person t={t} who="w" x={1560} y={470} s={1.2} look={-0.5} lean={9 * op} arm={0.7 * io(t, w - 0.2, b + 1)} droop={0.5 * on(t, b)} />
      <rect y={810} width={1920} height={270} fill="#241620" /><rect y={806} width={1920} height={8} fill="#7a5566" />
      <g transform={`translate(${X},806)`}><path d="M-150 0V-210H150V0z" fill="#a8233c" /><path d="M-130 -210L-96 -160H96L130 -210z" fill="#1a0a12" opacity={op} /><rect x={-20} y={-210} width={40} height={210} fill={C.gold} />
        <g transform={`translate(${250 * op},${-210 - 60 * op}) rotate(${42 * op})`}><rect x={-168} y={-46} width={336} height={56} rx={6} fill="#c83350" /><rect x={-20} y={-46} width={40} height={56} fill={C.gold} /><path d="M0 -46C-90 -120 -110 -30 0 -46C90 -120 110 -30 0 -46" fill="none" stroke={C.gold} strokeWidth={16} /></g>
        <g opacity={on(t, w + 1)}>{[0, 1, 2].map((i) => <path key={i} d={`M${-50 + i * 50} ${-220 - ((t * 40 + i * 30) % 90)}q10 -14 0 -28`} stroke="#b9a6c8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />)}</g></g>
      <Tx x={X} y={880} s={50} serif c={COLD} o={on(t, w + 0.9)}>中身は、からっぽ</Tx><Monitor t={t} x={60} y={96} w={480} h={180} level={(q) => 0.4 * (1 - lin(q, o, b + 1)) + 0.12} label="心の動き" note="弱まっていく" color={COLD} /></Svg>
    <Bubble t={t} at={o + 0.1} until={b} x={780} y={96} rows={['しかもこの人、自分の本音は', '一切話さないで', '綺麗にまとめてくるな']} think side="r" size={42} /><Bubble t={t} at={b} until={nx} x={1000} y={150} rows={['私に心を開く気が', 'ないのかな']} think side="r" size={46} tone="rose" /><Foot from={900} /></AbsoluteFill>;
};

// 13-14 開始90分：ろうそくが目の前で燃え尽きていく。その奥で、女の頭が落ちる
const T90: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05014'), nx = L('05015'), k = on(t, o, 2.6);
  return <AbsoluteFill><Bg a="#241a30" b="#06070e" at="72% 40%" /><Svg><g opacity={0.3}><City t={t} x={0} y={160} w={1920} h={660} px={-k} /></g><Person t={t} who="w" x={1360} y={500} s={1.45} look={-0.5} droop={0.95 * on(t, a - 0.2, 1)} dim={0.25} /><Mask t={t} x={1340} y={406 + 6 * on(t, a)} s={1.45} />
      <rect y={820} width={1920} height={260} fill="#1c1420" /><rect y={816} width={1920} height={8} fill="#7a5a4a" /><Dish x={1080} y={870} s={1.5} eaten={1} /><path d="M1010 866L1150 850" stroke="#c9cfdf" strokeWidth={10} strokeLinecap="round" />
      <Wax x={420} y={860} t={t} h={mix(118, 14, k)} s={2.3} fire={mix(1, 0.62, k)} /><path d={`M${420 - 60 - 40 * k} 866q${60 + 40 * k} -30 ${120 + 80 * k} 0z`} fill="#f4e8cf" /><Clk x={800} y={230} m={mix(45, 90, on(t, o, 1.8))} label="開始90分" /></Svg>
    <Bubble t={t} at={a} until={nx} x={1010} y={130} rows={['ああ、分かった']} think side="r" size={56} tone="rose" /><Foot from={900} /></AbsoluteFill>;
};

// 15 女の頭の中：男が見ているのは私ではなく、鏡に映った「いい人」の自分
const Hd: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('05015', 'ただ'), nx = L('05016'), q = on(t, b - 0.1, 0.8);
  return <AbsoluteFill><Bg a="#3a1f33" at="70% 40%" /><Cam t={t} a={o} b={nx} from={[1, 0, 0]} to={[1.05, -30, -6]}><Svg><HeadView x={1370} y={770} s={2.15} who="w" flip><g transform="translate(0,-150)"><clipPath id="hd5"><circle r={156} /></clipPath><g clipPath="url(#hd5)"><rect x={-160} y={-160} width={320} height={320} fill="#1d2338" /><Glow x={-70} y={-20} r={130} o={0.6} /><rect x={-160} y={92} width={320} height={80} fill="#0e1322" />
        <g transform={`translate(${-6 * q},0)`}><rect x={-126} y={-92} width={86} height={184} rx={40} fill="#54739f" stroke={C.gold} strokeWidth={6} /><g opacity={0.9}><Person t={t} who="m" x={-84} y={-10} s={0.22} /></g></g><Person t={t} who="m" x={-4} y={-12} s={0.24} look={-0.5} arm={0.5 + 0.3 * Math.sin(t * 3)} /><Person t={t} who="w" x={92} y={-8} s={0.22} look={-0.5} arm={0.6 + 0.4 * Math.sin(t * 6)} droop={0.7 * q} dim={0.4 * q} />
        <g opacity={q} transform={`translate(-34,-106) scale(${0.7 + 0.3 * q})`}><rect x={-46} y={-20} width={92} height={36} rx={18} fill={C.rose} /><Tx x={0} y={6} s={22}>いい人</Tx></g></g></g></HeadView></Svg></Cam>
    <Bubble t={t} at={o + 0.05} until={nx} x={90} y={140} rows={['この人は私という人間の', '中身に興味があるんじゃなくて、']} think side="r" size={42} /><Bubble t={t} at={b} until={nx} x={90} y={440} rows={['ただ波風立てずに', '『いい人』と思われたい', 'だけなんだな']} think side="r" size={44} tone="rose" /><Foot from={880} /></AbsoluteFill>;
};

// 16 接客の仮面をねじで留める大写し。心電図は真っ平ら
const Mk: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05016', 'あと30分'), g = K('05016', '感じよく'), nx = L('05017'), sc = lin(t, g - 0.6, g + 1.1);
  return <AbsoluteFill><Bg a="#1a2440" at="72% 45%" /><Svg><Glow x={1410} y={440} r={620} o={0.3} color="#8fb4ff" /><Cam0 k={on(t, o, 3)}><Person t={t} who="w" x={1410} y={640} s={2.2} look={-0.5} dim={0.3} nod={14 * Math.max(0, Math.sin((t - g) * 5)) * on(t, g + 0.6)} /><Mask t={t} x={1384 - 8 * Math.sin(sc * 0)} y={492} s={2.3} />{[-1, 1].map((d) => <g key={d} transform={`translate(${1384 + d * 184},492) rotate(${sc * 540 * d})`}><circle r={26} fill="#d9b36a" stroke="#7a5a30" strokeWidth={6} /><path d="M-15 0H15M0 -15V15" stroke="#7a5a30" strokeWidth={7} strokeLinecap="round" /></g>)}</Cam0>
      <Monitor t={t} x={90} y={440} w={800} h={330} level={(q) => 0.3 * (1 - lin(q, o - 3, o + 0.6))} note={t > o + 1 ? '動いていない' : undefined} />
      <g opacity={on(t, a)} transform="translate(980,250)"><path d="M-54 -84H54M-54 84H54" stroke={C.gold} strokeWidth={14} strokeLinecap="round" /><path d="M-42 -78C-42 -20 -6 -14 -6 0C-6 14 -42 20 -42 78H42C42 20 6 14 6 0C6 -14 42 -20 42 -78z" fill="rgba(207,230,255,0.16)" stroke={PAPER} strokeWidth={6} /><path d={`M-34 74Q0 ${40 - 30 * lin(t, a, nx)} 34 74z`} fill={C.gold} /><path d="M0 0V66" stroke={C.gold} strokeWidth={5} /><Tx x={0} y={146} s={44} serif c={C.cyan}>あと30分</Tx></g></Svg>
    <Bubble t={t} at={o + 0.05} until={nx} x={90} y={120} rows={['もう深い話をする気力もないし、', 'あと30分だけ感じよく笑って', '終わらせよう']} think side="r" size={42} /><Foot from={890} /></AbsoluteFill>;
};
const Cam0: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => <g transform={`translate(${1410 * (1 - (0.94 + 0.06 * k))},${500 * (1 - (0.94 + 0.06 * k))}) scale(${0.94 + 0.06 * k})`}>{children}</g>;

// 17-18 解散直後：改札へ消える男。振り返った瞬間に仮面が落ちる
const K1: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05018'), h = K('05018', 'はあ'), nx = L('05019'), off = lin(t, h - 0.5, h + 0.8), w = lin(t, o, h);
  return <AbsoluteFill><Street t={t} station ground={850}><g opacity={1 - lin(w, 0.85, 1)}><Person t={t} who="m" x={mix(1010, 1540, w)} y={850 - 450 * mix(0.8, 0.56, w)} s={mix(0.8, 0.56, w)} walk={1} /></g>
      <Person t={t} who="w" x={560} y={400} s={1} look={t < h - 0.5 ? 0.5 : -0.5} arm={0.9 * io(t, o, h - 0.6)} nod={14 * io(t, a, h - 0.4) * Math.abs(Math.sin(t * 4))} droop={off} lean={9 * off} /><Mask t={t} x={off > 0 ? 548 : 574} y={330} s={1.02} off={off} /></Street>
    <Svg><rect x={90} y={104} width={330} height={96} rx={16} fill={PAPER} /><Tx x={255} y={172} s={58} serif c="#a8182f">解散直後</Tx></Svg>
    <Bubble t={t} at={a} until={h - 0.05} x={680} y={170} rows={['お疲れ様でした……！']} side="l" size={50} /><Bubble t={t} at={h} until={nx} x={640} y={130} rows={['はあ、愛想笑いしすぎて', '顔が痛い']} think side="l" size={52} tone="rose" /><Foot from={890} /></AbsoluteFill>;
};

// 19 電車の中。「会う意味」を物差しで測っても、針は0から動かない
const K2: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('05019', '会う意味'), mm = K('05019', '1ミリも'), nx = L('05020'), q = on(t, m - 0.4), tr = 26 * io(t, m + 0.2, mm + 0.4, 0.5) * Math.abs(Math.sin(t * 9));
  return <AbsoluteFill><Train t={t}><Person t={t} who="w" x={420} y={450} s={1.02} droop={0.6} arm={0.5} />
      <g opacity={q} transform={`translate(0,${(1 - q) * 80})`}><rect x={760} y={600} width={1080} height={210} rx={14} fill="#e9c77f" stroke="#8a6a34" strokeWidth={7} />{Array.from({length: 51}, (_, i) => <rect key={i} x={808 + i * 19.6} y={606} width={i % 10 ? 4 : 7} height={i % 10 ? (i % 5 ? 34 : 52) : 76} fill={INK} />)}{[0, 1, 2, 3, 4, 5].map((i) => <Tx key={i} x={811 + i * 196} y={732} s={40} c={INK}>{i}</Tx>)}<Tx x={1320} y={788} s={44} serif c={INK}>2人で会う意味</Tx><path d={`M${811 + tr} 600l-30 -58h60z`} fill={C.rose} /><path d={`M${811 + tr} 598V690`} stroke={C.rose} strokeWidth={6} /></g></Train>
    <Bubble t={t} at={o + 0.05} until={nx} x={500} y={130} rows={['悪い人じゃないし紳士だったけど、', 'あの人と2人で会う意味が', '1ミリも分からない']} think side="l" size={46} /><Foot from={890} /></AbsoluteFill>;
};

// 20-21 美容室の世間話のほうが、まだ波がある → スマホを伏せて終わり
const K3: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('05021'), nx = L('05022'), q = on(t, b - 0.35, 0.7), fl = on(t, b + 0.7, 0.8);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#2c4a4c,#1b3034 72%,#10191c 73%)'}} /><Svg><rect x={1230} y={120} width={460} height={620} rx={230} fill="#cfeae6" stroke="#f0e2c4" strokeWidth={14} />{Array.from({length: 9}, (_, i) => { const a = Math.PI * (1 + i / 8); return <g key={i}><Glow x={1460 + 268 * Math.cos(a)} y={350 + 268 * Math.sin(a)} r={60} o={0.8} /><circle cx={1460 + 268 * Math.cos(a)} cy={350 + 268 * Math.sin(a)} r={15} fill="#fff6d8" /></g>; })}<g opacity={0.35}><Person t={t} who="w" x={1460} y={450} s={0.8} look={-0.5} /></g>
      <Person t={t} who="m" x={620} y={455} s={0.95} col="#a9c6b8" talk={0.6} arm={0.72 + 0.12 * Math.sin(t * 6)} /><g transform={`translate(792,${546 + 5 * Math.sin(t * 6)}) rotate(-20)`} stroke="#e8ebf3" strokeWidth={9} strokeLinecap="round" fill="none"><path d={`M0 0L64 ${-14 - 12 * Math.abs(Math.sin(t * 7))}M0 0L64 ${14 + 12 * Math.abs(Math.sin(t * 7))}`} /><circle cx={-14} cy={-12} r={13} /><circle cx={-14} cy={14} r={13} /></g>
      <Person t={t} who="w" x={930} y={490} s={0.92} talk={0.4} nod={5 * Math.sin(t * 3)} /><path d="M820 640Q800 780 860 800H1010Q1060 790 1050 700" fill="#5d2434" stroke="#8a3a50" strokeWidth={8} /><rect x={925} y={800} width={24} height={70} fill="#8d97b5" /><ellipse cx={937} cy={874} rx={110} ry={16} fill="#5a6484" />
      <Monitor t={t} x={80} y={600} w={400} h={220} level={() => 0.4} label="美容師さん" note="動く" /></Svg>
    <Bubble t={t} at={o + 0.05} until={b} x={300} y={120} rows={['美容師さんと2時間世間話した方が', 'まだマシだったな']} think side="r" size={46} />
    <AbsoluteFill style={{opacity: q, background: 'rgba(7,8,16,0.9)'}} /><Svg style={{opacity: q}}><g transform={`translate(1240,${540 + (1 - q) * 300}) rotate(${-8 + 8 * fl}) scale(1,${1 - 0.9 * fl})`}><rect x={-190} y={-370} width={380} height={740} rx={50} fill="#2b3147" /><rect x={-168} y={-346} width={336} height={692} rx={34} fill={fl > 0.3 ? '#05060c' : '#1a2340'} /><circle cy={-150} r={74} fill={GRAY} /><Tx x={0} y={10} s={48}>あの人</Tx></g><Person t={t} who="w" x={560} y={470} s={1.15} arm={0.85 * io(t, b, b + 1.6)} droop={0.4} /></Svg>
    <Bubble t={t} at={b} until={nx} x={600} y={150} rows={['もう次はいいや']} think side="l" size={60} tone="rose" /><Foot from={880} /></AbsoluteFill>;
};

// 22 引いていくと、街じゅうの窓で同じ夜が起きている。胃を押さえる男
const K4: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('05022', 'これが'), nx = L('05023'), k = out3(lin(t, b - 0.6, b + 2.2));
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#060a18,#121831)'}} /><AbsoluteFill style={{transform: `scale(${mix(2.3, 1, k)})`, transformOrigin: '71% 36%'}}><Svg><rect x={620} y={70} width={1240} height={860} fill="#1b2440" />{Array.from({length: 9}, (_, i) => { const x = 660 + (i % 3) * 400, y = 105 + Math.floor(i / 3) * 268; return <g key={i} transform={`translate(${x},${y})`}><clipPath id={`k4${i}`}><rect width={360} height={228} /></clipPath><rect width={360} height={228} rx={8} fill="#4a2c30" stroke="#0c1224" strokeWidth={10} /><g clipPath={`url(#k4${i})`}><Glow x={180} y={30} r={150} o={0.7} /><Person t={t} who="m" x={90} y={112} s={0.3} ph={i} nod={4 * Math.sin(t * 2 + i)} /><Person t={t} who="w" x={270} y={112} s={0.3} look={-0.5} ph={i * 1.7} /><rect x={20} y={176} width={320} height={48} fill="#e9ddc9" /><path d={`M32 200H328`} stroke="#5a6484" strokeWidth={7} strokeLinecap="round" /><circle cx={32 + ((t * 120 + i * 40) % 296)} cy={200} r={9} fill="#5a6484" /></g></g>; })}</Svg></AbsoluteFill>
    <Svg><Person t={t} who="m" x={310} y={440} s={1.1} lean={16 + 3 * Math.sin(t * 6) * io(t, o, b)} nod={26} arm={0.42} /><g opacity={io(t, o + 0.3, b + 1)} stroke={C.rose} strokeWidth={9} strokeLinecap="round" fill="none">{[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 34} ${640 + i * 6}q18 -20 0 -40t0 -40`} opacity={0.5 + 0.5 * Math.sin(t * 7 - i)} />)}</g></Svg>
    <Label t={t} at={b + 0.5} until={nx} x={80} w={520} y={150} size={64} serif color={C.key}>毎日、現場で</Label><Foot from={890} /></AbsoluteFill>;
};

// 23-24 左＝札を渡し合う／右＝心を渡し合う。1つの「仕事の話題」が2つに割れる
const D1: React.FC<P> = ({o}) => {
  const t = useT(o), i0 = K('05023', '情報交換'), e0 = K('05023', '感情の'), d = K('05023', '決定的'), b = L('05024'), ss = K('05024', '2つは'), nx = L('05025'), dr = back(lin(t, b, b + 0.7)), sp = on(t, ss - 0.4, 0.9), pg = (t * 0.55) % 1;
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
  const t = useT(o), a = L('05026'), b = L('05027'), nx = L('05028');
  return <AbsoluteFill><Restaurant t={t} warm={0.45} top={780} near={false} px={lin(t, o, nx) - 0.5}><Person t={t} who="m" x={400} y={530} s={1} talk={t < E('05026') ? amp(t) : 0} col={GRAY} /><Person t={t} who="w" x={1520} y={530} s={1} look={-0.5} talk={t > b ? amp(t) : 0} /><Mask t={t} x={1504} y={462} s={1.02} /></Restaurant>
    <Svg><Monitor t={t} x={540} y={560} w={840} h={350} level={() => 0} note="動いていない" /></Svg>
    <Label t={t} at={o} until={a} y={170} size={84} serif color="#c3d6ff">情報交換</Label><Label t={t} at={o + 0.7} until={a} y={300} size={46} color={C.white}>心が1ミリも動かない会話</Label>
    <Bubble t={t} at={a} until={nx} x={330} y={110} rows={['普段どんなお仕事', 'されてるんですか？']} size={52} /><Bubble t={t} at={b} until={nx} x={1060} y={280} rows={['広告の営業です']} side="r" size={52} tone="rose" /></AbsoluteFill>;
};

// 28-29 会話が続いても、画面いっぱいの線は一度も跳ねない
const D3: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('05029'), nx = L('05030');
  return <AbsoluteFill><Bg a="#16233f" /><Svg><Monitor t={t} x={70} y={330} w={1780} h={570} level={() => 0} note="動いていない" sec={7} /><Person t={t} who="m" x={250} y={580} s={0.72} talk={t < E('05028') ? amp(t) : 0} col={GRAY} nod={10 * io(t, o, o + 1.2)} /><Person t={t} who="w" x={1670} y={580} s={0.72} look={-0.5} talk={t > b ? amp(t) : 0} /><Mask t={t} x={1658} y={532} s={0.74} /></Svg>
    <Bubble t={t} at={o} until={nx} x={150} y={100} rows={['へえ、大変そうですね！', '残業多いんですか？']} size={54} /><Bubble t={t} at={b} until={nx} x={1120} y={160} rows={['まあ月末は多いですね']} side="r" size={54} tone="rose" /><Foot from={910} /></AbsoluteFill>;
};

const jump = (a: number, b: number) => (q: number) => lin(q, a, b);
// 30-31 感情の共有：同じ店、同じ仕事の話。灯りがともり、線が跳ねはじめる
const D4: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05031'), h = K('05031', '板挟み'), h2 = K('05031', '飲み込む'), nx = L('05032'), lv = (q: number) => 0.6 * lin(q, h - 0.3, h + 0.5) + 0.52 * lin(q, h2 - 0.2, h2 + 0.6);
  return <AbsoluteFill><Restaurant t={t} warm={mix(0.45, 1.15, on(t, o, 1.6))} top={780} near={false} px={lin(t, o, nx) - 0.5}><Person t={t} who="m" x={400} y={565} s={1} col={GOLDMAN} talk={t > a ? amp(t) : 0} arm={0.4 * on(t, a)} lean={5 * on(t, h)} /><Person t={t} who="w" x={1520} y={530} s={1} look={-0.5} surprise={lv(t) * 0.4 * Math.abs(Math.sin(t * 4))} blush={Math.min(1, lv(t))} lean={4 * lv(t)} /><Mask t={t} x={1504} y={462} s={1.02} crack={lin(t, h, h2 + 0.6)} /></Restaurant>
    <Svg><Monitor t={t} x={540} y={560} w={840} h={350} level={lv} note={lv(t) < 0.12 ? '動いていない' : '大きく振れた'} sec={4} /></Svg>
    <Label t={t} at={o} until={a} y={170} size={84} serif color={C.cyan}>感情の共有</Label><Label t={t} at={o + 0.7} until={a} y={300} size={46}>心電図が大きく振れる会話</Label>
    <Bubble t={t} at={a} until={nx} x={420} y={84} rows={['広告の営業って、クライアントと', '社内の板挟みになって、', '本当は言いたいこと', '飲み込む場面多くない？']} size={46} tone="gold" /></AbsoluteFill>;
};

// 32 画面いっぱいの波。仮面が割れて落ちる
const D5: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05032', '一番'), b = K('05032', '心が'), nx = L('05033'), off = lin(t, b, b + 1.3);
  return <AbsoluteFill><Bg a="#5a1c2c" /><Svg><Monitor t={t} x={70} y={410} w={1780} h={500} level={(q) => 0.75 + 0.42 * lin(q, a, b)} label="" sec={5} /><Tx x={960} y={885} s={34} c={C.rose}>彼女の心が、大きく振れた</Tx><Person t={t} who="m" x={230} y={580} s={0.72} col={GOLDMAN} talk={amp(t)} arm={0.45} /><Glow x={1620} y={520} r={360} o={0.5 * on(t, b)} /><Person t={t} who="w" x={1620} y={480} s={0.95} look={-0.5} surprise={0.8 * Math.abs(Math.sin(t * 5)) * on(t, a)} blush={on(t, b)} arm={0.5 * on(t, b)} /><Mask t={t} x={1606} y={414} s={0.97} crack={on(t, a, 0.4) } off={off} /></Svg>
    <Bubble t={t} at={o} until={nx} x={170} y={84} rows={['俺も昔そうだったから分かるんだけど、', '一番『うわ、もう無理』って', '心が折れそうになる瞬間って', 'どういうとき？']} size={46} tone="gold" /><Foot from={910} /></AbsoluteFill>;
};

// 33-35 4つの話題が札になって、引き出し「情報（データ）」にしまわれていく
const D6: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05034'), w = [['仕事の内容', '仕事'], ['休日の場所', '休日'], ['好きな食べ物', '好きな'], ['観た映画のタイトル', '観た']], ks = w.map((x) => K('05034', x[1])), b = L('05035'), al = K('05035', 'すべて'), nx = L('05036');
  return <AbsoluteFill><Bg a="#22304a" at="50% 60%" /><Cam t={t} a={o} b={nx} from={[1.05, 0, 10]} to={[1, 0, 0]}><Svg><Label0 o={io(t, o, a + 0.1, 0.3)} />
      <rect x={420} y={560} width={1080} height={330} rx={12} fill="#56617e" /><rect x={420} y={560} width={1080} height={26} fill="#8d97b5" /><path d="M470 590H1450L1500 660H420z" fill="#0c1224" />
      {w.map((x, i) => { const k = back(lin(t, ks[i] - 0.15, ks[i] + 0.4)), f = lin(t, b + 0.2 + i * 0.45, b + 0.9 + i * 0.45), e = f * f; return t > ks[i] - 0.15 ? <g key={i} opacity={1 - lin(f, 0.92, 1)}><Card x={mix(300 + i * 440, 690 + i * 180, e)} y={mix(330 + 10 * Math.sin(t * 2 + i), 700, e)} w={420} h={160} s={44} k={k * (1 - 0.42 * e)} r={(i % 2 ? 2 : -2) * (1 - f)} bg="#dbe5f4">{x[0]}</Card></g> : null; })}
      {t > al + 0.2 && Array.from({length: 7}, (_, i) => { const u = ((t - al - 0.2) * 0.9 + i / 7) % 1, st = t - al - 0.2 - (1 - i / 7) / 0.9; return i / 7 > 0.99 || (st < 0 && u > (t - al - 0.2) * 0.9) ? null : <Card key={i} x={600 + ((i * 3) % 7) * 120} y={mix(80, 690, u * u)} w={128} h={70} s={34} r={(i * 7) % 13 - 6} o={io(u, 0, 1, 0.1)} bg="#dbe5f4">情報</Card>; })}
      <rect x={400} y={680} width={1120} height={220} rx={14} fill="#6f7b9c" stroke="#a9b3cf" strokeWidth={6} /><rect x={900} y={846} width={120} height={20} rx={10} fill="#2b3147" /><rect x={620} y={716} width={680} height={104} rx={8} fill={PAPER} opacity={0.3 + 0.7 * on(t, al - 0.3)} /><Tx x={960} y={790} s={62} c={INK} o={on(t, al - 0.2)}>情報（データ）</Tx></Svg></Cam><Foot from={905} /></AbsoluteFill>;
};
const Label0: React.FC<{o: number}> = ({o}) => <text x={960} y={330} textAnchor="middle" fontFamily={F.serif} fontWeight={900} fontSize={110} fill={C.white} opacity={o}>気づきましたか？</text>;

// 36 データが2人の間をぐるぐる回る。真ん中の心は石のまま
const D7: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('05036', '人間の'), nx = L('05037');
  return <AbsoluteFill><Bg a="#1c2438" /><Svg><Person t={t} who="m" x={360} y={430} s={1} col={GRAY} arm={0.6 + 0.2 * Math.sin(t * 4)} /><Person t={t} who="w" x={1560} y={430} s={1} look={-0.5} arm={0.6 - 0.2 * Math.sin(t * 4)} /><ellipse cx={960} cy={560} rx={500} ry={210} fill="none" stroke="#46557e" strokeWidth={8} strokeDasharray="22 18" strokeDashoffset={-t * 120} />
      <g transform={`rotate(${Math.sin(t * 0.8) * 1.2},960,640)`}><Heart t={t} x={960} y={550} s={1.9} beat={0} warm={0} /><path d="M900 500l40 34 -20 40 46 30M1010 520l-20 44 30 26" fill="none" stroke="#3a4560" strokeWidth={8} /></g>
      {Array.from({length: 8}, (_, i) => { const a = t * 1.5 + i * Math.PI / 4; return <Card key={i} x={960 + 500 * Math.cos(a)} y={560 + 210 * Math.sin(a)} w={128} h={70} s={34} bg="#dbe5f4" k={0.85 + 0.2 * Math.sin(a)}>情報</Card>; })}</Svg>
    <Dim33 t={t} at={b} until={nx + 0.1} k={0.35} /><Telop33 t={t} at={b - 0.1} until={nx + 0.1} fx="ripple" rows={[[['心は', false], ['1ミリも', true], ['動かない', false]]]} y={130} size={104} /><Foot from={880} /></AbsoluteFill>;
};

// 37 女が自分の手で仮面を外す。隠していた素顔が、男の前でこぼれる
const D8: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05037', '激しく'), b = K('05037', '普段は'), c = K('05037', '素顔'), d = K('05037', '思わず'), nx = L('05038'), off = lin(t, d - 0.3, d + 1.1), z = on(t, b - 0.2, 1.4), lv = (q: number) => 0.15 + 0.6 * io(q, a, b + 0.4) + 0.97 * lin(q, d - 0.2, d + 0.3);
  return <AbsoluteFill><Bg a={t > d ? '#6b2434' : '#3a1c30'} at="58% 40%" /><AbsoluteFill style={{transform: `translate(${-90 * z}px,${20 * z}px) scale(${1 + 0.16 * z})`, transformOrigin: '55% 40%'}}><Svg><Lamp x={1010} y={90} t={t} s={1.5} cone={860} on={0.8} /><Person t={t} who="m" x={500} y={500} s={1} col={GOLDMAN} nod={6 * Math.max(0, Math.sin(t * 1.6))} /><Glow x={1020} y={420} r={mix(120, 620, on(t, d))} o={0.6 * on(t, d)} color="#ff9a7a" />
      <Person t={t} who="w" x={1020} y={470} s={1.3} look={-0.5} arm={0.9 * io(t, c - 0.3, d + 1)} blush={on(t, d)} surprise={0.6 * io(t, d, d + 2) * Math.abs(Math.sin(t * 6))} /><Heart t={t} x={1020} y={640} s={0.4 + 0.75 * on(t, d)} o={0.3 + 0.7 * on(t, d)} beat={1.3} /><Mask t={t} x={1000} y={384} s={1.33} off={off} />
      <g opacity={io(t, a, b + 0.2)} stroke={C.rose} strokeWidth={9} strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map((i) => { const g = i * Math.PI / 3 + 0.4, r = 230 + 26 * Math.sin(t * 8 + i); return <path key={i} d={`M${1020 + r * Math.cos(g)} ${470 + r * Math.sin(g)}L${1020 + (r + 50) * Math.cos(g)} ${470 + (r + 50) * Math.sin(g)}`} />; })}</g></Svg></AbsoluteFill>
    <Svg><Monitor t={t} x={1290} y={180} w={560} h={300} level={lv} note={t > d ? '大きく振れた' : undefined} label="心の動き" sec={4} /></Svg>
    <Label t={t} at={c - 0.2} until={nx} x={1290} w={560} y={530} size={64} serif color={C.cyan}>誰にも見せない</Label><Label t={t} at={c + 0.2} until={nx} x={1290} w={560} y={620} size={84} serif color={C.white}>素顔</Label><Foot from={870} /></AbsoluteFill>;
};

// 38 鉄の重り「年齢」を引きずる男。その鎖の先に、逆転の鍵
const R1: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('05038', '40代'), c = K('05038', '最大'), nx = L('05039'), x = mix(420, 780, lin(t, o, c));
  return <AbsoluteFill><Bg a="#2a2540" at="50% 60%" /><Svg><City t={t} y={200} h={640} px={-lin(t, o, nx)} /><rect y={838} width={1920} height={242} fill="#0a0c18" /><rect y={834} width={1920} height={5} fill="#5a5070" /><Glow x={x - 230} y={740} r={320} o={0.6 * on(t, c)} />
      <path d={`M${x - 40} 780Q${x - 100} 830 ${x - 150} 780`} stroke="#8d97b5" strokeWidth={12} strokeDasharray="20 9" fill="none" /><g transform={`translate(${x - 240},740) rotate(${x * 0.4})`}><circle r={98} fill={t > c ? '#8a6a34' : '#2f364d'} stroke="#8d97b5" strokeWidth={7} /></g><Tx x={x - 240} y={758} s={54} serif>年齢</Tx><Person t={t} who="m" x={x} y={390} s={1} col={GOLDMAN} walk={t < c ? 0.6 : 0} lean={12 * (1 - on(t, c))} /></Svg>
    <Label t={t} at={b} until={c} x={900} w={960} y={250} size={76} serif color={C.white}>40代以上の男だけが持つ</Label><Telop33 t={t} at={c - 0.1} until={nx + 0.1} fx="join" rows={[[['最大の', false]], [['逆転の秘密', true]]]} x={860} w={1020} y={230} size={128} /><Foot from={890} /></AbsoluteFill>;
};

// 39 若い男に重い箱を渡すと、膝が折れる。女は箱を引っこめる
const R2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05039', '踏み込んでも'), q = K('05039', '「この人'), z = K('05039', '浅い'), nx = L('05040'), g = on(t, o + 0.9, 1.6) * (1 - on(t, z - 0.5, 1.2)), sag = io(t, a - 0.3, z, 0.7), bx = mix(1180, 800, g);
  return <AbsoluteFill><Bg a="#20384a" at="40% 40%" /><Svg><rect y={840} width={1920} height={240} fill="#0b1520" /><rect y={836} width={1920} height={5} fill="#3f6076" /><Glow x={560} y={250} r={480} o={0.3} color="#8fd4ff" /><Person t={t} who="m" x={600} y={400 + 34 * sag} s={0.98} col="#a5d3e8" arm={0.95 * on(t, o + 0.5)} lean={-14 * sag} surprise={0.8 * sag * Math.abs(Math.sin(t * 11))} /><Person t={t} who="w" x={1400} y={432} s={0.91} look={-0.5} arm={0.9 * Math.max(io(t, o + 0.4, o + 2.6), io(t, z - 0.5, nx))} droop={0.6 * on(t, z)} />
      <g transform={`translate(${bx},${mix(560, 600, sag)}) rotate(${(-7 + 3 * Math.sin(t * 12)) * sag})`}><rect x={-120} y={-120} width={240} height={210} rx={12} fill="#6d4a34" stroke="#c99a5a" strokeWidth={7} /><path d="M-120 -40H120" stroke="#c99a5a" strokeWidth={7} /><Tx x={0} y={-62} s={40}>家族の話</Tx><Tx x={0} y={34} s={40}>過去の傷</Tx></g><Tx x={600} y={210} s={56} serif c="#bfe6f7" o={on(t, o + 0.2)}>20代の男</Tx></Svg>
    <Bubble t={t} at={q} until={nx} x={990} y={84} rows={['この人に話しても', '受け止めきれないだろうな']} think side="r" size={44} /><Foot from={890} /></AbsoluteFill>;
};

// 40 バーのような落ち着いた灯り。男が先に鎧を置き、3つの箱を1つずつ受け取って微動だにしない
const R3: React.FC<P> = ({o}) => {
  const t = useT(o), ar = K('05040', '自分の失敗'), ks = [K('05040', '「幼少期'), K('05040', '「家族'), K('05040', '「元カレ')], u = K('05040', '受け止めた'), nx = L('05041'), off = on(t, ar - 0.2, 1.4), nm = ['幼少期の記憶', '家族との葛藤', '元カレの傷'];
  return <AbsoluteFill><Bg a="#4a2c20" b="#0e0a0c" at="45% 40%" /><Cam t={t} a={o} b={nx} from={[1, 0, 0]} to={[1.07, 0, -20]}><Svg>{[250, 420].map((y, r) => <g key={y} opacity={0.5}><rect x={60} y={y} width={1800} height={9} fill="#6b4630" />{Array.from({length: 20}, (_, i) => <rect key={i} x={90 + i * 90} y={y - 60 - ((i * 31 + r * 17) % 40)} width={30} height={60 + ((i * 31 + r * 17) % 40)} rx={5} fill={['#6d2b3a', '#8a6a34', '#2f4a6a', '#3d5a48'][(i * 3 + r) % 4]} />)}</g>)}<Lamp x={620} y={150} t={t} s={1.4} cone={720} /><Lamp x={1420} y={150} t={t} s={1.1} cone={720} on={0.7} />
      <rect y={860} width={1920} height={220} fill="#170d0a" /><Person t={t} who="m" x={560} y={390} s={1.05} col={GOLDMAN} arm={0.75 * on(t, ks[0] - 0.4)} nod={8 * on(t, u) * Math.max(0, Math.sin(t * 2.4))} /><Armor x={560} y={400} s={1} off={off} dir={-1} />
      <Person t={t} who="w" x={1440} y={410} s={1} look={-0.5} arm={0.7 * io(t, ks[0] - 0.4, u)} droop={0.7 * (1 - on(t, u))} blush={on(t, u)} />
      {nm.map((s, i) => { const k = lin(t, ks[i], ks[i] + 1.1), e = k * k * (3 - 2 * k); return <g key={s} transform={`translate(${mix(1300, 890, e)},${mix(560, 790 - i * 132, e) - 50 * Math.sin(Math.PI * e)})`} opacity={on(t, ks[i] - 0.1, 0.3)}><rect x={-165} y={-58} width={330} height={120} rx={12} fill="#6d4a34" stroke={C.gold} strokeWidth={6} /><Tx x={0} y={18} s={46}>{s}</Tx></g>; })}<Glow x={760} y={620} r={520} o={0.45 * on(t, u)} /></Svg></Cam>
    <Label t={t} at={ar + 0.5} until={ks[0]} x={760} w={640} y={210} size={56} serif color={C.cyan}>先に、自分の失敗を</Label><Label t={t} at={u} until={nx} x={630} w={760} y={200} size={72} serif color={C.white}>静かに受け止める</Label><Foot from={890} /></AbsoluteFill>;
};

// 41 重りだった「年齢」が金の台座にふくらみ、男を若い男たちの上へ持ち上げる
const R4: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05041', '一瞬で'), b = K('05041', '圧倒的'), nx = L('05042'), k = out3(lin(t, a - 0.1, a + 1.3)), h = mix(130, 230, k);
  return <AbsoluteFill><Bg a={k > 0.5 ? '#5a3a1c' : '#23263c'} at="50% 60%" /><Svg><Glow x={960} y={560} r={760} o={0.55 * k} /><rect y={850} width={1920} height={230} fill="#0a0a12" /><rect y={846} width={1920} height={5} fill="#6b5a44" />{[250, 480, 1440, 1670].map((x, i) => <Person key={x} t={t} who="m" x={x} y={850 - 450 * 0.72} s={0.72} col="#7fa3b5" look={x < 960 ? 0.5 : -0.5} ph={i} lean={-6 * k} nod={-18 * k} />)}
      <g><path d={`M${960 - mix(100, 210, k)} 848V${848 - h * 0.9}Q960 ${848 - h * 1.1} ${960 + mix(100, 210, k)} ${848 - h * 0.9}V848z`} fill={k > 0.4 ? '#c99a3e' : '#2f364d'} stroke={k > 0.4 ? '#ffe2a0' : '#8d97b5'} strokeWidth={8} /><Tx x={960} y={848 - h * 0.36} s={mix(54, 84, k)} serif c={k > 0.4 ? INK : C.white}>年齢</Tx></g><Person t={t} who="m" x={960} y={848 - h - 450 * 0.64} s={0.64} col={GOLDMAN} arm={0.15} /></Svg>
    <Label t={t} at={o + 0.4} until={a} x={760} w={400} y={240} size={54} color="#c3cbe0">ハンデだった</Label><Dim33 t={t} at={b} until={nx} k={0.3} /><Telop33 t={t} at={b - 0.1} until={nx + 0.1} fx="brush" rows={[[['圧倒的な包容力と色気', true]]]} y={84} size={92} /><Foot from={900} /></AbsoluteFill>;
};

// 42-43 照準が「体」から「心」へ移る。背を向けて手を後ろに引く男たち
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05042', '「触る場所'), b = L('05043'), c = K('05043', '体には'), nx = L('05044'), k = on(t, K('05042', '本当の') - 0.2, 1.3), X = mix(1380 + 46 * Math.sin(t * 1.6), 1330, k), Y = mix(500 + 26 * Math.cos(t * 2.1), 545, k), rr = mix(104, 92, k);
  return <AbsoluteFill><Bg a="#2a1830" at="68% 45%" /><Svg><Lamp x={1330} y={120} t={t} s={1.5} cone={820} on={0.8} /><rect y={860} width={1920} height={220} fill="#090812" /><Person t={t} who="w" x={1330} y={410} s={1.05} look={-0.5} />
      {[230, 430, 630].map((x, i) => <Person key={x} t={t} who="m" x={x + 40 * io(t, b, c) - 40 * on(t, c)} y={420 - i * 4} s={0.96} col={GRAY} ph={i * 1.3} arm={0.8 * io(t, b - 0.4, c + 0.2)} lean={-8 * on(t, c)} o={on(t, b - 0.7 + i * 0.12)} />)}
      <Heart t={t} x={1330} y={545} s={0.9} o={0.15 + 0.85 * k} beat={k * 1.3} warm={k} /><g transform={`rotate(${t * 26},${X},${Y})`}><circle cx={X} cy={Y} r={rr} fill="none" stroke={k > 0.6 ? C.cyan : '#8fb4ff'} strokeWidth={8} strokeDasharray="44 22" /></g><path d={`M${X - rr - 34} ${Y}h40M${X + rr - 6} ${Y}h40M${X} ${Y - rr - 34}v40M${X} ${Y + rr - 6}v40`} stroke={k > 0.6 ? C.cyan : '#8fb4ff'} strokeWidth={8} strokeLinecap="round" /><Gap a={800} b={1190} y={600} o={on(t, c)} /></Svg>
    <Label t={t} at={a} until={b - 0.1} x={140} w={900} y={300} size={118} serif color={C.white}>触る場所</Label><Label t={t} at={a + 0.6} until={b - 0.1} x={140} w={900} y={480} size={60} color={C.cyan}>体ではなく、心</Label><Label t={t} at={c} until={nx} x={700} w={560} y={490} size={52} color={C.cyan}>体には触れない</Label><Foot from={890} /></AbsoluteFill>;
};

// 44 2人とも鎧を着たまま、皿だけが空になっていく
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05044', '5つ'), b = K('05044', '心にも'), c = K('05044', 'お互い'), nx = L('05045'), ea = lin(t, c - 0.8, nx - 0.6), ch = Math.abs(Math.sin(t * 3.4));
  return <AbsoluteFill><Restaurant t={t} warm={0.6} top={780} px={0.5 - lin(t, o, nx)} near={false} front={<><Dish x={720} y={846} s={1.2} eaten={ea} /><Dish x={1200} y={846} s={1.2} eaten={ea} /><Wax x={960} y={824} t={t} h={36} /></>}><Person t={t} who="m" x={560} y={510} s={1.1} nod={22 * ch * on(t, c)} arm={0.25 + 0.35 * ch * on(t, c)} /><Armor x={560} y={520} s={1.06} /><Person t={t} who="w" x={1360} y={510} s={1.1} look={-0.5} nod={22 * (1 - ch) * on(t, c)} arm={0.25 + 0.35 * (1 - ch) * on(t, c)} /><Armor x={1360} y={520} s={1.06} />
      <g opacity={on(t, a - 0.3)}>{[0, 1, 2, 3, 4].map((i) => { const k = on(t, a + i * 0.2, 0.5); return <path key={i} d={`M${470} ${545 + i * 44}q90 ${20 * k} ${180 * k} 0`} stroke="#c9cfdf" strokeWidth={13} strokeDasharray="22 8" fill="none" strokeLinecap="round" />; })}</g></Restaurant>
    <Svg><g opacity={on(t, b)}><Heart t={t} x={760} y={230} s={0.8} beat={0} warm={0} /><Heart t={t} x={1160} y={230} s={0.8} beat={0} warm={0} /><Gap a={840} b={1080} y={230} /></g></Svg><Label t={t} at={b} until={nx} y={300} size={50} color="#c3d6ff">心にも、触れない</Label></AbsoluteFill>;
};

// 45 帰り道。背を向けて歩く男を、女が追いかける
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05045', '解散した'), b = K('05045', 'たった1つ'), nx = L('05046'), k = on(t, a + 0.2, 2.6);
  return <AbsoluteFill><Street t={t} sx={(t - o) * 150} ground={840}><Person t={t} who="m" x={1240} y={840 - 450 * 0.95} s={0.95} walk={1} col={GOLDMAN} /><Person t={t * 1.5} who="w" x={mix(140, 900, k)} y={840 - 450 * 0.95} s={0.95} walk={1} lean={12} arm={0.9} blush={0.9} /><Heart t={t} x={mix(140, 900, k)} y={540} s={0.6} beat={1.6} o={on(t, a)} />{[0, 1, 2].map((i) => <path key={i} d={`M${mix(140, 900, k) - 130 - i * 26} ${520 + i * 70}h-90`} stroke={C.white} strokeWidth={6} strokeLinecap="round" opacity={0.5 * on(t, a)} />)}</Street>
    <Dim33 t={t} at={b} until={nx} k={0.35} /><Telop33 t={t} at={b - 0.1} until={nx + 0.1} fx="turn" rows={[[['たった1つの', false], ['方程式', true]]]} y={130} size={120} /><Foot from={890} /></AbsoluteFill>;
};

// 46-47 方程式：触れない ＋ 仮面を剥がして心の奥へ ＋ あっさり帰る
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('05047'), m = K('05047', '仮面'), h = K('05047', '一番'), g = K('05047', '何もせず'), nx = L('05048'), ks = [o + 0.1, b, g - 0.2], X = [340, 960, 1580], off = lin(t, m + 0.2, m + 1.5), wk = lin(t, g + 0.3, nx + 0.3);
  return <AbsoluteFill><Bg a="#241d38" /><Svg>{X.map((x) => <rect key={x} x={x - 270} y={140} width={540} height={560} rx={24} fill="rgba(255,255,255,0.03)" stroke={C.gold} strokeWidth={4} strokeDasharray="14 14" opacity={0.3} />)}{X.map((x, i) => { const q = on(t, ks[i]); return <g key={i} opacity={q} transform={`translate(${x},${470 + (1 - q) * 70})`}><clipPath id={`s4${i}`}><rect x={-270} y={-330} width={540} height={560} rx={24} /></clipPath><rect x={-270} y={-330} width={540} height={560} rx={24} fill={['#16233f', '#5a1c2c', '#1b2036'][i]} /><g clipPath={`url(#s4${i})`}><rect x={-270} y={170} width={540} height={70} fill="rgba(0,0,0,0.4)" />
        {i === 0 ? <><Person t={t} who="m" x={-150} y={-116} s={0.64} col={GOLDMAN} /><Person t={t} who="w" x={150} y={-116} s={0.64} look={-0.5} /><Gap a={-70} b={70} y={-20} /></> : i === 1 ? <><Glow x={70} y={0} r={330} o={0.55} color="#ff8a7a" /><Person t={t} who="w" x={70} y={-90} s={1.05} look={-0.5} blush={on(t, h)} /><Heart t={t} x={70} y={50} s={0.3 + 0.7 * on(t, h)} o={on(t, h - 0.3)} /><path d={`M-270 40C-160 40 -130 ${40 + 20 * Math.sin(t * 3)} ${-270 + 270 * on(t, h, 1.2)} 50`} stroke={C.cyan} strokeWidth={12} fill="none" strokeLinecap="round" opacity={on(t, h)} /><Mask t={t} x={56} y={-160} s={1.08} off={off} /></> : <><City t={t} x={-270} y={-260} w={540} h={440} /><Person t={t} who="w" x={-170} y={-116} s={0.64} arm={0.6 * wk} blush={0.8} /><Person t={t} who="m" x={mix(-20, 330, wk)} y={-116} s={0.64} walk={1} col={GOLDMAN} /></>}</g><rect x={-270} y={-330} width={540} height={560} rx={24} fill="none" stroke={C.gold} strokeWidth={6} /></g>; })}
      {[650, 1270].map((x, i) => <g key={x} opacity={on(t, ks[i + 1] - 0.1)} stroke={C.key} strokeWidth={16} strokeLinecap="round"><path d={`M${x - 26} 420h52M${x} 394v52`} /></g>)}</Svg>
    {[['体には', '指一本触れない'], ['仮面を剥がし', '心の奥まで触る'], ['何もせず', 'あっさり帰る']].map((r, i) => <Label key={i} t={t} at={ks[i] + 0.2 + (i === 1 ? 0.3 : 0)} x={X[i] - 300} w={600} y={724} size={52} serif color={i === 1 ? C.cyan : C.white}>{r[0]}<br />{r[1]}</Label>)}<Foot from={890} /></AbsoluteFill>;
};

// 48-50 見ている男の頭の中に、その夜の2人が浮かぶ
const S5: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05049'), b = L('05050'), nx = L('05051'), z = on(t, a - 0.6, 1.6);
  return <AbsoluteFill><Bg a="#232c4c" /><AbsoluteFill style={{transform: `scale(${1 + 0.09 * z}) translate(0,${10 * z}px)`, transformOrigin: '50% 42%'}}><Svg><HeadView x={960} y={800} s={2.25} who="m"><g transform="translate(0,-150)"><clipPath id="s5h"><circle r={156} /></clipPath><g clipPath="url(#s5h)"><rect x={-160} y={-160} width={320} height={320} fill="#3a2030" /><Lamp x={0} y={-104} t={t} s={0.5} cone={230} /><Person t={t} who="m" x={-76} y={-12} s={0.31} col={GOLDMAN} talk={0.4 * Math.abs(Math.sin(t * 3))} /><Person t={t} who="w" x={76} y={-12} s={0.31} look={-0.5} nod={5 * Math.sin(t * 2)} blush={0.8 * on(t, b)} lean={6 * on(t, b)} /><rect x={-160} y={72} width={320} height={100} fill="#e9ddc9" /><g opacity={on(t, a)}><path d="M-40 26H40" stroke={C.cyan} strokeWidth={5} strokeDasharray="2 9" strokeLinecap="round" /><path d="M-40 14v24M40 14v24" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" /></g></g></g></HeadView></Svg></AbsoluteFill>
    <Label t={t} at={a} until={nx} x={60} w={460} y={300} size={58} serif color={C.cyan}>体には<br />触れてこない</Label><Label t={t} at={b} until={nx} x={1400} w={460} y={300} size={58} serif color={C.cyan}>下心で<br />迫ってこない</Label><Foot from={870} /></AbsoluteFill>;
};

// 51 3つの扉。ほかの男は扉の前で固まり、金の男だけが順に通り抜ける
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), oth = K('05051', '他のどの'), ks = [K('05051', '「幼少期'), K('05051', '「家族'), K('05051', '「過去')], g = K('05051', '驚くほど'), nx = L('05052'), nm = [['幼少期', 'の記憶'], ['家族へ', 'の本音'], ['過去の', '恋愛の傷']], w = lin(t, ks[0] - 0.6, nx - 0.6), x = mix(520, 1790, w);
  return <AbsoluteFill><Bg a="#33202c" at="65% 40%" /><Svg><rect y={860} width={1920} height={220} fill="#0a0810" /><rect y={856} width={1920} height={5} fill="#6a4454" />
      {nm.map((s, i) => { const X = 700 + i * 400, op = on(t, ks[i] + 0.2, 0.8); return <g key={i}><rect x={X} y={300} width={290} height={558} rx={12} fill="#2b1620" stroke={C.gold} strokeWidth={6} /><rect x={X + 14} y={314} width={262} height={544} fill="#ffb98a" opacity={0.15 + 0.75 * op} /></g>; })}
      <Person t={t} who="m" x={x} y={860 - 450 * 0.82} s={0.82} col={GOLDMAN} walk={w > 0 && w < 1 ? 1 : 0} o={on(t, ks[0] - 1)} />
      {nm.map((s, i) => { const X = 700 + i * 400, op = on(t, ks[i] + 0.2, 0.8); return <g key={i} transform={`translate(${X + 14},0) scale(${1 - 0.84 * op},1)`}><rect y={314} width={262} height={544} fill="#6b2a3c" /><rect x={22} y={340} width={218} height={490} fill="none" stroke="#a4566a" strokeWidth={5} /><circle cx={232} cy={600} r={13} fill={C.gold} /><g opacity={1 - op}><Tx x={131} y={450} s={52} serif>{s[0]}</Tx><Tx x={131} y={520} s={52} serif>{s[1]}</Tx></g></g>; })}
      {nm.map((s, i) => <Tx key={i} x={845 + i * 400} y={268} s={42} c={C.cyan} o={on(t, ks[i] + 0.6)}>{s.join('')}</Tx>)}
      {[110, 260, 410].map((X, i) => <Person key={X} t={t} who="m" x={X} y={860 - 450 * 0.78} s={0.78} col={GRAY} ph={i} droop={0.6 * on(t, oth + 0.5)} lean={-6 * on(t, oth)} />)}</Svg>
    <Telop33 t={t} at={g - 0.1} until={nx + 0.1} fx="beam" rows={[[['スッと', true], ['入ってくる', false]]]} y={86} size={100} /><Foot from={895} /></AbsoluteFill>;
};

// 52 男が鎧を置いたあと、女の心を巻いていた帯が1本ずつほどける
const S7: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05052', 'かっこつけずに'), q = K('05052', '「えっ'), z = K('05052', '心だけが'), nx = L('05053'), off = on(t, a, 1.4);
  return <AbsoluteFill><Bg a={t > z ? '#7a2438' : '#42203a'} at="62% 50%" /><Svg><Person t={t} who="m" x={330} y={400} s={1.05} col={GOLDMAN} nod={7 * on(t, q) * Math.max(0, Math.sin(t * 2.2))} /><Armor x={330} y={410} s={1} off={off} dir={-1} /><rect y={870} width={1920} height={210} fill="#0c0710" /><Person t={t} who="w" x={1580} y={496} s={0.86} look={-0.5} talk={t > q && t < z ? amp(t) : 0} arm={0.4 * io(t, q, z)} blush={on(t, q)} surprise={0.5 * io(t, q, q + 1.5) * Math.abs(Math.sin(t * 7))} />
      <Heart t={t} x={1000} y={620} s={2 + 0.35 * on(t, z)} beat={0.5 + on(t, z)} />{[0, 1, 2, 3, 4].map((i) => { const s0 = mix(a + 0.8, z - 0.3, i / 4), k = lin(t, s0, s0 + 1.2), e = k * k; return <g key={i} transform={`translate(${(i % 2 ? 1 : -1) * 160 * e},${330 * e}) rotate(${(i % 2 ? 24 : -24) * e},1000,620)`} opacity={1 - lin(k, 0.6, 1)}><path d={`M${850} ${520 + i * 46}Q1000 ${560 + i * 46} ${1150} ${512 + i * 46}l4 38Q1000 ${600 + i * 46} 846 ${558 + i * 46}z`} fill="#e9ddc9" stroke="#a89880" strokeWidth={4} /></g>; })}</Svg>
    <Bubble t={t} at={q} until={z + 0.2} x={830} y={90} rows={['えっ、なんで私、親にも親友にも', '話したことないことまで、この人に', '喋っちゃってるんだろう……']} side="r" size={47} tone="rose" /><Label t={t} at={z + 0.3} until={nx} x={600} w={800} y={210} size={84} serif color={C.cyan}>心だけが、丸裸</Label><Foot from={890} /></AbsoluteFill>;
};

// 53 映画館。きれいに終わった夜は「完」と出て、客は席を立ち、画面は真っ暗
const G1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05053', '完結'), b = K('05053', '3分'), nx = L('05054'), f = on(t, a, 0.5), dk = on(t, b, 1.2);
  return <AbsoluteFill><AbsoluteFill style={{background: '#0b0710'}} /><Svg><path d="M420 120H1500L1780 1080H140z" fill="#cfd8ff" opacity={0.07 * (1 - dk)} /><rect x={420} y={110} width={1080} height={520} fill={dk > 0.5 ? '#0a0c16' : '#5a3a3c'} stroke="#2b2033" strokeWidth={14} />
      <g opacity={1 - Math.max(f, dk)}><Lamp x={960} y={180} t={t} s={0.8} cone={420} /><Person t={t} who="m" x={740} y={350} s={0.52} nod={5 * Math.sin(t * 3)} /><Person t={t} who="w" x={1180} y={350} s={0.52} look={-0.5} /><rect x={427} y={490} width={1066} height={133} fill="#e9ddc9" /></g><g opacity={f * (1 - dk)}><rect x={427} y={117} width={1066} height={506} fill="#141019" /><Tx x={960} y={440} s={190} serif o={Math.max(0, 1 - dk * 2)}>完</Tx></g><Tx x={960} y={400} s={76} serif c="#8d97b5" o={Math.max(0, dk * 2 - 1)}>3分で、忘れる</Tx>
      <path d={`M0 0H${mix(150, 470, dk)}Q${mix(190, 520, dk)} 400 ${mix(150, 480, dk)} 700H0zM1920 0H${1920 - mix(150, 470, dk)}Q${1920 - mix(190, 520, dk)} 400 ${1920 - mix(150, 480, dk)} 700H1920z`} fill="#6b1a2c" />
      <Person t={t} who="w" x={mix(960, 1900, lin(t, b, nx + 0.6))} y={mix(730, 560, on(t, b - 0.2, 0.5))} s={0.86} walk={t > b ? 1 : 0} dim={0.35} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 290 - 60} 1080V850Q${i * 290 + 70} 800 ${i * 290 + 200} 850V1080z`} fill="#3d1220" stroke="#5a1c2e" strokeWidth={6} />)}</Svg><Foot from={860} /></AbsoluteFill>;
};

// 54 上段：心はぴったり近づく／下段：体の間は空いたまま男が帰る → 画面がずれて乱れる
const G2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05054', '体には'), b = K('05054', 'そのまま'), c = K('05054', '激しい') - 1.2, nx = L('05055'), k = on(t, o + 0.4, 2.6), wk = lin(t, b, b + 2.4), gl = io(t, c, nx + 0.3, 0.3);
  const body = <Svg><rect width={1920} height={450} fill="#4a1a2c" /><rect y={450} width={1920} height={630} fill="#131c33" /><rect y={446} width={1920} height={8} fill={C.gold} /><Glow x={960} y={280} r={420} o={0.6 * k} color="#ff7a7a" /><Heart t={t} x={mix(420, 890, k)} y={290} s={1.25} beat={1.2} /><Heart t={t} x={mix(1500, 1030, k)} y={290} s={1.25} beat={1.2} /><g opacity={1 - on(t, c, 0.5)}><Tx x={1690} y={170} s={64} serif c={C.cyan}>心の距離</Tx><Tx x={1690} y={560} s={64} serif c="#c3d6ff">体の距離</Tx></g><rect y={876} width={1920} height={204} fill="#0a1020" />
    <Person t={t} who="m" x={mix(680, -160, wk)} y={876 - 450 * 0.72} s={0.72} col={GOLDMAN} look={wk > 0 ? -0.5 : 0.5} walk={wk > 0 && wk < 1 ? 1 : 0} /><Person t={t} who="w" x={1240} y={876 - 450 * 0.72} s={0.72} look={-0.5} arm={0.6 * on(t, b + 0.8)} blush={1} surprise={gl * Math.abs(Math.sin(t * 9))} /><g opacity={on(t, a) * (1 - on(t, b + 0.1))}><Gap a={780} b={1130} y={650} /><Tx x={955} y={620} s={44} c={C.cyan}>指一本 触れず</Tx></g></Svg>;
  return <AbsoluteFill>{body}{gl > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const y0 = 100 + i * 135, h = 46 + (i * 29) % 50, dx = 70 * Math.sin(t * 2.3 + i * 2.1) * gl; return <AbsoluteFill key={i} style={{clipPath: `inset(${y0}px 0 ${1080 - y0 - h}px 0)`, transform: `translateX(${dx}px)`, filter: `hue-rotate(${i % 2 ? 60 : -50}deg)`}}>{body}</AbsoluteFill>; })}
    <Dim33 t={t} at={c + 1} until={nx + 0.1} k={0.76} /><Telop33 t={t} at={c + 1} until={nx + 0.1} fx="rise" rows={[[['女性の脳に、', false], ['激しいバグ', true]]]} y={400} size={116} /><Foot from={890} /></AbsoluteFill>;
};

// 55-56 帰りの電車。胸の渦が止まらない
const G3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05055', '胸の'), b = L('05056'), c = K('05056', 'なんで'), nx = L('05057'), q = on(t, a - 0.2, 1);
  return <AbsoluteFill><Cam t={t} a={o} b={nx} from={[1.04, 16, 0]} to={[1, 0, 0]}><Train t={t}><Person t={t} who="w" x={430} y={450} s={1.02} arm={0.35 + 0.25 * q} blush={0.8} surprise={0.3 * q * Math.abs(Math.sin(t * 4))} /><g transform="translate(430,590)" opacity={q}><Glow x={0} y={0} r={240} o={0.6} color="#ff6a7a" />{[0, 1, 2, 3].map((i) => { const R = 34 + i * 26; return <path key={i} d={'M' + Array.from({length: 73}, (_, n) => { const g = n * Math.PI / 36, rr = R + (5 + i * 2) * Math.sin(g * (6 + i) + t * (i % 2 ? 7 : -6)); return `${(rr * Math.cos(g)).toFixed(1)} ${(rr * Math.sin(g)).toFixed(1)}`; }).join('L') + 'z'} fill="none" stroke={i % 2 ? C.cyan : C.rose} strokeWidth={8} strokeLinejoin="round" opacity={1 - i * 0.18} />; })}<Heart t={t} x={0} y={0} s={0.4} beat={2} /></g><g opacity={0.55 * on(t, b)}><Person t={t} who="m" x={1650 + 70 * lin(t, b, nx)} y={258} s={0.48} col={GOLDMAN} walk={0.8} /></g></Train></Cam>
    <Bubble t={t} at={b} until={nx} x={640} y={96} rows={['あんなに深い話をして、', '私の一番見られたくない部分まで', '見抜かれたのに、']} think side="l" size={48} /><Bubble t={t} at={c} until={nx} x={1000} y={440} rows={['なんであの人は', '何もしてこなかったんだろう？']} think side="l" size={52} tone="rose" /><Foot from={890} /></AbsoluteFill>;
};

// 57-59 夜の部屋。ほかの男の写真は小さく色を失い、1枚だけが大きく灯る
const G4: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('05058'), c = L('05059'), nx = L('05060'), k = on(t, o + 0.4, 1.6), h = on(t, c, 1);
  return <AbsoluteFill><Room t={t} who="w" win={false}><Glow x={1330} y={400} r={620} o={0.5 * k} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${860 + i * 260 + (i === 2 ? 380 : 0) - (i === 1 ? 10 : 0)},${660 + 90 * k}) scale(${1 - 0.42 * k}) rotate(${[-6, 4, 7][i] * k})`} opacity={1 - 0.45 * k}><rect x={-130} y={-190} width={260} height={320} fill="#7b7484" /><rect x={-110} y={-170} width={220} height={230} fill="#3a3a48" /><Person t={t} who="m" x={0} y={-60} s={0.4} col={GRAY} /></g>)}
      <g transform={`translate(1330,${440 - 60 * k}) scale(${0.6 + 0.6 * k}) rotate(${Math.sin(t) * 1.2})`}><rect x={-190} y={-220} width={380} height={440} fill={PAPER} stroke={C.gold} strokeWidth={8} /><rect x={-164} y={-194} width={328} height={330} fill="#4a2030" /><Glow x={0} y={-60} r={220} o={0.6} /><Person t={t} who="m" x={0} y={-86} s={0.46} col={GOLDMAN} /></g>
      <Person t={t} who="w" x={480} y={470} s={0.8} arm={0.5 + 0.4 * h} blush={1} lean={6 * h} /><Heart t={t} x={480} y={580} s={0.45 + 0.35 * h} beat={1.5} /></Room>
    <Bubble t={t} at={o + 0.05} until={b} x={420} y={130} rows={['他の男とは次元が違う']} think side="l" size={48} /><Bubble t={t} at={b} until={c} x={370} y={120} rows={['あんなに心が裸になった相手、', '他にいない']} think side="l" size={46} /><Bubble t={t} at={c} until={nx} x={420} y={110} rows={['……またすぐ、', 'あの人に会いたい']} think side="l" size={54} tone="rose" /><Foot from={890} /></AbsoluteFill>;
};

// 60 夜の沼。体は桟橋の上で離れたまま、心だけが深く沈んでいく
const G5: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05060', '「体に'), b = K('05060', '沼'), nx = L('05061'), d = on(t, b - 1.4, 2.4), Y = mix(500, 800, d), W = 575;
  return <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(#0a1228 0%,#232a4a ${W / 10.8}%,#4a1630 ${W / 10.8}%,#12040c 100%)`}} /><Svg><circle cx={1640} cy={170} r={56} fill="#f6e6bd" /><Glow x={1640} y={170} r={240} o={0.4} /><rect x={330} y={540} width={1260} height={30} fill="#6b4a34" />{[420, 960, 1500].map((x) => <rect key={x} x={x} y={568} width={26} height={250} fill="#4a3024" />)}
      <Person t={t} who="m" x={620} y={540 - 450 * 0.56} s={0.56} col={GOLDMAN} arm={0.5} /><Person t={t} who="w" x={1290} y={540 - 450 * 0.56} s={0.56} look={-0.5} blush={0.9} /><Gap a={710} b={1200} y={410} o={on(t, a)} />
      <path d={`M1290 370Q1240 ${(370 + Y) / 2} 1200 ${Y - 50}`} stroke={C.rose} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" fill="none" /><Glow x={1200} y={Y} r={330} o={0.5 * d} color="#ff5a6a" /><Heart t={t} x={1200} y={Y} s={1} beat={1.3} />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={1200} cy={W + 24} rx={60 + ((t * 70 + i * 60) % 240)} ry={8 + ((t * 70 + i * 60) % 240) * 0.08} fill="none" stroke="#e8a0b0" strokeWidth={4} opacity={d * 0.6 * (1 - ((t * 70 + i * 60) % 240) / 240)} />)}</Svg>
    <Telop33 t={t} at={a - 0.05} until={a + 3.2} fx="cut" rows={[[['体には触れず、', false], ['心だけ', true]]]} x={60} w={1500} y={78} size={88} /><Label t={t} at={b} until={nx} x={300} w={760} y={680} size={76} serif color={C.white}>心から、沼へ</Label><Foot from={890} /></AbsoluteFill>;
};

// 61-62 胸に貼りついていた恐怖の札が読まれるたびに並び、2つの鍵でいっせいに砕ける
const H1: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('05062'), w: [string, string, string][] = [['減点回避で', '動けない', '「減点'], ['後始末が', '怖い', '「空気'], ['鎧の脱ぎ方が', '分からない', '「自分の'], ['0か100かの', '二択', '「0か']], ks = w.map((x) => K('05062', x[2])), g = K('05062', '具体的'), g2 = K('05062', '「一瞬'), z = K('05062', '今日で'), nx = L('05063'), br = lin(t, z - 0.1, z + 1.4), e = br * br;
  return <AbsoluteFill><Bg a={t > z ? '#5a3a20' : '#262040'} at="50% 50%" /><Svg><Glow x={960} y={480} r={620} o={0.2 + 0.5 * on(t, z)} /><rect y={870} width={1920} height={210} fill="#090812" /><Person t={t} who="m" x={960} y={420} s={1} droop={0.8 * (1 - on(t, z))} col={t > z ? GOLDMAN : undefined} arm={0.3 * on(t, z)} />
      {w.map((x, i) => { const L0 = i % 2 === 0, X = L0 ? 400 : 1520, Y = i < 2 ? 290 : 600, q = back(lin(t, ks[i] - 0.1, ks[i] + 0.5)); return t > ks[i] - 0.1 ? <g key={i}><path d={`M960 560L${X + (L0 ? 210 : -210)} ${Y}`} stroke="#8d97b5" strokeWidth={11} strokeDasharray="22 9" opacity={lin(q, 0, 0.6) * (1 - lin(br, 0, 0.2))} />{[0, 1, 2].map((p) => <g key={p} transform={`translate(${X + (p - 1) * 60 * e * 3},${Y + e * (420 + p * 120)}) rotate(${(p - 1) * 60 * e})`} opacity={1 - lin(br, 0.6, 1)}><clipPath id={`h1${i}${p}`}><path d={['M-230 -110H-60L-100 110H-230z', 'M-60 -110H90L50 110H-100z', 'M90 -110H230V110H50z'][p]} /></clipPath><g clipPath={`url(#h1${i}${p})`} transform={`scale(${q})`}><rect x={-220} y={-100} width={440} height={200} rx={16} fill="#3b2f55" stroke="#a89cc8" strokeWidth={6} /><Tx x={0} y={-10} s={52} serif>{x[0]}</Tx><Tx x={0} y={62} s={52} serif>{x[1]}</Tx></g></g>)}</g> : null; })}
      {[[g, '型', 820], [g2, '言葉', 1100]].map(([k, s, X]) => <g key={s as string} opacity={io(t, k as number, nx + 1)} transform={`translate(${X},${190 + 6 * Math.sin(t * 2 + (X as number))}) rotate(${Math.sin(t) * 4})`}><circle r={62} fill={C.gold} /><circle r={48} fill="#3a2a14" /><rect x={-10} y={58} width={20} height={120} fill={C.gold} /><path d="M10 130h30v18H10zM10 160h22v18H10z" fill={C.gold} /><Tx x={0} y={14} s={s === '型' ? 52 : 38} c={C.cyan}>{s as string}</Tx></g>)}</Svg>
    <Label t={t} at={o} until={a} y={150} size={96} serif color={C.cyan}>安心してください</Label><Foot from={890} /></AbsoluteFill>;
};

// 63 0と100の間に階段が現れる。降りるたびに第4章の道具が手に入る
const H2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05063', '「自然な'), it = [['切り替えスイッチ', '雑談から'], ['4つの領域の会話実演', '4つの'], ['一瞬のリカバリー術', '空気が']], ks = it.map((x) => K('05063', x[1])), nx = L('05064'), p = ks.reduce((s, k) => s + out3(lin(t, k - 0.2, k + 1)), 0), st = (i: number) => [240 + i * 170, 380 + i * 80], fx = st(p * 1.65)[0], ix = Math.min(6, Math.floor((fx - 240 + 85) / 170)), y = 380 + ix * 80;
  return <AbsoluteFill><Bg a="#3a1c34" at="30% 70%" /><Svg>{Array.from({length: 7}, (_, i) => { const q = on(t, a - 0.2 + i * 0.1), [X, Y] = st(i); return <g key={i} opacity={i === 0 || i === 6 ? 1 : q}><rect x={X - 85} y={Y + (1 - (i === 0 || i === 6 ? 1 : q)) * 90} width={172} height={1080 - Y} fill={`rgb(${60 + i * 24},${64 - i * 5},${104 - i * 8})`} /><rect x={X - 85} y={Y + (1 - (i === 0 || i === 6 ? 1 : q)) * 90} width={172} height={9} fill={C.gold} /></g>; })}<Tx x={240} y={474} s={78} serif>0</Tx><Tx x={1260} y={922} s={54} serif>100</Tx>
      <Person t={t} who="m" x={fx} y={y - 450 * 0.46} s={0.46} col={GOLDMAN} walk={ks.some((k) => t > k - 0.2 && t < k + 0.8) ? 1 : 0} /></Svg>
    <Label t={t} at={a} until={ks[0]} x={640} w={1200} y={190} size={88} serif color={C.cyan}>自然なグラデーション</Label>
    {it.map((r, i) => { const q = on(t, ks[i]); return <div key={i} style={{position: 'absolute', left: 860 + i * 100 + (1 - q) * 120, top: 104 + i * 132, opacity: q, padding: '14px 40px', borderRadius: 18, background: PAPER, borderLeft: `14px solid ${C.rose}`, fontFamily: F.serif, fontWeight: 900, fontSize: 62, color: INK, whiteSpace: 'nowrap', boxShadow: '0 20px 40px rgba(0,0,0,.4)'}}>{r[0]}</div>; })}<Foot from={920} /></AbsoluteFill>;
};

// 64 第4章の扉が開き、金の光が男に当たる
const H3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('05064', '最大の'), b = K('05064', '一言一句'), k = on(t, o + 0.2, 2.2);
  return <AbsoluteFill><Bg a="#1c1626" b="#05050a" /><Svg><Glow x={960} y={470} r={mix(200, 900, k)} o={0.75 * k} /><rect x={700} y={140} width={520} height={720} fill="#ffe2a6" />{[0, 1].map((s) => <g key={s} transform={`translate(${s ? 1220 : 700},0) scale(${(s ? -1 : 1) * (1 - 0.8 * k)},1)`}><rect y={140} width={260} height={720} fill="#5d2434" /><rect x={24} y={172} width={212} height={656} fill="none" stroke={C.gold} strokeWidth={6} /><circle cx={232} cy={520} r={15} fill={C.gold} /></g>)}<path d={`M700 860H1220L${mix(1220, 1560, k)} 1080H${mix(700, 360, k)}z`} fill="#ffd98a" opacity={0.35 * k} /><Person t={t} who="m" x={960} y={470} s={0.9} col="#3a2a34" walk={t < b ? 0.5 : 0} /></Svg>
    <Dim33 t={t} at={a} until={TL_END} k={0.68} /><Telop33 t={t} at={a - 0.1} until={TL_END} fx="dial" rows={[[['この動画、', false]], [['最大の武器', true]]]} y={300} size={136} /><Foot from={890} /></AbsoluteFill>;
};
const TL_END = L('tail') + 3;

export const SCENES: Scene[] = [{from: '05001', comp: A}, {from: '05002', comp: B}, {from: '05004', comp: T15}, {from: '05008', comp: T45, in: 'slide'}, {from: '05010', comp: Pf}, {from: '05011', comp: Bx}, {from: '05013', comp: T90, in: 'slide'}, {from: '05015', comp: Hd}, {from: '05016', comp: Mk}, {from: '05017', comp: K1, in: 'slide'}, {from: '05019', comp: K2}, {from: '05020', comp: K3}, {from: '05022', comp: K4}, {from: '05023', comp: D1, in: 'wipe'}, {from: '05025', comp: D2}, {from: '05028', comp: D3}, {from: '05030', comp: D4, in: 'wipe'}, {from: '05032', comp: D5}, {from: '05033', comp: D6, in: 'up'}, {from: '05036', comp: D7}, {from: '05037', comp: D8}, {from: '05038', comp: R1}, {from: '05039', comp: R2}, {from: '05040', comp: R3}, {from: '05041', comp: R4}, {from: '05042', comp: S1}, {from: '05044', comp: S2}, {from: '05045', comp: S3}, {from: '05046', comp: S4, in: 'up'}, {from: '05048', comp: S5}, {from: '05051', comp: S6}, {from: '05052', comp: S7}, {from: '05053', comp: G1}, {from: '05054', comp: G2, in: 'wipe'}, {from: '05055', comp: G3}, {from: '05057', comp: G4}, {from: '05060', comp: G5}, {from: '05061', comp: H1}, {from: '05063', comp: H2, in: 'up'}, {from: '05064', comp: H3}];
