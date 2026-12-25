// 第3章の後半（05001〜05064）：女性の頭の中の時間経過（15分→45分→90分→解散直後）→ 情報交換と感情の共有の違い → 40代の逆転 → 心だけに触れる方程式 → 第4章へ
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter33';
import {C, F, Cam, Dim33, Label, P, Telop33, back, clock, io, lin, mix, out3, useT} from '../core';
import {Armor, Bubble, City, Foot, Glow, GOLDMAN, GRAY, HeadView, Heart, Lamp, Mask, Monitor, Near, Person, Restaurant, Room, Street, Svg, Train, Wine, Dish} from '../kit';

const {L, E, K, amp} = clock(2);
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

// 4-7 開始15分：料理の湯気、長いろうそく。小さく波打つ心電図。最後に接客の仮面をそっと着ける
const T15: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('02040'), c = L('02041'), mk = on(t, K('02041', '丁寧') - 0.3, 0.8), px = lin(t, o, L('02042')) * 1.2 - 0.6;
  return <AbsoluteFill><Restaurant t={t} px={px} top={780} near={false} front={<><Dish x={780} y={842} /><Steam x={780} y={800} t={t} /><Dish x={1140} y={842} /><Steam x={1140} y={800} t={t} /><Wine x={620} y={852} t={t} fill={0.85} /><Wine x={1310} y={852} t={t} fill={0.85} /><Wax x={960} y={818} t={t} h={120} /></>}>
      <Clk x={1750} y={230} m={15 * on(t, o + 0.1, 1.4)} label="開始15分" /><Person t={t} who="m" x={620} y={545} s={1} nod={5 * Math.max(0, Math.sin(t * 2))} arm={0.25 + 0.15 * Math.sin(t)} /><Person t={t} who="w" x={1310} y={545} s={1} look={-0.5} lean={5 * io(t, b, c)} nod={6 * io(t, b, c) * Math.sin(t * 3)} />
      {mk > 0 && <Mask t={t} x={1296} y={mix(650, 478, mk)} s={mix(0.5, 1, mk)} o={lin(mk, 0, 0.2)} />}</Restaurant>
    <Svg><Monitor t={t} x={60} y={110} w={520} h={230} level={(q) => (q < c ? 0.55 : 0.4)} note="動いている" label="心の動き" /></Svg>
    <Label t={t} at={K('02038', '（') - 0.25} until={L('02039') + 0.15} serif y={150} size={92} color={C.gold}>期待と観察</Label><Bubble t={t} at={L('02039')} until={b} x={870} y={170} rows={['落ち着いた感じの', 'いい人だな']} think side="r" size={46} /><Bubble t={t} at={b} until={c} x={890} y={100} rows={['年上の大人の男性だし、', '同世代の男とは違う', '深い話ができるのかな']} think side="r" size={42} /><Bubble t={t} at={c} until={L('02042')} x={890} y={150} rows={['まずは失礼がないように', '丁寧に対応しよう']} think side="r" size={42} /></AbsoluteFill>;
};

