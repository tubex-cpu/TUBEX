// パート3（3001〜3056）「5つの見極め基準」。時刻はすべて clock(3) の L／E／K で台本の行と言葉から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter28';
import {C, Cam, F, Label, P, Telop28, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble28, DinnerStage, Foot, HeadView, INK28, Person, Talk, WOMAN28, type Face} from '../cast';

const {L, E, K} = clock(3);
const GOLD = '#ffe2a8', GRAY = '#6d7387';
const on = (t: number, a: number, d = 0.6) => out3(lin(t, a, a + d));
const ease = (x: number) => x * x * (3 - 2 * x);
const Svg: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 1}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>{children}</svg>;
const Tx: React.FC<{x: number; y: number; size?: number; fill?: string; serif?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, size = 40, fill = C.white, serif, a = 'middle', o = 1, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={size} fill={fill} opacity={o}>{children}</text>;
/** 硬貨。金＝高いコスト、銀＝タダで出せる小銭 */
const Coin: React.FC<{x: number; y: number; r?: number; s?: string; size?: number; silver?: boolean; rot?: number; o?: number; sx?: number}> = ({x, y, r = 90, s = '', size, silver, rot = 0, o = 1, sx = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${sx},1)`} opacity={o}>
    <circle cy={r * 0.09} r={r} fill={silver ? '#4d556a' : '#7c5218'} /><circle r={r} fill={silver ? '#a5aec2' : '#e2ae45'} /><circle r={r * 0.84} fill="none" stroke={silver ? '#d9deea' : '#fff0c2'} strokeWidth={r * 0.05} />
    <text y={(size ?? r * 0.5) * 0.36} textAnchor="middle" fontFamily={F.serif} fontWeight={900} fontSize={size ?? r * 0.5} fill={INK28}>{s}</text>
  </g>
);
/** 右上の数え札（この章でくり返す唯一の部品）。各基準の説明が終わる時に1つずつ埋まる */
const FILL = ['3017', '3022', '3028', '3035', '3040'].map((id) => E(id) - 0.7);
const Count: React.FC<{t: number; o?: number}> = ({t, o = 1}) => {
  const n = FILL.filter((f) => t >= f + 0.15).length;
  return <svg width={360} height={92} viewBox="0 0 360 92" style={{position: 'absolute', left: 1480, top: 110, opacity: o}}>
    <rect width={360} height={92} rx={18} fill="rgba(6,9,20,0.88)" stroke={C.line} strokeWidth={2} />
    {FILL.map((f, i) => { const k = back(lin(t, f, f + 0.45)); return <g key={i} transform={`translate(${38 + i * 48},46)`}><rect x={-18} y={-18} width={36} height={36} rx={6} fill="none" stroke={C.cyan} strokeWidth={3} />{t > f && <g transform={`scale(${k})`}><rect x={-18} y={-18} width={36} height={36} rx={6} fill={C.cyan} /><path d="M-10 0L-3 8L11 -9" fill="none" stroke={INK28} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>}</g>; })}
    <Tx x={304} y={60} size={40} fill={C.cyan}>{n}/5</Tx>
  </svg>;
};
const Glow: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 0.4}) => <><radialGradient id="p3-gl"><stop offset="0" stopColor="#ffb65a" /><stop offset="1" stopColor="#ffb65a" stopOpacity={0} /></radialGradient><circle cx={x} cy={y} r={r} fill="url(#p3-gl)" opacity={o} /></>;
const Dim: React.FC<{k: number; c?: string}> = ({k, c = '3,5,11'}) => <div style={{position: 'absolute', inset: 0, background: `rgba(${c},${k})`}} />;

// 章の扉：軽い「笑顔」の風船は飛んでいき、重い5枚の金貨が落ちてくる
const S0: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), cut = a + 1.7, f = lin(t, cut, cut + 2.6), by = mix(330, -160, f * f) + Math.sin(t * 2) * 8, bx = 500 + Math.sin(t * 1.6) * 14 - 40 * f;
  return <AbsoluteFill><Svg>
    <path d="M0 800H1920V1080H0z" fill="#0d1428" /><path d="M0 800H1920" stroke={C.line} strokeWidth={4} />
    <path d={f > 0 ? `M${bx} ${by + 78}q-14 60 6 ${110}` : `M${bx} ${by + 78}Q470 500 420 545`} stroke={C.white} strokeWidth={3} fill="none" />
    <ellipse cx={bx} cy={by} rx={84} ry={92} fill={C.rose} /><path d={`M${bx - 10} ${by + 90}h20l-10 -14z`} fill={C.rose} /><ellipse cx={bx - 30} cy={by - 36} rx={16} ry={26} fill="#fff" opacity={0.35} /><Tx x={bx} y={by + 18} size={50} serif>笑顔</Tx>
    <Person t={t} who="w" x={330} y={440} s={0.8} look={0.6} arm={0.8 * (1 - 0.5 * f)} surprise={io(t, cut, cut + 0.6, 0.2)} />
    {[0, 1, 2, 3, 4].map((i) => { const at = a + 0.7 + i * 0.42, k = on(t, at, 0.9), x = mix(2060, 700 + i * 250, k); return <g key={i}><ellipse cx={x} cy={806} rx={90} ry={11} fill="#000" opacity={0.5} /><Coin x={x} y={694} r={98} s={String(i + 1)} size={100} rot={(x - 700 - i * 250) * 0.58 + Math.sin(t * 1.2 + i) * 4} /></g>; })}
  </Svg><Foot from={850} />
    <Label t={t} at={a - 0.4} x={560} w={1260} y={120} size={52} color={C.cyan}>PART 3</Label>
    <Label t={t} at={a} x={560} w={1260} y={195} size={112} serif>笑顔に騙されるな</Label>
    <Label t={t} at={a + 0.6} x={560} w={1260} y={380} size={62} color={C.cyan}>高コスト投下の5つの見極め基準</Label>
  </AbsoluteFill>;
};

// 3001-3002 「笑顔」を測っていた物差しが倒れ、2本の軸が引かれる
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), ch = K('3001', '基準を'), g = K('3001', 'ガラッと'), two = K('3002', 'たった'), fall = lin(t, g, g + 0.8), ff = fall * fall, up = on(t, o + 0.4, 1.2), ax = (d: number) => 1 - out3(lin(t, L('3002') - 0.3 + d, L('3002') + 0.6 + d));
  return <AbsoluteFill><Svg>
    <Person t={t} who="w" x={960} y={430} s={0.86} look={0.6} nod={Math.sin(t * 3) * 5} o={1 - 0.86 * lin(t, two - 0.4, two)} />
    <g transform={`translate(1230,815) rotate(${ff * 96})`} opacity={1 - lin(t, L('3002') - 0.4, L('3002'))}><rect x={-10} y={-560} width={130} height={560} rx={8} fill="#d8c7a0" />{Array.from({length: 23}, (_, i) => <path key={i} d={`M-10 ${-20 - i * 24}h${i % 5 ? 26 : 50}`} stroke={INK28} strokeWidth={4} />)}<Tx x={80} y={-300} size={56} fill={INK28}>笑</Tx><Tx x={80} y={-236} size={56} fill={INK28}>顔</Tx><path d="M0 0L-44 -20V20z" transform={`translate(-14,${-40 - 440 * up})`} fill={C.rose} /></g>
    <g fill="none" stroke={C.cyan} strokeWidth={12} strokeLinecap="round"><path d="M420 800H1500M1470 770L1506 800L1470 830" pathLength={1} strokeDasharray={1} strokeDashoffset={ax(0)} /><path d="M460 836V170M430 204L460 164L490 204" pathLength={1} strokeDasharray={1} strokeDashoffset={ax(0.4)} /></g>
    {[[1580, 800, 0.5], [460, 125, 0.9]].map(([x, y, d], i) => <g key={i} opacity={1 - ax(d)} transform={`translate(${x},${y})`}><circle r={38} fill={C.cyan} /><Tx x={0} y={17} size={48} fill={INK28}>{i + 1}</Tx></g>)}
  </Svg><Foot from={850} />
    <Label t={t} at={K('3001', '「本音の')} until={L('3002')} x={110} w={680} y={260} size={76} serif align="left" color={C.rose}>本音の好意</Label>
    <Label t={t} at={ch} until={L('3002')} x={110} w={680} y={390} size={56} align="left">基準を変える</Label>
    <Telop28 t={t} at={two - 0.2} until={L('3003') + 0.3} fx="glass" y={360} size={120} rows={[[['軸は', false], ['たった2つ', true]]]} />
  </AbsoluteFill>;
};

// 3003-3004 誰の前でも同じ明るさ。あなたの前でも同じ高さ＝±0
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('3004'), you = K('3004', 'あなたに'), z = K('3004', 'プラス'), wx = mix(150, 1290, ease(lin(t, a, you + 0.4))), base = on(t, K('3003', '普段の'), 1.4), men = [430, 720, 1010, 1440];
  return <AbsoluteFill><Svg>
    <path d={`M120 420H${120 + 1680 * base}`} stroke={C.gray} strokeWidth={5} strokeDasharray="22 16" />
    {men.map((x, i) => { const hit = i < 3 ? lin(t, a + (you + 0.4 - a) * (i + 0.7) / 4, a + (you + 0.4 - a) * (i + 0.7) / 4 + 0.5) : on(t, you + 0.3); return <g key={x}>
      <circle cx={x} cy={420} r={70} fill={C.cyan} opacity={0.2 * hit} /><circle cx={x} cy={420} r={26} fill={C.cyan} opacity={hit} />{Array.from({length: 8}, (_, j) => <path key={j} d="M0 -38V-56" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" opacity={hit} transform={`translate(${x},420) rotate(${j * 45 + t * 20})`} />)}
      <Person t={t} who="m" x={x} y={600} s={0.46} ph={i} look={-0.6} col={i < 3 ? GRAY : GOLD} o={on(t, o + 0.2 + i * 0.2)} /></g>; })}
    <Person t={t} who="w" x={wx} y={560} s={0.55} walk={t > a && t < you + 0.4 ? 1 : 0} look={0.7} smile={1} nod={Math.sin(t * 5) * 5} />
    <Tx x={1440} y={520} size={34} fill={GOLD} o={on(t, you)}>あなた</Tx>
    <path d="M100 808H1820" stroke={C.line} strokeWidth={4} />
  </Svg><Foot from={840} />
    <div style={{position: 'absolute', left: 120, top: 130, width: 84, height: 84, borderRadius: 50, background: C.cyan, color: INK28, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 56, lineHeight: '82px'}}>1</div>
    <Label t={t} at={K('3003', '普段の')} x={236} y={128} w={1100} size={62} serif align="left">普段の態度からの<span style={{color: C.key, opacity: lin(t, K('3003', '差分'), K('3003', '差分') + 0.3)}}>差分</span></Label>
    <Label t={t} at={K('3003', '（ベース')} x={120} y={340} w={400} size={38} align="left" color={C.gray}>普段</Label>
    <Label t={t} at={z} x={1540} y={200} w={320} size={130} color={C.rose}>±0</Label>
  </AbsoluteFill>;
};

// 3005-3006 普段は静かな彼女が、2人きりで一気に話す。その高さの差＝差分
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), two = K('3005', '2人きり'), rel = K('3005', '表情が'), talk = K('3005', 'よく話す'), df = K('3005', '明確な'), tel = K('3006', '「普段'), h = mix(70, 420, on(t, rel, 2.4)), r = on(t, two, 0.8), cx = 510 * (1 - ease(lin(t, two - 0.7, two + 0.1)));
  const bars = (x: number, hh: number, c: string) => Array.from({length: 5}, (_, i) => { const q = hh * (0.72 + 0.28 * Math.sin(t * 7 + i * 1.4)); return <rect key={i} x={x + i * 24} y={790 - q} width={16} height={q} rx={6} fill={c} />; });
  return <AbsoluteFill><Cam t={t} a={o} b={E('3006')} to={[1.03, 0, 0]}><Svg>
    <g transform={`translate(${cx},0)`}><rect x={100} y={210} width={700} height={620} rx={26} fill="#0d1428" stroke={C.line} strokeWidth={3} />
    <Person t={t} who="m" x={190} y={520} s={0.6} col={GRAY} look={0.6} talk={0.6} /><Person t={t} who="w" x={330} y={530} s={0.58} col="#8d7a80" look={-0.6} talk={0.4} ph={3} />
    <Person t={t} who="w" x={530} y={515} s={0.62} look={0.6} droop={0.5} />
    {[0, 1, 2].map((i) => <g key={i} opacity={0.3 + 0.7 * Math.max(0, Math.sin(t * 2.4 + i * 2))}><rect x={150 + i * 90} y={330 - (i % 2) * 40} width={76} height={46} rx={18} fill={GRAY} /></g>)}
    {bars(650, 70, WOMAN28)}</g>
    <g opacity={r} transform={`translate(${(1 - r) * 80},0)`}><rect x={860} y={210} width={960} height={620} rx={26} fill="#2b1a22" stroke={C.gold} strokeWidth={4} />
      <Person t={t} who="m" x={1010} y={490} s={0.7} look={0.7} nod={Math.max(0, Math.sin(t * 3)) * 9} /><Person t={t} who="w" x={1370} y={490} s={0.7} look={-0.7} talk={0.9 * lin(t, talk, talk + 0.3)} blush={on(t, rel)} surprise={0.5 * on(t, rel) * Math.sin(t * 5)} />
      {Array.from({length: 6}, (_, i) => { const at = talk + i * 0.45; return <rect key={i} x={1130 + (i % 2) * 62} y={mix(480, 420 - i * 34, on(t, at))} width={110 - (i % 3) * 22} height={26} rx={13} fill={i % 2 ? '#ffd3d8' : C.white} opacity={on(t, at)} />; })}
      {bars(1520, h, C.key)}</g>
    <g opacity={on(t, df)}><path d="M650 720H1770" stroke={C.white} strokeWidth={4} strokeDasharray="14 12" /><path d={`M1690 ${720}V${395}M1668 ${425}L1690 390L1712 425M1668 690L1690 724L1712 690`} fill="none" stroke={C.key} strokeWidth={9} strokeLinecap="round" /></g>
  </Svg>
    <Label t={t} at={o + 0.3} x={100 + cx} w={700} y={130} size={46} color={C.gray}>普段</Label><Label t={t} at={two} x={860} w={960} y={130} size={46} color={C.cyan}>2人きり</Label>
    <Label t={t} at={df} x={1640} w={170} y={290} size={62} serif color={C.key}>差分</Label></Cam>
    <Foot /><Dim k={0.82 * lin(t, tel - 0.4, tel)} />
    <Telop28 t={t} at={tel - 0.1} until={L('3007') + 0.35} fx="plate" y={330} size={120} rows={[[['見るのは', false]], [['普段との違い', true]]]} />
  </AbsoluteFill>;
};

// 3007 重い「面倒なコスト」をかついで、坂の上のあなたの所まで登ってくる
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('3007', 'わざわざ'), c = K('3007', '「面倒な'), x = mix(260, 1190, ease(lin(t, o, E('3007') + 0.4))), y = 815 - (x - 200) * 0.29, st = on(t, c, 0.5);
  return <AbsoluteFill><Svg>
    <path d="M0 873L200 815L1300 496H1920V1080H0z" fill="#16203a" /><path d="M0 873L200 815L1300 496H1920" fill="none" stroke={C.gold} strokeWidth={6} />
    {Array.from({length: 7}, (_, i) => { const fx = 230 + i * 130; return <ellipse key={i} cx={fx} cy={838 - (fx - 200) * 0.29} rx={18} ry={7} fill={C.white} opacity={x > fx ? 0.35 : 0} transform={`rotate(-16 ${fx} ${838 - (fx - 200) * 0.29})`} />; })}
    <Person t={t} who="m" x={1610} y={236} s={0.58} col={GOLD} look={-0.7} nod={Math.sin(t * 2) * 5} />
    <g transform={`rotate(${Math.sin(t * 4.2) * 2.5} ${x} ${y})`}><Coin x={x - 62} y={y - 330} r={118} s="" rot={-14} /><g transform={`rotate(-14 ${x - 62} ${y - 330})`} opacity={st}><Tx x={x - 62} y={y - 338} size={44} fill={INK28} serif>面倒な</Tx><Tx x={x - 62} y={y - 286} size={48} fill={INK28} serif>コスト</Tx></g>
      <Person t={t} who="w" x={x} y={y - 252} s={0.56} walk={0.8} look={0.7} lean={14} /></g>
    {[0, 1, 2].map((i) => { const q = (t * 0.9 + i / 3) % 1; return <path key={i} d="M0 0q-9 14 0 20q9 -6 0 -20" fill="#9fc4ff" transform={`translate(${x + 56 + q * 40},${y - 330 - q * 50})`} opacity={1 - q} />; })}
  </Svg><Foot from={850} />
    <div style={{position: 'absolute', left: 110, top: 130, width: 84, height: 84, borderRadius: 50, background: C.cyan, color: INK28, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 56, lineHeight: '82px'}}>2</div>
    <Label t={t} at={K('3007', 'もっとも')} x={224} y={134} w={900} size={56} serif align="left" color={C.cyan}>もっとも信頼できる指標</Label>
    <Label t={t} at={w} x={1270} y={610} w={560} size={88} serif color={C.key}>わざわざ</Label>
  </AbsoluteFill>;
};

// 3008 興味のない相手にも、笑顔と相槌の小銭はいくらでもばらまける
const S5: React.FC<P> = ({o}) => {
  const t = useT(o), s = K('3008', '笑顔'), men = [860, 1200, 1540];
  return <AbsoluteFill><Svg>
    <path d="M100 800H1820" stroke={C.line} strokeWidth={4} />
    <Person t={t} who="w" x={300} y={430} s={0.82} look={0.7} arm={0.7 + 0.3 * Math.sin(t * 8)} nod={Math.sin(t * 6) * 5} />
    {men.map((x, i) => <Person key={x} t={t} who="m" x={x + 90} y={480} s={0.7} col={GRAY} look={-0.7} ph={i} nod={Math.sin(t * 4 + i) * 4} o={on(t, o + i * 0.2)} />)}
    {Array.from({length: 27}, (_, i) => { const at = s - 0.1 + i * 0.17, k = lin(t, at, at + 0.7), m = men[i % 3] - 60, c = Math.floor(i / 3), x = mix(370, m + ((c * 37) % 60) - 30, k), y = mix(480, 775 - c * 21, k) - Math.sin(k * Math.PI) * 110; return k > 0 ? <Coin key={i} x={x} y={y} r={44} silver s={i % 2 ? '相槌' : '笑顔'} size={30} rot={k < 1 ? k * 360 : (i * 47) % 30 - 15} /> : null; })}
  </Svg><Foot from={840} />
    <Label t={t} at={K('3008', '「タダで')} y={140} size={76} serif>タダで出せるコスト</Label>
    <Label t={t} at={K('3008', 'いくらでも')} y={260} size={54} color={C.gray}>いくらでも払う</Label>
  </AbsoluteFill>;
};

// 3009 金庫が開き、時間・思考・プライド・リスクの重い金貨が出る。行き先は1人だけ
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), op = on(t, o + 0.7, 0.9), it: [string, number][] = [['時間', K('3009', '貴重な時間')], ['思考', K('3009', '思考の')], ['プライド', K('3009', 'プライド')], ['リスク', K('3009', 'リスク')]], me = K('3009', '本当に'), tel = me + 1.1, mv = on(t, me, 1.4);
  return <AbsoluteFill><Svg>
    <path d="M100 806H1820" stroke={C.line} strokeWidth={4} />
    <rect x={110} y={320} width={430} height={480} rx={20} fill="#2a3350" stroke="#7f8bab" strokeWidth={10} /><rect x={150} y={360} width={350} height={400} rx={8} fill="#070b18" /><rect x={150} y={360} width={350} height={400} fill={C.cyan} opacity={0.22 * op} />
    <g transform={`translate(150,0) scale(${mix(1, 0.12, op)},1)`}><rect y={360} width={350} height={400} rx={8} fill="#3d4970" stroke="#7f8bab" strokeWidth={6} /><g transform={`translate(175,560) rotate(${out3(lin(t, o, o + 0.7)) * 200})`}><circle r={70} fill="none" stroke={C.gold} strokeWidth={14} /><path d="M-70 0H70M0 -70V70" stroke={C.gold} strokeWidth={12} /></g></g>
    {it.map(([s, at], i) => { const k = lin(t, at, at + 0.55), x = mix(320, 815 + i * 192, k) + mv * 14, y = mix(560, 700, k * k) - Math.sin(k * Math.PI) * 200; return k > 0 ? <Coin key={s} x={x} y={y} r={93} s={s} size={s.length > 3 ? 40 : s.length > 2 ? 50 : 62} rot={k < 1 ? k * 360 : mv * 12} /> : null; })}
    <Person t={t} who="w" x={630} y={450} s={0.79} look={t > me ? 0.7 : -0.7} arm={0.8 * (1 - op) + 0.5 * mv} nod={Math.sin(t * 3) * 4} />
    <g opacity={mv}><path d="M1640 110L1480 806H1800z" fill={C.cyan} opacity={0.13} /><Person t={t} who="m" x={1660} y={450} s={0.79} col={GOLD} look={-0.7} surprise={0.6 * mv} /></g>
  </Svg><Foot from={840} />
    <Label t={t} at={K('3009', '「高い')} until={tel} y={170} size={92} serif color={C.cyan}>高いコスト</Label>
    <Dim k={0.76 * lin(t, tel - 0.3, tel + 0.1)} />
    <Telop28 t={t} at={tel} until={L('3010') + 0.35} fx="thread" y={330} size={104} rows={[[['気になる相手', true], ['にしか', false]], [['絶対に差し出さない', false]]]} />
  </AbsoluteFill>;
};

// 3010-3011 5つの宝箱が並び、指を折って数える準備。箱は右上の数え札になる
const S7: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('3010', '5つの'), m = ease(lin(t, L('3011') + 0.2, L('3011') + 1.3)), cnt = K('3011', '数えながら');
  return <AbsoluteFill>
    <Svg>
      <g opacity={1 - lin(t, b - 0.5, b - 0.1)}><Person t={t} who="m" x={720} y={440} s={0.8} look={0.7} /><Person t={t} who="w" x={1200} y={440} s={0.8} look={-0.7} nod={Math.sin(t * 4) * 5} /><path d="M780 660H1140L1110 820H810z" fill="#8f7a68" /><ellipse cx={960} cy={660} rx={210} ry={26} fill="#efe6d8" /><ellipse cx={960} cy={656} rx={90} ry={12} fill="#9c4a2c" /></g>
      {[0, 1, 2, 3, 4].map((i) => { const at = b + i * 0.22, k = back(lin(t, at, at + 0.5)), x = mix(400 + i * 280, 1518 + i * 48, m), y = mix(560 - (1 - k) * 160, 156, m), s = mix(1, 0.16, m); return <g key={i} transform={`translate(${x},${y + Math.sin(t * 2 + i) * 5 * (1 - m)}) scale(${s})`} opacity={lin(t, at, at + 0.2) * (1 - lin(t, L('3011') + 1.2, L('3011') + 1.4))}>
        <rect x={-112} y={-40} width={224} height={150} rx={12} fill="#6b3f20" stroke={C.gold} strokeWidth={9} /><path d="M-112 -40Q-112 -122 0 -122T112 -40z" fill="#83502b" stroke={C.gold} strokeWidth={9} /><circle cy={-4} r={44} fill={C.cyan} /><Tx x={0} y={18} size={60} fill={INK28}>{i + 1}</Tx></g>; })}
      <g opacity={lin(t, L('3011') + 0.7, L('3011') + 1.1)}>
        <Person t={t} who="m" x={420} y={430} s={0.86} look={0.8} nod={Math.sin(t * 3) * 5} />
        <g transform="translate(1110,650)">{[[62, -176, 9], [8, -200, 2], [-46, -184, -5], [-98, -140, -13], [84, -118, 56]].map(([x, h, q], i) => { const k = on(t, cnt - 1.1 + i * 0.4, 0.3); return <rect key={i} x={-23} y={mix(10, h, k)} width={46} height={80 - mix(10, h, k)} rx={23} fill="#e8dccb" stroke="#8f7a68" strokeWidth={4} opacity={i === 4 ? lin(k, 0.05, 0.3) : 1} transform={`translate(${x},${i === 4 ? 60 : 0}) rotate(${q},0,60)`} />; })}<rect x={-134} y={0} width={228} height={170} rx={56} fill="#e8dccb" /></g></g>
    </Svg>
    <Label t={t} at={K('3010', '最近の')} until={b - 0.1} y={170} size={58} color={C.gray}>最近の食事／これからのデート</Label>
    <Label t={t} at={K('3010', '「本命度')} until={L('3011') + 0.5} y={150} size={52} color={C.gray}>本命度を見抜く</Label>
    <Label t={t} at={b} until={L('3011') + 0.5} y={225} size={96} serif><span style={{color: C.key}}>5つ</span>の高コスト行動</Label>
    <Bubble28 t={t} at={K('3011', '自分が') + 1.0} x={330} y={180} think rows={['いくつ当てはまる？']} size={48} tone="gold" />
    <Count t={t} o={lin(t, L('3011') + 1.1, L('3011') + 1.5)} /><Foot from={840} />
  </AbsoluteFill>;
};

// 3012-3013 1つ目 時間枠。職場のすぐ隣の店で2時間＝ついでの枠
const S8: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('3013'), m = ease(lin(t, a - 0.4, a + 0.5)), near = K('3013', '職場の'), h2 = K('3013', '2時間'), tsu = K('3013', '「ついで'), low = K('3013', '低コスト'), wx = mix(420, 850, ease(lin(t, near - 0.3, h2 + 0.3)));
  const cx = mix(960, 1230, m), cy = mix(560, 340, m), cs = mix(1, 0.55, m), pie = 60 * on(t, h2, 1), rad = (pie - 90) * Math.PI / 180;
  return <AbsoluteFill><Svg>
    <g opacity={m}><path d="M0 806H1920V1080H0z" fill="#0d1428" /><path d="M80 806H1840" stroke={C.line} strokeWidth={4} />
      <rect x={120} y={210} width={360} height={596} fill="#1c2747" stroke="#3b4a78" strokeWidth={6} />{Array.from({length: 20}, (_, i) => <rect key={i} x={152 + (i % 4) * 78} y={310 + Math.floor(i / 4) * 80} width={52} height={46} fill="#ffcf7d" opacity={((i * 7) % 5 < 2 ? 0.2 : 0.75) * (i === Math.floor(t * 1.5) % 20 ? 0.2 : 1)} />)}<Tx x={300} y={274} size={42}>職場</Tx>
      <rect x={760} y={470} width={330} height={336} fill="#3a1f26" stroke={C.gold} strokeWidth={5} /><path d="M735 470H1115L1090 540H760z" fill={C.rose} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${800 + i * 82} 470h40l4 70h-40z`} fill="#f3ece0" />)}<rect x={800} y={590} width={110} height={216} fill="#ffcf7d" opacity={0.85} /><rect x={950} y={600} width={110} height={90} fill="#ffcf7d" opacity={0.6} />
      <path d="M500 836H740" stroke={C.cyan} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
      <Person t={t} who="w" x={wx} y={590} s={0.48} walk={wx > 425 && wx < 845 ? 1 : 0} look={0.7} />
      <g transform={`translate(1540,${mix(230, 520, lin(t, tsu, tsu + 0.35) ** 2)}) `} opacity={lin(t, tsu, tsu + 0.1)}><Coin x={0} y={0} r={120} silver s="ついで" size={62} rot={Math.sin(t * 5) * 8 * Math.exp(-(t - tsu))} /></g></g>
    <g transform={`translate(${cx},${cy}) scale(${cs})`}><circle r={225} fill="#101830" stroke={C.gold} strokeWidth={18} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -196V-170" stroke={C.white} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
      {pie > 1 && <path d={`M0 0V-165A165 165 0 0 1 ${165 * Math.cos(rad)} ${165 * Math.sin(rad)}z`} fill={C.cyan} opacity={0.85} />}
      <path d="M0 0V-110" stroke={C.white} strokeWidth={16} strokeLinecap="round" transform={`rotate(${t > a ? pie : t * 12})`} /><path d="M0 0V-160" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t > a ? pie * 12 : t * 144})`} /><circle r={16} fill={C.white} /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={o + 0.2} until={a} x={100} w={560} y={420} size={190} serif color={C.cyan}>1</Label>
    <Label t={t} at={K('3012', '「時間枠')} until={a} y={150} size={92} serif>時間枠のコスト</Label>
    <Label t={t} at={h2} x={1385} w={320} y={296} size={62} color={C.cyan} align="left">2時間</Label>
    <Label t={t} at={low} x={1320} w={440} y={675} size={54} color={C.gray}>低コストな枠</Label>
    <Label t={t} at={K('3013', '平日')} x={500} w={600} y={200} size={48} color={C.white}>平日の仕事終わり</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3014 休日の昼。服を選び直し、鏡の前で支度をして、カレンダーをあなたのために空ける
const S9: React.FC<P> = ({o}) => {
  const t = useT(o), mk = K('3014', 'メイクや'), u = K('3014', 'あなたの'), op = K('3014', '空けて'), cols = [WOMAN28, '#9fc4ff', '#ffb0a0', '#ffd98a'], ci = t < mk ? 0 : Math.min(3, 1 + Math.floor((t - mk) / 0.75)), sun = lin(t, o, E('3014')), cal = on(t, u, 0.7);
  const Dress: React.FC<{x: number; y: number; c: string; s?: number}> = ({x, y, c, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0 -34q14 -14 0 -20M0 -34L-40 -8H40z" fill="none" stroke="#b9a68e" strokeWidth={5} /><path d="M-30 -6L-44 60L-26 66L-24 40L-56 210H56L24 40L26 66L44 60L30 -6Q0 22 -30 -6z" fill={c} /></g>;
  return <AbsoluteFill style={{background: 'linear-gradient(#3a2b30,#241a22)'}}><Svg>
    <path d="M0 812H1920V1080H0z" fill="#4a352c" />
    <rect x={120} y={210} width={400} height={360} rx={10} fill="#9cc7ee" stroke="#e9dcc8" strokeWidth={16} /><clipPath id="p3-win"><rect x={128} y={218} width={384} height={344} /></clipPath><g clipPath="url(#p3-win)"><circle cx={mix(180, 440, sun)} cy={330 - Math.sin(sun * 2.4) * 50} r={48} fill="#fff3c0" /><circle cx={mix(180, 440, sun)} cy={330 - Math.sin(sun * 2.4) * 50} r={84} fill="#fff3c0" opacity={0.35} /><path d="M120 570q100 -90 200 -40t210 -20v80H120z" fill="#6fae7a" /></g><path d="M320 210V570M120 390H520" stroke="#e9dcc8" strokeWidth={9} />
    <path d="M180 570L60 812H760L460 570z" fill="#fff3c0" opacity={0.1} />
    <ellipse cx={1040} cy={540} rx={150} ry={278} fill="#5d6c8c" stroke={C.gold} strokeWidth={14} /><clipPath id="p3-mir"><ellipse cx={1040} cy={540} rx={142} ry={270} /></clipPath><g clipPath="url(#p3-mir)"><Person t={t} who="w" x={1050} y={440} s={0.76} look={-0.7} col={cols[ci]} o={0.75} arm={t > mk ? 0.9 + 0.2 * Math.sin(t * 9) : 0} /><path d="M930 720L1130 300" stroke="#fff" strokeWidth={26} opacity={0.12} /></g>
    <Person t={t} who="w" x={740} y={450} s={0.8} look={0.7} col={cols[ci]} arm={t > mk ? 0.9 + 0.2 * Math.sin(t * 9) : 0} />
    <g opacity={1 - 0.9 * cal}><path d="M1290 330H1790M1310 330V812M1770 330V812" stroke="#b9a68e" strokeWidth={12} strokeLinecap="round" />{cols.map((c, i) => <Dress key={c} x={1390 + i * 100} y={392 + (i === ci ? 20 + Math.sin(t * 6) * 6 : 0)} c={c} s={0.9} />)}</g>
    <g transform={`translate(1545,${mix(-300, 520, cal)}) rotate(${Math.sin(t * 1.4) * 1.5})`}><rect x={-250} y={-220} width={500} height={460} rx={18} fill="#f3ece0" /><rect x={-250} y={-220} width={500} height={90} rx={18} fill={C.rose} /><Tx x={0} y={-155} size={50}>休日</Tx>{['土', '日'].map((d, i) => <g key={d}><rect x={-220 + i * 230} y={-105} width={210} height={310} rx={10} fill="#fff" stroke="#cbbfae" strokeWidth={4} /><Tx x={-115 + i * 230} y={-45} size={48} fill={i ? '#c81e36' : '#2c4e8a'}>{d}</Tx></g>)}
      <g transform={`translate(-115,80) scale(${back(lin(t, op, op + 0.5))})`}><circle r={86} fill={C.cyan} stroke="#8a5d1e" strokeWidth={5} /><Tx x={0} y={16} size={44} fill={INK28}>あなた</Tx></g></g>
  </Svg><Foot from={840} />
    <Label t={t} at={K('3014', '休日')} until={u} x={560} w={860} y={140} size={64} serif color={C.cyan}>休日の昼間</Label>
    <Label t={t} at={u + 0.2} x={560} w={860} y={140} size={60} serif color={C.cyan}>あなたのために空けた</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3015 断って終わる返信／代わりの日を差し出す返信。カレンダーに2つ丸がつく
const S10: React.FC<P> = ({o}) => {
  const t = useT(o), n1 = K('3015', '「すみません'), sw = K('3015', '「その日は'), d1 = K('3015', '来週の'), d2 = K('3015', 'その次の'), g = K('3015', '具体的な'), dm = lin(t, K('3015', '終わらず'), sw);
  const cell = (c: number, r: number) => [48 + c * 66, 176 + r * 92];
  return <AbsoluteFill>
    <Talk t={t} x={mix(445, 110, ease(lin(t, sw - 1.6, sw - 0.8)))} y={130} w={510} h={700} o={1 - 0.68 * dm} size={28} clockText="20:05" typing={[n1 - 1, n1]} msgs={[{at: o + 0.5, rows: ['その日、食事どうですか？'], me: true}, {at: n1, rows: ['すみません、', 'その日は予定があって……']}]} />
    <div style={{transform: `translateY(${(1 - on(t, sw - 1)) * 60}px)`, opacity: on(t, sw - 1)}}><Talk t={t} x={690} y={130} w={560} h={700} size={33} clockText="20:05" typing={[sw - 0.8, sw]} msgs={[{at: o, rows: ['その日、食事どうですか？'], me: true}, {at: sw, rows: ['その日は無理なんですが、']}, {at: d1, rows: ['来週の土曜か、']}, {at: d2, rows: ['その次の金曜なら', '空いています']}]} /></div>
    <Svg><g transform="translate(1330,260)" opacity={on(t, o + 0.9)}><rect width={492} height={470} rx={20} fill="#f3ece0" /><rect width={492} height={76} rx={20} fill="#2c3b66" />
      {'月火水木金土日'.split('').map((d, i) => <Tx key={d} x={48 + i * 66} y={52} size={34} fill={i > 4 ? '#ffb0b0' : C.white}>{d}</Tx>)}
      {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5, 6].map((c) => { const [x, y] = cell(c, r); return <circle key={`${r}${c}`} cx={x} cy={y - 40} r={9} fill="#b9ad9b" />; }))}
      {[[4, 0, n1, '✕'], [5, 1, d1, ''], [4, 2, d2, '']].map(([c, r, at, s], i) => { const [x, y] = cell(c as number, r as number), k = lin(t, at as number, (at as number) + 0.5); return i === 0 ? <Tx key={i} x={x} y={y - 24} size={52} fill="#c81e36" o={k}>{s as string}</Tx> : <g key={i} transform={`translate(${x},${y - 40}) scale(${back(k)})`}><circle r={36} fill={C.cyan} stroke={C.key} strokeWidth={6} /><path d="M-15 0L-4 12L17 -13" fill="none" stroke={INK28} strokeWidth={8} strokeLinecap="round" /></g>; })}</g></Svg>
    <Label t={t} at={g} x={1290} w={570} y={752} size={52} serif color={C.key}>具体的な代替日</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3016-3017 手帳を開き、別の予定をずらして「あなた」を入れる
const S11: React.FC<P> = ({o}) => {
  const t = useT(o), op = on(t, o, 0.9), cut = K('3016', '別の枠'), adj = K('3016', '調整'), hi = K('3016', '非常に'), tel = K('3017', '会うこと'), mv = ease(lin(t, cut, cut + 0.9)), pn = lin(t, adj, adj + 0.6);
  return <AbsoluteFill><Svg>
    <path d="M430 830H1560" stroke="#5a4334" strokeWidth={30} strokeLinecap="round" />
    <g transform="translate(990,540)"><g transform={`scale(${mix(0.05, 1, op)},1)`}><rect x={-520} y={-290} width={1040} height={560} rx={22} fill="#4a2230" /><path d="M-500 -270H-6V250H-500z" fill="#f3ece0" /><path d="M6 -270H500V250H6z" fill="#efe6d8" /></g>
      {op > 0.9 && <g>{['月', '火', '水', '木', '金', '土'].map((d, i) => { const x = i < 3 ? -480 : 30, y = -252 + (i % 3) * 168; return <g key={d}><path d={`M${x} ${y + 158}h450`} stroke="#c9bba6" strokeWidth={3} /><Tx x={x + 34} y={y + 56} size={44} fill={i === 5 ? '#2c4e8a' : '#5a4a48'}>{d}</Tx></g>; })}
        {[[-390, -240, '仕事'], [-390, 96, '仕事'], [120, -240, '仕事']].map(([x, y, s], i) => <g key={i}><rect x={x as number} y={y as number} width={320} height={64} rx={8} fill="#c4c9d6" /><Tx x={(x as number) + 160} y={(y as number) + 46} size={36} fill="#3a4258">{s}</Tx></g>)}
        <g transform={`translate(${mix(120, 120, mv)},${mix(96, -72, mv)}) rotate(${Math.sin(mv * Math.PI) * -9})`}><rect width={340} height={mix(120, 72, mv)} rx={8} fill="#e8a0a8" /><Tx x={170} y={mix(78, 52, mv)} size={42} fill="#4a1a24">別の予定</Tx></g>
        <g opacity={lin(pn, 0, 0.3)} transform={`translate(${mix(-560, 120, out3(pn))},${mix(60, 96, pn)}) rotate(${(1 - pn) * -12})`}><rect width={340} height={122} rx={8} fill={C.cyan} stroke="#8a5d1e" strokeWidth={4} /><Tx x={170} y={82} size={56} fill={INK28}>あなた</Tx></g></g>}</g>
    <Person t={t} who="w" x={270} y={440} s={0.82} look={0.7} arm={0.5 + 0.5 * io(t, cut, adj + 0.6)} droop={0.3} />
    <g opacity={lin(t, hi, hi + 0.1)}><Coin x={1680} y={mix(240, 640, lin(t, hi, hi + 0.35) ** 2)} r={122} s="時間" size={72} rot={-8 + Math.sin(t * 7) * 6 * Math.exp(-(t - hi))} /></g>
  </Svg><Foot from={850} /><Label t={t} at={hi} x={1560} w={260} y={770} size={42} color={C.cyan}>高いコスト</Label>
    <Dim k={0.8 * lin(t, tel - 0.4, tel)} /><Count t={t} />
    <Telop28 t={t} at={tel - 0.2} until={L('3018') + 0.35} fx="receipt" y={330} size={110} rows={[[['会うことに', false]], [['明確な価値', true]]]} />
  </AbsoluteFill>;
};

// 3018-3019 2つ目 思考。昼から夜まで歩く彼女の上に、ずっと浮かんでいる人
const S12: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('3019'), th = K('3019', '会って'), k = lin(t, o, E('3019') + 0.5), c = on(t, K('3019', '興味の'), 1), night = lin(k, 0.35, 0.75);
  return <AbsoluteFill style={{background: `linear-gradient(rgb(${mix(88, 10, night)},${mix(134, 15, night)},${mix(182, 38, night)}), rgb(${mix(190, 32, night)},${mix(160, 26, night)},${mix(140, 52, night)}))`}}><Dim k={0.2} /><Svg>
    <circle cx={mix(200, 1500, k)} cy={mix(420, 760, k)} r={62} fill="#fff0b8" opacity={1 - night} /><path d="M0 -62A62 62 0 1 0 50 38A50 50 0 0 1 0 -62z" fill="#f6eccb" transform={`translate(${mix(1780, 1590, k)},${mix(560, 330, night)})`} opacity={night} />
    {Array.from({length: 14}, (_, i) => { const x = ((i * 210 - (t - o) * 130) % 2940 + 2940) % 2940 - 260, h = 150 + (i * 83) % 190; return <g key={i}><rect x={x} y={806 - h} width={180} height={h} fill={`rgb(${mix(92, 20, night)},${mix(92, 26, night)},${mix(118, 50, night)})`} />{[0, 1, 2, 3].map((q) => <rect key={q} x={x + 32 + (q % 2) * 74} y={836 - h + Math.floor(q / 2) * 62} width={38} height={34} fill="#ffcf7d" opacity={0.15 + 0.75 * night} />)}</g>; })}
    <path d="M0 806H1920V1080H0z" fill="#141a2e" />
    <Person t={t} who="w" x={640} y={450} s={0.8} walk={0.9} look={0.7} />
    <g opacity={c} transform={`translate(${1120 + Math.sin(t) * 8},${400 + Math.sin(t * 1.4) * 8}) scale(${0.7 + 0.3 * c})`}>{[[0, 0, 190], [-150, 40, 110], [150, 40, 120], [-80, -80, 120], [90, -80, 120], [0, 80, 140]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#f3ece0" />)}<circle cx={-240} cy={150} r={30} fill="#f3ece0" /><circle cx={-300} cy={186} r={17} fill="#f3ece0" /><Person t={t} who="m" x={0} y={-10} s={0.44} col="#d99a2c" look={-0.6} nod={Math.sin(t * 3) * 5} /></g>
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.2} until={a + 0.1} x={110} w={220} y={130} size={190} serif align="left" color={C.white}>2</Label>
    <Label t={t} at={K('3018', '「事前')} until={a + 0.1} x={260} w={1180} y={190} size={80} serif align="left">事前・事後の思考コスト</Label>
    <Label t={t} at={th} x={110} w={1000} y={150} size={68} serif align="left">会っていない時間にも</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3020 雑談の中身を瓶に入れて棚にとってある。後日その1つを持ち出してくる
const S13: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('3020', '「そういえば'), rem = K('3020', '覚えていて'), it: [string, number, string][] = [['仕事', K('3020', '仕事の'), 'M-46 -20H46V40H-46zM-18 -20V-38H18V-20M-46 6H46'], ['好きな食べ物', K('3020', '好きな'), 'M-50 -6H50C46 34 20 42 0 42S-46 34 -50 -6zM-20 -20q-10 -14 0 -26M8 -20q-10 -14 0 -26'], ['趣味', K('3020', '趣味'), 'M-50 -22H-22L-12 -38H12L22 -22H50V38H-50zM0 -8a20 20 0 1 0 0.1 0']];
  return <AbsoluteFill><Svg>
    <rect x={530} y={596} width={840} height={24} rx={6} fill="#7a4d2c" /><path d="M600 620v60M1300 620v60" stroke="#5a3820" strokeWidth={16} />
    <Person t={t} who="m" x={300} y={450} s={0.8} look={0.7} talk={t < rem ? 0.8 : 0} dim={0.5 * lin(t, rem, rem + 0.5)} />
    <Person t={t} who="w" x={1610} y={450} s={0.8} look={-0.7} arm={on(t, q)} talk={t > q ? 0.6 : 0} nod={Math.sin(t * 3) * 5} />
    {it.map(([s, at, d], i) => { const k = lin(t, at, at + 0.8), p = i === 0 ? ease(lin(t, q - 0.3, q + 0.7)) : 0, jx = mix(660 + i * 270, 1440, p), jy = mix(596, 710, p) - Math.sin(p * Math.PI) * 60; return <g key={s}>
      <g transform={`translate(${jx},${jy})`}><rect x={-84} y={-176} width={168} height={176} rx={26} fill="rgba(200,225,255,0.12)" stroke="#bcd0ea" strokeWidth={5} /><rect x={-72} y={mix(-260, -202, on(t, at + 0.8, 0.4))} width={144} height={30} rx={8} fill={C.gold} opacity={lin(t, at + 0.7, at + 1)} />{k >= 1 && <circle cy={-86} r={62} fill={C.cyan} opacity={0.2 + 0.12 * Math.sin(t * 3 + i)} />}</g>
      {k > 0 && <path d={d} fill="none" stroke={C.cyan} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" transform={`translate(${k < 1 ? mix(380, 660 + i * 270, k) : jx},${k < 1 ? mix(420, 510, k) - Math.sin(k * Math.PI) * 120 : jy - 86})`} />}
      <Tx x={660 + i * 270} y={668} size={34} fill={p > 0 ? C.gray : C.white} o={lin(t, at, at + 0.4)}>{s}</Tx></g>; })}
    <path d="M100 812H1820" stroke={C.line} strokeWidth={4} />
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.3} until={q - 0.1} x={110} w={1000} y={150} size={56} align="left" color={C.gray}>以前の、ちょっとした雑談</Label>
    <Label t={t} at={rem} x={530} w={840} y={725} size={58} serif color={C.cyan}>覚えている</Label>
    <Bubble28 t={t} at={q} x={700} y={170} side="r" tone="rose" size={40} rows={['そういえば、この前おっしゃっていた', 'あの件どうなりました？']} /><Count t={t} />
  </AbsoluteFill>;
};

// 3021 流れ作業で刷られる定型文／帰ってすぐ映画を調べて送ってくる
const S14: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('3021', '「〇〇さん'), look = K('3021', '帰って'), han = K('3021', '反芻'), say = K('3021', '「今日は'), d = lin(t, q - 0.5, q), pr = (t - o) % 1.5, txt = 'あの映画'.slice(0, Math.floor(lin(t, look - 1.2, look) * 4.99));
  return <AbsoluteFill>
    {d < 1 && <Svg o={1 - d}>
      <rect x={80} y={640} width={1760} height={36} rx={18} fill="#39435f" />{Array.from({length: 12}, (_, i) => <circle key={i} cx={160 + i * 145} cy={690} r={24} fill="none" stroke="#6b7690" strokeWidth={8} strokeDasharray="20 12" transform={`rotate(${t * 120} ${160 + i * 145} 690)`} />)}
      {Array.from({length: 7}, (_, i) => { const x = 380 + (i - 2) * 480 + ((t - o) / 1.5) * 480 - 960; return x < 1700 && x > -100 ? <g key={i} transform={`translate(${x},530)`}><rect x={-225} y={-88} width={450} height={196} rx={14} fill="#d5cfc4" />{x > 370 && t - ((x - 380) / 480) * 1.5 > say - 0.5 && <><Tx x={0} y={-8} size={29} fill="#4b4654">今日はありがとうございました、</Tx><Tx x={0} y={48} size={34} fill="#4b4654">楽しかったです</Tx></>}</g> : null; })}
      <g transform={`translate(380,${mix(292, 372, Math.max(0, 1 - Math.min(pr, 1.5 - pr) * 5))})`}><rect x={-150} y={0} width={300} height={70} rx={10} fill="#8c4a52" /><rect x={-34} y={-170} width={68} height={172} rx={30} fill="#6d3a42" /></g>
    </Svg>}
    <Label t={t} at={K('3021', '定型文')} until={q - 0.1} x={560} w={880} y={190} size={100} serif color={C.gray}>定型文</Label>
    {d > 0 && <div style={{position: 'absolute', inset: 0, opacity: d}}><Svg>
      <path d="M470 812V330" stroke="#5b4636" strokeWidth={10} /><path d="M400 340L430 240H510L540 340z" fill="#ffcf7d" /><path d="M400 340L240 812H700L540 340z" fill="#ffcf7d" opacity={0.1} />
      <Person t={t} who="w" x={270} y={450} s={0.8} look={0.7} arm={0.55} droop={0.25} />
      <rect x={600} y={270} width={590} height={400} rx={20} fill="#101830" stroke="#4c5a80" strokeWidth={6} /><rect x={640} y={306} width={510} height={70} rx={35} fill="#f3ece0" /><circle cx={682} cy={338} r={15} fill="none" stroke={INK28} strokeWidth={6} /><path d="M693 349l13 13" stroke={INK28} strokeWidth={6} strokeLinecap="round" /><Tx x={726} y={354} size={36} fill={INK28} a="start">{txt + (Math.sin(t * 8) > 0 ? '|' : '')}</Tx>
      <g opacity={on(t, look)}><rect x={650} y={410} width={230} height={220} rx={10} fill="#3a1f33" /><g transform={`translate(765,520) rotate(${(t - look) * (t > han - 0.4 ? -150 : 40)})`}><circle r={78} fill="none" stroke={C.cyan} strokeWidth={9} /><circle r={14} fill={C.cyan} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cy={-46} r={16} fill={C.cyan} opacity={0.8} transform={`rotate(${i * 72})`} />)}</g>{[0, 1, 2, 3].map((i) => <rect key={i} x={915} y={424 + i * 52} width={(230 - (i % 3) * 50) * on(t, look + 0.3 + i * 0.2)} height={20} rx={10} fill="#6b7690" />)}</g>
    </Svg>
      <Talk t={t} x={1270} y={220} w={560} h={600} size={33} clockText="22:50" typing={[q - 0.4, q + 0.3]} msgs={[{at: q + 0.3, rows: ['〇〇さんが話していた', 'あの映画、']}, {at: look, rows: ['帰ってすぐ', '調べてみました']}]} />
      <Label t={t} at={K('3021', '当日の')} x={560} w={670} y={705} size={52} serif color={C.key}>当日の会話の中身を反芻</Label></div>}
    <Foot from={850} /><Count t={t} />
  </AbsoluteFill>;
};

// 3022 彼女の頭の中の時計が、あなたの時間で金色に満ちていく
const S15: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('3022', '「あなた'), v = ease(lin(t, o + 0.4, E('3022'))) * 0.98, a = v * 2 * Math.PI - Math.PI / 2;
  return <AbsoluteFill><Svg><HeadView x={520} y={720} s={1.65} who="w">
    <g transform="translate(0,-150)"><path d={`M0 0V-138A138 138 0 ${v > 0.5 ? 1 : 0} 1 ${138 * Math.cos(a)} ${138 * Math.sin(a)}z`} fill={C.cyan} opacity={0.75} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -146V-128" stroke={C.white} strokeWidth={5} transform={`rotate(${i * 30})`} />)}<circle r={82} fill="#131a30" /><Person t={t} who="m" x={0} y={-20} s={0.19} col={GOLD} look={0.6} /><path d="M0 -84V-138" stroke={C.white} strokeWidth={8} strokeLinecap="round" transform={`rotate(${v * 360})`} /></g>
  </HeadView></Svg><Foot /><Count t={t} />
    <Label t={t} at={K('3022', '相手の')} until={q} x={960} w={860} y={440} size={60} color={C.gray}>彼女の頭の中に</Label>
    <Telop28 t={t} at={q} until={E('3022') - 0.3} fx="pour" x={930} w={920} y={360} size={104} rows={[[['あなたのことを', false]], [['考える時間', true]]]} />
  </AbsoluteFill>;
};

/** 鎧。Person と同じ (x,y,s,向き) に重ねる。k＝部品ごとの着ている度合い（兜・肩・胴・腰）0 で外れて落ちる */
const PCS: [string, number, number, number][] = [['M-20 -170Q-20 -196 4 -196Q28 -196 28 -170L24 -170Q22 -178 4 -178L-6 -178V-152H-20z', -70, 116, -80], ['M-26 -142Q-26 -152 0 -146Q26 -152 26 -142L22 -126H-22z', 64, 118, 60], ['M-20 -126H20L24 -98H-24z', -96, 92, -40], ['M-25 -95H25L34 -56H-34z', 92, 52, 30]];
const Armor: React.FC<{x: number; y: number; s: number; dir?: number; k: number[]; from?: number}> = ({x, y, s, dir = 1, k, from}) => <g transform={`translate(${x},${y}) scale(${3 * s * dir},${3 * s}) translate(0,146)`}>
  {PCS.map(([d, dx, dy, r], i) => { const q = 1 - k[i]; return <g key={i} transform={from !== undefined ? `translate(${(i % 2 ? 150 : -150) * q},${[8, -4, 62, 42][i] * q}) rotate(${r * 0.4 * q} 0 ${[-172, -138, -112, -76][i]})` : `translate(${dx * q},${dy * q * q}) rotate(${r * q} 0 -110)`} opacity={from !== undefined ? Math.max(k[i], lin(from, i * 0.2, i * 0.2 + 0.4)) : 1}><path d={d} fill="#8d9ab5" stroke="#e2e9f7" strokeWidth={2.4} strokeLinejoin="round" /></g>; })}
</g>;

// 3023-3024 3つ目 プライド。外の彼女は鎧を着ている
const S16: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3024', '「ちゃんと'), b = K('3024', '「感じの'), y = K('3024', '鎧'), k = [on(t, a, 0.6), on(t, a + 0.5, 0.6), on(t, b, 0.6), on(t, b + 0.4, 0.6)], sh = lin(t, y, y + 0.9);
  return <AbsoluteFill><Svg>
    <ellipse cx={960} cy={812} rx={280} ry={26} fill="#1a2443" />
    <Person t={t} who="w" x={960} y={440} s={0.82} look={0.6} /><Armor x={960} y={440} s={0.82} k={k} from={lin(t, o + 1.6, o + 3.4)} />
    {sh > 0 && sh < 1 && <path d="M-40 -330L40 -330L-20 330H-100z" fill="#fff" opacity={0.35 * Math.sin(sh * Math.PI)} transform={`translate(${mix(820, 1120, sh)},600)`} />}
    {[[650, 540, 880, 430, a], [1270, 600, 1060, 590, b]].map(([x1, y1, x2, y2, at], i) => <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={C.white} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at)} />)}
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.2} x={110} w={200} y={130} size={190} serif align="left" color={C.cyan}>3</Label>
    <Label t={t} at={K('3023', '「プライド')} x={270} w={1150} y={160} size={76} serif align="left">プライドのコスト<span style={{fontSize: 50, color: C.gray, opacity: lin(t, K('3023', '（素の'), K('3023', '（素の') + 0.3)}}>　素の開示</span></Label>
    <Label t={t} at={a} x={110} w={540} y={500} size={52} align="right" from="left">ちゃんとした自分</Label>
    <Label t={t} at={b} x={1290} w={540} y={565} size={52} align="left" from="right">感じのいい自分</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3025 鎧のままの会話。言葉は硬い板のように並び、近づく矢印は鎧にはじかれる
const S17: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3025', '仕事の'), b = K('3025', '流行り'), c = K('3025', '鎧を'), ph = ((t - o) % 1.9) / 1.9, hit = ph > 0.55, ax = hit ? mix(1180, 960, lin(ph, 0.55, 1)) : mix(560, 1180, lin(ph, 0, 0.55));
  return <AbsoluteFill><Svg>
    {Array.from({length: 9}, (_, i) => <rect key={i} x={140 + i * 190} y={270 + (i % 3) * 18} width={34} height={110 - (i % 3) * 18} rx={8} fill={['#4a2f3c', '#2f4a4a', '#5a4a2c'][i % 3]} opacity={0.55} />)}<path d="M100 382H1820" stroke="#5b4636" strokeWidth={10} />
    <Person t={t} who="m" x={440} y={500} s={0.8} col={GRAY} look={0.7} nod={Math.sin(t * 3) * 6} />
    <Person t={t} who="w" x={1340} y={500} s={0.8} look={-0.7} talk={0.5} /><Armor x={1340} y={500 + Math.sin(t * 1.7) * -3} s={0.8} dir={-1} k={[1, 1, 1, 1]} />
    <g transform={`translate(${ax},${600 + (hit ? lin(ph, 0.55, 1) * 130 : 0)}) rotate(${hit ? lin(ph, 0.55, 1) * 220 : 0})`} opacity={hit ? 1 - lin(ph, 0.8, 1) : 1}><path d="M-60 0H30M30 -20L62 0L30 20z" stroke={C.rose} strokeWidth={12} fill={C.rose} strokeLinejoin="round" /></g>
    {hit && <g transform="translate(1235,600)" opacity={1 - lin(ph, 0.6, 0.85)}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-14 0H${-34 - 60 * lin(ph, 0.55, 0.8)}`} stroke={C.white} strokeWidth={6} strokeLinecap="round" transform={`rotate(${-60 + i * 30})`} />)}</g>}
    <path d="M0 730H1920V1080H0z" fill="#3a2520" /><path d="M0 730H1920" stroke="#8a5d3c" strokeWidth={10} />
    {[['仕事の愚痴', a, 560], ['流行りのグルメ', b, 960]].map(([s, at, x]) => <g key={s as string} transform={`translate(${mix(1200, x as number, on(t, at as number))},${190}) `} opacity={on(t, at as number)}><rect x={-190} y={-60} width={380} height={112} rx={8} fill="#8d9ab5" stroke="#e2e9f7" strokeWidth={5} />{[[-172, -42], [172, -42], [-172, 34], [172, 34]].map(([p, q]) => <circle key={`${p}${q}`} cx={p} cy={q} r={7} fill="#4d5870" />)}<Tx x={0} y={14} size={46} fill={INK28}>{s as string}</Tx></g>)}
  </Svg><Foot from={800} />
    <Label t={t} at={c} y={760} size={60} serif color={C.white}>鎧を着たままできる会話</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3026-3027 鎧が1枚ずつ外れ、家での抜けた姿とコンプレックスを見せる
