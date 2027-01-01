// 序章（0001〜0017）誘おうか迷う男 → 当日か年明けの二段構え → 木・金の平日 → 丁寧さの落とし穴 → 3つの謎
// 答え（2行・聞き方・年明けの返し）は見せない。時刻は clock(0) の L／E／K で台本の言葉から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter32';
import {C, Cam, Dim32, F, Label, P, Telop32, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, Foot, HeadView, Mug, Person, Phone, Room, Snow, Svg, Town, Tree} from '../set';
import {Candle28} from '../cast';

const {L, E, K} = clock(0);
export const DULL = '#8a978f', PAPER = '#f3ece0';
type Ch = {children?: React.ReactNode};
export const on = (t: number, a: number, d = 0.5) => out3(lin(t, a, a + d));
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; serif?: boolean} & Ch> = ({x, y, s = 40, c = C.white, o = 1, a = 'middle', serif, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o} letterSpacing={1}>{children}</text>;
/** 前へ出した手の先（Person の arm と同じ計算） */
export const hand = (x: number, y: number, s: number, arm: number, dir = 1): [number, number] => { const r = (arm * 75 * Math.PI) / 180; return [x + dir * Math.sin(r) * 178 * s, y + 48 * s + Math.cos(r) * 178 * s]; };
export const Cross: React.FC<{x: number; y: number; r?: number; t: number; at: number; w?: number; c?: string}> = ({x, y, r = 90, t, at, w = 22, c = C.key}) => <g transform={`translate(${x},${y})`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round">{t >= at && <path d={`M${-r} ${-r}L${r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at, 0.3)} />}{t >= at + 0.18 && <path d={`M${r} ${-r}L${-r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at + 0.18, 0.3)} />}</g>;
/** 手に持つ小さなスマホ（中心が原点） */
export const Mini: React.FC<{x: number; y: number; s?: number; rot?: number; lit?: number}> = ({x, y, s = 1, rot = 0, lit = 1}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><circle r={95} fill="#ffe2a0" opacity={0.16 * lit} /><rect x={-25} y={-44} width={50} height={88} rx={9} fill="#06140d" stroke="#5d8a73" strokeWidth={4} /><rect x={-18} y={-34} width={36} height={66} rx={3} fill="#ffe9b8" opacity={0.15 + 0.85 * lit} /></g>;
/** 赤いリボンで結んだ長い手紙（文字は線だけ。中身は見せない）。中心が原点、240×320 */
export const Letter: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; rib?: boolean}> = ({x, y, s = 1, rot = 0, o = 1, rib = true}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-120} y={-160} width={240} height={320} rx={10} fill={PAPER} />{Array.from({length: 9}, (_, i) => <rect key={i} x={-96} y={-134 + i * 32} width={i % 3 === 2 ? 130 : 192} height={11} rx={5} fill="#a99f8c" />)}{rib && <><rect x={-120} y={-18} width={240} height={36} fill={C.red} /><path d="M0 0C-70 -56 -84 24 0 0C70 -56 84 24 0 0z" fill={C.rose} stroke={C.redDk} strokeWidth={4} /><circle r={13} fill={C.redDk} /></>}</g>;
/** 紙飛行機（送ったひとこと） */
export const Plane: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><path d="M70 0L-60 -46L-32 0L-60 46z" fill="#fff" /><path d="M70 0L-32 0L-60 46z" fill="#ffd77a" /></g>;
/** 上から吊るしたオーナメント（玉の中心が (x,y)）。中に children */
export const Orn: React.FC<{t: number; x: number; y: number; r?: number; c?: string; ph?: number; top?: number} & Ch> = ({t, x, y, r = 110, c = C.red, ph = 0, top = -200, children}) => <g transform={`rotate(${Math.sin(t * 1.3 + ph) * 1.6},${x},${top})`}><path d={`M${x} ${top}V${y - r - 14}`} stroke={C.gold} strokeWidth={4} /><rect x={x - 17} y={y - r - 20} width={34} height={26} rx={5} fill={C.gold} /><circle cx={x} cy={y} r={r} fill={c} stroke={C.gold} strokeWidth={5} /><path d={`M${x - r * 0.68} ${y - r * 0.2}Q${x - r * 0.58} ${y - r * 0.62} ${x - r * 0.2} ${y - r * 0.72}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} />{children}</g>;
/** 鳥居と初日の出（年明けのしるし）。中心が原点 */
export const NewYear: React.FC<{k: number; s?: number; x?: number; y?: number}> = ({k, s = 1, x = 0, y = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}><circle cy={mix(130, -70, k)} r={84} fill="#ffcf5e" opacity={0.25 + 0.75 * k} /><path d="M-124 -64Q0 -40 124 -64L128 -92Q0 -66 -128 -92z M-104 -22H104V-2H-104z M-84 -62H-60V120H-84z M60 -62H84V120H60z" fill={C.rose} /></g>;
const Bed: React.FC<{c: 'r' | 'g'}> = ({c}) => <AbsoluteFill style={{background: c === 'r' ? 'radial-gradient(ellipse 75% 80% at 50% 42%, #8c1a2a, #3a0a13)' : 'radial-gradient(ellipse 75% 80% at 50% 42%, #14603d, #052015)'}} />;
export {Bed};

// 0001-0002 駅前のツリーの下。行き交う2人組を横目に、スマホを見つめて諦めかける男
const P1: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('0002'), droop = 0.35 * on(t, K('0001', 'さすがに'), 0.8) + 0.65 * on(t, K('0002', 'どうせ'), 0.8), [hx, hy] = hand(560, 420, 0.98, 0.62 - 0.25 * droop);
  return <AbsoluteFill>
    <Cam t={t} a={0} b={1.3} from={[1.55, 330, 120]} to={[1, 0, 0]}><Svg>
      <Town t={t} lit={0.4 + 0.6 * lin(t, 0, 1)} ground={790} /><Tree t={t} x={1560} y={850} s={1.55} lit={0.4 + 0.6 * lin(t, 0.2, 1.4)} />
      {[0, 1, 2].map((i) => { const x = 1980 + i * 520 - t * 150, y = 545; return <g key={i} opacity={1 - on(t, b - 0.2, 0.7)}><Person t={t} who="m" x={x} y={y} s={0.6} look={-0.5} walk={1} ph={i} dim={0.25} col="#a9cdb6" /><Person t={t} who="w" x={x + 78} y={y + 4} s={0.58} look={-0.5} walk={1} ph={i + 1.5} dim={0.1} /></g>; })}
      {t > b - 0.3 && [0, 1, 2].map((i) => { const x = 1850 + i * 330 - (t - b) * 215, k = back(lin(t, b + 0.5 + i * 0.5, b + 0.9 + i * 0.5)); return <g key={i}><Person t={t} who="w" x={x} y={500} s={0.72} look={-0.5} walk={1} ph={i * 1.3} /><g transform={`translate(${x},${372}) scale(${k})`}><rect x={-108} y={-34} width={216} height={64} rx={14} fill={C.red} stroke={C.white} strokeWidth={4} /><Tx x={0} y={12} s={36}>予定あり？</Tx></g></g>; })}
      <Person t={t} who="m" ph={1} x={560} y={420} s={0.98} arm={0.62 - 0.25 * droop} droop={0.3 + droop * 0.7} />
      <Mini x={hx + 16} y={hy - 26} s={1.05} rot={14} lit={1 - 0.6 * droop} />
    </Svg></Cam><Foot from={860} />
    <Bubble t={t} at={1} until={b - 0.1} think x={690} y={130} size={54} rows={['もうイブだし、', '今から誘うなんて', 'さすがに遅いよな……']} />
    <Bubble t={t} at={b} think x={690} y={110} size={46} rows={['クリスマスに予定が空いてる女性なんて、', 'どうせいないだろうな……']} />
  </AbsoluteFill>;
};

// 0003 赤いクロスのテーブル。伏せかけたスマホが、寸前で止まって起き上がる
const P2: React.FC<P> = ({o}) => {
  const t = useT(o), dn = K('0003', 'スマホ'), w = K('0003', 'あと少し'), k = out3(lin(t, dn - 0.5, w - 0.2)) * (1 - out3(lin(t, w, w + 0.6))), tl = w + 0.7;
  return <AbsoluteFill><Bed c="r" /><Svg>
    <Tree t={t} x={1700} y={800} s={1.25} /><Snow t={t} n={40} k={0.35} />
    <Person t={t} who="m" x={650} y={400} s={1.15} arm={mix(0.95, 0.6, k)} droop={0.25 + 0.6 * k} />
    <path d="M0 780H1920V1080H0z" fill="#c02336" /><path d="M0 780H1920V806H0z" fill="#fbf6ea" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 806L${i * 120 + 60} 850L${i * 120 + 120} 806z`} fill="#fbf6ea" />)}
    <defs><radialGradient id="cg28"><stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0} /></radialGradient></defs>
    <Candle28 x={250} y={790} t={t} s={1.5} /><Mug x={1500} y={796} t={t} s={1.2} c="#2fa866" />
  </Svg>
    <div style={{position: 'absolute', left: 880, top: 190, width: 380, height: 628, perspective: 1300}}><div style={{width: 380, height: 628, transformOrigin: '50% 100%', transform: `rotateX(${-66 * k}deg)`, borderRadius: 46, background: '#0a2117', border: '10px solid #2c5a44', boxShadow: `0 0 ${90 * (1 - k)}px rgba(255,215,122,0.5)`, overflow: 'hidden', fontFamily: F.sans}}>
      <div style={{padding: '30px 26px 14px', fontSize: 32, fontWeight: 900, color: C.white, borderBottom: '2px solid rgba(255,255,255,.15)'}}>‹　あの人</div>
      <div style={{margin: '26px 20px', padding: '14px 20px', borderRadius: 22, background: '#fbf6ea', color: C.ink, fontSize: 28, fontWeight: 700, width: 'fit-content'}}>またね！</div>
      <div style={{position: 'absolute', left: 18, right: 18, bottom: 26, height: 66, borderRadius: 33, border: '3px solid #6fdc9a', display: 'flex', alignItems: 'center', paddingLeft: 24, fontSize: 26, color: C.gray}}><span style={{width: 4, height: 36, background: C.cyan, marginRight: 10, opacity: 0.55 + 0.45 * Math.sin(t * 4)}} />メッセージを入力</div>
    </div></div>
    <Foot from={870} /><Dim32 t={t} a={tl} b={L('0004')} k={0.72} />
    <Telop32 t={t} at={tl} until={L('0004')} fx="bell" y={330} size={120} rows={[[['伏せるのは', false]], [['まだ早い', true]]]} />
  </AbsoluteFill>;
};

