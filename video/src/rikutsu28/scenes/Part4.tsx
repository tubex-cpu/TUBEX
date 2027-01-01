// パート4「善意の落とし穴」（4001〜4052）。時刻は clock(4) の L／E／K で台本の行と言葉から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter28';
import {C, Cam, F, Label, P, Telop28, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble28, DinnerStage, Dish, Foot, HeadView, Person, Talk} from '../cast';
import {Molecule} from '../../rikutsu19/Kit19';

const {L, E, K} = clock(4);
const GOLD = '#ffe2a8', GRAY = '#6d7387', SOIL = '#1c2340', PAPER = '#f3ece0', INK = '#1b1420';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; serif?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 40, c = C.white, serif, a = 'middle', o = 1, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o} letterSpacing={1}>{children}</text>;
/** 足もとの高さ g で立たせる棒人間 */
const Stand: React.FC<Omit<React.ComponentProps<typeof Person>, 'y'> & {g: number}> = ({g, s = 1, ...r}) => <Person {...r} s={s} y={g - 450 * s} />;
/** 1つの場面の中のカット割り */
const Cut: React.FC<{t: number; a: number; b: number; children: React.ReactNode}> = ({t, a, b, children}) => t < a - 0.16 || t > b + 0.16 ? null : <AbsoluteFill style={{opacity: Math.min(lin(t, a - 0.15, a + 0.15), 1 - lin(t, b - 0.15, b + 0.15))}}>{children}</AbsoluteFill>;
const HEART = 'M0 86C-128 0 -92 -96 -34 -88C-14 -86 -4 -70 0 -58C4 -70 14 -86 34 -88C92 -96 128 0 0 86z';
const Heart: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.rose, o = 1}) => <path d={HEART} transform={`translate(${x},${y}) scale(${s})`} fill={c} opacity={o} />;
const ap = (t: number, at: number, d = 0.4) => out3(lin(t, at, at + d));

// 扉：「善意」と書かれたふたの上を、彼が機嫌よく歩いて、そのまま落ちる
const Chap: React.FC<P> = ({o}) => {
  const t = useT(o), op = out3(lin(t, 3.0, 3.35)), f = lin(t, 3.08, 3.6), wk = t > 0.7 && t < 3.0 ? 1 : 0, x = mix(1090, 1440, lin(t, 0.7, 3.0));
  return <AbsoluteFill>
    <Svg>
      <defs><linearGradient id="p4-pit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1020" /><stop offset="1" stopColor="#0a0408" /></linearGradient></defs>
      <rect x={1230} y={620} width={420} height={460} fill="url(#p4-pit)" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1270 + i * 100} 900l34 -84l34 84z`} fill="#59203a" opacity={0.7} />)}
      <Stand t={t} who="m" x={x} g={620 + 270 * f * f} s={0.62} look={1} walk={wk} lean={-26 * f} arm={f > 0 ? 1 : 0.15} col={op > 0.5 ? undefined : GOLD} />
      <path d="M0 620H1230V1080H0z M1650 620H1920V1080H1650z" fill={SOIL} /><path d="M0 620H1230M1650 620H1920" stroke="#5b678f" strokeWidth={6} />
      {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 1650 : 1230},620) rotate(${(i ? -1 : 1) * 88 * op})`}><rect x={i ? -210 : 0} width={210} height={70} fill={C.gold} stroke="#7d5f26" strokeWidth={4} /><Tx x={i ? -105 : 105} y={54} s={54} c="#3a2708" serif>{i ? '意' : '善'}</Tx></g>)}
      {[0, 1, 2, 3, 4, 5].map((i) => { const q = lin(t, 3.5, 4.4); return <circle key={i} cx={1440 + (i - 2.5) * 70 * (0.5 + q)} cy={840 - 130 * q * (1 + (i % 3) * 0.3)} r={20 + 26 * q} fill="#c9b9a8" opacity={q > 0 ? 0.4 * (1 - q) : 0} />; })}
    </Svg>
    <Foot from={880} />
    <Label t={t} at={0.4} x={120} y={150} w={900} size={62} color={C.gold} align="left" serif from="left">PART 4</Label>
    <Label t={t} at={0.9} x={120} y={252} w={900} size={72} align="left" serif from="left">大人の男性ほどハマる</Label>
    <Label t={t} at={1.5} x={120} y={365} w={1000} size={118} align="left" serif from="left" color={C.key}>善意の落とし穴</Label>
  </AbsoluteFill>;
};

// 4001 すごろく：1回目の次のマスが抜ける→ゴールが灰色に→3つのマスが穴だった
const A1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4001', 'なぜかいつも'), b = K('4001', '「嫌われて'), c = K('4001', '恋愛対象外'), th = K('4001', '3つの'), all = K('4001', 'すべてを'), good = K('4001', '良かれと');
  const jump = lin(t, o + 0.9, o + 1.5), gap = out3(lin(t, a + 0.3, a + 0.9)), rs = out3(lin(t, b - 0.2, b + 0.4)), dead = lin(t, c, c + 0.5), g3 = lin(t, good, good + 0.5);
  const X = (i: number) => 300 + i * 330;
  return <AbsoluteFill><Cam t={t} a={o} b={E('4001')} from={[1, 0, 0]} to={[1.05, 0, -10]}><Svg>
    {[0, 1, 2, 3, 4].map((i) => { const hole = i > 0 && i < 4 ? out3(lin(t, th + (i - 1) * 0.35, th + 0.4 + (i - 1) * 0.35)) : 0, drop = i === 1 ? gap * (1 - rs) : 0, sh = t > all && i > 0 && i < 4 ? Math.sin(t * 34 + i) * 5 * (1 - lin(t, all, all + 0.9)) : 0;
      return <g key={i} transform={`translate(${X(i) + sh},${670 + drop * 380}) rotate(${drop * 24})`} opacity={1 - drop}>
        <path d="M-125 -40H125L150 40H-150z" fill={hole > 0.5 ? '#0a0408' : i === 4 ? (dead > 0.5 ? '#3a3f52' : '#8e2a3f') : '#2d3a63'} stroke={hole > 0.5 ? C.rose : i === 4 ? C.rose : '#7b8bc0'} strokeWidth={5} /><path d="M-150 40H150V72H-150z" fill="#141a30" />
        {i === 0 && <Tx x={0} y={18} s={50}>1回目</Tx>}{i === 1 && hole < 0.5 && <Tx x={0} y={18} s={50}>2回目</Tx>}
        {hole > 0.5 && <Tx x={0} y={20} s={56} c={C.rose} serif>{i}</Tx>}
        {i === 4 && <Heart x={0} y={-100 + Math.sin(t * 2) * 5} s={0.85 - 0.15 * dead} c={dead > 0.5 ? GRAY : C.rose} />}
      </g>; })}
    <Stand t={t} who="m" x={X(0) - 320 * (1 - jump)} g={640 - Math.sin(jump * Math.PI) * 90} s={0.62} look={1} droop={Math.max(gap * (1 - rs), dead * (1 - g3)) * 0.9} col={g3 > 0.5 ? GOLD : undefined} arm={g3 * 0.6} />
  </Svg></Cam>
    <Label t={t} at={K('4001', '「悪気は') + 0.3} until={a} y={150} size={60} color={C.white}>悪気は一切ない</Label>
    <Label t={t} at={a} until={b} y={140} size={72} serif color={C.rose}>なぜか2回目につながらない</Label>
    <Label t={t} at={b} until={c - 0.2} y={150} size={60}>嫌われてはいない</Label>
    <Label t={t} at={c} until={th} y={140} size={72} serif color={C.rose}>なぜか恋愛対象外</Label>
    <Label t={t} at={good} y={140} size={84} serif color={C.cyan}>良かれと思って</Label></AbsoluteFill>;
};

// 4002-4003 100点の答案用紙が、そのまま落とし穴のふたになっている
const A2: React.FC<P> = ({o}) => {
  const t = useT(o), sc = K('4002', '100点'), so = K('4002', '社会人'), m = L('4003'), me = K('4003', '大人の'), un = K('4003', '無意識');
  const k = out3(lin(t, m - 0.2, m + 0.8)), wk = lin(t, me - 1.2, un), br = lin(t, un, un + 0.5), x = mix(200, 960, wk);
  return <AbsoluteFill><Svg>
    <g opacity={k}><rect x={700} y={650} width={520} height={430} fill="url(#p4-pit2)" /><defs><linearGradient id="p4-pit2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1426" /><stop offset="1" stopColor="#0a0408" /></linearGradient></defs>
      <path d="M0 650H700V1080H0z M1220 650H1920V1080H1220z" fill={SOIL} /><path d="M0 650H700M1220 650H1920" stroke="#5b678f" strokeWidth={6} />
      <Stand t={t} who="m" x={x} g={646 + 26 * br} s={0.72} look={1} walk={wk < 1 ? 1 : 0} col={GOLD} />
    </g>
    <g transform={`translate(960,${mix(470, 684, k)}) rotate(${-3 * (1 - k)}) scale(${mix(1, 1.06, k)},${mix(1, 0.1, k)})`}>
      <path d={`M-290 -345H290V345Q${150} ${345 + 260 * br} 0 ${345 + 300 * br}Q-150 ${345 + 260 * br} -290 345z`} fill={PAPER} />
      <g opacity={1 - k}>
        <Tx x={0} y={-262} s={50} c={INK} o={lin(t, so, so + 0.3)}>社会人の振る舞い</Tx><path d="M-240 -232H240" stroke={INK} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => { const at = o + 0.4 + i * 0.32; return <g key={i} transform={`translate(0,${-180 + i * 58})`}><rect x={-150} y={-12} width={[330, 280, 350, 240, 310][i]} height={14} rx={7} fill="#b9ae9e" /><circle cx={-205} cy={-5} r={22} fill="none" stroke="#d8213d" strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, at, at + 0.3)} /></g>; })}
        <g transform={`translate(0,250) rotate(-6) scale(${mix(1.5, 1, ap(t, sc, 0.35))})`} opacity={lin(t, sc, sc + 0.15)}><Tx x={0} y={20} s={150} c="#d8213d" serif>100点</Tx><path d="M-190 48Q0 34 190 46M-180 68Q0 56 180 66" fill="none" stroke="#d8213d" strokeWidth={7} strokeLinecap="round" /></g>
      </g>
    </g>
    <Tx x={960} y={706 + 14 * br} s={58} c="#d8213d" serif o={lin(k, 0.8, 1)}>100点</Tx>
    {br > 0 && [0, 1, 2, 3, 4].map((i) => { const q = (t * 0.9 + i * 0.21) % 1; return <rect key={i} x={760 + i * 95} y={740 + q * 160} width={14} height={14} fill={PAPER} opacity={(1 - q) * br} transform={`rotate(${q * 200} ${767 + i * 95} ${747 + q * 160})`} />; })}
  </Svg><Foot from={860} />
    <Label t={t} at={K('4002', '厄介')} until={m} x={90} y={400} w={480} size={76} serif color={C.rose}>厄介なこと</Label>
    <Label t={t} at={K('4003', '信頼')} y={112} size={62} serif color={C.cyan}>信頼を勝ち取ってきた大人の男性ほど</Label>
    <Label t={t} at={un} x={1290} y={520} w={560} size={64} serif color={C.rose}>無意識に</Label></AbsoluteFill>;
};

// 4004-4005 1つ目：ごちそうの回転台→「楽しませる」のつまみを最大限まで回す
const A3: React.FC<P> = ({o}) => {
  const t = useT(o), c = L('4005'), mx = K('4005', '最大限'), r = 0.3 * out3(lin(t, c + 0.2, c + 1.4)) + 0.7 * out3(lin(t, mx - 0.2, mx + 1.1));
  return <AbsoluteFill>
    <Cut t={t} a={o - 1} b={c - 0.1}><Svg><g opacity={0.5}>{Array.from({length: 9}, (_, i) => { const a = i * 0.698 + t * 0.55, z = Math.sin(a); return {i, a, z}; }).sort((p, q) => p.z - q.z).map(({i, a, z}) => <g key={i} opacity={0.4 + 0.3 * (z + 1)}><Dish x={960 + Math.cos(a) * 760} y={500 + z * 270} s={1.1 + z * 0.45} /></g>)}</g></Svg>
      <Telop28 t={t} at={o + 0.35} until={c + 0.05} fx="cutlery" y={365} size={108} rows={[[['1回目', true], ['で', false]], [['楽しませきる罠', false]]]} /></Cut>
    <Cut t={t} a={c - 0.1} b={999}><Svg>
      <Stand t={t} who="m" x={470} g={900} s={1.1} look={1} arm={0.75 + 0.1 * r} nod={r * Math.sin(t * 8) * 4} />
      <g transform="translate(1160,480)"><rect x={-330} y={-330} width={660} height={660} rx={50} fill="#151c34" stroke="#46527d" strokeWidth={6} />
        {Array.from({length: 21}, (_, i) => { const on = i / 20 <= r + 0.001; return <rect key={i} x={-7} y={-262} width={14} height={44} rx={6} fill={on ? (i > 14 ? C.rose : C.key) : '#37405f'} transform={`rotate(${-135 + i * 13.5})`} />; })}
        <g transform={`rotate(${-135 + 270 * r + (r > 0.98 ? Math.sin(t * 40) * 2 : 0)})`}><circle r={180} fill="#d9b36a" stroke="#7d5f26" strokeWidth={10} /><rect x={-13} y={-168} width={26} height={96} rx={13} fill="#3a2708" /></g>
        <Tx x={0} y={292} s={50}>楽しませる</Tx></g>
      {r > 0.7 && Array.from({length: 16}, (_, i) => { const q = (t * 0.8 + i * 0.137) % 1, a = i * 0.93; return <circle key={i} cx={1160 + Math.cos(a) * (340 + q * 260)} cy={480 + Math.sin(a) * (300 + q * 90)} r={9 * (1 - q) + 3} fill={[C.key, C.cyan, C.rose][i % 3]} opacity={1 - q} />; })}
    </Svg><Foot />
      <Label t={t} at={mx + 0.4} x={1500} y={440} w={400} size={76} serif color={C.rose}>最大限</Label></Cut>
  </AbsoluteFill>;
};