// 8-9 開始45分：男の口から出た「仕事」「食べ物」の札だけが、2人の間に積み上がる
const T45: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('02043'), nx = L('02044');
  return <AbsoluteFill><Bg a="#3a2430" b="#0d0910" /><Cam t={t} a={o} b={nx} from={[1, 0, 0]} to={[1.05, 0, -14]}><Svg><Lamp x={960} y={90} t={t} s={1.2} cone={760} on={0.75} />
      <Person t={t} who="m" x={330} y={520} s={1.4} talk={0.5 + 0.4 * Math.sin(t * 5)} arm={0.4} /><Person t={t} who="w" x={1570} y={520} s={1.4} look={-0.5} droop={0.35 * on(t, a)} nod={5 * Math.max(0, Math.sin(t * 2))} /><Mask t={t} x={1548} y={424} s={1.42} />
      <rect y={800} width={1920} height={280} fill="#dccdb6" /><rect y={796} width={1920} height={14} fill="#fff8ea" />
      {Array.from({length: 8}, (_, i) => { const s0 = o + 0.5 + i * 0.68, k = lin(t, s0, s0 + 0.75), row = Math.floor(i / 2), X = 850 + (i % 2) * 230 + [6, -14, 10, -4][row], Y = 756 - row * 96; return k > 0 ? <Card key={i} x={mix(470, X, k)} y={mix(430, Y, k) - 10 * Math.sin(Math.PI * k)} r={mix(-24, [3, -4, -2, 5, 4, -3, -4, 3][i], k)} w={222} bg={i % 2 ? '#f3dcc0' : '#dbe5f4'} s={44}>{i % 2 ? '食べ物' : '仕事'}</Card> : null; })}
      <Dish x={1330} y={850} s={1.2} eaten={0.6} /><Dish x={560} y={850} s={1.2} eaten={0.5} /></Svg></Cam>
    <Svg><Clk x={650} y={200} m={mix(15, 45, on(t, o, 1.6))} label="開始45分" /></Svg>
    <Label t={t} at={K('02042', '（') - 0.25} until={L('02043') + 0.15} serif x={860} w={960} y={130} size={92}>違和感と退屈</Label><Bubble t={t} at={a} until={nx} x={880} y={96} rows={['あれ……', 'ずっと仕事の話と食べ物の話', 'しかしてこないな']} think side="r" size={42} /><Foot from={890} /></AbsoluteFill>;
};

// 10 男の質問が、プロフィール欄の項目へ1つずつ重なる。もう載っていることばかり
const Pf: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('02044', 'どれも'), nx = L('02045'), it = ['仕事', '休日の場所', '好きな食べ物', '観た映画'];
  return <AbsoluteFill><Bg a="#232f4d" at="30% 45%" /><Svg><Glow x={400} y={480} r={620} o={0.3} color="#8fb4ff" />
      <Person t={t} who="m" x={1640} y={540} s={1.05} look={-0.5} talk={0.5} arm={0.5 + 0.3 * Math.sin(t * 2.5)} /><Person t={t} who="w" x={1010} y={540} s={1.05} look={-0.5} droop={0.4 * on(t, q)} /><rect x={760} y={800} width={1160} height={280} fill="#cdbfa9" /><rect x={760} y={796} width={1160} height={12} fill="#fff8ea" />
      <g transform={`rotate(${-2 + Math.sin(t * 0.8)},400,500)`}><rect x={130} y={120} width={560} height={790} rx={54} fill="#0c1020" stroke="#56648c" strokeWidth={10} /><rect x={160} y={156} width={500} height={718} rx={30} fill={PAPER} /><circle cx={256} cy={250} r={62} fill="#f3c9c2" /><Tx x={345} y={266} s={44} a="start" c={INK}>プロフィール</Tx>
        {it.map((s, i) => { const h = on(t, o + 1.7 + i * 1.25, 0.4); return <g key={s} transform={`translate(190,${350 + i * 126})`}><rect width={440} height={102} rx={16} fill={h > 0.5 ? '#ffd98a' : '#e6dfd0'} /><Tx x={26} y={66} s={42} a="start" c={INK}>{s}</Tx><path d="M360 52l20 22 40 -46" fill="none" stroke="#a8182f" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - h} opacity={h > 0 ? 1 : 0} /></g>; })}</g>
      {it.map((s, i) => { const k = lin(t, o + 0.6 + i * 1.25, o + 1.7 + i * 1.25), e = k * k * (3 - 2 * k); return k > 0 && k < 1 ? <Card key={s} x={mix(1480, 406, e)} y={mix(640, 400 + i * 126, e) - 60 * Math.sin(Math.PI * e)} w={440} h={102} s={42} o={lin(k, 0, 0.12)} bg="#dbe5f4">{s}</Card> : null; })}</Svg>
    <Bubble t={t} at={o + 0.1} until={nx} x={860} y={130} rows={['どれもプロフィール欄を見れば', '分かる情報ばっかり']} think side="l" size={42} /><Foot from={900} /></AbsoluteFill>;
};

