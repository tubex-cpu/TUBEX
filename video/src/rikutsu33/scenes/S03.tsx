// 第3章 その1（03001〜03028）：なぜ踏み込めないのか／防衛ブレーキ1・2
// 一本筋の仕掛け：「踏み込む」足と、男の足もとに1つずつ落ちてくる実物のブレーキペダル（1 盾・2 氷・3 目・4 鎧・5 0と100）。数えるのは「正」の字
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter33';
import {C, F, Cam, Dim33, Label, P, Telop33, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bar, Bubble, City, Dish, Foot, Glow, GOLDMAN, GRAY, Head, HeadView, Heart, Lamp, MAN28, Monitor, Near, Person, Restaurant, Room, Street, Svg, Wine} from '../kit';

const {L, E, K, amp} = clock(3);
// ---- 道具（S04 でも使う） ----
export const on = (t: number, a: number, d = 0.6) => out3(lin(t, a, a + d));
/** 落ちてきて at に着地する 0〜1（加速） */
export const fall = (t: number, at: number, d = 0.35) => { const k = lin(t, at - d, at); return k * k; };
/** 着地の揺れ（減衰） */
export const hit = (t: number, at: number, a = 14) => t < at ? 0 : a * Math.exp(-(t - at) * 7) * Math.sin((t - at) * 44);
/** 震え */
export const sh = (t: number, a = 3) => a * (Math.sin(t * 31) + 0.6 * Math.sin(t * 47 + 1)) / 1.6;
/** 床 y に立つ人物の首の y */
export const fy = (floor: number, s: number) => floor - 447 * s;
/** 人物の手先の位置 */
export const hand = (x: number, y: number, s: number, dir: number, arm: number): [number, number] => { const a = arm * 75 * Math.PI / 180; return [x + dir * Math.sin(a) * 176 * s, y + 48 * s + Math.cos(a) * 176 * s]; };
export const Tx: React.FC<{x: number; y: number; z?: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; serif?: boolean; children: React.ReactNode; w?: number}> = ({x, y, z = 40, c = C.white, o = 1, a = 'middle', serif, children, w = 900}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={w} fontSize={z} fill={c} opacity={o}>{children}</text>;
export const Bg: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: c}} />;
export const Floor: React.FC<{y?: number; c?: string; l?: string}> = ({y = 850, c = '#0a0d19', l = '#4a5578'}) => <><rect y={y} width={1920} height={1080 - y} fill={c} /><rect y={y - 4} width={1920} height={5} fill={l} /></>;
export const Snow: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; c?: string}> = ({x, y, s = 1, r = 0, o = 1, c = '#d8ecff'}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o} stroke={c} strokeWidth={6} strokeLinecap="round" fill="none">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0V-38M0 -24L-11 -34M0 -24L11 -34" transform={`rotate(${a})`} />)}</g>;
export const Eye: React.FC<{x: number; y: number; s?: number; look?: [number, number]; open?: number; o?: number; c?: string}> = ({x, y, s = 1, look = [0, 0], open = 1, o = 1, c = '#eaf1ff'}) => <g transform={`translate(${x},${y}) scale(${s},${s * Math.max(0.06, open)})`} opacity={o}><path d="M-100 0Q0 -88 100 0Q0 88 -100 0z" fill={c} stroke="#56648c" strokeWidth={7} /><circle cx={look[0] * 44} cy={look[1] * 18} r={34} fill="#33508c" /><circle cx={look[0] * 44} cy={look[1] * 18} r={16} fill="#0b1020" /><circle cx={look[0] * 44 - 10} cy={look[1] * 18 - 11} r={7} fill="#fff" /></g>;
export const Shield: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#8d97b5'}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0 -150Q70 -112 120 -118V10Q116 110 0 170Q-116 110 -120 10V-118Q-70 -112 0 -150z" fill={c} stroke="#e4e9f5" strokeWidth={9} /><path d="M0 -150V170M-120 -10H120" stroke="#e4e9f5" strokeWidth={6} opacity={0.6} /></g>;
export const Ico: React.FC<{n: number; s?: number; c?: string}> = ({n, s = 1, c = '#fff4e0'}) => <g transform={`scale(${s})`} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
  {n === 1 ? <path d="M0 -36L31 -25V3Q29 28 0 41Q-29 28 -31 3V-25z M0 -36V41" /> : n === 2 ? <Snow x={0} y={0} s={1} c={c} /> : n === 3 ? <><path d="M-42 0Q0 -38 42 0Q0 38 -42 0z" /><circle r={11} fill={c} /></> : n === 4 ? <path d="M-34 -28Q0 -42 34 -28L28 26Q0 46 -28 26zM0 -36V38M-30 -2Q0 10 30 -2" strokeWidth={6} /> : <g stroke="none" fill={c} fontFamily={F.sans} fontWeight={900} textAnchor="middle"><text x={-32} y={13} fontSize={40}>0</text><text x={18} y={13} fontSize={34}>100</text></g>}