// 4006 夜の街の地図：1軒目2時間半→2軒目のバー→合計4時間
const A4: React.FC<P> = ({o}) => {
  const t = useT(o), h1 = K('4006', '2時間半'), go = K('4006', '「もう1軒'), b2 = K('4006', '2軒目'), tot = K('4006', '気づけば');
  const hr = 2.5 * out3(lin(t, h1 - 0.3, h1 + 1.2)) + 1.5 * out3(lin(t, tot - 0.4, tot + 1.2)), w = lin(t, b2 - 0.6, tot - 0.2), px = mix(400, 980, w), py = mix(690, 440, w);
  const arc = (a: number, b: number, r: number) => { const p = (d: number) => [Math.sin(d) * r, -Math.cos(d) * r]; const [x1, y1] = p(a), [x2, y2] = p(b); return `M0 0L${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}z`; };
  const pin = (x: number, y: number, c: string, at: number, s: string) => <g transform={`translate(${x},${y}) scale(${back(lin(t, at, at + 0.45))})`}><path d="M0 0C-52 -66 -50 -128 0 -130C50 -128 52 -66 0 0z" fill={c} /><circle cy={-80} r={20} fill="#fff" /><Tx x={0} y={-152} s={44}>{s}</Tx></g>;
  return <AbsoluteFill><Cam t={t} a={o} b={E('4006')} from={[1.06, 30, 0]} to={[1, 0, 0]}><Svg>
    <clipPath id="p4-map"><rect x={100} y={120} width={1130} height={720} rx={30} /></clipPath>
    <g clipPath="url(#p4-map)"><rect x={100} y={120} width={1130} height={720} fill="#0e1530" />
      {Array.from({length: 24}, (_, i) => { const x = 60 + (i % 6) * 210 - Math.floor(i / 6) * 40, y = 130 + Math.floor(i / 6) * 190; return <g key={i} transform={`skewX(-12) translate(${x + 120},${y})`}><rect width={160} height={140} rx={10} fill="#1a2444" />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={18 + (j % 3) * 46} y={24 + Math.floor(j / 3) * 52} width={26} height={30} rx={4} fill="#ffcf7d" opacity={(i * 3 + j * 5) % 4 === 0 ? 0.08 : 0.28 + 0.16 * Math.sin(t + i + j)} />)}</g>; })}
      <path d="M400 710Q560 700 660 610T980 460" fill="none" stroke="#0e1530" strokeWidth={70} strokeLinecap="round" /><path d="M400 710Q560 700 660 610T980 460" fill="none" stroke={C.cyan} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - w} /></g>
    {pin(320, 640, C.key, o + 0.1, '1軒目')}{pin(1080, 400, C.rose, b2, '2軒目のバー')}
    <Stand t={t} who="m" x={px - 34} g={py + 60} s={0.3} look={1} walk={w > 0 && w < 1 ? 1 : 0} /><Stand t={t} who="w" x={px + 44} g={py + 60} s={0.3} ph={1.5} look={w > 0 ? 1 : -1} walk={w > 0 && w < 1 ? 1 : 0} />
    <g transform="translate(1560,390)"><circle r={215} fill="#131a30" stroke={PAPER} strokeWidth={10} />
      {hr > 0.02 && <path d={arc(0, Math.min(hr, 2.5) * Math.PI / 6, 195)} fill={C.key} opacity={0.85} />}{hr > 2.51 && <path d={arc(2.5 * Math.PI / 6, hr * Math.PI / 6, 195)} fill={C.rose} opacity={0.9} />}
      {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -198V-176" stroke={PAPER} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
      <path d="M0 14V-120" stroke={PAPER} strokeWidth={14} strokeLinecap="round" transform={`rotate(${hr * 30})`} /><path d="M0 18V-168" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" transform={`rotate(${hr * 360})`} /><circle r={14} fill={PAPER} /></g>
  </Svg></Cam>
    <Label t={t} at={h1} until={tot} x={1290} y={640} w={540} size={84} color={C.key}>2時間半</Label>
    <Label t={t} at={tot + 0.3} x={1290} y={625} w={540} size={92} color={C.rose}>合計4時間</Label>
    <Bubble28 t={t} at={go} until={b2 + 0.35} x={430} y={365} rows={['もう1軒行こうか']} size={42} tone="gold" /></AbsoluteFill>;
};

// 4007-4008 バーで悩みを聞く。雨雲が晴れて帰り、くす玉が割れる
const A5: React.FC<P> = ({o}) => {
  const t = useT(o), kk = K('4007', 'たくさん'), sm = K('4007', '「すごく'), go = K('4007', '帰って'), win = K('4008', '完璧な'), c = lin(t, K('4007', '丁寧に'), sm), op = out3(lin(t, win, win + 0.5));
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#170f1c" />
    {[0, 1].map((r) => <g key={r}><rect x={120} y={330 + r * 190} width={1680} height={12} fill="#5b3a2c" />{Array.from({length: 17}, (_, i) => { const h = 80 + (i * 37 + r * 19) % 50; return <path key={i} d={`M${160 + i * 98} ${330 + r * 190}v${-h * 0.65}q0 -10 10 -14v${-h * 0.35}h16v${h * 0.35}q10 4 10 14v${h * 0.65}z`} fill={['#38523f', '#6b3a2a', '#3b4468', '#7a6330'][(i + r) % 4]} opacity={0.4 + 0.12 * Math.sin(t * 1.2 + i)} />; })}</g>)}
    <Person t={t} who="w" x={mix(700, 560, ap(t, go, 1))} y={560} s={1.1} look={t > go ? -1 : 1} talk={t < sm ? 0.6 : 0} blush={0.6 * lin(t, sm, sm + 0.4)} droop={0.8 * (1 - c)} arm={t > go ? 0.7 + 0.2 * Math.sin(t * 9) : 0} o={1 - lin(t, L('4008') - 0.4, L('4008') + 0.2)} />
    <Person t={t} who="m" x={mix(1200, 960, ap(t, L('4008') - 0.2, 0.9))} y={560} s={1.1} look={t > L('4008') ? 1 : -1} nod={t < sm ? Math.max(0, Math.sin(t * 4.5)) * 16 : 0} col={op > 0.3 ? GOLD : undefined} arm={op} />
    <g transform={`translate(700,${270 - c * 20}) scale(${1 - c * 0.35})`} opacity={1 - lin(t, sm - 0.7, sm - 0.1)}><path d="M-190 60a62 62 0 0 1 10 -120a92 92 0 0 1 170 -36a76 76 0 0 1 136 44a58 58 0 0 1 40 112z" fill={c < 0.5 ? '#5b6278' : '#a9b2c8'} />{[0, 1, 2, 3, 4].map((i) => { const q = (t * 1.4 + i * 0.23) % 1; return <path key={i} d={`M${-130 + i * 65} ${76 + q * 46}v20`} stroke="#8fb0e8" strokeWidth={6} strokeLinecap="round" opacity={(1 - q) * (1 - c)} />; })}<Tx x={0} y={22} s={44}>仕事の悩み</Tx></g>
    <path d="M0 780H1920V1080H0z" fill="#4a2a20" /><path d="M0 780H1920" stroke="#a8703f" strokeWidth={10} />
    {t > win - 0.3 && <g transform={`translate(960,${mix(-200, 205, ap(t, win - 0.3, 0.4))})`}><path d="M0 -400V-90" stroke={C.gold} strokeWidth={6} />
      {[-1, 1].map((s) => <g key={s} transform={`translate(0,-92) rotate(${-s * 42 * op}) translate(0,92)`}><path d={`M0 -92A92 92 0 0 ${s > 0 ? 1 : 0} 0 92z`} fill={C.gold} stroke="#7d5f26" strokeWidth={4} /></g>)}
      {Array.from({length: 44}, (_, i) => { const q = (lin(t, win, win + 2.6) * 1.1 - (i % 7) * 0.03), a = (i * 97) % 200 - 100; return q > 0 ? <rect key={i} x={a * (1 + q * 7)} y={20 + q * 560 + Math.sin(t * 5 + i) * 14} width={16} height={24} fill={[C.rose, C.cyan, C.key, '#8fb0e8'][i % 4]} transform={`rotate(${t * 160 + i * 40} ${a * (1 + q * 7)} ${20 + q * 560})`} opacity={1 - lin(q, 0.85, 1.05)} /> : null; })}</g>}
  </Svg><Foot />
    <Label t={t} at={kk} until={sm} x={1290} y={210} w={520} size={56} serif color={C.cyan}>たくさん共感</Label>
    <Bubble28 t={t} at={sm} until={L('4008') - 0.1} x={760} y={170} rows={['すごくスッキリしました！', '楽しかった！']} size={52} tone="rose" />
    <Label t={t} at={win + 0.35} x={1130} y={300} w={700} size={112} serif color={C.key}>大成功</Label></AbsoluteFill>;
};

// 4009-4010 彼女の頭の中では、本が「完」と閉じる
const A6: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4010', '「楽しかった'), b = K('4010', 'スッキリ'), c = K('4010', 'はい、'), cl = out3(lin(t, c - 0.35, c + 0.35)), fl = (t * 1.6) % 1;
  return <AbsoluteFill><Cam t={t} a={o} b={E('4010')} from={[1, 0, 0]} to={[1.05, 0, 0]}><Svg><HeadView x={580} y={680} s={1.75} who="w">
    <g transform={`translate(${mix(0, -45, cl)},-150)`}>
      {cl < 0.98 && <><path d="M0 -66Q45 -84 100 -70V62Q45 48 0 66z" fill={PAPER} /><g transform={`scale(${1 - 2 * cl},1)`}><path d="M0 -66Q-45 -84 -100 -70V62Q-45 48 0 66z" fill={cl > 0.5 ? '#8e2a3f' : '#e4d9c6'} /></g>
        {cl === 0 && <g transform={`scale(${Math.cos(fl * Math.PI)},1)`}><path d="M0 -66Q45 -90 98 -74V58Q45 42 0 66z" fill="#fff8ea" stroke="#c9b99c" strokeWidth={2} /></g>}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M20 ${-40 + i * 24}H80`} stroke="#c9b99c" strokeWidth={5} opacity={1 - cl} />)}</>}
      {cl > 0.5 && <g opacity={lin(cl, 0.5, 0.8)}><rect x={-4} y={-74} width={108} height={142} rx={6} fill="#8e2a3f" stroke={C.gold} strokeWidth={4} /><Tx x={50} y={22} s={66} c={C.gold} serif>完</Tx></g>}
    </g>
  </HeadView></Svg></Cam><Foot />
    <Label t={t} at={K('4009', 'まったく')} until={a - 0.1} x={1000} y={400} w={820} size={76} serif color={C.rose}>まったく違う処理</Label>
    <Label t={t} at={a} until={c - 0.2} x={1000} y={320} w={820} size={76}>楽しかった。</Label><Label t={t} at={b} until={c - 0.2} x={1000} y={460} w={820} size={76}>スッキリした。</Label>
    <Telop28 t={t} at={c} until={L('4011') + 0.2} fx="spot" x={960} w={900} y={400} size={140} rows={[[['はい、', false], ['完結', true]]]} /></AbsoluteFill>;
};

// 4011 ドーパミンの構造式。気持ちの器が100％になると、かえって光が弱まる
const A7: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4011', '「あの人に'), b = K('4011', '「もっと'), d = K('4011', 'ドーパミン'), f = K('4011', '気持ちが'), no = K('4011', '満たされた'), v = out3(lin(t, f - 0.2, no)), off = lin(t, no + 0.3, no + 1);
  const p = 0.45 * lin(t, o + 0.1, o + 1.5) + 0.55 * lin(t, d - 0.3, d + 0.9);
  return <AbsoluteFill><Svg>
    <g style={{filter: off > 0 ? `saturate(${1 - off}) brightness(${1 - 0.5 * off})` : undefined}}><Molecule kind="dopamine" x={560} y={390} s={1.4 + 0.03 * Math.sin(t * 3) * (1 - off)} p={p} col={C.rose} name="ドーパミン" sub="C₈H₁₁NO₂" t={t} /></g>
    <defs><clipPath id="p4-ht"><path d={HEART} transform="translate(1370,440) scale(2.9)" /></clipPath></defs>
    <g opacity={lin(t, f - 0.4, f)}><path d={HEART} transform="translate(1370,440) scale(2.9)" fill="#131a30" />
      <g clipPath="url(#p4-ht)"><path d={`M1050 ${690 - 510 * v}${Array.from({length: 17}, (_, i) => `L${1050 + i * 40} ${690 - 510 * v + Math.sin(i * 0.9 + t * 4) * 9}`).join('')}V800H1050z`} fill={C.key} /></g>
      <path d={HEART} transform="translate(1370,440) scale(2.9)" fill="none" stroke={PAPER} strokeWidth={3} /><Tx x={1370} y={460} s={110}>{`${Math.round(v * 100)}％`}</Tx></g>
  </Svg>
    <Bubble28 t={t} at={a} until={f - 0.2} x={1060} y={210} think rows={['あの人にまた会いたい']} size={54} tone="rose" />
    <Bubble28 t={t} at={b} until={f - 0.2} x={1140} y={430} think rows={['もっと知りたい']} size={54} tone="rose" />
    <Label t={t} at={no + 0.5} x={1000} y={730} w={740} size={56} serif color={C.rose}>満たされたときではない</Label></AbsoluteFill>;
};

// 4012 ひとかけら足りないハートのパズル＝未完了
const A8: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('4012'), b = K('4012', '「あの人'), u = K('4012', 'ほんの少し'), k = K('4012', '『未完了'), hx = 1350, hy = 470, pc = lin(t, u, u + 0.6);
  return <AbsoluteFill><Svg>
    <defs><clipPath id="p4-jg"><path d={HEART} transform={`translate(${hx},${hy}) scale(3.2)`} /></clipPath></defs>
    <circle cx={hx + 62} cy={hy - 40} r={150 + 20 * Math.sin(t * 3)} fill={C.key} opacity={0.35 * pc} style={{filter: 'blur(40px)'}} />
    <g clipPath="url(#p4-jg)">{Array.from({length: 30}, (_, i) => { const c = i % 6, r = Math.floor(i / 6), hole = c === 3 && r === 2, at = a + 0.1 + ((i * 7) % 30) * 0.07, q = out3(lin(t, at, at + 0.4)); return hole ? null : <rect key={i} x={hx - 375 + c * 125} y={hy - 312 + r * 125 - (1 - q) * 60} width={121} height={121} rx={12} fill={(c + r) % 2 ? '#c9344b' : '#a92a40'} opacity={q} />; })}
      {Array.from({length: 30}, (_, i) => { const c = i % 6, r = Math.floor(i / 6); if (c === 5 || (r === 2 && (c === 2 || c === 3))) return null; const q = lin(t, a + 1.8, a + 2.4); return <circle key={i} cx={hx - 375 + c * 125 + 124} cy={hy - 252 + r * 125} r={21} fill={(c + r) % 2 ? '#c9344b' : '#a92a40'} opacity={q} />; })}</g>
    <rect x={hx} y={hy - 62} width={121} height={121} rx={12} fill="#0a0d1a" stroke={C.cyan} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 30} opacity={lin(t, a + 1.6, a + 2)} />
    <g transform={`translate(${hx + 60 + 90 * Math.sin(t * 1.6) + 120},${hy - 260 + Math.sin(t * 2.3) * 14}) rotate(${Math.sin(t * 1.6) * 16})`} opacity={pc}><rect x={-60} y={-60} width={120} height={120} rx={12} fill={C.key} /><Tx x={0} y={26} s={72} serif>？</Tx></g>
  </Svg>
    <Bubble28 t={t} at={a + 0.1} until={u + 0.2} x={130} y={200} think rows={['もう少し', '話したかったのに']} size={52} tone="rose" />
    <Bubble28 t={t} at={b} until={u + 0.2} x={130} y={480} think rows={['あの人の本音、', 'まだ全部聞けていないな']} size={52} tone="rose" />
    <Telop28 t={t} at={k - 0.35} until={L('4013') + 0.3} fx="napkin" x={70} w={900} y={330} size={104} rows={[[['ほんの少しの', false]], [['未完了', true]]]} /></AbsoluteFill>;
};

// 4013 ページが全部めくられ、「あなた」の本が棚にしまわれる
const A9: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('4013', '相手の話'), c = K('4013', 'お腹も'), full = K('4013', '100％'), hd = K('4013', '女性の'), end = K('4013', '「すでに'), p = lin(t, o + 0.4, full + 0.3), cl = out3(lin(t, hd, hd + 0.6)), sh = out3(lin(t, end + 0.2, end + 1.3));
  const n = 10, cur = p * n, X = mix(960, 1010, sh), S = mix(1, 0.72, sh);
  return <AbsoluteFill><Svg>
    <g opacity={lin(t, end - 0.4, end + 0.4)}><rect x={300} y={150} width={1320} height={26} fill="#5b3a2c" /><rect x={300} y={760} width={1320} height={34} fill="#5b3a2c" /><rect x={300} y={150} width={26} height={630} fill="#4a2f24" /><rect x={1594} y={150} width={26} height={630} fill="#4a2f24" />
      {Array.from({length: 13}, (_, i) => i === 6 ? null : <rect key={i} x={340 + i * 95 + (i > 6 ? 22 : 0)} y={260 + (i * 47) % 90} width={82} height={500 - (i * 47) % 90} rx={6} fill={['#38523f', '#3b4468', '#6b3a2a', '#5a4a70', '#7a6330'][i % 5]} opacity={0.75} />)}</g>
    {sh < 0.55 ? <g transform={`translate(${X},${490}) scale(${S * (1 - sh * 1.2)},${S})`}>
      <g opacity={1 - cl}><path d="M0 -250Q190 -300 430 -262V240Q190 200 0 250Q-190 200 -430 240V-262Q-190 -300 0 -250z" fill="#8e2a3f" transform="translate(0,14) scale(1.03)" />
        {[-1, 1].map((s) => <path key={s} d="M0 -250Q190 -300 420 -262V230Q190 190 0 240z" transform={`scale(${s},1)`} fill={s < 0 ? '#e8dcc6' : PAPER} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M70 ${-150 + i * 58}H${350 - (i * 37) % 90}`} stroke="#c9b99c" strokeWidth={9} strokeLinecap="round" /><path d={`M-350 ${-150 + i * 58}H${-70 - (i * 53) % 90}`} stroke="#c9b99c" strokeWidth={9} strokeLinecap="round" opacity={lin(cur, i, i + 1)} /></g>)}
        {p < 1 && p > 0 && <g transform={`scale(${Math.cos((cur % 1) * Math.PI)},1)`}><path d="M0 -250Q190 -320 416 -272V220Q190 180 0 240z" fill="#fffaf0" stroke="#c9b99c" strokeWidth={3} /></g>}
        <rect x={-430} y={290} width={860} height={26} rx={13} fill="#232b48" /><rect x={-430} y={290} width={860 * p} height={26} rx={13} fill={C.key} /></g>
      {cl > 0.3 && <g opacity={lin(cl, 0.3, 0.7)} transform={`scale(${mix(1.25, 1, cl)})`}><rect x={-190} y={-265} width={380} height={530} rx={12} fill="#8e2a3f" stroke={C.gold} strokeWidth={7} /><rect x={-160} y={-235} width={320} height={470} rx={6} fill="none" stroke={C.gold} strokeWidth={2.5} /><g transform="translate(0,-60)"><Person t={t} who="m" x={0} y={10} s={0.62} col={GRAY} look={0.5} body={false} /></g><Tx x={0} y={140} s={74} c={C.gold} serif>あなた</Tx></g>}
    </g> : <g transform={`translate(951,${mix(420, 510, lin(sh, 0.55, 1))})`}><rect x={-45} y={-250} width={94} height={500} rx={6} fill="#8e2a3f" stroke={C.gold} strokeWidth={5} />{['あ', 'な', 'た'].map((c2, i) => <Tx key={c2} x={2} y={-110 + i * 78} s={60} c={C.gold} serif>{c2}</Tx>)}<Tx x={2} y={195} s={52} c={PAPER} serif>完</Tx></g>}
  </Svg>
    <Label t={t} at={o + 0.4} until={hd} x={100} y={120} w={560} size={48} color={C.white}>自分のことも話し尽くす</Label><Label t={t} at={b} until={hd} x={680} y={120} w={560} size={48}>相手の話も聞き終える</Label><Label t={t} at={c} until={hd} x={1260} y={120} w={560} size={48} color={C.key}>お腹も気持ちも100％</Label>
  </AbsoluteFill>;
};