// 0004 贈り物の箱が開いて、光るスマホが出てくる。左右に「今日」「明日」
const P3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('0004', '今日か'), b = K('0004', '明日'), op = K('0004', '今すぐ'), ti = K('0004', 'クリスマス'), k = on(t, op, 0.9), r = (1 - on(t, a, 0.7)) * -720, r2 = (1 - on(t, b, 0.7)) * -720;
  return <AbsoluteFill><Bed c="g" /><Svg><Snow t={t} n={60} k={0.5} />
    <g transform={`translate(0,${r})`}><Orn t={t} x={448} y={440} r={122}><Tx x={448} y={468} s={76}>今日</Tx></Orn></g>
    <g transform={`translate(0,${r2})`}><Orn t={t} x={1472} y={440} r={122} ph={1}><Tx x={1472} y={468} s={76}>明日</Tx></Orn></g>
    <ellipse cx={960} cy={870} rx={560} ry={36} fill="#f2f7f3" opacity={0.35} />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M0 0L-26 -620H26z" fill={C.cyan} opacity={0.12 * k} transform={`translate(960,640) rotate(${-80 + i * 14.5 + Math.sin(t * 0.8) * 4})`} />)}
    <g transform={`translate(${960 - 145},${mix(640, 300, k) + Math.sin(t * 2) * 6}) scale(0.63)`} opacity={lin(t, op - 0.05, op + 0.1)}><Phone x={0} y={0} glow={1}><rect x={24} y={24} width={412} height={712} rx={34} fill="#124c31" /><path d="M230 210C120 110 20 260 230 430C440 260 340 110 230 210z" fill={C.rose} transform={`translate(230,320) scale(${1 + 0.05 * Math.sin(t * 4)}) translate(-230,-320)`} /></Phone></g>
    <rect x={760} y={640} width={400} height={230} rx={8} fill={C.red} /><rect x={930} y={640} width={60} height={230} fill={C.cyan} />
    <g transform={`translate(${k * 330},${-k * 40 + (t < op ? Math.sin(t * 26) * 4 * lin(t, op - 0.8, op) : 0) + k * k * 120}) rotate(${k * 72},960,620)`}><rect x={740} y={590} width={440} height={64} rx={8} fill="#e0364a" /><rect x={930} y={590} width={60} height={64} fill={C.cyan} /><path d="M960 590C880 510 850 610 960 590C1070 610 1040 510 960 590z" fill={C.cyan} stroke={C.gold} strokeWidth={5} /></g>
    <Person t={t} who="m" x={655} y={500} s={0.84} arm={0.5 + 0.5 * k} surprise={io(t, op, op + 1, 0.2)} />
  </Svg><Foot from={880} />
    <Label t={t} at={ti} y={110} size={84} serif color={C.cyan}>クリスマス当日の誘い方</Label>
  </AbsoluteFill>;
};

