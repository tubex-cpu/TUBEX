// 第2章（chap〜tail）：同じ2時間なのに採点シートが違う。男の画面は波が動き、女の画面は一本線のまま → アンケート地獄 → 3つの危険信号 → 本丸へ
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter33';
import {C, F, Cam, Label, P, Telop33, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bar, Bed, Bubble, City, Foot, Glow, GOLDMAN, GRAY, Head, Heart, Lamp, Mask, Monitor, Person, Restaurant, Room, Street, Svg, Wine, Dish, Candle} from '../kit';
import {Clock, Masked, Tx, on} from './S01';
import * as Ev from './S05c';

const {L, E, K, amp} = clock(2);
const wave = (t: number) => 0.55 + 0.12 * Math.sin(t * 1.3);
/** 文字の後ろだけを落とす、縁のない影 */
const Shade: React.FC<{x: number; y: number; w: number; h: number; o: number}> = ({x, y, w, h, o}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, background: 'radial-gradient(ellipse closest-side, rgba(5,6,14,0.94) 55%, rgba(5,6,14,0))'}} />;
const Hana: React.FC<{x: number; y: number; s?: number; k: number}> = ({x, y, s = 1, k}) => <g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke="#d8223c" strokeLinecap="round" strokeWidth={11} opacity={k > 0 ? 1 : 0}><path d="M0 0C14 -20 34 -2 20 20C2 44 -38 24 -32 -10C-24 -50 40 -56 54 -8C64 40 10 70 -32 56" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, k * 1.6)} /><path d={Array.from({length: 9}, (_, i) => { const a = i * Math.PI * 2 / 9 - 1.2, b = a + Math.PI * 2 / 9, m = (a + b) / 2; return `${i ? '' : `M${76 * Math.cos(a)} ${76 * Math.sin(a)}`}Q${122 * Math.cos(m)} ${122 * Math.sin(m)} ${76 * Math.cos(b)} ${76 * Math.sin(b)}`; }).join('')} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(k, 0.5, 1)} opacity={k > 0.5 ? 1 : 0} /></g>;
const Paper: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; col?: string; rot?: number}> = ({x, y, w, h, children, col = C.gold, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot},${w / 2},${h / 2})`}><rect x={10} y={14} width={w} height={h} rx={10} fill="#000" opacity={0.35} /><rect width={w} height={h} rx={10} fill="#fbf6ea" /><rect width={w} height={16} rx={8} fill={col} />{children}</g>;
const X: React.FC<{x: number; y: number; r?: number; k: number}> = ({x, y, r = 70, k}) => <g stroke={C.rose} strokeWidth={r * 0.26} strokeLinecap="round" opacity={k > 0 ? 1 : 0}><path d={`M${x - r} ${y - r}l${2 * r} ${2 * r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, k * 2)} /><path d={`M${x + r} ${y - r}l${-2 * r} ${2 * r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(k, 0.5, 1)} opacity={k > 0.5 ? 1 : 0} /></g>;
const Chk: React.FC<{x: number; y: number; s?: number; k: number}> = ({x, y, s = 1, k}) => <path d={`M${x - 26 * s} ${y}l${20 * s} ${22 * s} ${40 * s} ${-50 * s}`} fill="none" stroke="#d8223c" strokeWidth={12 * s} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={k > 0 ? 1 : 0} />;

// 扉：同じ夜の答案が2枚。男の答案には花丸100点、女の答案は0点
const Door: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), q = on(t, a + 0.5, 1), m = lin(t, a + 1.6, a + 2.5), z = on(t, a + 2.5, 0.4);
  const sheet = (d: number, s: string, c: string, k: number) => <g transform={`translate(${960 + d * mix(0, 330, q)},640) rotate(${d * mix(0, 4, q) + Math.sin(t * 1.1 + d) * 0.7})`}><Paper x={-250} y={-240} w={500} h={450} col={c}><Tx x={250} y={74} size={36}>今日のデート</Tx><path d="M50 100H450" stroke="#c9bfa8" strokeWidth={4} /></Paper>{d < 0 ? <Hana x={0} y={-42} s={0.78} k={m} /> : null}<Tx x={d < 0 ? 0 : 0} y={d < 0 ? 180 : 96} size={d < 0 ? 132 : 230} serif fill="#d8223c" o={k}>{s}</Tx></g>;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(90deg,#5a2015,#140c18 50%,#122a52)'}} /><Svg><Glow x={420} y={560} r={560} o={0.45} color="#ff9a5a" /><Glow x={1520} y={560} r={560} o={0.35} color="#7fa2e8" />
      <rect y={880} width={1920} height={200} fill="#08070e" /><Person t={t} who="m" x={190} y={880 - 438 * 0.9} s={0.9} arm={0.7 * m} surprise={m * (0.5 + 0.5 * Math.sin(t * 7))} /><Person t={t} who="w" x={1735} y={880 - 438 * 0.9} s={0.9} look={-0.5} droop={0.9 * z} />{sheet(1, '0点', '#7fa2e8', z)}{sheet(-1, '100点', C.rose, lin(t, a + 2, a + 2.4))}</Svg>
    <Label t={t} at={a + 0.1} y={96} size={52} color={C.cyan}>男だけの幻想</Label><Label t={t} at={a + 0.4} y={172} size={122} serif>採点シートの違い</Label></AbsoluteFill>;
};

// 02001-02 男の頭からふくらむ思い出の泡。「盛り上がった」と満ちたところで割れる
const A: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('02002'), b = K('02002', '彼女も'), c = K('02002', 'だから'), z = K('02002', '真っ赤な') - 0.1, g = 0.5 * on(t, o + 0.4, 1.4) + 0.3 * on(t, a, 1) + 0.2 * on(t, c, 0.6), r = 330 * g, bu = lin(t, z, z + 0.7), cx = 1160, cy = 460;
  return <AbsoluteFill><Street t={t} sx={(t - o) * 40} ground={860}><Glow x={cx} y={cy} r={560} o={0.35 * (1 - bu)} color="#ffb0c0" />
      <Person t={t} who="m" x={440} y={860 - 438} s={1} walk={t < z ? 0.7 : 0} arm={0.4} surprise={t < z ? 0.5 + 0.5 * Math.sin(t * 5) : 0} droop={0.9 * on(t, z + 0.6)} />
      {t < z && <g><circle cx={545} cy={330} r={16 * g} fill="#ffe9ee" opacity={0.7} /><circle cx={620} cy={350} r={28 * g} fill="#ffe9ee" opacity={0.6} /></g>}
      {bu < 1 && <g opacity={1 - bu} transform={`translate(${cx},${cy + Math.sin(t * 1.6) * 8}) scale(${1 + 0.15 * bu})`}><circle r={r} fill="#3a1c2c" /><g transform={`scale(${g})`}><clipPath id="bb2"><circle r={326} /></clipPath><g clipPath="url(#bb2)"><g transform="translate(0,-340)"><Lamp x={0} y={110} t={0} s={1.2} cone={520} /></g><Person t={t} who="m" x={-130} y={-40} s={0.62} talk={0.6} /><Person t={t} who="w" x={130} y={-40} s={0.62} look={-0.5} nod={12 * Math.abs(Math.sin(t * 4))} blush={0.8} /><path d="M-330 120Q0 90 330 120V340H-330z" fill="#e9ddc9" /><Wine x={-60} y={150} s={0.6} t={t} /><Wine x={60} y={150} s={0.6} t={t} /></g></g><circle r={r} fill="none" stroke="#ffd0da" strokeWidth={8} opacity={0.8} /><path d={`M${-r * 0.75} ${-r * 0.35}Q${-r * 0.6} ${-r * 0.7} ${-r * 0.25} ${-r * 0.8}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} /></g>}
      {bu > 0 && Array.from({length: 18}, (_, i) => { const an = i * 0.349, d = 330 + 260 * out3(bu); return <circle key={i} cx={cx + d * Math.cos(an)} cy={cy + d * Math.sin(an) * 0.8 + 200 * bu * bu} r={(14 + i % 3 * 6) * (1 - lin(t, z + 0.2, z + 1.1))} fill={C.rose} />; })}
      {([['沈黙なし', a + 0.2, 850, 180], ['2時間', K('02002', '2時間'), 1500, 230], ['よく笑っていた', b, 1560, 700], ['今日は盛り上がった！', c, 1160, 760]] as [string, number, number, number][]).map(([s, at, x, y], i) => { const w = s.length * 42 + 60; return <g key={s} opacity={on(t, at) * (1 - lin(t, z - 0.05, z + 0.25))} transform={`translate(${i === 2 ? x + 30 : x},${y - 30 * bu})`}><rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={i === 3 ? C.cyan : '#fbf6ea'} /><Tx x={0} y={15} size={42}>{s}</Tx></g>; })}</Street>
    <Label t={t} at={o + 0.2} until={a - 0.05} x={860} w={600} y={96} size={48} color={C.cyan}>2つ目の常識</Label>
    <Telop33 t={t} at={z + 0.15} until={L('02003') - 0.05} fx="dial" rows={[[['真っ赤な', false], ['幻想', true]]]} x={660} w={1140} y={330} size={140} /><Foot from={890} /></AbsoluteFill>;
};

// 02003 予習する男。開いた本の左右の頁に教えが書かれていく
const B: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02003', '「自分語り'), b = K('02003', '女性に'), c = K('02003', 'とっくに');
  return <AbsoluteFill><Room t={t} who="m" win={false}><Glow x={1180} y={420} r={640} o={0.35} /><Person t={t} who="m" x={440} y={830 - 438} s={1} arm={0.55} nod={14 * Math.abs(Math.sin(t * 3)) * on(t, c)} />
      <g transform={`translate(1190,${450 + Math.sin(t * 1.2) * 6}) scale(${mix(0.9, 1.04, lin(t, o, L('02004')))})`}><path d="M-530 -250Q-270 -310 0 -240Q270 -310 530 -250V270Q270 210 0 280Q-270 210 -530 270z" fill="#7a2f44" transform="translate(0,16)" /><path d="M-510 -260Q-260 -320 0 -250V262Q-260 200 -510 252z" fill="#fbf6ea" /><path d="M510 -260Q260 -320 0 -250V262Q260 200 510 252z" fill="#f3e9d4" /><path d="M0 -250V262" stroke="#cfc0a0" strokeWidth={6} />
        <g opacity={on(t, a)}><Tx x={-255} y={-40} size={72} serif>自分語り</Tx><Tx x={-255} y={62} size={72} serif>をするな</Tx></g><g opacity={on(t, b)}><Tx x={255} y={-40} size={72} serif>女性に</Tx><Tx x={255} y={62} size={72} serif fill="#b8223c">喋らせろ</Tx></g><Chk x={-255} y={150} s={1.4} k={lin(t, c, c + 0.4)} /><Chk x={255} y={150} s={1.4} k={lin(t, c + 0.3, c + 0.7)} /></g></Room><Foot from={890} /></AbsoluteFill>;
};