// 4014-4015 満腹のフルコース。翌日の同じコースからは顔をそむける→皿の上は「彼」
const A10: React.FC<P> = ({o}) => {
  const t = useT(o), f = K('4014', '満腹'), m = K('4014', '「明日も'), no = K('4014', 'とは思い'), s = L('4015'), n = 6, op = out3(lin(t, m + 0.3, m + 0.9)), turn = lin(t, no - 0.1, no + 0.3);
  const pr = lin(t, o + 0.1, f + 0.3) * n;
  return <AbsoluteFill><Svg>
    <Person t={t} who="w" x={960} y={500} s={1.3} look={turn > 0.5 ? 1 : -1} lean={8 * turn} arm={0.4 * turn} blush={0.3 * (1 - turn)} />
    <path d="M100 760H1820L1920 1080H0z" fill="#d9ccb8" /><path d="M100 760H1820" stroke="#fff6e4" strokeWidth={8} />
    {Array.from({length: n}, (_, i) => { const q = lin(pr, i, i + 1); if (q <= 0) return null; if (q >= 1) return <g key={i}><Dish x={1480} y={790 - i * 34} s={1.35} eaten={1} /></g>; const x = q < 0.4 ? mix(300, 960, q / 0.4) : q < 0.7 ? 960 : mix(960, 1480, (q - 0.7) / 0.3); return <Dish key={i} x={x} y={q < 0.7 ? 810 : mix(810, 790 - i * 34, (q - 0.7) / 0.3)} s={1.35} eaten={lin(q, 0.4, 0.7)} />; })}
    {t > m - 0.3 && <g transform={`translate(${mix(-200, 480, ap(t, m - 0.3, 0.6)) - 60 * turn},800)`}><Dish x={0} y={0} s={2} eaten={lin(t, s - 0.2, s + 0.1)} />
      {t > s - 0.2 && <Stand t={t} who="m" x={0} g={mix(40, 0, ap(t, s, 0.5))} s={0.5} col={GRAY} look={1} o={lin(t, s - 0.1, s + 0.2)} />}
      <g transform={`translate(0,${-op * 330}) rotate(${-op * 14})`} opacity={1 - 0.35 * op}><path d="M-190 0A190 170 0 0 1 190 0z" fill="#b9c0d2" stroke="#e6ebf7" strokeWidth={5} /><circle cy={-184} r={18} fill="#e6ebf7" /><path d="M-130 -30A140 120 0 0 1 -50 -126" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} /></g></g>}
  </Svg><Foot />
    <Label t={t} at={f} until={m} x={1130} y={180} w={700} size={84} serif color={C.key}>満腹</Label>
    <Label t={t} at={m} x={1090} y={150} w={760} size={56} until={no}>明日もまた同じコース？</Label>
    <Label t={t} at={no + 0.1} until={s} x={1100} y={170} w={760} size={62} serif color={C.rose}>食べたいとは思わない</Label>
    <Label t={t} at={s} x={1130} y={160} w={700} size={88} serif color={C.cyan}>それと同じ</Label></AbsoluteFill>;
};

// 4016 いちばん大きな花火のあと、夜空の「2回目」が煙になって消える
const A11: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('4016', 'もう十分'), c = K('4016', 'また機会'), d = K('4016', 'こうして'), te = K('4016', '盛り上がった'), fade = lin(t, d, d + 1.5);
  const bursts = [[1350, 300, 0.2, 260], [1620, 420, 1.3, 200], [1180, 420, 2.2, 210], [1450, 330, 3.3, 330], [1650, 260, 4.3, 170]];
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p4-nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b1c" /><stop offset="1" stopColor="#1b2146" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#p4-nt)" />
    {bursts.map(([x, y, at, R], i) => { const q = lin(t, o + at, o + at + 2.4), r = out3(q * 1.3) * R; return q > 0 && q < 1 ? <g key={i}>{Array.from({length: 26}, (_, j) => { const a = (j / 26) * Math.PI * 2, r0 = r * (0.55 + 0.3 * q); return <path key={j} d={`M${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0 + q * q * 60}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r + q * q * 70}`} stroke={[C.key, C.rose, C.cyan][(i + j) % 3]} strokeWidth={8} strokeLinecap="round" opacity={1 - lin(q, 0.45, 1)} />; })}</g> : null; })}
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={1200 + i * 110 + Math.sin(t * 0.5 + i) * 30} cy={380 - fade * 60 + (i % 2) * 70} r={90 + 50 * fade} fill="#9aa3bd" opacity={0.14 * lin(t, d - 0.6, d + 0.4)} style={{filter: 'blur(24px)'}} />)}
    <path d="M0 800H1920V1080H0z" fill="#0a0e20" /><path d="M0 800H1920" stroke="#3b4672" strokeWidth={5} />
    <Stand t={t} who="w" x={640} g={860} s={0.72} look={t > d ? -1 : 1} walk={t > d ? 1 : 0} o={1 - lin(t, te - 0.4, te)} />
  </Svg><Foot from={800} />
    <Bubble28 t={t} at={o + 0.2} until={b} x={150} y={270} think rows={['すごくいい時間だった。']} size={48} tone="rose" side="r" />
    <Bubble28 t={t} at={b} until={c} x={150} y={270} think rows={['もう十分満足したから、']} size={48} tone="rose" side="r" />
    <Bubble28 t={t} at={c} until={d - 0.1} x={100} y={270} think rows={['また機会があればでいいや']} size={48} tone="rose" side="r" />
    <Telop28 t={t} at={te} until={L('4017') + 0.2} fx="slideKey" y={300} size={104} rows={[[['盛り上がった食事', false], ['ほど', false]], [['2回目', true], ['が消えていく', false]]]} /></AbsoluteFill>;
};

// 4017 2つ目：彼の貯金箱だけがあふれ、彼女の貯金箱は空のまま
const Pig: React.FC<{x: number; y: number; c: string; flip?: boolean; j?: number}> = ({x, y, c, flip, j = 0}) => <g transform={`translate(${x},${y + j}) scale(${flip ? -1 : 1},1)`}><path d="M-90 60v60h40v-46M50 74v46h40v-60" fill={c} /><ellipse rx={150} ry={104} fill={c} /><path d="M-70 -84l-14 -52l58 28z" fill={c} /><ellipse cx={-146} cy={8} rx={30} ry={36} fill="rgba(0,0,0,0.18)" /><circle cx={-92} cy={-22} r={9} fill={INK} /><rect x={-20} y={-104} width={80} height={14} rx={7} fill={INK} /><path d="M148 -20q40 -20 26 20t26 14" fill="none" stroke={c} strokeWidth={11} strokeLinecap="round" /></g>;
const A12: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4017', '「何も'), z = K('4017', '投資ゼロ');
  return <AbsoluteFill><Svg>
    <path d="M0 840H1920" stroke="#46527d" strokeWidth={5} />
    <Stand t={t} who="m" x={340} g={850} s={0.7} look={1} arm={0.7 + 0.2 * Math.sin(t * 7)} /><Stand t={t} who="w" x={1590} g={850} s={0.7} look={-1} ph={2} />
    {Array.from({length: 9}, (_, i) => { const q = ((t - o) * 0.9 + i / 9) % 1; return <g key={i} transform={`translate(${mix(420, 690, q)},${470 - Math.sin(q * Math.PI) * 130 + q * 110})`}><ellipse rx={26 * Math.abs(Math.cos(t * 5 + i)) + 4} ry={26} fill={C.cyan} stroke="#a77b3c" strokeWidth={4} /></g>; })}
    {Array.from({length: Math.min(16, Math.floor((t - o) * 3.4))}, (_, i) => <ellipse key={i} cx={560 + (i % 8) * 42} cy={832 - Math.floor(i / 8) * 18} rx={24} ry={10} fill={C.cyan} stroke="#a77b3c" strokeWidth={3} />)}
    <Pig x={680} y={690} c={GOLD} flip j={-Math.abs(Math.sin(t * 6)) * 6} /><Pig x={1240} y={720} c="#c98a92" />
    <path d="M1240 560q-30 -40 0 -70t0 -70" fill="none" stroke={C.gray} strokeWidth={5} strokeLinecap="round" opacity={0.3 + 0.2 * Math.sin(t * 2)} />
  </Svg><Foot from={850} />
    <Label t={t} at={a} y={130} size={88} serif color={C.white}>何もしないまま<span style={{color: C.key}}>終わる罠</span></Label>
    <Label t={t} at={z} y={270} size={62} color={C.cyan}>投資ゼロの法則</Label></AbsoluteFill>;
};