// 11-12 綺麗に包まれた箱を渡される。開けると、からっぽ
const Bx: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('02045', '綺麗'), b = L('02046'), nx = L('02046'), mv = on(t, o + 0.3, 1.4), op = on(t, w + 0.5, 0.8), X = mix(720, 1130, mv);
  return <AbsoluteFill><Bg a="#33203c" at="60% 50%" /><Svg><Lamp x={1130} y={140} t={t} s={1.3} cone={700} on={0.9} /><Person t={t} who="m" x={480} y={470} s={1.2} arm={0.8 * io(t, o, w, 0.7)} nod={8 * io(t, o + 0.4, w)} /><Person t={t} who="w" x={1560} y={470} s={1.2} look={-0.5} lean={9 * op} arm={0.7 * io(t, w - 0.2, b + 1)} droop={0.5 * on(t, b)} />
      <rect y={810} width={1920} height={270} fill="#241620" /><rect y={806} width={1920} height={8} fill="#7a5566" />
      <g transform={`translate(${X},806)`}><path d="M-150 0V-210H150V0z" fill="#a8233c" /><path d="M-130 -210L-96 -160H96L130 -210z" fill="#1a0a12" opacity={op} /><rect x={-20} y={-210} width={40} height={210} fill={C.gold} />
        <g transform={`translate(${250 * op},${-210 - 60 * op}) rotate(${42 * op})`}><rect x={-168} y={-46} width={336} height={56} rx={6} fill="#c83350" /><rect x={-20} y={-46} width={40} height={56} fill={C.gold} /><path d="M0 -46C-90 -120 -110 -30 0 -46C90 -120 110 -30 0 -46" fill="none" stroke={C.gold} strokeWidth={16} /></g>
        <g opacity={on(t, w + 1)}>{[0, 1, 2].map((i) => <path key={i} d={`M${-50 + i * 50} ${-220 - ((t * 40 + i * 30) % 90)}q10 -14 0 -28`} stroke="#b9a6c8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />)}</g></g>
      <Tx x={X} y={880} s={50} serif c={COLD} o={on(t, w + 0.9)}>中身は、からっぽ</Tx><Monitor t={t} x={60} y={96} w={480} h={180} level={(q) => 0.4 * (1 - lin(q, o, b + 1)) + 0.12} label="心の動き" note="弱まっていく" color={COLD} /></Svg>
    <Bubble t={t} at={o + 0.1} until={b} x={780} y={96} rows={['しかもこの人、自分の本音は', '一切話さないで', '綺麗にまとめてくるな']} think side="r" size={42} /><Foot from={900} /></AbsoluteFill>;
};

// 13-14 開始90分：ろうそくが目の前で燃え尽きていく。その奥で、女の頭が落ちる
const T90: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('02047'), nx = L('02048'), k = on(t, o, 2.6);
  return <AbsoluteFill><Bg a="#241a30" b="#06070e" at="72% 40%" /><Svg><g opacity={0.3}><City t={t} x={0} y={160} w={1920} h={660} px={-k} /></g><Person t={t} who="w" x={1360} y={500} s={1.45} look={-0.5} droop={0.95 * on(t, a - 0.2, 1)} dim={0.25} /><Mask t={t} x={1340} y={406 + 6 * on(t, a)} s={1.45} />
      <rect y={820} width={1920} height={260} fill="#1c1420" /><rect y={816} width={1920} height={8} fill="#7a5a4a" /><Dish x={1080} y={870} s={1.5} eaten={1} /><path d="M1010 866L1150 850" stroke="#c9cfdf" strokeWidth={10} strokeLinecap="round" />
      <Wax x={420} y={860} t={t} h={mix(118, 14, k)} s={2.3} fire={mix(1, 0.62, k)} /><path d={`M${420 - 60 - 40 * k} 866q${60 + 40 * k} -30 ${120 + 80 * k} 0z`} fill="#f4e8cf" /><Clk x={800} y={230} m={mix(45, 90, on(t, o, 1.8))} label="開始90分" /></Svg>
    <Label t={t} at={K('02046', '（') - 0.25} until={L('02047') + 0.15} serif x={900} w={980} y={110} size={80}>諦めと接客モード完了</Label><Bubble t={t} at={a} until={nx} x={1010} y={130} rows={['ああ、分かった']} think side="r" size={56} tone="rose" /><Foot from={900} /></AbsoluteFill>;
};