</g>;
/** 実物のブレーキペダル（正面）。(x,y)＝床に付く点。press 0〜1＝踏まれて沈む、lit＝赤く灯る */
export const Pedal: React.FC<{n: number; x: number; y: number; s?: number; press?: number; lit?: number; dark?: number}> = ({n, x, y, s = 1, press = 0, lit = 0, dark = 0}) => <g transform={`translate(${x},${y}) scale(${s})`} style={dark ? {filter: `brightness(${1 - 0.75 * dark})`} : undefined}>
  {lit > 0 && <Glow x={0} y={-110} r={200} o={0.55 * lit} color={C.rose} />}<ellipse cy={2} rx={100} ry={13} fill="#000" opacity={0.5} /><rect x={-70} y={-14} width={140} height={14} rx={5} fill="#39415c" />{[-46, 46].map((b) => <circle key={b} cx={b} cy={-7} r={4} fill="#8d97b5" />)}
  {/* 床から斜めに立つ腕とばね */}<path d="M-24 -12L-14 -70H14L24 -12z" fill="#5a6484" /><path d="M-24 -12L-14 -70H-4L-8 -12z" fill="#aab4d0" />{[-34, 34].map((b) => <path key={b} d={`M${b - 9} -14${[0, 1, 2, 3].map((n) => `L${b + (n % 2 ? -9 : 9)} ${-14 - (n + 1) * (12 - 6 * press)}`).join('')}`} stroke="#c9d3e6" strokeWidth={5} fill="none" strokeLinejoin="round" />)}
  <g transform={`translate(0,${28 * press}) scale(1,${1 - 0.1 * press})`}><path d="M-64 -198H64Q76 -198 79 -184L95 -70Q96 -50 78 -50H-78Q-96 -50 -95 -70L-79 -184Q-76 -198 -64 -198z" fill="#59627c" /><path d="M-64 -206H64Q76 -206 79 -192L95 -80Q96 -62 78 -62H-78Q-96 -62 -95 -80L-79 -192Q-76 -206 -64 -206z" fill="#b6bfd8" /><path d="M-58 -194H58Q66 -194 68 -186L81 -86Q82 -74 70 -74H-70Q-82 -74 -81 -86L-68 -186Q-66 -194 -58 -194z" fill={lit > 0.5 ? '#a51d36' : '#5b1c2b'} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-60 - i * 3.2} ${-182 + i * 24}H${60 + i * 3.2}`} stroke="#000" strokeWidth={9} strokeLinecap="round" opacity={0.24} />)}<g transform="translate(0,-134)"><Ico n={[1, 3, 4][n - 1] ?? 1} /></g>
    <circle cx={-74} cy={-200} r={25} fill={C.gold} stroke="#3a2a12" strokeWidth={4} /><text x={-74} y={-189} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={32} fill="#1a1426">{n}</text></g></g>;
/** ペダルの列。1〜n-1 は置いてあり、n が at に落ちてくる */
export const Pedals: React.FC<{t: number; n: number; at: number; x: number; y: number; gap?: number; s?: number}> = ({t, n, at, x, y, gap = 178, s = 1}) => <>{Array.from({length: n}, (_, i) => { const nw = i === n - 1, f = nw ? fall(t, at) : 1, px = x + (i - (n - 1) / 2) * gap; return f <= 0 ? null : <g key={i}><g transform={`translate(0,${-760 * (1 - f) + (nw ? 0 : hit(t, at, 8))})`}><Pedal n={i + 1} x={px} y={y} s={s} lit={nw ? lin(t, at, at + 0.2) : 0} press={nw ? 0.6 * io(t, at, at + 0.5, 0.16) : 0} /></g>{nw && t > at && [-1, 1].map((d) => [0, 1, 2].map((j) => { const q = lin(t, at, at + 0.7); return <circle key={`${d}${j}`} cx={px + d * (70 + (60 + j * 40) * out3(q))} cy={y - 8 - (20 + j * 22) * Math.sin(q * 3)} r={14 - j * 3 + 12 * q} fill="#aab4d0" opacity={0.4 * (1 - q)} />; }))}</g>; })}</>;
/** HeadView に首を足した物（頭と肩が離れて見えないように） */
export const HV: React.FC<React.ComponentProps<typeof HeadView>> = (p) => <><rect x={p.x - 46 * (p.s ?? 1)} y={p.y + 10 * (p.s ?? 1)} width={92 * (p.s ?? 1)} height={60 * (p.s ?? 1)} fill={MAN28} /><HeadView {...p} /></>;
/** 数える「正」の字。n＝引いた画の数（小数可） */
export const Sei: React.FC<{x: number; y: number; s?: number; n: number; c?: string; ghost?: boolean}> = ({x, y, s = 1, n, c = C.rose, ghost = true}) => <g transform={`translate(${x},${y}) scale(${s})`} fill="none" strokeLinecap="round">{['M30 40H270', 'M150 40V268', 'M150 146H246', 'M76 142V268', 'M14 270H286'].map((d, i) => <g key={i}>{ghost && <path d={d} stroke="#1a1426" strokeWidth={10} strokeDasharray="3 20" opacity={0.35} />}{n > i && <path d={d} stroke={c} strokeWidth={26} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, n - i)} />}</g>)}</g>;
/** 男の大きな足（横から）。(x,y)＝つま先の下 */
export const BigFoot: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-450} y={-1200} width={214} height={1200} rx={100} fill={MAN28} /><path d="M-450 -90Q-450 -210 -300 -210Q-190 -205 -120 -170Q0 -150 0 -64Q0 0 -70 0H-380Q-450 0 -450 -70z" fill={MAN28} /><path d="M-446 -36Q-440 0 -380 0H-70Q-10 0 -2 -40z" fill="#94a0ba" /></g>;
/** ブレーキの見出し場面の土台：男の足もとに n 個目のペダルが落ちる。題名は左上。children＝そのブレーキの絵（SVG・男の後ろ） */
export const BrakeStage: React.FC<{t: number; o: number; at: number; until: number; n: number; title: string[]; bg: string; children?: React.ReactNode; front?: React.ReactNode; man?: React.ComponentProps<typeof Person> | object; col?: string}> = ({t, o, at, until, n, title, bg, children, front, man = {}, col}) => <AbsoluteFill><Bg c={bg} /><Cam t={t} a={o} b={until} to={[1.05, -20, -8]}><Svg><g transform={`translate(0,${hit(t, at, 10)})`}><Glow x={1400} y={420} r={620} o={0.3} color="#ffb070" /><Floor />{children}<Person t={t} who="m" x={1400} y={fy(850, 0.92)} s={0.92} look={-0.5} surprise={2.4 * io(t, at, at + 0.5, 0.2)} col={col} {...man} />{front}<Pedals t={t} n={n} at={at} x={1400} y={908} gap={164} s={0.94} /></g></Svg></Cam><Head t={t} at={o + 0.15} no={`防衛ブレーキ ${n}`} title={title} y={130} size={68} x={130} /><Foot from={890} /></AbsoluteFill>;

// ---- 章の扉：踏み出そうとした足が、金の線の手前で止まる ----
const Chap: React.FC<P> = ({o}) => {
  const t = useT(o), u = t - o, f = out3(lin(u, 0.5, 1.5)), bk = out3(lin(u, 2.9, 3.7)), x = 800 + 170 * f - 90 * bk, hold = u > 1.5 && u < 3 ? 1 : 0;
  return <AbsoluteFill><Bg c="radial-gradient(ellipse at 82% 66%, #6b2a34 0%, #1d1226 34%, #070914 72%)" /><Cam t={t} a={o} b={L('03001')} from={[1.1, 40, -20]} to={[1, 0, 0]}><Svg>
    <Glow x={1560} y={690} r={520} o={0.55} color="#ff9a6a" /><Floor y={840} c="#0b0c18" l="#6a4454" />
    <path d="M1070 840L1250 1080H900z" fill={C.gold} opacity={0.18} /><path d={`M1000 838L960 1080`} stroke={C.gold} strokeWidth={16} /><Glow x={990} y={850} r={210} o={0.35 + 0.35 * hold} />
    <Person t={t} who="w" x={1560} y={fy(842, 0.6)} s={0.6} look={-0.5} /><Heart t={t} x={1560} y={644} s={0.36} beat={1.2} />
    <g transform={`translate(${sh(t, 6 * hold)},0)`}><ellipse cx={x - 210} cy={842} rx={270} ry={16} fill="#000" opacity={0.55} /><BigFoot x={x} y={826 - 60 * Math.sin(Math.PI * Math.min(1, f)) - 34 * hold} s={0.98} r={-7 * f + 7 * bk} /></g>
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1030 + i * 34} y={120} width={16} height={720} fill={C.rose} opacity={0.0} />)}</Svg></Cam>
    <div style={{position: 'absolute', left: 860, top: 120, width: 1000}}><Label t={t} at={o + 1.2} y={96} w={1000} size={90} serif align="left" from="right">なぜ踏み込めないのか</Label><Label t={t} at={o + 2.3} y={238} w={1000} size={46} align="left" color={C.key}>大人の男を縛る、3つの防衛ブレーキ</Label></div><Foot from={890} /></AbsoluteFill>;
};

// 01 夜のデートの席が、彼女の目には「取引先とのランチ」に塗り替わる
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), k = K('03001', '「取引先'), p = lin(t, k - 0.3, k + 0.9), b = K('03001', '退屈');
  const day = (x: number, d: number) => <g transform={`translate(${x},0)`}><rect x={-200} y={790} width={400} height={22} rx={8} fill="#7b5a3a" /><rect x={-170} y={770} width={110} height={26} rx={10} fill="#f5f1e8" /><ellipse cx={20} cy={778} rx={74} ry={18} fill="#efe6d8" /><path d="M-34 772Q20 730 74 772z" fill="#d8a25a" /><rect x={118} y={734} width={48} height={56} rx={8} fill="#7fa08a" /><path d={`M142 ${724 - 8 * Math.sin(t * 2 + d)}q10 -14 0 -28`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" /></g>;
  return <AbsoluteFill><Restaurant t={t} px={-0.4} top={770} near={false} front={<><Dish x={730} y={824} /><Dish x={1190} y={824} /><Wine x={560} y={834} t={t} /><Wine x={1360} y={834} t={t} /></>}><Person t={t} who="m" x={600} y={515} arm={0.3} talk={0.6 * io(t, o, k)} /><Person t={t} who="w" x={1320} y={515} look={-0.5} nod={5 * Math.max(0, Math.sin(t * 2))} /></Restaurant>
    <AbsoluteFill style={{clipPath: `polygon(${(1 - p) * 118}% 0, 100% 0, 100% 100%, ${(1 - p) * 118 - 18}% 100%)`}}><Bg c="linear-gradient(#66758c,#3c4759)" /><Svg>
      <rect x={250} y={150} width={1420} height={420} fill="#a9bccd" />{Array.from({length: 11}, (_, i) => <rect key={i} x={250} y={158 + i * 38} width={1420} height={20} fill="#dfe8ee" opacity={0.75} />)}<rect x={250} y={150} width={1420} height={420} fill="none" stroke="#303a4a" strokeWidth={12} />
      <rect x={520} y={86} width={880} height={22} rx={11} fill="#f4fbff" /><Glow x={960} y={96} r={700} o={0.28} color="#dff0ff" />
      <g transform="translate(960,300)"><circle r={96} fill="#fbf6ea" stroke="#303a4a" strokeWidth={9} /><path d={`M0 0L${52 * Math.sin(t * 0.35)} ${-52 * Math.cos(t * 0.35)}M0 0L${76 * Math.sin(t * 1.9)} ${-76 * Math.cos(t * 1.9)}`} stroke="#1a1426" strokeWidth={8} strokeLinecap="round" /></g>
      <Person t={t} who="m" x={600} y={515} arm={0.75} nod={12 * Math.abs(Math.sin(t * 3.2))} talk={0.5} /><Person t={t} who="w" x={1320} y={515} look={-0.5} droop={0.35 + 0.65 * on(t, b)} lid={0.6 * on(t, b)} />
      <path d="M150 804Q960 744 1770 804L1880 1080H40z" fill="#cfd6dd" /><path d="M150 804Q960 744 1770 804L1780 828Q960 768 140 828z" fill="#f4f7f9" />{day(620, 0)}{day(1300, 2)}
      {[830, 1010].map((x, i) => <g key={x} transform={`translate(${x + (i ? -1 : 1) * 30 * on(t, k + 0.6)},786) rotate(${i ? 5 : -5})`}><rect x={-62} y={-34} width={124} height={68} rx={4} fill="#fff" stroke="#8d97b5" strokeWidth={3} /><Tx x={0} y={8} z={24} c="#1a1426">名刺</Tx></g>)}</Svg></AbsoluteFill>
    <Foot from={860} /></AbsoluteFill>;
};

// 02 定規のアップ：踏み込んだ距離は0ミリ
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('03002', '1ミリ'), tr = io(t, o + 0.4, m + 0.6, 0.5);
  return <AbsoluteFill><Bg c="linear-gradient(#1a1d33,#0a0c18)" /><Svg><Glow x={1500} y={560} r={620} o={0.4} /><Floor y={700} c="#12101c" l="#6a5a44" />
    <Person t={t} who="w" x={1690} y={fy(702, 0.8)} s={0.8} look={-0.5} /><Heart t={t} x={1690} y={456} s={0.42} />
    <rect x={740} y={712} width={1130} height={140} rx={8} fill="#e8c67a" /><rect x={740} y={712} width={1130} height={10} fill="#fff0c0" />{Array.from({length: 51}, (_, i) => <line key={i} x1={800 + i * 20} y1={716} x2={800 + i * 20} y2={i % 10 === 0 ? 772 : i % 5 === 0 ? 754 : 740} stroke="#2a1c10" strokeWidth={i % 10 === 0 ? 5 : 3} />)}{[0, 1, 2, 3, 4, 5].map((i) => <Tx key={i} x={800 + i * 200} y={824} z={46} c="#2a1c10">{i}</Tx>)}
    <g transform={`translate(${sh(t, 4 * tr)},${-26 * tr})`}><BigFoot x={798 + 8 * tr} y={704} s={0.72} r={-4 * tr} /></g>
    <path d="M800 610L778 566H822z" fill={C.rose} /><path d="M800 560V500" stroke={C.rose} strokeWidth={8} /></Svg>
    <Telop33 t={t} at={o + 0.7} until={L('03003') + 0.2} fx="ripple" rows={[[['踏み込んだ距離', false]], [['0ミリ', true]]]} x={760} w={840} y={120} size={100} /><Foot from={870} /></AbsoluteFill>;
};

// 03 後生大事に抱えた「3つ目の常識」の石板が、槌で砕ける
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('03003', '叩き壊') + 0.1, h = lin(t, b - 0.9, b - 0.35), sw = fall(t, b, 0.35), q = out3(lin(t, b, b + 1.4)), cx = 940, cy = 560;
  const pcs: [string, number, number, number][] = [['0 0,46 0,52 40,0 46', -190, -80, -34], ['46 0,100 0,100 38,52 40', 230, -130, 40], ['0 46,52 40,40 100,0 100', -210, 170, -50], ['52 40,100 38,100 74,46 70', 300, 40, 66], ['46 70,100 74,100 100,40 100', 170, 210, 30]];
  return <AbsoluteFill><Bg c="radial-gradient(ellipse at 50% 40%, #2c2440, #080a14 70%)" /><Svg><g transform={`translate(${hit(t, b, 16)},${hit(t, b + 0.02, 10)})`}><Lamp x={940} y={120} t={t} s={1.6} cone={760} /><Floor y={860} />
    <Person t={t} who="m" x={600 - 40 * q} y={fy(860, 1)} s={1} arm={0.85 + 0.9 * io(t, b, b + 1.6, 0.3)} lean={9 - 22 * q} nod={12 * (1 - q) * on(t, o + 0.4) - 10 * q} surprise={3 * io(t, b, b + 0.6, 0.2)} />
    {q > 0 && Array.from({length: 14}, (_, i) => <rect key={i} x={cx + Math.cos(i * 2.4) * (60 + 420 * q)} y={cy + Math.sin(i * 1.7) * (40 + 160 * q) + 240 * q * q} width={14 + (i % 4) * 9} height={12 + (i % 3) * 8} fill="#a7a08f" transform={`rotate(${i * 40 + q * 200},${cx},${cy})`} opacity={1 - q * 0.8} />)}
    {q === 0 && <g><rect x={cx - 190} y={cy - 240} width={380} height={480} rx={24} fill="#a7a08f" /><rect x={cx - 168} y={cy - 218} width={336} height={436} rx={14} fill="none" stroke="#6f6858" strokeWidth={7} /><Tx x={cx} y={cy - 110} z={64} c="#3a3428" serif>3つ目の</Tx><Tx x={cx} y={cy + 30} z={124} c="#3a3428" serif>常識</Tx></g>}
    {q > 0 && pcs.map(([pl, dx, dy, r], i) => <g key={i} transform={`translate(${dx * q},${dy * q + 90 * q * q}) rotate(${r * q},${cx},${cy})`} opacity={1 - 0.55 * lin(q, 0.7, 1)}><clipPath id={`tb${i}`}><polygon points={pl.split(',').map((s) => { const [a, c] = s.trim().split(' ').map(Number); return `${cx - 190 + a * 3.8},${cy - 240 + c * 4.8}`; }).join(' ')} /></clipPath><g clipPath={`url(#tb${i})`}><rect x={cx - 190} y={cy - 240} width={380} height={480} rx={24} fill="#a7a08f" /><rect x={cx - 168} y={cy - 218} width={336} height={436} rx={14} fill="none" stroke="#6f6858" strokeWidth={7} /><Tx x={cx} y={cy - 110} z={64} c="#3a3428" serif>3つ目の</Tx><Tx x={cx} y={cy + 30} z={124} c="#3a3428" serif>常識</Tx></g></g>)}
    <g opacity={1 - lin(q, 0, 0.05)} transform={`translate(748,${566 + 4 * Math.sin(t * 2.2)}) rotate(24)`}><rect x={-34} y={-28} width={92} height={56} rx={28} fill={MAN28} stroke="rgba(26,20,38,0.25)" strokeWidth={4} /></g>
    <g transform={`translate(1470,${760 - 90 * h}) rotate(${mix(30, 48, h) - 104 * sw + 26 * q})`} opacity={on(t, b - 1.3, 0.4)}><rect x={-15} y={-430} width={30} height={450} rx={10} fill="#8a5632" /><rect x={-120} y={-510} width={240} height={130} rx={16} fill="#69738f" /><rect x={-120} y={-510} width={240} height={34} rx={14} fill="#aab4d0" /></g></g></Svg><Foot from={880} /></AbsoluteFill>;
};