// 4018 店の扉を開け、赤いじゅうたんを敷く。完璧なエスコート
const A13: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4018', '経済力'), b = K('4018', '段取り力'), c = K('4018', '初回から'), r = out3(lin(t, o + 0.3, b)), d = out3(lin(t, b - 0.2, b + 0.7)), w = lin(t, c - 0.4, E('4018') + 0.6);
  return <AbsoluteFill><Svg>
    <rect x={1050} y={120} width={760} height={730} fill="#2a1822" stroke="#6b4634" strokeWidth={10} /><path d="M1020 250H1840L1800 330H1060z" fill="#8e2a3f" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1100 + i * 156} 250l-14 80h70l10 -80z`} fill={PAPER} opacity={0.75} />)}
    <rect x={1300} y={370} width={260} height={480} fill="#ffcf7d" opacity={0.25 + 0.65 * d} /><path d={`M1300 370L${1300 - 110 * d} ${370 + 30 * d}V${850 + 20 * d}L1300 850z`} fill="#6b3a2a" /><rect x={1300} y={370} width={260 * (1 - d)} height={480} fill="#6b3a2a" stroke="#3d2016" strokeWidth={6} /><circle cx={1330 + 200 * (1 - d) - 20} cy={620} r={10} fill={C.gold} opacity={1 - d} />
    {[1130, 1660].map((x) => <g key={x}><rect x={x} y={420} width={110} height={190} rx={8} fill="#ffcf7d" opacity={0.6 + 0.1 * Math.sin(t * 3 + x)} /><path d={`M${x + 55} 420v190M${x} 515h110`} stroke="#6b4634" strokeWidth={6} /></g>)}
    <path d="M0 850H1920V1080H0z" fill="#141a30" />
    <path d={`M1540 850H${1540 - 1500 * r}L${1500 - 1500 * r} 900H1600z`} fill="#c22a42" /><ellipse cx={1520 - 1500 * r} cy={872} rx={28 * (1 - r * 0.6)} ry={34 * (1 - r * 0.6)} fill="#8e2a3f" />
    <Stand t={t} who="w" x={mix(120, 960, w)} g={880} s={0.75} look={1} walk={1} />
    <Stand t={t} who="m" x={1130} g={880} s={0.78} look={-1} arm={0.6 + 0.4 * d} lean={8 * d} col={GOLD} />
  </Svg><Foot from={870} />
    {[['経済力', a, 150], ['段取り力', b, 520]].map(([s, at, x]) => <div key={s as string} style={{position: 'absolute', left: x as number, top: 200, width: 320, height: 110, borderRadius: 60, border: `4px solid ${C.gold}`, background: 'rgba(217,179,106,0.14)', textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 56, lineHeight: '104px', color: C.cyan, transform: `scale(${back(lin(t, at as number, (at as number) + 0.45))})`}}>{s}</div>)}
    <Label t={t} at={K('4018', '完璧な')} x={100} y={350} w={800} size={68} serif>完璧なエスコート</Label></AbsoluteFill>;
};

// 4019-4020 座ったままの彼女のまわりを、彼が走り回る（店→メニュー→聞く→会計）
const A14: React.FC<P> = ({o}) => {
  const t = useT(o), at = [L('4019'), K('4019', 'メニュー'), K('4019', '相手が'), K('4019', '会計')], fin = L('4020'), av = K('4020', '立派な'), pay = K('4019', 'さらっと');
  const pos = [[520, 480], [1400, 480], [520, 860], [1400, 860]], seg = t < at[1] ? 0 : t < at[2] ? 1 : t < at[3] ? 2 : 3, k = seg ? out3(lin(t, at[seg] - 0.1, at[seg] + 0.55)) : 1, A = pos[Math.max(0, seg - 1)], B = pos[seg], fz = out3(lin(t, fin, fin + 0.7));
  const mx = mix(mix(A[0], B[0], k), 1400, fz), mg = mix(A[1], B[1], k) - Math.sin(k * Math.PI) * 40;
  const show = (i: number) => back(lin(t, at[i] + 0.15, at[i] + 0.6));
  return <AbsoluteFill><Svg>
    <circle cx={960} cy={560} r={330} fill="#ffb65a" opacity={0.1} style={{filter: 'blur(50px)'}} />
    <Person t={t} who="w" x={960} y={450} s={0.95} look={mx < 960 ? -0.6 : 0.6} talk={seg === 2 ? 0.8 : 0} blush={0.4 * lin(t, at[2], at[2] + 1)} />
    <ellipse cx={960} cy={730} rx={270} ry={62} fill="#efe4d2" /><path d="M935 780h50v90h-50z" fill="#8f7a68" /><Dish x={960} y={725} s={1.1} />
    <g transform={`translate(270,290) scale(${show(0)})`}><rect x={-140} y={-100} width={280} height={210} rx={10} fill="#3a2230" stroke={C.gold} strokeWidth={4} /><path d="M-160 -100H160L140 -50H-140z" fill="#8e2a3f" /><rect x={-34} y={0} width={68} height={110} fill="#ffcf7d" /><g transform={`rotate(${Math.sin(t * 3) * 3} 0 -40)`}><rect x={-124} y={-44} width={248} height={62} rx={8} fill={PAPER} /><Tx x={0} y={0} s={38} c="#c81e36">予約困難</Tx></g></g>
    <g transform={`translate(1650,290) scale(${show(1)})`}><path d="M0 -120L-120 -100V110L0 130L120 110V-100z" fill="#2a1218" stroke={C.gold} strokeWidth={6} /><path d="M0 -120V130" stroke={C.gold} strokeWidth={4} /><Tx x={60} y={-46} s={32} c={C.gold} serif>Menu</Tx>{[0, 1, 2, 3].map((i) => <path key={i} d={`M24 ${-10 + i * 28}H98M-98 ${-50 + i * 34}H-24`} stroke={C.gold} strokeWidth={5} opacity={lin(t, at[1] + 0.4 + i * 0.2, at[1] + 0.7 + i * 0.2)} />)}</g>
    <g transform={`translate(270,680) scale(${show(2)})`}>{[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 34} ${-50 - i * 22}q${34 + i * 10} ${50 + i * 22} 0 ${100 + i * 44}`} fill="none" stroke={C.rose} strokeWidth={9} strokeLinecap="round" opacity={0.35 + 0.6 * Math.max(0, Math.sin(t * 5 - i))} />)}<path d="M-60 60c-60 -40 -60 -160 30 -160c80 0 90 90 40 130c-22 18 -14 50 -44 54c-22 2 -30 -14 -26 -24M-36 -4c-14 -40 40 -60 44 -14c2 26 -26 22 -24 50" fill="none" stroke={C.cyan} strokeWidth={13} strokeLinecap="round" /></g>
    <g transform={`translate(1650,680) scale(${show(3)})`}><rect x={-140} y={-90} width={280} height={190} rx={14} fill="#2a1218" stroke={C.gold} strokeWidth={5} transform="rotate(-4)" /><Tx x={0} y={-34} s={34} c={C.gold}>会計</Tx><rect x={-96} y={mix(-260, -10, ap(t, pay, 0.5))} width={192} height={112} rx={12} fill={C.cyan} transform="rotate(5)" opacity={lin(t, pay, pay + 0.1)} /><Tx x={0} y={62} s={38} c={INK} o={lin(t, pay + 0.5, pay + 0.7)}>全額</Tx></g>
    <ellipse cx={mx} cy={mg + 2} rx={92} ry={16} fill="#5b678f" opacity={0.55} />
    <Stand t={t} who="m" x={mx} g={mg} s={0.6} look={fz > 0.5 ? -1 : k < 1 ? B[0] - A[0] : mx < 960 ? 1 : -1} walk={k < 1 ? 2.4 : 0} nod={seg === 2 ? Math.max(0, Math.sin(t * 5)) * 14 : 0} arm={seg !== 2 && k > 0.9 && !fz ? 0.8 : 0} col={GOLD} />
    {k < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${mx - Math.sign(B[0] - A[0]) * 90} ${mg - 200 + i * 60}h${-Math.sign(B[0] - A[0]) * 120}`} stroke={C.cyan} strokeWidth={6} strokeLinecap="round" opacity={0.7 * (1 - k)} />)}
    {fz > 0 && <g transform={`translate(${mx},${mix(300, 640, fz)}) scale(${0.62 * fz})`}><path d="M-34 -110L-10 0H10L34 -110z" fill={C.rose} /><circle cy={30} r={56} fill={C.gold} stroke="#7d5f26" strokeWidth={7} /><Heart x={0} y={32} s={0.3} c="#7d5f26" /></g>}
  </Svg><Foot from={850} />
    <Label t={t} at={av} y={130} size={64} serif color={C.cyan}>これ以上ないほど立派な大人</Label></AbsoluteFill>;
};

// 4021-4022 矢印が真逆に回る。贈り物はハートの底を素通りする
const A15: React.FC<P> = ({o}) => {
  const t = useT(o), rv = K('4021', '真逆'), m = L('4022'), a = K('4022', '奢って'), b = K('4022', '尽くして'), no = K('4022', '好きになる'), r = out3(lin(t, rv, rv + 0.8)), dead = lin(t, no, no + 0.5), ph2 = lin(t, m - 0.3, m + 0.2);
  const gift = (at: number, i: number, s: string) => { const q = lin(t, at, at + 1.9); if (q <= 0 || q >= 1) return null; const x = q < 0.4 ? mix(430, 1000, q / 0.4) : 1000, y = q < 0.4 ? 440 - Math.sin(q / 0.4 * Math.PI * 0.7) * 260 : mix(230, 980, Math.pow((q - 0.4) / 0.6, 1.5)); return <g key={i} transform={`translate(${x},${y})`}><g transform={`rotate(${q * 80 - 20})`}><rect x={-62} y={-50} width={124} height={104} rx={8} fill={C.gold} /><path d="M0 -50V54M-62 -4H62" stroke={C.rose} strokeWidth={14} /><path d="M0 -50c-40 -40 -60 0 0 0c60 0 40 -40 0 0" fill="none" stroke={C.rose} strokeWidth={9} /></g>{s && <Tx x={-90} y={14} s={42} a="end" o={1 - lin(q, 0.42, 0.52)}>{s}</Tx>}</g>; };
  return <AbsoluteFill><Svg>
    <Stand t={t} who="m" x={360} g={900} s={0.95} look={1} arm={0.4 + 0.5 * ph2 * Math.abs(Math.sin(t * 3))} /><Stand t={t} who="w" x={1580} g={900} s={0.95} look={-1} ph={2} />
    <g opacity={1 - ph2} transform={`translate(${970 + Math.sin(t * 3) * 22},520) rotate(${180 * r}) scale(${1 + 0.05 * Math.sin(t * 4)})`}><path d="M-300 -50H120V-130L320 0L120 130V50H-300z" fill={r > 0.5 ? C.rose : C.gold} /></g>
    <g opacity={ph2}>{[0, 1].map((i) => gift(m + 0.2 + i * 0.9, i, ''))}{gift(a - 0.4, 10, '奢ってもらった')}{gift(b - 0.4, 11, '尽くしてもらった')}
      <path d="M1000 690C740 510 810 320 930 334C970 338 990 370 1000 396C1010 370 1030 338 1070 334C1190 320 1260 510 1050 660" fill="rgba(255,59,85,0.10)" stroke={dead > 0.5 ? GRAY : C.rose} strokeWidth={12} strokeLinecap="round" strokeDasharray="none" />
      <Tx x={1000} y={520} s={60} c={dead > 0.5 ? GRAY : C.rose} o={lin(t, no - 0.2, no + 0.1)}>好き</Tx><path d="M880 440L1120 580M1120 440L880 580" stroke={C.white} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, no + 0.5, no + 0.9)} opacity={t > no + 0.5 ? 1 : 0} /></g>
  </Svg><Foot />
    <Label t={t} at={K('4021', '人間の心')} until={rv} y={140} size={64} serif>人間の心のルール</Label>
    <Label t={t} at={rv} until={m} y={130} size={92} serif color={C.rose}>真逆</Label>
    <Label t={t} at={no + 0.3} y={130} size={64} serif>もらったから好きになる<span style={{color: C.rose}}>のではない</span></Label></AbsoluteFill>;
};

// 4023 水をやった分だけ育つ鉢植え
const Plant: React.FC<{x: number; y: number; g: number; bloom?: number; t: number; s?: number; c?: string; dry?: boolean}> = ({x, y, g, bloom = 0, t, s = 1, c = '#5fa35a', dry}) => { const h = 330 * g, sw = Math.sin(t * 1.4) * 8 * g; return <g transform={`translate(${x},${y}) scale(${s})`}>
  {g > 0.01 && <><path d={`M0 -150Q${sw * 2} ${-150 - h / 2} ${sw} ${-150 - h}`} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" />{[0.25, 0.45, 0.65, 0.85].map((q, i) => { const k = lin(g, q, q + 0.2), d = i % 2 ? 1 : -1; return <path key={i} d={`M0 0Q${d * 50} -58 ${d * 112} -22Q${d * 58} 22 0 0z`} fill={c} transform={`translate(${sw * q},${-150 - h * q}) scale(${k})`} />; })}</>}
  {bloom > 0 && <Heart x={sw} y={-150 - h - 30} s={0.95 * bloom} />}
  <path d="M-110 -150H110L82 20H-82z" fill={dry ? '#5f5a62' : '#b8623c'} /><rect x={-124} y={-172} width={248} height={42} rx={8} fill={dry ? '#77717a' : '#d0764a'} /></g>; };
const Can: React.FC<{x: number; y: number; r?: number; s?: number; c?: string}> = ({x, y, r = 0, s = 1, c = '#8fa3cf'}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-70 -60H60V70H-70z" fill={c} /><path d="M60 30L170 -64" stroke={c} strokeWidth={24} /><path d="M146 -96L198 -44" stroke={c} strokeWidth={22} strokeLinecap="round" /><path d="M-70 -30c-70 -10 -70 80 0 70" fill="none" stroke={c} strokeWidth={15} /></g>;
const A16: React.FC<P> = ({o}) => {
  const t = useT(o), at = [K('4023', '時間'), K('4023', '労力'), K('4023', '気遣い')], te = K('4023', '『投資した'), li = K('4023', '好きになる'), wd = ['時間', '労力', '気遣い'];
  const g = 0.08 + at.reduce((s, a) => s + 0.26 * out3(lin(t, a + 0.35, a + 1.0)), 0) + 0.12 * lin(t, te, li);
  return <AbsoluteFill><Svg>
    <path d="M0 850H1920" stroke="#46527d" strokeWidth={5} /><circle cx={1580} cy={450} r={270} fill={C.rose} opacity={0.18 * lin(t, li, li + 0.6)} style={{filter: 'blur(50px)'}} />
    <Plant x={1580} y={830} g={g} bloom={back(lin(t, li, li + 0.6))} t={t} />
    <Stand t={t} who="w" x={1030} g={860} s={0.85} look={1} arm={0.95} blush={0.7 * lin(t, li, li + 0.5)} />
    <Can x={1255} y={445} r={16 + Math.sin(t * 5) * 3} s={1.05} />
    {Array.from({length: 12}, (_, i) => { const q = (t * 1.5 + i / 12) % 1; return <ellipse key={i} cx={1465 + q * 60 + (i % 3) * 22} cy={450 + q * q * 210} rx={5} ry={11} fill="#8fc1ff" opacity={0.9 - q * 0.6} />; })}
    {wd.map((s, i) => { const q = lin(t, at[i], at[i] + 0.9); return q > 0 && q < 1 ? <g key={s} transform={`translate(${1470 + q * 90},${330 + q * q * 330})`} opacity={1 - lin(q, 0.8, 1)}><path d="M0 -90C44 -30 76 -4 70 40A70 70 0 0 1 -70 40C-76 -4 -44 -30 0 -90z" fill="#3f78c9" /><Tx x={0} y={50} s={s.length > 2 ? 38 : 46}>{s}</Tx></g> : null; })}
  </Svg><Foot from={850} />
    {wd.map((s, i) => <Label key={s} t={t} at={at[i]} until={te - 0.05} x={120} y={210 + i * 130} w={700} size={84} serif from="left">{s}</Label>)}
    <Telop28 t={t} at={te} until={L('4024') + 0.2} fx="plate" x={40} w={900} y={330} size={100} rows={[[['投資した量', true], ['だけ', false]], [['好きになる', false]]]} /></AbsoluteFill>;
};

// 4024 小さなお願い→彼女の脳の中の機械が「手間」を「好き」に変える
const A17: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4024', 'ちょっとした'), b = K('4024', '小さな手間'), c = K('4024', '脳が'), d = K('4024', '「わざわざ'), e = K('4024', '私はこの'), r = K('4024', '無意識'), pass = lin(t, b - 0.8, b + 0.7), pe = pass * pass * (3 - 2 * pass);
  const gear = (x: number, y: number, R: number, sp: number, col: string) => <g transform={`translate(${x},${y}) rotate(${t * sp})`}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={-R * 0.17} y={-R * 1.25} width={R * 0.34} height={R * 0.5} rx={4} fill={col} transform={`rotate(${i * 45})`} />)}<circle r={R} fill={col} /><circle r={R * 0.38} fill="#131a30" /></g>;
  return <AbsoluteFill>
    <Cut t={t} a={o - 1} b={c - 0.2}><Svg>
      <Person t={t} who="m" x={440} y={510} s={1.15} look={1} arm={pe > 0.8 ? 0.6 : 0.25} talk={t < b - 0.5 ? 0.8 : 0} /><Person t={t} who="w" x={1480} y={510} s={1.15} look={-1} arm={pe < 0.6 ? 0.8 : 0.1} ph={2} />
      <path d="M80 770H1840L1920 1080H0z" fill="#6b4634" /><path d="M80 770H1840" stroke="#c08a5a" strokeWidth={9} />
      <g transform={`translate(${mix(1250, 680, pe)},790)`}><Dish x={0} y={0} s={1.35} /><path d="M60 -60L130 -10" stroke={C.gold} strokeWidth={10} strokeLinecap="round" /></g>
      {pe > 0 && pe < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${mix(1250, 680, pe) + 170} ${740 + i * 26}h110`} stroke={C.cyan} strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
    </Svg><Foot />
      <Bubble28 t={t} at={a} until={b + 0.2} x={410} y={215} rows={['ちょっとしたお願い']} size={50} /><Label t={t} at={b} x={760} y={440} w={440} size={62} serif color={C.key}>小さな手間</Label></Cut>
    <Cut t={t} a={c - 0.2} b={999}><Svg><HeadView x={960} y={650} s={1.6} who="w">
      <g transform="translate(0,-150)"><clipPath id="p4-hd"><circle r={156} /></clipPath><g clipPath="url(#p4-hd)">{gear(-34, 14, 46, 70, '#6a78a8')}{gear(48, -36, 34, -95, C.gold)}{gear(44, 58, 26, 124, '#8a5a6a')}
        {[0, 1].map((i) => { const q = ((t - c) * 0.42 + i * 0.5) % 1, sw = q > 0.5; return <g key={i} transform={`translate(${-190 + q * 380},${-92 + Math.sin(q * 6.28) * 8})`}><rect x={-46} y={-26} width={92} height={52} rx={26} fill={sw && t > e ? C.rose : PAPER} /><Tx x={0} y={11} s={32} c={sw && t > e ? '#fff' : INK}>{sw && t > e ? '好き' : '手間'}</Tx></g>; })}</g></g>
    </HeadView></Svg><Foot />
      <Bubble28 t={t} at={d} x={90} y={250} think rows={['わざわざこんなことを', 'してあげたんだから、']} size={42} side="r" /><Bubble28 t={t} at={e} x={1340} y={250} think rows={['私はこの人のことが', '好きなんだ']} size={46} tone="rose" />
      <Label t={t} at={r} x={1330} y={530} w={500} size={58} serif color={C.key}>無意識に<br />理由づけ</Label></Cut>
  </AbsoluteFill>;
};