// 15 女の頭の中：男が見ているのは私ではなく、鏡に映った「いい人」の自分
const Hd: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('02048', 'ただ'), nx = L('02049'), q = on(t, b - 0.1, 0.8);
  return <AbsoluteFill><Bg a="#3a1f33" at="70% 40%" /><Cam t={t} a={o} b={nx} from={[1, 0, 0]} to={[1.05, -30, -6]}><Svg><HeadView x={1370} y={770} s={2.15} who="w" flip><g transform="translate(0,-150)"><clipPath id="hd5"><circle r={156} /></clipPath><g clipPath="url(#hd5)"><rect x={-160} y={-160} width={320} height={320} fill="#1d2338" /><Glow x={-70} y={-20} r={130} o={0.6} /><rect x={-160} y={92} width={320} height={80} fill="#0e1322" />
        <g transform={`translate(${-6 * q},0)`}><rect x={-126} y={-92} width={86} height={184} rx={40} fill="#54739f" stroke={C.gold} strokeWidth={6} /><g opacity={0.9}><Person t={t} who="m" x={-84} y={-10} s={0.22} /></g></g><Person t={t} who="m" x={-4} y={-12} s={0.24} look={-0.5} arm={0.5 + 0.3 * Math.sin(t * 3)} /><Person t={t} who="w" x={92} y={-8} s={0.22} look={-0.5} arm={0.6 + 0.4 * Math.sin(t * 6)} droop={0.7 * q} dim={0.4 * q} />
        <g opacity={q} transform={`translate(-34,-106) scale(${0.7 + 0.3 * q})`}><rect x={-46} y={-20} width={92} height={36} rx={18} fill={C.rose} /><Tx x={0} y={6} s={22}>いい人</Tx></g></g></g></HeadView></Svg></Cam>
    <Bubble t={t} at={o + 0.05} until={nx} x={90} y={140} rows={['この人は私という人間の', '中身に興味があるんじゃなくて、']} think side="r" size={42} /><Bubble t={t} at={b} until={nx} x={90} y={440} rows={['ただ波風立てずに', '『いい人』と思われたい', 'だけなんだな']} think side="r" size={44} tone="rose" /><Foot from={880} /></AbsoluteFill>;
};

// 16 接客の仮面をねじで留める大写し。心電図は真っ平ら
const Mk: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02049', 'あと30分'), g = K('02049', '感じよく'), nx = L('02050'), sc = lin(t, g - 0.6, g + 1.1);
  return <AbsoluteFill><Bg a="#1a2440" at="72% 45%" /><Svg><Glow x={1410} y={440} r={620} o={0.3} color="#8fb4ff" /><Cam0 k={on(t, o, 3)}><Person t={t} who="w" x={1410} y={640} s={2.2} look={-0.5} dim={0.3} nod={14 * Math.max(0, Math.sin((t - g) * 5)) * on(t, g + 0.6)} /><Mask t={t} x={1384 - 8 * Math.sin(sc * 0)} y={492} s={2.3} />{[-1, 1].map((d) => <g key={d} transform={`translate(${1384 + d * 184},492) rotate(${sc * 540 * d})`}><circle r={26} fill="#d9b36a" stroke="#7a5a30" strokeWidth={6} /><path d="M-15 0H15M0 -15V15" stroke="#7a5a30" strokeWidth={7} strokeLinecap="round" /></g>)}</Cam0>
      <Monitor t={t} x={90} y={440} w={800} h={330} level={(q) => 0.3 * (1 - lin(q, o - 3, o + 0.6))} note={t > o + 1 ? '動いていない' : undefined} />
      <g opacity={on(t, a)} transform="translate(980,250)"><path d="M-54 -84H54M-54 84H54" stroke={C.gold} strokeWidth={14} strokeLinecap="round" /><path d="M-42 -78C-42 -20 -6 -14 -6 0C-6 14 -42 20 -42 78H42C42 20 6 14 6 0C6 -14 42 -20 42 -78z" fill="rgba(207,230,255,0.16)" stroke={PAPER} strokeWidth={6} /><path d={`M-34 74Q0 ${40 - 30 * lin(t, a, nx)} 34 74z`} fill={C.gold} /><path d="M0 0V66" stroke={C.gold} strokeWidth={5} /><Tx x={0} y={146} s={44} serif c={C.cyan}>あと30分</Tx></g></Svg>
    <Bubble t={t} at={o + 0.05} until={nx} x={90} y={120} rows={['あと30分だけ感じよく笑って', '終わらせよう']} think side="r" size={42} /><Foot from={890} /></AbsoluteFill>;
};
const Cam0: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => <g transform={`translate(${1410 * (1 - (0.94 + 0.06 * k))},${500 * (1 - (0.94 + 0.06 * k))}) scale(${0.94 + 0.06 * k})`}>{children}</g>;