const S18: React.FC<P> = ({o}) => {
  const t = useT(o), of = [K('3026', 'その鎧'), K('3027', '家では'), K('3027', 'コンプ'), K('3027', '弱みや')], q1 = L('3027'), h = K('3027', '家では'), q2 = K('3027', '「本当は'), end = K('3027', 'という', 0), k = of.map((a) => 1 - lin(t, a, a + 0.7)), hm = io(t, h - 0.2, q2 + 0.2);
  return <AbsoluteFill><Svg>
    <Glow x={1450} y={560} r={mix(250, 460, lin(t, o, E('3027')))} o={0.1 + 0.4 * lin(t, o, E('3027'))} />
    <Person t={t} who="m" x={270} y={470} s={0.78} look={0.7} nod={Math.max(0, Math.sin(t * 2.4)) * 9} />
    <Person t={t} who="w" x={1450} y={470} s={0.78} look={-0.7} blush={lin(t, h, h + 0.5)} droop={0.5 * io(t, q2, end)} talk={(t > q1 && t < end) ? 0.5 : 0} /><Armor x={1450} y={470} s={0.78} dir={-1} k={k} />
    <g opacity={hm} transform="translate(860,610)"><path d="M-330 -90L0 -230L330 -90V200H-330z" fill="#23304f" stroke={C.gold} strokeWidth={7} strokeLinejoin="round" /><rect x={-250} y={40} width={380} height={110} rx={26} fill="#6d3a42" /><rect x={-270} y={-10} width={70} height={160} rx={24} fill="#8c4a52" /><g transform="translate(-160,60) rotate(-84)"><Person t={t} who="w" x={0} y={0} s={0.44} lid={1} /></g>
      {[[190, 160, 20], [240, 120, -30], [160, 100, 60]].map(([x, y, r], i) => <path key={i} d="M-26 -20H26L18 24H-18z" fill={['#9fc4ff', '#ffb0a0', '#f3ece0'][i]} transform={`translate(${x},${y}) rotate(${r + Math.sin(t * 2 + i) * 5})`} />)}{[0, 1, 2].map((i) => { const z = (t * 0.6 + i / 3) % 1; return <Tx key={i} x={-190 + z * 60} y={-30 - z * 70} size={26 + z * 20} o={1 - z} fill={C.white}>z</Tx>; })}</g>
    <g opacity={io(t, of[3] - 1.2, E('3027') + 2)}>{[-1, 1].map((d) => <path key={d} d={`M860 ${620}q${d * 120} -90 ${d * 200} 0`} fill="none" stroke={d < 0 ? C.white : C.rose} strokeWidth={9} />)}<circle cx={660} cy={640} r={70} fill="#8d9ab5" /><Tx x={660} y={654} size={34} fill={INK28}>普段</Tx><circle cx={1060} cy={640} r={70} fill={C.rose} /><Tx x={1060} y={654} size={34}>弱み</Tx></g>
    <path d="M100 822H1820" stroke={C.line} strokeWidth={4} />
  </Svg><Foot from={845} />
    <Label t={t} at={K('3026', '心が')} until={q1} x={440} w={860} y={250} size={72} serif color={C.cyan}>心が開き始める</Label>
    <Bubble28 t={t} at={q1} until={h + 0.1} x={500} y={170} side="r" size={38} rows={['実は私、周りからはしっかりしてる', 'って言われるんですけど、']} />
    <Bubble28 t={t} at={h} until={q2} x={580} y={215} side="r" size={42} tone="rose" rows={['家ではすごく抜けているんです']} />
    <Bubble28 t={t} at={q2} until={of[3] - 0.6} x={600} y={220} side="r" size={46} tone="rose" rows={['本当はこういうところに', 'コンプレックスがあって']} />
    <Label t={t} at={K('3027', '本音の')} x={500} w={740} y={300} size={62} serif color={C.rose}>本音の矛盾</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3028 脱いだ鎧の山のそばで、守りのない胸を見せる＝プライドの金貨
const S19: React.FC<P> = ({o}) => {
  const t = useT(o), c = K('3028', '信頼と'), tel = K('3028', '大きな'), b = 1 + 0.08 * Math.sin(t * 5), g = on(t, c, 1);
  return <AbsoluteFill><Svg>
    <path d="M960 0L560 812H1360z" fill="#ffcf7d" opacity={0.12} /><ellipse cx={960} cy={818} rx={420} ry={24} fill="#2a2030" />
    {[[400, 780, 100, 0], [540, 750, -20, 1], [470, 660, 190, 2], [620, 800, 8, 3]].map(([x, y, r, i]) => <path key={i} d={PCS[i][0]} fill="#6f7b95" stroke="#c3ccdf" strokeWidth={2.4} transform={`translate(${x},${y}) rotate(${r}) scale(3) translate(0,${[172, 138, 112, 76][i]})`} />)}
    <Person t={t} who="w" x={960} y={440} s={0.84} look={0.6} arm={0.5 * g} blush={0.6} />
    <path d="M0 26C-52 -8 -26 -44 0 -20C26 -44 52 -8 0 26z" fill={C.rose} transform={`translate(960,545) scale(${1.25 * b * on(t, o + 0.5)})`} />
    <Person t={t} who="m" x={1560} y={440} s={0.84} col={GOLD} look={-0.7} o={g} /><Coin x={mix(1080, 1330, g)} y={560 - Math.sin(g * Math.PI) * 90} r={86} s="プライド" size={36} o={lin(g, 0, 0.2)} />
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.3} until={tel - 0.2} y={150} size={72} serif color={C.rose}>自分の弱点を晒す</Label>
    <Dim k={0.8 * lin(t, tel - 0.4, tel)} /><Count t={t} />
    <Telop28 t={t} at={tel - 0.15} until={L('3029') + 0.35} fx="menu" y={330} size={100} rows={[[['弱みを見せるのは', false]], [['大きなプライドのコスト', true]]]} />
  </AbsoluteFill>;
};