// 4025-4026 男の側だけに箱が積み上がり、彼女の投資量は0
const A18: React.FC<P> = ({o}) => {
  const t = useT(o), at = [K('4025', '100％お膳立て'), K('4025', '100％楽しませ'), K('4025', '100％お金')], q = K('4025', '何が'), z = K('4026', '「ゼロ」'), wd = ['お膳立て', '楽しませる', 'お金'], roll = t < z ? Math.floor((t * 17) % 10) : 0, zk = ap(t, z, 0.35);
  return <AbsoluteFill><Svg>
    <path d="M0 850H1920" stroke="#46527d" strokeWidth={5} />
    <Stand t={t} who="m" x={300} g={850} s={0.85} look={1} arm={0.8 + 0.1 * Math.sin(t * 4)} droop={0.3 * lin(t, at[2], q)} />
    {[0, 1, 2].map((i) => <rect key={i} x={475 + (i % 2) * 18} y={690 - i * 166} width={430} height={158} rx={12} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="16 14" strokeDashoffset={-t * 26} opacity={0.6 * lin(t, o + 0.3 + i * 0.3, o + 0.7 + i * 0.3) * (1 - lin(t, at[i] + 0.2, at[i] + 0.35))} />)}
    {wd.map((s, i) => { const k = lin(t, at[i], at[i] + 0.35), y = mix(-240, 690 - i * 166, k * k), sq = 1 - 0.08 * Math.sin(lin(t, at[i] + 0.35, at[i] + 0.6) * Math.PI); return k > 0 ? <g key={s} transform={`translate(${690 + (i % 2) * 18 + Math.sin(t * 2.2) * i * 3},${y}) scale(1,${sq})`}><rect x={-215} y={0} width={430} height={158} rx={12} fill={['#a8703f', '#b9824a', '#c99a55'][i]} stroke="#5b3a1c" strokeWidth={5} /><path d="M0 0V158" stroke="rgba(255,255,255,0.12)" strokeWidth={36} /><Tx x={0} y={66} s={48} c="#2a1606">{s}</Tx><Tx x={0} y={132} s={60} c="#fff">100％</Tx></g> : null; })}
    <Stand t={t} who="w" x={1640} g={850} s={0.85} look={-1} ph={2} />
    <g opacity={lin(t, q, q + 0.4)}><rect x={1060} y={440} width={370} height={340} rx={26} fill="#0d1226" stroke={C.rose} strokeWidth={6} /><Tx x={1245} y={506} s={44}>彼女の投資量</Tx><g transform={`translate(1245,720) scale(${t < z ? 1 : mix(1.5, 1, zk)})`}><Tx x={0} y={0} s={210} c={t < z ? GRAY : C.rose}>{roll}</Tx></g><path d="M1130 780V850M1360 780V850" stroke={C.rose} strokeWidth={8} /></g>
  </Svg><Foot from={860} />
    <Label t={t} at={K('4025', '初回の')} until={at[0]} y={180} size={66} serif>初回の食事で</Label>
    <Label t={t} at={q} until={L('4026')} x={1000} y={200} w={820} size={66} serif>何が起きるか</Label>
    <Label t={t} at={z} x={980} y={190} w={860} size={84} serif color={C.rose}>投資量がゼロになる</Label></AbsoluteFill>;
};

// 4027 彼女はただ座って、食べて、話を聞いてもらっただけ（彼女に寄る）
const A19: React.FC<P> = ({o}) => {
  const t = useT(o), it: [string, number][] = [['ただ座って', K('4027', 'ただ')], ['美味しい料理を食べて', K('4027', '美味しい')], ['話を聞いてもらった', K('4027', '気持ちよく')]], k = lin(t, it[1][1], it[2][1]);
  return <AbsoluteFill><Cam t={t} a={o} b={L('4028') + 0.4} from={[1.35, -190, -60]} to={[1.45, -205, -70]}><DinnerStage t={t} eaten={k} warm={0.8} wine={[0.6, 0.6 - 0.4 * k]} man={{dim: 1, nod: Math.max(0, Math.sin(t * 4)) * 10}} woman={{talk: t > it[2][1] ? 0.7 : 0, blush: 0.4, nod: t > it[1][1] && t < it[2][1] ? Math.abs(Math.sin(t * 6)) * 10 : 0}} /></Cam>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(5,6,14,0.94) 30%, rgba(5,6,14,0) 62%)'}} /><Foot from={865} />
    {it.map(([s, at], i) => <Label key={s} t={t} at={at} x={140} y={210 + i * 130} w={800} size={70} align="left" from="left" color={C.white}>{s}</Label>)}
    <Label t={t} at={K('4027', 'だけ。') - 0.1} x={140} y={620} w={800} size={110} align="left" serif color={C.key}>だけ</Label></AbsoluteFill>;
};

// 4028 「感謝」の鉢だけ芽が出て、「好き」の鉢は乾いたまま
const A20: React.FC<P> = ({o}) => {
  const t = useT(o), lab = K('4028', '払った労力'), a = K('4028', '「ありがたい'), b = K('4028', '「紳士'), c = K('4028', '「好きだな'), d = K('4028', '「追いかけ'), no = K('4028', '一切');
  const tag = (at: number, x: number, y: number, s: string, dead: boolean) => { const k = back(lin(t, at, at + 0.4)), g = dead ? lin(t, no, no + 0.4) : 0; return t > at ? <g transform={`translate(${x},${y + g * 40 + Math.sin(t * 1.5 + x) * 4}) scale(${k}) rotate(${g * 7})`} opacity={1 - 0.45 * g}><rect x={-155} y={-44} width={310} height={84} rx={42} fill={dead ? (g > 0.5 ? '#4a4e60' : '#ffd3d8') : '#cfe6c8'} /><Tx x={0} y={14} s={40} c={g > 0.5 ? '#c9ccd8' : INK}>{s}</Tx></g> : null; };
  return <AbsoluteFill><Svg>
    <path d="M0 840H1920" stroke="#46527d" strokeWidth={5} />
    <Plant x={420} y={820} g={0.5 * out3(lin(t, a, b + 1))} t={t} c="#7fbf76" /><Plant x={1500} y={820} g={0} t={t} dry />
    <g opacity={lin(t, no, no + 0.6)}><path d="M1440 660l26 40l-16 34l34 44M1560 668l-22 50l18 34" fill="none" stroke="#1c1a22" strokeWidth={7} strokeLinecap="round" /></g>
    <Stand t={t} who="w" x={930} g={850} s={0.85} look={t > c - 0.3 ? 1 : -1} ph={2} />
    <Can x={1150} y={790} r={-90 + 4 * Math.sin(t)} s={0.62} c="#6a748f" />
    <Tx x={420} y={775} s={50}>感謝</Tx><Tx x={1500} y={775} s={50} c="#d5d0d8">好き</Tx>
    {tag(a, 300, 300, 'ありがたいな', false)}{tag(b, 560, 200, '紳士だな', false)}{tag(c, 1370, 300, '好きだな', true)}{tag(d, 1620, 420, '追いかけたいな', true)}
  </Svg><Foot from={850} />
    <Label t={t} at={lab} until={c - 0.3} x={740} y={210} w={860} size={62} serif color={C.white}>払った労力が何もない</Label>
    <Label t={t} at={no} x={960} y={130} w={880} size={76} serif color={C.rose}>一切育たない</Label></AbsoluteFill>;
};

// 4029-4030 お金・段取り・気遣いを燃やした気球で、男だけが舞い上がる
const A21: React.FC<P> = ({o}) => {
  const t = useT(o), at = [K('4029', 'お金'), K('4029', '段取り'), K('4029', '気遣い')], wd = ['お金', '段取り', '気遣い'], ob = K('4029', '執着'), ho = K('4029', '期待'), te = K('4030', '熱量差');
  const up = out3(lin(t, at[2], ho + 0.4)) * 0.5 + 0.5 * lin(t, L('4030'), te + 1.6), by = mix(810, 560, up) + Math.sin(t * 1.3) * 7, R = 105 + 15 * at.reduce((s, a) => s + ap(t, a + 0.5, 0.5), 0) + 10 * lin(t, ob, ho), bx = 560;
  return <AbsoluteFill><Svg>
    <path d="M0 850H1920V1080H0z" fill="#141a30" /><path d="M0 850H1920" stroke="#46527d" strokeWidth={5} />
    <g transform={`translate(${bx},${by})`}><path d={`M-48 -76L${-R * 0.8} ${-160 - R * 0.6}M48 -76L${R * 0.8} ${-160 - R * 0.6}`} stroke={PAPER} strokeWidth={4} />
      <g transform={`translate(0,${-170 - R})`}><path d={`M0 ${-R}C${R * 1.35} ${-R} ${R * 1.25} ${R * 0.4} ${R * 0.34} ${R * 1.1}H${-R * 0.34}C${-R * 1.25} ${R * 0.4} ${-R * 1.35} ${-R} 0 ${-R}z`} fill={C.rose} /><path d={`M0 ${-R}C${R * 0.5} ${-R * 0.6} ${R * 0.4} ${R * 0.6} ${R * 0.12} ${R * 1.1}H${-R * 0.12}C${-R * 0.4} ${R * 0.6} ${-R * 0.5} ${-R * 0.6} 0 ${-R}z`} fill={C.key} opacity={0.7} /><Tx x={0} y={-R * 0.18} s={50} o={lin(t, ob, ob + 0.3)}>執着</Tx><Tx x={0} y={R * 0.4} s={50} o={lin(t, ho, ho + 0.3)}>期待</Tx></g>
      <path d={`M0 -150C24 -122 20 -98 0 -94C-20 -98 -24 -122 0 -150z`} transform={`translate(0,${-10}) scale(${1 + 0.2 * Math.sin(t * 20)},${1.1 + 0.3 * Math.sin(t * 13)}) translate(0,8)`} fill="#ffc45e" />
      <clipPath id="p4-bk"><rect x={-60} y={-90} width={120} height={90} /></clipPath><g clipPath="url(#p4-bk)"><Person t={t} who="m" x={0} y={-30} s={0.42} look={1} col="#cfd8ea" /></g><rect x={-62} y={-14} width={124} height={96} rx={10} fill="#8a5a34" stroke="#c99a55" strokeWidth={5} /><path d="M-62 18H62M-62 50H62" stroke="#c99a55" strokeWidth={3} /></g>
    {wd.map((s, i) => { const q = lin(t, at[i], at[i] + 0.75); return q > 0 && q < 1 ? <g key={s} transform={`translate(${mix(130, bx - 10, q)},${mix(700, by - 120, q) - Math.sin(q * Math.PI) * 120}) scale(${1 - 0.5 * q})`}><rect x={-110} y={-52} width={220} height={104} rx={18} fill={C.gold} /><Tx x={0} y={18} s={52} c="#2a1606">{s}</Tx></g> : null; })}
    <Stand t={t} who="w" x={1420} g={870} s={0.6} look={-1} ph={2} />
    <g opacity={lin(t, L('4030'), L('4030') + 0.5)}><path d={`M1140 850V${by - 10}`} stroke={C.cyan} strokeWidth={9} /><path d={`M1112 ${by + 26}L1140 ${by - 14}L1168 ${by + 26}M1112 812L1140 850L1168 812`} fill="none" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" /><path d={`M640 ${by - 14}H1180`} stroke={C.cyan} strokeWidth={4} strokeDasharray="14 12" /></g>
  </Svg><Foot from={855} />
    <Label t={t} at={K('4029', '大量の')} until={L('4030')} x={980} y={200} w={860} size={68} serif>男性側だけが<span style={{color: C.key}}>大量のコスト</span></Label>
    <Telop28 t={t} at={te} until={L('4031') + 0.2} fx="thread" x={960} w={900} y={125} size={104} rows={[[['熱量差', true], ['が', false]], [['開いていく', false]]]} /></AbsoluteFill>;
};

// 4031 3つ目：1人の男から伸びる2つの影
const A22: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4031', '「無言の'), b = K('4031', '「無意識'), sa = ap(t, a, 0.7), sb = ap(t, b, 0.7);
  return <AbsoluteFill><Svg>
    <rect width={1920} height={850} fill="#232a47" /><rect y={850} width={1920} height={230} fill="#0c1122" />
    <circle cx={960} cy={560} r={620} fill="#5a6695" opacity={0.35} style={{filter: 'blur(60px)'}} />
    <g opacity={sa} transform={`translate(${mix(300, 0, sa)},0)`}><Person t={t} who="m" x={480} y={480} s={1.25} col="#0b1020" look={-1} arm={1.05} lean={-6} /></g>
    <g opacity={sb} transform={`translate(${mix(-300, 0, sb)},0)`}><rect x={1270} y={790} width={400} height={90} fill="#0b1020" /><Person t={t} who="m" x={1460} y={420} s={1.15} col="#0b1020" look={-1} arm={0.3 + 0.1 * Math.sin(t * 3)} /><path d="M1440 450h40l14 130l-34 40l-34 -40z" fill={C.rose} opacity={0.8} /></g>
    <Stand t={t} who="m" x={960} g={880} s={0.62} look={0.6} />
  </Svg><Foot from={850} />
    <Label t={t} at={a} x={90} y={130} w={800} size={64} serif color={C.white}>無言の見返り圧</Label><Label t={t} at={b} x={1000} y={130} w={860} size={64} serif color={C.white}>無意識の先輩ポジション化</Label></AbsoluteFill>;
};

