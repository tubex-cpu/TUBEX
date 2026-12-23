// 032 第1章「平日のクリスマスが一番のチャンス」
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter32';
import {C, Cam, Dim32, F, Label, P, Telop32, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, Foot, HeadView, Person, Room, Snow, Svg, Talk, Town, Tree} from '../set';

const {L, E, K} = clock(1);
const GR = '#8a978f', PAPER = '#fbf6ea', RED = '#8f1626', REDD = '#560c18', GRN = '#14573a', GRND = '#072a1b';
type Ch = {children?: React.ReactNode};
const on = (t: number, a: number, d = 0.4) => out3(lin(t, a, a + d));
const pop = (t: number, a: number, d = 0.55) => Math.max(0, back(lin(t, a, a + d))) * (t >= a ? 1 : 0);
/** SVG の文字 */
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; serif?: boolean} & Ch> = ({x, y, s = 40, c = C.white, o = 1, a = 'middle', serif, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o} letterSpacing={1}>{children}</text>;
/** 前へ出した手の先（Person の arm と同じ計算） */
const hand = (x: number, y: number, s: number, arm: number, dir = 1): [number, number] => { const r = (arm * 75 * Math.PI) / 180; return [x + dir * Math.sin(r) * 178 * s, y + 48 * s + Math.cos(r) * 178 * s]; };
const Cross: React.FC<{x: number; y: number; r?: number; t: number; at: number; w?: number; c?: string}> = ({x, y, r = 90, t, at, w = 20, c = C.rose}) => <g transform={`translate(${x},${y})`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round">{t >= at && <path d={`M${-r} ${-r}L${r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at, 0.3)} />}{t >= at + 0.18 && <path d={`M${r} ${-r}L${-r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at + 0.18, 0.3)} />}</g>;
/** 赤／緑の壁。ground＝床の y。右上に電飾の弧 */
const Wall: React.FC<{t: number; c: 'r' | 'g'; ground?: number; id: string; snow?: boolean; lights?: boolean}> = ({t, c, ground = 870, id, snow, lights = true}) => <g>
  <defs><radialGradient id={id} cx="55%" cy="35%" r="80%"><stop offset="0" stopColor={c === 'r' ? RED : GRN} /><stop offset="1" stopColor={c === 'r' ? REDD : GRND} /></radialGradient></defs>
  <rect width={1920} height={1080} fill={`url(#${id})`} /><rect y={ground} width={1920} height={1080 - ground} fill={snow ? '#dfeae3' : c === 'r' ? '#34070f' : '#04190f'} />
  {snow && <Snow t={t} n={60} k={0.8} />}
  {lights && [0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${i * 340 - 40} -10q170 70 340 0`} fill="none" stroke={c === 'r' ? '#c98a5a' : '#3d6b52'} strokeWidth={4} />{[1, 2, 3, 4, 5].map((j) => <circle key={j} cx={i * 340 - 40 + j * 57} cy={-8 + 140 * (j / 6) * (1 - j / 6)} r={7} fill={(i + j) % 2 ? C.cyan : c === 'r' ? C.greenHi : C.rose} opacity={0.75 + 0.2 * Math.sin(t * 2 + i * 3 + j)} />)}</g>)}
</g>;
/** 日めくりの1枚。slots＝下の予定欄（文字があれば埋まり、空文字なら空き） */
const Page: React.FC<{x: number; y: number; w?: number; h?: number; d: number; wd: string; hot?: number; dim?: number; slots?: [string, number][]; rot?: number}> = ({x, y, w = 230, h = 260, d, wd, hot = 0, dim = 0, slots, rot = 0}) => { const m = slots ? 0.62 : 1, H = h * m; return <g transform={`translate(${x},${y}) rotate(${rot},${w / 2},0)`} opacity={1 - dim * 0.6}>
  {hot > 0 && <rect x={-16} y={-16} width={w + 32} height={h + 32} rx={26} fill={C.cyan} opacity={0.4 * hot} />}
  <rect width={w} height={h} rx={14} fill={PAPER} /><path d={`M0 ${H * 0.24}V14Q0 0 14 0H${w - 14}Q${w} 0 ${w} 14V${H * 0.24}z`} fill={hot > 0.5 ? C.red : '#2a7a50'} />
  {[0.28, 0.72].map((q) => <rect key={q} x={w * q - 6} y={-14} width={12} height={32} rx={6} fill={C.gold} />)}
  <text x={w * 0.37} y={H * 0.8} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={Math.min(H * 0.5, w * 0.42)} fill={C.ink}>{d}</text><text x={w * 0.8} y={H * 0.77} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={Math.min(H * 0.27, w * 0.24)} fill={C.red}>{wd}</text>
  {slots?.map(([s, k], i) => { const sh = (h * 0.34) / slots.length - 6, yy = h * 0.63 + i * (sh + 6); return <g key={i}><rect x={12} y={yy} width={w - 24} height={sh} rx={6} fill="none" stroke="#9db3a6" strokeWidth={3} strokeDasharray="8 7" />{s && <><rect x={12} y={yy} width={(w - 24) * k} height={sh} rx={6} fill={C.red} /><Tx x={w / 2} y={yy + sh * 0.76} s={sh * 0.68} o={lin(k, 0.7, 1)}>{s}</Tx></>}</g>; })}
</g>; };
/** プレゼント箱（x,y＝底の中央） */
const Gift: React.FC<{x: number; y: number; s?: number; c?: string; r?: string; open?: number; n?: string; rot?: number}> = ({x, y, s = 1, c = C.red, r = C.cyan, open = 0, n, rot = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
  <rect x={-110} y={-170} width={220} height={170} rx={8} fill={c} /><rect x={-20} y={-170} width={40} height={170} fill={r} />{n && <><circle cy={-82} r={56} fill={PAPER} /><Tx x={0} y={-54} s={78} c={C.red}>{n}</Tx></>}
  <g transform={`translate(0,${-170 - open * 40}) rotate(${open * -24},-124,0)`}><rect x={-124} y={-44} width={248} height={50} rx={8} fill={c} /><rect x={-124} y={-44} width={248} height={50} rx={8} fill="#fff" opacity={0.12} /><rect x={-20} y={-44} width={40} height={50} fill={r} /><path d="M0 -44C-70 -120 -110 -60 0 -44C70 -120 110 -60 0 -44z" fill={r} stroke="rgba(0,0,0,.2)" strokeWidth={4} /></g>
</g>;
const Chair: React.FC<{x: number; y: number; s?: number; flip?: boolean; c?: string}> = ({x, y, s = 1, flip, c = C.red}) => <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}><path d="M-46 -90V0M46 -90V0" stroke="#7a5238" strokeWidth={12} strokeLinecap="round" /><rect x={-58} y={-110} width={116} height={26} rx={10} fill={c} /><rect x={-58} y={-250} width={24} height={150} rx={12} fill={c} /></g>;
const Table: React.FC<{x: number; y: number; s?: number; t: number; lit?: number}> = ({x, y, s = 1, t, lit = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0 -150V0M-50 0H50" stroke="#7a5238" strokeWidth={16} strokeLinecap="round" /><path d="M-120 -160H120L100 -96H-100z" fill={PAPER} opacity={0.4 + 0.6 * lit} /><rect x={-130} y={-170} width={260} height={18} rx={9} fill={PAPER} opacity={0.5 + 0.5 * lit} /><rect x={-9} y={-220} width={18} height={50} fill={C.rose} />{lit > 0 && <><circle cy={-240} r={70 + 5 * Math.sin(t * 6)} fill={C.cyan} opacity={0.22 * lit} /><path d={`M0 ${-262 - 4 * Math.sin(t * 8)}C14 -236 10 -222 0 -220C-10 -222 -14 -236 0 -262z`} fill={C.cyan} opacity={lit} /></>}</g>;
/** しま模様（杖の飴）のハードル */
const Hurdle: React.FC<{x: number; y: number; h: number; w?: number; o?: number; label?: string}> = ({x, y, h, w = 200, o = 1, label}) => <g transform={`translate(${x},${y})`} opacity={o}>{[-w / 2, w / 2].map((q) => <g key={q}><rect x={q - 11} y={-h} width={22} height={h} fill={PAPER} />{Array.from({length: Math.max(0, Math.floor(h / 44))}, (_, i) => <path key={i} d={`M${q - 11} ${-i * 44 - 14}l22 -16v16l-22 16z`} fill={C.rose} />)}</g>)}<rect x={-w / 2 - 20} y={-h - 8} width={w + 40} height={label ? 74 : 40} rx={10} fill={C.red} stroke={PAPER} strokeWidth={6} />{label && <Tx x={0} y={-h + 44} s={38}>{label}</Tx>}</g>;
/** 帯つきの置き文字（にぎやかな背景の上用） */
const Tag: React.FC<{t: number; at: number; until?: number; x: number; y: number; size?: number; tone?: 'dark' | 'gold' | 'paper'} & Ch> = ({t, at, until, x, y, size = 44, tone = 'dark', children}) => { const k = on(t, at, 0.5), o = k * (until !== undefined ? 1 - lin(t, until - 0.35, until) : 1); return <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translateX(${(1 - k) * -40}px)`, padding: '10px 30px', borderRadius: 14, background: tone === 'gold' ? C.cyan : tone === 'paper' ? PAPER : 'rgba(3,19,12,0.86)', color: tone === 'dark' ? C.white : C.ink, borderLeft: `10px solid ${tone === 'dark' ? C.cyan : C.red}`, fontFamily: F.sans, fontWeight: 900, fontSize: size, lineHeight: 1.35, whiteSpace: 'nowrap', letterSpacing: 2}}>{children}</div>; };
/** 理由の番号：右上の3つのオーナメント。n 番目までが灯る */
const Prog: React.FC<{t: number; n: number; at: number}> = ({t, n, at}) => <g>{[1, 2, 3].map((i) => { const cur = i === n, k = i < n ? 1 : cur ? on(t, at, 0.6) : 0; return <g key={i} transform={`translate(${1560 + i * 92},0) rotate(${Math.sin(t * 1.4 + i) * 3})`}><path d="M0 0V74" stroke={C.gold} strokeWidth={4} /><rect x={-9} y={66} width={18} height={14} fill={C.gold} />{cur && <circle cy={112} r={50} fill={C.cyan} opacity={0.3 * k} />}<circle cy={112} r={34} fill={k > 0.5 ? (cur ? C.cyan : C.gold) : '#22382d'} stroke={PAPER} strokeWidth={cur ? 5 : 2} opacity={k > 0.5 && !cur ? 0.6 : 1} /><Tx x={0} y={127} s={42} c={k > 0.5 ? C.ink : C.gray}>{i}</Tx></g>; })}</g>;
const Pill: React.FC<{s: string}> = ({s}) => <span style={{display: 'inline-block', padding: '2px 28px', borderRadius: 40, background: C.cyan, color: C.ink, fontFamily: F.sans, fontWeight: 900, fontSize: 44, letterSpacing: 4}}>{s}</span>;
const PhoneMini: React.FC<{x: number; y: number; rot?: number; lit?: number; s?: number}> = ({x, y, rot = 0, lit = 1, s = 1}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-20} y={-36} width={40} height={72} rx={8} fill="#04160e" stroke={PAPER} strokeWidth={4} /><rect x={-14} y={-28} width={28} height={54} rx={3} fill={C.greenHi} opacity={0.15 + 0.75 * lit} /></g>;
const Spark: React.FC<{x: number; y: number; t: number; s?: number; o?: number}> = ({x, y, t, s = 1, o = 1}) => <path d="M0 -30Q4 -4 30 0Q4 4 0 30Q-4 4 -30 0Q-4 -4 0 -30z" fill={C.cyan} opacity={o} transform={`translate(${x},${y}) scale(${s}) rotate(${t * 40})`} />;
const House: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#8f2a34'}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-140} y={-230} width={280} height={230} fill={c} /><path d="M-180 -220L0 -370L180 -220z" fill="#f2f7f3" /><path d="M-150 -218L0 -340L150 -218z" fill="#5c141d" /><rect x={-20} y={-140} width={84} height={140} rx={6} fill="#143f2b" /><circle cx={50} cy={-68} r={6} fill={C.cyan} /><rect x={-112} y={-160} width={64} height={64} fill="#ffcf7d" /><path d="M-80 -160v64M-112 -128h64" stroke={PAPER} strokeWidth={5} /></g>;

// 扉：雪の街に「24 木」「25 金」の日めくりが下がり、空いた席へ彼女が歩いてくる
const S0: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), sp = on(t, a + 1.3, 0.9);
  return <AbsoluteFill><Svg><Town t={t} lit={0.4 + 0.6 * on(t, a, 1.5)} ground={820} />
    <defs><linearGradient id="p1c0"><stop offset="0" stopColor="#03130c" stopOpacity="0.94" /><stop offset="0.7" stopColor="#03130c" stopOpacity="0.85" /><stop offset="1" stopColor="#03130c" stopOpacity="0" /></linearGradient></defs><rect y={215} width={1080} height={370} fill="url(#p1c0)" />
    <path d="M1340 560L1130 880H1710L1500 560z" fill={C.cyan} opacity={0.2 * sp} />
    {[[1080, 24, '木'], [1480, 25, '金']].map(([x, d, w], i) => { const k = pop(t, a + 0.3 + i * 0.35, 0.8); return <g key={i} transform={`translate(0,${(1 - k) * -560})`}><path d={`M${+x + 80} 0V250M${+x + 210} 0V250`} stroke={C.rose} strokeWidth={8} /><Page x={+x} y={250} w={290} h={290} d={+d} wd={`${w}`} hot={1} rot={Math.sin(t * 1.6 + i) * 3} /></g>; })}
    <Chair x={1290} y={870} /><Table x={1420} y={870} t={t} lit={sp} /><Chair x={1550} y={870} flip />
    <Person t={t} who="w" x={mix(120, 1010, lin(t, a - 0.3, a + 4.6))} y={645} s={0.5} walk={1} />
  </Svg><Foot from={860} />
    <Label t={t} at={a} x={110} y={235} w={800} size={58} align="left" color={C.cyan}>第1章</Label>
    <Label t={t} at={a + 0.3} x={110} y={315} w={1000} size={72} align="left" serif>平日のクリスマスが</Label>
    <Label t={t} at={a + 0.7} x={110} y={410} w={1000} size={118} align="left" serif color={C.cyan}>一番のチャンス</Label>
  </AbsoluteFill>;
};
// 1001 疑う男と、壁の12月のカレンダー
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('1001', 'もう直前'), cal = K('1001', '今年の'), days = ['日', '月', '火', '水', '木', '金', '土'];
  return <AbsoluteFill><Svg><Wall t={t} c="r" id="w1" /><Tree t={t} x={960} y={880} s={0.85} />
    <g><rect x={1140} y={160} width={690} height={620} rx={18} fill={PAPER} /><path d="M1140 270V178Q1140 160 1158 160H1812Q1830 160 1830 178V270z" fill="#2a7a50" /><Tx x={1485} y={240} s={72}>12月</Tx>
      {days.map((d, i) => { const x = 1192 + i * 98, h = i === 4 || i === 5; return <g key={i}><Tx x={x} y={325} s={34} c={i === 0 ? C.red : '#3a5a49'}>{d}</Tx>{[13, 20, 27].map((b, r) => b + i <= 31 && <Tx key={r} x={x} y={395 + r * 66} s={38} c={h && r === 1 ? C.red : '#6d8578'}>{b + i}</Tx>)}{h && <circle cx={x} cy={448} r={38} fill="none" stroke={C.red} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, cal + (i - 4) * 0.4, 0.5)} />}</g>; })}
      {[4, 5].map((i) => <g key={i} transform={`translate(${1310 + (i - 4) * 350},${680}) scale(${pop(t, cal + 0.7 + (i - 4) * 0.4)})`}><rect x={-155} y={-72} width={310} height={144} rx={16} fill={C.red} /><Tx x={0} y={28} s={78} c={C.white}>{i === 4 ? '24 木' : '25 金'}</Tx></g>)}</g>
    <Person t={t} who="m" x={380} y={480} s={0.86} look={0.6} lean={t < cal ? -5 * on(t, q) : 3 * on(t, cal)} arm={0.45} surprise={io(t, cal, cal + 0.7, 0.2)} droop={0.4 * io(t, q, cal)} /><PhoneMini x={hand(380, 480, 0.86, 0.45)[0] + 8} y={hand(380, 480, 0.86, 0.45)[1] - 20} rot={14} />
  </Svg><Foot />
    <Bubble t={t} at={q} x={440} y={130} size={46} think rows={['もう直前なのに', '本当に誘える余地なんて', 'あるの？']} /></AbsoluteFill>;
};
// 1002 土日の年と今年を左右で比べる：予定の入り方・心のハードル
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('1002', '今年のように'), pl = K('1002', '予定の入り方'), hu = K('1002', '心のハードル'), f = (i: number) => on(t, pl + i * 0.2, 0.5), k = lin(t, hu + 0.5, E('1002') + 0.4), hop = Math.sin(Math.PI * lin(k, 0.35, 0.62)) * 75;
  return <AbsoluteFill><Svg>
    <rect width={960} height={1080} fill={RED} /><rect x={960} width={960} height={1080} fill={GRN} /><Snow t={t} n={50} k={0.45} /><rect y={870} width={960} height={210} fill="#34070f" /><rect x={960} y={870} width={960} height={210} fill="#04190f" /><rect x={954} width={12} height={1080} fill={C.gold} />
    <Page x={370} y={195} h={290} w={240} d={24} wd="土" slots={[['昼も予定', f(0)], ['夜も予定', f(1)]]} /><Page x={640} y={195} h={290} w={240} d={25} wd="日" slots={[['昼も予定', f(2)], ['夜も予定', f(3)]]} />
    <g opacity={on(t, b)}><Page x={1330} y={195} h={290} w={240} d={24} wd="木" hot={on(t, b)} slots={[['仕事', f(1)], ['', 0]]} /><Page x={1600} y={195} h={290} w={240} d={25} wd="金" hot={on(t, b)} slots={[['仕事', f(2)], ['', 0]]} /></g>
    <Hurdle x={650} y={870} h={330 * on(t, hu, 0.7)} w={230} o={on(t, hu, 0.2)} /><Hurdle x={1480} y={870} h={70 * on(t, hu, 0.7)} w={150} o={on(t, hu, 0.2)} />
    <Person t={t} who="w" x={mix(200, 400, on(t, hu + 0.4, 1))} y={600} s={0.6} droop={0.9 * on(t, hu + 0.8)} lean={-5 * on(t, hu + 0.8)} walk={t > hu + 0.4 && t < hu + 1.1 ? 1 : 0} />
    <Person t={t} who="w" x={mix(1140, 1740, k)} y={600 - hop} s={0.6} walk={k > 0 && k < 1 ? 1 : 0} o={on(t, b)} />
  </Svg><Foot from={850} />
    <Label t={t} at={o + 0.3} x={0} y={94} w={960} size={54} serif>土日にぶつかる年</Label><Label t={t} at={b} x={960} y={94} w={960} size={54} serif color={C.cyan}>今年は木曜・金曜</Label></AbsoluteFill>;
};
// 1003-1004 昼から夜まで埋まった土日。直前の誘いは弾かれる
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), c = K('1003', '直前'), tel = K('1003', '誘うのが'), day = K('1004', '昼から夜'), lv = K('1004', '本当に好きな'), fr = K('1004', '仲のいい'), wk = K('1004', '何週間'), [hx, hy] = hand(260, 480, 0.86, 1);
  const thr = (at: number) => { const u = t - at; if (u < 0) return [hx + 60, hy, 0]; const g = lin(u, 0, 0.35), r = lin(u, 0.35, 1.2); return [mix(hx + 60, 640, g) - r * 210, hy - g * 60 + r * r * 330, r * -70]; };
  const [cx, cy, cr] = t < day ? thr(c) : thr(wk + 0.6);
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w3" />
    <rect x={610} y={150} width={1210} height={690} rx={24} fill={PAPER} />{['昼', '夕方', '夜'].map((s, i) => <g key={s}><Tx x={940 + i * 330} y={218} s={48} c="#2a7a50">{s}</Tx>{i > 0 && <path d={`M${775 + i * 330} 235V810`} stroke="#c9d6cd" strokeWidth={4} />}</g>)}
    {[['24', '土', '好きな相手とデート', lv], ['25', '日', '仲のいい友達とパーティー', fr]].map(([d, w, s, at], i) => { const y = 250 + i * 290, k = on(t, o + 0.3 + i * 0.35, 0.8), k2 = on(t, +at, 0.6); return <g key={i}><Tx x={690} y={y + 125} s={76} c={C.ink}>{d}</Tx><Tx x={690} y={y + 200} s={56} c={C.red}>{w}</Tx><rect x={775} y={y + 20} width={1000 * k} height={220} rx={20} fill={C.red} /><rect x={775} y={y + 20} width={1000 * k2} height={220} rx={20} fill={i ? '#1f7a4b' : '#a3142a'} /><Tx x={1275} y={y + 150} s={62} c={C.white} o={k * (1 - lin(k2, 0, 0.3))}>予定あり</Tx><Tx x={1275} y={y + 150} s={62} c={C.white} o={lin(k2, 0.5, 1)}>{s}</Tx>
      <rect x={775 + 960 * lin(t, day, day + 2)} y={y + 20} width={40} height={220} fill={C.cyan} opacity={0.7 * io(t, day, day + 2.2, 0.3)} />
      <g transform={`translate(1760,${y + 40}) scale(${pop(t, wk + 0.2 + i * 0.3)})`}><path d="M-20 -14V-34Q-20 -58 0 -58T20 -34V-14" fill="none" stroke="#b7a58c" strokeWidth={11} /><rect x={-36} y={-16} width={72} height={60} rx={10} fill={C.cyan} /><circle cy={12} r={9} fill={C.ink} /></g></g>; })}
    <Person t={t} who="m" x={260} y={480} s={0.86} arm={1} lean={6 * io(t, c, c + 0.6, 0.2)} droop={on(t, wk + 1.1)} col={GR} />
    <g transform={`translate(${cx},${cy}) rotate(${cr})`}><rect x={-80} y={-44} width={160} height={88} rx={12} fill={PAPER} stroke={C.rose} strokeWidth={6} /><Tx x={0} y={15} s={38} c={C.ink}>今日！</Tx></g>
    {[c, wk + 0.6].map((q, i) => <path key={i} d="M0 -60L12 -20L54 -34L24 0L54 34L12 20L0 60L-10 20L-46 30L-20 0L-46 -30L-10 -20z" fill={C.cyan} transform={`translate(640,${hy - 60}) scale(${1.3 * io(t, q + 0.3, q + 0.8, 0.15)})`} />)}
  </Svg><Foot />
    <Tag t={t} at={wk} x={110} y={175} size={44} tone="gold">何週間も前から<br />予約済み</Tag>
    <Dim32 t={t} a={tel} b={L('1004') + 0.1} /><Telop32 t={t} at={tel} until={L('1004') + 0.2} fx="sink" rows={[[['土日のクリスマスは', false]], [['直前が一番きつい', true]]]} /></AbsoluteFill>;
};
// 1005 休日の部屋。着替えて出る面倒さで腰が重くなる
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('1005', 'わざわざ'), hv = K('1005', '一気に'), f = lin(t, hv, hv + 0.4), hit = f >= 1 ? Math.sin((t - hv - 0.4) * 24) * 10 * Math.exp(-(t - hv - 0.4) * 5) : 0;
  return <AbsoluteFill><Svg><g transform={`translate(0,${hit})`}><Room t={t} who="w" sofaX={830}>
    <path d="M1180 850V400H1560V850M1150 850h60M1530 850h60" fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1235 + i * 90},400) rotate(${Math.sin(t * 2.2 + i) * 5 * (1 + 2 * io(t, q, hv))})`}><path d="M0 0V22M-34 44L0 20L34 44" fill="none" stroke={PAPER} strokeWidth={6} /><path d="M-32 44H32L24 120L52 270H-52L-24 120z" fill={['#2fa866', PAPER, C.red, '#e2b659'][i]} stroke="rgba(0,0,0,.25)" strokeWidth={4} /></g>)}
    <Person t={t} who="w" x={640} y={480 + 20 * f} s={0.85} look={t > hv ? -0.5 : 0.7} droop={0.35 + 0.65 * on(t, hv)} lean={-7 * on(t, hv)} />
    <path d={`M640 720Q${540} 850 ${430} 800`} fill="none" stroke={GR} strokeWidth={10} strokeDasharray="16 9" opacity={f} />
    <g transform={`translate(390,${mix(-300, 870, f * f)})`}><path d="M-34 -150Q-34 -196 0 -196T34 -150" fill="none" stroke="#c9d6cd" strokeWidth={16} /><path d="M-86 -150H86L122 0H-122z" fill="#1b2b22" stroke="#c9d6cd" strokeWidth={6} /><Tx x={0} y={-52} s={60}>面倒</Tx></g>
  </Room></g></Svg><Foot from={860} />
    <Tag t={t} at={o + 0.3} x={110} y={115} size={42} tone="paper">土日の家に、急な誘い</Tag>
    <Bubble t={t} at={q} x={730} y={110} size={46} think rows={['わざわざ休日にメイクして', '服を選んで出かけるのは', '面倒だな']} /></AbsoluteFill>;
};
// 1006-1007 1週間の並びで木・金が光り、3つの箱が落ちてくる
const S5: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('1006', '木曜'), b = L('1007'), n = K('1007', '3つ');
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w5" ground={890} /><Snow t={t} n={40} k={0.4} />
    {['日', '月', '火', '水', '木', '金', '土'].map((w, i) => { const h = i === 4 || i === 5, k = h ? on(t, a + (i - 4) * 0.35, 0.6) : 0; return <g key={i} transform={`translate(${135 + i * 240},${190 + (1 - on(t, o + 0.1 + i * 0.08)) * -400 - (h ? k * 10 : 0)})`}><g transform={`translate(105,120) scale(${1 + 0.05 * k}) translate(-105,-120)`}><Page x={0} y={0} w={210} h={240} d={20 + i} wd={w} hot={k} dim={h ? 0 : on(t, a)} rot={h ? Math.sin(t * 2 + i) * 2 : 0} /></g></g>; })}
    {[1, 2, 3].map((i) => { const at = Math.min(n - 0.5, b + 0.2) + i * 0.3, f = lin(t, at, at + 0.4); return t > at && <Gift key={i} x={480 * i} y={888} s={1.12 * pop(t, at, 0.5)} c={i === 2 ? '#2fa866' : C.red} n={`${i}`} rot={f >= 1 ? Math.sin((t - at) * 9) * 7 * Math.exp(-(t - at - 0.4) * 2) : 0} />; })}
    <Person t={t} who="w" x={mix(240, 1100, lin(t, a, b + 0.2))} y={655} s={0.5} walk={1} o={1 - on(t, b, 0.4)} />
  </Svg><Foot from={880} />
    <Label t={t} at={b} y={495} size={74} serif color={C.cyan}>チャンスが残っている3つの理由</Label></AbsoluteFill>;
};
/** 手帳を持って歩く女性（夜の欄が空白） */
const Free: React.FC<{t: number; x: number; y: number; s: number; i: number; o?: number}> = ({t, x, y, s, i, o = 1}) => <g opacity={o}><Person t={t} who="w" x={x} y={y} s={s} ph={i * 1.3} walk={1} />{i % 2 ? <rect x={x - 100 * s} y={y + 30 * s} width={56 * s} height={110 * s} rx={16 * s} fill="#1f6b47" /> : <g><path d={`M${x - 60 * s} ${y + 170 * s}q${30 * s} ${-60 * s} ${60 * s} 0`} fill="none" stroke={C.gold} strokeWidth={8 * s} /><rect x={x - 72 * s} y={y + 168 * s} width={84 * s} height={66 * s} rx={8 * s} fill={C.gold} /></g>}</g>;
// 1008 理由1：箱が開いて見出しが飛び出す。仕事・学校の女性たち、夜の予定は空白
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('1008'), w = a + 0.45, non = K('1008', '最初から'), many = K('1008', '圧倒的'), op = on(t, a + 0.3, 0.5);
  return <AbsoluteFill><Svg><Wall t={t} c="r" id="w6" ground={860} /><Prog t={t} n={1} at={a} />
    {Array.from({length: 11}, (_, i) => <Free key={i} t={t} x={90 + i * 178 + (t - w) * 14} y={575} s={0.4} i={i} o={0.6 * on(t, many + i * 0.05)} />)}
    <Gift x={250} y={440} s={0.85} rot={Math.sin(t * 3) * 2} open={op * 0.55} n="1" />
    {Array.from({length: 6}, (_, i) => { const x = 130 + i * 290 + (t - w) * 14, k = on(t, w + i * 0.12, 0.5); return <g key={i} transform={`translate(${(1 - k) * -300},0)`} opacity={k}><Free t={t} x={x} y={620} s={0.58} i={i} /><g transform={`translate(${x + 92},${640}) scale(${pop(t, non + i * 0.1)})`}><rect x={-66} y={-66} width={132} height={132} rx={10} fill={PAPER} /><rect x={-66} y={-66} width={132} height={42} rx={10} fill="#2a7a50" /><Tx x={0} y={-34} s={30}>夜の予定</Tx><Tx x={0} y={38} s={44} c="#6d8578">なし</Tx></g></g>; })}
  </Svg><Foot from={850} />
    <div style={{position: 'absolute', left: 420, top: 130, opacity: op, transform: `translate(${(1 - op) * -180}px,${(1 - op) * 120}px) scale(${0.4 + 0.6 * op})`, transformOrigin: 'left bottom'}}><Pill s="理由1" /><div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 78, color: C.white, whiteSpace: 'nowrap', marginTop: 8, letterSpacing: 2}}><span style={{color: C.cyan}}>最初から予定を</span>入れていない</div></div></AbsoluteFill>;
};
// 1009-1010 残業かもしれない平日の職場→何も入れずに帰る女性の数を土日と比べる
const S7: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('1009', '残業'), nx = K('1009', '翌日'), q = K('1010', '今年は'), cmp = K('1010', 'と決めている') - 0.1, k = on(t, cmp, 0.6), wd = K('1010', '土日とは'), sm = lin(t, o, cmp);
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w7" lights={false} ground={890} />
    <rect x={840} y={120} width={960} height={430} rx={8} fill="#04160e" /><svg x={840} y={120} width={960} height={430} viewBox="300 380 960 430"><Town t={t} ground={800} /></svg><path d="M840 120h960v430H840zM1320 120v430" fill="none" stroke="#3d6b52" strokeWidth={14} />
    <Page x={110} y={150} w={250} h={330} d={24} wd="木" slots={[['仕事', 1], ['', 0]]} hot={io(t, o, nx)} /><Page x={400} y={150} w={250} h={330} d={25} wd="金" slots={[['仕事', on(t, nx)], ['', 0]]} hot={on(t, nx)} />
    <g transform="translate(745,250)"><circle r={62} fill={PAPER} stroke={C.gold} strokeWidth={8} /><path d="M0 0V-44" stroke={C.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${sm * 720})`} /><path d="M0 0V-30" stroke={C.red} strokeWidth={8} strokeLinecap="round" transform={`rotate(${150 + sm * 60})`} /></g>
    <Person t={t} who="w" x={760} y={545} s={0.85} look={0.6} nod={t < q ? Math.sin(t * 4) * 8 : 0} droop={0.4 * io(t, z, q)} arm={t < q ? 0.7 : 0.1} />
    <rect x={480} y={730} width={1000} height={34} rx={8} fill="#8a5a3a" /><rect x={520} y={760} width={30} height={130} fill="#6b4329" /><rect x={1410} y={760} width={30} height={130} fill="#6b4329" />
    <path d="M900 730L930 590H1090L1060 730z" fill="#0b2016" stroke="#c9d6cd" strokeWidth={6} />{Array.from({length: 7}, (_, i) => { const f = on(t, z + i * 0.18, 0.35); return <rect key={i} x={1180 + (i % 2) * 8} y={712 - i * 20 - (1 - f) * 220} width={190} height={16} rx={3} fill={i % 3 === 1 ? C.rose : PAPER} opacity={f} />; })}<Tree t={t} x={1700} y={890} s={0.62} />
  </Svg>{t < cmp + 0.7 && <><Tag t={t} at={z} until={q} x={1000} y={330} size={46} tone="paper">残業になるかもしれない</Tag><Tag t={t} at={nx} until={q} x={1000} y={425} size={46} tone="paper">翌日も仕事</Tag><Bubble t={t} at={q} x={930} y={160} size={56} think rows={['今年は平日だし、特に', '何も入れずに普通に帰ろう']} /></>}
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${100 - 100 * k}%)`}}><Svg><Wall t={t} c="r" id="w7b" ground={890} /><path d="M640 190V880" stroke={C.gold} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
      {[210, 420].map((x, i) => <Person key={i} t={t} who="w" x={x} y={625} s={0.58} ph={i} walk={0.7} />)}
      {[0, 1, 2].map((r) => Array.from({length: 9}, (_, i) => { const n = r * 9 + i; return <Person key={n} t={t} who="w" x={760 + i * 124 + (r % 2) * 55} y={mix(420, 625, r / 2)} s={0.4 + r * 0.09} ph={n * 1.7} walk={0.8} dim={0.5 - r * 0.25} o={on(t, wd - 0.6 + n * 0.035, 0.3)} />; }))}
    </Svg><Foot from={860} /><Label t={t} at={cmp + 0.2} x={0} y={150} w={630} size={60} serif>土日</Label><Label t={t} at={cmp + 0.4} x={650} y={150} w={1270} size={60} serif color={C.cyan}>平日：何も入れずに帰る女性</Label></AbsoluteFill>
    <Foot from={870} /></AbsoluteFill>;
};
/** 手をつないで歩く2人（後ろを通る影） */
const Pair: React.FC<{t: number; x: number; y: number; s: number; dir?: number; o?: number}> = ({t, x, y, s, dir = -1, o = 1}) => <g opacity={o}><Person t={t} who="m" x={x} y={y} s={s} look={dir} walk={1} dim={0.45} /><Person t={t} who="w" x={x + 120 * s * 1.4} y={y + 10} s={s * 0.95} look={dir} walk={1} ph={2} dim={0.45} /></g>;
// 1011-1012 夕方の街に灯りがつく。1人で帰る夜が味気なくなる
const S8: React.FC<P> = ({o}) => {
  const t = useT(o), al = K('1011', '周りは'), q = K('1012', '1人で'), dull = K('1012', '味気なく') - 0.6, slow = on(t, dull, 1.4), sx = (t - o) * 90 - slow * Math.max(0, t - dull) * 60;
  return <AbsoluteFill><Cam t={t} a={al} b={E('1012')} from={[1, 0, 0]} to={[1.12, 10, 20]}><Svg><Town t={t} sx={sx * 2} ground={830} lit={0.1 + 0.9 * on(t, al - 1.2, 1.6)} />
    {[0, 1, 2].map((i) => <Tree key={i} t={t} x={((i * 900 + 1500 - sx * 1.6) % 2700 + 2700) % 2700 - 300} y={850} s={1.05} lit={on(t, al - 0.6 + i * 0.2, 1)} />)}
    {[0, 1, 2].map((i) => <Pair key={i} t={t} x={2050 + i * 620 - (t - al + 0.6) * 260} y={560} s={0.62} />)}
    <AbsoluteFillRect o={0.5 * slow} />
    <Person t={t} who="w" x={850} y={450} s={0.88} walk={1 - 0.75 * slow} droop={0.9 * slow} look={0.5} />
    {[0, 1, 2].map((i) => { const u = (t * 0.5 + i / 3) % 1; return <circle key={i} cx={930 + u * 90} cy={400 - u * 34} r={8 + u * 22} fill={PAPER} opacity={0.28 * (1 - u) * slow} />; })}
  </Svg></Cam><Foot from={850} />
    <Tag t={t} at={o + 0.3} until={q - 0.1} x={110} y={215} size={50}>24日・25日の夕方</Tag><Tag t={t} at={al} until={q - 0.1} x={110} y={315} size={50} tone="gold">周りはクリスマス一色</Tag>
    <Bubble t={t} at={q} x={970} y={225} size={54} think rows={['1人で帰る夜って', '少し味気ないな…']} /></AbsoluteFill>;
};
const AbsoluteFillRect: React.FC<{o: number}> = ({o}) => <><defs><radialGradient id="p1sp" cx="42%" cy="55%" r="45%"><stop offset="0" stopColor="#020d08" stopOpacity="0" /><stop offset="1" stopColor="#020d08" stopOpacity="1" /></radialGradient></defs><rect x={-200} y={-200} width={2400} height={1500} fill="url(#p1sp)" opacity={o * 1.5} /></>;
// 1013-1014 理由2：吊り看板。もうメイクも服も済んで街にいる
const S9: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('1013'), sw = Math.sin((t - a) * 4) * 7 * Math.exp(-(t - a) * 1) + Math.sin(t * 1.2) * 0.6, dn = out3(lin(t, a, a + 0.7)), its: [string, number][] = [['メイク、済んでいる', K('1014', 'メイク')], ['ちゃんとした服、着ている', K('1014', '服')], ['もう街に出ている', K('1014', '街に出て')]];
  return <AbsoluteFill><Svg><Wall t={t} c="r" id="w9" ground={870} snow lights={false} />
    <rect x={60} y={130} width={760} height={740} fill="#6d0f1d" /><rect x={110} y={270} width={660} height={490} rx={6} fill="#0a3421" /><circle cx={440} cy={500} r={210} fill={C.cyan} opacity={0.12 + 0.04 * Math.sin(t * 2)} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${165 + i * 110} 270v${50 + (i % 3) * 34}`} stroke={C.gold} strokeWidth={3} /><circle cx={165 + i * 110} cy={336 + (i % 3) * 34} r={17} fill={i % 2 ? C.rose : C.cyan} opacity={0.75 + 0.25 * Math.sin(t * 2 + i)} /></g>)}<Gift x={210} y={758} s={0.55} c="#2fa866" /><Gift x={690} y={758} s={0.62} c={C.red} r={PAPER} /><path d="M110 270h660v490H110z" fill="none" stroke="#143f2b" strokeWidth={16} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${60 + i * 95} 150h95v70q-47 46 -95 0z`} fill={i % 2 ? PAPER : '#2a7a50'} />)}
    <Prog t={t} n={2} at={a} />
    <Person t={t} who="w" x={450 + 40 * lin(t, a, a + 3)} y={450} s={0.92} look={0.6} walk={t < L('1014') - 0.3 ? 1.2 : 0} arm={0.2} nod={t > its[0][1] ? Math.sin(t * 3) * 4 : 0} />
    {t > its[0][1] && <Spark x={560} y={330} t={t} s={1.1 * io(t, its[0][1], its[1][1] + 0.6)} />}{t > its[1][1] && [[360, 560], [610, 640]].map(([x, y], i) => <Spark key={i} x={x} y={y} t={t + i} s={io(t, its[1][1], its[2][1] + 1)} />)}
    <g transform={`translate(1195,${(1 - dn) * -420}) rotate(${sw})`}><path d="M-300 -20V130M300 -20V130" stroke={C.gold} strokeWidth={8} /><rect x={-370} y={125} width={740} height={230} rx={22} fill="#0f4a2f" stroke={C.cyan} strokeWidth={8} /><rect x={-100} y={98} width={200} height={62} rx={31} fill={C.cyan} /><Tx x={0} y={145} s={44} c={C.ink}>理由2</Tx><Tx x={0} y={235} s={62} serif>もう外に出ているから</Tx><Tx x={0} y={318} s={68} serif c={C.cyan}>フットワークが軽い</Tx></g>
    {its.map(([s, at], i) => <g key={i} transform={`translate(${900 + (1 - on(t, at)) * 200},${405 + i * 145})`} opacity={on(t, at)}><rect width={900} height={120} rx={18} fill={PAPER} /><circle cx={72} cy={60} r={40} fill="#2fa866" /><path d="M52 62l15 17 28 -36" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at + 0.25)} /><Tx x={140} y={79} s={54} c={C.ink} a="start">{s}</Tx></g>)}
  </Svg><Foot from={860} /></AbsoluteFill>;
};
// 1015-1016 家から出るためのハードルが消える→帰りにちょっと寄る
const S10: React.FC<P> = ({o}) => {
  const t = useT(o), a = o, v = K('1015', '一番面倒') - 0.2, tel = K('1015', '最初から') - 0.5, q = L('1016'), k = on(t, q - 0.15, 0.5), rd = lin(t, q, q + 3.1), wx = mix(250, 1320, rd), st = K('1016', 'と思って') + 0.5;
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w10" ground={870} snow lights={false} /><Prog t={t} n={2} at={a - 2} /><House x={250} y={880} s={1.25} />
    {['メイク', '服を選ぶ', '家を出る'].map((s, i) => { const f = lin(t, v + i * 0.25, v + 0.6 + i * 0.25); return <g key={s} transform={`translate(0,${f * f * 380})`}><Hurdle x={650 + i * 300} y={870} h={(230 + i * 30) * on(t, a + 0.2 + i * 0.2, 0.4)} w={190} o={on(t, a + 0.2 + i * 0.2, 0.2) * (1 - f)} label={s} /></g>; })}
    <rect y={872} width={1920} height={210} fill="#dfeae3" /><circle cx={1640} cy={600} r={230} fill={C.cyan} opacity={0.12 + 0.14 * on(t, v)} /><Person t={t} who="w" x={1640} y={500} s={0.84} look={0.6} walk={1} surprise={io(t, v + 0.4, v + 1, 0.2)} />
  </Svg><Foot from={850} />
    <Tag t={t} at={a + 0.3} x={110} y={220} size={44} tone="paper">休日なら、家からここを全部越える</Tag><Tag t={t} at={a + 1} x={1330} y={265} size={40} tone="gold">平日の彼女はもうここ</Tag>
    <Dim32 t={t} a={tel} b={q - 0.05} /><Telop32 t={t} at={tel} until={q} fx="ribbon" size={96} rows={[[['一番面倒なハードルが', false]], [['最初から消えている', true]]]} />
    {t > q - 0.2 && <AbsoluteFill style={{opacity: k}}><Svg><Wall t={t} c="r" id="w10b" ground={870} snow /><g><rect x={1080} y={250} width={760} height={620} fill="#0f4a2f" /><rect x={1080} y={250} width={760} height={16} fill="#f2f7f3" /><rect x={1080} y={330} width={760} height={90} fill={C.red} /><Tx x={1460} y={396} s={60} c={C.cyan}>CAFE</Tx><rect x={1500} y={460} width={290} height={270} fill="#ffd58c" /><path d="M1645 460v270M1500 595h290" stroke="#0a3421" strokeWidth={10} /><rect x={1190} y={470} width={230} height={400} fill="#8a5a1c" /><g transform={`translate(1190,470) scale(${1 - 0.72 * on(t, q + 2, 0.7)},1)`}><rect width={230} height={400} fill="#7a1220" /><circle cx={200} cy={210} r={10} fill={C.cyan} /><circle cx={115} cy={110} r={44} fill="none" stroke="#2fa866" strokeWidth={20} /><circle cx={115} cy={156} r={9} fill={C.cyan} /></g><path d="M1190 870L1040 960H1460L1420 870z" fill={C.cyan} opacity={0.4 * on(t, q + 2)} /></g>
      <Tree t={t} x={960} y={880} s={0.9} /><Person t={t} who="w" x={wx} y={mix(480, 605, rd)} s={mix(0.86, 0.6, rd)} walk={rd < 1 ? 1 : 0} look={0.6} nod={rd >= 1 ? Math.sin(t * 4) * 6 : 0} /></Svg><Foot from={850} />
      <Bubble t={t} at={q + 0.1} x={130} y={150} size={62} think tone="gold" rows={['帰りにちょっと', '寄るだけならいいか']} /><Tag t={t} at={st} x={110} y={760} size={50}>平日だけの最強の強み</Tag></AbsoluteFill>}
  </AbsoluteFill>;
};
// 1017-1018 理由3：24日の日めくりが破れて「25 金」が出る
const S11: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('1017'), tr = K('1017', '特に'), fr = K('1017', '金曜日'), ye = L('1018'), f = lin(t, tr, tr + 0.9);
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w11" lights={false} /><Snow t={t} n={40} k={0.45} /><Prog t={t} n={3} at={a} />
    <Page x={170} y={190} w={560} h={600} d={25} wd="金" hot={on(t, tr + 0.4)} /><g transform={`translate(${-f * 260},${f * f * 900}) rotate(${-f * 48},170,190)`} opacity={1 - lin(f, 0.75, 1)}><Page x={170} y={190} w={560} h={600} d={24} wd="木" /></g>
    <circle cx={618} cy={620} r={96} fill="none" stroke={C.red} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, fr, 0.6)} />
    {[26, 27, 28, 29, 30, 31].map((d, i) => { const k = pop(t, ye + 0.05 + i * 0.1, 0.4); return <g key={d} transform={`translate(${900 + i * 150},${720}) scale(${k})`}><rect x={-60} y={-60} width={120} height={120} rx={10} fill={PAPER} /><rect x={-60} y={-60} width={120} height={28} rx={8} fill={C.red} /><Tx x={0} y={40} s={60} c={C.ink}>{d}</Tx></g>; })}
  </Svg><Foot />
    <div style={{position: 'absolute', left: 840, top: 190, opacity: on(t, a + 0.1)}}><Pill s="理由3" /></div>
    <Label t={t} at={a + 0.4} x={840} y={265} w={900} size={84} serif align="left" from="right">25日が</Label><Label t={t} at={fr - 0.2} x={840} y={370} w={1000} size={170} serif align="left" color={C.cyan} from="right">金曜日</Label>
    <Label t={t} at={ye} x={840} y={800} w={960} size={46} color={C.cyan}>今年も、残りわずか</Label></AbsoluteFill>;
};
// 1019 1週間の疲れが落ちる→重たい「クリスマスデート」ではなく、お疲れ様のひと言
const S12: React.FC<P> = ({o}) => {
  const t = useT(o), rel = K('1019', '疲れ') + 0.2, dt = K('1019', 'クリスマスデート') - 0.2, aw = K('1019', 'という重たい'), m1 = K('1019', '今週お疲れ様') - 0.15, m2 = K('1019', '今年もあと'), tel = K('1019', '一番自然'), wx = mix(960, 330, on(t, dt - 0.4, 0.8)), up = on(t, rel + 0.5, 0.6), c = on(t, m1 - 0.35, 0.5), [hx, hy] = hand(860, 480, 0.86, 0.8);
  return <AbsoluteFill><Svg><Wall t={t} c="r" id="w12" /><Prog t={t} n={3} at={o - 2} />
    <Person t={t} who="w" x={wx} y={480} s={0.86} droop={0.8 * (1 - up)} arm={0.9 * io(t, rel + 0.5, dt - 0.2)} surprise={3 * io(t, rel + 0.5, rel + 1.1, 0.25)} look={0.6} nod={t > m1 ? Math.sin(t * 4) * 7 : 0} />
    {['月', '火', '水', '木', '金'].map((s, i) => { const at = rel + i * 0.17, f = lin(t, at, at + 0.7), d = i % 2 ? 1 : -1; return <g key={s} transform={`translate(${wx + d * (30 + f * (190 + i * 40))},${330 - i * 44 + f * f * (520 + i * 44)}) rotate(${d * f * 80})`} opacity={1 - on(t, dt - 0.5)}><rect x={-88} y={-22} width={176} height={42} rx={8} fill="#1b2b22" stroke="#c9d6cd" strokeWidth={4} /><Tx x={0} y={13} s={32}>{s}曜の疲れ</Tx></g>; })}
    {t > dt && <g transform={`translate(${1200 + on(t, aw + 1, 1) * 1100},${mix(200, 868, lin(t, dt, dt + 0.35) ** 2)}) rotate(${Math.sin(t * 20) * 1.2})`}><Gift x={0} y={0} s={2.4} c="#143f2b" r={C.gold} /><Cross x={0} y={-220} r={215} t={t} at={aw} w={34} /><rect x={-245} y={-275} width={490} height={110} rx={14} fill={PAPER} /><Tx x={0} y={-199} s={56} c={C.ink}>クリスマスデート</Tx></g>}
    <g opacity={c}><Person t={t} who="m" x={860} y={480} s={0.86} col={C.cyan} look={0.6} arm={0.8} /><PhoneMini x={hx + 10} y={hy - 14} rot={10} /></g>
  </Svg><Foot />
    <Talk t={t} x={1180} y={180 + (1 - c) * 60} w={620} h={660} o={c} name="彼女" size={50} clockText="18:30" msgs={[{at: m1, rows: ['今週お疲れ様'], me: true}, {at: m2, rows: ['今年もあと少しだね'], me: true}]} />
    <Tag t={t} at={o + 0.3} until={dt} x={110} y={150} size={50} tone="gold">1週間が終わった開放感</Tag><Tag t={t} at={aw} until={m1 - 0.2} x={110} y={150} size={50}>重たい空気は出さない</Tag>
    <Dim32 t={t} a={tel} b={L('1020') + 0.1} /><Telop32 t={t} at={tel} until={L('1020') + 0.2} fx="snow" rows={[[['金曜の夜は', false]], [['一番自然に誘える', true]]]} /></AbsoluteFill>;
};
// 1020 諦めて黙る男たちと、灯りのともる空席
const S13: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('1020', 'もう遅い'), si = K('1020', '諦めて'), pl = K('1020', '平日の'), tel = K('1020', '空席') - 0.1, T: [number, number, number][] = [[880, 500, 0.72], [1270, 500, 0.72], [1660, 500, 0.72], [820, 850, 0.95], [1260, 850, 0.95], [1700, 850, 0.95]];
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w13" ground={530} /><rect x={0} y={0} width={600} height={1080} fill="#04120b" /><Snow t={t} n={34} w={590} k={0.7} /><rect x={590} y={110} width={18} height={970} fill={C.gold} />
    {T.map(([x, y, s], i) => { const k = on(t, pl + i * 0.42, 0.5); return <g key={i}><path d={`M${x - 60 * s} ${y - 460 * s}L${x - 230 * s} ${y + 8}H${x + 230 * s}L${x + 60 * s} ${y - 460 * s}z`} fill={C.cyan} opacity={0.17 * k} /><g style={{filter: `brightness(${0.4 + 0.6 * k})`}}><Chair x={x - 135 * s} y={y} s={s} /><Table x={x} y={y} s={s} t={t} lit={k} /><Chair x={x + 135 * s} y={y} s={s} flip /></g><g transform={`translate(${x},${y - 335 * s}) scale(${pop(t, pl + 0.2 + i * 0.42) * (0.7 + s * 0.4)})`}><rect x={-66} y={-32} width={132} height={62} rx={12} fill={PAPER} stroke={C.red} strokeWidth={6} /><Tx x={0} y={16} s={44} c={C.red}>空席</Tx></g></g>; })}
    {[[130, 510, 0.62], [310, 560, 0.7], [490, 500, 0.62]].map(([x, y, s], i) => { const d = on(t, q + i * 0.3, 0.8), [hx, hy] = hand(x, y, s, 0.5 * (1 - on(t, si, 0.8)), i === 2 ? -1 : 1); return <g key={i}><Person t={t} who="m" x={x} y={y} s={s} col={GR} droop={d} ph={i * 2} look={i === 2 ? -0.5 : 0.5} arm={0.5 * (1 - on(t, si, 0.8))} /><PhoneMini x={hx} y={hy} s={0.8} lit={1 - on(t, si + i * 0.2)} /></g>; })}
  </Svg><Foot from={860} />
    {[[40, 330], [215, 250], [360, 340]].map(([x, y], i) => <Bubble key={i} t={t} at={q + i * 0.3} until={tel} x={x} y={y - 40} size={36} think rows={['もう遅い']} />)}
    <Dim32 t={t} a={tel} b={L('1021') + 0.1} k={0.88} /><Telop32 t={t} at={tel} until={L('1021') + 0.25} fx="star" size={116} rows={[[['思っているよりずっと', false]], [['空席は残っている', true]]]} /></AbsoluteFill>;
};
// 1021-1023 ただし：近づく男の前に、プライドの壁がせり上がる
const S14: React.FC<P> = ({o}) => {
  const t = useT(o), g = K('1022', '女性特有'), up = K('1022', '厄介な'), q = K('1023', '予定が'), tel = K('1023', 'プライド') - 0.2, k = on(t, up, 0.9), mx = mix(180, 620, lin(t, o, up + 0.2)), st = t > up + 0.2;
  return <AbsoluteFill><Svg><Wall t={t} c="r" id="w14" ground={870} snow lights={false} /><Tree t={t} x={1700} y={880} s={1.25} lit={1 - 0.75 * on(t, o + 0.2)} /><Tree t={t} x={110} y={880} s={0.8} lit={1 - 0.75 * on(t, o + 0.2)} />
    <Person t={t} who="w" x={1350} y={470} s={0.88} look={-0.5} arm={0.7 * on(t, up)} lean={-3 * on(t, up)} smile={0.3} />
    <g transform={`translate(0,${(1 - k) * 640 + (t > up && t < up + 1.1 ? Math.sin(t * 40) * 4 : 0)})`}>{Array.from({length: 24}, (_, n) => { const r = Math.floor(n / 3), i = n % 3; return <rect key={n} x={850 + i * 86 - (r % 2) * 22} y={800 - r * 72} width={82} height={68} rx={8} fill={(r + i) % 2 ? '#2a7a50' : '#1d5a3b'} stroke="#f2f7f3" strokeWidth={4} />; })}<path d="M822 296q40 -30 90 -8t100 -4t100 12v18H822z" fill="#f2f7f3" /></g>
    <rect y={872} width={1920} height={210} fill="#dfeae3" />
    <Person t={t} who="m" x={mx - (st ? 34 * io(t, up + 0.3, up + 1.4) : 0)} y={470} s={0.88} walk={st ? 0 : 1} lean={st ? -7 * io(t, up + 0.2, up + 1.8) : 0} surprise={io(t, up + 0.2, up + 0.8, 0.2)} arm={st ? 0.3 : 0} droop={0.5 * on(t, q)} />
  </Svg><Foot from={855} />
    <Label t={t} at={o} until={g - 0.1} y={170} size={92} serif color={C.cyan}>ただし…</Label><Label t={t} at={g} until={q - 0.1} y={150} size={70} serif>女性特有の<span style={{color: C.cyan}}>厄介な心理</span></Label>
    <Bubble t={t} at={q} x={1160} y={105} size={52} think side="l" rows={['予定がないと', '思われたくない']} />
    <Dim32 t={t} a={tel} b={L('1024') + 0.1} /><Telop32 t={t} at={tel} until={L('1024') + 0.2} fx="frost" size={120} rows={[[['壁の正体は', false]], [['プライドの防衛', true]]]} /></AbsoluteFill>;
};
// 1024-1025 彼女のスマホに直球の質問が届く。答えに詰まる
const S15: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('1024', '今日、'), h = L('1025'), an = K('1025', '答えにくい'), [hx, hy] = hand(560, 480, 0.88, 0.6);
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w15" /><Tree t={t} x={190} y={880} s={0.95} />
    <Person t={t} who="w" x={560} y={480} s={0.88} look={0.6} arm={0.6} surprise={io(t, m + 0.2, m + 0.9, 0.2)} lean={t > h ? Math.sin((t - h) * 2.2) * 7 : 0} droop={0.4 * on(t, an)} />
    <PhoneMini x={hx + 8} y={hy - 16} rot={12 + (t > m && t < m + 0.6 ? Math.sin(t * 50) * 6 : 0)} />
    {t > an && [0, 1].map((i) => { const u = ((t - an) * 0.8 + i * 0.5) % 1; return <path key={i} d="M0 -20C14 2 12 16 0 18C-12 16 -14 2 0 -20z" fill="#eaf6ef" transform={`translate(${470 - i * 30},${380 + u * 90})`} opacity={1 - u} />; })}
  </Svg><Foot />
    <Talk t={t} x={1000} y={170} w={780} h={690} name="男性" size={52} clockText="17:20" msgs={[{at: m, rows: ['今日、予定空いてますか？']}]} typing={[o + 0.7, m]} />
    <Tag t={t} at={o + 0.3} x={110} y={120} size={44} tone="gold">24日・25日　彼女のスマホ</Tag>
    <Bubble t={t} at={h + 0.2} x={692} y={226} size={44} think rows={['なんて', '答えれば…']} />
    <Label t={t} at={an} x={1010} y={350} w={760} size={68} serif color={C.cyan}>めちゃくちゃ<br />答えにくい質問</Label></AbsoluteFill>;
};
// 1026 頭の中：「はい、空いてます」＝「暇な女です」と白状
const S16: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('1026', 'はい、'), b = K('1026', '私、') - 0.1, cf = K('1026', '白状'), rows = ['私、クリスマスに', '誰からも誘われてない', '暇な女です'];
  return <AbsoluteFill><Svg><Wall t={t} c="r" id="w16" /><HeadView x={440} y={715} s={1.5} who="w"><clipPath id="hd16"><circle cy={-150} r={156} /></clipPath><g clipPath="url(#hd16)">
    <Tree t={t} x={-105} y={-40} s={0.36} /><path d="M-26 -320L-70 -30H70L26 -320z" fill={C.cyan} opacity={0.3 * on(t, b)} /><rect x={-170} y={-42} width={340} height={60} fill="#dfeae3" />
    {[-118, 118].map((x, i) => <g key={i} opacity={on(t, b + 0.4 + i * 0.4)}><Person t={t} who="m" x={x - 16} y={-138} s={0.2} look={i ? -1 : 1} arm={0.9} /><Person t={t} who="w" x={x + 18} y={-136} s={0.19} look={i ? -1 : 1} /></g>)}
    <Person t={t} who="w" x={0} y={-166} s={0.29} droop={0.3 + 0.7 * on(t, b)} blush={on(t, b)} /></g></HeadView>
    <g transform={`translate(1300,440) scale(${pop(t, b - 0.3)})`}><circle r={44} fill={C.cyan} /><path d="M-22 -10H22M-22 12H22" stroke={C.ink} strokeWidth={11} strokeLinecap="round" /></g>
    <g transform={`translate(0,${(1 - on(t, b, 0.6)) * 60})`} opacity={on(t, b)}><rect x={840} y={500} width={930} height={360} rx={20} fill={PAPER} /><path d="M840 520Q840 500 860 500H1750Q1770 500 1770 520V530H840z" fill="#2a7a50" />{rows.map((r, i) => <Tx key={i} x={1305} y={615 + i * 100} s={i === 2 ? 86 : 72} serif c={i === 2 ? C.red : C.ink} o={on(t, b + i * 0.75, 0.4)}>{r}</Tx>)}</g>
    <g transform={`translate(1665,790) rotate(-10) scale(${mix(2.2, 1, on(t, cf, 0.3))})`} opacity={on(t, cf, 0.2)}><rect x={-90} y={-50} width={180} height={100} rx={14} fill={C.red} stroke={C.cyan} strokeWidth={7} /><Tx x={0} y={21} s={58} c={C.white}>白状</Tx></g>
  </Svg><Foot from={880} />
    <Tag t={t} at={o + 0.2} x={110} y={120} size={44} tone="gold">彼女の頭の中</Tag><Bubble t={t} at={a} x={960} y={200} size={72} rows={['はい、空いてます']} /></AbsoluteFill>;
};
// 1027 まっすぐ帰るだけなのに、スマホには小さな嘘
const S17: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('1027', 'ちょっと') - 0.3, b = K('1027', '家で') - 0.1, v = K('1027', '見栄'), x = mix(130, 640, lin(t, o, E('1027'))), [hx, hy] = hand(x, 505, 0.76, 0.7);
  return <AbsoluteFill><Svg><Town t={t} ground={840} /><House x={960} y={850} s={0.95} />
    <path d={`M${x + 90} 850H820`} stroke={C.cyan} strokeWidth={8} strokeDasharray="6 22" strokeLinecap="round" strokeDashoffset={-t * 40} opacity={1 - on(t, v)} />
    <Person t={t} who="w" x={x} y={505} s={0.76} walk={1} arm={0.7} /><PhoneMini x={hx + 6} y={hy - 14} rot={14} />
    <g transform={`translate(${x + 100},660) scale(${1.25 * pop(t, v, 0.5)})`}><path d="M0 -120Q50 -92 96 -96Q100 40 0 110Q-100 40 -96 -96Q-50 -92 0 -120z" fill={C.red} stroke={C.cyan} strokeWidth={9} /><path d="M0 -114V104M-96 -20H96" stroke={C.cyan} strokeWidth={14} /><rect x={-66} y={-40} width={132} height={72} rx={10} fill={PAPER} /><Tx x={0} y={15} s={52} c={C.red}>見栄</Tx></g>
  </Svg><Foot from={850} />
    <Tag t={t} at={o + 0.3} until={v - 0.1} x={110} y={225} size={46}>本当は、真っ直ぐ帰るだけ</Tag><Tag t={t} at={v} x={110} y={225} size={52} tone="gold">見栄を守る小さな嘘</Tag>
    <Talk t={t} x={1140} y={150} w={680} h={710} name="男性" size={42} clockText="17:24" msgs={[{at: o - 1, rows: ['今日、予定空いてますか？']}, {at: a, rows: ['ちょっとバタバタしてて'], me: true}, {at: b, rows: ['家でゆっくりしようと思って'], me: true}]} /></AbsoluteFill>;
};
// 1028 断られた理由の札が1枚ずつめくれる：本当の原因は聞き方
const S18: React.FC<P> = ({o}) => {
  const t = useT(o), c1 = K('1028', '本当に'), c2 = K('1028', '嫌って'), c3 = K('1028', '空いてます') - 0.1, tel = K('1028', '聞き方') + 0.35, cs: [number, string[]][] = [[c1, ['本当に', '予定がある']], [c2, ['嫌われている']], [c3, ['空いてます', 'と言わせる', '聞き方']]];
  return <AbsoluteFill><Svg><Wall t={t} c="r" id="w18" lights={false} /><path d="M380 150Q1120 260 1920 150" fill="none" stroke={C.gold} strokeWidth={7} />
    <Person t={t} who="m" x={240} y={480} s={0.86} look={0.6} droop={0.9 * (1 - on(t, c2 + 0.6, 0.8))} arm={0.55 * on(t, c3)} surprise={io(t, c3, c3 + 0.7, 0.2)} col={GR} />
    {cs.map(([at, rows], i) => { const x = 660 + i * 455, f = lin(t, at - 0.15, at + 0.3), back2 = f < 0.5, hot = i === 2 && !back2; return <g key={i} transform={`translate(${x},205) rotate(${Math.sin(t * 1.5 + i * 1.4) * 2.5})`}><path d="M0 0V60" stroke={C.gold} strokeWidth={7} /><g transform={`translate(0,60) scale(${Math.max(0.04, Math.abs(1 - 2 * f))},1)`} opacity={on(t, o + 0.2 + i * 0.2)}>{hot && <rect x={-226} y={-16} width={452} height={482} rx={36} fill={C.cyan} opacity={0.35 + 0.1 * Math.sin(t * 3)} />}<path d="M-210 60L-150 0H150L210 60V430Q210 450 190 450H-190Q-210 450 -210 430z" fill={back2 ? '#1d5a3b' : hot ? C.cyan : PAPER} stroke={PAPER} strokeWidth={5} /><circle cy={34} r={14} fill={REDD} />{back2 ? <Tx x={0} y={320} s={200} c={C.cyan}>？</Tx> : rows.map((r, j) => <Tx key={j} x={0} y={(rows.length === 1 ? 200 : rows.length === 2 ? 160 : 185) + j * 88} s={62} c={C.ink}>{r}</Tx>)}</g>{i < 2 && <Cross x={0} y={394} r={50} t={t} at={at + (i ? 0.75 : 0.9)} w={24} c="#e02438" />}</g>; })}
  </Svg><Foot />
    <Label t={t} at={o + 0.2} x={400} y={98} w={1480} size={56} serif color={C.cyan}>直前に誘って断られた理由は？</Label>
    <Dim32 t={t} a={tel} b={L('1029') + 0.15} k={0.7} /><Telop32 t={t} at={tel} until={L('1029') + 0.25} fx="card" size={96} rows={[[['あなたが嫌いなのではない', false]], [['聞き方のせい', true]]]} /></AbsoluteFill>;
};
// 1029-1030 最初のルール：正面のドアから「空いてますか？」と聞かない
const S19: React.FC<P> = ({o}) => {
  const t = useT(o), r = K('1029', '最初の'), q = K('1030', '予定空いて'), no = K('1030', '相手の'), tel = K('1030', '正面から') - 0.1, u = on(t, r, 0.9), bg = on(t, q - 0.5, 0.5), kn = t > q && t < no ? Math.abs(Math.sin((t - q) * 7)) : 0;
  return <AbsoluteFill><Svg><Wall t={t} c="g" id="w19" ground={870} snow /><rect x={1090} y={110} width={740} height={760} fill="#0f4a2f" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M1090 ${190 + i * 80}h740`} stroke="#0a3421" strokeWidth={5} />)}<rect x={1070} y={96} width={780} height={26} rx={13} fill="#f2f7f3" />
    <g transform={`translate(${kn * 3},0)`}><rect x={1260} y={210} width={400} height={660} rx={10} fill={PAPER} /><rect x={1286} y={236} width={348} height={634} fill={C.red} /><path d="M1320 600h280v220h-280z" fill="none" stroke="#8f1626" strokeWidth={10} /><circle cx={1460} cy={410} r={100} fill="none" stroke="#2fa866" strokeWidth={44} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={1460 + Math.cos(i * 0.7) * 100} cy={410 + Math.sin(i * 0.7) * 100} r={12} fill={i % 2 ? C.cyan : PAPER} />)}<path d="M1460 500l-44 60 44 -20 44 20z" fill={C.cyan} /><circle cx={1322} cy={565} r={14} fill={C.cyan} /></g>
    <g opacity={on(t, no)}><path d="M1270 690H1650" stroke="#c9d6cd" strokeWidth={26} strokeDasharray="34 12" /><rect x={1420} y={650} width={84} height={82} rx={12} fill={C.cyan} /><circle cx={1462} cy={688} r={11} fill={C.ink} /></g>
    <g opacity={1 - bg}><Page x={150} y={118} w={210} h={230} d={24} wd="木" hot={on(t, o + 0.2)} rot={-4 + Math.sin(t * 2) * 2} /><Page x={400} y={118} w={210} h={230} d={25} wd="金" hot={on(t, o + 0.5)} rot={3 + Math.sin(t * 2 + 1) * 2} /></g>
    <g opacity={(1 - bg) * lin(t, r, r + 0.15)}><rect x={530 - 440 * u} y={420} width={880 * u} height={210} fill={PAPER} />{[-1, 1].map((d) => <rect key={d} x={530 + d * 440 * u - 18} y={400} width={36} height={250} rx={18} fill={C.gold} />)}<Tx x={530} y={555} s={92} serif c={C.red} o={lin(u, 0.7, 1)}>最初のルール</Tx></g>
    <Person t={t} who="m" x={mix(140, 960, lin(t, o + 0.2, q))} y={mix(700, 500, bg)} s={mix(0.38, 0.82, bg)} col={bg > 0.5 ? GR : undefined} walk={t < q ? 1 : 0} arm={t >= q ? 0.75 + 0.25 * kn : 0} droop={0.8 * on(t, no + 0.4)} />
  </Svg><Foot from={860} />
    <Bubble t={t} at={q} x={230} y={210} size={64} side="r" rows={['予定空いてますか？']} /><Svg><Cross x={552} y={275} r={125} t={t} at={no} w={26} c="#e02438" /></Svg>
    <Dim32 t={t} a={tel} b={L('1031') + 0.05} /><Telop32 t={t} at={tel} until={L('1031') + 0.15} fx="bell" size={104} rows={[[['相手の空き状況を', false]], [['正面から聞かない', true]]]} /></AbsoluteFill>;
};
// 1031 バリアは質問を弾く。聞き方を変えた男は、すり抜けて隣に立つ
const S20: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('1031', '反射的'), s = K('1031', '最初から'), e = E('1031'), g = lin(t, o + 0.1, o + 1.3), hit = o + 0.75, dm = on(t, s + 0.4, 1.4), gx = mix(-80, 1030, out3(lin(t, b + 0.5, s + 1.5)) * 0.35 + lin(t, b + 0.5, s + 1.5) * 0.65), qx = t < hit ? mix(420, 760, lin(t, o, hit)) : mix(760, 420, lin(t, hit, hit + 0.7)), qy = t < hit ? 330 : 330 + lin(t, hit, hit + 0.9) ** 2 * 560;
  return <AbsoluteFill><Cam t={t} a={s} b={e + 1.5} from={[1, 0, 0]} to={[1.07, -40, -10]}><Svg><Wall t={t} c="r" id="w20" ground={870} snow lights={false} /><Tree t={t} x={1620} y={885} s={1.5} lit={0.2 + 0.8 * dm} />
    <Person t={t} who="w" x={1240} y={480} s={0.86} look={-0.6} arm={0.6 * io(t, hit - 0.2, s, 0.4)} surprise={io(t, hit, hit + 0.6, 0.2)} nod={t > s + 1.6 ? Math.sin(t * 4) * 7 : 0} blush={0.8 * on(t, s + 1.6)} />
    <g opacity={(0.35 + 0.65 * Math.max(io(t, hit, hit + 0.8, 0.15), io(t, b, s + 0.6))) * (1 - dm)}><ellipse cx={1240} cy={630} rx={330} ry={400} fill={C.greenHi} opacity={0.2} /><ellipse cx={1240} cy={630} rx={330} ry={400} fill="none" stroke={C.greenHi} strokeWidth={9} strokeDasharray="60 14" strokeDashoffset={t * 60} /></g>
    {dm > 0 && Array.from({length: 14}, (_, i) => { const q = i * 0.449 + t * 0.12; return <Spark key={i} t={t + i} x={1240 + Math.cos(q) * (330 + dm * 60)} y={600 + Math.sin(q) * (380 + dm * 40)} s={0.75} o={io(t, s + 0.4, e + 9, 0.6) * (Math.sin(q) < 0.55 ? 0.9 : 0)} />; })}
    <rect y={872} width={1920} height={210} fill="#dfeae3" />
    <g opacity={1 - on(t, b, 0.5)}><Person t={t} who="m" x={250} y={480} s={0.86} col={GR} arm={0.7} droop={0.8 * on(t, hit + 0.3)} /></g>
    <g transform={`translate(${qx},${qy}) rotate(${t > hit ? (t - hit) * -50 : 0})`} opacity={g > 0 ? 1 - lin(t, hit + 0.6, hit + 0.95) : 0}><rect x={-235} y={-50} width={470} height={100} rx={24} fill={PAPER} /><Tx x={0} y={17} s={48} c={C.ink}>予定空いてますか？</Tx></g>
    <Person t={t} who="m" x={gx} y={480} s={0.86} col={C.cyan} walk={t < s + 1.5 ? 1 : 0} arm={0.35 * on(t, s + 1.5)} o={on(t, b + 0.4)} />
  </Svg></Cam><Foot from={855} />
    <Tag t={t} at={b} until={s} x={110} y={150} size={52}>反射的に張るバリア</Tag><Tag t={t} at={s} x={110} y={150} size={60} tone="gold">最初からすり抜ける</Tag></AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: S0}, {from: '1001', comp: S1}, {from: '1002', comp: S2, in: 'slide'}, {from: '1003', comp: S3}, {from: '1005', comp: S4, in: 'wipe'}, {from: '1006', comp: S5}, {from: '1008', comp: S6},
  {from: '1009', comp: S7, in: 'slide'}, {from: '1011', comp: S8}, {from: '1013', comp: S9, in: 'wipe'}, {from: '1015', comp: S10}, {from: '1017', comp: S11, in: 'slide'}, {from: '1019', comp: S12}, {from: '1020', comp: S13, in: 'wipe'},
  {from: '1021', comp: S14}, {from: '1024', comp: S15, in: 'slide'}, {from: '1026', comp: S16}, {from: '1027', comp: S17, in: 'wipe'}, {from: '1028', comp: S18}, {from: '1029', comp: S19, in: 'slide'}, {from: '1031', comp: S20},
];