// 3029 4つ目 異性意識。他人の恋バナは封筒に封印、あなたへは探りの電波
const S20: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3029', '（他人'), s = K('3029', '封印'), b = K('3029', 'あなたへの'), fl = on(t, s - 0.55, 0.5), sw = (t * 110) % 360, r = on(t, o + 0.9, 0.6);
  const flap = <path d={`M-250 -150L0 ${mix(-258, 50, lin(t, s - 0.3, s))}L250 -150z`} fill="#cbb89c" stroke="#a8926f" strokeWidth={4} />;
  return <AbsoluteFill><Svg>
    <g transform={`translate(560,605)`} opacity={on(t, o + 0.5)}><rect x={-250} y={-150} width={500} height={310} rx={10} fill="#e8dccb" />{t < s - 0.15 && flap}<g transform={`translate(0,${mix(-105, 0, fl)})`}><rect x={-190} y={-130} width={380} height={200} fill="#fff" opacity={1 - lin(fl, 0.8, 1)} /><Tx x={0} y={-60} size={44} fill={INK28} o={on(t, a - 0.2, 0.3) * (1 - lin(fl, 0.8, 1))}>他人の恋バナ</Tx></g><path d="M-250 160V-150L0 40L250 -150V160z" fill="#d9c9b2" />{t >= s - 0.15 && flap}<g transform={`translate(0,44) scale(${t > s ? mix(2.2, 1, on(t, s, 0.25)) : 0})`}><circle r={56} fill="#a3182f" /><circle r={40} fill="none" stroke="#e06a78" strokeWidth={5} /><Tx x={0} y={18} size={48} serif>封</Tx></g></g>
    <g transform="translate(1370,540)" opacity={r}><circle r={215} fill="#0a1a24" stroke={C.cyan} strokeWidth={8} />{[70, 140].map((q) => <circle key={q} r={q} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.4} />)}<path d="M0 0V-212A212 212 0 0 0 -150 -150z" fill={C.cyan} opacity={0.35} transform={`rotate(${sw})`} /><path d="M0 0V-212" stroke={C.cyan} strokeWidth={6} transform={`rotate(${sw})`} />
      <g opacity={on(t, b)}><circle cx={95} cy={-60} r={64 * ((t * 0.8) % 1)} fill="none" stroke={C.key} strokeWidth={5} opacity={1 - (t * 0.8) % 1} /><Person t={t} who="m" x={95} y={-62} s={0.2} col={GOLD} look={-0.5} /></g></g>
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.2} x={110} w={200} y={130} size={190} serif align="left" color={C.cyan}>4</Label>
    <Label t={t} at={K('3029', '「異性')} x={270} w={1150} y={175} size={84} serif align="left">異性意識のコスト</Label>
    <Label t={t} at={s} x={310} w={500} y={772} size={50} color={C.rose}>恋バナの封印</Label><Label t={t} at={b + 0.2} x={1070} w={600} y={768} size={54} color={C.cyan}>あなたへの探り</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3030 他の男の影が窓に映る恋愛相談。彼は灰色になり「相談役・友達枠」