// 4032-4033 澄んだ水のコップに「期待」のインクが1滴落ちる
const A23: React.FC<P> = ({o}) => {
  const t = useT(o), m = L('4033'), a = K('4033', '「これだけ'), a2 = K('4033', '次も会って'), b = K('4033', '「そろそろ'), ex = K('4033', '期待が'), pc = K('4033', '数％'), fill = lin(t, m + 0.2, K('4033', '男性の')) , dr = lin(t, pc - 0.1, pc + 0.35), sp = out3(lin(t, pc + 0.35, E('4033') + 0.8));
  const wy = 760 - 400 * fill;
  return <AbsoluteFill><Svg>
    <defs><clipPath id="p4-gl"><path d="M1160 270H1620L1580 770H1200z" /></clipPath></defs>
    <Stand t={t} who="m" x={400} g={890} s={0.92} look={1} blush={0.4 * lin(t, a, a + 0.5)} />
    <g clipPath="url(#p4-gl)"><rect x={1140} y={wy + Math.sin(t * 3) * 3} width={500} height={420} fill="#7fb4e8" opacity={0.55} />
      <g opacity={sp > 0 ? 1 : 0}>{Array.from({length: 9}, (_, i) => <circle key={i} cx={1390 + Math.sin(i * 2.3 + t * 0.6) * (40 + 170 * sp)} cy={wy + 60 + (i % 4) * 85 * sp + 20 * Math.sin(t + i)} r={24 + 90 * sp} fill="#c81e36" opacity={0.34} style={{filter: 'blur(16px)'}} />)}</g></g>
    <path d="M1160 270L1200 770H1580L1620 270" fill="none" stroke="rgba(255,250,240,0.85)" strokeWidth={10} strokeLinejoin="round" /><path d="M1215 340L1240 660" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.3} />
    {t > ex - 1.2 && dr < 1 && <path d="M0 -40C22 -8 30 4 26 20A27 27 0 0 1 -26 20C-30 4 -22 -8 0 -40z" transform={`translate(1390,${mix(180, wy, dr * dr)}) scale(${lin(t, ex - 1.2, ex)})`} fill="#c81e36" />}
    {fill > 0 && fill < 1 && <rect x={1376} y={110} width={28} height={wy - 110} fill="#7fb4e8" opacity={0.7} />}
    <Tx x={1390} y={690} s={70} o={lin(t, m + 1.5, m + 2) * (1 - 0.3 * sp)}>誠実</Tx>
  </Svg><Foot />
    <Label t={t} at={o + 0.5} until={m + 0.3} x={100} y={150} w={900} size={110} serif color={C.rose}>見返り圧</Label>
    <Label t={t} at={K('4033', '高いお店')} until={K('4033', '男性の')} x={120} y={220} w={860} size={60}>全額ごちそう　完璧な気遣い</Label>
    <Bubble28 t={t} at={a} until={a2} x={130} y={150} think rows={['これだけ誠実に', 'やったのだから、']} size={46} />
    <Bubble28 t={t} at={a2} until={ex} x={130} y={190} think rows={['次も会ってくれるだろう']} size={46} />
    <Bubble28 t={t} at={b} until={ex} x={640} y={420} think rows={['そろそろ少し距離を', '縮めてもいいだろう']} size={42} />
    <Label t={t} at={ex} x={560} y={210} w={560} size={100} serif color={C.rose}>期待</Label><Label t={t} at={pc} x={560} y={350} w={560} size={64}>ほんの数％</Label></AbsoluteFill>;
};

// 4034 改札前／タクシーの前／翌朝のLINE／嗅ぎ取る彼女
const A24: React.FC<P> = ({o}) => {
  const t = useT(o), tx = K('4034', 'タクシーに'), q = K('4034', '「このあと'), ln = K('4034', '翌朝'), nx = K('4034', '「次は'), w = K('4034', '女性は'), se = K('4034', '「見返りを'), st = K('4034', '数秒');
  const sec = Math.floor(lin(t, K('4034', '名残'), st + 0.8) * 3.99);
  return <AbsoluteFill>
    <Cut t={t} a={o - 1} b={tx}><Svg><rect width={1920} height={1080} fill="#182038" /><rect y={760} width={1920} height={320} fill="#0d1326" /><rect x={560} y={120} width={800} height={104} rx={12} fill="#1f7a55" /><Tx x={960} y={192} s={62}>改札</Tx>
      <Stand t={t} who="w" x={1580 + 30 * lin(t, o, tx)} g={810} s={0.75} look={t > K('4034', '名残') ? -1 : 1} ph={2} />
      {[820, 1080, 1340].map((x, i) => <g key={x}><rect x={x} y={570} width={110} height={290} rx={16} fill="#8d97b3" /><rect x={x + 12} y={590} width={86} height={40} rx={8} fill={i === 1 ? '#5fd08a' : '#39435f'} opacity={0.7 + 0.3 * Math.sin(t * 4)} /></g>)}<path d="M930 690H1000M1080 690H1020M1190 690H1260M1340 690H1280" stroke={C.rose} strokeWidth={14} strokeLinecap="round" />
      <Stand t={t} who="m" x={560} g={880} s={0.88} look={1} droop={0.25} arm={0.3 * lin(t, st, st + 0.6)} />
      {[0, 1, 2].map((i) => <circle key={i} cx={500 + i * 62} cy={300} r={18} fill={C.cyan} opacity={sec > i ? 1 : 0.18} />)}</Svg><Foot />
      <Label t={t} at={st} x={130} y={150} w={400} size={56} serif color={C.rose}>数秒の間</Label></Cut>
    <Cut t={t} a={tx} b={ln}><Svg><rect width={1920} height={1080} fill="#0e1428" />{Array.from({length: 14}, (_, i) => <rect key={i} x={i * 140} y={180 + (i * 83) % 200} width={128} height={700} fill="#16203f" />)}<rect y={800} width={1920} height={280} fill="#0a0e1c" />
      <g transform="translate(1410,640)"><path d="M-400 170V60Q-390 10 -300 0L-210 -130Q-190 -160 -140 -160H140Q190 -160 220 -120L300 0Q400 10 410 70V170z" fill="#e0a53a" /><path d="M-240 -6L-170 -112Q-160 -124 -140 -124H-10V-6z M20 -124H130Q150 -124 166 -104L236 -6H20z" fill="#1a2444" /><rect x={-50} y={-206} width={100} height={46} rx={10} fill={PAPER} /><Tx x={0} y={-170} s={32} c={INK}>TAXI</Tx>{[-240, 250].map((x) => <g key={x} transform={`translate(${x},172)`}><circle r={66} fill="#0a0c14" /><circle r={30} fill="#8d97b3" /></g>)}<circle cx={-392} cy={76} r={20 + 2 * Math.sin(t * 6)} fill="#fff3cf" /></g>
      <Stand t={t} who="m" x={350} g={880} s={0.88} look={1} /><Stand t={t} who="w" x={830} g={880} s={0.85} look={t > q + 0.8 ? 1 : -1} ph={2} />
      <path d="M430 425H740" stroke={C.rose} strokeWidth={7} strokeDasharray="18 14" strokeDashoffset={-t * 70} opacity={lin(t, K('4034', '探る') - 1.4, K('4034', '探る') - 0.9)} /></Svg><Foot />
      <Bubble28 t={t} at={q} x={180} y={160} rows={['このあと少し', '飲み直さない？']} size={48} tone="gold" /></Cut>
    <Cut t={t} a={ln} b={w}><Svg><defs><linearGradient id="p4-mo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c3b6b" /><stop offset="1" stopColor="#d98a5a" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#p4-mo)" /><circle cx={520} cy={760 - 220 * lin(t, ln, w)} r={130} fill="#ffe2a8" /><path d="M0 790L300 720L560 800L860 730L1180 800L1920 740V1080H0z" fill="#1c2340" /></Svg><Foot from={740} />
      <Talk t={t} x={1000} y={130} w={620} h={700} clockText="翌朝" size={38} rot={-3} msgs={[{at: nx - 0.1, rows: ['次はいつ空いてる？'], me: true, read: nx + 0.6, time: '翌朝'}]} />
      <Label t={t} at={K('4034', '前のめり')} x={120} y={190} w={800} size={92} serif color={C.white}>前のめり</Label></Cut>
    <Cut t={t} a={w} b={999}><Svg>
      {Array.from({length: 8}, (_, i) => { const p = lin(t, w, E('4034') + 0.4); return <circle key={i} cx={-100 + p * 900 + (i % 4) * 90} cy={400 + (i * 97) % 380} r={130} fill={C.rose} opacity={0.2} style={{filter: 'blur(36px)'}} />; })}
      <Stand t={t} who="w" x={1380} g={885} s={1.05} look={-1} lean={10 * lin(t, se, se + 0.6)} surprise={io(t, se, se + 0.5, 0.2)} />
      {[0, 1, 2, 3].map((i) => { const q = (t * 0.55 + i / 4) % 1; return <path key={i} d={`M${1240 - q * 420} ${470 - 90 - q * 160}Q${1160 - q * 520} 470 ${1240 - q * 420} ${470 + 90 + q * 160}`} fill="none" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" opacity={1 - q} />; })}</Svg><Foot />
      <Label t={t} at={se} x={90} y={150} w={1000} size={84} serif color={C.white}>見返りを求める<span style={{color: C.rose}}>空気</span></Label></Cut>
  </AbsoluteFill>;
};

// 4035 無言の圧力が鳥かごになり、彼女は反射的に逃げ出す
const A25: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4035', '「こうして'), b = K('4035', '「好意を'), pr = K('4035', '無言の'), fr = K('4035', '自由'), run = K('4035', '反射的'), d = lin(t, pr, fr + 0.5), y = mix(-660, 0, d * d * (3 - 2 * d)) + 14 * Math.sin(t * 2.4) * (1 - d), r = lin(t, run, E('4035') + 0.4), x = 760 + r * r * 900;
  return <AbsoluteFill><Svg>
    <path d="M0 850H1920" stroke="#46527d" strokeWidth={5} /><ellipse cx={760} cy={856} rx={330} ry={26} fill="#000" opacity={0.5 * d} />
    <g transform={`translate(760,${y})`}><path d="M0 -40V140" stroke={C.gold} strokeWidth={10} /><path d="M-300 850V430Q-280 170 0 140Q280 170 300 430V850" fill="rgba(217,179,106,0.05)" stroke={C.gold} strokeWidth={12} />{[-200, -100, 0].map((q) => <path key={q} d={`M${q} 850V430Q${q * 0.9} 190 0 140`} fill="none" stroke={C.gold} strokeWidth={8} />)}</g>
    <Stand t={t} who="w" x={x} g={860} s={0.88} look={run < t ? 1 : -0.5} walk={t > run ? 2.4 : 0} lean={t > run ? 10 : 0} droop={0.7 * d * (1 - lin(t, run, run + 0.2))} />
    <g transform={`translate(760,${y})`}><g transform={`translate(300,0) rotate(${-r * 18} 0 160) scale(${1 - 0.4 * lin(r, 0, 0.2)},1)`} opacity={1 - 0.3 * lin(r, 0, 0.2)}>{[-200, -100].map((q) => <path key={q} d={`M${q} 850V${q === -200 ? 230 : 300}`} stroke={C.gold} strokeWidth={8} />)}</g><path d="M-315 850H315" stroke={C.gold} strokeWidth={16} /><path d="M-300 520H-100" stroke={C.gold} strokeWidth={8} /></g>
    {t > run && [0, 1, 2].map((i) => <path key={i} d={`M${x - 130} ${560 + i * 80}h-150`} stroke={C.white} strokeWidth={7} strokeLinecap="round" opacity={0.6} />)}
  </Svg><Foot from={850} />
    <Bubble28 t={t} at={a} until={fr} x={1130} y={180} rows={['こうしてほしい']} size={56} tone="gold" /><Bubble28 t={t} at={b} until={fr} x={1230} y={360} rows={['好意を返してほしい']} size={56} tone="gold" />
    <Label t={t} at={fr} until={run} x={1120} y={280} w={720} size={80} serif color={C.rose}>自由を奪われる</Label>
    <Label t={t} at={run} x={1120} y={160} w={720} size={88} serif color={C.cyan}>逃げたくなる</Label></AbsoluteFill>;
};

// 4036 高額な食事の皿が「借金」の鉄球に変わり、足首に付く
const Ball: React.FC<{x: number; y: number; r?: number; s: string; rot?: number}> = ({x, y, r = 100, s, rot = 0}) => <g transform={`translate(${x},${y})`}><circle r={r} fill="#30374f" stroke="#7d88aa" strokeWidth={6} /><path d={`M${-r * 0.62} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.1} ${-r * 0.7}`} fill="none" stroke="#c9d2ea" strokeWidth={9} strokeLinecap="round" /><g transform={`rotate(${rot})`}><Tx x={0} y={r * 0.2} s={r * 0.56}>{s}</Tx></g></g>;
const Chain: React.FC<{x1: number; y1: number; x2: number; y2: number; sag?: number; k?: number}> = ({x1, y1, x2, y2, sag = 40, k = 1}) => { const n = 11; return <g>{Array.from({length: n}, (_, i) => { const q = (i + 0.5) / n; return q > k ? null : <ellipse key={i} cx={mix(x1, x2, q)} cy={mix(y1, y2, q) + Math.sin(q * Math.PI) * sag} rx={Math.hypot(x2 - x1, y2 - y1) / n * 0.62} ry={i % 2 ? 6 : 13} fill="none" stroke="#a9b4d3" strokeWidth={7} transform={`rotate(${Math.atan2(y2 - y1, x2 - x1) * 57.3} ${mix(x1, x2, q)} ${mix(y1, y2, q) + Math.sin(q * Math.PI) * sag})`} />; })}</g>; };
const A26: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4036', '高額'), nt = K('4036', '確信して'), db = K('4036', '「心理的'), hv = K('4036', '負債'), fly = lin(t, db - 0.1, db + 0.5), k = lin(t, db + 0.4, db + 1.1), y = mix(520, 760, fly * fly);
  return <AbsoluteFill><Svg>
    <path d="M0 850H1920" stroke="#46527d" strokeWidth={5} />
    <Stand t={t} who="w" x={1360} g={855} s={1.05} look={-1} ph={2} droop={0.8 * lin(t, db + 0.4, hv)} surprise={io(t, db + 0.4, db + 0.8, 0.15)} />
    {fly < 1 && <g transform={`translate(660,${y}) scale(${mix(1, 0.6, fly)}) rotate(${Math.sin(t * 2) * 2})`} opacity={lin(t, a - 0.3, a + 0.2) * (1 - lin(fly, 0.6, 1))}><Dish x={0} y={0} s={3.2} />{[0, 1, 2].map((i) => <path key={i} d={`M${-70 + i * 70} -130q-22 -34 0 -64t0 -60`} fill="none" stroke={PAPER} strokeWidth={8} strokeLinecap="round" opacity={0.3 + 0.25 * Math.sin(t * 3 + i)} />)}</g>}
    {k > 0 && <><Chain x1={780} y1={750} x2={1300} y2={825} sag={50} k={k} /><rect x={1300} y={800} width={64} height={30} rx={8} fill="#a9b4d3" opacity={lin(k, 0.8, 1)} /></>}
    {fly > 0.5 && <Ball x={660} y={mix(620, 745, lin(fly, 0.5, 1))} r={125 + 12 * ap(t, hv, 0.4)} s={t > hv ? '負債' : '借金'} />}
    {fly >= 1 && [-1, 1].map((s) => { const q = lin(t, db + 0.5, db + 1.1); return <path key={s} d={`M${660 + s * (150 + q * 90)} 846l${s * 50} -${22 * (1 - q)}`} stroke={C.white} strokeWidth={7} strokeLinecap="round" opacity={1 - q} />; })}
  </Svg><Foot from={855} />
    <Label t={t} at={a} until={nt - 0.2} x={250} y={150} w={820} size={76} serif color={C.cyan}>高額な食事</Label>
    <Label t={t} at={nt - 0.2} until={db} x={150} y={150} w={1000} size={62}>まだ相手の好意を確信していない</Label>
    <Label t={t} at={db} x={200} y={160} w={920} size={100} serif color={C.rose}>心理的な借金</Label></AbsoluteFill>;
};

// 4037 「重い……」。鎖を断って、道の向こうへ一気に離れる
const A27: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('4037'), b = K('4037', '次を'), hv = K('4037', '重い'), pr = K('4037', '自分の心'), go = K('4037', '一気に'), g = out3(lin(t, go, E('4037') + 0.7)), cut = lin(t, go - 0.25, go);
  const wx = mix(1250, 1010, g), wg = mix(860, 420, g), ws = mix(1, 0.24, g);
  return <AbsoluteFill><Svg>
    <path d="M0 400H1920V1080H0z" fill="#121831" /><path d="M960 400L1000 400L1560 1080H380z" fill="#222b4d" /><path d="M980 410L980 1080" stroke="#7b8bc0" strokeWidth={8} strokeDasharray="40 34" opacity={0.5} strokeDashoffset={g * 200} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 330} y={250 + (i * 71) % 90} width={190} height={160} fill="#0e1430" />)}
    <Ball x={870} y={790} r={92} s="借り" /><Chain x1={960} y1={800} x2={mix(1200, 1090, cut)} y2={840} sag={30 + 20 * cut} />
    <Stand t={t} who="w" x={wx} g={wg} s={ws} look={g > 0 ? 1 : -1} walk={g > 0 && g < 1 ? 2.2 : 0} droop={0.9 * (1 - lin(t, pr, go))} lean={-4} />
    <Stand t={t} who="m" x={400} g={900} s={1} look={1} col={g > 0.3 ? GRAY : undefined} droop={0.8 * g} arm={0.3 * g} />
    {t > pr && g < 0.05 && <circle cx={wx} cy={620} r={mix(100, 330, lin(t, pr, pr + 0.5))} fill="none" stroke={C.cyan} strokeWidth={8} strokeDasharray="26 16" strokeDashoffset={-t * 40} opacity={0.8} />}
  </Svg><Foot from={840} />
    <Bubble28 t={t} at={a + 0.1} until={b} x={600} y={160} think rows={['借りを作ってしまった。']} size={48} tone="rose" side="r" />
    <Bubble28 t={t} at={b} until={hv} x={740} y={160} think rows={['次を断りにくい。']} size={48} tone="rose" side="r" />
    <Telop28 t={t} at={hv} until={pr + 0.1} fx="glass" x={430} w={800} y={130} size={145} rows={[[['重い……', true]]]} />
    <Label t={t} at={go} x={1130} y={150} w={700} size={84} serif color={C.rose}>一気に距離を置く</Label></AbsoluteFill>;
};