// 04-05 柵の外で行儀よく立ち止まる男。「プライベート」の札
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('03005'), z = K('03005', 'ズカズカ'), m = K('03005', '大人のマナー'), w = 1 - lin(t, o, o + 1.6);
  return <AbsoluteFill><Bg c="linear-gradient(#0c1430,#22304a 70%)" /><Cam t={t} a={o} b={L('03006')} to={[1.05, -30, -6]}><Svg>
    {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 131) % 430} r={2 + (i % 3)} fill="#fff" opacity={0.35 + 0.3 * Math.sin(t + i)} />)}<circle cx={1000} cy={170} r={54} fill="#f6e6bd" /><Floor y={850} c="#122019" l="#3d5a48" />
    <path d="M1250 400L1530 210L1810 400z" fill="#5b3a30" /><rect x={1290} y={396} width={480} height={454} fill="#8a6a5a" /><rect x={1590} y={470} width={130} height={130} fill="#ffdf9e" /><path d="M1655 470v130M1590 535h130" stroke="#5b3a30" strokeWidth={7} /><Glow x={1655} y={535} r={300} o={0.55} /><rect x={1350} y={560} width={150} height={290} fill="#3b2632" />
    <Person t={t} who="w" x={1560} y={fy(850, 0.8)} s={0.8} look={-0.5} />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M${1010 + i * 74} 868V690l22 -28 22 28V868z`} fill="#f1ece0" />)}<rect x={1000} y={730} width={880} height={18} fill="#d8d0bf" /><rect x={1000} y={806} width={880} height={18} fill="#d8d0bf" />
    <g transform={`rotate(${1.5 * Math.sin(t * 1.4)},1130,590)`}><rect x={1122} y={640} width={14} height={220} fill="#7b5a3a" /><rect x={960} y={568} width={340} height={92} rx={10} fill="#7b2032" stroke={C.gold} strokeWidth={6} /><Tx x={1130} y={630} z={44}>プライベート</Tx></g>
    <Person t={t} who="m" x={560 - 220 * w} y={fy(850, 0.86)} s={0.86} walk={w > 0 ? 1 : 0} talk={t > a ? amp(t) : 0} arm={0.55 * io(t, z, m)} lean={12 * io(t, m, E('03005') + 0.3)} nod={22 * io(t, m, E('03005') + 0.3)} />
    <g opacity={on(t, z)}><path d="M880 852V700" stroke={C.cyan} strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" /></g></Svg></Cam>
    <Bubble t={t} at={a} x={200} y={104} rows={['まだ浅い関係のうちは、', '相手のプライベートにズカズカ', '踏み込まないのが大人のマナーだ']} size={42} think /><Foot from={880} /></AbsoluteFill>;
};

// 06 頭の中：聞きたい話題が次々に×になり、想像の彼女が背を向けて去る
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('03006', '家族'), K('03006', '学生'), K('03006', '元カレ')], n = K('03006', '嫌われる'), g = lin(t, n - 0.2, n + 1.7), HX = 1330, HY = 380;
  return <AbsoluteFill><Bg c="radial-gradient(circle at 70% 36%, #24345e, #080b18 65%)" /><Cam t={t} a={o} b={L('03007')} from={[1, 0, 0]} to={[1.05, -34, 6]}><Svg><g transform={`translate(${sh(t, 2.5 * on(t, n))},0)`}><HV x={HX} y={654} s={1.78} who="m" /></g>
    <clipPath id="h6"><circle cx={HX} cy={387} r={280} /></clipPath><g clipPath="url(#h6)"><rect x={1000} y={90} width={660} height={600} fill={`rgba(140,24,44,${0.5 * on(t, n)})`} /><Glow x={HX} y={250} r={330} o={0.4 * (1 - g)} /><rect x={1000} y={596} width={660} height={100} fill="#0a0d19" /><Person t={t} who="w" x={HX + 118 + 260 * g} y={fy(610, 0.66)} s={0.66} look={g > 0 ? 0.5 : -0.5} walk={g > 0 ? 1 : 0} lean={-6 * io(t, ks[2], n)} />
      {['家族', '学生時代', '元カレ'].map((s, i) => { const q = on(t, ks[i] - 0.15), x = 1212 + (i === 1 ? -26 : 0), y = 240 + i * 118, f = on(t, ks[i] + 0.7, 0.35); return <g key={s} opacity={q} transform={`translate(${x - 60 * (1 - q)},${y}) rotate(${f * (i % 2 ? 7 : -7)})`}><rect x={-104} y={-42} width={208} height={84} rx={12} fill={f > 0.5 ? '#585f74' : '#fbf6ea'} /><Tx x={0} y={16} z={44} c={f > 0.5 ? '#a7adbf' : '#1a1426'}>{s}</Tx><path d="M-84 -34L84 34M84 -34L-84 34" stroke={C.rose} strokeWidth={13} strokeLinecap="round" opacity={f} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - f} /></g>; })}</g></Svg></Cam>
    <Bubble t={t} at={o + 0.1} x={90} y={250} size={44} think side="r" rows={['家族の話とか、学生時代の話、', 'ましてや元カレの話なんて聞いたら、', 'デリカシーがないと思われて', '嫌われるに決まっている']} /><Foot from={860} /></AbsoluteFill>;
};

// 08-09 胸に下げた「大人のマナー」の勲章が裏返る
const S8: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('03008'), b = K('03008', '一番'), r = out3(lin(t, b - 0.7, b + 0.5)), sx = Math.cos(r * Math.PI), front = sx > 0, gy = 'つまらない男';
  return <AbsoluteFill><Bg c={`radial-gradient(ellipse at 32% 40%, ${r > 0.5 ? '#2a2e3d' : '#4a3018'}, #080a14 68%)`} /><Svg><Glow x={620} y={380} r={700} o={0.4 * (1 - 0.8 * r)} /><Floor y={870} />
    <Person t={t} who="m" x={560} y={fy(870, 1.12)} s={1.12} arm={0.9 * (1 - r)} lean={-5 * (1 - r) + 4 * r} droop={0.9 * r} col={r > 0.5 ? GRAY : undefined} />
    <g transform={`rotate(${2.4 * Math.sin(t * 1.5) + hit(t, b + 0.4, 5)},620,-100)`}><g transform="translate(620,650)"><path d="M-40 -90L-120 -330H-60L0 -130L60 -330H120L40 -90z" fill="#8a1c32" opacity={0} /></g></g>
    <g transform={`translate(1340,430) rotate(${3 * Math.sin(t * 1.3)},0,-430)`}><path d="M-150 -460L-56 -190H56L150 -460H76L0 -250L-76 -460z" fill="#8a1c32" /><path d="M-114 -460L-28 -210M114 -460L28 -210" stroke="#d9b36a" strokeWidth={8} />
      <g transform={`scale(${Math.abs(sx) < 0.04 ? 0.04 : Math.abs(sx)},1)`}><circle r={250} fill={front ? '#b98a3a' : '#4c5368'} /><circle r={232} fill={front ? '#f0cd80' : '#7c8296'} /><circle r={200} fill="none" stroke={front ? '#a9772a' : '#565d74'} strokeWidth={8} />{front ? <><Tx x={0} y={-16} z={88} c="#3a2408" serif>大人の</Tx><Tx x={0} y={96} z={88} c="#3a2408" serif>マナー</Tx></> : <><Tx x={0} y={-30} z={62} c="#fff" serif>一番</Tx><Tx x={0} y={56} z={58} c="#fff" serif>{gy}</Tx></>}</g></g></Svg>
    <Telop33 t={t} at={a} until={b - 0.6} fx="join" rows={[[['その無難さ', true], ['こそが', false]]]} x={60} w={1000} y={92} size={80} /><Foot from={870} /></AbsoluteFill>;
};

// 10-11 画面の向こうから拡声器で「踏み込め」。言うのは簡単だ
const S10: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('03010') + 9, e = a, sc = on(t, a - 0.2), dn = on(t, K('03009', '責め') + 0.6, 0.9);
  return <AbsoluteFill><Room t={t} who="m" win={false}><rect x={840} y={170} width={900} height={520} rx={22} fill="#05070f" stroke="#59658a" strokeWidth={12} /><rect x={1200} y={700} width={180} height={120} fill="#2b3147" /><rect x={1080} y={812} width={420} height={18} rx={9} fill="#2b3147" />
      <clipPath id="tv10"><rect x={852} y={182} width={876} height={496} rx={14} /></clipPath><g clipPath="url(#tv10)"><rect x={840} y={170} width={900} height={520} fill={sc > 0 ? '#6d2130' : '#131b30'} opacity={0.4 + 0.6 * sc} />
        <g opacity={1 - sc} transform={`translate(1360,430) rotate(${-82 * dn})`}><rect x={-60} y={-80} width={200} height={160} rx={50} fill={GRAY} /><rect x={-270} y={-72} width={250} height={58} rx={29} fill={GRAY} /><path d="M-40 -6H40M-40 34H40" stroke="#4d5468" strokeWidth={8} strokeLinecap="round" /></g>
        <g opacity={sc}>{[0, 1, 2].map((i) => { const q = (t * 0.9 + i / 3) % 1; return <path key={i} d={`M${1210 - 280 * q} ${440 - 60 - 130 * q}Q${1150 - 330 * q} 440 ${1210 - 280 * q} ${440 + 60 + 130 * q}`} fill="none" stroke="#ffd9a0" strokeWidth={12} strokeLinecap="round" opacity={(1 - q) * 0.9} />; })}<Person t={t} who="m" x={1500} y={430} s={0.95} look={-0.5} col={GRAY} talk={1} arm={1.15} /><path d="M1390 440L1240 372V528L1390 480z" fill="#f3ece0" stroke="#1a1426" strokeWidth={6} /></g></g>
      <Person t={t} who="m" x={500} y={fy(830, 0.95)} s={0.95} lean={-8 * sc * (1 - on(t, e, 1))} droop={0.3 + 0.6 * on(t, e)} arm={0.5 * io(t, a, e)} /></Room>
    <Label t={t} at={a} x={870} w={840} y={206} size={58} color="#fff">「プライベートに踏み込め」</Label><Foot from={880} /></AbsoluteFill>;
};