const S21: React.FC<P> = ({o}) => {
  const t = useT(o), q1 = K('3030', '「今ちょっと'), q2 = K('3030', '「職場の'), oth = K('3030', '他の男性'), tel = K('3030', '「ただの'), gr = lin(t, oth, oth + 1.4), sh = on(t, q1 + 0.2, 1.6);
  return <AbsoluteFill><Cam t={t} a={o} b={E('3030')} from={[1.0, 0, 0]} to={[1.08, 0, 14]}>
    <DinnerStage t={t} warm={1 - 0.6 * gr} eaten={0.6} wine={[0.2, 0.5]} man={{col: gr > 0.5 ? GRAY : undefined, droop: gr * 0.8, nod: Math.max(0, Math.sin(t * 2.6)) * 8} as Face} woman={{talk: t > q1 && t < oth ? 0.6 : 0, blush: 0.6 * sh}}>
      <clipPath id="p3-w2"><rect x={568} y={98} width={784} height={504} /></clipPath><g clipPath="url(#p3-w2)" opacity={0.92 * sh}><Person t={t} who="m" x={mix(760, 880, sh)} y={390} s={1.1} col="#3a1230" look={0.7} /><Person t={t} who="m" x={1125} y={mix(860, 430, on(t, q2, 1.4))} s={0.9} col="#52193c" look={-0.7} ph={2} /></g>
    </DinnerStage></Cam>
    <Bubble28 t={t} at={q1} until={q2} x={850} y={120} side="r" size={42} tone="rose" rows={['今ちょっと気になる人がいて']} />
    <Bubble28 t={t} at={q2} until={oth + 0.6} x={940} y={120} side="r" size={42} tone="rose" rows={['職場の人に誘われて', '迷ってるんです']} />
    <Foot from={850} /><Dim k={0.72 * lin(t, tel - 0.4, tel)} /><Count t={t} />
    <Telop28 t={t} at={tel} until={E('3030') + 0.7} fx="stampInk" y={370} size={124} rows={[[['相談役・友達枠', true]]]} />
  </AbsoluteFill>;
};