// 4038 役職の椅子にボルトで固定される
const A28: React.FC<P> = ({o}) => {
  const t = useT(o), un = K('4038', '無意識'), se = K('4038', '「先輩'), fx = K('4038', '固定'), sit = out3(lin(t, un, un + 0.7));
  return <AbsoluteFill><Svg>
    <rect x={1150} y={140} width={600} height={400} rx={10} fill="#0b1226" stroke="#39435f" strokeWidth={10} />{Array.from({length: 9}, (_, i) => <rect key={i} x={1170 + i * 64} y={530 - 90 - (i * 57) % 180} width={56} height={90 + (i * 57) % 180} fill="#17203f" />)}<path d="M1450 140V540M1150 340H1750" stroke="#39435f" strokeWidth={7} />
    <path d="M740 360Q740 230 960 230Q1180 230 1180 360V760H740z" fill="#4a2432" stroke="#7a3f50" strokeWidth={8} />{[0, 1, 2].map((r) => [0, 1].map((c) => <circle key={`${r}${c}`} cx={860 + c * 200} cy={330 + r * 110} r={9} fill="#7a3f50" />))}
    <Person t={t} who="m" x={mix(560, 960, sit)} y={mix(470, 430, sit)} s={1.0} look={1} walk={sit < 1 && t > un ? 1 : 0} />
    <rect x={480} y={680} width={960} height={50} rx={8} fill="#8a5a34" /><rect x={530} y={730} width={860} height={350} fill="#5b3a24" />
    <g transform={`translate(960,${mix(560, 640, ap(t, se, 0.4))}) scale(${back(lin(t, se, se + 0.45))})`}><path d="M-250 40L-220 -56H220L250 40z" fill="#d9b36a" stroke="#7d5f26" strokeWidth={5} /><Tx x={0} y={14} s={62} c="#2a1606" serif>先輩・上司</Tx></g>
    {[[560, 785], [1360, 785], [775, 400], [1145, 400]].map(([x, y], i) => { const k = ap(t, fx + i * 0.12, 0.4); return k > 0 ? <g key={i} transform={`translate(${x},${y}) scale(${mix(3, 1, k)}) rotate(${k * 360})`} opacity={k}><path d="M34 0L17 30H-17L-34 0L-17 -30H17z" fill="#c9d2ea" stroke="#59627e" strokeWidth={5} /><path d="M-14 0H14M0 -14V14" stroke="#59627e" strokeWidth={6} /></g> : null; })}
  </Svg><Foot from={800} />
    <Label t={t} at={un} until={se} x={100} y={170} w={600} size={62} serif>無意識に</Label><Label t={t} at={fx} x={90} y={250} w={580} size={150} serif color={C.rose}>固定</Label></AbsoluteFill>;
};

// 4039-4040 愚痴をこぼした途端、食事の席が教室になる
const A29: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4039', '「職場の'), ex = K('4039', '人生経験'), b = K('4039', '「それって'), c = K('4039', '「こう切り'), adv = K('4039', '正論'), pr = L('4040'), pq = K('4040', '「頑張って'), up = K('4040', '上から'), bd = out3(lin(t, ex, ex + 0.9)), st = out3(lin(t, b - 0.3, b + 0.5));
  return <AbsoluteFill><Svg>
    <circle cx={960} cy={300} r={430} fill="#ffb65a" opacity={0.12 * (1 - bd)} style={{filter: 'blur(60px)'}} />
    <g transform={`translate(0,${mix(-620, 0, bd)})`}><rect x={250} y={120} width={960} height={440} rx={10} fill="#1f4a3a" stroke="#8a5a34" strokeWidth={16} />
      <g stroke="#e8f2ea" fill="none" strokeWidth={7} strokeLinecap="round"><path d="M700 200h170v80h-170z" {...{pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - lin(t, b + 0.4, b + 1.2)}} /><path d="M890 240h110l-24 -20m24 20l-24 20" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, b + 1.2, b + 1.8)} /><path d="M1020 200h150v80h-150z" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, b + 1.7, b + 2.3)} /><path d="M700 480q70 -120 150 -60t150 -40t150 -30" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, c, c + 1.4)} /></g>
      <Tx x={785} y={256} s={38} c="#e8f2ea" o={lin(t, b + 1, b + 1.4)}>上司側</Tx><Tx x={1095} y={256} s={42} c="#e8f2ea" o={lin(t, b + 2.1, b + 2.5)}>意図</Tx><Tx x={1010} y={520} s={42} c="#ffe9a8" o={lin(t, c + 0.6, c + 1)}>切り替え</Tx></g>
    <rect x={260} y={mix(900, 780, st)} width={420} height={200} fill="#5b3a24" stroke="#8a5a34" strokeWidth={6} />
    <Stand t={t} who="m" x={460} g={mix(900, 790, st)} s={0.98} look={1} arm={0.35 * bd + 0.3 * st} talk={t > b && t < adv ? 0.7 : 0} nod={t < ex && t > a ? Math.max(0, Math.sin(t * 4)) * 12 : 0} />
    {st > 0.3 && t < pr && <path d={`M570 455L${800 + 60 * Math.sin(t * 2)} ${t > c ? 440 : 300}`} stroke="#e6d3a8" strokeWidth={9} strokeLinecap="round" opacity={st} />}
    <Person t={t} who="w" x={1500} y={560} s={0.98} look={-1} ph={2} droop={t < b ? 0.8 : t < pr ? 0.35 : 0.5} talk={t > a && t < ex ? 0.7 : 0} nod={t > b ? Math.max(0, Math.sin(t * 2.5)) * 8 : 0} />
    <path d="M1290 760H1710V800H1290z" fill="#a8703f" /><path d="M1320 800V1000M1680 800V1000" stroke="#7a4e2a" strokeWidth={18} /><g opacity={bd}><path d="M1380 752l100 -14l100 14l-100 10z" fill={PAPER} stroke="#b9ae9e" strokeWidth={3} /></g>
    {t > up - 0.2 && <g transform={`translate(1470,${mix(120, 330, ap(t, up - 0.2, 0.7))}) scale(${back(lin(t, up - 0.2, up + 0.4))})`}><g fill="none" stroke={C.rose} strokeWidth={11}><circle r={34} /><circle r={62} />{Array.from({length: 8}, (_, i) => <path key={i} d="M-30 -66A36 36 0 0 1 30 -66" transform={`rotate(${i * 45})`} />)}</g></g>}
  </Svg><Foot />
    <Bubble28 t={t} at={a} until={b - 0.2} x={1250} y={170} rows={['職場の先輩に', '理不尽に怒られて']} size={44} tone="rose" side="r" />
    <Bubble28 t={t} at={b} until={c} x={580} y={590} rows={['それって上司側から見ると、', 'こういう意図があるんじゃないかな']} size={38} /><Bubble28 t={t} at={c} until={adv + 0.2} x={600} y={600} rows={['こう切り替えると', '楽になるよ']} size={46} />
    <Label t={t} at={adv} until={pr} x={1240} y={170} w={600} size={80} serif color={C.key}>正論</Label>
    <Bubble28 t={t} at={pq} x={600} y={600} rows={['頑張ってるね、偉いよ']} size={50} /></AbsoluteFill>;
};

// 4041 言っていることは100％正しい。彼女もメモを取って喜ぶ
const A30: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4041', '100％'), b = K('4041', '「勉強'), c = K('4041', '頼りに');
  return <AbsoluteFill><Svg>
    <g transform={`translate(1500,470) rotate(${4 + Math.sin(t) * 1.2})`}><rect x={-250} y={-310} width={500} height={630} rx={16} fill={PAPER} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-200 + i * 50} cy={-310} r={13} fill="#0b1122" stroke="#a9b4d3" strokeWidth={5} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => { const k = lin(t, o + 0.4 + i * 0.75, o + 1.05 + i * 0.75); return <g key={i}><path d={`M-190 ${-190 + i * 76}H200`} stroke="#d5c8b4" strokeWidth={3} /><path d={`M-180 ${-206 + i * 76}q20 -16 40 0t40 0t40 0t40 0t40 0t40 0t40 0`} fill="none" stroke="#3b4468" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={k > 0 ? 1 : 0} />{k > 0 && k < 1 && <path d={`M${-180 + 280 * k} ${-206 + i * 76}l60 -90l20 14l-56 90l-28 10z`} fill={C.key} />}</g>; })}</g>
    <Stand t={t} who="w" x={800} g={885} s={1.05} look={1} nod={t > b ? Math.abs(Math.sin(t * 5)) * 16 : Math.max(0, Math.sin(t * 3)) * 8} blush={0.5 * lin(t, b, b + 0.3)} arm={0.55 + 0.05 * Math.sin(t * 9)} />
  </Svg><Foot />
    <Label t={t} at={a} until={b} x={100} y={210} w={520} size={76} serif color={C.cyan}>100％<br />正しい</Label>
    <Bubble28 t={t} at={b} x={130} y={150} rows={['勉強になります！']} size={50} tone="rose" side="r" /><Bubble28 t={t} at={c} x={90} y={330} rows={['頼りになります！']} size={50} tone="rose" side="r" /></AbsoluteFill>;
};

// 4042 彼女の頭の中のフォルダ整理：彼が「恋愛対象」から移される
const A31: React.FC<P> = ({o}) => {
  const t = useT(o), f1 = K('4042', '「恋愛対象'), f2 = K('4042', '「尊敬'), f3 = K('4042', '優しい'), f4 = K('4042', 'お父さん'), mv = K('4042', '完全に'), q = lin(t, f2 - 0.3, mv + 0.2), e = q * q * (3 - 2 * q), done = lin(t, mv + 0.3, mv + 0.7);
  const back0 = (x: number, d: string, at: number) => <path d="M-300 330H-120L-80 370H300V760H-300z" fill={d} transform={`translate(${x},0)`} opacity={lin(t, at - 0.3, at)} />;
  const cx = mix(500, 1420, e), cy = mix(410, 420, e) - Math.sin(e * Math.PI) * 10 - 90 * lin(t, f1, f1 + 0.4) * (1 - done) + 40 * done;
  return <AbsoluteFill><Svg>
    <rect x={110} y={110} width={1700} height={740} rx={24} fill="#10172e" stroke="#46527d" strokeWidth={5} /><path d="M110 176H1810" stroke="#46527d" strokeWidth={4} />{[C.rose, C.gold, '#5fa35a'].map((c, i) => <circle key={i} cx={150 + i * 40} cy={143} r={11} fill={c} />)}<Tx x={960} y={156} s={34} c={C.gray}>彼女の脳内</Tx>
    {back0(500, '#8e2a3f', o + 0.5)}{back0(1420, '#3b4a78', f2 - 0.2)}
    <g transform={`translate(${cx},${cy}) rotate(${Math.sin(e * Math.PI) * 9})`} opacity={lin(t, o + 0.5, o + 0.9)}><rect x={-105} y={-130} width={210} height={250} rx={10} fill={PAPER} /><rect x={-90} y={-115} width={180} height={180} fill="#25304c" /><Person t={t} who="m" x={0} y={24} s={0.62} body={false} col={done > 0.4 ? GRAY : GOLD} /><Tx x={0} y={106} s={32} c={INK}>あなた</Tx></g>
    <g opacity={lin(t, o + 0.2, o + 0.5)} transform="translate(500,0)"><path d="M-320 450H320L300 780H-300z" fill="#b83a52" stroke="rgba(255,255,255,0.25)" strokeWidth={3} /><Tx x={0} y={606} s={56} o={lin(t, f1, f1 + 0.3)}>恋愛対象の異性</Tx></g>
    <g opacity={lin(t, f2 - 0.5, f2 - 0.2)} transform="translate(1420,0)"><path d="M-320 450H320L300 780H-300z" fill="#5268a8" stroke="rgba(255,255,255,0.25)" strokeWidth={3} /><Tx x={0} y={548} s={48} o={lin(t, f2, f2 + 0.3)}>尊敬できる上司</Tx><Tx x={0} y={632} s={48} o={lin(t, f3, f3 + 0.3)}>優しい先輩</Tx><Tx x={0} y={716} s={48} o={lin(t, f4, f4 + 0.3)}>お父さん</Tx></g>
    <path d="M0 0V74L18 58L32 90L46 84L32 52H56z" fill="#fff" stroke="#111" strokeWidth={4} transform={`translate(${cx + 40 + 260 * (1 - lin(t, o + 0.6, f1)) + 230 * done},${cy + 10 + 200 * (1 - lin(t, o + 0.6, f1))})`} />
  </Svg></AbsoluteFill>;
};