// 17-18 解散直後：改札へ消える男。振り返った瞬間に仮面が落ちる
const K1: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('02051'), h = K('02051', 'はあ'), nx = L('02052'), off = lin(t, h - 0.5, h + 0.8), w = lin(t, o, h);
  return <AbsoluteFill><Street t={t} station ground={850}><g opacity={1 - lin(w, 0.85, 1)}><Person t={t} who="m" x={mix(1010, 1540, w)} y={850 - 450 * mix(0.8, 0.56, w)} s={mix(0.8, 0.56, w)} walk={1} /></g>
      <Person t={t} who="w" x={560} y={400} s={1} look={t < h - 0.5 ? 0.5 : -0.5} arm={0.9 * io(t, o, h - 0.6)} nod={14 * io(t, a, h - 0.4) * Math.abs(Math.sin(t * 4))} droop={off} lean={9 * off} /><Mask t={t} x={off > 0 ? 548 : 574} y={330} s={1.02} off={off} /></Street>
    <Svg><rect x={90} y={104} width={330} height={96} rx={16} fill={PAPER} /><Tx x={255} y={172} s={58} serif c="#a8182f">解散直後</Tx></Svg>
    <Label t={t} at={K('02050', '（') - 0.25} until={L('02051') + 0.15} serif x={700} w={1100} y={130} size={92}>完全な疲労と切り捨て</Label><Bubble t={t} at={h} until={nx} x={640} y={130} rows={['はあ、愛想笑いしすぎて', '顔が痛い']} think side="l" size={52} tone="rose" /><Foot from={890} /></AbsoluteFill>;
};

// 19 電車の中。「会う意味」を物差しで測っても、針は0から動かない
const K2: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('02052', '会う意味'), mm = K('02052', '1ミリも'), nx = L('02053'), q = on(t, m - 0.4), tr = 26 * io(t, m + 0.2, mm + 0.4, 0.5) * Math.abs(Math.sin(t * 9));
  return <AbsoluteFill><Train t={t}><Person t={t} who="w" x={420} y={450} s={1.02} droop={0.6} arm={0.5} />
      <g opacity={q} transform={`translate(0,${(1 - q) * 80})`}><rect x={760} y={600} width={1080} height={210} rx={14} fill="#e9c77f" stroke="#8a6a34" strokeWidth={7} />{Array.from({length: 51}, (_, i) => <rect key={i} x={808 + i * 19.6} y={606} width={i % 10 ? 4 : 7} height={i % 10 ? (i % 5 ? 34 : 52) : 76} fill={INK} />)}{[0, 1, 2, 3, 4, 5].map((i) => <Tx key={i} x={811 + i * 196} y={732} s={40} c={INK}>{i}</Tx>)}<Tx x={1320} y={788} s={44} serif c={INK}>2人で会う意味</Tx><path d={`M${811 + tr} 600l-30 -58h60z`} fill={C.rose} /><path d={`M${811 + tr} 598V690`} stroke={C.rose} strokeWidth={6} /></g></Train>
    <Bubble t={t} at={o + 0.05} until={nx} x={500} y={130} rows={['悪い人じゃないし紳士だったけど、', 'あの人と2人で会う意味が', '1ミリも分からない']} think side="l" size={46} /><Foot from={890} /></AbsoluteFill>;
};