// 3031-3032 本気の相手の前では、窓に映る他の男の影をカーテンで隠す
const S22: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3031', '他の男性'), cl = K('3031', '無意識に'), c = ease(lin(t, cl - 0.2, cl + 1.2)), px = mix(1700, 1330, on(t, a, 1.6));
  return <AbsoluteFill style={{background: 'linear-gradient(#17101c,#2a1620)'}}><Svg>
    <path d="M0 816H1920V1080H0z" fill="#1c1218" />
    <rect x={1060} y={240} width={640} height={480} fill="#1b2a52" stroke="#6a4a3c" strokeWidth={14} /><circle cx={1180} cy={330} r={34} fill="#f6eccb" /><clipPath id="p3-cw"><rect x={1067} y={247} width={626} height={466} /></clipPath><g clipPath="url(#p3-cw)"><Person t={t} who="m" x={px} y={480} s={0.9} col="#070a16" look={-0.7} walk={t < a + 1.4 ? 0.7 : 0} />
      <rect x={1060} y={240} width={mix(60, 330, c)} height={490} fill="#8c2f42" /><rect x={mix(1640, 1375, c)} y={240} width={340} height={490} fill="#8c2f42" />{Array.from({length: 7}, (_, i) => <g key={i}><path d={`M${1070 + i * mix(9, 46, c)} 240q8 240 0 490`} stroke="#5e1b2b" strokeWidth={7} fill="none" /><path d={`M${1690 - i * mix(9, 46, c)} 240q-8 240 0 490`} stroke="#5e1b2b" strokeWidth={7} fill="none" /></g>)}</g>
    <path d="M1010 232H1750" stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
    <Glow x={350} y={560} r={330} o={0.4 + 0.08 * Math.sin(t * 2)} /><Person t={t} who="m" x={350} y={450} s={0.8} col={GOLD} look={0.7} />
    <Person t={t} who="w" x={mix(700, 960, on(t, a + 0.6, 1.2))} y={450} s={0.8} look={t > L('3032') - 0.3 ? -0.7 : t > a + 0.4 ? 0.7 : -0.7} arm={0.9 * io(t, cl - 0.5, cl + 1.6)} walk={t > a + 0.5 && t < a + 1.6 ? 1 : 0} blush={0.7} />
  </Svg><Foot from={840} />
    <Label t={t} at={K('3031', '異性として')} until={L('3032') - 0.1} x={110} w={900} y={150} size={60} serif align="left" color={C.cyan}>異性として意識する相手の前</Label>
    <Bubble28 t={t} at={L('3032')} x={500} y={150} think side="r" size={50} tone="rose" rows={['誤解されたくない']} /><Count t={t} />
  </AbsoluteFill>;
};