// 4043-4044 尊敬と安心感の台に乗った男。電球がつくのは同じ高さに並んだとき
const A32: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('4043'), b = K('4043', '安心感'), sw = K('4043', '絶対に'), ud = K('4044', '「上下'), eq = K('4044', '「対等'), d = out3(lin(t, eq - 0.3, eq + 0.8)), on = lin(t, eq + 0.8, eq + 1.4), tug = t > sw && t < ud ? Math.max(0, Math.sin(t * 7)) * 14 : 0;
  const h1 = 130 * ap(t, a, 0.5), h2 = 130 * ap(t, b, 0.5), g = 850 - (h1 + h2) * (1 - d);
  return <AbsoluteFill><Svg>
    <path d="M0 850H1920" stroke="#46527d" strokeWidth={5} />
    <g opacity={0.35 + 0.65 * on}><circle cx={960} cy={360} r={300} fill={C.rose} opacity={0.35 * on} style={{filter: 'blur(60px)'}} /></g>
    <path d="M960 0V230" stroke="#59627e" strokeWidth={7} /><rect x={926} y={222} width={68} height={52} rx={8} fill="#8d97b3" /><path d="M960 268C870 270 850 370 900 430C918 452 924 470 926 492H994C996 470 1002 452 1020 430C1070 370 1050 270 960 268z" fill={on > 0.1 ? '#ffd3d8' : '#2a3352'} stroke={on > 0.1 ? C.rose : '#59627e'} strokeWidth={6} /><Heart x={960} y={362} s={0.45 + 0.03 * Math.sin(t * 5) * on} c={on > 0.1 ? C.rose : '#59627e'} />
    <path d={`M960 492V${590 + tug}`} stroke="#c9d2ea" strokeWidth={5} /><circle cx={960} cy={604 + tug} r={16} fill="#c9d2ea" />
    {[['尊敬', h1, 0, '#6b7aa8'], ['安心感', h2, h1, '#8a97bf']].map(([s, h, y0, c]) => (h as number) > 4 && <g key={s as string} opacity={1 - d}><rect x={330} y={850 - ((y0 as number) + (h as number)) * (1 - d)} width={360} height={(h as number) * (1 - d) - 4 > 0 ? (h as number) * (1 - d) - 4 : 0} rx={8} fill={c as string} /><Tx x={510} y={850 - (y0 as number) * (1 - d) - 44} s={52} c={INK} o={lin(h as number, 90, 130) * (1 - lin(d, 0, 0.25))}>{s}</Tx></g>)}
    <Stand t={t} who="m" x={mix(510, 640, d)} g={g} s={0.75} look={1} droop={0.3 * (1 - d) * lin(t, a, a + 0.5)} col={on > 0.4 ? GOLD : GRAY} arm={0.25 * on} />
    <Stand t={t} who="w" x={mix(1410, 1280, d)} g={850} s={0.75} look={-1} ph={2} blush={0.8 * on} lean={0} arm={0.25 * on} />
    {t > ud - 0.1 && d < 0.6 && <g opacity={lin(t, ud, ud + 0.4) * (1 - lin(d, 0, 0.5))}><path d={`M720 ${g - 330}L1290 500`} stroke={C.rose} strokeWidth={8} strokeDasharray="22 14" strokeDashoffset={-t * 50} /></g>}
  </Svg><Foot from={855} />
    <Label t={t} at={K('4043', 'それだけ')} until={ud} x={1080} y={150} w={780} size={64} serif>それだけでは<span style={{color: C.rose}}>入らない</span></Label>
    <Label t={t} at={ud} until={eq - 0.1} x={1080} y={150} w={780} size={92} serif color={C.rose}>上下関係</Label>
    <Label t={t} at={eq} x={1080} y={150} w={780} size={84} serif color={C.cyan}>対等な男女</Label></AbsoluteFill>;
};

// 4045-4048 3つの穴を順に見下ろす：燃え尽き／投資ゼロ／圧と先輩
const A33: React.FC<P> = ({o}) => {
  const t = useT(o), at = [L('4046'), L('4047'), L('4048')], b2 = K('4048', '優しすぎる'), X = [370, 960, 1550];
  const cur = t < at[0] ? -1 : t < at[1] ? 0 : t < at[2] ? 1 : 2, x = cur < 0 ? mix(80, 150, lin(t, o, at[0])) : mix(cur ? X[cur - 1] - 210 : 150, X[cur] - 210, out3(lin(t, at[cur] - 0.3, at[cur] + 0.6)));
  const burn = lin(t, K('4046', '完全燃焼'), E('4046') + 0.5);
  return <AbsoluteFill><Svg>
    <path d="M0 430H1920V1080H0z" fill={SOIL} />
    {X.map((cx, i) => { const k = out3(lin(t, at[i], at[i] + 0.5)); return <g key={cx}><path d={`M${cx - 165} 430H${cx + 165}V850H${cx - 165}z`} fill="#0b0a16" stroke={k > 0 ? C.rose : '#46527d'} strokeWidth={5} /><g transform={`translate(${cx - 165},430) rotate(${k * 86})`}><rect width={330} height={24} fill={PAPER} /></g><clipPath id={`p4-h${i}`}><rect x={cx - 162} y={433} width={324} height={415} /></clipPath>
      <g clipPath={`url(#p4-h${i})`} opacity={k}><circle cx={cx} cy={640} r={190} fill={C.rose} opacity={0.14} style={{filter: 'blur(30px)'}} />
        {i === 0 && <g transform={`translate(${cx},790)`}><path d="M-90 0L70 -46M-70 -46L90 0" stroke="#7a4e2a" strokeWidth={30} strokeLinecap="round" />{[-1, 0, 1].map((s) => <path key={s} d="M0 -30C60 -90 50 -150 0 -230C-50 -150 -60 -90 0 -30z" fill={s ? C.key : '#ffc45e'} transform={`translate(${s * 40},0) scale(${(1 - burn * 0.93) * (1 + 0.1 * Math.sin(t * 14 + s * 2))})`} />)}{[0, 1, 2].map((s) => <circle key={s} cx={Math.sin(t * 1.3 + s * 2) * 40} cy={-100 - ((t * 60 + s * 70) % 210)} r={34} fill="#9aa3bd" opacity={0.22 * burn} />)}</g>}
        {i === 1 && <g transform={`translate(${cx},640)`}><rect x={-120} y={-120} width={240} height={250} rx={22} fill="#0d1226" stroke={C.rose} strokeWidth={6} /><Tx x={0} y={-62} s={36}>投資量</Tx><g transform={`translate(0,${90 + Math.sin(t * 3) * 4})`}><Tx x={0} y={0} s={160} c={C.rose}>0</Tx></g></g>}
        {i === 2 && <g><Chain x1={cx - 150} y1={490} x2={cx - 20} y2={690} sag={0} /><Ball x={cx - 20} y={750} r={68} s="借り" /><g opacity={lin(t, b2, b2 + 0.4)} transform={`translate(${cx + 85},${mix(400, 570, ap(t, b2, 0.5))})`}><path d="M0 -140V-46" stroke={C.gold} strokeWidth={4} /><rect x={-66} y={-46} width={132} height={78} rx={8} fill={C.gold} /><Tx x={0} y={12} s={46} c="#2a1606" serif>先輩</Tx></g></g>}
      </g></g>; })}
    <Stand t={t} who="m" x={x} g={430} s={0.5} look={1} walk={cur < 2 || t < at[2] + 0.6 ? 1 : 0} droop={0.4} />
  </Svg><Foot from={850} />
    <Label t={t} at={o + 0.2} until={at[0]} y={140} size={64} serif>振り返ってみてください</Label>
    {['盛り上げきって完全燃焼', '女性の投資をゼロにする', '見返り圧と先輩ポジション'].map((s, i) => <Label key={s} t={t} at={at[i] + 0.2} until={i < 2 ? at[i + 1] : undefined} x={i === 0 ? 560 : i === 1 ? 860 : 60} y={150} w={i === 0 ? 1200 : i === 1 ? 960 : 1200} size={66} serif color={C.white}>{s}</Label>)}</AbsoluteFill>;
};

// 4049-4050 穴の底の男に光が差す。真面目だから踏み抜いた
const A34: React.FC<P> = ({o}) => {
  const t = useT(o), no = K('4049', '起きた失敗'), it: [string, number][] = [['真面目', K('4050', '真面目')], ['気遣い', K('4050', '気遣い')], ['責任感', K('4050', '責任感')]], st = K('4050', '踏み抜いて'), te = K('4050', '構造的'), l = lin(t, L('4050') - 0.2, L('4050') + 1), dm = lin(t, te - 0.3, te + 0.1);
  return <AbsoluteFill><g /><Svg><g opacity={1 - 0.72 * dm}>
    <defs><linearGradient id="p4-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.5} /><stop offset="1" stopColor="#ffe2a8" stopOpacity={0.04} /></linearGradient></defs>
    <path d="M0 200H600L640 860H1280L1320 200H1920V1080H0z" fill={SOIL} /><path d="M0 200H600L640 860H1280L1320 200H1920" fill="none" stroke="#5b678f" strokeWidth={6} />
    {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={(i % 2 ? 1420 : 80) + (i * 137) % 400} cy={280 + (i * 89) % 520} rx={34} ry={18} fill="#141a32" />)}
    <path d="M700 0H1220L1270 860H650z" fill="url(#p4-ray)" opacity={l} />
    <Stand t={t} who="m" x={960} g={855} s={0.95} look={1} droop={0.95 * (1 - l)} col={l > 0.5 ? GOLD : GRAY} />
    {it.map(([s, at], i) => { const k = back(lin(t, at, at + 0.45)), p = [[230, 370], [1690, 370], [230, 640]][i]; return t > at ? <g key={s} transform={`translate(${mix(960, p[0] + (i === 1 ? -120 : 120), out3(lin(t, at, at + 0.5)))},${mix(500, p[1], out3(lin(t, at, at + 0.5)))}) scale(${k}) rotate(${Math.sin(t * 1.4 + i) * 3})`}><path d="M-34 -120L0 -40L34 -120z" fill={C.rose} /><circle r={100} fill={C.gold} stroke="#7d5f26" strokeWidth={8} /><circle r={82} fill="none" stroke="#7d5f26" strokeWidth={3} /><Tx x={0} y={18} s={50} c="#2a1606" serif>{s}</Tx></g> : null; })}
  </g></Svg><Foot from={850} />
    <Label t={t} at={K('4049', 'ダメな')} until={L('4050') - 0.1} x={90} y={480} w={520} size={60} color={C.gray}><span style={{position: 'relative'}}>ダメな男だから<span style={{position: 'absolute', left: 0, top: '52%', height: 8, width: `${100 * lin(t, no, no + 0.5)}%`, background: C.rose}} /></span></Label>
    <Label t={t} at={no + 0.4} until={L('4050') - 0.1} x={1330} y={480} w={500} size={64} serif color={C.cyan}>ではない</Label>
    <Label t={t} at={st - 0.7} until={te - 0.2} x={1330} y={590} w={500} size={60} serif color={C.rose}>まっすぐに<br />踏み抜く</Label>
    <Telop28 t={t} at={te} until={L('4051') + 0.3} fx="receipt" y={380} size={128} rows={[[['構造的な', false], ['罠', true]]]} /></AbsoluteFill>;
};

// 4051-4052 3つの穴に4枚の板で橋をかけ、向こう岸の彼女の席へ
const A35: React.FC<P> = ({o}) => {
  const t = useT(o), av = K('4051', '回避'), fv = K('4051', '「好意30'), h2 = K('4051', '食事の2時間'), q = K('4051', '「なんだか'), how = K('4051', '具体的'), four = K('4052', '4つの'), v = 0.3 + 0.45 * out3(lin(t, q, q + 2.2)), wk = lin(t, four + 0.9, 377.4);
  const pl = [0, 1, 2, 3].map((i) => ap(t, four - 0.2 + i * 0.28, 0.45)), arch = (x: number) => 640 - 70 * Math.sin(lin(x, 380, 1420) * Math.PI), mx = mix(200, 1290, wk);
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p4-dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1024" /><stop offset="1" stopColor="#3a2a44" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#p4-dw)" />
    <path d="M0 640H380V1080H0z M1420 640H1920V1080H1420z" fill={SOIL} /><path d="M0 640H380M1420 640H1920" stroke="#5b678f" strokeWidth={6} /><path d="M380 640V1080H1420V640" fill="#07060e" />
    {[0, 1].map((i) => <path key={i} d={`M${710 + i * 340} 1080V700h40V1080z`} fill={SOIL} />)}
    {[0, 1, 2].map((i) => <g key={i} opacity={0.5 + 0.5 * io(t, o + 0.4 + i * 0.3, av + 1.4, 0.4)}><Tx x={555 + i * 345} y={815} s={84} c={C.rose} serif>{i + 1}</Tx></g>)}
    {pl.map((k, i) => { const x1 = 380 + i * 260, x2 = x1 + 260, y1 = arch(x1), y2 = arch(x2); return k > 0 ? <g key={i} transform={`translate(0,${-(1 - k) * 260})`} opacity={k}><path d={`M${x1 + 3} ${y1}L${x2 - 3} ${y2}V${y2 + 40}L${x1 + 3} ${y1 + 40}z`} fill={C.gold} stroke="#7d5f26" strokeWidth={4} /><g transform={`translate(${(x1 + x2) / 2},${(y1 + y2) / 2 + 20})`}><circle r={32} fill="#2a1606" /><Tx x={0} y={16} s={44} c={C.gold}>{i + 1}</Tx></g></g> : null; })}
    <Stand t={t} who="m" x={mx} g={mx > 380 && mx < 1420 ? arch(mx) + 4 : 642} s={0.55} look={1} walk={wk > 0 && wk < 1 ? 1.6 : 0} col={GOLD} arm={t > how && t < four ? 0.4 : 0} />
    <g><Stand t={t} who="w" x={1580} g={642} s={0.55} look={-1} ph={2} blush={0.9 * lin(t, q, q + 1)} lean={mix(5, -5, lin(t, q, q + 1.2))} /><path d="M1450 555H1660V573H1450z" fill="#efe4d2" transform="translate(-20,0)" /><path d="M1530 573V640" stroke="#8f7a68" strokeWidth={14} /></g>
    <g transform="translate(1765,330)" opacity={lin(t, fv - 0.2, fv + 0.2)}><rect x={-34} y={-180} width={68} height={440} rx={34} fill="#0d1226" stroke={PAPER} strokeWidth={5} /><rect x={-24} y={250 - 420 * v} width={48} height={420 * v} rx={24} fill={v > 0.4 ? C.rose : C.key} /></g>
  </Svg><Foot from={860} />
    <Label t={t} at={av} until={fv - 0.1} y={150} size={84} serif color={C.cyan}>罠をすべて回避</Label>
    <Label t={t} at={fv} until={h2} x={900} y={150} w={780} size={66} serif>好意30％　様子見</Label>
    <Label t={t} at={h2} until={q} x={900} y={140} w={780} size={96} color={C.key}>2時間</Label>
    <Bubble28 t={t} at={q} until={how} x={890} y={130} think rows={['なんだかこの人、', '他の男性と違って気になるな']} size={46} tone="rose" side="r" />
    <Label t={t} at={how} until={four - 0.3} x={200} y={150} w={1300} size={84} serif color={C.white}>どう設計すればいいのか</Label>
    <Label t={t} at={four} x={200} y={106} w={1300} size={92} serif color={C.key}>4つの逆転設計</Label></AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: Chap}, {from: '4001', comp: A1}, {from: '4002', comp: A2, in: 'slide'}, {from: '4004', comp: A3}, {from: '4006', comp: A4, in: 'wipe'}, {from: '4007', comp: A5}, {from: '4009', comp: A6}, {from: '4011', comp: A7}, {from: '4012', comp: A8, in: 'slide'},
  {from: '4013', comp: A9}, {from: '4014', comp: A10, in: 'wipe'}, {from: '4016', comp: A11}, {from: '4017', comp: A12, in: 'slide'}, {from: '4018', comp: A13}, {from: '4019', comp: A14, in: 'wipe'}, {from: '4021', comp: A15}, {from: '4023', comp: A16, in: 'slide'}, {from: '4024', comp: A17},
  {from: '4025', comp: A18, in: 'wipe'}, {from: '4027', comp: A19}, {from: '4028', comp: A20}, {from: '4029', comp: A21, in: 'slide'}, {from: '4031', comp: A22}, {from: '4032', comp: A23}, {from: '4034', comp: A24, in: 'slide'}, {from: '4035', comp: A25}, {from: '4036', comp: A26, in: 'wipe'}, {from: '4037', comp: A27},
  {from: '4038', comp: A28, in: 'slide'}, {from: '4039', comp: A29}, {from: '4041', comp: A30}, {from: '4042', comp: A31, in: 'wipe'}, {from: '4043', comp: A32}, {from: '4045', comp: A33, in: 'slide'}, {from: '4049', comp: A34}, {from: '4051', comp: A35, in: 'wipe'},
];