// 02004 店。男から「？」が次々に飛び、仮面の女の前に積もる
const D: React.FC<P> = ({o}) => {
  const t = useT(o), n = 7;
  return <AbsoluteFill><Cam t={t} a={o} b={L('02005')} from={[1.1, 60, 10]} to={[1.02, -20, 0]}><Restaurant t={t} px={0.6 - (t - o) * 0.25} top={770} front={<><Dish x={760} y={822} s={0.9} /><Wine x={640} y={834} t={t} /><Candle x={960} y={800} t={t} s={0.9} /></>}>
      <Person t={t} who="m" x={560} y={510} talk={0.5 + 0.4 * Math.sin(t * 6)} arm={0.45 + 0.2 * Math.sin(t * 4)} lean={7} /><Masked t={t} x={1390} y={515} nod={10 * Math.max(0, Math.sin(t * 3))} />
      {Array.from({length: n}, (_, i) => { const a = o + 0.4 + i * 0.5, q = lin(t, a, a + 0.8), x = mix(660, [1230, 1165, 1100, 1200, 1135, 1165, 1230][i], q), y = mix(430, [735, 735, 735, 672, 672, 609, 640][i], q * q) - 170 * Math.sin(q * Math.PI); return q > 0 && <g key={i} transform={`translate(${x},${y}) rotate(${(1 - q) * -200})`}><circle r={33} fill={C.cyan} stroke="#8a6a34" strokeWidth={4} /><Tx x={0} y={16} size={46}>？</Tx></g>; })}</Restaurant></Cam></AbsoluteFill>;
};

// 02005 同じ床から、男の台だけが天まで伸び、女の床は抜けて沈む
const G: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02005', '「男は'), b = K('02005', '女は'), z = K('02005', '絶望的'), u = out3(lin(t, a - 0.2, a + 1.4)), d = out3(lin(t, b, b + 1)), my = mix(800, 520, u), wy = mix(800, 890, d);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(90deg,#5c2a14,#120d1a 48%,#0d1f42)'}} /><Svg><Glow x={440} y={my - 200} r={560} o={0.25 + 0.45 * u} /><Lamp x={440} y={60} t={t} s={1.4} cone={700} on={u} />
      <rect x={250} y={my} width={380} height={600} fill="#c98a3c" /><rect x={230} y={my - 14} width={420} height={34} rx={8} fill="#ffd98a" />{[0, 1, 2].map((i) => <path key={i} d={`M250 ${my + 90 + i * 100}H630`} stroke="#a36c2a" strokeWidth={6} />)}
      <rect x={1290} y={wy} width={380} height={400} fill="#22345e" /><rect x={1270} y={wy - 10} width={420} height={26} rx={8} fill="#46557e" /><path d="M1270 800V1080M1690 800V1080" stroke="#33456b" strokeWidth={10} opacity={d} />
      <Person t={t} who="m" x={440} y={my - 14 - 438 * 0.62} s={0.62} arm={0.9 * u} surprise={u * (0.5 + 0.5 * Math.sin(t * 7))} /><Person t={t} who="w" x={1480} y={wy - 10 - 438 * 0.86} s={0.86} look={-0.5} droop={d} />
      <Tx x={680} y={my + 60} size={150} serif fill={C.cyan} a="start" o={on(t, a)}>{Math.round(100 * u)}点</Tx><Tx x={1250} y={760} size={150} serif fill="#a9c2ff" a="end" o={on(t, b)}>0点</Tx></Svg>
    <Telop33 t={t} at={z} until={L('02006') - 0.05} fx="seal" rows={[[['絶望的な', false], ['温度差', true]]]} x={640} w={1240} y={130} size={112} /><Foot from={900} /></AbsoluteFill>;
};

// 02006 真上から見た机。1枚だと思っていた採点シートが、裂けて別々の紙になる
const H: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('02006', '別物'), q = out3(lin(t, z - 0.8, z + 0.5)), zig = Array.from({length: 11}, (_, i) => `${i % 2 ? 24 : -24} ${-330 + i * 66}`).join('L');
  const half = (d: number) => <g transform={`translate(${960 + d * 210 * q},490) rotate(${d * 5 * q})`}><path d={`M${zig}L${d * 520} 330V-330z`} fill="#000" opacity={0.3} transform="translate(12,16)" /><path d={`M${zig}L${d * 520} 330V-330z`} fill={d < 0 ? '#eef1fa' : '#fdeae6'} /><clipPath id={`hf2${d + 1}`}><path d={`M${zig}L${d * 520} 330V-330z`} /></clipPath><g clipPath={`url(#hf2${d + 1})`}><Tx x={0} y={-230} size={56} serif>「盛り上がった」採点シート</Tx><path d="M-460 -190H460" stroke="#bcb29a" strokeWidth={5} /></g>
    {d < 0 ? [0, 1, 2].map((i) => <g key={i}><rect x={-440} y={-110 + i * 120} width={54} height={54} rx={8} fill="none" stroke="#33456b" strokeWidth={7} /><rect x={-360} y={-98 + i * 120} width={[270, 220, 290][i]} height={26} rx={13} fill="#9fb0d8" /></g>) : <g><Heart t={t} x={260} y={20} s={1.5} /><rect x={110} y={170} width={300} height={26} rx={13} fill="#e8a8ae" /></g>}</g>;
  return <AbsoluteFill><AbsoluteFill style={{background: 'repeating-linear-gradient(92deg,#3a2418 0 170px,#342015 170px 176px,#3f281b 176px 330px,#321e14 330px 336px)'}} /><Cam t={t} a={o} b={L('02007')} from={[1.12, 0, 0]} to={[1, 0, 0]}><Svg><Glow x={960} y={420} r={900} o={0.3} />{half(-1)}{half(1)}<g opacity={q}><circle cx={330} cy={170} r={62} fill="#cfd8ea" /><Tx x={330} y={192} size={60} serif>男</Tx><circle cx={1590} cy={170} r={62} fill="#f3c9c2" /><Tx x={1590} y={192} size={60} serif>女</Tx></g></Svg></Cam><Foot from={880} /></AbsoluteFill>;
};