// 3033-3034 質問1つごとに、細い綱を1歩ずつ渡ってくる
const S23: React.FC<P> = ({o}) => {
  const t = useT(o), q1 = K('3034', '「休み'), q2 = K('3034', '「普段'), r = K('3034', '「気が'), x = mix(mix(mix(230, 420, ease(lin(t, o + 0.4, q1))), 760, ease(lin(t, q1, q1 + 3))), 1130, ease(lin(t, q2, q2 + 3.4))), wob = Math.sin(t * 5.2) * (t > r - 0.4 ? 7 : t > q1 ? 3 : 0), d = Math.max(0, Math.min(1, (x - 400) / 1100)), sag = Math.sin(d * Math.PI) * 34, walk = (t > o + 0.4 && t < q1) || (t > q1 && t < q1 + 3) || (t > q2 && t < q2 + 3.4) ? 0.8 : 0;
  return <AbsoluteFill><Svg>
    <path d="M0 690H400L370 1080H0zM1500 690H1920V1080H1530z" fill="#1c2747" /><path d="M0 690H400M1500 690H1920" stroke="#5a6a98" strokeWidth={8} />
    <path d={`M400 690Q${mix(x, 950, 0.3)} ${690 + sag * 2} 1500 690`} fill="none" stroke={C.cyan} strokeWidth={8} />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${470 + i * 160} ${880 - ((t * 60 + i * 70) % 130)}v-40`} stroke="#5a6a98" strokeWidth={4} opacity={0.4} />)}
    <Person t={t} who="m" x={1660} y={394} s={0.66} col={GOLD} look={-0.7} surprise={io(t, q1, q1 + 1)} nod={Math.sin(t * 2) * 5} />
    <g transform={`rotate(${wob} ${x} ${690 + sag})`}><path d={`M${x - 130} ${540 + sag}L${x + 130} ${530 + sag}`} stroke="#c9a57a" strokeWidth={9} strokeLinecap="round" /><Person t={t} who="w" x={x} y={412 + sag} s={0.62} walk={walk} look={0.7} arm={0.4} blush={lin(t, r, r + 0.4)} /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={K('3033', 'あなた')} until={q1} x={110} w={1300} y={160} size={72} serif align="left">あなたへの<span style={{color: C.cyan}}>踏み込んだ探り</span></Label>
    <Bubble28 t={t} at={q1} until={q2 - 0.1} x={360} y={130} size={36} tone="rose" rows={['休みの日は誰と', '過ごすことが多いんですか？']} />
    <Bubble28 t={t} at={q2} until={r - 0.2} x={740} y={130} size={36} tone="rose" rows={['普段どんなタイプの女性と', '気が合うんですか？']} />
    <Bubble28 t={t} at={r} x={760} y={130} think size={36} rows={['気があると思われたら', '恥ずかしい……']} />
    <Label t={t} at={K('3034', 'リスク')} x={400} w={1100} y={760} size={60} serif color={C.rose}>リスクを伴う質問</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3035 査定台に乗った男に「恋愛対象」の札がつく
const S24: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3035', '恋愛対象'), s = K('3035', '強い');
  return <AbsoluteFill><Svg>
    <path d="M1060 80L760 760H1360z" fill={C.cyan} opacity={0.16} />{t > s && [0, 1, 2].map((i) => { const q = ((t - s) * 0.7 + i / 3) % 1; return <circle key={i} cx={1060} cy={450} r={120 + q * 360} fill="none" stroke={C.key} strokeWidth={8} opacity={(1 - q) * 0.8 * lin(t, s, s + 0.4)} />; })}
    <ellipse cx={1060} cy={690} rx={260} ry={42} fill="#d9b36a" /><path d="M800 690V760A260 42 0 0 0 1320 760V690A260 42 0 0 1 800 690z" fill="#8a5d1e" />{Array.from({length: 8}, (_, i) => { const q = Math.sin(t * 0.9 + i * 0.785); return Math.cos(t * 0.9 + i * 0.785) > 0 ? <path key={i} d={`M${1060 + q * 254} ${700 + Math.sqrt(1 - q * q) * 38}v52`} stroke="#fff0c2" strokeWidth={5} /> : null; })}
    <Person t={t} who="m" x={1060} y={365} s={0.72} col={GOLD} look={Math.sin(t * 0.9) >= 0 ? 0.7 : -0.7} />
    <g transform={`translate(1130,470) rotate(${Math.sin(t * 3) * 7}) scale(${back(lin(t, a, a + 0.5))})`}><path d="M0 0L70 60" stroke={C.white} strokeWidth={5} /><path d="M50 60L90 30H390V150H90L50 110z" fill="#f3ece0" stroke={C.rose} strokeWidth={6} /><circle cx={84} cy={84} r={9} fill={INK28} /><Tx x={238} y={110} size={60} fill="#c81e36" serif>恋愛対象</Tx></g>
    <Person t={t} who="w" x={420} y={450} s={0.8} look={0.7} arm={0.45} nod={Math.sin(t * 4) * 7} blush={0.6} /><g transform="translate(560,590) rotate(-8)"><rect x={-62} y={-84} width={124} height={164} rx={8} fill="#f3ece0" /><rect x={-26} y={-96} width={52} height={24} rx={6} fill={C.gold} />{[0, 1, 2].map((i) => <path key={i} d={`M-40 ${-38 + i * 40}l10 12 20 -24M4 ${-34 + i * 40}h40`} fill="none" stroke={i % 2 ? '#c81e36' : '#2f7a45'} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, o + 0.6 + i * 0.7, o + 1.2 + i * 0.7)} />)}</g>
  </Svg><Foot from={840} />
    <Label t={t} at={K('3035', '背負って')} until={a} x={110} w={900} y={150} size={62} serif align="left" color={C.rose}>リスクを背負って聞く</Label>
    <Label t={t} at={s} x={110} w={800} y={150} size={92} serif align="left" color={C.key}>強いサイン</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3036-3037 5つ目 具現化。店の下描きが実物になり、店の前で「またぜひ」のシャボン玉が割れる
const S25: React.FC<P> = ({o}) => {
  const t = useT(o), g = K('3036', '具現化'), a = L('3037'), q1 = K('3037', '「また'), q2 = K('3037', '「今度'), pop = K('3037', '残念'), sj = K('3037', '社交辞令'), k = on(t, g, 0.9), m = ease(lin(t, a - 0.3, a + 0.6)), ln = 1 - lin(t, o, o + 1.6);
  const Bub: React.FC<{at: number; x: number; y: number; r: number; pp: number; rows: string[]}> = ({at, x, y, r, pp, rows}) => { const q = on(t, at, 1.3), z = lin(t, pp, pp + 0.35); return <g transform={`translate(${mix(1330, x, q) + Math.sin(t * 1.2 + r) * 8},${mix(480, y, q) + Math.sin(t * 1.7) * 10}) scale(${(0.15 + 0.85 * q) * (1 + z * 0.25)})`} opacity={q}><g opacity={1 - z}><circle r={r} fill="rgba(170,210,255,0.16)" stroke="#bfe0ff" strokeWidth={5} /><path d={`M${-r * 0.7} ${-r * 0.4}Q${-r * 0.5} ${-r * 0.75} ${-r * 0.15} ${-r * 0.8}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />{rows.map((s, i) => <Tx key={i} x={0} y={(i - (rows.length - 1) / 2) * 50 + 14} size={35}>{s}</Tx>)}</g>{z > 0 && z < 1 && Array.from({length: 12}, (_, i) => <circle key={i} cy={-r * (0.9 + z * 0.4)} r={9 * (1 - z)} fill="#bfe0ff" transform={`rotate(${i * 30})`} />)}</g>; };
  return <AbsoluteFill><Svg>
    <path d="M0 812H1920V1080H0z" fill="#0d1428" />
    <g transform={`translate(${mix(1150, 330, m)},812) scale(${mix(1, 0.92, m)})`}>
      <g opacity={k}><rect x={-240} y={-440} width={480} height={440} fill="#4a2a24" /><rect x={-200} y={-250} width={170} height={250} fill="#ffcf7d" /><rect x={20} y={-250} width={180} height={150} fill="#ffcf7d" opacity={0.8} /><path d="M-270 -360H270L240 -270H-240z" fill={C.rose} /><rect x={-150} y={-425} width={300} height={52} rx={8} fill="#f3ece0" /><path d="M-90 -399H-30M30 -399H90" stroke="#8a5d1e" strokeWidth={6} /><circle cy={-399} r={12} fill={C.rose} /></g>
      <path d="M-240 0V-440H240V0zM-270 -360H270L240 -270H-240zM-200 0V-250H-30V0M20 -250H200V-100H20z" fill="none" stroke={C.white} strokeWidth={5} strokeDasharray="16 10" opacity={(1 - k) * (1 - ln)} /></g>
    <path d="M80 812H1840" stroke={C.line} strokeWidth={4} />
    <g opacity={m}><Person t={t} who="m" x={820} y={510} s={0.68} look={0.7} droop={0.8 * lin(t, sj, sj + 0.5)} nod={t < pop ? Math.sin(t * 4) * 6 : 0} /><Person t={t} who="w" x={1420} y={510} s={0.68} look={-0.7} talk={t > q1 && t < K('3037', 'という') ? 0.6 : 0} arm={0.4 + 0.3 * Math.sin(t * 6)} /></g>
    {m > 0.9 && <><Bub at={q1} x={650} y={264} r={148} pp={pop} rows={['またぜひ', '行きましょうね']} /><Bub at={q2} x={1120} y={264} r={148} pp={pop + 0.5} rows={['今度はみんなで', '飲みたいですね']} /></>}
  </Svg><Foot from={840} />
    <Label t={t} at={o + 0.2} until={a} x={110} w={200} y={130} size={190} serif align="left" color={C.cyan}>5</Label>
    <Label t={t} at={K('3036', '「未来')} until={a} x={270} w={1150} y={175} size={80} serif align="left">未来の具現化コスト</Label>
    <Label t={t} at={sj} x={680} w={740} y={230} size={120} serif color={C.gray}>社交辞令</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3038 券売機から出る券に、店・場所・体験が印字される
const S26: React.FC<P> = ({o}) => {
  const t = useT(o), it: [string, number, string][] = [['店', K('3038', '店'), 'M-44 40V-10H44V40zM-54 -10L-40 -42H40L54 -10M-12 40V8H12V40'], ['場所', K('3038', '場所'), 'M0 46C-46 -4 -34 -46 0 -46S46 -4 0 46zM0 -26a14 14 0 1 0 0.1 0'], ['体験', K('3038', '体験'), 'M-48 -34H48V34H-48zM-34 22L-10 -8L8 12L20 0L36 22M20 -18a7 7 0 1 0 0.1 0']], pr = mix(0.05, 1, lin(t, o + 0.5, it[0][1] - 0.4)), tear = on(t, K('3038', '提案'), 0.8);
  return <AbsoluteFill><Svg>
    <clipPath id="p3-tk"><rect x={400} y={316} width={1100} height={800} /></clipPath>
    <g clipPath={tear > 0 ? undefined : 'url(#p3-tk)'}><g transform={`translate(${900 - 40 * tear},${mix(-140, 565, pr) + 30 * tear}) rotate(${-3 * tear})`}><path d="M-430 -200H430V-30A34 34 0 0 0 430 38V210H-430V38A34 34 0 0 0 -430 -30z" fill="#f3ece0" /><Tx x={0} y={-128} size={46} fill="#8a5d1e">次の約束</Tx><path d="M-400 -98H400" stroke="#c9bba6" strokeWidth={4} strokeDasharray="14 10" />
      {it.map(([s, at, d], i) => { const k = on(t, at, 0.5); return <g key={s} transform={`translate(${-270 + i * 270},40)`}><rect x={-115} y={-112} width={230} height={250} rx={14} fill={k > 0 ? '#ffe9c0' : '#e2d8c8'} stroke="#c9a96a" strokeWidth={4} strokeDasharray={k > 0 ? undefined : '12 10'} /><g opacity={k} transform={`scale(${1.4 - 0.4 * k})`}><path d={d} fill="none" stroke="#c81e36" strokeWidth={7} strokeLinejoin="round" transform="translate(0,-34)" /><Tx x={0} y={104} size={54} fill={INK28} serif>{s}</Tx></g></g>; })}</g></g>
    <rect x={400} y={216} width={1000} height={100} rx={20} fill="#39435f" stroke="#7f8bab" strokeWidth={6} /><rect x={450} y={296} width={900} height={18} rx={9} fill="#05070f" /><circle cx={1340} cy={258} r={13} fill={pr < 1 ? C.key : '#6fce8a'} />
    <Person t={t} who="w" x={1660} y={450} s={0.8} look={-0.7} talk={0.5} arm={0.5} />
    <Person t={t} who="m" x={230} y={450} s={0.8} look={0.7} surprise={tear * Math.abs(Math.sin(t * 4)) * 0.6} col={tear > 0.5 ? GOLD : undefined} />
  </Svg><Foot from={840} /><Label t={t} at={o + 0.3} x={400} w={1000} y={128} size={52} color={C.cyan}>本当に見るべきもの</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3039-3040 具体名の券は壁に留まり、彼女自身を次の約束に結びつける。興味のない相手の券は白紙
const S27: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3039', '「次は'), b = K('3039', '「今度'), c = K('3039', '「次の'), lk = K('3039', '高いコスト'), n = L('3040'), z = lin(t, n - 0.3, n + 0.3), rp = on(t, c, 1.4);
  const tick = (x: number, y: number, at: number, rows: string[], r: number) => { const k = back(lin(t, at, at + 0.6)); return <g transform={`translate(${mix(420, x, k)},${mix(560, y, k)}) rotate(${r + Math.sin(t * 1.5 + x) * 1.2}) scale(${0.4 + 0.6 * k})`} opacity={lin(t, at, at + 0.2)}><path d="M-250 -105H250V-22A22 22 0 0 0 250 22V105H-250V22A22 22 0 0 0 -250 -22z" fill="#ffe9c0" stroke="#c9a96a" strokeWidth={4} />{rows.map((s, i) => <Tx key={i} x={0} y={(i - (rows.length - 1) / 2) * 60 + 20} size={rows.length > 1 ? 44 : 56} fill={INK28} serif>{s}</Tx>)}<circle cy={-88} r={15} fill={C.rose} /></g>; };
  return <AbsoluteFill><Svg>
    <g opacity={1 - z}><rect x={620} y={215} width={840} height={560} rx={16} fill="#4b3526" stroke="#7a5a3c" strokeWidth={12} />
      {rp > 0 && <path d={`M300 632C420 740 520 560 640 380Q700 280 900 270C1250 250 1330 400 1170 532`} fill="none" stroke={C.rose} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rp} />}{tick(900, 350, a + 0.4, ['おすすめしてくれた', 'あのお店'], -4)}{tick(1170, 620, b, ['〇〇の展示会'], 3)}
      <Person t={t} who="w" x={280} y={450} s={0.8} look={0.7} arm={0.7 * io(t, a, b + 1)} talk={t < c && t > a ? 0.5 : 0} blush={0.6} />
      <ellipse cx={280} cy={632} rx={56} ry={16} fill="none" stroke={C.rose} strokeWidth={10} opacity={rp} />
      <g opacity={lin(t, lk, lk + 0.1)}><Coin x={1660} y={mix(300, 590, lin(t, lk, lk + 0.35) ** 2)} r={125} s="約束" size={76} rot={Math.sin(t * 6) * 8 * Math.exp(-(t - lk))} /></g></g>
    {z > 0 && <g opacity={z}><Person t={t} who="m" x={560} y={450} s={0.8} col={GRAY} look={0.7} droop={0.7} /><g transform={`translate(1090,520) rotate(${-3 + Math.sin(t * 1.4) * 2})`}><path d="M-300 -130H300V-26A26 26 0 0 0 300 26V130H-300V26A26 26 0 0 0 -300 -26z" fill="#a9a59d" />{[-150, 0, 150].map((x) => <rect key={x} x={x - 60} y={-60} width={120} height={120} rx={12} fill="none" stroke="#6b675f" strokeWidth={5} strokeDasharray="12 10" />)}</g></g>}
  </Svg><Foot from={840} />
    <Label t={t} at={c} until={n - 0.2} x={620} w={840} y={128} size={56} serif color={C.rose}>次の約束から逃げられなくなる</Label>
    <Label t={t} at={K('3040', '絶対に')} x={740} w={700} y={690} size={64} serif color={C.white}>具体名は出さない</Label><Count t={t} />
  </AbsoluteFill>;
};