// 0005-0006 サイコロには頼らない → 投げたひとことが、当日の家か、年明けの鳥居か、どちらかに届く
const House: React.FC<{x: number; w: number; top: number; lit: number} & Ch> = ({x, w, top, lit, children}) => <g><rect x={x} y={top} width={w} height={840 - top} fill="#0f4a2f" /><path d={`M${x - 40} ${top + 6}L${x + w / 2} ${top - 130}L${x + w + 40} ${top + 6}z`} fill="#f2f7f3" /><rect x={x + 26} y={top + 36} width={w - 52} height={840 - top - 60} rx={12} fill="#06150e" /><rect x={x + 26} y={top + 36} width={w - 52} height={840 - top - 60} rx={12} fill="#ffcf7d" opacity={0.5 * lit} />{children}</g>;
const P4: React.FC<P> = ({o}) => {
  const t = useT(o), no = K('0005', 'ギャンブル') + 0.6, b = L('0006'), g = out3(lin(t, b - 0.5, b + 0.1)), s0 = b + 0.5, hit = K('0006', '会える'), keep = K('0006', 'しっかり'), ng = K('0006', 'ダメ'), ny = K('0006', '年明け');
  const f = lin(t, s0, hit), f2 = lin(t, ng + 0.2, ny), px = f2 > 0 ? mix(830, 1500, f2) : mix(330, 830, f), py = f2 > 0 ? mix(300, 300, f2) - Math.sin(f2 * Math.PI) * 130 : mix(500, 300, f) - Math.sin(f * Math.PI) * 110;
  const A = on(t, hit, 0.7) * (1 - 0.6 * on(t, ng, 0.5)), B = on(t, ny, 0.8), die = (x: number, y: number, ph: number, n: number) => <g transform={`translate(${x},${y + Math.abs(Math.sin(t * 5 + ph)) * -60 * (1 - on(t, no, 0.3))}) rotate(${(t * 210 + ph * 60) * (1 - on(t, no, 0.3)) + 14 * ph})`}><rect x={-105} y={-105} width={210} height={210} rx={34} fill={PAPER} />{(n === 1 ? [[0, 0]] : [[-52, -52], [52, 52], [0, 0], [52, -52], [-52, 52]]).map(([a2, b2], i) => <circle key={i} cx={a2} cy={b2} r={n === 1 ? 32 : 19} fill={n === 1 ? C.red : C.greenDk} />)}</g>;
  return <AbsoluteFill><Bed c="r" /><Svg><Snow t={t} n={50} k={0.45} />
    <rect y={840} width={1920} height={240} fill="#f2f7f3" opacity={0.3 * (1 - g)} />
    <Person t={t} who="m" x={230} y={470} s={0.84} col={g > 0.5 ? C.cyan : undefined} arm={t < s0 ? 0.7 - 0.4 * on(t, no) : mix(1.35, 0.7, lin(t, s0, s0 + 0.6))} />
    {g < 1 && <g opacity={1 - g} transform={`translate(0,${g * 260})`}>{die(760, 500, 0, 1)}{die(1130, 530, 1, 5)}<Cross x={945} y={510} r={210} w={36} t={t} at={no} c={C.white} /></g>}
    <g opacity={g} transform={`translate(0,${(1 - g) * 120})`}>
      <rect y={840} width={1920} height={240} fill="#f2f7f3" opacity={0.3} />
      <House x={620} w={450} top={330} lit={A}><Person t={t} who="m" x={765} y={560} s={0.56} arm={0.75 * A} o={0.25 + 0.75 * A} /><Person t={t} who="w" x={930} y={560} s={0.56} look={-0.5} arm={0.75 * A} o={0.25 + 0.75 * A} surprise={io(t, hit, hit + 1, 0.2)} /></House>
      <House x={1290} w={450} top={330} lit={0}><defs><clipPath id="p4c"><rect x={1316} y={366} width={398} height={450} rx={12} /></clipPath></defs><g clipPath="url(#p4c)"><rect x={1316} y={366} width={398} height={450} fill="#a3283a" opacity={B} /><g opacity={0.25 + 0.75 * B}><NewYear x={1515} y={570} k={B} s={1.25} /><Person t={t} who="m" x={1460} y={650} s={0.42} o={B} /><Person t={t} who="w" x={1570} y={650} s={0.42} look={-0.5} o={B} /></g></g></House>
      {t > ng && <Cross x={847} y={690} r={46} w={18} t={t} at={ng} c={C.white} />}
      <path d={`M330 500Q580 190 830 300`} fill="none" stroke={C.cyan} strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" opacity={0.7 * f} /><path d="M860 290Q1170 60 1480 290" fill="none" stroke={C.cyan} strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" opacity={0.7 * f2} />
      {t > s0 && !(f >= 1 && t < ng) && f2 < 1 && <Plane x={px} y={py} s={1.1} rot={f2 > 0 ? mix(-35, 35, f2) : mix(-40, 25, f)} />}
    </g>
  </Svg><Foot from={880} />
    <Label t={t} at={b + 0.4} x={595} y={115} w={500} size={48} color={A > 0.5 ? C.cyan : C.white}>クリスマス当日</Label>
    <Label t={t} at={keep} x={80} y={230} w={480} size={56} serif color={C.cyan} until={ng}>当日会える</Label>
    <Label t={t} at={ng + 0.2} x={1290} y={115} w={450} size={48} color={B > 0.5 ? C.cyan : C.white}>年明け</Label>
    <Label t={t} at={ny} x={60} y={230} w={520} size={56} serif color={C.cyan}>年明けにつながる</Label>
  </AbsoluteFill>;
};