// 12 2人きりの席 → 男の喉の中へ。言葉の玉がせり上がり、喉でつかえて止まる
const S12: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('03010', '頭では'), w = K('03010', '言葉が'), pt = K('03010', 'ピタッと'), br = K('03010', '息苦し'), wm = E('03010') - 0.6, z = on(t, a - 0.5, 0.9), up = lin(t, w - 0.6, pt), push = t > pt ? 10 * Math.abs(Math.sin((t - pt) * 2.6)) * (1 - on(t, wm)) : 0, by = 850 - 205 * out3(up) - push, X = 700;
  return <AbsoluteFill><Restaurant t={t} px={0.2} top={770} front={<><Dish x={740} y={824} /><Dish x={1200} y={824} /><Wine x={590} y={834} t={t} /><Wine x={1350} y={834} t={t} /></>}><Person t={t} who="m" x={620} y={515} arm={0.2} nod={5 * Math.sin(t * 2)} /><Person t={t} who="w" x={1320} y={515} look={-0.5} /></Restaurant>
    <AbsoluteFill style={{opacity: z, transform: `scale(${mix(0.72, 1 + 0.03 * lin(t, a, L('03011')), z)})`, transformOrigin: '34% 45%'}}><Bg c="radial-gradient(ellipse at 36% 45%, #3a2030, #0b0a16 70%)" /><Svg><Glow x={1480} y={420} r={560} o={0.4} /><Glow x={X} y={640} r={640} o={0.45 * on(t, wm)} color="#ff9a6a" />
      <Person t={t} who="w" x={1500} y={490} s={1.1} look={-0.5} nod={6 * Math.max(0, Math.sin(t * 1.4))} /><g transform={`translate(${sh(t, t > pt ? 2.5 : 0)},${-5 * Math.abs(Math.sin(t * (t > br ? 5 : 1.6)))})`}><rect x={X - 176} y={640} width={352} height={460} rx={70} fill={MAN28} /><HV x={X} y={590} s={1.4} who="m" /><rect x={X - 62} y={590} width={124} height={340} rx={56} fill="#2a1220" /><rect x={X - 62} y={590} width={124} height={340} rx={56} fill="none" stroke="#a3485a" strokeWidth={9} />
        <path d={`M${X - 62} 616q46 20 40 44M${X + 62} 616q-46 20 -40 44`} stroke="#a3485a" strokeWidth={22} fill="none" strokeLinecap="round" opacity={on(t, pt - 0.4)} />
        <g transform={`translate(${X},${by + 40})`} opacity={on(t, w - 0.8)}><circle r={56} fill={C.rose} /><Tx x={0} y={-4} z={34} c="#fff">深い</Tx><Tx x={0} y={34} z={34} c="#fff">話</Tx></g>
        <g opacity={on(t, a)}><Tx x={X} y={356} z={48} c={C.cyan} serif>もっと深い話を</Tx><Tx x={X} y={424} z={48} c={C.cyan} serif>しなきゃ</Tx></g></g>
      {[0, 1, 2].map((i) => <circle key={i} cx={1110 + i * 70} cy={440} r={18} fill={C.white} opacity={(t > pt + 0.3 ? 1 : 0) * (0.35 + 0.4 * Math.sin(t * 2.4 - i))} />)}
      {[0, 1, 2].map((i) => { const q = (t * 0.6 + i / 3) % 1; return t > pt ? <path key={i} d={`M${X + 236 + i * 26} ${250 + q * 170}q-14 26 0 32q14 -6 0 -32z`} fill="#8fd0ff" opacity={0.9 * (1 - q)} /> : null; })}</Svg></AbsoluteFill><Foot from={880} /></AbsoluteFill>;
};

// 13 胸に貼られた3枚の札を、1枚ずつはがす。背すじが戻る
const S13: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('03011', 'トークの才能')].map((k) => k + 0.75), up = ks.filter((k) => t > k).length, u = ks.reduce((s, k) => s + on(t, k), 0);
  return <AbsoluteFill><Bg c="linear-gradient(#16203c,#2b2036)" /><Cam t={t} a={o} b={L('03012')} from={[1.12, 0, -30]} to={[1, 0, 0]}><Svg><City t={t} y={250} h={620} px={Math.sin(t * 0.3)} /><Floor y={870} /><Glow x={960} y={430} r={620} o={0.15 + 0.45 * u} />
    <Person t={t} who="m" x={960} y={fy(870, 1.2)} s={1.2} droop={0.9 * (1 - u)} lean={5 * (1 - u)} arm={0.25 * up} />
    {['トークの才能がない'].map((s, i) => { const f = lin(t, ks[i], ks[i] + 1.5), e = out3(f), W = 60 + s.length * 46, d = i % 2 ? 1 : -1; return <g key={s} transform={`translate(${960 + [-30, 34, -10][i] + d * 560 * e},${560 + i * 108 - 150 * Math.sin(Math.PI * Math.min(1, f * 1.1)) + 330 * f * f}) rotate(${[-6, 5, -3][i] + d * 70 * f})`} opacity={1 - lin(f, 0.75, 1)}><rect x={-W / 2} y={-44} width={W} height={88} rx={6} fill="#efe4c8" /><rect x={-34} y={-58} width={68} height={28} fill="#c9b27a" opacity={0.85} /><Tx x={0} y={17} z={46} c="#3a2430">{s}</Tx><path d={`M${-W / 2 + 16} 0H${W / 2 - 16}`} stroke={C.rose} strokeWidth={11} strokeLinecap="round" opacity={on(t, ks[i] - 0.35, 0.3)} /></g>; })}</Svg></Cam><Foot from={880} /></AbsoluteFill>;
};

// 12 彼女へ踏み出そうとした足もとに、3つのブレーキペダルが降ってくる
const S14: React.FC<P> = ({o}) => {
  const t = useT(o), k = K('03012', '「3つ'), ks = [0, 1, 2].map((i) => k - 0.1 + i * 0.42), w = 1 - lin(t, o, ks[0] - 0.2), z = on(t, ks[2] + 0.3, 1.6), hh = ks.reduce((s, a) => s + hit(t, a, 9), 0);
  return <AbsoluteFill><Bg c="radial-gradient(ellipse at 86% 50%, #6b2a34, #150f20 46%, #070914)" /><AbsoluteFill style={{transform: `scale(${1 + 0.1 * z}) translateY(${-20 * z}px)`, transformOrigin: '50% 90%'}}><Svg><g transform={`translate(0,${hh})`}><Glow x={1690} y={560} r={520} o={0.55} color="#ff9a6a" /><Floor y={850} c="#0b0c18" l="#6a4454" />
    <Person t={t} who="w" x={1690} y={fy(850, 0.86)} s={0.86} look={-0.5} /><Heart t={t} x={1690} y={572} s={0.44} />
    <Person t={t} who="m" x={400 - 200 * w - 40 * on(t, ks[0], 0.4)} y={fy(850, 0.92)} s={0.92} walk={w > 0 ? 1 : 0} arm={0.7 - 0.5 * on(t, ks[0])} lean={6 - 16 * on(t, ks[0], 0.4)} surprise={ks.reduce((s, a) => s + 1.6 * io(t, a, a + 0.28, 0.1), 0)} />
    {ks.map((a, i) => { const f = fall(t, a); return f > 0 ? <g key={i} transform={`translate(0,${-800 * (1 - f)})`}><Pedal n={i + 1} x={740 + i * 260} y={876} s={1.12} lit={lin(t, a, a + 0.2)} /></g> : null; })}</g></Svg></AbsoluteFill>
    <Telop33 t={t} at={ks[2]} until={L('03013') + 0.1} fx="brush" rows={[[['3つの', true]], [['防衛ブレーキ', true]]]} y={150} size={118} /><Foot from={890} /></AbsoluteFill>;
};

// ===== ブレーキ1 =====
const S17: React.FC<P> = ({o}) => {
  const t = useT(o), at = o + 1.0, sw = K('03013', '「減点'), f = on(t, K('03013', '後始末'), 0.8), g = on(t, sw - 0.1);
  return <BrakeStage t={t} o={o} at={at} until={L('03014')} n={1} title={['失敗と後始末が怖い', '「減点回避の罠」']} bg="linear-gradient(#141b34,#251c36)" man={{arm: 0.95 * g, lean: 6 * g, nod: 6 * g}}
    front={g > 0 ? <g opacity={g}><Shield x={1238} y={640} s={0.86 * g} /></g> : null}>
    <g transform={`translate(380,850) rotate(${-13 * f}) scale(${1 - 0.12 * f})`} opacity={1 - 0.45 * f}><rect x={-9} y={-150} width={18} height={150} fill="#7b5a3a" /><rect x={-130} y={-330} width={260} height={190} rx={16} fill={f > 0.5 ? '#7c8296' : C.gold} /><Tx x={0} y={-206} z={92} c="#1a1426">加点</Tx><path d="M-110 -315L110 -155M110 -315L-110 -155" stroke={C.rose} strokeWidth={18} strokeLinecap="round" opacity={f} /></g>
    <g transform={`translate(720,850)`} opacity={0.35 + 0.65 * g}><rect x={-9} y={-150} width={18} height={150} fill="#7b5a3a" /><g transform={`scale(${1 + 0.06 * g * Math.sin(t * 5)})`}><rect x={-160} y={-350} width={320} height={210} rx={16} fill="#8a1c32" stroke="#fff" strokeWidth={7} /><Tx x={0} y={-256} z={52}>減点</Tx><Tx x={0} y={-176} z={70}>0のまま</Tx></g></g></BrakeStage>;
};

// 18 席に着いた瞬間、盾の壁がせり上がって鍵が閉まる
const S18: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('03014', '席に'), g = K('03014', '「守り'), l = K('03014', 'ロック'), sit = out3(lin(t, a - 0.5, a + 0.2)), up = (i: number) => back((t - g + 0.6 - i * 0.22) / 0.5), lk = fall(t, l + 0.05, 0.25);
  return <AbsoluteFill><Restaurant t={t} px={lin(t, o, L('03015')) - 0.6} top={770} warm={1 - 0.35 * on(t, l)} front={<><Dish x={1230} y={824} /><Wine x={1370} y={834} t={t} />{[0, 1, 2].map((i) => t > g - 0.7 + i * 0.22 ? <g key={i} transform={`translate(0,${420 * (1 - up(i)) + hit(t, l + 0.05, 5)})`}><Shield x={[430, 660, 890][i]} y={[700, 720, 700][i]} s={1.02} c={i === 1 ? '#69738f' : '#8d97b5'} /></g> : null)}
      {lk > 0 && <g transform={`translate(660,${715 - 500 * (1 - lk)})`}><path d={`M-34 -28V-66A34 34 0 0 1 34 -66V-28`} stroke={C.gold} strokeWidth={17} fill="none" /><rect x={-70} y={-34} width={140} height={112} rx={16} fill={C.gold} stroke="#3a2a12" strokeWidth={5} /><Tx x={0} y={40} z={50} c="#1a1426">守り</Tx></g>}</>}>
    <Person t={t} who="m" x={620} y={515 - 150 * (1 - sit)} surprise={io(t, a, a + 0.5, 0.2) * -1} arm={0.3} lean={-9 * on(t, g)} nod={8 * on(t, g)} /><Person t={t} who="w" x={1340} y={515} look={-0.5} lean={5 * on(t, g)} /></Restaurant></AbsoluteFill>;
};