// 3041-3043 5つの箱を数えたら、地図の3つの場所へ。山頂＝4〜5は本命候補
const TER = 'M120 800V690Q300 730 470 700C560 690 560 560 660 540H1280C1370 530 1420 300 1560 270H1700Q1760 280 1800 330V800z';
const S28: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('3041', 'いくつ'), mp = K('3042', '現在地'), th = K('3042', '3つに'), a = K('3043', '4つから'), b = K('3043', '本命候補'), m = ease(lin(t, mp - 0.6, mp + 0.4)), pk = on(t, b, 0.6);
  return <AbsoluteFill><Svg>
    <g opacity={1 - m}>{[0, 1, 2, 3, 4].map((i) => { const q = Math.max(0, Math.sin(t * 2.6 - i * 0.7)); return <g key={i} transform={`translate(${480 + i * 240},${400 - q * 18})`}><rect x={-88} y={-88} width={176} height={176} rx={24} fill={C.cyan} opacity={0.12 + 0.3 * q} /><rect x={-88} y={-88} width={176} height={176} rx={24} fill="none" stroke={C.cyan} strokeWidth={9} /><Tx x={0} y={32} size={90} fill={C.cyan}>{i + 1}</Tx></g>; })}<Person t={t} who="m" x={960} y={620} s={0.44} look={Math.sin(t * 1.5)} /></g>
    <g opacity={m}><path d={TER} fill="#1f3a3a" /><path d={TER.slice(0, -5)} fill="none" stroke={C.cyan} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, mp, mp + 1.8)} />
      <clipPath id="p3-pk"><rect x={1300} y={200} width={520} height={620} /></clipPath><path d={TER} fill={C.cyan} opacity={0.32 * on(t, a)} clipPath="url(#p3-pk)" />
      {[540, 1300].map((x, i) => <path key={x} d={`M${x} 250V830`} stroke={C.white} strokeWidth={5} strokeDasharray="16 14" opacity={on(t, th + i * 0.25)} />)}
      {[330, 920, 1560].map((x, i) => { const y = [640, 480, 210][i]; return <Tx key={x} x={x} y={y} size={90} serif fill={C.white} o={on(t, th + i * 0.2) * (i === 2 ? 1 - lin(t, a - 0.2, a) : 1)}>？</Tx>; })}</g>
    {t > a - 0.2 && <g><Person t={t} who="m" x={mix(1180, 1560, ease(lin(t, a - 0.2, b)))} y={mix(394, 128, ease(lin(t, a - 0.2, b))) - 0} s={0.32} walk={t < b ? 1 : 0} look={0.7} col={GOLD} /><g transform={`translate(1700,272) scale(1,${pk})`}><path d="M0 0V-150" stroke={C.white} strokeWidth={8} /><path d={`M4 -150Q50 ${-164 + Math.sin(t * 5) * 8} 110 -142V-86Q50 ${-100 + Math.sin(t * 5) * 8} 4 -92z`} fill={C.rose} /></g></g>}
  </Svg><Foot from={845} />
    <Label t={t} at={w} until={mp - 0.4} y={160} size={80} serif>あなたは<span style={{color: C.key}}>いくつ</span>当てはまった？</Label>
    <Label t={t} at={mp} until={a} x={110} w={1100} y={150} size={72} serif align="left" color={C.cyan}>現在地</Label>
    <Label t={t} at={a} x={1310} w={500} y={560} size={92} color={C.cyan}>4〜5個</Label><Label t={t} at={b} x={1310} w={500} y={690} size={62} serif>本命候補</Label>
  </AbsoluteFill>;
};

// 3044 2人の舟は、流れにまかせて進む。こぎ急がず、減点の岩だけよける
const S29: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3044', '焦って'), b = K('3044', '減点'), f = K('3044', '自然な'), x = mix(660, 1290, ease(lin(t, o, E('3044') + 0.5))), y = 640 + Math.sin(t * 1.6) * 8 - Math.sin(lin(t, a, f) * Math.PI) * 30;
  const wave = (yy: number, sp: number, am: number) => { let d = `M0 1080V${yy}`; for (let i = 0; i <= 1920; i += 40) d += `L${i} ${yy + Math.sin(i / 80 - t * sp) * am}`; return d + 'V1080z'; };
  const rock = (rx: number, ry: number, s: string, at: number) => <g transform={`translate(${rx},${ry})`} opacity={on(t, at)}><path d="M-150 60L-110 -40L-30 -80L70 -64L140 10L160 60z" fill="#4a5168" stroke="#8a92a8" strokeWidth={6} strokeLinejoin="round" /><Tx x={0} y={26} size={42}>{s}</Tx></g>;
  return <AbsoluteFill style={{background: 'linear-gradient(#1a1f45,#5a3a50 55%,#0a1228 56%)'}}><Svg>
    <circle cx={1500} cy={470} r={120} fill="#ffcf7d" opacity={0.8} /><path d="M0 600L300 440L560 600L900 470L1250 600L1600 500L1920 600z" fill="#241a38" />
    <path d={wave(610, 1.6, 6)} fill="#22406e" />{rock(250, 580, '焦り', a)}
    <g transform={`translate(${x},${y}) rotate(${Math.sin(t * 1.6) * 2})`}><Person t={t} who="m" x={-90} y={-170} s={0.42} col={GOLD} look={0.7} /><Person t={t} who="w" x={90} y={-170} s={0.42} look={-0.7} nod={Math.sin(t * 3) * 6} blush={0.7} /><path d="M-230 -50H230Q190 60 110 66H-110Q-190 60 -230 -50z" fill="#8a5d3c" stroke="#c9905c" strokeWidth={6} /></g>
    <path d={wave(710, 2.2, 9)} fill="#17305a" />
    {[0, 1, 2, 3].map((i) => { const q = ((t * 0.35 + i / 4) % 1); return <path key={i} d="M0 0q40 -14 80 0t80 0" stroke="#bfe0ff" strokeWidth={5} fill="none" opacity={0.7 * Math.sin(q * Math.PI)} transform={`translate(${q * 1900},${740 + (i % 2) * 40})`} />; })}
    {rock(860, 790, '減点行動', b)}<path d={wave(835, 2.8, 8)} fill="#0e2040" />
  </Svg><Foot from={860} />
    <Label t={t} at={f} y={150} size={80} serif color={C.white}>自然な流れで<span style={{color: C.cyan}}>深まる</span></Label>
  </AbsoluteFill>;
};

// 3045-3046 0〜1個。額縁（枠）の中に入れられている彼
const S30: React.FC<P> = ({o}) => {
  const t = useT(o), it: [string[], number][] = [[['義理'], K('3046', '「義理')], [['断りにくさ'], K('3046', '「断り')], [['相談役・同僚枠'], K('3046', '「ただ')]], n = K('3046', '現時点');
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#141824" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 128} 0V830`} stroke="#1c2232" strokeWidth={40} />)}<path d="M0 830H1920" stroke="#3a4258" strokeWidth={14} />
    {it.map(([rows, at], i) => { const x = 420 + i * 540, k = back(lin(t, at - 0.15, at + 0.35)), inn = lin(t, at + 0.1, at + 0.6); return <g key={i} transform={`translate(${x},480) rotate(${(1 - k) * 12 + Math.sin(t * 1.1 + i) * 1}, 0, -260)`} opacity={lin(t, at - 0.15, at)}>
      <path d="M-60 -200L0 -262L60 -200" stroke="#8a92a8" strokeWidth={5} fill="none" /><rect x={-215} y={-200} width={430} height={400} fill="#232b40" stroke="#8a7350" strokeWidth={24} /><clipPath id={`p3-fr${i}`}><rect x={-203} y={-188} width={406} height={376} /></clipPath><g clipPath={`url(#p3-fr${i})`}><Person t={t} who="m" x={0} y={mix(-320, -20, inn)} s={0.72} col={GRAY} look={i % 2 ? -0.6 : 0.6} droop={0.6} ph={i} /></g>
      <rect x={-190} y={226} width={380} height={rows.length > 1 ? 118 : 76} rx={8} fill="#8a7350" />{rows.map((s, j) => <Tx key={j} x={0} y={280 + j * 48} size={42}>{s}</Tx>)}</g>; })}
    <g opacity={1 - lin(t, n + 0.2, n + 0.7)}><Person t={t} who="m" x={960} y={470} s={0.78} col={GRAY} look={0.6} droop={0.7} /></g>
  </Svg><Foot from={870} />
    <Label t={t} at={K('3045', '0個')} until={n + 0.5} y={180} size={130} color={C.rose}>0〜1個</Label>
    <Label t={t} at={n + 0.6} y={128} size={64} color={C.rose}>0〜1個</Label>
  </AbsoluteFill>;
};

// 3047-3048 押すと一気に離れる。熱量計を下げ、立ち位置を見直す
const S31: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('3047', '「来て'), p = K('3047', '押し切る'), aw = K('3047', '一気に'), dn = K('3048', '熱量'), pos = K('3048', '立ち位置'), ps = ease(lin(t, p - 0.2, p + 0.9)), bk = ease(lin(t, dn, dn + 1.6)), lv = mix(mix(0.55, 1, ps), 0.2, bk), wx = mix(1000, 1690, on(t, aw, 0.8)), mx = mix(mix(470, 860, ps), 470, bk);
  return <AbsoluteFill><Svg>
    <path d="M80 812H1840" stroke={C.line} strokeWidth={5} />
    <g transform="translate(180,0)"><rect x={-34} y={250} width={68} height={460} rx={34} fill="#0d1428" stroke={C.white} strokeWidth={6} /><circle cy={730} r={62} fill={lv > 0.5 ? C.rose : '#6f9fe0'} stroke={C.white} strokeWidth={6} /><rect x={-18} y={mix(690, 270, lv)} width={36} height={700 - mix(690, 270, lv)} rx={18} fill={lv > 0.5 ? C.rose : '#6f9fe0'} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M44 ${300 + i * 70}h22`} stroke={C.white} strokeWidth={5} />)}</g>
    <g opacity={ps * (1 - lin(t, dn, dn + 0.5))}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${mx - 130 - i * 14} ${520 + i * 56}h-90`} stroke={C.rose} strokeWidth={9} strokeLinecap="round" />)}</g>
    <g opacity={on(t, aw)}><path d={`M${mx + 150} 660H${wx - 130}M${wx - 160} 634L${wx - 126} 660L${wx - 160} 686`} fill="none" stroke={C.rose} strokeWidth={9} strokeDasharray="24 16" /></g>
    <ellipse cx={mx} cy={812} rx={mix(20, 130, on(t, pos))} ry={24} fill="none" stroke={C.cyan} strokeWidth={8} opacity={on(t, pos)} />
    <Person t={t} who="m" x={mx} y={450} s={0.8} col={GRAY} look={0.7} lean={16 * ps * (1 - bk)} arm={ps * (1 - bk)} walk={(ps > 0 && ps < 1) || (bk > 0 && bk < 1) ? 1 : 0} droop={0.5 * lin(t, pos, pos + 0.4)} />
    <Person t={t} who="w" x={wx} y={450} s={0.8} look={t > aw && t < aw + 0.9 ? 0.7 : -0.7} walk={t > aw && t < aw + 0.8 ? 1.4 : 0} lean={t > aw && t < aw + 0.8 ? 14 : 0} />
  </Svg><Foot from={845} />
    <Bubble28 t={t} at={q} until={aw} x={300} y={150} size={44} think rows={['来てくれたんだから', '脈ありのはずだ']} />
    <Label t={t} at={aw + 0.2} until={dn - 0.1} x={640} w={1100} y={190} size={84} serif color={C.rose}>一気に距離を取られる</Label>
    <Label t={t} at={dn} x={640} w={1100} y={170} size={72} serif color="#9fc4ff">一度、熱量を下げる</Label>
    <Label t={t} at={pos} x={640} w={1100} y={290} size={54} color={C.cyan}>自分の立ち位置を見直す</Label>
  </AbsoluteFill>;
};

// 3049-3051 男たちが降ってきて、いちばん広い2〜3の枠に集まる。霧が出て好意30％
const S32: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('3049', '2つから'), g = L('3050'), tel = K('3051', '「好意'), fog = lin(t, g, g + 1.5);
  const men = Array.from({length: 34}, (_, i) => { const p = i % 9 === 4 ? 0 : i % 11 === 6 ? 2 : 1; const n = Array.from({length: i}, (_, j) => (j % 9 === 4 ? 0 : j % 11 === 6 ? 2 : 1)).filter((q) => q === p).length; return p === 1 ? [530 + (n % 14) * 66, 700 - Math.floor(n / 14) * 132] : p === 0 ? [195 + n * 72, 700] : [1540 + n * 90, 700]; });
  return <AbsoluteFill><Svg>
    {[[120, 340, '0〜1'], [490, 940, '2〜3'], [1460, 340, '4〜5']].map(([x, w, s], i) => <g key={i}><rect x={x} y={270} width={w} height={560} rx={16} fill={i === 1 ? C.cyan : '#1c2747'} opacity={i === 1 ? 0.1 + 0.14 * on(t, z) : 0.6} /><path d={`M${x} 270V830H${(x as number) + (w as number)}V270`} fill="none" stroke={i === 1 && t > z ? C.cyan : '#5a6a98'} strokeWidth={i === 1 && t > z ? 10 : 6} /></g>)}
    {men.map(([x, y], i) => { const at = o + 0.3 + i * 0.11, k = lin(t, at, at + 0.55); return k > 0 ? <Person key={i} t={t} who="m" x={x} y={mix(-160, y - 0, k * k)} s={0.23} ph={i} look={i % 2 ? 0.6 : -0.6} col={x > 480 && x < 1450 && t > z ? GOLD : GRAY} /> : null; })}
    {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={620 + i * 145 + Math.sin(t * 0.7 + i) * 40} cy={500 + (i % 3) * 110} rx={210} ry={70} fill="#aab2c4" opacity={0.34 * fog} style={{filter: 'blur(22px)'}} />)}
  </Svg><Foot from={835} />
    <Label t={t} at={z} until={tel - 0.2} x={490} w={940} y={130} size={100} color={C.cyan}>2〜3個</Label>
    <Label t={t} at={K('3050', 'まだ')} until={tel - 0.2} x={490} w={940} y={330} size={54} color={C.white}>本命と決まっていない</Label>
    <Label t={t} at={K('3050', '脈なし')} until={tel - 0.2} x={490} w={940} y={420} size={54} color={C.white}>脈なしでもない</Label>
    <Label t={t} at={o + 0.4} x={120} w={340} y={195} size={48} color={C.gray}>0〜1個</Label><Label t={t} at={o + 0.5} x={1460} w={340} y={195} size={48} color={C.gray}>4〜5個</Label>
    <Dim k={0.86 * lin(t, tel - 0.4, tel)} />
    <Telop28 t={t} at={tel - 0.1} until={L('3052') + 0.35} fx="steam" y={270} size={120} rows={[[['好意30％', true]], [['様子見のグレーゾーン', false]]]} />
    <Svg o={lin(t, tel, tel + 0.3) * (1 - lin(t, L('3052'), L('3052') + 0.35))}><rect x={460} y={660} width={1000} height={64} rx={32} fill="#1c2233" stroke={C.gray} strokeWidth={4} /><rect x={468} y={668} width={984 * 0.3 * on(t, tel + 0.2, 1.4)} height={48} rx={24} fill={C.key} /></Svg>
  </AbsoluteFill>;
};

