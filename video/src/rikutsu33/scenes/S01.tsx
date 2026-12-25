// 第1章（chap〜tail）：仮面が主役。女は分厚い接客の仮面をつけて座り、男はその仮面に礼儀を尽くして帰る → 頭の中から3分で消える → 仮面の下の素顔へ
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter33';
import {C, F, Cam, Dim33, Label, P, Telop33, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, City, Foot, Glow, GRAY, HeadView, Heart, Lamp, Mask, Person, Restaurant, Street, Svg, Wine, Dish, Candle} from '../kit';

const {L, E, K, amp} = clock(1);
export const on = (t: number, a: number, d = 0.6) => out3(lin(t, a, a + d));
/** 仮面をつけた女。横顔の前に厚みのある仮面がゴムひもで留まる。off＝落ちる、lift＝額の上へ持ち上がる、gap＝顔から前へ浮く */
export const Masked: React.FC<{t: number; x: number; y: number; s?: number; off?: number; lift?: number; gap?: number; crack?: number; m?: number} & Omit<React.ComponentProps<typeof Person>, 'who' | 't' | 'x' | 'y' | 's'>> = ({t, x, y, s = 1, off = 0, lift = 0, gap = 0, crack = 0, m = 1, lean = 0, look = -0.5, ...r}) => {
  const d = look < 0 ? -1 : 1, mx = x + d * (30 + gap) * s, my = y - 66 * s - lift * 120 * s, ko = m * (1 - lin(off, 0, 0.15));
  return <g><Person t={t} who="w" x={x} y={y} s={s} lean={lean} look={look} {...r} />
    <g transform={`rotate(${lean * d},${x},${y + 258 * s})`} opacity={m}><g transform={`rotate(${lift * d * 38},${mx},${my})`}>
      <path d={`M${mx} ${my - 14 * s}L${x - d * 58 * s} ${y - 78 * s}`} stroke="#8a5a22" strokeWidth={8 * s} strokeLinecap="round" opacity={ko} />
      <circle cx={mx - d * 13 * s} cy={my} r={78 * s} fill="#a87a3c" opacity={ko} /><circle cx={mx - d * 7 * s} cy={my} r={78 * s} fill="#d9b36a" opacity={ko} />
      <Mask t={0} x={mx} y={my} s={1.03 * s} off={off} crack={crack} /></g></g></g>;
};
export const Tx: React.FC<{x: number; y: number; size: number; fill?: string; serif?: boolean; o?: number; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, size, fill = '#1a1426', serif, o = 1, a = 'middle', children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={size} fill={fill} opacity={o}>{children}</text>;
/** 恋愛の土俵（斜め上から見た円い台）。(x,y)＝上の面の中心 */
const Ring: React.FC<{x: number; y: number; w?: number; lit?: number}> = ({x, y, w = 900, lit = 1}) => <g><path d={`M${x - w / 2} ${y}L${x - w / 2 - 60} ${y + 110}Q${x} ${y + 190} ${x + w / 2 + 60} ${y + 110}L${x + w / 2} ${y}z`} fill="#7d5631" /><ellipse cx={x} cy={y} rx={w / 2} ry={58} fill="#c99a62" /><ellipse cx={x} cy={y} rx={w / 2 - 40} ry={44} fill="none" stroke="#f0dba6" strokeWidth={16} strokeDasharray="46 7" /><ellipse cx={x} cy={y} rx={w / 2.4} ry={38} fill="#ffe2a6" opacity={0.3 * lit} /><path d={`M${x - 46} ${y - 5}h28M${x + 18} ${y - 5}h28`} stroke="#fff8ea" strokeWidth={9} /></g>;
const Clock: React.FC<{x: number; y: number; r?: number; h: number}> = ({x, y, r = 80, h}) => { const a = h * Math.PI * 2, b = a / 12; return <g><circle cx={x} cy={y} r={r} fill="#fbf6ea" stroke={C.gold} strokeWidth={r * 0.1} />{Array.from({length: 12}, (_, i) => <line key={i} x1={x + r * 0.76 * Math.sin(i * Math.PI / 6)} y1={y - r * 0.76 * Math.cos(i * Math.PI / 6)} x2={x + r * 0.86 * Math.sin(i * Math.PI / 6)} y2={y - r * 0.86 * Math.cos(i * Math.PI / 6)} stroke="#8a6a34" strokeWidth={4} />)}<path d={`M${x} ${y}l${r * 0.66 * Math.sin(a)} ${-r * 0.66 * Math.cos(a)}`} stroke="#1a1426" strokeWidth={r * 0.07} strokeLinecap="round" /><path d={`M${x} ${y}l${r * 0.42 * Math.sin(b)} ${-r * 0.42 * Math.cos(b)}`} stroke="#1a1426" strokeWidth={r * 0.1} strokeLinecap="round" /><circle cx={x} cy={y} r={r * 0.08} fill={C.rose} /></g>; };
export {Clock};

// 扉：見上げるほど大きな仮面に、小さな男が頭を下げる。足もとの縄の輪が締まる
const Door: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), sl = on(t, a + 1.7, 1.6), tr = on(t, a + 2.6, 0.7), bow = io(t, a + 0.7, a + 2.5, 0.6);
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 72% 42%, #57203a, #140a18 60%, #07060e)'}} />
    <Cam t={t} a={o} b={L('01001')} from={[1.06, -20, 0]} to={[1, 0, 0]}><Svg><Glow x={1400} y={420} r={760} o={0.35} />
      <Person t={t} who="w" x={1400} y={640} s={2.7} look={-0.5} droop={0.9} dim={0.35} />
      <g transform={`translate(${190 * sl},${-60 * sl}) rotate(${13 * sl + Math.sin(t * 0.9) * 1.4},1350,460)`}><circle cx={1374} cy={466} r={318} fill="#8a5a22" /><circle cx={1364} cy={463} r={316} fill="#d9b36a" /><Mask t={0} x={1350} y={460} s={4.1} /></g>
      <rect y={862} width={1920} height={220} fill="#080710" /><rect y={858} width={1920} height={6} fill="#7a4458" />
      <ellipse cx={860} cy={872} rx={mix(190, 62, tr)} ry={mix(30, 12, tr)} fill="none" stroke="#d9b36a" strokeWidth={11} strokeDasharray="20 5" /><path d={`M${860 - mix(190, 62, tr)} 872Q600 930 -40 ${mix(1000, 900, tr)}`} stroke="#d9b36a" strokeWidth={11} strokeDasharray="20 5" fill="none" />
      <Person t={t} who="m" x={860} y={594} s={0.62} lean={22 * bow} nod={30 * bow} surprise={0.8 * io(t, a + 2.6, a + 3.4, 0.2)} /></Svg></Cam>
    <Label t={t} at={a + 0.1} x={120} w={760} y={250} size={60} align="left" color={C.cyan}>紳士が切られる理由</Label>
    <Label t={t} at={a + 0.4} x={114} w={800} y={345} size={116} align="left" serif>無害な人の</Label><Label t={t} at={a + 0.8} x={114} w={800} y={490} size={190} align="left" serif color={C.key}>罠</Label></AbsoluteFill>;
};