// 02007-08 会議を回す男（頭の中は歯車）→ 同じ目でデートを採点。3項目に丸がつき100点
const I: React.FC<P> = ({o}) => {
  const t = useT(o), br = K('02007', 'ビジネス脳'), d = K('02007', 'デートを'), ks = [K('02007', '「沈黙'), K('02007', '「テンポ'), K('02007', '「相手')], h = L('02008'), w = out3(lin(t, d - 0.4, d + 0.4)), k = back((t - h - 0.3) / 0.4);
  const gear = (x: number, y: number, r: number, s: number) => <g transform={`translate(${x},${y}) rotate(${t * 60 * s})`}>{Array.from({length: 8}, (_, i) => <rect key={i} x={-r * 0.2} y={-r * 1.28} width={r * 0.4} height={r * 0.5} fill={C.gold} transform={`rotate(${i * 45})`} />)}<circle r={r} fill={C.gold} /><circle r={r * 0.42} fill="#1a2036" /></g>;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#46526f,#28304a)'}} /><Svg><rect x={860} y={130} width={760} height={360} rx={10} fill="#fff" stroke="#6b7690" strokeWidth={10} /><path d="M930 420L1080 350 1230 370 1380 270 1540 200" fill="none" stroke={C.rose} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, o + 0.3, o + 2.6)} /><path d="M910 170V445H1570" fill="none" stroke="#6b7690" strokeWidth={6} /><Glow x={1240} y={300} r={760} o={0.25} color="#cfe0ff" /><rect y={880} width={1920} height={200} fill="#1c2236" />
      <Person t={t} who="m" x={560} y={400} s={1.06} arm={0.55 + 0.35 * Math.sin(t * 2)} talk={0.7} />{[0, 1, 2, 3].map((i) => <Person key={i} t={t} who="m" x={960 + i * 230} y={500} s={0.8} look={-0.5} ph={i} col={GRAY} nod={12 * Math.max(0, Math.sin(t * 3 + i * 0.4))} />)}<path d="M760 760H1900L1960 830H690z" fill="#f4efe4" /><rect x={690} y={830} width={1270} height={260} fill="#c9bfa8" />{[0, 1, 2, 3].map((i) => <rect key={i} x={890 + i * 240} y={778} width={110} height={34} fill="#fff" stroke="#9aa4bc" strokeWidth={3} transform={`skewX(-14) translate(200,0)`} />)}
      <g opacity={on(t, br - 0.3)}><circle cx={300} cy={230} r={140} fill="#1a2036" /><circle cx={440} cy={340} r={18} fill="#1a2036" /><circle cx={478} cy={360} r={10} fill="#1a2036" />{gear(262, 210, 52, 1)}{gear(352, 268, 36, -1.4)}</g></Svg><Foot from={860} />
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${100 - 100 * w}%)`, background: 'linear-gradient(110deg,#2c1522,#141a34)'}}><Svg><Lamp x={480} y={110} t={t} s={1.6} cone={700} /><g transform="translate(-20,40)"><Person t={t} who="m" x={280} y={440} s={0.9} talk={0.6} arm={0.3} /><Masked t={t} x={730} y={440} s={0.9} nod={12 * Math.max(0, Math.sin(t * 3))} /><path d="M90 690Q500 650 920 690L970 1080H40z" fill="#e9ddc9" /><Wine x={400} y={740} t={t} s={0.9} /><Wine x={610} y={740} t={t} s={0.9} /></g>
      <Paper x={1020} y={110} w={800} h={740} col="#33456b" rot={1.5}><rect x={300} y={-26} width={200} height={56} rx={12} fill="#8d97b5" /><Tx x={400} y={108} size={52} serif>男の採点シート</Tx><path d="M60 140H740" stroke="#bcb29a" strokeWidth={5} />{[['沈黙がない'], ['テンポがいい'], ['相手が笑顔で', '丁寧に答えてくれた']].map((r, i) => <g key={i} transform={`translate(0,${[215, 325, 435][i]})`} opacity={0.25 + 0.75 * on(t, ks[i])}><rect x={64} y={-44} width={62} height={62} rx={8} fill="none" stroke="#33456b" strokeWidth={6} /><Chk x={96} y={-14} s={1.1} k={lin(t, ks[i] + 0.4, ks[i] + 0.75)} />{r.map((s, j) => <Tx key={j} x={160} y={6 + j * 62} size={50} a="start">{s}</Tx>)}</g>)}
        {t > h + 0.25 && <g transform={`translate(560,620) rotate(-10) scale(${mix(2.2, 1, k)})`} opacity={lin(t, h + 0.3, h + 0.45)}><Tx x={0} y={44} size={150} serif fill="#d8223c">100点</Tx><path d="M-180 74Q0 54 190 72M-160 96Q0 80 170 94" stroke="#d8223c" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}</Paper></Svg><Foot from={880} /></AbsoluteFill></AbsoluteFill>;
};

// 02009-10 女のシートは1行だけ。回数の欄は空のまま光る
const J: React.FC<P> = ({o}) => {
  const t = useT(o), one = K('02009', 'たった1つ'), a = L('02010'), ks = [a, K('02010', '私の感情'), K('02010', '何回')], n = K('02010', 'これだけ');
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 74% 45%, #6b2238, #160a18 65%)'}} /><Cam t={t} a={o} b={L('02011')} from={[1, 0, 0]} to={[1.06, 10, 0]}><Svg><Glow x={1520} y={480} r={640} o={0.4} color="#ff8a9a" /><rect y={880} width={1920} height={200} fill="#0d060e" />
      <Paper x={150} y={130} w={980} h={720} col={C.rose} rot={-1.2 + Math.sin(t * 0.8) * 0.4}><Tx x={490} y={112} size={54} serif>女の採点シート</Tx><path d="M70 150H910" stroke="#d8b8b0" strokeWidth={5} />
        <g opacity={io(t, one - 0.3, a - 0.02, 0.3)}><Tx x={490} y={430} size={96} serif fill="#b8223c">項目は1つだけ</Tx></g>
        {['この2時間で', '私の感情が', '何回動いたか'].map((s, i) => <Tx key={s} x={90} y={272 + i * 122} size={92} serif a="start" o={on(t, ks[i])} fill={i === 2 ? '#c81e36' : '#1a1426'}>{s}</Tx>)}
        <g opacity={on(t, ks[2] + 0.5)}><rect x={610} y={560} width={210} height={120} rx={12} fill="#fff" stroke="#c81e36" strokeWidth={7 + 3 * Math.sin(t * 5)} /><Tx x={870} y={650} size={72} serif>回</Tx></g></Paper>
      <Person t={t} who="w" x={1510} y={880 - 438 * 1.12} s={1.12} look={-0.5} arm={0.3} blush={0.5 * on(t, ks[1])} /><Heart t={t} x={1505} y={520} s={0.55 + 0.5 * on(t, ks[1])} beat={1.4} o={on(t, one)} /></Svg></Cam><Label t={t} at={n} x={1220} w={620} y={130} size={76} serif color={C.white}>これだけ</Label><Foot from={890} /></AbsoluteFill>;
};

// 02011 感情の心電図の初登場。同じ会話を浴びて、男の線は跳ね、女の線は一本のまま。後半は上下2段の大写し
const M: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('02011', '「仕事'), K('02011', '「休日'), K('02011', '「好きな'), K('02011', '「最近')], z = K('02011', '女性の心'), d = K('02011', 'ずっと冷め'), fl = K('02011', '1ミリも'), q = on(t, z - 0.4, 0.8), nm = ['仕事', '休日の過ごし方', '好きな食べ物', '最近観た映画'];
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#0c1226,#1c1424)'}} /><AbsoluteFill style={{opacity: 1 - q, transform: `scale(${1 + 0.12 * q})`}}><Svg><Glow x={960} y={760} r={700} o={0.3} />
      <Monitor t={t} x={90} y={104} w={820} h={290} level={wave} label="男の心の動き" note="動いている" /><Monitor t={t} x={1010} y={104} w={820} h={290} level={() => 0} label="彼女の心の動き" note="動いていない" />
      <path d="M440 398V440M1480 398V440" stroke="#46557e" strokeWidth={8} strokeDasharray="8 10" />
      <Person t={t} who="m" x={440} y={556} s={0.8} talk={0.7} arm={0.5} surprise={0.4 + 0.4 * Math.sin(t * 6)} /><Masked t={t} x={1480} y={556} s={0.8} nod={9 * Math.max(0, Math.sin(t * 2.4))} />
      <path d="M150 800Q960 750 1770 800L1880 1080H40z" fill="#e9ddc9" /><Candle x={960} y={806} t={t} s={0.9} /><Dish x={640} y={838} s={0.9} /><Dish x={1280} y={838} s={0.9} />
      {nm.map((s, i) => { const u = lin(t, ks[i] - 0.1, ks[i] + 1.5), w = s.length * 40 + 56, f = lin(t, ks[i] + 1.5, ks[i] + 2.1); return u > 0 && f < 1 && <g key={s} transform={`translate(${mix(620, 1230, out3(u))},${560 + (i % 2) * 96 - 50 * Math.sin(u * Math.PI) + f * f * 180}) rotate(${f * 24})`} opacity={Math.min(lin(u, 0, 0.1), 1 - f)}><rect x={-w / 2} y={-38} width={w} height={76} rx={14} fill="#fbf6ea" /><Tx x={0} y={15} size={40}>{s}</Tx></g>; })}</Svg></AbsoluteFill>
    <AbsoluteFill style={{opacity: q}}><Svg><Glow x={200} y={250} r={320} o={0.4} color="#ff8a5a" />
      <clipPath id="pf1"><circle cx={196} cy={250} r={112} /></clipPath><clipPath id="pf2"><circle cx={196} cy={612} r={112} /></clipPath><circle cx={196} cy={250} r={112} fill="#4a2030" /><g clipPath="url(#pf1)"><Person t={t} who="m" x={184} y={304} s={0.9} surprise={0.5 + 0.5 * Math.sin(t * 7)} /></g><circle cx={196} cy={250} r={112} fill="none" stroke={C.rose} strokeWidth={6} /><Monitor t={t} x={340} y={104} w={1480} h={290} level={wave} label="男の心の動き" note="動いている" />
      <circle cx={196} cy={612} r={112} fill="#1a2440" /><g clipPath="url(#pf2)"><Masked t={t} x={216} y={666} s={0.9} /></g><circle cx={196} cy={612} r={112} fill="none" stroke="#a9b6d8" strokeWidth={6} /><Monitor t={t} x={340} y={430} w={1480} h={360} level={() => 0} label="彼女の心の動き" note={t > d ? '冷めきったまま' : 'ずっと動いていない'} color="#a9b6d8" />
      <Tx x={366} y={850} size={42} fill={C.white} a="start" o={on(t, K('02011', '開始1分'))}>開始1分</Tx><Tx x={1794} y={850} size={42} fill={C.white} a="end" o={on(t, K('02011', '解散'))}>解散</Tx><path d="M550 836H1680" stroke={C.gold} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K('02011', '開始1分'), K('02011', '解散') + 0.3)} /></Svg>
      <Label t={t} at={fl} x={340} w={1480} y={530} size={74} serif color={C.white}>何を聞かれても、一本線のまま</Label></AbsoluteFill><Foot from={890} /></AbsoluteFill>;
};

// 02012 男の口から質問用紙の帯が伸び、仮面の女をぐるぐる巻きにする
const N: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('02012', '「口頭'), u = lin(t, o + 0.2, z + 1.2), y = 850 - 438 * 0.95;
  const path = 'M470 440C620 380 760 560 940 640S1240 760 1440 700C1640 640 1640 590 1440 590S1240 540 1440 500S1640 440 1500 400';
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%,#5a1626,#12060c 72%)'}} /><Cam t={t} a={o} b={L('02013')} from={[1.05, 30, 0]} to={[1, 0, 0]}><Svg><Lamp x={1440} y={80} t={t} s={1.6} cone={780} on={0.8} /><rect y={850} width={1920} height={230} fill="#0b0408" /><rect y={846} width={1920} height={5} fill="#7a3040" />
      <Person t={t} who="m" x={400} y={y} s={0.95} talk={0.9} arm={0.5} lean={8} /><Masked t={t} x={1450} y={y - 10} s={0.95} droop={0.3 * u} />
      <path d={path} fill="none" stroke="#c9b98f" strokeWidth={96} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - u} transform="translate(0,8)" /><path d={path} fill="none" stroke="#fbf6ea" strokeWidth={90} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - u} />
      <path id="qp2" d={path} fill="none" /><text fontFamily={F.sans} fontWeight={900} fontSize={42} fill="#1a1426" dy={15} clipPath={undefined}>{Array.from({length: 9}, (_, i) => { const p = i * 0.108 + 0.02; return p + 0.07 < u ? <textPath key={i} href="#qp2" startOffset={`${p * 100}%`}>□ 質問</textPath> : null; })}</text></Svg></Cam>
    <Telop33 t={t} at={z} until={L('02013') - 0.05} fx="peel" rows={[[['口頭', false]], [['アンケート地獄', true]]]} x={440} w={900} y={104} size={100} /><Foot from={890} /></AbsoluteFill>;
};

// 02013-18 尋問のような一問一答。答えるたびに用紙の欄が埋まり、下の心電図はぴくりともしない
const Q: React.FC<P> = ({o}) => {
  const t = useT(o), l = ['02013', '02014', '02015', '02016', '02017', '02018'], sp = l.filter((i) => t >= L(i) - 0.1).length - 1, sd = l.reduce((s, id, i) => s + (i % 2 ? 1 : -1) * io(t, L(id) - 0.2, (i < 5 ? L(l[i + 1]) : L('02019')) + 0.2, 0.4), 0);
  const T: [string, string[]][] = [['m', ['休日は', '何してるんですか？']], ['w', ['カフェに', '行ったりです']], ['m', ['どのエリア', 'ですか？']], ['w', ['表参道', 'とかです']], ['m', ['甘いもの', '好きなんですか？']], ['w', ['はい、', 'チーズケーキとか']]];
  return <AbsoluteFill><AbsoluteFill style={{transform: `scale(1.04) translateX(${-sd * 22}px)`}}><Restaurant t={t} px={sd * 0.4} top={780} near={false} front={<><Wine x={560} y={846} t={t} /><Wine x={1370} y={846} t={t} /></>}>
      <Person t={t} who="m" x={360} y={530} talk={sp % 2 === 0 ? amp(t) : 0} arm={0.45} lean={5} nod={sp % 2 ? 12 * Math.abs(Math.sin(t * 5)) : 0} /><Masked t={t} x={1560} y={530} talk={sp % 2 ? amp(t) * 0.6 : 0} nod={sp % 2 ? 0 : 5 * Math.max(0, Math.sin(t * 3))} /></Restaurant></AbsoluteFill>
    <Svg><Paper x={660} y={96} w={600} h={440} col="#33456b"><Tx x={300} y={82} size={48} serif>アンケート</Tx><path d="M40 108H560" stroke="#bcb29a" strokeWidth={4} />{[['休日', 'カフェ', '02014'], ['エリア', '表参道', '02016'], ['甘いもの', 'チーズケーキ', '02018']].map(([a, b, id], i) => <g key={a} transform={`translate(0,${182 + i * 100})`} opacity={on(t, L(l[i * 2]) - 0.1)}><Tx x={44} y={0} size={40} a="start" fill="#5a6484">{a}</Tx><path d="M225 18H560" stroke="#5a6484" strokeWidth={4} /><Tx x={236} y={0} size={48} serif a="start" fill="#c81e36" o={on(t, L(id) + 0.5)}>{b}</Tx></g>)}</Paper>
      <Monitor t={t} x={660} y={560} w={600} h={190} level={() => 0} note="動いていない" /></Svg>
    {T.map(([w, r], i) => t >= L(l[i]) - 0.1 && t < (i < 5 ? L(l[i + 1]) - 0.1 : 1e9) && <Bubble key={i} t={t} at={L(l[i]) - 0.05} x={w === 'm' ? 70 : 1345} y={180} rows={r} size={50} side={w === 'm' ? 'l' : 'r'} tone={w === 'm' ? 'gold' : 'rose'} />)}<Foot from={880} /></AbsoluteFill>;
};

// 02019 満足の大写し → 切り返し。女の胸の内と、手もとの「感情」のスイッチが切れる
const R: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02019', '女性の内心'), b = K('02019', '「さっき'), c = K('02019', '先週会った'), z = K('02019', '感情を完全'), w = out3(lin(t, a - 0.4, a + 0.4)), k = out3(lin(t, z + 0.3, z + 0.7));
  return <AbsoluteFill><Bar t={t} top={860} warm={1}><Person t={t} who="m" x={1180} y={600} s={2} look={-0.5} nod={10 * Math.abs(Math.sin(t * 4))} surprise={0.5 + 0.5 * Math.sin(t * 5)} blush={0.8} /></Bar><Bubble t={t} at={K('02019', '「聞き')} x={280} y={230} rows={['聞き上手', '大成功だ']} size={80} tone="gold" think side="r" /><Foot from={840} />
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${100 - 100 * w}%)`, background: `linear-gradient(120deg,#111a38,${k > 0.5 ? '#141722' : '#3a1c34'})`}}><Svg><Glow x={1450} y={400} r={640} o={0.45 * (1 - 0.8 * k)} color="#ff9aa8" /><Masked t={t} x={1470} y={610} s={2.1} dim={0.5 * k} nod={6 * Math.max(0, Math.sin(t * 2.4))} />
        <g transform="translate(330,610)" opacity={on(t, z - 0.5)}><rect x={-150} y={-130} width={300} height={330} rx={26} fill="#2a3350" stroke="#8d97b5" strokeWidth={6} /><Tx x={0} y={-62} size={56} serif fill={C.white}>感情</Tx><rect x={-46} y={-36} width={92} height={170} rx={46} fill={k > 0.5 ? '#3a4260' : C.rose} /><circle cx={0} cy={mix(10, 88, k)} r={38} fill="#fbf6ea" /><Tx x={92} y={24} size={34} fill={C.white} o={1 - 0.6 * k}>ON</Tx><Tx x={96} y={104} size={34} fill={C.white} o={0.4 + 0.6 * k}>OFF</Tx><Tx x={0} y={180} size={34} fill={k > 0.5 ? '#a9c2ff' : C.cyan}>{k > 0.5 ? '接客モード' : ''}</Tx></g></Svg>
      <Bubble t={t} at={b} until={z - 0.4} x={110} y={120} rows={['さっきから私の履歴書を', '読み上げさせられてる', 'だけじゃん……']} size={52} tone="rose" think side="r" /><Bubble t={t} at={c} until={z + 0.6} x={330} y={450 - 330 * on(t, z - 0.4)} rows={['先週会った営業マンと', '同じ会話だな']} size={52} tone="rose" think side="r" /><Foot from={860} /></AbsoluteFill></AbsoluteFill>;
};