// 0007 背中から吹く風。雪もリボンも前へ流れ、男の足が速くなる
const P5: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('0007', '滅多に'), k = 0.45 * on(t, o + 0.5, 1.2) + 0.55 * on(t, w, 1.2), d = t - o, x = mix(420, 980, lin(t, o, E('0007')) ** 1.3), run = d * 130 + Math.max(0, t - w) ** 1.5 * 170;
  return <AbsoluteFill><Svg><Town t={t} sx={run} ground={800} snow={false} />
    {Array.from({length: 90}, (_, i) => { const v = 240 + (i * 53) % 260; return <ellipse key={i} cx={((i * 337 + d * v * (0.5 + 0.5 * k) + k * 300) % 2000) - 40} cy={((i * 173 + d * 60) % 800) + 20} rx={4 + k * 12} ry={3 + (i % 3)} fill="#fff" opacity={0.5} />; })}
    {[230, 350, 520, 640, 740].map((y, i) => { const q = ((d * 0.62 + i * 0.23) % 1), x0 = -700 + q * 2700; return <path key={i} d={`M${x0} ${y}q170 -46 340 0t340 0${i % 2 ? 'q90 -60 40 -92q-50 -16 -46 30' : ''}`} fill="none" stroke={i % 2 ? C.cyan : C.white} strokeWidth={9} strokeLinecap="round" opacity={0.75 * k * Math.sin(q * Math.PI)} />; })}
    <Person t={t * (1 + 0.5 * k)} who="m" x={x} y={420} s={0.95} walk={1} lean={4 + 9 * k} arm={0.3} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${x - 150 - i * 70} ${360 + i * 110}h${-90 - 60 * k}`} stroke={C.cyan} strokeWidth={10} strokeLinecap="round" opacity={k} />)}
  </Svg><Foot from={860} />
    <Label t={t} at={K('0007', '追い風')} x={1080} y={270} w={760} size={170} serif color={C.cyan} from="left">追い風</Label>
  </AbsoluteFill>;
};

// 0008 12月のカレンダー（2026年：1日が火曜、24日が木曜、25日が金曜）
const P6: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('0008', 'イブ'), b = K('0008', 'クリスマス'), c = K('0008', '「ど平日'), W = 142, X = 110, Y = 118, inn = on(t, o - 0.1, 0.7);
  const cell = (d: number): [number, number] => { const i = d + 1; return [X + 28 + (i % 7) * W + W / 2, Y + 210 + Math.floor(i / 7) * 104 + 46]; };
  const ring = (d: number, at: number, col: string) => { const [x, y] = cell(d); return <ellipse cx={x} cy={y} rx={66} ry={49} fill="none" stroke={col} strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at, 0.6)} transform={`rotate(-8,${x},${y})`} />; };
  return <AbsoluteFill><Bed c="r" /><Svg><Snow t={t} n={40} k={0.4} />
    <g transform={`rotate(${(1 - inn) * -7 + Math.sin(t * 1.1) * 0.35},${X + 525},60)`}>
      <rect x={X + 10} y={Y + 14} width={1050} height={748} rx={18} fill="#000" opacity={0.35} /><rect x={X} y={Y} width={1050} height={748} rx={18} fill={C.white} /><path d={`M${X} ${Y + 126}V${Y + 18}q0 -18 18 -18h1014q18 0 18 18V${Y + 126}z`} fill="#1d7a4a" /><Tx x={X + 525} y={Y + 90} s={78}>12月</Tx>
      {[170, 880].map((q) => <g key={q}><path d={`M${X + q} ${Y - 26}v52`} stroke={C.gold} strokeWidth={14} strokeLinecap="round" /></g>)}
      {['日', '月', '火', '水', '木', '金', '土'].map((s, i) => <Tx key={s} x={X + 28 + i * W + W / 2} y={Y + 178} s={36} c={i === 0 ? C.red : i === 6 ? '#1d7a4a' : C.ink}>{s}</Tx>)}
      {[24, 25].map((d, i) => { const [x, y] = cell(d), k = on(t, i ? b : a); return <rect key={d} x={x - W / 2 + 4} y={y - 50} width={W - 8} height={100} rx={12} fill={i ? '#1d7a4a' : C.red} opacity={k} />; })}
      {Array.from({length: 31}, (_, i) => { const d = i + 1, [x, y] = cell(d), w = (d + 1) % 7, hot = (d === 24 && t > a + 0.15) || (d === 25 && t > b + 0.15); return <Tx key={d} x={x} y={y + 19} s={hot ? 60 : 50} c={hot ? '#fff' : w === 0 ? C.red : w === 6 ? '#1d7a4a' : C.ink} o={hot || t < a ? 1 : 0.5}>{d}</Tx>; })}
      {ring(24, a + 0.2, C.gold)}{ring(25, b + 0.2, C.gold)}
    </g>
    <Person t={t} who="m" x={1660} y={612} s={0.56} look={-0.5} arm={on(t, a)} surprise={io(t, c, c + 1, 0.2)} />
  </Svg><Foot from={880} />
    <Label t={t} at={a} x={1200} y={150} w={660} size={62} color={C.white}>イブは<span style={{color: C.cyan, fontWeight: 900}}>木曜</span></Label><Label t={t} at={b} x={1200} y={240} w={660} size={62} color={C.white}>クリスマスは<span style={{color: C.cyan, fontWeight: 900}}>金曜</span></Label>
    <Telop32 t={t} at={c} until={L('0009') + 0.4} fx="snow" x={1200} w={660} y={345} size={140} rows={[[['ど平日', false]]]} />
  </AbsoluteFill>;
};

// 0009 店の並ぶ通り。スマホを下ろした男たちの中から、1人だけ歩き出し、灯りのついた扉へ
const P7: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('0009', '「今から'), g = K('0009', '大きな'), x = mix(760, 1270, lin(t, m, g + 0.5)), k = on(t, g, 0.8), mv = t > m && t < g + 0.5, [hx, hy] = hand(x, 474, 0.82, 0.7);
  return <AbsoluteFill><Bed c="g" /><Svg>
    {[0, 1, 2].map((i) => { const x0 = 40 + i * 440; return <g key={i}><rect x={x0} y={250} width={400} height={585} fill={i % 2 ? '#0f4a2f' : '#0b3a26'} /><rect x={x0 + 36} y={410} width={328} height={300} rx={8} fill="#ffcf7d" opacity={0.16} />{Array.from({length: 8}, (_, j) => <path key={j} d={`M${x0 + j * 50} 330h50v44q-25 26 -50 0z`} fill={j % 2 ? '#fbf6ea' : C.red} opacity={0.72} />)}<rect x={x0 - 6} y={236} width={412} height={20} rx={10} fill="#f2f7f3" opacity={0.85} /></g>; })}
    <rect x={1380} y={190} width={480} height={645} fill="#7a1220" /><rect x={1370} y={172} width={500} height={24} rx={12} fill="#f2f7f3" /><rect x={1470} y={330} width={300} height={505} fill="#ffdf9e" opacity={0.12 + 0.85 * k} />
    <g transform={`translate(1470,0) scale(${1 - 0.78 * k},1)`}><rect y={330} width={300} height={505} fill="#1d7a4a" stroke={C.gold} strokeWidth={6} /><circle cx={150} cy={470} r={58} fill="none" stroke="#2fa866" strokeWidth={26} /><circle cx={150} cy={528} r={14} fill={C.rose} /><circle cx={262} cy={600} r={12} fill={C.gold} /></g>
    <path d="M1470 835L1290 900H1950L1770 835z" fill="#ffdf9e" opacity={0.4 * k} />
    <Person t={t} who="w" x={1650} y={500} s={0.76} look={-0.5} o={k} surprise={io(t, g + 0.2, g + 1.4, 0.2)} arm={0.8 * k} />
    <rect y={835} width={1920} height={245} fill="#e6f1ea" opacity={0.28} />
    {[150, 350, 550, 960].map((q, i) => { const dr = 0.55 + 0.4 * on(t, m - 0.4 + i * 0.1), [a, b] = hand(q, 494, 0.77, 0.12); return <g key={i}><Person t={t} who="m" x={q} y={494} s={0.77} col={DULL} droop={dr} ph={i} arm={0.12} dim={0.2} /><Mini x={a + 6} y={b + 8} s={0.7} rot={70} lit={0.1} /></g>; })}
    <Person t={t} who="m" x={x} y={474} s={0.82} col={t > m ? C.cyan : undefined} walk={mv ? 1 : 0} arm={0.7} /><Mini x={hx + 14} y={hy - 20} s={0.85} rot={12} />
    <Snow t={t} n={60} k={0.6} />
  </Svg><Foot from={880} />
    <Label t={t} at={m} x={420} y={120} w={840} size={60} serif color={C.cyan}>今から動く男性にだけ</Label>
    <Label t={t} at={g} x={1380} y={218} w={480} size={56} serif color={C.white}>大きなチャンス</Label>
  </AbsoluteFill>;
};

// 0010-0012 雪の下に隠れた穴。丁寧に頭を下げ、手紙を差し出して進む男たち
const P8: React.FC<P> = ({o}) => {
  const t = useT(o), h = K('0010', '致命的'), a = L('0011'), p = K('0011', '「ある'), n = L('0012'), fall = lin(t, h, h + 0.7), bow = on(t, K('0011', '気遣う'), 0.7) * (1 - on(t, n, 0.5)), pl = on(t, n, 0.5), G = 740;
  const lead = mix(400, 610, lin(t, o, p)) + 90 * lin(t, n + 0.3, n + 2.1);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#4a0d18, #a3283a 62%, #d9707a 70%)'}} /><Svg>
    <Snow t={t} n={60} k={0.5} /><path d={`M0 ${G}Q400 ${G - 60} 760 ${G - 10}T1920 ${G - 40}V${G + 10}H0z`} fill="#e9c9cc" opacity={0.4} />
    <path d={`M0 ${G}H890L920 1080H0z M1920 ${G}H1230L1200 1080H1920z`} fill="#0f4a2f" /><path d={`M890 ${G}L920 1080H1200L1230 ${G}z`} fill="#030a06" />
    <path d={`M0 ${G - 12}H898V${G + 18}q-40 26 -90 0t-140 6t-160 -4t-190 6t-180 -8t-138 6z`} fill="#fbfdfb" /><path d={`M1920 ${G - 12}H1222V${G + 18}q60 26 130 0t160 6t190 -6t218 6z`} fill="#fbfdfb" />
    {fall < 1 && <g transform={`translate(0,${fall * fall * 330})`} opacity={1 - fall * 0.7}><path d={`M890 ${G - 12}H1056L1040 ${G + 20}L890 ${G + 20}z`} fill="#fbfdfb" transform={`rotate(${fall * 26},890,${G})`} /><path d={`M1060 ${G - 12}H1230V${G + 20}H1046z`} fill="#fbfdfb" transform={`rotate(${-fall * 22},1230,${G})`} /></g>}
    <rect x={840} y={G - 26} width={440 * pl} height={26} rx={6} fill="#8a5a38" />
    {[2, 1].map((i) => <g key={i}><Person t={t} who="m" x={lead - i * 235} y={G - 12 - 352} s={0.8} walk={t < p ? 0.7 : 0} ph={i} lean={bow * 24} arm={0.55 + 0.35 * bow} dim={0.25} />{(() => { const [q, r] = hand(lead - i * 235, G - 12 - 352, 0.8, 0.55 + 0.35 * bow); return <Letter x={q + bow * 40} y={r + bow * 45} s={0.3} o={on(t, a)} />; })()}</g>)}
    <Person t={t} who="m" x={lead} y={G - 12 - 352} s={0.8} walk={t < p || (t > n + 0.3) ? 0.8 : 0} lean={bow * 24} arm={0.55 + 0.35 * bow} />{(() => { const [q, r] = hand(lead, G - 12 - 352, 0.8, 0.55 + 0.35 * bow); return <Letter x={q + bow * 40} y={r + bow * 45} s={0.3} o={on(t, a)} />; })()}
    <Person t={t} who="w" x={1580} y={G - 12 - 352} s={0.8} look={-0.5} nod={pl * Math.max(0, Math.sin((t - n) * 6)) * 14} />
    {(() => { const k = back(lin(t, p, p + 0.6)); return <g transform={`translate(1150,${250 + Math.sin(t * 1.6) * 6}) scale(${k})`}><rect x={-330} y={-150} width={660} height={300} rx={20} fill={PAPER} />{Array.from({length: 6}, (_, i) => <rect key={i} x={-290} y={-116 + i * 42} width={i % 3 === 2 ? 390 : 580} height={16} rx={8} fill="#b5ab98" />)}<rect x={-330} y={-52} width={660} height={104} fill={C.red} /><Tx x={0} y={20} s={58}>ある丁寧な誘い方</Tx></g>; })()}
  </Svg><Foot from={880} />
    <Label t={t} at={h + 0.2} until={p - 0.1} y={105} size={112} serif color={C.white}>落とし穴が、1つ</Label>
    <Label t={t} at={n + 0.1} x={1470} y={110} w={430} size={50} color={C.white}>普段の日なら<br /><span style={{color: C.cyan, fontWeight: 900}}>それでいい</span></Label>
  </AbsoluteFill>;
};

// 0013 24日と25日。手紙が届いた瞬間、女性の心の扉が左右から閉まる
const P9: React.FC<P> = ({o}) => {
  const t = useT(o), d = K('0013', '24日'), d2 = K('0013', '25日'), s = K('0013', '瞬間'), cl = lin(t, s, s + 0.45), k = cl * cl, sh = Math.sin((t - s) * 38) * 12 * (t > s + 0.42 ? Math.exp(-(t - s - 0.42) * 5) : 0), f = lin(t, d2, s), tl = K('0013', '一気に') + 0.5;
  return <AbsoluteFill><Bed c="g" /><Svg><Snow t={t} n={40} k={0.35} />
    <g transform={`translate(${sh},0)`}><HeadView x={1090} y={690} s={1.55} who="w" flip>
      <defs><clipPath id="p9h"><circle cy={-150} r={158} /></clipPath></defs>
      <g clipPath="url(#p9h)"><rect x={-170} y={-320} width={340} height={340} fill="#ffdf9e" opacity={1 - 0.95 * k} /><path d="M0 -104C-84 -160 -46 -226 0 -186C46 -226 84 -160 0 -104z" fill={C.rose} transform={`translate(0,-150) scale(${1 + 0.07 * Math.sin(t * 5) * (1 - k)}) translate(0,150)`} />
        {[-1, 1].map((q) => <g key={q} transform={`translate(${q * mix(132, 0, k)},0)`}><rect x={q < 0 ? -170 : 0} y={-320} width={170} height={340} fill="#a81c2f" stroke="#5a0d18" strokeWidth={6} /><rect x={q < 0 ? -140 : 26} y={-270} width={114} height={100} rx={8} fill="none" stroke="#e0566a" strokeWidth={5} /><rect x={q < 0 ? -140 : 26} y={-140} width={114} height={110} rx={8} fill="none" stroke="#e0566a" strokeWidth={5} /><circle cx={q * 16} cy={-152} r={8} fill={C.gold} /></g>)}
        {t > s + 0.6 && <g transform={`translate(0,-140) scale(${back(lin(t, s + 0.6, s + 1))})`}><path d="M-22 -14V-36a22 22 0 0 1 44 0V-14" fill="none" stroke={C.gold} strokeWidth={9} /><rect x={-34} y={-16} width={68} height={52} rx={8} fill={C.gold} /><circle cy={8} r={8} fill={C.ink} /></g>}
      </g></HeadView></g>
    {[['24日', d, 1500], ['25日', d2, 1730]].map(([w, at, x], i) => <g key={i} transform={`translate(0,${(1 - on(t, at as number, 0.6)) * -520})`}><Orn t={t} x={x as number} y={300 + i * 90} r={96} ph={i}><Tx x={x as number} y={318 + i * 90} s={56}>{w}</Tx></Orn></g>)}
    <Person t={t} who="m" x={230} y={460} s={0.88} arm={0.95} lean={12 * (1 - on(t, s + 0.4))} droop={on(t, s + 0.5)} />
    {(() => { const hit = t > s + 0.4, b = lin(t, s + 0.4, s + 1.5); return <Letter x={hit ? mix(740, 500, out3(b)) : mix(430, 740, f)} y={hit ? 470 + b * b * 330 : 480 - Math.sin(f * 3.1) * 30} s={0.62} rot={hit ? -b * 80 : 4} />; })()}
  </Svg><Foot from={860} /><Dim32 t={t} a={tl} b={L('0014')} k={0.84} />
    <Telop32 t={t} at={tl} until={L('0014') + 0.3} fx="sink" y={330} size={124} rows={[[['心の扉が', false]], [['閉まる', true]]]} />
  </AbsoluteFill>;
};

// 0014-0015 謎1（時計と、間に合う男）／謎2（差し出した手紙が戻ってくる）
const Tag: React.FC<{t: number; at: number; n: number; x: number; y: number}> = ({t, at, n, x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '4px 30px', borderRadius: 34, background: C.cyan, color: C.ink, fontFamily: F.sans, fontWeight: 900, fontSize: 40, letterSpacing: 4, opacity: on(t, at), transform: `scale(${0.7 + 0.3 * back(lin(t, at, at + 0.5))})`}}>謎{n}</div>;
const P10: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('0015'), u = K('0015', '裏目'), k = on(t, b, 0.5), c1 = 1 - 0.62 * k, c2 = 0.3 + 0.7 * k, mx = mix(130, 480, lin(t, o, b)), f = lin(t, b + 0.3, u), r = lin(t, u, u + 0.7), [hx, hy] = hand(1160, 510, 0.76, 0.95);
  return <AbsoluteFill><Svg>
    <g style={{filter: `brightness(${c1})`}}><rect width={960} height={1080} fill="#135a39" /><Snow t={t} n={36} w={960} k={0.6} /><rect y={844} width={960} height={240} fill="#e6f1ea" opacity={0.4} />
      <g transform="translate(480,372) scale(0.76)"><circle r={112} fill={C.white} stroke={C.gold} strokeWidth={10} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -96V-80" stroke={C.ink} strokeWidth={i % 3 ? 4 : 9} transform={`rotate(${i * 30})`} />)}<path d="M0 10V-52" stroke={C.ink} strokeWidth={11} strokeLinecap="round" transform={`rotate(${180 + (t - o) * 5})`} /><path d="M0 14V-82" stroke={C.red} strokeWidth={7} strokeLinecap="round" transform={`rotate(${(t - o) * 60})`} /><circle r={9} fill={C.red} /></g>
      <Person t={t * 1.5} who="m" x={mx} y={556} s={0.65} walk={k < 1 ? 1 : 0} lean={10} arm={0.6} /><Person t={t} who="w" x={780} y={556} s={0.65} look={-0.5} surprise={io(t, b - 0.8, b + 0.2, 0.2)} />
    </g>
    <g style={{filter: `brightness(${c2})`}}><rect x={960} width={960} height={1080} fill="#96202f" /><Snow t={t} n={36} x={960} w={960} k={0.6} /><rect x={960} y={844} width={960} height={240} fill="#e6f1ea" opacity={0.4} />
      <Person t={t} who="m" x={1160} y={510} s={0.76} arm={0.95} lean={14 * k * (1 - r) - 12 * r} droop={r * 0.8} /><Person t={t} who="w" x={1720} y={510} s={0.76} look={r > 0.1 ? 0.5 : -0.5} arm={io(t, u - 0.2, u + 0.5, 0.2)} />
      <Letter x={r > 0 ? mix(1600, hx + 40, out3(r)) : mix(hx + 60, 1600, f)} y={hy - 60 - Math.sin((r > 0 ? r : f) * 3.1) * (r > 0 ? 110 : 40)} s={0.42} rot={r * -360} />
    </g><path d="M960 0V1080" stroke={C.gold} strokeWidth={8} />
  </Svg><Foot from={870} />
    <Tag t={t} at={o + 0.1} n={1} x={90} y={112} /><Label t={t} at={o + 0.2} x={90} y={196} w={860} size={54} align="left" serif>なぜ、今からでも間に合う？</Label>
    <Tag t={t} at={b} n={2} x={1040} y={112} /><Label t={t} at={b + 0.1} x={1040} y={196} w={860} size={54} align="left" serif>なぜ、丁寧さが裏目に出る？</Label>
  </AbsoluteFill>;
};

// 0016 女性の部屋。届いた中身は包まれたまま。窓の外は、クリスマスの夜から初日の出へ
const P11: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('0016', '「実は'), no = K('0016', 'もし断られ'), ny = K('0016', '年明け'), k = on(t, ny - 0.3, 1.4), a = o + 0.3, [hx, hy] = hand(1390, 440, 0.92, 0.7, -1);
  return <AbsoluteFill><Cam t={t} a={o} b={o + 7.5} to={[1.04, 0, 0]}><Svg><Room t={t} who="w" sofaX={1390}>
    <defs><clipPath id="p11w"><rect x={206} y={136} width={428} height={388} /></clipPath></defs><g clipPath="url(#p11w)" opacity={k}><rect x={200} y={130} width={440} height={400} fill="#d9606a" /><NewYear x={420} y={390} k={k} s={1.15} /></g><path d="M200 130h440v400h-440z" fill="none" stroke={C.gold} strokeWidth={8 * k} />
    <Tree t={t} x={190} y={860} s={0.62} />
    <Person t={t} who="w" x={1390} y={440} s={0.92} look={-0.5} arm={0.7} surprise={io(t, w - 0.1, w + 1.2, 0.2)} blush={on(t, w)} /><Mini x={hx - 12} y={hy - 24} rot={-14} />
  </Room>
    <Phone x={770} y={165} s={0.88} glow={0.6 + 0.4 * Math.sin(t * 2)}><Tx x={230} y={86} s={36}>あの男性</Tx><path d="M14 112H446" stroke="rgba(255,255,255,.2)" strokeWidth={3} />
      <g transform={`translate(230,360) scale(${back(lin(t, a, a + 0.6))}) rotate(${Math.sin(t * 5) * 1.6 * (1 - lin(t, w, w + 1))})`}><rect x={-190} y={-120} width={380} height={240} rx={26} fill="#8fe3ad" /><rect x={-28} y={-120} width={56} height={240} fill={C.red} /><rect x={-190} y={-26} width={380} height={52} fill={C.red} /><circle r={74} fill={C.white} stroke={C.gold} strokeWidth={7} /><Tx x={0} y={36} s={104} c={C.red}>？</Tx></g>
      <rect x={34} y={650} width={392} height={64} rx={32} fill="none" stroke="#3d6b52" strokeWidth={4} /></Phone>
  </Svg></Cam><Foot from={860} />
    <Bubble t={t} at={w} until={no + 0.3} x={1330} y={150} size={60} rows={['実は待ってた']} tone="gold" />
    <Label t={t} at={ny - 0.2} x={170} y={552} w={560} size={48} serif color={C.cyan}>断られても、年明けへ</Label>
    <Tag t={t} at={no + 0.4} n={3} x={1290} y={112} /><Label t={t} at={no + 0.5} x={1290} y={192} w={620} size={54} align="left" serif>喜ばれる誘い方とは？</Label>
  </AbsoluteFill>;
};

// 0017 伏せたスマホの前で、4本のキャンドルが順番に灯る（この先の4つの章）
const P12: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('0017', '知っておく'), j = K('0017', '順番'), xs = [800, 1050, 1300, 1550], lit = (i: number) => on(t, o + 0.5 + i * ((j + 0.4 - o - 0.5) / 3), 0.6), sum = xs.reduce((s, _, i) => s + lit(i), 0) / 4;
  return <AbsoluteFill><Bed c="g" /><Svg><defs><radialGradient id="cg28"><stop offset="0" stopColor="#ffd98a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="#020d08" opacity={0.5 * (1 - sum)} /><Snow t={t} n={40} k={0.4} />
    <Person t={t} who="m" x={330} y={400} s={1.05} arm={0.75} smile={0.3} nod={6 * Math.max(0, Math.sin(t * 2))} />
    <rect y={770} width={1920} height={310} fill="#8c1a2a" /><rect y={770} width={1920} height={14} fill={C.gold} />
    <path d="M700 752Q1175 690 1650 752Q1660 800 1175 806Q690 800 700 752z" fill="#1d7a4a" />{Array.from({length: 26}, (_, i) => <path key={i} d="M0 0Q-14 -34 0 -62Q14 -34 0 0z" fill={i % 2 ? '#2fa866' : '#17603b'} transform={`translate(${712 + i * 37},${772 + Math.sin(i * 1.7) * 14}) rotate(${-50 + (i * 47) % 100})`} />)}{Array.from({length: 9}, (_, i) => <circle key={i} cx={760 + i * 104} cy={776 + (i % 2) * 12} r={13} fill={C.rose} />)}
    {xs.map((x, i) => { const k = lit(i); return <g key={i}><rect x={x - 36} y={430} width={72} height={322} rx={10} fill={C.red} /><rect x={x - 36} y={430} width={72} height={28} rx={10} fill="#e0566a" />{k > 0 && <g transform={`translate(${x},${430 + 100}) scale(1.7)`} opacity={k}><Candle28f t={t + i} /></g>}<circle cx={x} cy={600} r={32} fill={k > 0.3 ? C.cyan : '#5a0d18'} /><Tx x={x} y={616} s={42} c={k > 0.3 ? C.ink : C.white}>{i + 1}</Tx></g>; })}
    <g transform="translate(420,800)"><path d="M-10 30L40 0H250L240 30z" fill="#0a2117" stroke="#5d8a73" strokeWidth={5} /><circle cx={70} cy={13} r={6} fill="#5d8a73" /></g>
  </Svg><Foot from={860} />
    <Label t={t} at={a} x={620} y={140} w={1240} size={70} serif color={C.cyan}>知っておくだけで、結果が変わる</Label>
  </AbsoluteFill>;
};
/** 炎だけ（キャンドル本体は別に描く） */
const Candle28f: React.FC<{t: number}> = ({t}) => { const f = 1 + 0.1 * Math.sin(t * 7); return <><circle cy={-86} r={110 * f} fill="url(#cg28)" /><path d={`M0 ${-60 - 44 * f}C16 -84 14 -66 0 -60C-14 -66 -16 -84 0 ${-60 - 44 * f}z`} fill="#ffc45e" /><path d={`M0 ${-60 - 24 * f}C7 -76 6 -66 0 -62C-6 -66 -7 -76 0 ${-60 - 24 * f}z`} fill="#fff3cf" /></>; };

export const SCENES: Scene[] = [
  {from: '0001', comp: P1}, {from: '0003', comp: P2}, {from: '0004', comp: P3, in: 'slide'}, {from: '0005', comp: P4}, {from: '0007', comp: P5, in: 'wipe'}, {from: '0008', comp: P6}, {from: '0009', comp: P7, in: 'slide'},
  {from: '0010', comp: P8}, {from: '0013', comp: P9}, {from: '0014', comp: P10, in: 'wipe'}, {from: '0016', comp: P11}, {from: '0017', comp: P12},
];