// 21 白いままのカレンダーがめくれ続け、丸がつくのは1日だけ
const S21: React.FC<P> = ({o}) => {
  const t = useT(o), a = o + 0.5, r = K('03015', '圧倒的'), N = 5, st = (r - 0.7 - a) / N, i0 = Math.min(N, Math.floor(Math.max(0, t - a) / st)), f = i0 < N ? lin((t - a) / st - i0, 0.35, 1) : 0, q = on(t, r - 0.2, 0.9);
  const page = (mk: boolean) => <><rect width={960} height={640} rx={8} fill="#fbf6ea" /><rect width={960} height={86} fill="#8a1c32" />{['日', '月', '火', '水', '木', '金', '土'].map((d, i) => <Tx key={d} x={96 + i * 128} y={60} z={42} c="#fff">{d}</Tx>)}{Array.from({length: 35}, (_, i) => <rect key={i} x={38 + (i % 7) * 128} y={106 + Math.floor(i / 7) * 104} width={116} height={92} rx={6} fill={mk && i === 26 ? '#ffe2a6' : '#ece4d3'} />)}{mk && <g transform="translate(736,464)"><circle r={74} fill="none" stroke={C.rose} strokeWidth={13} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} transform="rotate(-90)" /><g opacity={q}><Tx x={0} y={-4} z={32} c="#1a1426">2人で</Tx><Tx x={0} y={34} z={32} c="#1a1426">食事</Tx></g></g>}</>;
  return <AbsoluteFill><Bg c="linear-gradient(#1a2438,#10131f)" /><Cam t={t} a={o} b={L('03016')} from={[1, 0, 0]} to={[1.1, -90, -24]}><Svg><Glow x={1240} y={360} r={760} o={0.3} /><Floor y={870} /><g transform="translate(780,150)"><rect x={12} y={16} width={960} height={640} fill="#000" opacity={0.4} />{page(i0 >= N - 0)}{i0 < N && <g transform={`scale(1,${1 - f}) skewX(${-14 * f})`} opacity={1 - 0.3 * f}>{page(false)}</g>}{Array.from({length: 9}, (_, i) => <rect key={i} x={70 + i * 100} y={-24} width={14} height={52} rx={7} fill="#aab4d0" />)}</g>
    <Person t={t} who="m" x={470} y={fy(870, 0.98)} s={0.98} arm={0.5 * io(t, o + 0.6, r) + 1.1 * q} droop={0.7 * io(t, o + 1.4, r - 0.2)} nod={-10 * q} surprise={2 * io(t, r, r + 0.5, 0.2)} /></Svg></Cam><Foot from={880} /></AbsoluteFill>;
};

// 23 行き先の表示板が「加点」から「減点回避」へめくれ、床が地雷原に変わる
const S23: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('03016', '「どうやって距離'), b = K('03016', '「どうやって地雷'), e = K('03016', '切り替わ'), f = lin(t, b - 0.4, b + 0.3), flip = Math.abs(Math.cos(f * Math.PI)), sec = f > 0.5, go = lin(t, a - 0.2, b - 0.6), bk = lin(t, b + 1.4, L('03017')), x = 380 + 230 * go - 270 * bk, tip = bk > 0 ? 1 : 0, ms = [720, 920, 1120, 1320];
  return <AbsoluteFill><Bg c={sec ? 'linear-gradient(#1c1220,#2a0f18)' : 'linear-gradient(#171c36,#2b2036)'} /><Cam t={t} a={o} b={L('03017')} from={[1.05, 20, 0]} to={[1, 0, 0]}><Svg><Glow x={1620} y={520} r={520} o={sec ? 0.2 : 0.6} color="#ff9a6a" /><Floor y={850} c={sec ? '#160a10' : '#0b0c18'} l={sec ? '#8a1c32' : '#6a5a44'} />
    <g transform="translate(960,190)"><path d="M-380 -190V-80M380 -190V-80" stroke="#59658a" strokeWidth={10} /><rect x={-580} y={-86} width={1160} height={176} rx={18} fill="#0a0c16" stroke="#59658a" strokeWidth={9} /><g transform={`scale(1,${Math.max(0.03, flip)})`} opacity={on(t, o + 0.5)}><rect x={-556} y={-64} width={1112} height={132} rx={8} fill={sec ? '#8a1c32' : '#5a4418'} /><Tx x={0} y={24} z={66} c="#fff">{t < a - 0.3 ? '貴重な1回の、進め方' : sec ? '無傷でやり過ごす（減点回避）' : '距離を縮める（加点）'}</Tx></g><rect x={-556} y={-1} width={1112} height={3} fill="#0a0c16" opacity={0.4} /></g>
    {ms.map((mx, i) => { const q = on(t, b + 0.3 + i * 0.16, 0.4), g = io(t, a + i * 0.35, b - 0.2, 0.4); return <g key={i}><g opacity={g}><Tx x={mx + 40} y={800 - 14 * Math.sin(t * 3 + i)} z={92} c={C.cyan}>＋</Tx></g><g opacity={q} transform={`translate(${mx + 60},${852 + 30 * (1 - q)})`}><Glow x={0} y={-20} r={120} o={0.35 + 0.25 * Math.sin(t * 3 + i)} color={C.rose} /><path d="M-62 0Q-56 -40 0 -42Q56 -40 62 0z" fill="#3a4152" stroke="#8d97b5" strokeWidth={5} /><rect x={-15} y={-60} width={30} height={20} rx={6} fill={C.rose} /></g></g>; })}
    <Person t={t} who="w" x={1620} y={fy(850, 0.92)} s={0.92} look={-0.5} droop={0.5 * bk} /><Person t={t} who="m" x={x} y={fy(850, 0.92) - 8 * tip * Math.abs(Math.sin(t * 4))} s={0.92} look={t > e - 1.2 && bk > 0 ? -0.5 : 0.5} walk={go > 0 && go < 1 ? 1 : 0.55 * tip * (bk < 1 ? 1 : 0)} arm={0.4 + 0.9 * io(t, b, b + 1.5, 0.3)} lean={-14 * io(t, b + 0.1, b + 1.5, 0.3)} surprise={3 * io(t, b + 0.2, b + 0.8, 0.2)} /></Svg></Cam><Foot from={880} /></AbsoluteFill>;
};

// 27 麻雀の卓。危ない牌の上で手が震え、結局いつもの安全牌を切り続ける
const S27: React.FC<P> = ({o}) => {
  const t = useT(o), sA = K('03020', '絶対に'), sB = K('03020', '切り続け') + 0.4, safe = (['仕事', '天気', '食べ物', 'カフェ', '仕事'].map((s, i) => [s, mix(sA, sB, i / 4)]) as [string, number][]), hv = K('03020', '無意識'), last = K('03020', '切り続け');
  const hx = (i: number) => 700 + i * 176, tgt = (() => { if (t < hv - 0.2) return 510; const c = safe.filter((s) => t > s[1] - 0.35).length; return c ? hx(Math.min(4, c - 1)) : 690; })(), prev = (() => { if (t < hv - 0.2) return 260; const c = safe.filter((s) => t > s[1] - 0.35).length; return c > 1 ? hx(c - 2) : 510; })(), tm = (() => { if (t < hv - 0.2) return o + 0.2; const c = safe.filter((s) => t > s[1] - 0.35); return c.length ? c[c.length - 1][1] - 0.35 : hv - 0.2; })(), ax = mix(prev, tgt, on(t, tm, 0.4));
  const tile = (s: string, col = '#1d6b4a', dg = false) => <g><rect x={-76} y={-96} width={152} height={210} rx={16} fill="#c9a15a" /><rect x={-76} y={-108} width={152} height={204} rx={16} fill="#fdf8ea" stroke={dg ? C.rose : '#cfc6b0'} strokeWidth={dg ? 9 : 4} />{[...s].map((ch, i) => <Tx key={i} x={0} y={s.length > 2 ? -44 + i * 58 : -14 + i * 74} z={s.length > 2 ? 54 : 68} c={dg ? C.rose : col} serif>{ch}</Tx>)}</g>;
  return <AbsoluteFill><Bg c="linear-gradient(#0d1420,#1c1622)" /><Svg><Lamp x={960} y={60} t={t} s={1.4} cone={800} /><Person t={t} who="w" x={960} y={262} s={0.86} look={-0.5} droop={lin(t, hv, last) * 0.9} lid={0.7 * lin(t, hv, last)} /><path d="M330 430H1590L1860 1080H60z" fill="#7b4a2a" /><path d="M362 452H1558L1800 1080H120z" fill="#1d6b4a" /><ellipse cx={960} cy={640} rx={560} ry={150} fill="#3b9a6c" opacity={0.4} />
    <g transform="translate(510,780)"><Glow x={0} y={0} r={220} o={0.3 + 0.35 * io(t, o, hv + 0.4)} color={C.rose} />{tile('家族', '', true)}</g>
    {safe.map(([s, k], i) => { const q = out3(lin(t, k, k + 0.45)); return <g key={i} transform={`translate(${mix(hx(i), 620 + i * 200, q)},${mix(780, 568, q) - 60 * Math.sin(Math.PI * q) + hit(t, k + 0.42, 4)}) scale(${mix(1, 0.78, q)})`}>{tile(s)}</g>; })}
    <g transform={`translate(${ax + 20 + sh(t, t < hv ? 6 : 1)},${900 - 40 * (t < hv ? 1 : 0) - safe.reduce((v, s) => v + 90 * io(t, s[1] - 0.1, s[1] + 0.45, 0.2), 0)}) rotate(64)`}><rect x={-44} y={-46} width={560} height={92} rx={46} fill={MAN28} stroke="rgba(26,20,38,0.25)" strokeWidth={4} /></g></Svg>
    <Label t={t} at={safe[0][1]} until={L('03021')} x={1330} w={520} y={300} size={62} serif color={C.cyan}>安全牌ばかり</Label><Foot from={900} /></AbsoluteFill>;
};

// 30 その2時間の彼女の心の線：ずっとまっすぐ
const S30: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('03021', '「ゼロ');
  return <AbsoluteFill><Bg c="radial-gradient(ellipse at 60% 40%, #14203a, #05070f 70%)" /><Cam t={t} a={o} b={L('03022')} to={[1.07, -20, 0]}><Svg><Floor y={880} /><Person t={t} who="w" x={400} y={fy(880, 1.15)} s={1.15} droop={0.4} lid={0.4} dim={0.15} /><path d="M478 560C580 640 600 420 700 420" stroke="#8d97b5" strokeWidth={7} fill="none" /><circle cx={470} cy={556} r={17} fill="#8d97b5" /><Monitor t={t} x={700} y={140} w={1080} h={450} level={() => 0.012} label="彼女の感情" note="1ミリも動かない" /></Svg></Cam>
    <Telop33 t={t} at={z} until={L('03022') + 0.15} fx="turn" rows={[[['ゼロ', true], ['リターン', false]]]} x={700} w={1080} y={650} size={124} /><Foot from={890} /></AbsoluteFill>;
};