// 02020 虫眼鏡で女を見る男。どこを見ても、仮面の笑顔が大きくなるだけ
const U: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('02020', 'どうやって'), sx = mix(1000, 1385, out3(lin(t, o + 0.4, z))) + 26 * Math.sin(t * 1.7), y = 850 - 438 * 0.95;
  return <AbsoluteFill><Street t={t} ground={850} sx={300}><Person t={t} who="m" x={560} y={y} s={0.95} lean={9} arm={0.75} /><Masked t={t} x={1460} y={y} s={0.95} />
      <g><path d={`M700 ${y + 60}L${sx - 150} 470`} stroke="#8a5a22" strokeWidth={26} strokeLinecap="round" /><clipPath id="lens2"><circle cx={sx} cy={400} r={180} /></clipPath><circle cx={sx} cy={400} r={180} fill="#1a2440" /><g clipPath="url(#lens2)"><Mask t={0} x={sx - (sx - 1385) * 1.6} y={400} s={2.05} /></g><circle cx={sx} cy={400} r={184} fill="none" stroke={C.gold} strokeWidth={18} /><path d={`M${sx - 120} 320Q${sx - 90} 270 ${sx - 30} 256`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.7} /></g></Street>
    <Label t={t} at={z} x={80} w={860} y={150} size={72} serif color={C.cyan}>どう見抜く？</Label><Foot from={890} /></AbsoluteFill>;
};

// 02021 卓上の寄り。伏せたスマホと腕時計。どちらも手がかりにならない
const V: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02021', 'スマホ'), b = K('02021', '時計'), n = K('02021', '見たりしません');
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%,#fff3dc,#c7ae8c 60%,#5a4434)'}} /><Cam t={t} a={o} b={L('02022')} from={[1.1, 0, 0]} to={[1, 0, 0]}><Svg>
      <Glow x={960} y={180} r={420} o={0.6} /><ellipse cx={960} cy={300} rx={170} ry={120} fill="#fff" stroke="#d8c8ac" strokeWidth={6} /><ellipse cx={960} cy={300} rx={110} ry={74} fill="#efe6d8" /><path d="M900 300Q960 220 1020 300z" fill="#9c4a2c" /><path d="M740 190V420M1180 190V420" stroke="#8d97b5" strokeWidth={14} strokeLinecap="round" />
      <g transform="translate(520,600) rotate(-9)"><rect x={-126} y={-216} width={270} height={450} rx={40} fill="#000" opacity={0.25} /><rect x={-135} y={-230} width={270} height={450} rx={40} fill="#2b3350" stroke="#59658a" strokeWidth={6} /><rect x={-105} y={-200} width={96} height={110} rx={24} fill="#1a2038" /><circle cx={-74} cy={-168} r={20} fill="#59658a" /><circle cx={-40} cy={-122} r={20} fill="#59658a" /></g>
      <g transform="translate(1400,600) rotate(12)"><rect x={-56} y={-260} width={112} height={520} rx={30} fill="#7a3045" /><circle r={140} fill="#d9b36a" /><Clock x={0} y={0} r={122} h={0.25 + (t - o) * 0.004} /></g>
      <X x={520} y={590} r={130} k={lin(t, a + 0.3, a + 0.8)} /><X x={1400} y={600} r={130} k={lin(t, b + 0.3, b + 0.8)} /></Svg></Cam>
    <Label t={t} at={n} x={620} w={680} y={620} size={72} serif color="#7a1428">ここには出ない</Label><Foot from={850} /></AbsoluteFill>;
};

// 02022 暗い廊下に、静かな警告灯が3つ順に灯る
const W: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('02022', '「3つ'), kk = [z - 0.6, z - 0.1, z + 0.4];
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#090a16,#1c0b14)'}} /><Cam t={t} a={o} b={L('02023')} from={[1, 0, 0]} to={[1.1, 0, -10]}><Svg><path d="M0 1080L620 560H1300L1920 1080z" fill="#14101c" /><rect x={760} y={250} width={400} height={312} fill="#0d0c18" />{kk.map((a, i) => { const q = on(t, a, 0.5), x = 420 + i * 540, br = 0.75 + 0.25 * Math.sin(t * 2.4 + i); return <g key={i}><Glow x={x} y={640} r={330} o={0.75 * q * br} color="#ff3b55" /><path d={`M${x} 850V730`} stroke="#4a4458" strokeWidth={16} /><rect x={x - 110} y={840} width={220} height={22} rx={8} fill="#4a4458" /><path d={`M${x - 86} 736V640A86 86 0 0 1 ${x + 86} 640V736z`} fill={q > 0.05 ? '#e02a46' : '#3a2430'} opacity={0.5 + 0.5 * q} /><rect x={x - 104} y={730} width={208} height={24} rx={8} fill="#6a6478" /><Tx x={x} y={708} size={92} serif fill="#fff" o={0.25 + 0.75 * q}>{i + 1}</Tx></g>; })}</Svg></Cam>
    <Telop33 t={t} at={z} until={L('02023') - 0.05} fx="deep" rows={[[['3つの静かな', false], ['危険信号', true]]]} y={200} size={124} /><Foot from={890} /></AbsoluteFill>;
};

// 02023 見出し1：仮面の口から、花丸つきの模範解答が印刷されて出てくる
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), p = lin(t, o + 0.5, o + 2.4), h = lin(t, o + 2.2, o + 3.1);
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 74% 36%,#3a2a4a,#0d0b18 66%)'}} /><Svg><Glow x={1450} y={330} r={560} o={0.4} /><circle cx={1474} cy={326} r={222} fill="#8a5a22" /><circle cx={1462} cy={323} r={220} fill="#d9b36a" /><Mask t={0} x={1450} y={320 + Math.sin(t * 9) * 2 * (p < 1 ? 1 : 0)} s={2.85} />
      <rect x={1290} y={398} width={320} height={16} rx={8} fill="#3a1018" /><clipPath id="sl2"><rect x={1200} y={406} width={520} height={600} /></clipPath><g clipPath="url(#sl2)"><g transform={`translate(0,${-440 * (1 - p)})`}><rect x={1310} y={400} width={280} height={440} fill="#fbf6ea" /><Tx x={1450} y={480} size={48} serif>模範解答</Tx>{[0, 1, 2].map((i) => <rect key={i} x={1340} y={512 + i * 30} width={[220, 220, 150][i]} height={12} rx={6} fill="#bcb29a" />)}<Hana x={1450} y={712} s={0.95} k={h} /></g></g></Svg>
    <Head t={t} at={o + 0.1} no="危険信号1" title={['答えが', '「綺麗な模範解答」', 'だけで終わる']} x={130} y={230} size={92} /><Foot from={880} /></AbsoluteFill>;
};