// 20-21 美容室の世間話のほうが、まだ波がある → スマホを伏せて終わり
const K3: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('02054'), nx = L('02055'), q = on(t, b - 0.35, 0.7), fl = on(t, b + 0.7, 0.8);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#2c4a4c,#1b3034 72%,#10191c 73%)'}} /><Svg><rect x={1230} y={120} width={460} height={620} rx={230} fill="#cfeae6" stroke="#f0e2c4" strokeWidth={14} />{Array.from({length: 9}, (_, i) => { const a = Math.PI * (1 + i / 8); return <g key={i}><Glow x={1460 + 268 * Math.cos(a)} y={350 + 268 * Math.sin(a)} r={60} o={0.8} /><circle cx={1460 + 268 * Math.cos(a)} cy={350 + 268 * Math.sin(a)} r={15} fill="#fff6d8" /></g>; })}<g opacity={0.35}><Person t={t} who="w" x={1460} y={450} s={0.8} look={-0.5} /></g>
      <Person t={t} who="m" x={620} y={455} s={0.95} col="#a9c6b8" talk={0.6} arm={0.72 + 0.12 * Math.sin(t * 6)} /><g transform={`translate(792,${546 + 5 * Math.sin(t * 6)}) rotate(-20)`} stroke="#e8ebf3" strokeWidth={9} strokeLinecap="round" fill="none"><path d={`M0 0L64 ${-14 - 12 * Math.abs(Math.sin(t * 7))}M0 0L64 ${14 + 12 * Math.abs(Math.sin(t * 7))}`} /><circle cx={-14} cy={-12} r={13} /><circle cx={-14} cy={14} r={13} /></g>
      <Person t={t} who="w" x={930} y={490} s={0.92} talk={0.4} nod={5 * Math.sin(t * 3)} /><path d="M820 640Q800 780 860 800H1010Q1060 790 1050 700" fill="#5d2434" stroke="#8a3a50" strokeWidth={8} /><rect x={925} y={800} width={24} height={70} fill="#8d97b5" /><ellipse cx={937} cy={874} rx={110} ry={16} fill="#5a6484" />
      <Monitor t={t} x={80} y={600} w={400} h={220} level={() => 0.4} label="美容師さん" note="動く" /></Svg>
    <Bubble t={t} at={o + 0.05} until={b} x={300} y={120} rows={['美容師さんと2時間世間話した方が', 'まだマシだったな']} think side="r" size={46} />
    <AbsoluteFill style={{opacity: q, background: 'rgba(7,8,16,0.9)'}} /><Svg style={{opacity: q}}><g transform={`translate(1240,${540 + (1 - q) * 300}) rotate(${-8 + 8 * fl}) scale(1,${1 - 0.9 * fl})`}><rect x={-190} y={-370} width={380} height={740} rx={50} fill="#2b3147" /><rect x={-168} y={-346} width={336} height={692} rx={34} fill={fl > 0.3 ? '#05060c' : '#1a2340'} /><circle cy={-150} r={74} fill={GRAY} /><Tx x={0} y={10} s={48}>あの人</Tx></g><Person t={t} who="w" x={560} y={470} s={1.15} arm={0.85 * io(t, b, b + 1.6)} droop={0.4} /></Svg>
    <Bubble t={t} at={b} until={nx} x={600} y={150} rows={['もう次はいいや']} think side="l" size={60} tone="rose" /><Foot from={880} /></AbsoluteFill>;
};


const jump = (a: number, b: number) => (q: number) => lin(q, a, b);

const TL_END = L('tail') + 3;
export const SCENES: Scene[] = [{from: '02038', comp: T15}, {from: '02042', comp: T45, in: 'slide'}, {from: '02044', comp: Pf}, {from: '02045', comp: Bx}, {from: '02046', comp: T90, in: 'slide'}, {from: '02048', comp: Hd}, {from: '02049', comp: Mk}, {from: '02050', comp: K1, in: 'slide'}, {from: '02052', comp: K2}, {from: '02053', comp: K3}];