// 31 窓の外で小躍りする男。店の中で彼女は採点表に最大の減点をつけ、「2回目」を消す
const S31: React.FC<P> = ({o}) => {
  const t = useT(o), g = K('03022', '「何も'), mx = K('03022', '最大'), sc = K('03022', '2回目'), er = K('03022', '静かに'), q = on(t, o + 1.6), ex = lin(t, er, er + 1.3), jm = Math.abs(Math.sin(t * 5.4));
  return <AbsoluteFill><Bg c="linear-gradient(#24161e,#120c14)" /><Svg><clipPath id="w31"><rect x={90} y={100} width={760} height={560} rx={8} /></clipPath><rect x={90} y={100} width={760} height={560} fill="#0a1328" /><g clipPath="url(#w31)"><City t={t} x={90} y={160} w={760} h={450} /><rect x={90} y={612} width={760} height={60} fill="#0d1222" /><Glow x={360} y={420} r={280} o={0.45} /><Person t={t} who="m" x={360 + 60 * Math.sin(t * 1.2)} y={fy(622, 0.44) - 20 * jm} s={0.44} arm={1.2 + 0.65 * jm} walk={0.8} /></g><rect x={90} y={100} width={760} height={560} rx={8} fill="none" stroke="#4a3026" strokeWidth={16} /><path d="M640 100V660" stroke="#4a3026" strokeWidth={9} />
    <Glow x={960} y={250} r={560} o={0.35} /><Person t={t} who="w" x={890} y={500} s={1} arm={0.75 + 0.15 * Math.sin(t * 6) * io(t, g, mx + 0.6) + 0.12 * Math.sin(t * 9) * io(t, er, er + 1.3)} droop={0.5} nod={6} /><path d="M430 780Q900 740 1330 780V1080H430z" fill="#e9ddc9" /><Wine x={620} y={806} t={t} fill={0.3} />
    <g transform={`translate(${1190 + 90 * (1 - q)},110) rotate(1.5)`} opacity={q}><rect x={12} y={14} width={600} height={770} fill="#000" opacity={0.4} /><rect width={600} height={770} rx={6} fill="#fbf6ea" /><Tx x={300} y={84} z={52} c="#1a1426" serif>今日の採点</Tx><path d="M50 116H550M50 250H550M50 500H550" stroke="#b8ab90" strokeWidth={4} /><Tx x={70} y={202} z={46} c="#6a6070" a="start">加点</Tx><Tx x={520} y={202} z={46} c="#6a6070" a="end">なし</Tx><Tx x={70} y={328} z={46} c="#8a1c32" a="start">最大の減点</Tx><g opacity={on(t, g)}><Tx x={300} y={430} z={54} c="#1a1426">何も起きなかった</Tx></g><ellipse cx={300} cy={412} rx={262} ry={62} fill="none" stroke={C.rose} strokeWidth={11} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lin(t, mx, mx + 0.7)} />
      <g opacity={on(t, sc - 0.3)}><g opacity={1 - ex * 0.94}><rect x={150} y={550} width={300} height={150} rx={14} fill="none" stroke="#1a1426" strokeWidth={6} /><Tx x={300} y={650} z={78} c="#1a1426" serif>2回目</Tx></g><g transform={`translate(${180 + 240 * ex + 40 * Math.sin(t * 22) * (ex > 0 && ex < 1 ? 1 : 0)},${626}) rotate(-18)`}><rect x={-52} y={-34} width={104} height={68} rx={10} fill="#fff" stroke="#59658a" strokeWidth={4} /><rect x={-52} y={-34} width={50} height={68} rx={8} fill="#49689c" /></g></g></g></Svg>
    <Bubble t={t} at={K('03022', '「今日は')} until={g + 0.6} x={250} y={110} size={48} tone="gold" rows={['今日はミスなく', '乗り切った']} /><Foot from={880} /></AbsoluteFill>;
};

// ===== ブレーキ2 =====
/** 凍った結晶の柱 */
const Ice: React.FC<{x: number; y: number; h: number; w?: number; o?: number}> = ({x, y, h, w = 60, o = 0.85}) => <g opacity={o}><path d={`M${x - w / 2} ${y}L${x - w * 0.36} ${y - h * 0.72}L${x} ${y - h}L${x + w * 0.4} ${y - h * 0.66}L${x + w / 2} ${y}z`} fill="#9fd0f5" /><path d={`M${x - w * 0.36} ${y - h * 0.72}L${x} ${y - h}L${x + w * 0.02} ${y}H${x - w / 2}z`} fill="#dff2ff" opacity={0.8} /></g>;
// 35 彼女の顔が曇り、沈黙が落ちる。開いた手引きは白紙
const S35: React.FC<P> = ({o}) => {
  const t = useT(o), c = K('03017', '曇った'), s = K('03017', '気まずい'), h = K('03017', '「踏み込んだ') + 0.2, w = K('03017', 'どう立て直せば'), q = on(t, c - 0.2, 1), pg = lin(t, w, w + 2.6);
  return <AbsoluteFill><Bg c={`radial-gradient(ellipse at 70% 40%, ${q > 0.5 ? '#26304a' : '#5a3524'}, #0c0a14 72%)`} /><Cam t={t} a={o} b={L('03018')} from={[1, 0, 0]} to={[1.07, -20, -14]}><Svg><Lamp x={1420} y={80} t={t} s={1.2} on={1 - 0.75 * q} cone={760} /><Person t={t} who="m" x={440} y={470} s={1.18} arm={0.45} lean={8 * io(t, h - 0.3, c, 0.4) - 8 * q} nod={14 * on(t, w)} surprise={2.4 * io(t, c, c + 0.6, 0.2)} /><Person t={t} who="w" x={1440} y={470} s={1.18} look={-0.5} droop={q} dim={0.45 * q} />
    <g opacity={q} transform={`translate(${1420 + 10 * Math.sin(t)},${216 - 40 * (1 - q)})`}><path d="M-190 60Q-250 50 -240 -4Q-220 -50 -160 -40Q-130 -110 -40 -96Q30 -140 96 -80Q180 -90 196 -20Q244 0 220 50Q210 66 180 62z" fill="#69738f" /><path d="M-190 60Q-250 50 -240 -4Q-100 40 220 50Q210 66 180 62z" fill="#4b546e" />{Array.from({length: 7}, (_, i) => { const y = (t * 1.3 + i * 0.37) % 1; return <rect key={i} x={-170 + i * 56} y={70 + y * 60} width={6} height={26} rx={3} fill="#8fb4ff" opacity={0.7 * (1 - y)} />; })}</g>
    <path d="M40 800Q960 716 1880 800L1920 1080H0z" fill={q > 0.5 ? '#a9a6ac' : '#e9ddc9'} />
    {[0, 1, 2].map((i) => { const k = s + i * 0.35, f = fall(t, k + 0.3, 0.3); return f > 0 ? <g key={i} transform={`translate(0,${-700 * (1 - f) + hit(t, k + 0.3, 6)})`}><circle cx={820 + i * 130} cy={726}  r={46} fill="#59658a" stroke="#c3cce2" strokeWidth={6} /></g> : null; })}
    <g opacity={on(t, w - 0.3)} transform={`translate(560,${846 - 40 * on(t, w - 0.3)})`}><path d="M-250 40L-220 -90Q-110 -120 0 -84Q110 -120 220 -90L250 40Q120 10 0 44Q-120 10 -250 40z" fill="#fffdf5" stroke="#7b5a3a" strokeWidth={9} /><path d="M0 -84V44" stroke="#b8ab90" strokeWidth={5} /><Tx x={-116} y={-34} z={40} c="#5a4a3a">立て直す</Tx><Tx x={-122} y={14} z={40} c="#5a4a3a">方法</Tx><Tx x={122} y={0} z={52} c="#b03048">白紙</Tx><path d={`M0 44Q${110 * Math.cos(pg * 9.4)} 10 ${240 * Math.cos(pg * 9.4)} 34L${212 * Math.cos(pg * 9.4)} -92Q${100 * Math.cos(pg * 9.4)} -120 0 -84z`} fill="#efe8d8" stroke="#b8ab90" strokeWidth={3} opacity={pg < 1 ? 1 : 0} /></g></Svg></Cam>
   <Foot from={890} /></AbsoluteFill>;
};

// 36-37 バーのカウンター。軽い話なら、すべっても1秒で次の皿
const S36: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('03018'), w = K('03018', 'スベって'), m = K('03018', '1秒'), s1 = K('03018', '流せる'), sl = on(t, m + 0.3, 0.9);
  return <AbsoluteFill><Bar t={t} px={lin(t, o, L('03019')) - 0.5} top={740} front={<><Dish x={mix(560, 1080, sl)} y={786} s={1.1} /><Wine x={480} y={792} t={t} /><Wine x={1500} y={792} t={t} /></>}><Person t={t} who="m" x={620} y={478} s={0.98} talk={0.6 * io(t, a, w, 0.2) + (t > m && t < s1 ? amp(t) : 0)} arm={0.35 + 0.55 * io(t, m, s1 + 0.6)} surprise={1.6 * io(t, w + 0.3, w + 0.8, 0.2)} /><Person t={t} who="w" x={1320} y={478} s={0.98} look={-0.5} talk={t > w && t < m ? amp(t) : 0} nod={9 * Math.max(0, Math.sin(t * 5)) * io(t, w, m) + 8 * io(t, m + 0.6, s1 + 1)} /></Bar>
    <Svg>{['食べ物'].map((s) => { const k = K('03018', '食べ物'), q = lin(t, k, k + 1.1); return q > 0 && q < 1 ? <g key={s} transform={`translate(${720 + 480 * q},${420 - 110 * Math.sin(Math.PI * q)})`} opacity={io(t, k, k + 1.1, 0.2)}><rect x={-94} y={-42} width={188} height={84} rx={42} fill="#fbf6ea" /><Tx x={0} y={16} z={44} c="#1a1426">{s}</Tx></g> : null; })}
      <g opacity={on(t, s1 - 0.4)} transform={`translate(960,470) scale(${0.7 + 0.3 * back((t - s1 + 0.4) / 0.5)})`}><rect x={-16} y={-146} width={32} height={34} rx={6} fill="#aab4d0" /><circle r={112} fill="#fbf6ea" stroke="#aab4d0" strokeWidth={14} /><path d={`M0 0V-84`} stroke={C.rose} strokeWidth={9} strokeLinecap="round" transform={`rotate(${360 * lin(t, s1 - 0.3, s1 + 0.7)})`} /><Tx x={0} y={70} z={54} c="#1a1426">1秒</Tx></g></Svg>
    <Foot from={860} /></AbsoluteFill>;
};