// 01001-02 「引けば追われる」の看板。男は背を向けて待つが、女は追わずに反対へ帰る。看板が割れて落ちる
const A: React.FC<P> = ({o}) => {
  const t = useT(o), w = L('01002'), hit = K('01002', '通用しない'), q = lin(t, hit - 0.1, hit + 1.5), inn = back((t - o - 0.2) / 0.6), away = lin(t, w + 0.6, w + 2.6), go = lin(t, hit - 1.8, E('01002'));
  const pc = ['0,0 700,0 560,330 0,330', '700,0 1240,0 1240,150 640,140', '640,140 1240,150 1240,330 560,330'];
  const board = <g><rect width={1240} height={300} rx={18} fill="#6b4326" /><rect x={16} y={16} width={1208} height={268} rx={10} fill="#fbf1d8" /><Tx x={620} y={96} size={44} fill="#9a2740">1つ目の常識</Tx><g opacity={on(t, w - 0.1)}><Tx x={620} y={226} size={92} serif>紳士的に引けば、追われる</Tx></g></g>;
  return <AbsoluteFill><Street t={t} ground={840}>
      <Person t={t} who="m" x={mix(760, 470, away)} y={840 - 438 * 0.7} s={0.7} walk={away > 0 && away < 1 ? 1 : 0} look={t > w + 3.2 ? 0.5 : -0.5} surprise={0.7 * io(t, hit, hit + 0.8, 0.2)} droop={0.8 * on(t, hit + 0.9)} />
      <Person t={t} who="w" x={mix(1160, 1720, go)} y={840 - 438 * 0.7} s={0.7} walk={go > 0 && go < 1 ? 1 : 0} ph={1.3} look={go > 0 ? 0.5 : -0.5} />
      <g opacity={io(t, w + 2.4, hit - 0.1)}><path d={`M1060 680H${700 + 30 * Math.sin(t * 5)}`} stroke={C.cyan} strokeWidth={9} strokeDasharray="6 22" strokeLinecap="round" /><path d={`M${722 + 30 * Math.sin(t * 5)} 652l-34 28 34 28`} stroke={C.cyan} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(340,${88 - (1 - inn) * 420}) rotate(${Math.sin(t * 1.4) * 0.6},620,-100)`}><path d="M200 0V-300M1040 0V-300" stroke="#a99a80" strokeWidth={8} opacity={1 - q} />
        {q <= 0 ? board : pc.map((p, i) => <g key={i} transform={`translate(${[-150, 120, 40][i] * q},${out3(q * 0.4) * 60 + 980 * q * q}) rotate(${[-26, 22, 12][i] * q},${[300, 900, 900][i]},160)`} opacity={1 - lin(q, 0.7, 0.95)}><clipPath id={`bd1${i}`}><polygon points={p} /></clipPath><g clipPath={`url(#bd1${i})`}>{board}</g></g>)}</g></Street>
    <Label t={t} at={hit + 1.1} y={180} size={76} serif color={C.white}>誰も、追ってこない</Label><Foot from={880} /></AbsoluteFill>;
};

// 01003 店の2人。女が分厚い仮面を持ち上げて顔につける → 寄る
const B: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('01003', '最初から'), k = out3(lin(t, a - 0.9, a + 0.5)), z = K('01003', '「接客用'), end = L('01004'), on1 = k >= 1;
  return <AbsoluteFill><Cam t={t} a={a + 0.2} b={z + 1.2} from={[1, 0, 0]} to={[1.5, -120, 70]}><Restaurant t={t} px={0.3 - lin(t, o, end) * 0.6} top={770} near={false} front={<><Dish x={800} y={820} s={0.9} /><Dish x={1150} y={820} s={0.9} /><Wine x={660} y={832} t={t} /><Wine x={1290} y={832} t={t} /><Candle x={968} y={800} t={t} s={0.9} /></>}>
      <Person t={t} who="m" x={610} y={515} talk={on1 ? 0.4 : 0} />
      {on1 ? <Masked t={t} x={1320} y={515} nod={7 * Math.max(0, Math.sin(t * 2.6))} /> : <><Person t={t} who="w" x={1320} y={515} look={-0.5} arm={0.9 * io(t, a - 1.1, a + 0.6, 0.4)} /><g opacity={lin(k, 0, 0.08)}><g transform={`translate(${mix(1130, 1290, k)},${mix(700, 449, k)}) rotate(${-24 * (1 - k)})`}><circle cx={13} r={78} fill="#a87a3c" /><circle cx={7} r={78} fill="#d9b36a" /><Mask t={0} x={0} y={0} s={1.03} /></g></g></>}
    </Restaurant></Cam>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,5,14,0.88) 30%, transparent 62%)', opacity: on(t, z - 0.3)}} />
    <Telop33 t={t} at={z} until={end - 0.05} fx="brush" rows={[[['分厚い', false]], [['接客用の仮面', true]]]} x={70} w={860} y={120} size={96} /><Foot from={900} /></AbsoluteFill>;
};