// 02024 デートが面接室になる。女は背すじを伸ばし、暗記した答えを返す
const S1b: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02024', '「今は'), q = K('02024', '就活'), h = K('02024', '100点'), k = back((t - h) / 0.4), sp = t > a - 0.05 && t < q;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#5c6886,#3a4460)'}} /><Cam t={t} a={o} b={L('02025')} from={[1, 0, 0]} to={[1.05, -14, 0]}><Svg><rect x={700} y={120} width={420} height={420} fill="#aeb9d0" stroke="#2f3852" strokeWidth={10} />{Array.from({length: 12}, (_, i) => <rect key={i} x={706} y={132 + i * 34} width={408} height={18} fill="#8592b0" />)}<rect y={860} width={1920} height={220} fill="#232b42" />
      <Person t={t} who="m" x={360} y={510} s={0.98} talk={t < a - 0.3 ? 0.6 : 0} nod={sp ? 9 * Math.abs(Math.sin(t * 3)) : 0} /><path d="M90 730H640L700 790H50z" fill="#f4efe4" /><rect x={50} y={790} width={650} height={290} fill="#b9ae98" /><rect x={420} y={742} width={130} height={36} fill="#fff" stroke="#9aa4bc" strokeWidth={3} transform="skewX(-10) translate(134,0)" />
      <path d="M1560 660V480M1560 680H1390M1400 684V868M1556 684V868" stroke="#161c2e" strokeWidth={16} strokeLinecap="round" /><Masked t={t} x={1480} y={860 - 438 * 0.78} s={0.78} talk={sp ? 0.5 : 0} />
      {t > h - 0.02 && <g transform={`translate(1020,680) rotate(-10) scale(${mix(2.2, 1, k)})`} opacity={lin(t, h, h + 0.15)}><circle r={118} fill="#fbf6ea" stroke="#d8223c" strokeWidth={12} /><Tx x={0} y={26} size={74} serif fill="#d8223c">100点</Tx></g>}</Svg></Cam>
    <Bubble t={t} at={K('02024', '「仕事') - 0.05} until={a + 0.1} x={150} y={160} rows={['仕事忙しいですか？']} size={52} tone="gold" side="l" /><Bubble t={t} at={a} x={1130} y={96} rows={['今は繁忙期で大変ですけど、', 'やりがいがあって', '楽しいですよ']} size={48} tone="rose" side="l" /><Label t={t} at={q} x={110} w={560} y={250} size={64} serif color={C.cyan}>まるで就活面接</Label><Foot from={860} /></AbsoluteFill>;
};

// 02025 仮面の超アップ。4本のねじが回って締まる
const S1c: React.FC<P> = ({o}) => {
  const t = useT(o), sh = Math.sin(t * 50) * 3 * io(t, o + 0.5, o + 2.1, 0.2);
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(circle at 60% 45%,#4a3040,#0c0812 70%)'}} /><Cam t={t} a={o} b={L('02026')} from={[1, 0, 0]} to={[1.14, -20, 0]}><Svg><Glow x={1180} y={420} r={700} o={0.35} /><g transform={`translate(${sh},0)`}><Masked t={t} x={1260} y={740} s={4} />{[[-190, -190], [190, -190], [-190, 190], [190, 190]].map(([x, y], i) => { const q = out3(lin(t, o + 0.2 + i * 0.3, o + 1.1 + i * 0.3)); return <g key={i} transform={`translate(${1140 + x},${476 + y}) scale(${mix(2, 1, q)}) rotate(${q * 540})`} opacity={lin(q, 0, 0.2)}><circle r={34} fill="#8d97b5" stroke="#4a5470" strokeWidth={6} /><path d="M-20 0H20M0 -20V20" stroke="#2a3350" strokeWidth={9} strokeLinecap="round" /></g>; })}</g></Svg></Cam>
    <Label t={t} at={K('02025', 'ガッチリ')} x={60} w={720} y={330} size={112} serif color={C.cyan}>ガッチリ</Label><Foot from={860} /></AbsoluteFill>;
};

// 02026 仮面が外れ、愚痴と悩みがこぼれる。止まっていた心電図が跳ね出す
const S1d: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02026', '「先週'), b = K('02026', '「実は'), z = K('02026', '必ず正論'), off = lin(t, o + 0.7, o + 2), lv = (x: number) => (x < a ? 0 : 0.4 + 0.25 * lin(x, a, a + 2));
  return <AbsoluteFill><Bar t={t} top={760} px={Math.sin(t * 0.25)} front={<><Wine x={760} y={792} t={t} /><Wine x={1090} y={792} t={t} fill={0.3} /></>}><Person t={t} who="m" x={560} y={530} s={0.95} col={GOLDMAN} nod={12 * Math.max(0, Math.sin(t * 2.4))} lean={5} /><Masked t={t} x={1330} y={530} s={0.95} off={off} m={1 - lin(off, 0.9, 1)} lean={9 * on(t, a)} droop={0.35 * io(t, a, z)} talk={t > a && t < z ? 0.6 : 0} arm={0.5 * io(t, b, z + 1)} blush={on(t, b)} />
      <Monitor t={t} x={80} y={100} w={700} h={270} level={lv} note={t < a ? '動いていない' : '動いた'} sec={4} /></Bar>
    <Bubble t={t} at={a} until={b + 0.05} x={1010} y={150} rows={['先週上司と揉めそうに', 'なって疲れちゃって']} size={52} tone="rose" side="l" /><Bubble t={t} at={b} until={z + 0.1} x={1080} y={150} rows={['実は今', 'ちょっと悩んでて']} size={56} tone="rose" side="l" />
    <Shade x={820} y={40} w={1100} h={420} o={0.85 * io(t, z, L('02027') + 1)} /><Telop33 t={t} at={z + 0.1} until={L('02027') - 0.05} fx="ripple" rows={[[['正論から', false]], [['はみ出す本音', true]]]} x={900} w={940} y={86} size={100} /><Foot from={870} /></AbsoluteFill>;
};