// 40 食卓が彼女の側から凍りついていく（真上に近い寄り）
const S40: React.FC<P> = ({o}) => {
  const t = useT(o), a = o + 0.5, h = K('03019', '重くなった'), R = 1700 * out3(lin(t, a, h + 0.6)), dn = on(t, h, 0.6);
  const set = (ice: boolean) => <><rect y={400} width={1920} height={680} fill={ice ? '#8fc0e6' : '#e6d7be'} />{ice && Array.from({length: 16}, (_, i) => <path key={i} d={`M${(i * 397) % 1900} ${430 + (i * 151) % 480}l${60 - (i * 37) % 120} ${50 + (i * 23) % 60}l${40 + (i * 13) % 40} ${-30 + (i * 17) % 80}`} stroke="#e8f6ff" strokeWidth={5} fill="none" opacity={0.8} />)}{[[560, 700], [1240, 640]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><ellipse rx={210} ry={96} fill={ice ? '#d3ecff' : '#fffaf0'} /><ellipse rx={150} ry={64} fill={ice ? '#a9d6f7' : '#ddd0ba'} /><path d="M-90 0C-80 -60 70 -64 92 0C70 34 -70 34 -90 0z" fill={ice ? '#5f7fae' : '#9c4a2c'} /></g>)}<g transform="translate(900,560)"><rect x={-26} y={-40} width={52} height={120} rx={10} fill={ice ? '#cfe9ff' : '#f1e3c8'} />{ice ? <path d={`M0 -48q${14 * Math.sin(t * 3)} -36 0 -74`} stroke="#c9d3e6" strokeWidth={7} fill="none" opacity={0.6} /> : <><Glow x={0} y={-80} r={230} o={0.7} /><path d={`M0 ${-128 + 6 * Math.sin(t * 11)}C28 -84 24 -46 0 -42C-24 -46 -28 -84 0 ${-128 + 6 * Math.sin(t * 11)}z`} fill="#ffc45e" /></>}</g></>;
  return <AbsoluteFill><Bg c="linear-gradient(#2a1a22,#141526)" /><Cam t={t} a={o} b={L('03020')} from={[1.02, 0, 0]} to={[1.1, 0, -20]}><Svg><g transform={`translate(0,${16 * dn + hit(t, h + 0.1, 12)})`}><Person t={t} who="w" x={1560} y={206} s={1.1} look={-0.5} droop={on(t, o + 0.3)} dim={0.3 + 0.2 * dn} />{set(false)}<clipPath id="fz40"><circle cx={1620} cy={430} r={R} /></clipPath><g clipPath="url(#fz40)">{set(true)}{Array.from({length: 13}, (_, i) => <Ice key={i} x={60 + i * 152} y={420} h={(60 + (i * 53) % 110) * lin(R, 1500 - i * 105, 1700 - i * 90)} w={90} />)}</g>
    {Array.from({length: 7}, (_, i) => <Snow key={i} x={200 + i * 240} y={(120 + i * 83 + t * 60) % 520 + 60} s={0.6} r={t * 30 + i * 20} o={0.7 * dn} />)}</g></Svg></Cam>
    <AbsoluteFill style={{background: `linear-gradient(rgba(4,8,22,${0.75 * dn}), rgba(4,8,22,${0.15 * dn}) 60%)`, mixBlendMode: 'multiply'}} /><Label t={t} at={K('03019', '自分の手')} x={100} w={1050} y={150} size={92} serif color={C.white}>自分の手に負えない</Label><Foot from={830} /></AbsoluteFill>;
};

// ===== ブレーキ3 =====
const S45: React.FC<P> = ({o}) => {
  const t = useT(o), at = o + 0.9, g = K('03023', '「おじさん');
  return <BrakeStage t={t} o={o} at={at} until={L('03024')} n={2} title={['真面目さゆえの', '「おじさん加害者意識」']} bg="linear-gradient(#241a30,#30161f)" man={{droop: 0.8 * on(t, g), lean: 5 * on(t, g), arm: 0.15}}>
    {([[270, 540, 0.85], [560, 470, 1], [850, 560, 0.8], [400, 720, 0.75], [720, 720, 0.9], [1120, 430, 0.6], [1730, 340, 0.75], [1760, 600, 0.65]] as const).map(([x, y, s], i) => { const q = on(t, g - 0.7 + i * 0.14, 0.5); return <Eye key={i} x={x} y={y} s={s} open={q * (((t + i * 0.7) % 3.1) < 0.14 ? 0.1 : 1)} o={q} look={[Math.max(-1, Math.min(1, (1400 - x) / 400)), Math.max(-1, Math.min(1, (420 - y) / 250))]} />; })}</BrakeStage>;
};

// 46 軽い男には矢が跳ね返り、真面目な男には深く刺さる
const S46: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('03024', '今の時代') + 0.4, b = K('03024', '誠実さ'), f1 = lin(t, a - 0.4, a), f2 = lin(t, b - 0.5, b - 0.15), dp = on(t, b - 0.15, 1.2), q1 = lin(t, a, a + 1);
  const arr = <g><path d="M-230 0H-20" stroke="#d8d0bf" strokeWidth={13} strokeLinecap="round" /><path d="M10 0L-44 -26V26z" fill={C.rose} /><path d="M-230 0l-40 -28M-230 0l-40 28M-206 0l-40 -28M-206 0l-40 28" stroke="#8fb4ff" strokeWidth={9} strokeLinecap="round" /></g>;
  return <AbsoluteFill><Bg c="linear-gradient(90deg,#1c2436 50%,#321a26 50%)" /><Svg><Floor y={860} /><rect x={956} width={8} height={860} fill={C.gold} opacity={0.6} /><Glow x={1500} y={480} r={480} o={0.3} color="#ff8a6a" />
    <Person t={t} who="m" x={600} y={fy(860, 1)} s={1} look={-0.5} col={GRAY} lean={-8} arm={0.5 + 0.3 * Math.sin(t * 3)} nod={6 * Math.sin(t * 4)} /><Person t={t} who="m" x={1560 + 24 * dp} y={fy(860, 1)} s={1} look={-0.5} nod={18 * dp} lean={7 * dp} droop={0.8 * dp} surprise={3 * io(t, b - 0.15, b + 0.4, 0.2)} />
    <g opacity={dp}><Heart t={t} x={1560 + 24 * dp} y={570} s={0.62} /></g>
    {f1 > 0 && <g transform={`translate(${mix(-100, 530, f1) - 260 * out3(q1)},${590 + 190 * q1 * q1 - 160 * Math.sin(Math.PI * q1) * (q1 > 0 ? 1 : 0)}) rotate(${-170 * q1})`} opacity={1 - lin(q1, 0.7, 1)}>{arr}</g>}
    {f2 > 0 && <g transform={`translate(${mix(1000, 1494, f2) + 76 * dp},${570}) rotate(${hit(t, b - 0.15, 5)})`} opacity={lin(f2, 0, 0.1)}>{arr}</g>}</Svg>
    <Label t={t} at={o + 0.5} x={60} w={840} y={150} size={58} serif color="#b8bfd0">軽い男</Label><Label t={t} at={a} x={1010} w={860} y={150} size={58} serif color={C.cyan}>真面目で誠実な男</Label><Foot from={880} /></AbsoluteFill>;
};

// 47 職場。口に出そうとした3つの問いに、赤い判が落ちる
const S47: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('03025', '「彼氏'), K('03025', '「親と')], h = K('03025', 'ハラスメント'), hf = fall(t, h + 0.1, 0.25);
  return <AbsoluteFill><Bg c="linear-gradient(#5b6a80,#2c3646)" /><Cam t={t} a={o} b={L('03026')} from={[1.06, 0, 0]} to={[1, 0, 0]}><Svg><g transform={`translate(0,${hit(t, h + 0.1, 12)})`}>{[0, 1, 2].map((i) => <g key={i}><rect x={470 + i * 480} y={90} width={380} height={20} rx={10} fill="#f4fbff" /><Glow x={660 + i * 480} y={100} r={330} o={0.25} color="#dff0ff" /></g>)}<rect x={110} y={180} width={360} height={300} fill="#8fa3b8" /><path d="M110 260H470M110 340H470M110 420H470" stroke="#6b7f95" strokeWidth={6} />{Array.from({length: 15}, (_, i) => <rect key={i} x={126 + (i % 8) * 42} y={196 + Math.floor(i / 5) * 80} width={26} height={60} fill={['#7b2032', '#2f6a58', '#4a5a8a', '#b98a3a'][i % 4]} opacity={0.75} />)}<Floor y={850} c="#28303e" l="#6b7f95" />
    <Person t={t} who="w" x={1530} y={fy(850, 0.95)} s={0.95} look={0.5} arm={0.75 + 0.05 * Math.sin(t * 9)} lean={5} /><rect x={1360} y={700} width={520} height={22} fill="#c9b79a" /><rect x={1390} y={722} width={18} height={140} fill="#8a7a62" /><rect x={1840} y={722} width={18} height={140} fill="#8a7a62" /><path d="M1690 540h20l36 150h-24z" fill="#1a2130" /><rect x={1666} y={686} width={100} height={14} fill="#1a2130" /><Glow x={1660} y={610} r={150} o={0.35} color="#8fb4ff" />
    <Person t={t} who="m" x={620} y={fy(850, 0.98)} s={0.98} arm={0.5 * io(t, ks[0], h)} talk={0.6 * io(t, ks[0], h - 0.3)} lean={5 * io(t, ks[0], h) - 9 * on(t, h + 0.1, 0.3)} droop={0.7 * on(t, h + 0.4)} surprise={3 * io(t, h + 0.1, h + 0.6, 0.2)} />
    {hf > 0 && <g transform={`translate(1070,${330 - 500 * (1 - hf)}) rotate(-7) scale(0.8)`} opacity={hf}><rect x={-440} y={-112} width={880} height={224} rx={22} fill="#fbf0ee" stroke={C.rose} strokeWidth={18} /><rect x={-414} y={-86} width={828} height={172} rx={12} fill="none" stroke={C.rose} strokeWidth={6} /><Tx x={0} y={42} z={118} c="#d01c38">ハラスメント</Tx></g>}</g></Svg></Cam>
    {(['彼氏いるの？', '親と仲いいの？'] as const).map((s, i) => <Bubble key={s} t={t} at={ks[i]} until={h + 0.15} x={[730, 770, 750][i]} y={[130, 270, 332][i]} size={50} think rows={[s]} />)}<Foot from={870} /></AbsoluteFill>;
};