// 01004 20代の同世代：最初から土俵の上。女は素顔、心が灯る
const D: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('01004', '最初から'), r = K('01004', '土俵'), up = on(t, o + 0.2, 0.9), h = on(t, a + 0.6);
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #4a2440, #100b1c 70%)'}} /><Cam t={t} a={o} b={L('01005')} from={[1, 0, 20]} to={[1.08, 0, 0]}><Svg><Lamp x={960} y={90} t={t} s={2} cone={700} /><rect y={800} width={1920} height={300} fill="#120d1c" />
      <Ring x={960} y={790} w={1000} lit={1} />
      <Person t={t} who="m" x={mix(520, 740, up)} y={796 - 438 * 0.86} s={0.86} col={GRAY} walk={up < 1 ? 1 : 0} arm={0.35 * h} /><Person t={t} who="w" x={mix(1400, 1180, up)} y={796 - 438 * 0.86} s={0.86} look={-0.5} walk={up < 1 ? 1 : 0} blush={0.8 * h} />
      <Heart t={t} x={960} y={470} s={0.9 * back((t - a - 0.5) / 0.6)} o={h} beat={1.3} /></Svg></Cam>
    <Label t={t} at={o + 0.4} x={200} w={420} y={300} size={44} color={C.white}>20代の同世代</Label><Label t={t} at={r - 0.6} x={1290} w={560} y={280} size={78} serif color={C.cyan}>恋愛の土俵</Label><Foot from={900} /></AbsoluteFill>;
};

// 01005 40代以上：女は受付のカウンターで仮面。上司・取引先・親戚と同じ列に並ばされ、同じ灰色になる
const G: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('01005', '「職場'), K('01005', '「取引先'), K('01005', '「親戚')], me = K('01005', '40代'), eq = K('01005', 'まったく'), g = lin(t, eq - 0.1, eq + 0.8), sh = K('01005', '初期設定');
  const nm = ['職場の上司', '取引先の人', '親戚のおじさん'];
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#1a2036,#262236)'}} /><Svg>
      <rect x={1300} y={150} width={560} height={390} rx={14} fill="#10162a" stroke="#4a5578" strokeWidth={8} /><clipPath id="gw1"><rect x={1304} y={154} width={552} height={382} /></clipPath><g clipPath="url(#gw1)"><City t={t} x={1300} y={200} w={560} h={340} /></g><Lamp x={1560} y={120} t={t} s={1.3} cone={680} /><Lamp x={620} y={90} t={t} s={1.3} cone={740} on={0.7} /><rect y={850} width={1920} height={240} fill="#141524" /><rect y={846} width={1920} height={6} fill="#4a5578" />
      <Masked t={t} x={1590} y={500} s={1.1} m={on(t, me + 0.9)} lift={1 - on(t, me + 1, 0.7)} nod={16 * Math.max(0, Math.sin((t - o) * 3.2))} />
      <path d="M1330 740H1920V1080H1330z" fill="#5b3a26" /><path d="M1310 724H1920V756H1310z" fill="#a8743f" /><path d="M1360 790V960M1500 790V960M1640 790V960M1780 790V960" stroke="#4a2e1e" strokeWidth={6} />
      {nm.map((s, i) => { const q = on(t, ks[i] - 0.3); return <g key={s} opacity={q} transform={`translate(${(1 - q) * -160},0)`}><Person t={t} who="m" x={170 + i * 270} y={850 - 438 * 0.78} s={0.78} col={GRAY} ph={i * 2} walk={q < 1 ? 1 : 0} /></g>; })}
      <Person t={t} who="m" x={1030 - 40 * (1 - on(t, me))} y={850 - 438 * 0.78} s={0.78} surprise={0.6 * io(t, eq, eq + 0.8, 0.2)} droop={g * 0.8} /><g opacity={g}><Person t={t} who="m" x={1030} y={850 - 438 * 0.78} s={0.78} col={GRAY} surprise={0.6 * io(t, eq, eq + 0.8, 0.2)} droop={g * 0.8} /></g>
      {[...nm, '40代以上の男'].map((s, i) => { const q = i < 3 ? on(t, ks[i]) : on(t, me), x = 170 + i * 270; return <g key={s} opacity={q}><rect x={x - 122} y={296} width={244} height={70} rx={12} fill={i < 3 || g > 0.5 ? '#c9cede' : C.cyan} /><Tx x={x} y={343} size={32}>{s}</Tx>{i < 3 && <Tx x={x + 135} y={600} size={90} fill={C.key} o={g}>＝</Tx>}</g>; })}
      <rect x={34} y={270} width={1140} height={600} rx={24} fill="none" stroke={C.key} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} /></Svg>
    <Label t={t} at={sh} x={34} w={1140} y={150} size={60} serif color={C.cyan}>女性の初期設定</Label><Label t={t} at={eq + 0.5} x={1300} w={560} y={170} size={64} serif color={C.key}>まったく同じ</Label><Foot from={890} /></AbsoluteFill>;
};

// 01006 誰もいない土俵の外で乾杯する2人
const H: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('01006', '恋愛'), cl = io(t, o + 0.4, o + 1.7, 0.4), y = 850 - 438 * 0.82;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#0c0f1e,#1a1424)'}} /><Cam t={t} a={o} b={L('01007')} from={[1.12, 0, -10]} to={[1, 0, 0]}><Svg><Lamp x={1240} y={110} t={t} s={1.9} cone={620} on={0.3 + 0.7 * on(t, z - 0.6)} /><rect y={850} width={1920} height={240} fill="#0a0b15" /><rect y={846} width={1920} height={5} fill="#453d58" /><Ring x={1300} y={740} w={760} lit={1} />
      <Person t={t} who="m" x={240} y={y} s={0.82} arm={0.85 + 0.1 * cl} surprise={0.5 * cl} /><Masked t={t} x={650} y={y} s={0.82} arm={0.85 + 0.1 * cl} />
      <g transform={`rotate(${10 * cl},390,${y + 130})`}><Wine x={392} y={y + 130} s={0.8} t={t * 3} /></g><g transform={`rotate(${-10 * cl},500,${y + 130})`}><Wine x={500} y={y + 130} s={0.8} t={t * 3 + 1} /></g><g opacity={cl}>{[-40, 0, 40].map((a) => <path key={a} d={`M446 ${y - 10}v-44`} stroke={C.cyan} strokeWidth={7} strokeLinecap="round" transform={`rotate(${a},446,${y + 30})`} />)}</g>
      <g opacity={on(t, z)}><path d={`M800 850V${y + 60}`} stroke={C.rose} strokeWidth={8} strokeDasharray="22 14" /></g></Svg></Cam>
    <Telop33 t={t} at={z} until={L('01007') - 0.05} fx="turn" rows={[[['まだ、', false], ['土俵の外', true]]]} x={840} w={1040} y={300} size={118} /><Foot from={900} /></AbsoluteFill>;
};