const Parrot: React.FC<{x: number; y: number; s?: number; t: number; open?: number}> = ({x, y, s = 1, t, open = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(t * 3) * 4})`}><path d="M40 60C90 150 96 220 74 280L40 190z" fill="#b8223c" /><path d="M-60 -20C-70 90 -20 170 40 170C90 120 80 0 50 -50z" fill="#2f9a6a" /><path d="M10 0C60 20 78 90 52 150C10 130 -10 60 10 0z" fill="#1f6f50" /><circle cy={-62} r={66} fill="#2f9a6a" /><circle cx={-22} cy={-70} r={26} fill="#fbf6ea" /><circle cx={-26} cy={-70} r={11} fill="#1a1426" /><path d="M-54 -84C-112 -86 -118 -44 -100 -22C-92 -44 -76 -52 -52 -54z" fill={C.cyan} /><path d={`M-52 -52C-72 -48 -84 -40 -88 ${-24 + open * 14}C-70 ${-22 + open * 16} -56 ${-28 + open * 8} -48 -40z`} fill="#c98a3c" /><path d="M-10 -124q10 -40 40 -36M8 -120q22 -26 46 -10" stroke={C.rose} strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M-6 168v24M26 168v24" stroke="#c98a3c" strokeWidth={10} strokeLinecap="round" /></g>;
// 02027 見出し2：止まり木のオウムが、そっくり同じ「？」を返す
const S2: React.FC<P> = ({o}) => {
  const t = useT(o);
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 76% 40%,#1d4a44,#0a0d18 66%)'}} /><Svg><Glow x={1560} y={360} r={560} o={0.35} color="#9be0b8" /><path d="M1380 612H1780M1580 612V880" stroke="#8a5a22" strokeWidth={26} strokeLinecap="round" /><Parrot x={1570} y={398} s={1.15} t={t} open={Math.max(0, Math.sin(t * 8))} />
      {[0, 1, 2].map((i) => { const u = ((t - o) * 0.42 + i / 3) % 1, inn = u < 0.5, v = inn ? u * 2 : (u - 0.5) * 2, x = inn ? mix(1010, 1400, v) : mix(1400, 1010, v), y = inn ? 620 - 60 * Math.sin(v * Math.PI) : 330 - 50 * Math.sin(v * Math.PI); return <g key={i} transform={`translate(${x},${y})`} opacity={Math.min(1, Math.min(v, 1 - v) * 6)}><circle r={46} fill={inn ? '#cfd8ea' : '#f3c9c2'} /><Tx x={0} y={22} size={62}>？</Tx></g>; })}</Svg>
    <Head t={t} at={o + 0.1} no="危険信号2" title={['女性からの質問が', '「オウム返し」', 'しかない']} x={130} y={230} size={92} /><Foot from={880} /></AbsoluteFill>;
};

// 02028 会話が卓球になる。打った質問が、同じ形で返ってくる
const Racket: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => <g transform={`translate(${x},${y}) rotate(${r})`}><rect x={-9} y={30} width={18} height={56} rx={6} fill="#c98a3c" /><circle r={46} fill={c} stroke="#3a1018" strokeWidth={5} /></g>;
const S2b: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02028', '「休日'), b = K('02028', '「〇〇'), hits = [a - 0.2, b - 0.1, b + 1.6, b + 2.5, b + 3.4], n = hits.filter((x) => t >= x).length - 1, u = n < 0 ? 0 : n > 3 ? lin(t, hits[4], hits[4] + 0.9) : lin(t, hits[n], n === 0 ? hits[1] : hits[n + 1]), toW = n % 2 === 0, v = n === 0 ? lin(u, 0, 0.55) : u, bx = n < 0 ? 545 : toW ? mix(545, 1375, v) : mix(1375, 545, v), by = 590 - 200 * Math.sin(v * Math.PI) + 0;
  const sw = (i: number) => hits.reduce((s, h, j) => s + (j % 2 === i ? io(t, h - 0.25, h + 0.35, 0.22) : 0), 0);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#16294a,#1a1830)'}} /><Cam t={t} a={o} b={L('02029')} from={[1, 0, 0]} to={[1.05, 0, 0]}><Svg><City t={t} y={60} h={700} px={(bx - 960) / 700} /><rect y={60} width={1920} height={800} fill="#16203c" opacity={0.6} /><Lamp x={960} y={70} t={t} s={2} cone={760} /><rect y={860} width={1920} height={220} fill="#0a0d1a" />
      <Person t={t} who="m" x={400} y={866 - 438 * 0.9} s={0.9} arm={0.55 + 0.35 * sw(0)} lean={8 * sw(0)} /><Masked t={t} x={1520} y={866 - 438 * 0.9} s={0.9} arm={0.55 + 0.35 * sw(1)} lean={8 * sw(1)} />
      <Racket x={548} y={600 - 40 * sw(0)} r={-30 + 40 * sw(0)} c="#b8223c" /><Racket x={1372} y={600 - 40 * sw(1)} r={30 - 40 * sw(1)} c="#33559a" />
      <path d="M520 690H1400L1450 740H470z" fill="#1f6f8a" /><path d="M470 740H1450V760H470z" fill="#154a5e" /><path d="M560 760V866M1360 760V866" stroke="#46557e" strokeWidth={16} /><rect x={950} y={630} width={20} height={92} fill="#f3ece0" opacity={0.85} />
      {n >= 0 && <g><path d={`M${bx - (toW ? 90 : -90)} ${by + 26}L${bx} ${by}`} stroke="#fff" strokeWidth={12} opacity={0.3} strokeLinecap="round" /><circle cx={bx} cy={by} r={30} fill="#fff8ea" stroke={C.gold} strokeWidth={5} /><Tx x={bx} y={by + 14} size={38}>？</Tx></g>}</Svg></Cam>
    <Bubble t={t} at={a} x={150} y={104} rows={['休日は', '何してるの？']} size={56} tone="gold" side="l" /><Bubble t={t} at={b} x={1180} y={104} rows={['〇〇さんは', '何されてるんですか？']} size={56} tone="rose" side="r" /><Foot from={880} /></AbsoluteFill>;
};

// 02029 返ってきた球の大写し。ハートに見えたものが、くるりと回ると「礼儀作法」
const S2c: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02029', '「俺に'), z = K('02029', 'ただの'), f = lin(t, z, z + 0.6), sc = Math.abs(Math.cos(f * Math.PI)), ap = back((t - o - 0.1) / 0.7);
  return <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(110deg,${f > 0.5 ? '#1a2440,#0c1224' : '#6a1c34,#2a0f20'})`}} /><Svg>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1960} ${250 + i * 90}H${1560 + ((i * 53 + t * 200) % 120)}`} stroke="#fff" strokeWidth={8} opacity={0.18} strokeLinecap="round" />)}<Glow x={1250} y={440} r={520} o={0.5} color={f > 0.5 ? '#9cb4e8' : '#ff8a9a'} />
      <rect y={860} width={1920} height={220} fill="#154a5e" /><rect y={852} width={1920} height={12} fill="#f3ece0" opacity={0.7} />
      <Person t={t} who="m" x={440} y={860 - 438 * 0.88 - (f < 0.5 ? 34 * Math.abs(Math.sin(t * 5)) : 0)} s={0.88} arm={f < 0.5 ? 0.95 : 0.1} blush={1 - f} droop={f} />
      <g transform={`translate(1250,${440 + Math.sin(t * 2) * 8}) scale(${ap * Math.max(0.04, sc)},${ap})`}><circle r={250} fill="#fff8ea" stroke={C.gold} strokeWidth={10} /><path d="M-170 -130Q-120 -190 -40 -206" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none" />{f < 0.5 ? <Heart t={t} x={0} y={0} s={2.2} /> : <><Tx x={0} y={-14} size={100} serif fill="#33456b">礼儀</Tx><Tx x={0} y={100} size={100} serif fill="#33456b">作法</Tx></>}</g></Svg>
    <Bubble t={t} at={a} until={z + 0.1} x={110} y={112} rows={['俺に興味がある！']} size={62} tone="gold" side="l" /><Label t={t} at={z + 0.5} x={60} w={840} y={150} size={74} serif color="#cfe0ff">ただのピンポン返球</Label><Foot from={890} /></AbsoluteFill>;
};

// 02030 地面の断面。女が自分からスコップで掘り、2つ目の質問で「心」の近くまで届く
const S2d: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02030', '「えっ'), b = K('02030', '「その時'), z = K('02030', 'もう1段'), d1 = out3(lin(t, a - 0.2, a + 1.4)), d2 = out3(lin(t, b, b + 1.6)), fl = 400 + 170 * d1 + 190 * d2, dg = io(t, o + 1, z + 0.6), sw = Math.sin(t * 6) * dg;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#141c3a,#2a2340 40%)'}} /><Cam t={t} a={o} b={L('02031')} from={[1.06, 0, 30]} to={[1, 0, 0]}><Svg><City t={t} y={60} h={340} px={Math.sin(t * 0.3)} />
      <rect y={400} width={1920} height={170} fill="#7a5636" /><rect y={570} width={1920} height={190} fill="#5d3a2c" /><rect y={760} width={1920} height={330} fill="#4a1c28" /><rect y={394} width={1920} height={14} fill="#6f9a5a" />{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={(i * 283) % 1920} cy={440 + (i * 97) % 420} rx={20 + i % 3 * 8} ry={11} fill="#000" opacity={0.14} />)}
      <Glow x={1040} y={840} r={360} o={0.2 + 0.6 * d2} color="#ff5a70" /><Heart t={t} x={1040} y={834} s={0.9} warm={d2 > 0.6 ? 1 : 0.3} beat={0.4 + d2} />
      <rect x={880} y={390} width={320} height={fl - 388} fill="#1c1220" /><rect x={880} y={fl - 6} width={320} height={8} fill="#a0704a" />
      <Person t={t} who="m" x={440} y={400 - 438 * 0.52} s={0.52} look={0.5} lean={6} col={GOLDMAN} nod={8} /><g transform={`translate(700,400)`}><rect x={-6} y={-120} width={12} height={120} fill="#8a5a22" /><rect x={-128} y={-196} width={256} height={84} rx={8} fill="#fbf6ea" /><Tx x={0} y={-140} size={38}>あなたの答え</Tx></g>
      <Person t={t} who="w" x={990} y={fl - 438 * 0.62} s={0.62} arm={0.5 + 0.2 * sw} lean={10 + 6 * sw} talk={t > a && t < z ? 0.4 : 0} blush={0.6} /><g transform={`translate(1090,${fl - 160}) rotate(${-18 + 14 * sw})`}><rect x={-6} y={-60} width={12} height={150} rx={6} fill="#c98a3c" /><path d="M-30 84H30V130Q0 170 -30 130z" fill="#aeb7cf" /></g>
      {[0, 1, 2, 3, 4].map((i) => { const u = (t * 1.3 + i / 5) % 1; return <circle key={i} cx={1110 + 130 * u * (i % 2 ? 1 : 0.6)} cy={fl - 30 - 190 * Math.sin(u * Math.PI)} r={9 + i % 3 * 4} fill="#8a5f3e" opacity={dg * (1 - u)} />; })}</Svg></Cam>
    <Bubble t={t} at={a} x={1260} y={200} rows={['えっ、なんで', '始めたんですか？']} size={54} tone="rose" side="l" /><Bubble t={t} at={b} x={1260} y={480} rows={['その時', 'どう思ったんですか？']} size={54} tone="rose" side="l" />
    <Telop33 t={t} at={z} until={L('02031') - 0.05} fx="join" rows={[[['もう1段', true]], [['深く掘る', false]]]} x={60} w={780} y={530} size={116} /><Foot from={890} /></AbsoluteFill>;
};

// 02031 見出し3：15分目と2時間目の写真。どちらも同じ、ぼやけたままの仮面
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02031', '開始15分'), b = K('02031', '2時間目');
  const ph = (x: number, s: string, at: number, r: number) => { const q = on(t, at, 0.6); return <g opacity={q} transform={`translate(${x},${(1 - q) * 120}) rotate(${r},310,600)`}><rect x={8} y={394} width={620} height={490} fill="#000" opacity={0.35} /><rect y={380} width={620} height={490} fill="#fbf6ea" /><clipPath id={`ph2${x}`}><rect x={24} y={404} width={572} height={360} /></clipPath><g clipPath={`url(#ph2${x})`}><rect x={24} y={404} width={572} height={360} fill="#3a2030" /><Glow x={310} y={420} r={360} o={0.5} /><Masked t={0} x={310} y={600} s={1.3} />{Array.from({length: 48}, (_, i) => { const c = i % 8, w = Math.floor(i / 8), dx = c - 3.1, dy = w - 2.6, in1 = dx * dx + dy * dy < 7.5; return in1 ? <rect key={i} x={132 + c * 45} y={404 + w * 45} width={45.5} height={45.5} fill={['#fffaf0', '#f0e3cc', '#ffe0d6', '#e8cfa0', '#fff3e0'][(i * 7 + w * 3) % 5]} opacity={0.82} /> : null; })}</g><Tx x={310} y={836} size={52} serif>{s}</Tx></g>; };
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%,#33304c,#0b0b18 70%)'}} /><Svg><Glow x={960} y={600} r={760} o={0.25} />{ph(270, '開始15分', a - 0.1, -2)}{ph(1030, '2時間目', b - 0.1, 2)}<Tx x={960} y={650} size={110} fill={C.key} o={on(t, b + 0.7)}>＝</Tx></Svg>
    <Head t={t} at={o + 0.05} no="危険信号3" title={['開始15分と、2時間目の', '「解像度」がまったく変わらない']} x={270} y={96} size={70} /><Foot from={890} /></AbsoluteFill>;
};