// 48 画面だらけの壁から、冷たい言葉と視線を浴びて縮む男
const S48: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('03026', 'キモい'), K('03026', 'デリカシー'), K('03026', '冷たい視線')], c = K('03026', '冷たい視線'), d = K('03026', '毎日'), q = on(t, c - 0.3), sk = ks.reduce((v, k) => v + 0.22 * on(t, k), 0) + 0.3 * on(t, d);
  const scr: [number, number, number, number, string, number][] = [[90, 130, 460, 260, 'キモい', 0], [1330, 130, 500, 260, 'デリカシーがない', 1], [640, 106, 600, 250, '', -1], [70, 450, 330, 330, '', -1], [1500, 460, 340, 320, '', -1], [440, 450, 150, 260, '', -2], [1310, 470, 150, 260, '', -2]];
  return <AbsoluteFill><Bg c="linear-gradient(#060a16,#0d1426)" /><Cam t={t} a={o} b={L('03027')} from={[1.04, 0, 6]} to={[1, 0, 0]}><Svg><Floor y={860} c="#070a14" l="#33456b" />{scr.map(([x, y, w, h, s, i], j) => { const k = i >= 0 ? on(t, ks[i] - 0.1, 0.4) : on(t, o + 0.3 + j * 0.2), cy = y + h / 2 + (i >= 0 ? -30 : 0); return <g key={j}><path d={`M${x + 20} ${y + h}L900 700H1020L${x + w - 20} ${y + h}z`} fill="#8fb4ff" opacity={0.07 * k * (1 + q)} /><rect x={x} y={y} width={w} height={h} rx={i === -2 ? 24 : 14} fill={k > 0.3 ? '#1b3560' : '#0a1122'} stroke="#59658a" strokeWidth={9} />{i >= 0 && <g opacity={k * (1 - q)}><Tx x={x + w / 2} y={y + h / 2 + 28} z={s.length > 4 ? 58 : 100} c="#eaf1ff">{s}</Tx></g>}{i < 0 && <g opacity={k * (1 - q)}>{[0, 1, 2, 3].map((n) => <rect key={n} x={x + 22} y={y + 34 + n * (h - 60) / 4} width={(w - 44) * (0.6 + 0.4 * Math.abs(Math.sin(n * 2 + j)))} height={14} rx={7} fill="#7fa2e8" opacity={0.6} />)}</g>}<Eye x={x + w / 2} y={cy + (i >= 0 ? 30 : 0)} s={Math.min(w, h * 1.3) / 260} open={q * (((t + j) % 2.9) < 0.12 ? 0.1 : 1)} o={q} look={[Math.max(-1, Math.min(1, (960 - x - w / 2) / 300)), 1]} /></g>; })}
    <g opacity={io(t, K('03026', '年上'), ks[2] - 0.1, 0.4)}><rect x={646} y={112} width={588} height={238} rx={10} fill="#1b3560" /><rect x={646} y={320} width={588} height={30} fill="#0f2242" /><Person t={t} who="w" x={1110} y={fy(322, 0.33)} s={0.33} look={-0.5} col="#c3cce2" lean={-7 * on(t, K('03026', '踏み込む'))} /><Person t={t} who="m" x={mix(730, 990, lin(t, K('03026', '踏み込む') - 0.6, ks[0] + 0.8))} y={fy(322, 0.33)} s={0.33} col={GRAY} walk={t > K('03026', '踏み込む') - 0.6 && t < ks[0] + 0.8 ? 1.3 : 0} lean={8} arm={0.8} /></g>
    <Person t={t} who="m" x={960} y={fy(860, 0.86 - 0.12 * sk)} s={0.86 - 0.12 * sk} look={t % 2.4 < 1.2 ? 0.5 : -0.5} droop={Math.min(1, sk * 1.1)} lean={7 * sk} dim={0.25 * sk} surprise={ks.reduce((v, k) => v + 1.6 * io(t, k, k + 0.4, 0.15), 0)} /></Svg></Cam>
    <Foot from={880} /></AbsoluteFill>;
};

// 51 頭の中の誤変換機：「知りたい」を入れると「土足の加害」が出てくる
const S51: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('03027', '「プライベート'), b = K('03027', '土足'), e = K('03027', '誤変換'), i1 = lin(t, o + 0.5, a + 0.4), ot = lin(t, b - 0.6, b + 1.3), run = io(t, a - 0.2, e + 1), gear = (x: number, y: number, r: number, d: number, n = 9) => <g transform={`translate(${x},${y}) rotate(${d * t * 80})`}>{Array.from({length: n}, (_, i) => <rect key={i} x={-r * 0.16} y={-r * 1.2} width={r * 0.32} height={r * 0.4} fill="#aab4d0" transform={`rotate(${360 / n * i})`} />)}<circle r={r} fill="#8d97b5" /><circle r={r * 0.36} fill="#2b3147" /></g>;
  return <AbsoluteFill><Bg c="linear-gradient(#1c1630,#0c0b18)" /><Cam t={t} a={o} b={L('03028')} to={[1.05, -20, 0]}><Svg><Glow x={960} y={420} r={620} o={0.3} color="#ff7a5a" /><rect y={690} width={1920} height={56} fill="#2b3147" /><rect y={684} width={1920} height={12} fill="#59658a" />{Array.from({length: 18}, (_, i) => <circle key={i} cx={((i * 120 + t * 90) % 2160) - 100} cy={720} r={17} fill="#59658a" />)}
    {i1 < 1 && <g transform={`translate(${mix(80, 800, i1)},600)`}><rect x={-190} y={-86} width={380} height={166} rx={16} fill="#fff4d4" stroke={C.gold} strokeWidth={7} /><Tx x={0} y={-14} z={44} c="#3a2408">深く知りたい</Tx><Tx x={0} y={48} z={44} c="#a9772a">＝ 誠意</Tx></g>}
    {ot > 0 && <g transform={`translate(${mix(1080, 1600, out3(ot))},578)`}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-210 - i * 70} cy={104} rx={26} ry={9} fill="#5b3a22" opacity={0.8 * lin(ot, 0.3 + i * 0.12, 0.5 + i * 0.12)} />)}<rect x={-230} y={-120} width={460} height={224} rx={16} fill="#4a1420" stroke={C.rose} strokeWidth={8} /><Tx x={0} y={-52} z={42} c="#ffd3d8">プライベートを聞く</Tx><Tx x={0} y={16} z={46}>＝ 土足で荒らす</Tx><Tx x={0} y={78} z={46}>加害行為</Tx></g>}
    <g transform={`translate(${sh(t, 4 * run)},${sh(t + 3, 2 * run)})`}><path d="M660 690V250Q660 190 720 190H1200Q1260 190 1260 250V690z" fill="#3a4160" stroke="#8d97b5" strokeWidth={9} /><rect x={650} y={480} width={34} height={206} fill="#0a0c16" /><rect x={1236} y={440} width={34} height={246} fill="#0a0c16" /><rect x={720} y={230} width={480} height={100} rx={12} fill="#0a0c16" /><Tx x={960} y={300} z={56} c={run > 0.4 ? '#ff9a8a' : '#8fe0b8'}>真面目な脳</Tx><clipPath id="gr51"><rect x={730} y={360} width={460} height={270} rx={14} /></clipPath><rect x={730} y={360} width={460} height={270} rx={14} fill="#151a2e" /><g clipPath="url(#gr51)">{gear(850, 500, 84, 1)}{gear(1024, 470, 62, -1.35, 8)}{gear(1130, 584, 66, 1.3, 8)}</g><rect x={730} y={360} width={460} height={270} rx={14} fill="none" stroke="#59658a" strokeWidth={7} /><circle cx={960} cy={164} r={26} fill={run > 0.4 ? C.rose : '#59658a'} /><Glow x={960} y={160} r={190} o={0.6 * run} color={C.rose} />{run > 0 && [0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <circle key={i} cx={1170 + 40 * q + i * 8} cy={186 - 90 * q} r={16 + 26 * q} fill="#8d97b5" opacity={0.35 * (1 - q) * run} />; })}</g></Svg></Cam>
    <Telop33 t={t} at={e - 0.1} until={L('03028') + 0.15} fx="cut" rows={[[['誤変換', true]]]} x={60} w={600} y={300} size={136} /><Foot from={800} /></AbsoluteFill>;
};

// 55 積み上げた長所が、そのまま重りになってブレーキペダルを踏み抜く
const S55: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('03028', '優しさ'), K('03028', '高い')], b = K('03028', '一番強力'), pr = ks.reduce((v, k) => v + on(t, k + 0.1, 0.2) / 2, 0), w = ['優しさ', 'コンプライアンス意識'], X = 620;
  return <AbsoluteFill><Bg c="radial-gradient(ellipse at 84% 40%, #5a2434, #120d1c 50%, #070914)" /><Cam t={t} a={o} b={E('03028') + 0.9} from={[1, 0, 0]} to={[1.05, -16, 0]}><Svg><g transform={`translate(0,${ks.reduce((v, k) => v + hit(t, k + 0.1, 9), 0)})`}><Glow x={1650} y={520} r={460} o={0.55} color="#ff9a6a" /><Floor y={860} c="#0b0c18" l="#6a4454" /><Person t={t} who="w" x={1690} y={fy(860, 0.84)} s={0.84} look={-0.5} /><Heart t={t} x={1690} y={584} s={0.42} />
    <Person t={t} who="m" x={1190 + 26 * Math.max(0, Math.sin(t * 2.2)) * (1 - on(t, b))} y={fy(860, 0.92)} s={0.92} arm={0.95 - 0.4 * on(t, b)} lean={12 * (1 - on(t, b)) + 2} droop={0.8 * on(t, b)} /><path d={`M${X + 110} 838Q900 ${880 - 60 * Math.abs(Math.sin(t * 2.2))} 1172 838`} stroke="#8d97b5" strokeWidth={15} fill="none" strokeDasharray="26 9" strokeLinecap="round" /><circle cx={1184} cy={836} r={32} fill="none" stroke="#8d97b5" strokeWidth={13} />
    <Pedal n={2} x={X} y={884} s={1.55} press={pr} lit={pr} />
    {ks.map((k, i) => { const f = fall(t, k + 0.1, 0.35), W = [330, 620][i], yy = 560 - i * 112 + 40 * pr; return f > 0 ? <g key={i} transform={`translate(${X},${yy - 600 * (1 - f)})`}><rect x={-W / 2} y={-8} width={W} height={112} rx={14} fill="#8a6428" /><rect x={-W / 2} y={-8} width={W} height={98} rx={14} fill={C.gold} /><rect x={-W / 2 + 10} y={0} width={W - 20} height={10} rx={5} fill="#fff0c0" opacity={0.8} /><Tx x={0} y={60} z={54} c="#2a1a06">{w[i]}</Tx></g> : null; })}</g></Svg></Cam>
    <Telop33 t={t} at={b} until={E('03028') + 0.5} fx="dial" rows={[[['長所が', false], ['ブレーキになる', true]]]} x={900} w={980} y={130} size={82} /><Foot from={890} /></AbsoluteFill>;
};
export const SCENES: Scene[] = [{from: 'chap', comp: Chap}, {from: '03001', comp: S1}, {from: '03002', comp: S2}, {from: '03003', comp: S3}, {from: '03004', comp: S4, in: 'slide'}, {from: '03006', comp: S6}, {from: '03007', comp: S8}, {from: '03009', comp: S10}, {from: '03010', comp: S12}, {from: '03011', comp: S13}, {from: '03012', comp: S14}, {from: '03013', comp: S17}, {from: '03014', comp: S18}, {from: '03015', comp: S21}, {from: '03016', comp: S23}, {from: '03017', comp: S35}, {from: '03018', comp: S36}, {from: '03019', comp: S40}, {from: '03020', comp: S27}, {from: '03021', comp: S30, in: 'up'}, {from: '03022', comp: S31}, {from: '03023', comp: S45}, {from: '03024', comp: S46}, {from: '03025', comp: S47}, {from: '03026', comp: S48}, {from: '03027', comp: S51}, {from: '03028', comp: S55}];