// 01007 仮面の大写し。裏では必死に気を回している。仮面がずれて、疲れた素顔が一瞬見える
const I: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('01007', '「年上'), b = K('01007', '「場を'), c = K('01007', '完璧な'), s = K('01007', '外面'), y = K('01007', 'あなたと'), lf = io(t, c - 0.25, s + 0.1, 0.45), m = on(t, y - 0.3, 0.9);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(115deg,#0f1328,#3a1a2c)'}} /><Cam t={t} a={o} b={L('01008')} from={[1, 0, 0]} to={[1.07, -20, 0]}><Svg><g opacity={0.55}><City t={t} y={120} h={740} px={Math.sin(t * 0.2)} /></g><Glow x={1450} y={300} r={700} o={0.4} /><Lamp x={1500} y={90} t={t} s={1.6} cone={900} />
      <Masked t={t} x={1420} y={600} s={2.2} lift={lf} droop={0.7 * lf} nod={5 * Math.max(0, Math.sin(t * 2.4)) * (1 - lf)} />
      {[0, 1].map((i) => { const u = ((t * 0.7 + i * 0.5) % 1); return <path key={i} transform={`translate(${1560 + i * 40},${430 + i * 40 + u * 120})`} d="M0 -22C14 0 16 10 0 18C-16 10 -14 0 0 -22z" fill="#9cc8ff" opacity={(1 - u) * io(t, a, s)} />; })}
      <g transform={`translate(${-900 * (1 - m)},0)`}><Person t={t} who="m" x={430} y={620} s={2} dim={0.25} nod={6 * Math.max(0, Math.sin(t * 2))} /></g></Svg></Cam>
    <Bubble t={t} at={a} until={c - 0.1} x={170} y={140} rows={['年上の男性に失礼が', 'あってはいけない']} size={52} think side="r" /><Bubble t={t} at={b} until={c - 0.1} x={210} y={440} rows={['場をしらけさせないように', '感じよく合わせなきゃ']} size={48} think side="r" />
    <Label t={t} at={c - 0.15} until={s + 0.05} x={130} w={900} y={290} size={78} serif>完璧な社会人の仮面</Label><Label t={t} at={s} x={420} w={700} y={150} size={40} color={C.white}>そ と づ ら</Label><Label t={t} at={s} x={420} w={700} y={196} size={150} serif color={C.key}>外 面</Label><Foot from={860} /></AbsoluteFill>;
};

// 01008 台に祭られた巨大な仮面へ「礼儀」を次々に供えて帰る男。本人は裏でうなだれている
const J: React.FC<P> = ({o}) => {
  const t = useT(o), g = K('01008', '仮面の上から') , hm = K('01008', '帰って'), w = lin(t, hm - 0.1, hm + 2.2), th = [o + 1.2, o + 2.7, g - 0.5, g + 0.9], y = 850 - 438 * 0.9;
  const bow = Math.max(...th.map((a) => io(t, a - 0.3, a + 0.9, 0.35)));
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(90deg,#1b1830,#3a1b2a 55%,#0c1020)'}} /><Cam t={t} a={o} b={L('01009')} from={[1.08, 60, 0]} to={[1, 0, 0]}><Svg><Lamp x={1010} y={70} t={t} s={2} cone={760} /><rect y={850} width={1920} height={240} fill="#0b0a14" /><rect y={846} width={1920} height={5} fill="#6a4454" />
      <Person t={t} who="w" x={1500} y={y} s={0.9} look={0.5} droop={0.8 + 0.2 * Math.sin(t)} dim={0.25} />
      <path d="M1290 180V850" stroke="#7fa2e8" strokeWidth={5} strokeDasharray="6 20" strokeLinecap="round" opacity={0.6} />
      <rect x={1000} y={600} width={26} height={250} fill="#8a5a22" /><rect x={880} y={820} width={266} height={34} rx={8} fill="#8a5a22" /><circle cx={1042} cy={446} r={212} fill="#8a5a22" /><circle cx={1030} cy={443} r={211} fill="#d9b36a" /><g transform={`rotate(${Math.sin(t * 1.2) * 1.5},1012,440)`}><Mask t={0} x={1012} y={440} s={2.75} /></g>
      {th.map((a, i) => { const q = lin(t, a, a + 0.8), f = lin(t, a + 0.8, a + 1.2), x0 = 560, x = mix(x0, 800, q) + f * [-40, -150, -75, -110][i] * -0.0 + (f ? [30, -80, -25, 0][i] * f : 0), yy = q < 1 ? mix(620, 500, q) - 130 * Math.sin(q * Math.PI) : mix(500, [796, 796, 696, 0][i] || 796, f * f); return i < 3 && q > 0 ? <g key={i} transform={`translate(${x},${yy}) rotate(${(1 - q) * -40 + (f < 1 ? 14 * f : 0)})`}><rect x={-52} y={-50} width={104} height={100} rx={8} fill="#fbf1d8" /><path d="M-52 -26H52" stroke="#b8324a" strokeWidth={12} /><Tx x={0} y={30} size={42} serif>礼儀</Tx></g> : null; })}
      <Person t={t} who="m" x={mix(440, -140, w)} y={y} s={0.9} look={w > 0 ? -0.5 : 0.5} walk={w > 0 ? 1 : 0} lean={16 * bow * (w > 0 ? 0 : 1)} nod={24 * bow * (w > 0 ? 0 : 1)} arm={0.6 * bow} /></Svg></Cam>
    <Label t={t} at={g} x={1310} w={440} y={215} size={46} color="#a9c2ff">本人には届かない</Label><Foot from={890} /></AbsoluteFill>;
};

// 01009-11 女の頭の中。男の札が流れてきて「いい人」の判が押され、奥へ片づく
const M: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('01010'), b = L('01011'), st = K('01011', 'いい人'), inn = on(t, o + 0.5, 0.9), k = back((t - st) / 0.35), out = lin(t, E('01011') - 0.3, L('01012') + 0.4);
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 66% 45%, #40233a, #0c0b18 70%)'}} /><Cam t={t} a={o} b={L('01012')} from={[1, 0, 0]} to={[1.08, -30, 0]}><Svg><Glow x={1290} y={440} r={720} o={0.3} color="#ff9aa8" /><clipPath id="hv1"><circle cx={1290} cy={455} r={308} /></clipPath>
      <HeadView x={1290} y={755} s={2} who="w"><g /></HeadView>
      <g clipPath="url(#hv1)"><rect x={960} y={640} width={700} height={140} fill="#2a3354" />{Array.from({length: 9}, (_, i) => <rect key={i} x={960 + ((i * 90 + t * 130) % 810) - 60} y={654} width={50} height={10} rx={5} fill="#5a6896" />)}
        <g transform={`translate(${mix(760, 1290, inn) + 640 * out * out},0) rotate(${3 * Math.sin(t * 1.2)},0,440)`}><rect x={-140} y={250} width={280} height={392} rx={14} fill="#fbf6ea" /><rect x={-118} y={272} width={236} height={258} fill="#31406a" /><Person t={t} who="m" x={0} y={376} s={0.56} nod={14 * Math.max(0, Math.sin(t * 3))} body /><rect x={-140} y={530} width={280} height={112} fill="#fbf6ea" /><Tx x={0} y={604} size={42}>今日の人</Tx>
          {t > st - 0.02 && <g transform={`translate(0,420) rotate(-14) scale(${mix(2.4, 1, k)})`} opacity={lin(t, st, st + 0.12)}><rect x={-128} y={-62} width={256} height={124} rx={16} fill="#fbf6ea" stroke="#c81e36" strokeWidth={11} /><Tx x={0} y={28} size={76} serif fill="#c81e36">いい人</Tx></g>}</g></g></Svg></Cam>
    <Label t={t} at={o + 0.3} until={a - 0.05} x={90} w={760} y={330} size={84} serif>処理は、一瞬</Label>
    <Bubble t={t} at={a} x={130} y={200} rows={['すごく礼儀正しくて', '安心できる人だったな']} size={54} tone="rose" think side="r" /><Bubble t={t} at={b} x={90} y={510} rows={['……うん、いい人だった']} size={54} tone="rose" think side="r" /><Foot from={870} /></AbsoluteFill>;
};