// 02032-33 早回しの2時間。ろうそくは縮み、皿は空き、月は動くのに、女だけが1ミリも動かない
const S3b: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('02032', '同じ丁寧'), K('02032', '口元'), K('02032', '崩れない')], b = K('02033', '1ミリ'), z = K('02033', '100パーセント'), h = lin(t, o + 0.3, b), ee = E('02033');
  return <AbsoluteFill><Cam t={t} a={o} b={ee} from={[1, 0, 0]} to={[1.1, -40, 0]}><AbsoluteFill style={{background: 'linear-gradient(#150d18,#2a1620)'}} /><Svg><clipPath id="w32"><rect x={90} y={96} width={900} height={500} /></clipPath><rect x={90} y={96} width={900} height={500} fill="#0a1328" /><g clipPath="url(#w32)"><circle cx={mix(420, 900, h)} cy={156} r={44} fill="#f6e6bd" /><City t={t} x={90} y={180} w={900} h={420} px={h * 2 - 1} /></g><rect x={90} y={96} width={900} height={500} fill="none" stroke="#4a3026" strokeWidth={14} /><Lamp x={1440} y={150} t={0} s={1.5} cone={760} />
      <Masked t={0.6} x={1440} y={490} s={1.3} arm={1.5} /><rect x={1206} y={300} width={400} height={520} rx={20} fill="none" stroke={C.key} strokeWidth={8} strokeDasharray="26 16" opacity={on(t, b - 0.2)} />
      <path d="M40 800Q960 750 1880 800L1960 1080H-40z" fill="#e9ddc9" /><g transform="translate(860,820)"><rect x={-20} y={-110 + 80 * h} width={40} height={110 - 80 * h} rx={6} fill="#f1e3c8" /><Glow x={0} y={-130 + 80 * h} r={150} o={0.5} /><path d={`M0 ${-176 + 80 * h + 5 * Math.sin(t * 9)}C18 ${-146 + 80 * h} 16 ${-124 + 80 * h} 0 ${-116 + 80 * h}C-16 ${-124 + 80 * h} -18 ${-146 + 80 * h} 0 ${-176 + 80 * h + 5 * Math.sin(t * 9)}z`} fill="#ffc45e" /></g><Dish x={1190} y={838} s={1.1} eaten={h} /><Wine x={1010} y={846} s={1.1} t={t} fill={0.75 - 0.6 * h} /><Clock x={250} y={240} r={104} h={0.25 + 1.75 * h} /></Svg></Cam>
    {['丁寧な敬語', '口元に手', '崩れない姿勢'].map((s, i) => <div key={s} style={{position: 'absolute', left: 430 - (1 - on(t, ks[i])) * 60, top: 180 + i * 112, opacity: on(t, ks[i]) * (1 - lin(t, b - 0.4, b)), background: '#fbf6ea', color: '#1a1426', borderLeft: `14px solid ${C.rose}`, fontFamily: F.sans, fontWeight: 900, fontSize: 56, padding: '10px 36px', borderRadius: 8, whiteSpace: 'nowrap'}}>{s}</div>)}
    <Label t={t} at={b} until={z - 0.05} x={280} w={620} y={330} size={72} serif color={C.white}>1ミリも動かない</Label><Telop33 t={t} at={z} until={L('02034') - 0.05} fx="brush" rows={[[['100パーセント', false]], [['温度差', true]]]} x={340} w={760} y={190} size={98} /><Foot from={880} /></AbsoluteFill>;
};