/** 舞台の上の小さなテーブル席と、頭上の5つの箱（n個点灯） */
const Seat: React.FC<{t: number; x: number; n: number; lit: number; half?: number; col?: string}> = ({t, x, n, lit, half = 0, col}) => <g transform={`translate(${x},0)`} opacity={0.18 + 0.82 * lit}>
  <path d="M0 60L-330 806H330z" fill={C.cyan} opacity={0.17 * lit} />
  {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-152 + i * 76},300)`}><rect x={-28} y={-28} width={56} height={56} rx={9} fill={C.cyan} opacity={i < n ? 1 : i < n + 1 ? half : 0} /><rect x={-28} y={-28} width={56} height={56} rx={9} fill="none" stroke={C.cyan} strokeWidth={5} /></g>)}
  <Person t={t} who="m" x={-190} y={530} s={0.6} look={0.7} col={col} nod={Math.sin(t * 2.5 + x) * 5} /><Person t={t} who="w" x={190} y={530} s={0.6} look={-0.7} ph={2} blush={n === 5 ? 0.8 : 0.2} /><path d="M-120 650H120L96 806H-96z" fill="#8f7a68" /><ellipse cy={650} rx={136} ry={18} fill="#efe6d8" />
</g>;

// 3052-3053 幕が開き、5つ揃った席の明かりが落ちて、2〜3個の席に当たる
const S33: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('3053'), op = ease(lin(t, K('3052', '知って'), a + 0.2)), five = K('3053', '最初から'), no = K('3053', 'では', 0), sw = lin(t, no, no + 0.8);
  return <AbsoluteFill><Svg>
    <path d="M0 806H1920V1080H0z" fill="#3a2520" /><path d="M0 806H1920" stroke="#8a5d3c" strokeWidth={8} />
    <Seat t={t} x={520} n={5} lit={lin(t, a, a + 0.6) * (1 - sw)} /><Seat t={t} x={1400} n={2} half={0.5 + 0.4 * Math.sin(t * 3)} lit={sw} col={GOLD} />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * op * 860},0)`}>{Array.from({length: 8}, (_, i) => <rect key={i} x={d < 0 ? -122 - i * 120 : i * 120} y={0} width={122} height={830} fill={i % 2 ? '#7c1f33' : '#96283f'} />)}</g>)}
    <path d="M0 0H1920V70Q1800 120 1680 70T1440 70T1200 70T960 70T720 70T480 70T240 70T0 70z" fill="#5e1628" />
    <g opacity={1 - op}><ellipse cx={960} cy={812} rx={200} ry={20} fill="#ffcf7d" opacity={0.4} /><Person t={t} who="m" x={960} y={450} s={0.78} look={0.6} nod={Math.max(0, Math.sin(t * 4)) * 10} /></g>
  </Svg><Foot from={840} />
    <Label t={t} at={K('3053', '勝敗')} until={five - 0.1} y={150} size={80} serif>勝敗が分かれるのは</Label>
    <Label t={t} at={five} x={220} w={600} y={165} size={56} color={C.white} until={no + 0.6}>5つ揃っている相手</Label>
  </AbsoluteFill>;
};

// 3054 テーブルを挟んだ2時間。大きなろうそくが短くなっていく間、動くのは自分
const S34: React.FC<P> = ({o}) => {
  const t = useT(o), h = K('3054', '2時間'), b = K('3054', '自分が'), k = lin(t, o, E('3054') + 0.3), ch = mix(360, 90, ease(k)), f = 1 + 0.12 * Math.sin(t * 9) + 0.06 * Math.sin(t * 23), g = on(t, b, 0.8), top = 770 - ch;
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%,#4a2a24,#0c0a14 70%)'}}><Svg>
    <Glow x={960} y={top - 60} r={480 * f} o={0.6} />
    <Person t={t} who="m" x={400} y={500} s={1.05} look={0.8} col={g > 0.1 ? GOLD : undefined} arm={g * (0.45 + 0.35 * Math.sin(t * 2.6))} lean={6 * g} nod={Math.sin(t * 2.6) * 6 * g} talk={0.4 * g} />
    <Person t={t} who="w" x={1520} y={500} s={1.05} look={-0.8} nod={Math.sin(t * 1.8) * 5} blush={g * 0.8} />
    <path d="M60 770H1860L1920 1080H0z" fill="#6f5a4c" /><path d="M60 770H1860" stroke="#efe6d8" strokeWidth={12} />
    <rect x={900} y={top} width={120} height={ch} rx={14} fill="#f1e3c8" />{[0, 1, 2].map((i) => <rect key={i} x={908 + i * 40} y={top} width={18} height={Math.min(ch, 30 + ((t * 22 + i * 40) % 110))} rx={9} fill="#fff6e2" />)}<ellipse cx={960} cy={774} rx={150} ry={20} fill="#c9a57a" />
    <path d={`M960 ${top - 20 - 120 * f}C1004 ${top - 60} 996 ${top - 8} 960 ${top - 4}C924 ${top - 8} 916 ${top - 60} 960 ${top - 20 - 120 * f}z`} fill="#ffc45e" /><path d={`M960 ${top - 14 - 64 * f}C980 ${top - 36} 976 ${top - 10} 960 ${top - 8}C944 ${top - 10} 940 ${top - 36} 960 ${top - 14 - 64 * f}z`} fill="#fff3cf" />
  </Svg><Foot from={800} />
    <Label t={t} at={o + 0.4} until={h - 0.1} y={135} size={66} serif color={C.cyan}>2〜3個のグレーゾーン</Label>
    <Label t={t} at={h} until={b - 0.1} y={120} size={104} color={C.cyan}>2時間</Label>
    <Label t={t} at={b} y={130} size={84} serif>自分が<span style={{color: C.key}}>どう振る舞うか</span></Label>
  </AbsoluteFill>;
};

// 3055 誠実で優秀な男の一本道に、3つの落とし穴が口を開ける
const S35: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3055', '誠実で'), y = K('3055', '優秀な'), hz = K('3055', 'ほぼ確実'), p = K('3055', '「3つの'), hx = [820, 1210, 1600], op = hx.map((_, i) => on(t, p + i * 0.4, 0.5)), wk = lin(t, o, p + 0.2), x = mix(180, hx[0], wk), fl = lin(t, p + 0.2, p + 0.8), G = 560;
  return <AbsoluteFill><Svg>
    <path d="M0 330L260 210L520 330L900 190L1300 330L1650 220L1920 330V560H0z" fill="#131b33" />
    <path d={`M0 ${G}H1920V1080H0z`} fill="#3a2f2c" /><path d={`M0 ${G}H1920V${G + 26}H0z`} fill="#6f8f5a" />
    {hx.map((h, i) => <g key={h}><path d={`M${h - 125} ${G - 2}H${h + 125}L${h + 95} 830H${h - 95}z`} fill="#05060c" opacity={op[i]} />{[-1, 1].map((d) => <rect key={d} x={d < 0 ? 0 : -125} y={0} width={125} height={26} fill="#6f8f5a" transform={`translate(${h + d * 125},${G}) rotate(${d < 0 ? op[i] * 78 : -op[i] * 78})`} />)}<g opacity={op[i]}><path d="M0 0V-110" stroke="#a88a60" strokeWidth={10} transform={`translate(${h + 155},${G})`} /><circle cx={h + 155} cy={G - 140} r={44} fill={C.rose} /><Tx x={h + 155} y={G - 120} size={56}>{i + 1}</Tx></g></g>)}
    <g transform={`translate(0,${fl * fl * 235})`}><Person t={t} who="m" x={x} y={G - 270 + 2} s={0.6} walk={wk < 1 && t > o ? 1 : 0} look={0.7} col={GOLD} surprise={fl > 0 ? 0.8 : 0} arm={fl} />
      <g opacity={1 - lin(t, p - 0.4, p)}>{[['誠実', a, -1], ['優秀', y, 1]].map(([s, at, d]) => <g key={s as string} transform={`translate(${x + (d as number) * 92},${G - 400}) scale(${back(lin(t, at as number, (at as number) + 0.5))})`}><circle r={52} fill={C.cyan} stroke="#8a5d1e" strokeWidth={5} /><path d="M-22 48L-30 92L-8 78L8 92V48z" fill={C.rose} transform="translate(6,0)" /><Tx x={0} y={15} size={40} fill={INK28}>{s as string}</Tx></g>)}</g></g>
  </Svg><Foot from={860} />
    <Label t={t} at={K('3055', '一番大事')} until={a} y={130} size={60} color={C.white} x={560} w={1260}>一番大事な勝負どころ</Label>
    <Label t={t} at={p + 0.3} y={125} size={104} serif><span style={{color: C.rose}}>3つ</span>の落とし穴</Label>
  </AbsoluteFill>;
};

// 3056 「美徳」の勲章が裏返って「敗因」になり、割れて中の歯車が見える（次の章へ）
const S36: React.FC<P> = ({o}) => {
  const t = useT(o), fl = K('3056', 'そのまま'), h = K('3056', '敗因'), mc = K('3056', '残酷'), f = ease(lin(t, fl, h + 0.2)), bk = f > 0.5, sx = Math.max(0.03, Math.abs(Math.cos(f * Math.PI))), sp = on(t, mc, 1.2) * 330;
  const gear = (x: number, y: number, r: number, n: number, dir: number, c: string) => <g transform={`translate(${x},${y}) rotate(${t * 40 * dir * 100 / r})`}>{Array.from({length: n}, (_, i) => <rect key={i} x={-r * 0.13} y={-r * 1.2} width={r * 0.26} height={r * 0.4} rx={4} fill={c} transform={`rotate(${(i * 360) / n})`} />)}<circle r={r} fill={c} /><circle r={r * 0.62} fill="#0a1020" /><circle r={r * 0.24} fill={c} />{[0, 60, 120].map((q) => <rect key={q} x={-r * 0.07} y={-r * 0.7} width={r * 0.14} height={r * 1.4} fill={c} transform={`rotate(${q})`} />)}</g>;
  const half = (d: number) => <g transform={`translate(${d * sp},0) rotate(${d * sp * 0.05})`}><clipPath id={`p3-h${d + 1}`}>{d < 0 ? <path d="M-300 -300H20L-22 -120L26 0L-20 110L10 300H-300z" /> : <path d="M300 -300H20L-22 -120L26 0L-20 110L10 300H300z" />}</clipPath><g clipPath={`url(#p3-h${d + 1})`}><circle r={235} fill={bk ? '#6b2a34' : '#8a5d1e'} /><circle r={218} fill={bk ? '#8d3b46' : '#e2ae45'} /><circle r={186} fill="none" stroke={bk ? '#4a1720' : '#fff0c2'} strokeWidth={9} />{bk && [[-120, -90, 26], [110, 90, 34], [130, -80, 18], [-90, 120, 20]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#4a1720" opacity={0.5} />)}<Tx x={0} y={48} size={140} serif fill={bk ? '#ffd3d8' : INK28}>{bk ? '敗因' : '美徳'}</Tx></g></g>;
  return <AbsoluteFill><Svg>
    {sp > 1 && <g opacity={lin(sp, 0, 120)}>{gear(960, 560, 120, 12, 1, C.gold)}{gear(1110, 420, 66, 8, -1, C.rose)}{gear(815, 690, 74, 9, -1, '#7f8bab')}</g>}
    <g transform={`translate(960,555) scale(${sx},1)`}>{!bk && <><path d="M-110 -210L-170 -420H-50L0 -230L50 -420H170L110 -210z" fill={C.rose} /><path d="M-50 -420L0 -230L50 -420z" fill="#a3182f" /></>}{half(-1)}{half(1)}</g>
    {t < fl && [0, 1, 2, 3].map((i) => { const q = (t * 0.7 + i / 4) % 1; return <path key={i} d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5z" fill="#fff" opacity={Math.sin(q * Math.PI)} transform={`translate(${[780, 1140, 1100, 830][i]},${[430, 460, 700, 720][i]})`} />; })}
  </Svg><Foot from={845} />
    <Label t={t} at={K('3056', '大人の男')} until={fl} x={110} w={560} y={480} size={56} serif>大人の男が誇る</Label>
    <Label t={t} at={h} until={mc} x={1260} w={560} y={480} size={56} serif color={C.rose}>恋愛での敗因に</Label>
    <Label t={t} at={mc + 0.2} y={135} size={80} serif color={C.cyan}>残酷なメカニズム</Label>
  </AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: S0}, {from: '3001', comp: S1}, {from: '3003', comp: S2, in: 'slide'}, {from: '3005', comp: S3}, {from: '3007', comp: S4, in: 'wipe'}, {from: '3008', comp: S5}, {from: '3009', comp: S6, in: 'slide'}, {from: '3010', comp: S7},
  {from: '3012', comp: S8}, {from: '3014', comp: S9, in: 'wipe'}, {from: '3015', comp: S10, in: 'slide'}, {from: '3016', comp: S11}, {from: '3018', comp: S12}, {from: '3020', comp: S13, in: 'slide'}, {from: '3021', comp: S14, in: 'wipe'}, {from: '3022', comp: S15},
  {from: '3023', comp: S16}, {from: '3025', comp: S17, in: 'slide'}, {from: '3026', comp: S18}, {from: '3028', comp: S19}, {from: '3029', comp: S20}, {from: '3030', comp: S21}, {from: '3031', comp: S22, in: 'wipe'}, {from: '3033', comp: S23, in: 'slide'}, {from: '3035', comp: S24},
  {from: '3036', comp: S25}, {from: '3038', comp: S26, in: 'slide'}, {from: '3039', comp: S27}, {from: '3041', comp: S28}, {from: '3044', comp: S29, in: 'wipe'}, {from: '3045', comp: S30}, {from: '3047', comp: S31, in: 'slide'}, {from: '3049', comp: S32}, {from: '3052', comp: S33}, {from: '3054', comp: S34}, {from: '3055', comp: S35, in: 'slide'}, {from: '3056', comp: S36},
];