// 01012 歩き出した女の頭は、もう明日の会議の資料。後ろの男は遠ざかる
const N: React.FC<P> = ({o}) => {
  const t = useT(o), u = t - o, dk = K('01012', '資料');
  return <AbsoluteFill><Street t={t} sx={u * 170} ground={840}>
      <g opacity={1 - 0.75 * lin(u, 0.5, 3.6)}><Person t={t} who="m" x={300 - u * 40} y={840 - 438 * mix(0.6, 0.42, lin(u, 0, 4))} s={mix(0.6, 0.42, lin(u, 0, 4))} arm={0.9 + 0.1 * Math.sin(t * 7)} /></g>
      <Person t={t} who="w" x={900} y={840 - 438 * 0.94} s={0.94} walk={1} talk={amp(t) * 0.4} />
      {[0, 1, 2, 3].map((i) => { const q = back((t - o - 0.7 - i * 0.45) / 0.5), x = [1260, 1450, 1640, 1360][i], y = [560, 470, 600, 700][i] + 12 * Math.sin(t * 2 + i * 1.7); return <g key={i} transform={`translate(${x},${y}) rotate(${[-9, 5, 12, -4][i]}) scale(${Math.max(0, q)})`}><rect x={-80} y={-100} width={160} height={200} rx={8} fill="#fbf6ea" stroke="#b9c2d8" strokeWidth={4} />{i % 2 ? [40, 70, 100].map((h, n) => <rect key={n} x={-54 + n * 40} y={64 - h} width={28} height={h} fill={['#7fa2e8', C.gold, C.rose][n]} />) : [0, 1, 2, 3].map((n) => <rect key={n} x={-56} y={-66 + n * 34} width={n % 2 ? 80 : 112} height={12} rx={6} fill="#8d97b5" />)}</g>; })}</Street>
    <Bubble t={t} at={o + 0.05} x={960} y={130} rows={['さて、明日の会議の', '資料どうしようかな']} size={54} tone="rose" think side="l" /><Label t={t} at={dk} x={90} w={560} y={420} size={50} color="#a9c2ff">もう、頭は明日へ</Label><Foot from={890} /></AbsoluteFill>;
};