// 02034-35 崩れていく2時間。仮面にひび→前のめり→吹き出した拍子に仮面が落ち、心電図が大きく跳ねる
const S3c: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('02034', '「崩れる'), a = K('02035', 'タメ口'), b = K('02035', '前のめり'), c = K('02035', '素の声'), cr = lin(t, o + 1, z + 0.4), off = lin(t, c, c + 1.1), lv = (x: number) => 0.14 + 0.2 * lin(x, z, a) + 0.32 * lin(x, a, c), lg = on(t, c + 0.1);
  return <AbsoluteFill><Cam t={t} a={a - 0.4} b={c + 0.6} from={[1, 0, 0]} to={[1.1, -60, 20]}><Bar t={t} top={780} px={Math.sin(t * 0.3)} front={<><Wine x={700} y={812} t={t} fill={0.3} /><Wine x={1010} y={812} t={t} fill={0.2} /></>}><Glow x={1240} y={500} r={620} o={0.25 + 0.35 * lg} color="#ff9a6a" /><Person t={t} who="m" x={500} y={520} s={1.05} col={GOLDMAN} talk={t < z ? 0.5 : 0} lean={6 * lg} surprise={lg * Math.abs(Math.sin(t * 7))} />
      <Masked t={t} x={1260 - 70 * on(t, b)} y={520} s={1.05} crack={cr} off={off} m={1 - lin(off, 0.9, 1)} lean={15 * on(t, b)} talk={t > a ? 0.5 : 0} surprise={lg * (0.6 + 0.6 * Math.sin(t * 13))} arm={0.3 * on(t, a) + 0.4 * lg} blush={lg} />
      {lg > 0 && [-50, -15, 20].map((r, i) => <path key={i} d="M0 -110v-46" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" transform={`translate(1140,440) rotate(${r})`} opacity={lg} />)}</Bar></Cam>
    <Svg><Monitor t={t} x={90} y={96} w={640} h={240} level={lv} note={t > a ? '動いている' : undefined} sec={4} /></Svg>
    <Shade x={760} y={50} w={1140} h={300} o={0.9 * on(t, z - 0.2)} /><Telop33 t={t} at={z} until={L('02035') + 0.05} fx="turn" rows={[[['どこかが', false], ['崩れる', true]]]} x={780} w={1100} y={130} size={118} />
    {([['タメ口が混ざる', a, b], ['前のめりになる', b, c], ['素の声で吹き出す', c, 1e9]] as [string, number, number][]).map(([s, p, q]) => <Label key={s} t={t} at={p} until={q + 0.05} x={860} w={940} y={130} size={84} serif color={C.cyan}>{s}</Label>)}<Foot from={880} /></AbsoluteFill>;
};

// 02036 巨大な仮面にはしごをかけ、のみを打つ男。2時間たっても、ひび一つ入らない
const S3d: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('02036', 'ヒビ'), u = ((t * 1.7) % 1), hit = u > 0.5 ? 1 - lin(u, 0.5, 0.62) : lin(u, 0, 0.5), sp = t < z + 0.6 ? 1 - lin(u, 0.55, 0.95) : 0, wk = 1 - on(t, z + 0.6), h = lin(t, o, z) * 2;
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 66% 45%,#33405f,#0a0c18 70%)'}} /><Cam t={t} a={o} b={L('02055')} from={[1.12, -60, 0]} to={[1, 0, 0]}><Svg><Glow x={1300} y={420} r={720} o={0.3} /><rect y={862} width={1920} height={220} fill="#080910" /><circle cx={1330} cy={492} r={366} fill="#8a5a22" /><circle cx={1314} cy={488} r={364} fill="#d9b36a" /><Mask t={0} x={1296} y={484} s={4.7} />
      <path d="M770 870L880 330M860 870L956 330" stroke="#a87a3c" strokeWidth={14} strokeLinecap="round" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${788 + i * 15} ${800 - i * 72}H${873 + i * 13}`} stroke="#a87a3c" strokeWidth={11} />)}
      <Person t={t} who="m" x={822} y={662 - 438 * 0.66} s={0.66} arm={0.8 + 0.5 * hit * wk} droop={1 - wk} lean={5} /><g transform={`translate(${925},${430 - 62 * hit * wk + 60 * (1 - wk)}) rotate(${-50 * hit * wk})`}><rect x={-6} y={-8} width={12} height={76} rx={5} fill="#c98a3c" /><rect x={-34} y={-30} width={68} height={32} rx={6} fill="#aeb7cf" /></g>
      {sp > 0 && [-60, -25, 10, 45].map((r) => <path key={r} d={`M${-30 - 40 * (1 - sp)} 0h-26`} stroke={C.cyan} strokeWidth={8} strokeLinecap="round" transform={`translate(966,440) rotate(${r})`} opacity={sp} />)}
      <Clock x={330} y={330} r={130} h={h} /></Svg></Cam><Label t={t} at={z - 0.2} x={40} w={680} y={540} size={74} serif color={C.white}>ヒビ一つ、入らず</Label><Label t={t} at={o + 0.4} x={90} w={480} y={480} size={44} color={C.cyan} until={z - 0.25}>2時間かけても</Label><Foot from={890} /></AbsoluteFill>;
};

// 02037 夜の部屋。先週を思い出した男の背すじが凍る
const Z: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02055', '「うわ'), s = K('02055', '冷や汗'), m = on(t, o + 0.4);
  return <AbsoluteFill><Cam t={t} a={o} b={L('02056')} from={[1, 0, 0]} to={[1.1, 60, 0]}><Room t={t} who="m" win={false} lamp={0.8}><Bed x={980} y={840} w={800} col="#33456b" /><Person t={t} who="m" x={620} y={830 - 438} s={1} arm={1.25 * on(t, a)} surprise={0.7 * io(t, a, a + 0.6, 0.2) + 0.25 * Math.sin(t * 30) * on(t, s)} droop={0.5 * on(t, s)} />
      {[0, 1, 2, 3].map((i) => { const u = (t * 0.8 + i * 0.27) % 1; return <path key={i} transform={`translate(${[545, 560, 690, 575][i]},${285 + i * 22 + u * 110}) scale(1.2)`} d="M0 -20C13 0 15 9 0 17C-15 9 -13 0 0 -20z" fill="#9cc8ff" opacity={on(t, a + 0.3) * (1 - u)} />; })}
      <g opacity={m} transform="translate(1380,330)"><path d="M-330 120C-440 110 -440 -60 -320 -80C-310 -200 -120 -240 -40 -170C60 -250 260 -210 280 -90C410 -80 410 110 300 120z" fill="#0c1430" stroke="#8fa3d8" strokeWidth={7} /><circle cx={-400} cy={150} r={24} fill="#8fa3d8" /><circle cx={-480} cy={150} r={14} fill="#8fa3d8" /><Person t={t} who="m" x={-190} y={-40} s={0.36} talk={0.7} /><Masked t={t} x={190} y={-40} s={0.36} /><path d="M-290 48H290L302 119H-302z" fill="#e9ddc9" /><path d="M-90 -60H100" stroke="#a9b6d8" strokeWidth={7} strokeLinecap="round" /></g></Room></Cam>
    <Bubble t={t} at={a} x={840} y={540} rows={['うわ、先週の', 'デートこれだった']} size={60} tone="gold" side="l" /><Foot from={890} /></AbsoluteFill>;
};

// 02038 本丸：城の大手門が開き、灯りがあふれる
const Ca: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('02056', '本丸'), g = on(t, o + 0.6, 1.8), roof = (y: number, w: number, h: number) => <path d={`M${960 - w / 2 - 50} ${y}Q${960 - w / 2 + 20} ${y - 14} ${960 - w / 2 + 70} ${y - h}H${960 + w / 2 - 70}Q${960 + w / 2 - 20} ${y - 14} ${960 + w / 2 + 50} ${y}z`} fill="#26324f" stroke="#d9b36a" strokeWidth={5} />;
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#0a1026,#3a1c34 80%)'}} /><Cam t={t} a={o} b={L('02057')} from={[1, 0, 0]} to={[1.1, -140, -20]}><Svg style={{overflow: 'visible'}}><circle cx={1560} cy={230} r={90} fill="#f6e6bd" opacity={0.9} /><Glow x={1560} y={230} r={340} o={0.4} />
      <path d="M560 860L640 640H1280L1360 860z" fill="#4a4a5e" />{Array.from({length: 18}, (_, i) => <rect key={i} x={640 + (i % 6) * 108 - (Math.floor(i / 6) % 2) * 30} y={656 + Math.floor(i / 6) * 68} width={96} height={56} rx={10} fill="#5a5a70" />)}
      <rect x={700} y={480} width={520} height={166} fill="#efe6d8" />{roof(486, 540, 66)}<rect x={770} y={320} width={380} height={104} fill="#efe6d8" />{roof(326, 400, 60)}<rect x={840} y={196} width={240} height={74} fill="#efe6d8" />{roof(202, 250, 74)}{[[740, 530], [1120, 530], [810, 350], [1050, 350]].map(([x, y], i) => <rect key={i} x={x} y={y} width={60} height={42} fill="#ffcf7d" opacity={0.85} />)}
      <rect x={840} y={580} width={240} height={282} fill="#ffdf9e" /><Glow x={960} y={740} r={200 + 260 * g} o={0.8 * g} /><g transform={`translate(840,0) scale(${1 - 0.86 * g},1)`}><rect y={580} width={120} height={282} fill="#5b3420" stroke="#d9b36a" strokeWidth={5} /></g><g transform={`translate(1080,0) scale(${-(1 - 0.86 * g)},1)`}><rect y={580} width={120} height={282} fill="#5b3420" stroke="#d9b36a" strokeWidth={5} /></g><rect x={816} y={562} width={288} height={26} fill="#3a2418" />
      <rect x={-200} y={858} width={2500} height={260} fill="#0a0814" /><path d={`M860 862H1060L${1060 + 260 * g} 1080H${860 - 260 * g}z`} fill="#ffcf7d" opacity={0.25 * g} /><Person t={t} who="m" x={mix(380, 700, lin(t, o, z + 0.8))} y={866 - 438 * 0.46} s={0.46} walk={t < z + 0.8 ? 1 : 0} /></Svg></Cam>
    <Telop33 t={t} at={K('02056', 'いよいよ') - 0.2} until={L('02057') - 0.05} fx="beam" rows={[[['いよいよ', false]], [['本丸', true]]]} x={1170} w={720} y={350} size={124} /><Foot from={890} /></AbsoluteFill>;
};

// 02039 壁いっぱいの心電図。どれだけ話しても一本線。2人は手前の影になる
const Fb: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02057', '1ミリも'), m = K('02057', '仮面を');
  return <AbsoluteFill><AbsoluteFill style={{background: '#060a16'}} /><Cam t={t} a={o} b={L('02058')} from={[1, 0, 0]} to={[1.05, 0, 20]}><Svg><Monitor t={t} x={90} y={96} w={1740} h={500} level={() => 0} label="彼女の心の動き" note="1ミリも動いていない" color="#a9b6d8" sec={6} /><Glow x={960} y={420} r={620} o={0.2} color="#8fb4ff" />
      <Person t={t} who="m" x={520} y={600} s={0.9} talk={0.8} arm={0.5 + 0.3 * Math.sin(t * 3)} dim={0.4} /><Masked t={t} x={1400} y={600} s={0.9} nod={6 * Math.max(0, Math.sin(t * 2.4))} /><path d="M260 830Q960 790 1660 830L1740 1080H180z" fill="#3a3448" /><Wine x={760} y={866} t={t} /><Wine x={1170} y={866} t={t} />
      {[0, 1, 2, 3].map((i) => { const u = ((t - o) * 0.5 + i / 4) % 1; return <rect key={i} x={mix(640, 1210, u) - 30} y={560 - 40 * Math.sin(u * Math.PI)} width={60 - 30 * u} height={14} rx={7} fill="#cfd8ea" opacity={Math.min(1, u * 5) * (1 - u)} />; })}</Svg></Cam>
    <Label t={t} at={a} until={m} x={90} w={1740} y={236} size={110} serif color={C.white}>なぜ、動かない？</Label><Label t={t} at={m} x={90} w={1740} y={236} size={110} serif color={C.white}>なぜ、外れない？</Label><Foot from={870} /></AbsoluteFill>;
};

// 02040 城の地下へ。灯りを持って階段を降り、体に触れない距離のまま、奥の「心」の錠が開く
const Fc: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02058', '根本原因'), b = K('02058', '体には'), h = K('02058', '女性の心'), w = K('02058', '具体的'), z = K('02058', '具体的'), p = lin(t, o + 0.2, h), st = Math.min(5, p * 6), n = Math.floor(st), f = st - n, px = 330 + st * 130, py = 430 + (n + Math.min(1, f * 2)) * 72, op = on(t, h, 1.4), sx = (i: number) => 260 + i * 130;
  return <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(115deg,#0c1024,#2a0f20 60%,#5b1530)`}} /><Cam t={t} a={o} b={E('tail')} from={[1.14, 90, 30]} to={[1, 0, 0]}><Svg>
      {Array.from({length: 40}, (_, i) => <rect key={i} x={(i % 8) * 250 - (Math.floor(i / 8) % 2) * 120} y={90 + Math.floor(i / 8) * 150} width={236} height={136} rx={10} fill="#fff" opacity={0.025} />)}
      <Glow x={1500} y={480} r={420 + 300 * op} o={0.35 + 0.5 * op} color="#ff5a70" /><path d={`M-40 430H${sx(0)}${Array.from({length: 6}, (_, i) => `V${430 + i * 72}H${sx(i + 1)}`).join('')}V862H1960V1100H-40z`} fill="#17101e" /><path d={`M-40 430H${sx(0)}${Array.from({length: 6}, (_, i) => `V${430 + i * 72}H${sx(i + 1)}`).join('')}V862H1960`} fill="none" stroke="#8a5a50" strokeWidth={6} />
      <path d="M1230 862V460A270 270 0 0 1 1770 460V862z" fill="#2a0f1c" stroke={C.gold} strokeWidth={12} />
      <Person t={t} who="w" x={1560} y={862 - 438 * 0.86} s={0.86} look={-0.5} blush={op} /><g><Masked t={t} x={1560} y={862 - 438 * 0.86} s={0.86} off={lin(t, h + 0.4, h + 1.7)} m={1 - lin(t, h + 1.5, h + 1.7)} blush={op} /></g>
      <Heart t={t} x={1555} y={600} s={0.35 + 0.45 * op} warm={op > 0.3 ? 1 : 0.2} beat={0.4 + op} o={0.4 + 0.6 * op} />
      <Glow x={px + 90} y={py - 190} r={260} o={0.6} /><Person t={t} who="m" x={px} y={py - 438 * 0.66} s={0.66} col={GOLDMAN} walk={p < 1 ? 1 : 0} arm={0.8} /><g transform={`translate(${px + 118},${py - 228})`}><rect x={-6} y={0} width={12} height={70} rx={4} fill="#8a5a22" /><path d={`M0 ${-52 - 6 * Math.sin(t * 11)}C22 -22 20 0 0 6C-20 0 -22 -22 0 ${-52 - 6 * Math.sin(t * 11)}z`} fill="#ffb84a" /></g>
      <g opacity={io(t, b, w)}><path d="M1140 560H1420" stroke={C.cyan} strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" /><path d="M1140 530v60M1420 530v60" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" /></g></Svg></Cam>
    <Label t={t} at={o + 0.1} x={90} w={700} y={110} size={76} align="left" serif color={C.cyan}>ここから</Label>{([['根本原因', a], ['具体的なやり方', w]] as [string, number][]).map(([s, at], i) => <Label key={s} t={t} at={at} x={470} w={760} y={[110, 230][i]} size={76} align="left" serif>{s}</Label>)}<Label t={t} at={b} until={w} x={1140} w={390} y={486} size={40} color={C.cyan}>指一本 触れない</Label><Foot from={885} /><AbsoluteFill style={{background: '#03050b', opacity: lin(t, E('tail') - 0.7, E('tail'))}} /></AbsoluteFill>;
};
// 02037 4つの駅。灯った心を乗せた線が進むたび、熱が抜けて石になっていく
const Tl: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('02037', '「波風'), z = K('02037', '静かに'), p = lin(t, a + 0.3, z + 0.8), st = ['開始15分', '開始45分', '開始90分', '解散直後'], X = (i: number) => 330 + i * 420, hx = mix(X(0), X(3), p);
  return <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(90deg,#4a1c34,#1a1630 55%,#070a14)`}} /><Cam t={t} a={o} b={L('02038')} from={[1.08, 60, 0]} to={[1, 0, 0]}><Svg><path d={`M${X(0)} 620H${X(3)}`} stroke="#4a5578" strokeWidth={14} strokeLinecap="round" /><path d={`M${X(0)} 620H${hx}`} stroke={C.rose} strokeWidth={14} strokeLinecap="round" opacity={1 - 0.7 * p} />
      {st.map((s, i) => { const q = on(t, mix(a + 0.3, z + 0.8, i / 3) - 0.3); return <g key={s} opacity={0.3 + 0.7 * q}><circle cx={X(i)} cy={620} r={26} fill="#0c1024" stroke={i < 3 ? C.gold : '#8fa3c8'} strokeWidth={9} /><Tx x={X(i)} y={720} size={48} serif fill={i < 3 ? C.white : '#a9b6d8'}>{s}</Tx></g>; })}
      <Glow x={hx} y={430} r={360} o={0.75 * (1 - p)} color="#ff6a7a" /><Heart t={t} x={hx} y={430} s={1.15 - 0.3 * p} warm={1 - p} beat={1.3 * (1 - p)} o={1} /></Svg></Cam>
    <Telop33 t={t} at={z} until={L('02038') - 0.05} fx="rise" rows={[[['静かに', false], ['恋が死ぬ', true]]]} y={130} size={112} /><Foot from={890} /></AbsoluteFill>;
};

export const SCENES: Scene[] = [{from: 'chap', comp: Door}, {from: '02001', comp: A}, {from: '02003', comp: B}, {from: '02004', comp: D}, {from: '02005', comp: G, in: 'up'}, {from: '02006', comp: H}, {from: '02007', comp: I}, {from: '02009', comp: J}, {from: '02011', comp: M}, {from: '02012', comp: N}, {from: '02013', comp: Q}, {from: '02019', comp: R}, {from: '02020', comp: U}, {from: '02021', comp: V, in: 'up'}, {from: '02022', comp: W}, {from: '02023', comp: S1}, {from: '02024', comp: S1b, in: 'slide'}, {from: '02025', comp: S1c}, {from: '02026', comp: S1d}, {from: '02027', comp: S2}, {from: '02028', comp: S2b, in: 'slide'}, {from: '02029', comp: S2c}, {from: '02030', comp: S2d}, {from: '02031', comp: S3}, {from: '02032', comp: S3b}, {from: '02034', comp: S3c, in: 'wipe'}, {from: '02036', comp: S3d}, {from: '02037', comp: Tl}, ...Ev.SCENES, {from: '02055', comp: Z}, {from: '02056', comp: Ca, in: 'up'}, {from: '02057', comp: Fb}, {from: '02058', comp: Fc}];