// 01013 改札。「なんで手を出して…」は浮かびかけて割れ、頭の雲の中の男が消えていく
const Q: React.FC<P> = ({o}) => {
  const t = useT(o), pop = K('01013', 'どころか'), g = K('01013', '改札'), v = K('01013', '頭から'), x = mix(300, 1310, lin(t, o, v + 0.6)), y = 850 - 438 * 0.84, fd = lin(t, g + 0.3, v + 1), h = lin(t, g, v), cl = on(t, pop + 0.2);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#2c3550,#1a2038)'}} /><Svg>
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={60 + i * 490} y={96} width={330} height={16} rx={8} fill="#fff4d2" /><Glow x={225 + i * 490} y={110} r={300} o={0.35} color="#fff0c4" /></g>)}<rect y={420} width={1920} height={430} fill="#39435f" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 420V850`} stroke="#2f3852" strokeWidth={4} />)}<path d="M0 560H1920M0 700H1920" stroke="#2f3852" strokeWidth={4} />
      
      <rect y={850} width={1920} height={240} fill="#20263a" /><rect y={846} width={1920} height={6} fill="#6a769c" />
      <g><rect x={760} y={640} width={250} height={180} rx={18} fill="#8d97b5" /><rect x={760} y={640} width={250} height={26} rx={13} fill="#c9d0e2" /></g>
      <Person t={t} who="w" x={x} y={y} s={0.84} walk={t < v + 0.6 ? 1 : 0} />
      <g><rect x={690} y={690} width={330} height={210} rx={20} fill="#aeb7cf" /><rect x={690} y={690} width={330} height={30} rx={15} fill="#e2e7f2" /><circle cx={760} cy={770} r={22} fill={x > 640 && x < 1100 ? '#7be0a0' : '#5a6484'} /><rect x={810} y={760} width={170} height={20} rx={10} fill="#8d97b5" /><rect x={722} y={808} width={266} height={62} rx={8} fill="#2f6bb0" /><Tx x={855} y={854} size={42} fill="#fff">改　札</Tx></g>
      <g transform={`translate(${x + 50},${y - 210})`} opacity={cl * (1 - 0.0 * fd)}><g fill="none" stroke={C.white} strokeWidth={5} opacity={1 - fd * 0.3}><path d="M-110 50C-170 50 -170 -30 -110 -36C-110 -100 -20 -120 14 -72C60 -104 130 -70 116 -20C170 -10 160 56 104 52z" fill="rgba(20,26,48,0.8)" /><circle cx={-66} cy={82} r={13} /><circle cx={-54} cy={112} r={8} /></g><g opacity={1 - fd}><Person t={t} who="m" x={0} y={-24} s={0.17} arm={0.5} /></g></g>
      <g opacity={on(t, g)}><Clock x={1690} y={300} r={105} h={h * 0.05} /><path d={`M1690 300V${300 - 66}A66 66 0 0 1 ${1690 + 66 * Math.sin(h * 0.314)} ${300 - 66 * Math.cos(h * 0.314)}z`} fill={C.rose} opacity={0.7} /></g></Svg>
    {t < pop + 0.5 && <div style={{opacity: 1 - lin(t, pop, pop + 0.45), transform: `scale(${1 + 0.12 * lin(t, pop, pop + 0.45)})`, transformOrigin: '30% 25%'}}><Bubble t={t} at={o + 0.05} x={200} y={120} rows={['なんで手を出して', 'こなかったんだろう？']} size={52} think side="l" /></div>}
    <Svg><path d="M230 150L740 310M740 150L230 310" stroke={C.rose} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, pop - 0.35, pop)} opacity={t < pop - 0.36 ? 0 : 1 - lin(t, pop + 0.1, pop + 0.45)} /></Svg>
    <Label t={t} at={g + 0.2} x={1540} w={300} y={430} size={52} color={C.cyan}>3分後</Label>
    <Telop33 t={t} at={v - 0.5} until={L('01014') - 0.05} fx="beam" rows={[[['あなたの存在が', false]], [['消える', true]]]} x={40} w={960} y={130} size={96} /><Foot from={890} /></AbsoluteFill>;
};

// 01014 札にされた男を、引き出し「恋愛対象外フォルダ」へ放り込んで閉める
const R: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('01014', '「後輩'), f = K('01014', '「恋愛'), d = f + 0.6, q = lin(t, d - 0.5, d + 0.15), sh = out3(lin(t, d + 0.35, d + 0.65)), op = on(t, f - 0.9) * (1 - sh), jolt = io(t, d + 0.55, d + 0.9, 0.12) * Math.sin(t * 60) * 7, ex = 120 * op;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(120deg,#1c1226,#2c2036)'}} /><Cam t={t} a={o} b={L('01015')} from={[1, 0, 0]} to={[1.1, -70, -10]}><Svg><Lamp x={560} y={100} t={t} s={1.5} cone={760} /><Glow x={1400} y={300} r={600} o={0.25} /><rect y={850} width={1920} height={240} fill="#0f0b18" /><rect y={846} width={1920} height={5} fill="#5b4860" />
      <g transform={`translate(${jolt},0)`}><rect x={1060} y={190} width={640} height={664} rx={14} fill="#46506e" /><rect x={1088} y={214} width={584} height={150} rx={8} fill="#5a6688" /><rect x={1340} y={300} width={80} height={16} rx={8} fill="#c9d0e2" /><rect x={1088} y={700} width={584} height={130} rx={8} fill="#5a6688" /><rect x={1340} y={776} width={80} height={16} rx={8} fill="#c9d0e2" />
        <rect x={1088} y={384} width={584} height={296} rx={8} fill="#141a2c" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={1120 + i * 14} y={404 - op * 30 + i * 8} width={480} height={200} rx={8} fill={['#6b7288', '#7c8296', '#8a90a4', '#9aa0b2'][i]} opacity={op > 0.02 ? 1 : 0} />)}</g>
      {t > a + 0.2 && q < 1 && <g transform={`translate(${mix(640, 1370, q)},${mix(560, 500, q) - 300 * Math.sin(q * Math.PI)}) rotate(${q * 380 - 6}) scale(${back((t - a - 0.2) / 0.5)})`}><rect x={-80} y={-110} width={160} height={220} rx={12} fill="#fbf6ea" stroke={C.gold} strokeWidth={5} /><rect x={-62} y={-92} width={124} height={150} fill="#31406a" /><Person t={t} who="m" x={0} y={-26} s={0.28} /><rect x={-62} y={58} width={124} height={44} fill="#fbf6ea" /><Tx x={0} y={92} size={30}>40代</Tx></g>}
      <g transform={`translate(${jolt - 0},${ex * 0.35})`}><rect x={1088 - ex * 0.25} y={mix(384, 470, op)} width={584 + ex * 0.5} height={mix(296, 232, op)} rx={10} fill="#8a3a4c" stroke="#d9b36a" strokeWidth={6} /><rect x={1130} y={mix(440, 500, op)} width={500} height={96} rx={8} fill="#fbf6ea" /><Tx x={1380} y={mix(504, 564, op)} size={47}>恋愛対象外フォルダ</Tx><rect x={1320} y={mix(590, 630, op)} width={120} height={22} rx={11} fill="#d9b36a" /></g>
      <Person t={t} who="w" x={450} y={850 - 438 * 0.9} s={0.9} arm={0.75 * on(t, a) - 0.1 * q} lean={9 * io(t, d - 0.6, d + 0.6, 0.3)} /></Svg></Cam>
    <Bubble t={t} at={a} until={d - 0.55} x={90} y={115} rows={['後輩みたいに可愛がって', 'くれただけなんだな']} size={48} tone="rose" think side="l" /><Label t={t} at={d + 0.45} x={90} w={860} y={170} size={84} serif color={C.white}>1秒で、終了</Label><Foot from={890} /></AbsoluteFill>;
};

// 01015 左右に割る：詰めれば仮面のまま逃げられ、引けば仮面の前で透けて消える
const U: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('01015', '距離'), y = K('01015', '「余裕'), b = K('01015', '仮面を', 1), h = K('01015', '紳士的'), m = K('01015', '「無害'), sp = on(t, b - 0.2, 0.8), W = mix(1920, 960, sp), p = out3(lin(t, a, y)), bk = lin(t, h - 0.2, m + 1), gd = 850, s = 0.88, py = gd - 438 * s;
  return <AbsoluteFill><div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, overflow: 'hidden', background: 'linear-gradient(#4a1626,#1a0a14)'}}><Svg style={{left: -480 * (1 - 0) * sp}}><Glow x={960} y={260} r={700} o={0.35} color="#ff7a5a" /><rect y={gd} width={1920} height={240} fill="#12070d" /><rect y={gd - 4} width={1920} height={5} fill="#8a4454" />
      <Person t={t} who="m" x={mix(620, 850, p)} y={py} s={s} arm={0.7 * p} lean={12 * p} walk={p > 0 && p < 1 ? 1 : 0} droop={0.8 * on(t, y + 1)} /><Masked t={t} x={mix(1130, 1250, on(t, y - 0.4, 0.5))} y={py} s={s} lean={-13 * on(t, y - 0.4, 0.4)} arm={0.95 * on(t, y - 0.4, 0.4)} surprise={0.8 * io(t, y - 0.4, y + 0.6, 0.2)} />
      <g opacity={on(t, y - 0.2)}><path d={`M1040 470L${1040 + 26} 510 1030 540 1062 580 1026 620`} stroke={C.key} strokeWidth={11} fill="none" strokeLinejoin="round" /></g></Svg>
      <div style={{position: 'absolute', left: 0, width: W, top: 0}}><Label t={t} at={a} w={W} y={110} size={92} serif>押す</Label><Label t={t} at={y} w={W} y={240} size={52} color={C.cyan}>余裕のないおじさん</Label></div></div>
    <div style={{position: 'absolute', left: W, top: 0, width: 960, height: 1080, overflow: 'hidden', background: 'linear-gradient(#16284c,#0a1020)'}}><Svg><Glow x={480} y={260} r={560} o={0.3} color="#8fb4ff" /><rect y={gd} width={960} height={240} fill="#070c18" /><rect y={gd - 4} width={960} height={5} fill="#46557e" />
      <Person t={t} who="m" x={mix(400, 210, bk)} y={py} s={s} o={1 - 0.88 * lin(t, h + 0.5, m + 1.6)} nod={20 * io(t, h - 0.3, h + 1.2)} lean={10 * io(t, h - 0.3, h + 1.2)} /><Masked t={t} x={730} y={py} s={s} look={0.5} walk={0} nod={4 * Math.max(0, Math.sin(t * 2))} /><g transform={`translate(${mix(400, 210, bk)},${py})`} opacity={0.7 * lin(t, m - 0.2, m + 1)} fill="none" stroke={C.white} strokeWidth={4} strokeDasharray="11 11"><circle cx={11} cy={-58} r={60} /><rect x={-60} y={14} width={120} height={226} rx={40} /></g></Svg>
      <Label t={t} at={h} w={960} y={110} size={92} serif>引く</Label><Label t={t} at={m} w={960} y={240} size={52} color={C.cyan}>無害な透明人間</Label></div>
    <div style={{position: 'absolute', left: W - 4, top: 0, width: 8, height: 900, background: C.gold, opacity: sp}} /><Foot from={890} /></AbsoluteFill>;
};

// 01016 仮面の大写し。上げると光る素顔。閉じると、押す矢印も引く矢印もはね返る
const V: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('01016', '「接客'), f = K('01016', '素顔'), b = K('01016', '押しても'), n = K('01016', '100'), lf = io(t, f - 0.4, b - 0.1, 0.5), bump = (c: number) => { const q = lin(t, c, c + 0.35), r = lin(t, c + 0.35, c + 0.9); return q * 180 - out3(r) * 90; };
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 40%, #5a1e38, #0f0916 65%)'}} /><Cam t={t} a={o} b={L('01017')} from={[1.06, 0, 0]} to={[1, 0, 0]}><Svg><Glow x={1330} y={430} r={300 + 480 * lf} o={0.25 + 0.55 * lf} /><Masked t={t} x={1400} y={600} s={2.4} lift={lf * 1.25} blush={lf} />
      {[[b, 1, '押'], [K('01016', '引いても'), -1, '引']].map(([c, d, s], i) => { const x = d === 1 ? 830 + bump(c as number) : 1765 - bump(c as number); return <g key={i} opacity={on(t, (c as number) - 0.2, 0.3)} transform={`translate(${x},${510})`}><path d={`M${-(d as number) * 120} -46H${(d as number) * 10}V-84L${(d as number) * 104} 0L${(d as number) * 10} 84V46H${-(d as number) * 120}z`} fill="#8fa3d8" stroke="#dfe6fa" strokeWidth={5} /><Tx x={-(d as number) * 30} y={24} size={66} serif>{s}</Tx></g>; })}</Svg></Cam>
    <Label t={t} at={a} until={b - 0.1} x={110} w={820} y={300} size={62} align="left" color={C.white}>接客の仮面の、下にある</Label><Label t={t} at={f - 0.2} until={b - 0.1} x={104} w={820} y={390} size={170} serif align="left" color={C.cyan}>素顔</Label>
    <Telop33 t={t} at={n - 0.1} until={L('01017') - 0.05} fx="rise" rows={[[['100パーセント', false]], [['負け確定', true]]]} x={20} w={900} y={120} size={98} /><Foot from={860} /></AbsoluteFill>;
};

// 01017 2時間、女は棒つきの仮面を顔の前に掲げ、裏で眠そうにしている。男だけが笑顔（仮面）に向かって話し続ける
const X: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('01017', '2時間'), n = K('01017', '気づけて'), h = lin(t, o + 0.4, n + 0.6) * 2, hx = 1360, hy = 515;
  return <AbsoluteFill><Cam t={t} a={z - 0.6} b={n + 0.6} from={[1, 0, 0]} to={[1.3, -120, 40]}><Restaurant t={t} px={Math.sin(t * 0.3) * 0.6} top={770} front={<><Dish x={790} y={820} s={0.9} eaten={h / 2} /><Dish x={1180} y={820} s={0.9} eaten={h / 2.4} /><Wine x={650} y={832} t={t} fill={0.65 - h * 0.25} /><Candle x={968} y={800} t={t} s={0.9} /></>}>
      <Clock x={960} y={250} r={92} h={h} />
      <Person t={t} who="m" x={600} y={515} talk={0.6 + 0.3 * Math.sin(t * 3)} arm={0.3 + 0.2 * Math.sin(t * 2.2)} />
      <g><path d={`M${hx - 128} ${hy - 50}V${hy + 190}`} stroke="#a87a3c" strokeWidth={13} strokeLinecap="round" /><Person t={t} who="w" x={hx} y={hy} look={-0.5} droop={0.95 + 0.2 * Math.sin(t * 1.1)} lid={0.8} arm={0.62} lean={-3} /><g transform={`translate(${hx - 128},${hy - 80}) rotate(${Math.sin(t * 2.4) * 5})`}><circle cx={8} r={79} fill="#a87a3c" /><Mask t={0} x={0} y={0} s={1.03} /></g></g>
      <path d={`M690 445H${hx - 220}`} stroke={C.cyan} strokeWidth={5} strokeDasharray="4 18" strokeDashoffset={-t * 40} strokeLinecap="round" opacity={on(t, n - 1)} /></Restaurant></Cam>
    <div style={{position: 'absolute', left: 980, top: 40, width: 940, height: 250, opacity: on(t, n - 0.4), background: 'radial-gradient(ellipse closest-side, rgba(5,6,14,0.94) 55%, rgba(5,6,14,0))'}} /><Label t={t} at={n - 0.3} x={1040} w={820} y={110} size={72} serif color={C.key}>気づいていない</Label><Foot from={890} /></AbsoluteFill>;
};

// 01018 次章へ：溶岩の崖で浮かれる男と、氷の崖で凍える女。あいだの谷が開いていく
const Y: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('01018', '「地獄'), k = on(t, o + 0.2, 2.4), g = 60 + 300 * k, y = 640 - 438 * 0.76;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(90deg,#6a1c14,#1a0a18 48%,#0a1a38 56%,#1d4478)'}} /><Cam t={t} a={o} b={E('tail')} from={[1.1, 0, 10]} to={[1, 0, 0]}><Svg>
      <Glow x={300} y={860} r={620} o={0.7} color="#ff6a2a" /><Glow x={1620} y={300} r={560} o={0.4} color="#9cc8ff" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const fl = 1 + 0.25 * Math.sin(t * 6 + i * 2), x = 60 + i * 100, h = (150 + (i * 47) % 110) * fl; return <path key={i} d={`M${x - 52} 650C${x - 60} ${650 - h * 0.5} ${x - 6} ${650 - h * 0.6} ${x + 6 * Math.sin(t * 5 + i)} ${650 - h}C${x + 20} ${650 - h * 0.6} ${x + 60} ${650 - h * 0.4} ${x + 52} 650z`} fill={i % 2 ? '#e8502a' : '#f08a3a'} opacity={0.75} />; })}
      <path d={`M-40 640H${960 - g}L${900 - g * 0.8} 1100H-40z`} fill="#3a1512" /><path d={`M-40 640H${960 - g}`} stroke="#ff9a4a" strokeWidth={10} /><path d={`M1960 640H${960 + g}L${1020 + g * 0.8} 1100H1960z`} fill="#16305a" /><path d={`M1960 640H${960 + g}`} stroke="#dcecff" strokeWidth={12} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${1000 + g + i * 110} 646l16 ${70 + (i * 37) % 60} 16 -${70 + (i * 37) % 60}z`} fill="#cfe4ff" opacity={0.85} />)}
      {Array.from({length: 22}, (_, i) => <circle key={i} cx={1180 + ((i * 97 + t * 26) % 740)} cy={(i * 131 + t * 90) % 640} r={4 + i % 4} fill="#fff" opacity={0.7} />)}
      <Person t={t} who="m" x={470 - g * 0.1} y={y} s={0.76} arm={0.6 + 0.3 * Math.sin(t * 5)} surprise={0.5 + 0.5 * Math.sin(t * 7)} /><g transform={`translate(${Math.sin(t * 34) * 2.4},0)`}><Masked t={t} x={1500 + g * 0.1} y={y} s={0.76} droop={0.3} /></g></Svg></Cam>
    <Label t={t} at={o + 0.2} y={96} size={52} color={C.cyan}>この先で</Label><Dim33 t={t} at={a} until={E('tail') + 1} k={0.25} /><Telop33 t={t} at={a} until={E('tail') + 0.6} fx="cut" rows={[[['地獄の', false], ['温度差', true]]]} y={176} size={124} /><Foot from={870} /></AbsoluteFill>;
};
export const SCENES: Scene[] = [{from: 'chap', comp: Door}, {from: '01001', comp: A}, {from: '01003', comp: B}, {from: '01004', comp: D, in: 'up'}, {from: '01005', comp: G, in: 'slide'}, {from: '01006', comp: H}, {from: '01007', comp: I}, {from: '01008', comp: J}, {from: '01009', comp: M}, {from: '01012', comp: N}, {from: '01013', comp: Q, in: 'slide'}, {from: '01014', comp: R}, {from: '01015', comp: U}, {from: '01016', comp: V}, {from: '01017', comp: X}, {from: '01018', comp: Y, in: 'wipe'}];
