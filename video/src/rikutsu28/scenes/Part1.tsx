// パート1「いいですよ」の裏側　脳内の損益計算（1001〜1038）。時刻はすべて台本の行と言葉から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter28';
import {C, Cam, F, Label, P, Telop28, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble28, DinnerStage, Face, Foot, HeadView, Person, Talk} from '../cast';

const {L, E, K} = clock(1);
const GOLD = '#ffe2a8', DULL = '#6d7387', PAPER = '#f3ece0', INK = '#1b1420';
const Svg: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 1}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>{children}</svg>;
const io3 = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const on = (t: number, at: number, d = 0.4) => out3(lin(t, at, at + d));
/** 足もとの高さ g で人を置く（頭の先は g-580*s） */
const Pg: React.FC<{t: number; who: 'm' | 'w'; x: number; g: number; s: number; o?: number; ph?: number; col?: string} & Face> = ({g, s, ...r}) => <Person {...r} s={s} y={g - 450 * s} />;
const Tx: React.FC<{x: number; y: number; size: number; children: React.ReactNode; fill?: string; serif?: boolean; o?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, size, children, fill = C.white, serif, o = 1, anchor = 'middle'}) => <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={size} fill={fill} opacity={o}>{children}</text>;
/** 分銅。(x,y)＝底の中央、w＝底の幅。rows＝中の文字 */
const Weight: React.FC<{x: number; y: number; w: number; h?: number; rows: string[]; size?: number; col?: string; o?: number; ghost?: number; rot?: number}> = ({x, y, w, h = w * 0.72, rows, size = 36, col = '#8c3040', o = 1, ghost = 0, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <circle cy={-h - 14} r={w * 0.1} fill="none" stroke={ghost ? C.gray : '#d98a92'} strokeWidth={w * 0.045} opacity={ghost ? 0.5 : 1} />
    <path d={`M${-w * 0.4} ${-h}H${w * 0.4}L${w * 0.5} 0H${-w * 0.5}z`} fill={ghost ? 'rgba(243,236,224,0.04)' : col} stroke={ghost ? C.gray : '#d98a92'} strokeWidth={4} strokeLinejoin="round" strokeDasharray={ghost ? '12 12' : undefined} />
    {rows.map((r, i) => <Tx key={i} x={0} y={-h / 2 + size * 0.36 + (i - (rows.length - 1) / 2) * size * 1.25} size={size}>{r}</Tx>)}
  </g>);
/** つり下げ天秤。k＝傾き（＋で右が下がる・度）。l / r＝皿の上に描く絵（皿の中央が原点） */
const Scale: React.FC<{x: number; y: number; k: number; arm?: number; drop?: number; pole?: number; l?: React.ReactNode; r?: React.ReactNode; pan?: number}> = ({x, y, k, arm = 330, drop = 230, pole = 520, l, r, pan = 150}) => {
  const a = (k * Math.PI) / 180, ex = Math.cos(a) * arm, ey = Math.sin(a) * arm;
  return <g transform={`translate(${x},${y})`}>
    <path d={`M0 0V${pole}`} stroke={C.gold} strokeWidth={16} /><path d={`M-120 ${pole}H120`} stroke={C.gold} strokeWidth={22} strokeLinecap="round" />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * ex},${s * ey})`}><path d={`M0 0L${-pan} ${drop}M0 0L${pan} ${drop}`} stroke={C.gold} strokeWidth={4} opacity={0.7} />{s < 0 ? <g transform={`translate(0,${drop})`}>{l}</g> : <g transform={`translate(0,${drop})`}>{r}</g>}<path d={`M${-pan - 14} ${drop}H${pan + 14}Q${pan * 0.6} ${drop + 50} 0 ${drop + 50}T${-pan - 14} ${drop}z`} fill={C.gold} /></g>)}
    <path d={`M${-ex} ${-ey}L${ex} ${ey}`} stroke={C.gold} strokeWidth={18} strokeLinecap="round" /><circle r={24} fill={C.gold} />
  </g>;
};
const Heart: React.FC<{x: number; y: number; s?: number; col?: string; o?: number; rot?: number}> = ({x, y, s = 1, col = C.rose, o = 1, rot = 0}) => <path d="M0 46C-90 -14 -44 -68 0 -30C44 -68 90 -14 0 46z" fill={col} opacity={o} transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} />;
const Gear: React.FC<{x: number; y: number; r: number; a: number; col: string}> = ({x, y, r, a, col}) => <g transform={`translate(${x},${y}) rotate(${a})`}>{Array.from({length: 10}, (_, i) => <rect key={i} x={-r * 0.13} y={-r * 1.2} width={r * 0.26} height={r * 0.4} rx={4} fill={col} transform={`rotate(${i * 36})`} />)}<circle r={r} fill={col} /><circle r={r * 0.42} fill="#0b1122" /></g>;
const Night: React.FC<{t: number; off?: number; g?: number; hm?: number}> = ({t, off = 0, g = 800, hm = 1}) => <g>{Array.from({length: 22}, (_, i) => { const x = ((i * 190 - off) % 4180 + 4180) % 4180 - 200, h = (170 + ((i * 97) % 260)) * hm; return <g key={i}><rect x={x} y={g - h} width={176} height={h} fill="#111a33" />{Array.from({length: Math.floor(h / 60)}, (_, j) => [0, 1, 2].map((q) => <rect key={`${j}${q}`} x={x + 24 + q * 48} y={g - h + 22 + j * 58} width={26} height={30} fill="#ffcf7d" opacity={(i * 3 + j * 5 + q * 7) % 4 ? 0.12 : 0.4 + 0.08 * Math.sin(t + i + j)} />))}</g>; })}</g>;

// 章の扉：「いいですよ」の吹き出しが扉のように開き、裏で歯車と＋−の天秤が動いている
const B0: React.FC<P> = ({o}) => {
  const t = useT(o), op = io3(lin(t, o + 0.9, o + 2.1)), a = op * 112;
  return <AbsoluteFill>
    <Svg>
      <rect x={360} y={230} width={640} height={500} rx={44} fill="#0b1122" stroke={C.gold} strokeWidth={6} />
      <clipPath id="p1-door"><rect x={366} y={236} width={628} height={488} rx={38} /></clipPath>
      <g clipPath="url(#p1-door)" opacity={lin(op, 0.05, 0.5)}>
        <Gear x={450} y={650} r={84} a={t * 50} col="#3a2a34" /><Gear x={594} y={704} r={56} a={-t * 75 + 12} col="#54343c" /><Gear x={930} y={310} r={74} a={-t * 55} col="#3a2a34" /><Gear x={806} y={262} r={42} a={t * 97} col="#54343c" />
        <Scale x={680} y={350} k={12 * Math.sin((t - o) * 1.9) * (1 - 0.5 * lin(t, o + 3, o + 5))} arm={190} drop={130} pole={330} pan={74}
          l={<g><rect x={-58} y={-88} width={116} height={86} rx={12} fill={C.cyan} /><Tx x={0} y={-22} size={74} fill={INK}>＋</Tx></g>} r={<g><rect x={-58} y={-88} width={116} height={86} rx={12} fill={C.rose} /><Tx x={0} y={-22} size={74}>−</Tx></g>} />
      </g>
    </Svg>
    <div style={{position: 'absolute', left: 360, top: 230, width: 640, height: 500, perspective: 1700}}><div style={{width: '100%', height: '100%', borderRadius: 44, background: a > 90 ? '#c9bfae' : PAPER, transformOrigin: 'left', transform: `rotateY(${-a}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 104, color: INK, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>{a < 88 ? 'いいですよ' : ''}</div></div>
    <Svg><path d="M860 728l70 84 10 -84z" fill={PAPER} opacity={1 - lin(op, 0.1, 0.35)} /></Svg>
    <Label t={t} at={o + 0.3} x={1090} y={270} w={760} size={62} color={C.cyan} align="left" from="right">PART 1</Label>
    <Label t={t} at={o + 0.7} x={1090} y={375} w={780} size={66} serif align="left" from="right">「いいですよ」の裏側</Label>
    <Label t={t} at={o + 1.9} x={1090} y={490} w={780} size={98} serif align="left" color={C.key} from="right">脳内の損益計算</Label>
  </AbsoluteFill>;
};

// 1001-1002 同じ店へ向かう2人。並んで見えた出発線が、彼女の側だけ大きく後ろへずれる
const B1: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('1001', 'ズレ'), eat = K('1002', '「2人きり'), st = K('1002', 'スタート'), diff = K('1002', 'まったく');
  const d = 0.12 * on(t, z, 0.5) + 0.88 * io3(lin(t, st + 0.2, diff)), dim = 1 - 0.8 * lin(t, diff - 0.1, diff + 0.3);
  const rows = [{g: 450, x: 760, who: 'm' as const, c: C.cyan, at: K('1002', '男性')}, {g: 800, x: 760 - 480 * d, who: 'w' as const, c: C.rose, at: K('1002', '女性')}];
  return <AbsoluteFill>
    <Svg o={dim}>
      {rows.map((r) => <g key={r.who}>
        <path d={`M100 ${r.g}H1480`} stroke="#3a3540" strokeWidth={14} strokeLinecap="round" /><path d={`M${r.x} ${r.g}H1480`} stroke={r.c} strokeWidth={8} strokeDasharray="26 22" strokeDashoffset={-t * 46} opacity={0.25 + 0.75 * lin(t, r.at, r.at + 0.3)} />
        <path d={`M${r.x + 92} ${r.g}V${r.g - 210}`} stroke={C.white} strokeWidth={8} /><path d={`M${r.x + 96} ${r.g - 210}q36 ${16 * Math.sin(t * 4)} 70 0t70 0v62q-34 ${-16 * Math.sin(t * 4)} -70 0t-70 0z`} fill={r.c} />
        <Pg t={t} who={r.who} x={r.x} g={r.g} s={0.48} walk={0.25} ph={r.who === 'w' ? 2 : 0} /></g>)}
      <path d="M852 140V850" stroke={C.white} strokeWidth={4} strokeDasharray="8 14" opacity={0.6 * (1 - lin(t, z, z + 0.4))} />
      {/* 目的地の店 */}
      <g transform="translate(1610,700)"><rect x={-150} y={-260} width={300} height={360} fill="#2a1620" stroke={C.gold} strokeWidth={6} /><path d="M-180 -260H180L150 -330H-150z" fill="#8c3040" />{[-90, 0, 90].map((x) => <path key={x} d={`M${x} -260V-330`} stroke="#c98a8e" strokeWidth={5} />)}<rect x={-116} y={-215} width={104} height={130} fill="#ffcf7d" opacity={0.35 + 0.55 * lin(t, eat, eat + 0.4)} /><rect x={24} y={-215} width={96} height={315} fill="#5b3430" /><circle cx={42} cy={-60} r={7} fill={C.gold} /></g>
      <Tx x={1610} y={340} size={42} o={lin(t, eat, eat + 0.3)} fill={C.cyan}>2人きりの食事</Tx>
      <Tx x={1010} y={215} size={34} o={io(t, st, diff + 0.1, 0.3)} fill={C.cyan} anchor="start">スタート地点</Tx>
      <Tx x={rows[1].x + 246} y={632} size={34} o={io(t, st, diff + 0.1, 0.3)} fill={C.rose} anchor="start">スタート地点</Tx>
    </Svg>
    <Telop28 t={t} at={diff + 0.05} until={L('1003') + 0.45} fx="plate" y={350} size={110} rows={[[['スタート地点が', false]], [['まったく違う', true]]]} />
  </AbsoluteFill>;
};

// 1003-1004 返事が届いた瞬間、男の頭の中のハンマーゲームの針がゼロから＋へ跳ね上がり鐘が鳴る
const B2: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('1003', '「いいですね'), hd = K('1003', '男性の頭'), z = K('1003', 'ゼロ'), up = K('1003', '一気に'), f = L('1004'), b2 = K('1004', '「ここから'), go = K('1004', '前進');
  const k = back(lin(t, up, up + 0.55)), v = t < up ? 0 : k * (0.93 + 0.04 * Math.sin(t * 7)), ny = mix(735, 365, v), ring = lin(t, up + 0.35, up + 0.6);
  const ph = 1 - lin(t, f - 0.3, f + 0.2), wx = mix(260, 700, io3(lin(t, f, E('1004') + 0.5)));
  return <AbsoluteFill>
    <Svg>
      <HeadView x={1360} y={690} s={1.68} who="m" o={0.35 + 0.65 * lin(t, hd, hd + 0.4)} />
      <g opacity={lin(t, hd, hd + 0.5)} transform="translate(1360,440) scale(0.8) translate(-1372,-528)">
        <rect x={1326} y={352} width={68} height={410} rx={18} fill="#0a0f1f" stroke={C.gold} strokeWidth={5} /><rect x={1338} y={ny} width={44} height={752 - ny} rx={8} fill={C.key} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M1400 ${735 - i * 46}h${i % 4 ? 22 : 40}`} stroke={C.gray} strokeWidth={5} />)}
        <path d={`M1322 ${ny}L1236 ${ny - 26}V${ny + 26}z`} fill={C.white} />
        <Tx x={1490} y={755} size={58} o={lin(t, z, z + 0.3)}>0</Tx><Tx x={1492} y={392} size={84} fill={C.key} o={lin(t, K('1003', 'プラス'), K('1003', 'プラス') + 0.2)}>＋</Tx>
        <g transform={`translate(1360,322) rotate(${ring * Math.sin(t * 26) * 13 * Math.max(0.25, 1 - lin(t, up + 0.5, up + 2.5))})`}><path d="M-56 18C-40 4 -46 -50 0 -52C46 -50 40 4 56 18z" fill={C.cyan} /><circle cy={26} r={10} fill={C.gold} /></g>
        {[-50, -25, 25, 50].map((a) => <path key={a} d="M0 -84V-112" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" transform={`translate(1360,310) rotate(${a * 1.4})`} opacity={ring * (0.5 + 0.5 * Math.sin(t * 5 + a))} />)}
      </g>
      <g opacity={1 - ph}><path d="M110 835H930" stroke="#3a3540" strokeWidth={10} strokeLinecap="round" />{[0, 1, 2].map((i) => <path key={i} d="M0 -26L26 0L0 26" fill="none" stroke={C.cyan} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${wx + 110 + i * 42},640)`} opacity={lin(t, go, go + 0.3) * (0.35 + 0.65 * Math.max(0, Math.sin(t * 6 - i)))} />)}
        <Pg t={t} who="m" x={wx} g={832} s={0.72} walk={1} col={GOLD} /></g>
    </Svg>
    <Foot from={850} />
    {ph > 0 && <Talk t={t} x={200} y={mix(200, 140, on(t, o, 0.6))} w={600} h={690} o={ph} size={36} clockText="19:12" typing={[o + 1.6, m]} msgs={[{at: o + 0.6, rows: ['今度、2人で', '食事に行きませんか？'], me: true, read: o + 1.4, time: '19:10'}, {at: m, rows: ['いいですね、', '行きましょう'], time: '19:12'}]} />}
    <Bubble28 t={t} at={f + 0.1} x={110} y={135} think rows={['少なくとも嫌われてはいない']} size={40} />
    <Bubble28 t={t} at={b2} x={210} y={262} think rows={['ここから関係が進むかもしれない']} size={40} tone="gold" />
  </AbsoluteFill>;
};

// 1005 地面の断面。男は地上の0に立ち、彼女の足場だけが地下のマイナスへ降りていく
const B3: React.FC<P> = ({o}) => {
  const t = useT(o), z = K('1005', 'ゼロ'), mi = K('1005', 'マイナス'), d = io3(lin(t, z + 0.3, mi + 0.5)), G = 440, wg = mix(G, 815, d);
  return <AbsoluteFill><Cam t={t} a={o} b={E('1005') + 0.6} from={[1, 0, 0]} to={[1.03, 0, -8]}>
    <Svg>
      <Night t={t} g={G} hm={0.72} /><rect y={G} width={1920} height={640} fill="#1c1218" /><rect y={G} width={1920} height={16} fill="#5b4636" />
      {Array.from({length: 40}, (_, i) => <ellipse key={i} cx={(i * 211) % 1900} cy={500 + (i * 83) % 420} rx={16 + (i % 4) * 7} ry={8 + (i % 3) * 4} fill="#2e1f26" />)}
      <rect x={1270} y={G} width={330} height={400} fill="#070a14" stroke="#3a2a34" strokeWidth={6} />
      <path d={`M1300 120V${wg}M1570 120V${wg}`} stroke="#5a6380" strokeWidth={5} opacity={0.6} />
      <rect x={1282} y={wg} width={306} height={18} rx={6} fill={C.rose} />
      <Pg t={t} who="w" x={1435} g={wg} s={0.5} look={-0.5} droop={0.6 * d} />
      <Pg t={t} who="m" x={420} g={G} s={0.5} col={GOLD} />
      <path d={`M1660 ${G}V830`} stroke={C.gray} strokeWidth={5} />{Array.from({length: 6}, (_, i) => <path key={i} d={`M1660 ${G + i * 74}h${i ? 24 : 46}`} stroke={C.gray} strokeWidth={5} />)}
      <Tx x={1755} y={G + 22} size={64} o={lin(t, z, z + 0.3)}>0</Tx><Tx x={620} y={G - 28} size={64} o={lin(t, z, z + 0.3)} fill={C.cyan}>0</Tx>
      <path d={`M1642 ${wg - 4}l-36 -20v40z`} fill={C.rose} opacity={d} /><Tx x={1770} y={wg + 6} size={92} fill={C.rose} o={lin(t, mi, mi + 0.3)}>−</Tx>
    </Svg></Cam><Foot from={850} />
    <Telop28 t={t} at={mi + 0.25} until={E('1005') + 0.75} fx="receipt" x={90} w={1100} y={530} size={90} rows={[[['マイナス', true], ['からの', false]], [['スタート', false]]]} />
  </AbsoluteFill>;
};

// 1006 前を歩く男には見えない重りが、鎖で彼女に付いている
const B4: React.FC<P> = ({o}) => {
  const t = useT(o), im = K('1006', '男性が想像'), inv = K('1006', '見えない'), c1 = K('1006', 'コスト'), c2 = K('1006', 'リスク'), at = K('1006', 'くっついて');
  const sway = Math.sin(t * 4.2) * 8, gh = lin(t, inv, inv + 0.4);
  return <AbsoluteFill>
    <Svg><Night t={t} off={t * 70} g={800} /><rect y={800} width={1920} height={280} fill="#1a1622" /><path d="M0 806H1920" stroke="#5b4636" strokeWidth={8} />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={((i * 260 - t * 130) % 2340 + 2340) % 2340 - 200} y={836} width={120} height={10} fill="#4a4250" />)}
      <path d={`M${840 + sway} 690Q720 800 640 760T560 770M400 770Q330 800 300 770`} fill="none" stroke={C.rose} strokeWidth={9} strokeDasharray="20 9" strokeLinecap="round" opacity={lin(t, c1, c1 + 0.3)} />
      <Weight x={530 + sway} y={802} w={mix(200, 290, on(t, c1, 0.4))} rows={t > c1 ? ['コスト'] : []} size={56} ghost={t < c1 ? 1 : 0} o={gh} rot={sway * 0.15} />
      <Weight x={210 + sway} y={802} w={mix(200, 290, on(t, c2, 0.4))} rows={t > c2 ? ['リスク'] : []} size={56} ghost={t < c2 ? 1 : 0} o={gh} rot={-sway * 0.15} />
      <Pg t={t} who="w" x={870 + sway * 0.6} g={802} s={0.86} walk={0.75} lean={7 * lin(t, c1, at + 0.4)} droop={0.7 * lin(t, c1, at)} ph={1.4} />
      <Pg t={t} who="m" x={1390} g={802} s={0.86} walk={1} col={GOLD} />
      {/* 男の想像＝小さな分銅1つ */}
      <g opacity={io(t, im, E('1006') + 1, 0.4)} transform={`translate(1600,${222 + Math.sin(t * 1.4) * 4})`}><ellipse rx={150} ry={88} fill={PAPER} /><circle cx={-104} cy={92} r={14} fill={PAPER} /><circle cx={-136} cy={124} r={8} fill={PAPER} /><Weight x={0} y={36} w={56} rows={[]} /></g>
    </Svg><Foot from={860} />
    <Label t={t} at={im + 0.2} x={90} y={190} w={900} size={56} serif align="left">男性が想像している以上に<br /><span style={{color: C.rose, fontSize: 84, opacity: lin(t, inv, inv + 0.3)}}>見えない</span></Label>
  </AbsoluteFill>;
};

// 1007 路地裏の知らない店。2人が入ると扉が閉まり、かんぬきが下りる
const B5: React.FC<P> = ({o}) => {
  const t = useT(o), inn = K('1007', '2人きり'), shut = K('1007', '密室') - 0.35, s = io3(lin(t, shut, shut + 0.45)), wk = io3(lin(t, o + 0.1, inn + 1.1));
  const op = 1 - s;
  return <AbsoluteFill><Cam t={t} a={o} b={E('1007') + 0.6} from={[1, 0, 0]} to={[1.13, 0, -26]}>
    <Svg>
      <rect width={1920} height={1080} fill="#0b0a14" />{Array.from({length: 12}, (_, r) => Array.from({length: 13}, (_, c) => <rect key={`${r}-${c}`} x={c * 160 - (r % 2) * 80} y={r * 68} width={152} height={60} fill="#171222" />))}
      <rect y={815} width={1920} height={265} fill="#100d18" />
      <rect x={740} y={225} width={440} height={592} fill="#3b2520" /><rect x={770} y={255} width={380} height={560} fill="#ffcf7d" opacity={0.25 + 0.65 * op} />
      <path d="M770 815H1150L1420 940H500z" fill="#ffcf7d" opacity={0.24 * op} />
      <clipPath id="p1-dw"><rect x={0} y={0} width={1150} height={1080} /></clipPath>
      <g clipPath="url(#p1-dw)"><Pg t={t} who="m" x={mix(420, 1040, wk)} g={812} s={0.72} walk={1 - s} col={wk > 0.8 ? '#33222c' : undefined} /><Pg t={t} who="w" x={mix(180, 870, wk)} g={812} s={0.7} walk={1 - s} ph={1.5} col={wk > 0.85 ? '#4a2a34' : undefined} /></g>
      {/* 扉（右に開いていて、左へ閉じる） */}
      <g transform={`translate(1150,0) scale(${mix(0.16, -1, s) < 0 ? s : 0.16},1)`}><rect x={-380} y={255} width={380} height={560} fill="#5b3430" stroke="#2a1510" strokeWidth={8} opacity={s > 0.05 ? 1 : 0} /><rect x={-330} y={305} width={280} height={190} fill="none" stroke="#7d4a42" strokeWidth={8} opacity={s} /><rect x={-330} y={545} width={280} height={220} fill="none" stroke="#7d4a42" strokeWidth={8} opacity={s} /></g>
      <rect x={720} y={mix(280, 508, on(t, shut + 0.45, 0.3))} width={480} height={40} rx={8} fill={C.gold} opacity={lin(t, shut + 0.4, shut + 0.5)} />
      <rect x={810} y={140} width={300} height={70} rx={10} fill="#2a1218" stroke={C.gold} strokeWidth={4} /><Tx x={960} y={193} size={50} fill={C.gold}>？？？</Tx>
    </Svg></Cam><Foot from={840} />
    <Label t={t} at={K('1007', '知らない')} x={100} y={200} w={560} size={56} align="left" from="left">知らない店</Label>
    <Label t={t} at={K('1007', '密室')} x={1270} y={430} w={560} size={104} serif color={C.rose}>密室性</Label>
  </AbsoluteFill>;
};

// 1008 砂時計の中の彼女。仕事のあとの2〜3時間が砂になって落ちる
const B6: React.FC<P> = ({o}) => {
  const t = useT(o), h = K('1008', '2〜3時間'), c = K('1008', '時間コスト'), k = lin(t, o, E('1008') + 0.6);
  return <AbsoluteFill><Svg>
    <defs><clipPath id="p1-top"><path d="M740 200H1180C1180 380 1010 430 985 490H935C910 430 740 380 740 200z" /></clipPath><clipPath id="p1-bot"><path d="M935 490H985C1010 550 1180 600 1180 790H740C740 600 910 550 935 490z" /></clipPath></defs>
    {/* 退勤した会社 */}
    <g><rect x={170} y={330} width={330} height={490} fill="#141d38" stroke="#39435f" strokeWidth={5} />{Array.from({length: 20}, (_, i) => <rect key={i} x={200 + (i % 4) * 72} y={365 + Math.floor(i / 4) * 76} width={48} height={46} fill="#ffcf7d" opacity={mix(0.75, 0.07, lin(t, o + 0.2 + i * 0.06, o + 0.5 + i * 0.06))} />)}<rect x={305} y={750} width={60} height={70} fill="#070a14" /></g>
    <Tx x={335} y={290} size={44}>仕事のあと</Tx>
    <path d="M540 780H690" stroke={C.gray} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" strokeDashoffset={-t * 40} />
    <g clipPath="url(#p1-top)"><rect x={740} y={200} width={440} height={300} fill="rgba(143,176,232,0.12)" /><path d={`M720 ${mix(240, 420, k)}Q960 ${mix(270, 480, k)} 1200 ${mix(240, 420, k)}V500H720z`} fill={C.cyan} /></g>
    <g clipPath="url(#p1-bot)"><rect x={740} y={490} width={440} height={300} fill="rgba(143,176,232,0.12)" /><Pg t={t} who="w" x={890} g={792} s={0.36} droop={0.5} look={0.4} /><rect x={955} y={490} width={10} height={300} fill={C.cyan} /><path d={`M720 792Q960 ${mix(790, 560, k)} 1200 792z`} fill={C.cyan} opacity={0.9} /></g>
    <path d="M740 200C740 380 910 430 935 490C910 550 740 600 740 790M1180 200C1180 380 1010 430 985 490C1010 550 1180 600 1180 790" fill="none" stroke="rgba(243,236,224,0.7)" strokeWidth={8} />
    <rect x={700} y={166} width={520} height={36} rx={10} fill={C.gold} /><rect x={700} y={788} width={520} height={36} rx={10} fill={C.gold} />
  </Svg><Foot from={835} />
    <Label t={t} at={h} x={1270} y={270} w={580} size={110} color={C.cyan} from="right">2〜3時間</Label>
    <Label t={t} at={K('1008', '拘束')} x={1270} y={430} w={580} size={52} from="right">拘束される</Label>
    <Label t={t} at={c} x={1270} y={550} w={580} size={84} serif color={C.rose} from="right">時間コスト</Label>
  </AbsoluteFill>;
};

// 1009 廊下を歩く2人を見た同僚の間に、噂が隣から隣へ広がる
const B7: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('1009', '「あの2人'), ru = K('1009', '噂'), xs = [230, 590, 950, 1310, 1670];
  return <AbsoluteFill><Svg>
    <rect x={90} y={120} width={1740} height={290} rx={10} fill="#162040" stroke="#39435f" strokeWidth={8} /><path d="M520 120V410M960 120V410M1400 120V410" stroke="#39435f" strokeWidth={6} />
    <clipPath id="p1-cor"><rect x={94} y={124} width={1732} height={282} /></clipPath>
    <g clipPath="url(#p1-cor)"><Pg t={t} who="m" x={mix(330, 1420, lin(t, o, E('1009') + 0.8))} g={404} s={0.44} walk={1} /><Pg t={t} who="w" x={mix(190, 1280, lin(t, o, E('1009') + 0.8))} g={404} s={0.43} walk={1} ph={1.5} /></g>
    {xs.map((x, i) => { const at = q + 0.15 + i * 0.75, h = lin(t, at, at + 0.4); return <g key={i}><Pg t={t} who={i % 2 ? 'm' : 'w'} x={x} g={1010} s={0.62} look={i < 4 ? 0.6 : -0.6} col={h > 0.5 ? '#ff9aa4' : DULL} talk={h * 0.5} ph={i * 1.3} surprise={h * (1 - lin(t, at + 0.3, at + 0.9))} />
      <rect x={x - 140} y={812} width={280} height={260} fill="#0a0c16" /><rect x={x - 150} y={800} width={300} height={16} fill="#5b4636" /><rect x={x + 40} y={732} width={100} height={66} rx={6} fill="#2b3147" /></g>; })}
    {xs.slice(0, 4).map((x, i) => { const at = q + 0.9 + i * 0.75, k = lin(t, at - 0.4, at); return <path key={i} d={`M${x + 70} 640Q${x + 180} 570 ${x + 290} 640`} fill="none" stroke={C.rose} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={k > 0 ? 1 : 0} />; })}
  </Svg><Foot from={810} />
    <Bubble28 t={t} at={q} until={ru + 0.1} x={130} y={440} rows={['あの2人、付き合ってるのかな']} size={38} />
    <Label t={t} at={ru} x={960} y={440} w={870} size={72} serif color={C.rose}>周囲に噂されるリスク</Label>
  </AbsoluteFill>;
};

// 1010 勘違いした男が一歩ずつ距離を詰め、彼女は壁ぎわで盾を構える
const B8: React.FC<P> = ({o}) => {
  const t = useT(o), eat = K('1010', '「1回ご飯'), mis = K('1010', '『気がある』'), st = K('1010', 'しつこく'), cl = K('1010', '距離を'), w = K('1010', '警戒コスト');
  const step = (on(t, st, 0.35) + on(t, cl, 0.35) + on(t, K('1010', 'どうしよう'), 0.35)) / 3, mx = mix(330, 1060, step), wx = mix(1130, 1500, step), moving = [st, cl, K('1010', 'どうしよう')].some((a) => t > a && t < a + 0.35);
  return <AbsoluteFill><Svg>
    <rect x={1640} y={110} width={280} height={720} fill="#2a2333" /><path d="M1640 110V830" stroke="#5b4636" strokeWidth={10} /><path d="M80 826H1640" stroke="#5b4636" strokeWidth={10} />
    <g opacity={io(t, eat, st + 0.2, 0.4)} transform="translate(730,800)"><path d="M-150 -90H150M0 -90V20" stroke="#8f7a68" strokeWidth={14} strokeLinecap="round" /><ellipse cx={-70} cy={-102} rx={56} ry={11} fill={PAPER} /><ellipse cx={70} cy={-102} rx={56} ry={11} fill={PAPER} /></g>
    {Array.from({length: 6}, (_, i) => { const fx = 330 + i * 125; return <g key={i} opacity={fx < mx - 60 ? 0.8 : 0} transform={`translate(${fx},${842 + (i % 2) * 12})`}><ellipse cx={8} rx={28} ry={9} fill={C.rose} /><circle cx={-32} r={8} fill={C.rose} /></g>; })}
    <Pg t={t} who="m" x={mx} g={824} s={0.88} walk={moving ? 1 : 0} lean={6 * step} arm={0.8 * step} col={t > mis ? GOLD : undefined} />
    <Pg t={t} who="w" x={wx} g={824} s={0.86} look={-0.6} lean={-5 * step} droop={0.3 * step} walk={moving ? 0.6 : 0} dim={0.15 * step} />
    <g opacity={lin(t, st - 0.3, st)}><path d={`M${mx + 90} 770H${wx - 80}`} stroke={C.rose} strokeWidth={8} /><path d={`M${mx + 90} 742V798M${wx - 80} 742V798`} stroke={C.rose} strokeWidth={8} /></g>
    <g transform={`translate(${wx - 145},580) scale(${back(lin(t, w - 0.1, w + 0.4)) * 1.2})`} opacity={lin(t, w - 0.1, w + 0.1)}><path d="M0 -110L78 -82V-20C78 40 40 78 0 98C-40 78 -78 40 -78 -20V-82z" fill="rgba(255,59,85,0.35)" stroke={C.rose} strokeWidth={9} /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={K('1010', '「1回')} until={mis} x={430} y={560} w={600} size={42}>1回ご飯に行っただけ</Label>
    <Bubble28 t={t} at={mis} until={w - 0.1} x={Math.min(mx + 10, 700)} y={150} rows={['気がある']} think size={54} tone="gold" />
    <Label t={t} at={w} x={120} y={150} w={960} size={104} serif color={C.rose} align="left" from="left">警戒コスト</Label>
  </AbsoluteFill>;
};

// 1011 4つの重りが次々に天秤の皿へ落ちる
const B9: React.FC<P> = ({o}) => {
  const t = useT(o), al = K('1011', 'これらすべて'), sc = K('1011', '天秤'), ws: [string, number][] = [['密室', -78], ['時間', 78], ['噂', -78], ['警戒', 78]];
  const land = (i: number) => al + 0.1 + i * 0.36, n = ws.reduce((s, _, i) => s + on(t, land(i) + 0.3, 0.35), 0), sw = Math.sin((t - sc) * 7) * 2.2 * Math.max(0, 1 - lin(t, sc, sc + 2));
  return <AbsoluteFill><Svg>
    <Pg t={t} who="w" x={330} g={832} s={1.02} arm={0.5 * lin(t, o, o + 0.6)} look={0.5} nod={4 * Math.sin(t * 2)} />
    <Scale x={1200} y={240} k={-7 + n * 6 + sw} arm={350} drop={300} pole={580} pan={165}
      l={<g transform="translate(0,-8)"><rect x={-120} y={-130} width={240} height={130} rx={12} fill={PAPER} /><path d="M-120 -130L0 -46L120 -130" fill="none" stroke="#b9a98e" strokeWidth={6} /><Tx x={0} y={-14} size={36} fill={INK}>食事の誘い</Tx></g>}
      r={ws.map(([s, x], i) => { const k = lin(t, land(i), land(i) + 0.3); return <Weight key={s} x={x} y={-4 - (i > 1 ? 122 : 0) - (1 - k * k) * 620} w={152} h={96} rows={[s]} size={44} o={lin(k, 0, 0.2)} />; })} />
  </Svg><Foot from={850} />
    <Label t={t} at={K('1011', '無意識')} x={90} y={130} w={620} size={62} serif color={C.rose} align="left">無意識に天秤へ</Label>
  </AbsoluteFill>;
};

// 1012-1013 4つの荷物を背負ったまま「いいですよ」。もつれた糸がまっすぐほどける
const B10: React.FC<P> = ({o}) => {
  const t = useT(o), iy = K('1012', '「いいですよ'), rep = K('1012', '返事'), an = L('1013'), k = io3(lin(t, an + 0.05, an + 1.0)), sw = Math.sin(t * 2.3) * 2.5;
  let d = ''; for (let i = 0; i <= 160; i++) { const u = i / 160, w = Math.sin(u * Math.PI), a = u * Math.PI * 9; d += `${i ? 'L' : 'M'}${mix(1000 + u * 800 + Math.cos(a) * 110 * w, 1000 + u * 800, k)} ${650 + Math.sin(a * 1.13 + t * 0.4) * 88 * w * (1 - k)}`; }
  return <AbsoluteFill><Svg>
    <path d="M110 832H900" stroke="#3a3540" strokeWidth={10} strokeLinecap="round" />
    <g transform={`rotate(${sw} 480 832)`}>
      {['密室', '時間', '噂', '警戒'].map((s, i) => { const kk = on(t, o + 0.2 + i * 0.25, 0.4); return <g key={s} transform={`translate(${300 + (i % 2) * 8},${700 - i * 118 - (1 - kk) * 200}) rotate(${(i % 2 ? 2 : -2)})`} opacity={kk}><rect x={-105} y={-54} width={210} height={108} rx={10} fill="#8c3040" stroke="#d98a92" strokeWidth={4} /><Tx x={0} y={17} size={48}>{s}</Tx></g>; })}
      <path d="M405 600Q470 560 500 640" fill="none" stroke="#d98a92" strokeWidth={12} />
      <Pg t={t} who="w" x={520} g={830} s={0.9} lean={8} droop={0.4 * (1 - lin(t, iy, iy + 0.3))} arm={0.4 * lin(t, iy, iy + 0.4)} />
    </g>
    <path d={d} fill="none" stroke={C.cyan} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" opacity={lin(t, iy, iy + 0.4)} />
  </Svg><Foot from={850} />
    <Label t={t} at={K('1012', 'それだけ')} until={iy + 0.1} x={960} y={250} w={860} size={56}>それだけの</Label>
    <Label t={t} at={K('1012', 'マイナス')} until={iy + 0.1} x={960} y={335} w={860} size={150} serif color={C.rose}>マイナス</Label>
    <Bubble28 t={t} at={iy} x={590} y={150} rows={['いいですよ']} size={56} tone="rose" />
    <Telop28 t={t} at={rep - 0.1} until={E('1013') + 0.5} fx="thread" x={960} w={920} y={300} size={76} rows={[[['なぜ', true], ['「いいですよ」？', false]]]} />
  </AbsoluteFill>;
};

// 1014 シーソー：メリット＋断る気まずさ が、リスクをわずかに上回る
const B11: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('1014', '「会うことで'), b = K('1014', '「断る'), c = K('1014', '「会うことのリスク'), w = K('1014', 'わずかに');
  const da = lin(t, a, a + 0.35), db = lin(t, b, b + 0.35), k = 9 - 4 * on(t, a + 0.3, 0.6) - 3.2 * on(t, b + 0.3, 0.6) - 4.4 * back(lin(t, w, w + 0.8)) + Math.sin(t * 2) * 0.35, win = on(t, w + 0.1, 0.5);
  const Box: React.FC<{x: number; w: number; h: number; col: string; rows: string[]; k: number; dark?: boolean}> = ({x, w: bw, h, col, rows, k: q, dark}) => <g transform={`translate(${x},${-14 - (1 - q * q) * 560})`} opacity={lin(q, 0, 0.2)}><rect x={-bw / 2} y={-h} width={bw} height={h} rx={14} fill={col} />{rows.map((r, i) => <Tx key={i} x={0} y={-h / 2 + 15 + (i - (rows.length - 1) / 2) * 52} size={42} fill={dark ? INK : C.white}>{r}</Tx>)}</g>;
  return <AbsoluteFill><Svg>
    <path d="M960 640L1050 835H870z" fill={C.gold} /><path d="M300 838H1620" stroke="#3a3540" strokeWidth={10} strokeLinecap="round" />
    <g transform={`translate(960,640) rotate(${k})`}><rect x={-760} y={-14} width={1520} height={28} rx={14} fill="#8f7a68" />
      <Box x={-590} w={300} h={170} col={C.cyan} rows={['会うことの', 'メリット']} k={da} dark /><Box x={-270} w={300} h={170} col={C.key} rows={['断る', '気まずさ']} k={db} />
      <g transform="translate(540,-14)"><rect x={-190} y={-215} width={380} height={215} rx={14} fill="#8c3040" stroke="#d98a92" strokeWidth={4} /><Tx x={0} y={-124} size={48} o={lin(t, c, c + 0.3)}>会うことの</Tx><Tx x={0} y={-56} size={62} o={lin(t, c, c + 0.3)}>リスク</Tx></g>
    </g>
    <g opacity={lin(t, a, a + 0.4)} fontFamily={F.sans}><circle cx={570} cy={210} r={54} fill={C.cyan} /><Tx x={730} y={232} size={64} o={lin(t, b, b + 0.3)}>＋</Tx><circle cx={890} cy={210} r={54} fill={C.key} opacity={lin(t, b, b + 0.3)} />
      <g transform={`translate(1090,210) scale(${mix(1, 1.35, win)}) rotate(${180 * (1 - win)})`} opacity={lin(t, c, c + 0.3)}><path d="M-32 -42L38 0L-32 42" fill="none" stroke={win > 0.5 ? C.white : C.gray} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /></g>
      <rect x={1240} y={156} width={108} height={108} rx={16} fill="#8c3040" stroke="#d98a92" strokeWidth={4} opacity={lin(t, c, c + 0.3)} /></g>
  </Svg><Foot from={850} />
    <Label t={t} at={w + 0.3} x={760} y={305} w={660} size={54} serif color={C.white}>わずかに上回った</Label>
  </AbsoluteFill>;
};

// 1015-1017 「OK」の自動販売機。ハートのコインは返却され、不等式の札で OK が点く
const B12: React.FC<P> = ({o}) => {
  const t = useT(o), h = K('1016', '「好き'), no = K('1016', 'のではなく'), q = K('1016', '損益計算'), tm = K('1016', '一時的'), ok = K('1016', '成立'), tel = K('1016', 'OKした', 1), dim = 1 - 0.85 * lin(t, tel - 0.1, tel + 0.3);
  const f = lin(t, h, h + 0.6), back1 = lin(t, no - 0.1, no + 0.7), hx = t < no - 0.1 ? mix(620, 1230, f) : mix(1230, 880, back1), hy = t < no - 0.1 ? 480 - Math.sin(f * Math.PI) * 170 : 480 + back1 * back1 * 320 - Math.sin(back1 * Math.PI) * 60;
  const s = io3(lin(t, q, q + 1.1)), lit = lin(t, ok, ok + 0.2), left = 1 - lin(t, tm, tm + 4.5);
  return <AbsoluteFill><Svg o={dim}>
    <path d="M110 832H1820" stroke="#3a3540" strokeWidth={10} strokeLinecap="round" />
    <Pg t={t} who="m" x={420} g={830} s={0.92} arm={0.9 * (1 - back1)} droop={0.9 * back1} col={back1 > 0.5 ? DULL : undefined} nod={t < h ? Math.sin(t * 4) * 6 : 0} />
    <rect x={1190} y={130} width={500} height={700} rx={26} fill="#22304f" stroke="#5a6b94" strokeWidth={7} />
    <rect x={1240} y={175} width={400} height={210} rx={18} fill={lit > 0.5 ? C.cyan : '#0a0f1f'} stroke={C.gold} strokeWidth={5} /><Tx x={1440} y={330} size={140} fill={lit > 0.5 ? INK : '#39435f'}>OK</Tx>
    <g transform="translate(1610,470)"><circle r={36} fill="#0a0f1f" /><circle r={30} fill="none" stroke={C.key} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - left} transform="rotate(-90)" opacity={lin(t, tm, tm + 0.2)} /></g>
    <rect x={1240} y={455} width={36} height={76} rx={8} fill="#05070f" stroke={C.gray} strokeWidth={4} /><rect x={1240} y={580} width={400} height={26} rx={8} fill="#05070f" /><rect x={1300} y={700} width={280} height={86} rx={12} fill="#05070f" stroke="#5a6b94" strokeWidth={4} />
    <Heart x={hx} y={hy} s={mix(1.15, 0.8, f)} rot={back1 * -200} col={back1 > 0.3 ? '#8a4a55' : C.rose} />
    <clipPath id="p1-slip"><rect x={1100} y={594} width={700} height={300} /></clipPath><g clipPath="url(#p1-slip)" opacity={1 - lin(t, tel - 0.2, tel)}><g transform={`translate(1440,${mix(540, 664, s)})`}><rect x={-330} y={-54} width={660} height={92} rx={10} fill={PAPER} /><Tx x={0} y={8} size={42} fill={INK}>メリット＋気まずさ ＞ リスク</Tx></g></g>
  </Svg><Foot from={850} />
    <Label t={t} at={L('1015') + 0.2} until={h} x={110} y={150} w={960} size={60} serif align="left">ここを<span style={{color: C.rose}}>勘違い</span>しない</Label>
    <Label t={t} at={h + 0.1} until={tel} x={110} y={150} w={960} size={58} align="left" color={t > no ? C.gray : C.white}><span style={{textDecoration: t > no ? 'line-through' : undefined, textDecorationColor: C.rose}}>好きだからOKした</span></Label>
    <Telop28 t={t} at={tel} until={E('1017') + 0.6} fx="pour" y={350} size={108} rows={[[['不等式が成立した', true], ['から', false]], [['OKした', false]]]} />
  </AbsoluteFill>;
};

// 1018 「脈あり／脈なし」のコインが回り、台ごと傾いて転がり落ちる
const B13: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('1018', '「脈あり'), b = K('1018', '脈なし'), z = K('1018', 'ズレて'), hit = K('1018', '二択'), tl = io3(lin(t, z - 0.5, z + 0.3)), r = lin(t, z - 0.2, z + 1.3), rr = r * r;
  const spin = t < hit ? Math.cos((t - a) * 6.5) : 1, y = t < hit ? 380 + Math.sin((t - o) * 2.4) * 40 : mix(400, 511, lin(t, hit, hit + 0.25)), face = t < b ? 'あり' : t < hit ? (Math.cos((t - a) * 6.5) > 0 ? 'なし' : 'あり') : '？';
  return <AbsoluteFill><Svg>
    <Pg t={t} who="m" x={330} g={832} s={0.95} look={0.6} nod={Math.sin(t * 3) * 4} droop={0.7 * tl} />
    <g transform={`rotate(${tl * 13} 1150 690)`}><rect x={700} y={680} width={900} height={26} rx={10} fill="#8f7a68" /><path d="M1150 700V835" stroke="#8f7a68" strokeWidth={26} />
      <g transform={`translate(${1150 + rr * 900},${y})`}><g transform={`rotate(${rr * 400}) scale(${t < hit ? Math.max(0.08, Math.abs(spin)) : 1},1)`}><circle r={168} fill={C.gold} /><circle r={142} fill={C.cyan} /><Tx x={0} y={-8} size={70} fill={INK}>脈</Tx><Tx x={0} y={76} size={70} fill={INK}>{face}</Tx></g></g></g>
    <path d="M1010 838H1290" stroke="#5b4636" strokeWidth={16} strokeLinecap="round" />
  </Svg><Foot from={850} />
    <Label t={t} at={a} until={z} x={1330} y={170} w={560} size={52} align="left" color={C.cyan}>脈ありか<span style={{color: C.gray, opacity: lin(t, b, b + 0.2)}}>、脈なしか</span></Label>
    <Label t={t} at={z} x={560} y={150} w={1300} size={76} serif color={C.rose}>考えること自体がズレている</Label>
  </AbsoluteFill>;
};

// 1019-1020 2人をつなぐ「関係性」の帯で天秤の傾きが変わる→3つの円に分かれる
const B14: React.FC<P> = ({o}) => {
  const t = useT(o), rl = K('1019', '「関係性'), ch = K('1019', '大きく'), th = K('1020', '3つ'), sp = lin(t, th - 0.4, th), kk = Math.sin((t - ch) * 2.1) * 15 * lin(t, ch, ch + 0.6);
  return <AbsoluteFill>
    <Svg o={1 - sp}>
      <Pg t={t} who="m" x={330} g={832} s={0.9} /><Pg t={t} who="w" x={1590} g={832} s={0.88} look={-0.6} ph={2} />
      <path d={`M400 610Q960 ${690 + Math.sin(t * 1.6) * 14} 1520 610`} fill="none" stroke={C.rose} strokeWidth={mix(6, 58, on(t, rl, 0.6))} opacity={0.9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, o + 0.3, o + 1.4)} />
      <Tx x={960} y={666 + Math.sin(t * 1.6) * 7} size={44} o={lin(t, rl + 0.2, rl + 0.5)}>関係性</Tx>
      <Scale x={960} y={200} k={5 + kk} arm={230} drop={170} pole={370} pan={100} l={<g><circle cx={-46} cy={-46} r={40} fill={C.cyan} /><circle cx={46} cy={-46} r={40} fill={C.key} /></g>} r={<rect x={-60} y={-100} width={120} height={96} rx={12} fill="#8c3040" stroke="#d98a92" strokeWidth={4} />} />
    </Svg>
    <Svg o={sp}>{[0, 1, 2].map((i) => { const at = th + i * 0.45, k = back(lin(t, at, at + 0.55)), x = 400 + i * 560; return <g key={i} transform={`translate(${x},480) scale(${k})`} opacity={lin(t, at, at + 0.2)}>
      <circle r={246} fill="#101830" stroke={[C.cyan, C.key, C.rose][i]} strokeWidth={7} /><circle cy={-248} r={52} fill={[C.cyan, C.key, C.rose][i]} /><Tx x={0} y={-226} size={62} fill={i === 2 ? C.white : INK}>{i + 1}</Tx>
      <Pg t={t} who="m" x={-168} g={150} s={0.36} ph={i} /><Pg t={t} who="w" x={168} g={150} s={0.35} look={-0.6} ph={i + 2} />
      <path d="M-190 156H190" stroke="#3a3540" strokeWidth={8} strokeLinecap="round" />
      <g transform="translate(0,-150) scale(0.42)"><Scale x={0} y={0} k={[-16, -5, 14][i] + Math.sin(t * 2 + i) * 3} arm={190} drop={150} pole={400} pan={90} l={<g><circle cx={-42} cy={-44} r={40} fill={C.cyan} /><circle cx={42} cy={-44} r={40} fill={C.key} /></g>} r={<rect x={-56} y={-96} width={112} height={94} rx={12} fill="#8c3040" stroke="#d98a92" strokeWidth={4} />} /></g></g>; })}</Svg><Foot from={850} />
    <Label t={t} at={K('1020', '違い')} y={765} size={50} serif color={C.white}>3つのパターンで違いを見る</Label>
  </AbsoluteFill>;
};

const Office: React.FC<{t: number}> = ({t}) => <g><rect x={0} y={90} width={1920} height={740} fill="#111a30" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={120 + i * 440} y={150} width={360} height={250} fill="#0a1226" stroke="#39435f" strokeWidth={6} />{Array.from({length: 7}, (_, j) => <path key={j} d={`M${126 + i * 440} ${172 + j * 34}h348`} stroke="#26304c" strokeWidth={9} />)}</g>)}<path d="M0 830H1920" stroke="#39435f" strokeWidth={8} />{[420, 1300].map((x) => <rect key={x} x={x} y={104} width={260} height={14} rx={7} fill="#fff3cf" opacity={0.75 + 0.05 * Math.sin(t * 3 + x)} />)}</g>;
// 1021-1022 職場。断ろうとする彼女の横で「断るコスト」が巨大化し床が割れる
const B15: React.FC<P> = ({o}) => {
  const t = useT(o), n = K('1021', '職場'), c = K('1022', '断る'), b = K('1022', 'もっとも'), g = 0.25 + 0.25 * on(t, c, 0.4) + 0.5 * back(lin(t, b, b + 0.7)), sh = Math.sin(t * 50) * 5 * (1 - lin(t, b + 0.4, b + 0.9)) * lin(t, b, b + 0.3);
  const zz = io3(lin(t, c - 0.5, c + 0.3)), inv = io3(lin(t, n, n + 1.1));
  return <AbsoluteFill style={{transform: `translateY(${sh}px)`}}><Svg><g transform={`translate(960,540) scale(${mix(1.16, 1, zz)}) translate(${mix(128, 0, zz) - 960},${mix(-38, 0, zz) - 540})`}>
    <Office t={t} />
    <g transform={`translate(${mix(330, 690, inv)},${mix(600, 560, inv) - Math.sin(inv * Math.PI) * 90}) rotate(${mix(-8, 6, inv)})`} opacity={1 - lin(t, c + 0.2, c + 0.6)}><rect x={-60} y={-36} width={120} height={76} rx={6} fill={PAPER} /><path d="M-60 -36L0 12L60 -36" fill="none" stroke="#b9a98e" strokeWidth={5} /></g>
    <Pg t={t} who="m" x={230} g={832} s={0.86} arm={0.35} talk={t < c ? 0.4 : 0} /><Pg t={t} who="w" x={760} g={832} s={0.82} look={t > c ? 0.6 : -0.6} lean={t > b ? -6 : 0} droop={0.5 * lin(t, b, b + 0.4)} />
    <rect x={390} y={640} width={240} height={18} fill="#8f7a68" /><path d="M410 658V830M610 658V830" stroke="#8f7a68" strokeWidth={12} /><rect x={450} y={556} width={120} height={80} rx={8} fill="#2b3147" stroke="#5a6380" strokeWidth={4} />
    <Weight x={1370} y={832} w={760 * g} h={560 * g} rows={['断るコスト']} size={110 * g} o={lin(t, c, c + 0.2)} />
    {[-1, 1].map((s) => <path key={s} d={`M${1370 + s * 380} 834l${s * 50} 26l${s * 30} -14l${s * 60} 30`} fill="none" stroke={C.rose} strokeWidth={7} strokeLinejoin="round" opacity={lin(t, b + 0.5, b + 0.7)} />)}
  </g></Svg><Foot from={855} />
    <div style={{position: 'absolute', left: 90, top: 128, display: 'flex', alignItems: 'center', gap: 26, background: 'rgba(3,5,11,0.82)', borderRadius: 60, padding: '12px 44px 12px 12px', opacity: lin(t, o + 0.1, o + 0.5)}}><div style={{width: 84, height: 84, borderRadius: 42, background: C.cyan, color: INK, fontFamily: F.sans, fontWeight: 900, fontSize: 56, textAlign: 'center', lineHeight: '84px'}}>1</div><div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.white, opacity: lin(t, n, n + 0.3), whiteSpace: 'nowrap'}}>職場や仕事関係</div></div>
  </AbsoluteFill>;
};

// 1023 翌日の廊下で気まずくすれ違う→書類の受け渡しが止まる→先輩・取引先に頭を下げる
const B16: React.FC<P> = ({o}) => {
  const t = useT(o), nx = K('1023', '翌日'), kz = K('1023', '気まず'), wk = K('1023', '仕事の'), se = K('1023', '先輩'), to = K('1023', '取引先'), kd = K('1023', '角を');
  const p = lin(t, nx - 0.2, wk), a = 1 - lin(t, wk - 0.3, wk), b = io(t, wk - 0.3, se, 0.35), c = lin(t, se - 0.3, se), stop = K('1023', '直結'), fl = lin(t, stop, stop + 0.7), dx = t < stop ? mix(560, 960, io3(lin(t, wk, wk + 0.9))) : 960;
  const fp = lin(t, nx, nx + 0.4);
  return <AbsoluteFill>
    <Svg o={a}><rect y={90} width={1920} height={740} fill="#131a2e" /><path d="M0 830H1920M0 330H700M1220 330H1920" stroke="#39435f" strokeWidth={8} />{[300, 1480].map((x) => <rect key={x} x={x} y={430} width={210} height={400} fill="#1d2744" stroke="#39435f" strokeWidth={6} />)}
      <rect x={810} y={130} width={300} height={280} rx={16} fill={PAPER} /><rect x={810} y={130} width={300} height={62} rx={16} fill={C.rose} /><Tx x={960} y={330} size={96} fill={INK}>{fp > 0.5 ? '翌日' : ''}</Tx><g transform={`translate(810,192) scale(1,${1 - fp})`}><rect width={300} height={218} fill="#ddd2c0" /></g>
      <Pg t={t} who="m" x={mix(300, 1120, p)} g={832} s={0.78} walk={1} droop={0.9 * lin(t, kz, kz + 0.3)} /><Pg t={t} who="w" x={mix(1620, 800, p)} g={832} s={0.76} look={-0.6} walk={1} ph={1} droop={0.9 * lin(t, kz, kz + 0.3)} />
      <g opacity={lin(t, kz, kz + 0.3)}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${860 + i * 66} 470v150`} stroke="#8b93b0" strokeWidth={8} strokeLinecap="round" strokeDasharray="40 24" strokeDashoffset={-t * 60} />)}</g>
    </Svg>
    <Svg o={b}><Office t={t} />{[330, 1590].map((x) => <g key={x}><rect x={x - 170} y={640} width={340} height={20} fill="#8f7a68" /><path d={`M${x - 145} 660V830M${x + 145} 660V830`} stroke="#8f7a68" strokeWidth={12} /></g>)}
      <Pg t={t} who="m" x={440} g={1010} s={0.92} arm={0.8} o={0} /><Pg t={t} who="m" x={540} g={832} s={0.86} arm={0.8 * (1 - fl)} /><Pg t={t} who="w" x={1380} g={832} s={0.84} look={fl > 0.3 ? 0.6 : -0.6} droop={0.4} />
      <g transform={`translate(${dx},${mix(560, 770, fl * fl)}) rotate(${fl * 78 - 6})`}><rect x={-66} y={-86} width={132} height={172} rx={6} fill={PAPER} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-42 ${-52 + i * 32}h${i % 2 ? 60 : 84}`} stroke="#9a8f80" strokeWidth={8} />)}</g>
      <path d="M920 440l80 80M1000 440l-80 80" stroke={C.rose} strokeWidth={18} strokeLinecap="round" opacity={lin(t, stop + 0.2, stop + 0.4)} /></Svg>
    <Svg o={c}><rect y={90} width={1920} height={740} fill="#0d1426" /><path d="M0 830H1920" stroke="#39435f" strokeWidth={8} />
      <Pg t={t} who="m" x={1130} g={832} s={0.98} look={-0.7} col="#8fa0c8" /><Pg t={t} who="m" x={1560} g={832} s={1.04} look={-0.7} col="#a8926a" ph={2} o={lin(t, to - 0.1, to + 0.2)} />
      <Pg t={t} who="w" x={480} g={832} s={0.72} look={0.6} lean={34 * io3(lin(t, kd - 0.2, kd + 0.5))} droop={lin(t, kd - 0.2, kd + 0.5)} />
      <Tx x={1130} y={236} size={54} fill="#b8c6ea">先輩</Tx><Tx x={1560} y={200} size={54} fill={C.gold} o={lin(t, to, to + 0.2)}>取引先</Tx></Svg>
    <Foot from={850} />
    <Label t={t} at={wk} until={se - 0.1} y={700} size={50}>仕事のやりやすさに<span style={{color: C.rose}}>直結</span></Label>
    <Label t={t} at={kd} x={90} y={240} w={800} size={62} serif color={C.rose}>角を立てられない</Label>
  </AbsoluteFill>;
};

// 1024 「OK」の吹き出しの中身。ほとんどが「断るほうが面倒」で満ちている
const B17: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('1024', '「嫌いでは'), b = K('1024', '断る'), hi = K('1024', 'リスクが'), r = K('1024', 'OKの'), mx = K('1024', '大きく');
  const lv = 0.18 * on(t, a, 0.9), lb = 0.5 * io3(lin(t, b, hi + 1)) + 0.18 * on(t, mx, 0.8), H = 560, bot = 740, yb = bot - H * lb, yt = yb - H * lv;
  const wave = (y: number, ph: number) => { let d = `M740 ${bot + 20}`; for (let x = 740; x <= 1700; x += 40) d += `L${x} ${y + Math.sin(x / 80 + t * 3 + ph) * 8}`; return d + `V${bot + 20}z`; };
  return <AbsoluteFill><Svg>
    <clipPath id="p1-ok"><path d="M800 170H1640Q1700 170 1700 230V680Q1700 740 1640 740H980L800 830L840 740H800Q740 740 740 680V230Q740 170 800 170z" /></clipPath>
    <Pg t={t} who="w" x={420} g={832} s={1.02} look={0.6} talk={io(t, r, r + 1.6, 0.2) * 0.5} droop={0.3} />
    <g clipPath="url(#p1-ok)"><rect x={740} y={160} width={960} height={680} fill="#0b1122" /><path d={wave(yt, 0)} fill={C.cyan} opacity={lv > 0.01 ? 1 : 0} /><path d={wave(yb, 1.4)} fill="#a83248" opacity={lb > 0.01 ? 1 : 0} /><rect x={740} y={738} width={300} height={100} fill="#a83248" opacity={lin(lb, 0, 0.05)} />
      {Array.from({length: 12}, (_, i) => { const u = (t * 0.35 + i * 0.137) % 1; return <circle key={i} cx={800 + (i * 211) % 850} cy={mix(730, yb + 20, u)} r={6 + (i % 3) * 4} fill="rgba(255,255,255,0.22)" opacity={lb > 0.1 ? 1 - u : 0} />; })}</g>
    <path d="M800 170H1640Q1700 170 1700 230V680Q1700 740 1640 740H980L800 830L840 740H800Q740 740 740 680V230Q740 170 800 170z" fill="none" stroke={PAPER} strokeWidth={9} strokeLinejoin="round" />
    <Tx x={1220} y={yt + 66} size={46} fill={INK} o={lin(t, a + 0.3, a + 0.7)}>嫌いではない</Tx>
    <Tx x={1220} y={(yb + bot) / 2 + 2} size={64} o={lin(t, b + 0.7, b + 1.1)}>断るほうが面倒で</Tx><Tx x={1220} y={(yb + bot) / 2 + 84} size={64} o={lin(t, hi + 0.5, hi + 0.8)}>リスクが高い</Tx>
  </Svg><Foot from={850} />
    <Label t={t} at={r} x={90} y={130} w={620} size={62} serif color={C.cyan}>OKの返事の中身</Label>
  </AbsoluteFill>;
};

// 1025 平日の夕方、会社から目と鼻の先の店へ。社員証を下げたままの彼女の頭の中は「仕事の延長」
const B18: React.FC<P> = ({o}) => {
  const t = useT(o), nr = K('1025', '職場から'), fst = K('1025', '1回目'), a = K('1025', '「仕事の延長'), b = K('1025', '「コミュ'), pr = K('1025', '処理'), k = lin(t, nr, a + 1.6), wx = mix(520, 1090, k), dusk = lin(t, o, o + 5);
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p1-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101a3c" /><stop offset="1" stopColor="#7a3b3f" stopOpacity={1 - 0.55 * dusk} /></linearGradient></defs>
    <rect width={1920} height={832} fill="url(#p1-dusk)" /><circle cx={1000} cy={mix(560, 860, dusk)} r={80} fill="#ff9a55" opacity={0.85} />
    <rect y={826} width={1920} height={260} fill="#14101c" /><path d="M0 828H1920" stroke="#5b4636" strokeWidth={8} />
    <rect x={90} y={250} width={340} height={578} fill="#1a2547" stroke="#46547c" strokeWidth={6} />{Array.from({length: 20}, (_, i) => <rect key={i} x={124 + (i % 4) * 72} y={350 + Math.floor(i / 4) * 72} width={48} height={42} fill="#ffe2a0" opacity={(i * 7) % 5 < 2 ? 0.15 : 0.7} />)}<Tx x={260} y={320} size={46}>職場</Tx><rect x={215} y={738} width={90} height={90} fill="#070a14" />
    <g><rect x={1480} y={480} width={350} height={348} fill="#3b2520" stroke={C.gold} strokeWidth={5} /><path d="M1450 480H1860L1830 400H1480z" fill="#8c3040" /><rect x={1510} y={530} width={150} height={150} fill="#ffcf7d" opacity={0.8 + 0.1 * Math.sin(t * 2)} /><rect x={1700} y={540} width={100} height={288} fill="#ffcf7d" opacity={0.35} />{[0, 1, 2].map((i) => <path key={i} d={`M${1700 + i * 34} 540h32v${88 + Math.sin(t * 2 + i) * 5}h-32z`} fill="#2c3d6e" />)}</g>
    <g opacity={lin(t, nr, nr + 0.4)}><path d="M440 870H1470" stroke={C.cyan} strokeWidth={6} strokeDasharray="10 12" /><path d="M440 854V886M1470 854V886" stroke={C.cyan} strokeWidth={6} /></g>
    <Pg t={t} who="m" x={wx + 180} g={828} s={0.66} walk={k < 1 ? 1 : 0.1} o={lin(t, o + 1, o + 1.5)} /><Pg t={t} who="w" x={wx} g={828} s={0.64} walk={k < 1 ? 1 : 0.1} ph={1.5} o={lin(t, o + 1, o + 1.5)} />
    <g opacity={lin(t, o + 1, o + 1.5)}><path d={`M${wx - 24} 566L${wx + 2} 630L${wx + 26} 566`} fill="none" stroke="#3558a8" strokeWidth={6} /><rect x={wx - 20} y={628 + Math.sin(t * 4) * 3} width={44} height={56} rx={5} fill="#fff" /><rect x={wx - 10} y={638 + Math.sin(t * 4) * 3} width={24} height={20} fill="#3558a8" /></g>
  </Svg><Foot from={880} />
    <Label t={t} at={o + 0.3} until={a} x={480} y={140} w={960} size={52}>平日の仕事終わり<span style={{color: C.cyan, opacity: lin(t, fst, fst + 0.3)}}>　1回目の食事</span></Label>
    <Bubble28 t={t} at={a} x={620} y={140} think rows={['仕事の延長']} size={52} tone="rose" />
    <Bubble28 t={t} at={b} x={740} y={278} think rows={['コミュニケーションの一環']} size={42} />
    <div style={{position: 'absolute', left: 1490, top: 170, opacity: lin(t, pr, pr + 0.25), transform: `rotate(-8deg) scale(${1.6 - 0.6 * on(t, pr, 0.25)})`, border: `7px solid ${C.cyan}`, borderRadius: 14, padding: '8px 30px', fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.cyan}}>処理済み</div>
  </AbsoluteFill>;
};

// 1026 「脈あり」の旗を掲げて薄い氷の上へ。ひびが走る
const B19: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('1026', '「2人きり'), m = K('1026', '脈あり'), rd = K('1026', '読み切る'), d = K('1026', 'もっとも'), x = mix(300, 900, lin(t, o, rd + 0.4)), cr = lin(t, m + 0.2, d + 0.6), sink = 26 * on(t, d, 0.6), dim = 1 - 0.72 * lin(t, d - 0.1, d + 0.3);
  const cracks = ['M900 722l-90 40l-60 -14l-120 50l-150 -20', 'M900 722l80 30l70 -20l130 46l170 -26', 'M900 722l20 60l-50 40l40 50', 'M810 762l-20 60l-80 30', 'M1050 732l40 70l90 20', 'M1180 778l30 -50l120 -14'];
  return <AbsoluteFill><Svg o={dim}>
    <rect width={1920} height={1080} fill="#0a1226" />{[0, 1, 2].map((i) => <path key={i} d={`M${-100 + i * 700} 690L${250 + i * 700} ${330 + i * 40}L${620 + i * 700} 690z`} fill="#141f3d" />)}
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 197 + Math.sin(t + i) * 20) % 1920} cy={(i * 91 + t * 50) % 680} r={2 + (i % 3)} fill="#cfe0ff" opacity={0.5} />)}
    <rect y={690} width={1920} height={390} fill="#7fa3cf" /><path d="M0 690H1920" stroke="#d7e6fb" strokeWidth={8} /><path d="M160 760h260M1300 800h320M520 850h200" stroke="#a9c5e6" strokeWidth={9} strokeLinecap="round" />
    {cracks.map((c, i) => <path key={i} d={c} fill="none" stroke="#0d1a33" strokeWidth={i < 3 ? 11 : 7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(cr, i * 0.1, i * 0.1 + 0.5)} opacity={cr > i * 0.1 ? 1 : 0} />)}
    <ellipse cx={x} cy={730} rx={90} ry={16} fill="#0d1a33" opacity={0.3 + 0.5 * lin(t, d, d + 0.4)} />
    <g transform={`rotate(${sink * 0.25} ${x} 720)`}><Pg t={t} who="m" x={x} g={726 + sink} s={0.76} walk={t < rd + 0.4 ? 1 : 0} arm={0.9} />
      <path d={`M${x + 74} ${560 + sink}V${250 + sink}`} stroke={C.white} strokeWidth={9} strokeLinecap="round" /><path d={`M${x + 78} ${252 + sink}q60 ${18 * Math.sin(t * 5)} 120 0t120 0v104q-60 ${-18 * Math.sin(t * 5)} -120 0t-120 0z`} fill={C.rose} /><Tx x={x + 198} y={322 + sink} size={56} o={lin(t, m, m + 0.2)}>脈あり</Tx></g>
  </Svg><Foot from={840} />
    <Bubble28 t={t} at={a} until={d} x={110} y={140} think rows={['2人きりで来てくれた']} size={44} />
    <Telop28 t={t} at={d + 0.1} until={E('1026') + 0.55} fx="stampInk" x={0} y={440} size={118} rows={[[['もっとも危険な判断', true]]]} />
  </AbsoluteFill>;
};

// 1027-1028 紹介者をはさんだ3人と、同じコミュニティの輪。糸が彼女を席へ引っぱる
const B20: React.FC<P> = ({o}) => {
  const t = useT(o), it = K('1027', '知人'), cm = K('1027', '趣味'), net = K('1028', '共通'), a = K('1028', '「せっかく'), b = K('1028', '「同じ'), pw = K('1028', '力学'), pull = io3(lin(t, pw - 0.3, pw + 0.8));
  const wx = mix(330, 520, pull), ppl = Array.from({length: 6}, (_, i) => ({x: 560 + i * 160, g: 560 + (i % 2) * 26}));
  const ln = (x1: number, y1: number, x2: number, y2: number, at: number, k: string | number, w = 5) => <path key={k} d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 26 + Math.sin(t * 2 + x1) * 8} ${x2} ${y2}`} fill="none" stroke={C.cyan} strokeWidth={w} opacity={t > at ? 0.75 : 0} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, at, at + 0.7)} />;
  return <AbsoluteFill><Svg>
    <path d="M110 834H1810" stroke="#3a3540" strokeWidth={10} strokeLinecap="round" />
    {ppl.map((p, i) => ln(p.x, p.g - 100, i % 2 ? wx : 1590, 560, net + i * 0.12, `n${i}`, 3))}
    {ppl.slice(0, 5).map((p, i) => ln(p.x, p.g - 110, ppl[i + 1].x, ppl[i + 1].g - 110, net + 0.3 + i * 0.1, `m${i}`, 3))}
    {ppl.map((p, i) => <Pg key={i} t={t} who={i % 2 ? 'w' : 'm'} x={p.x} g={p.g} s={0.3} col="#7f88a8" o={lin(t, cm + i * 0.12, cm + 0.3 + i * 0.12)} ph={i} look={i < 3 ? 0.5 : -0.5} />)}
    {ln(wx + 40, 600, 920, 640, it, 'a', mix(7, 12, pull))}{ln(1000, 640, 1550, 600, it + 0.3, 'b', 7)}
    <Pg t={t} who="w" x={wx} g={832} s={0.76} walk={pull > 0 && pull < 1 ? 1 : 0} lean={8 * Math.sin(pull * Math.PI)} nod={4 * Math.sin(t * 2.4)} />
    <Pg t={t} who="m" x={960} g={832} s={0.62} col={C.gold} o={lin(t, it - 0.2, it + 0.2)} arm={0.4} talk={t < E('1027') ? 0.4 : 0} look={Math.sin(t * 1.1)} />
    <Pg t={t} who="m" x={1590} g={832} s={0.78} look={-0.6} ph={1} />
    <Tx x={1040} y={800} size={38} fill={C.gold} anchor="start" o={lin(t, a, a + 0.3)}>紹介してくれた人</Tx>
  </Svg><Foot from={850} />
    <div style={{position: 'absolute', left: 90, top: 128, display: 'flex', alignItems: 'center', gap: 26, opacity: io(t, o + 0.1, a, 0.4)}}><div style={{width: 84, height: 84, borderRadius: 42, background: C.key, color: INK, fontFamily: F.sans, fontWeight: 900, fontSize: 56, textAlign: 'center', lineHeight: '84px'}}>2</div><div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.white, whiteSpace: 'nowrap'}}><span style={{opacity: lin(t, it, it + 0.3)}}>知人の紹介</span><span style={{opacity: lin(t, cm, cm + 0.3)}}>　趣味・コミュニティのつながり</span></div></div>
    <Bubble28 t={t} at={a} x={110} y={130} think rows={['せっかく紹介してくれた', '人の顔を立てよう']} size={40} tone="rose" />
    <Bubble28 t={t} at={b} x={690} y={130} think rows={['同じコミュニティにいるから、', '一度くらい話してみてもいいか']} size={40} />
  </AbsoluteFill>;
};

// 1029 太い鎖と細い糸（義理の強さの違い）→ 彼女の机の上の「仮審査」の書類
const B21: React.FC<P> = ({o}) => {
  const t = useT(o), gi = K('1029', '強い義理'), hn = K('1029', '本音'), a = K('1029', '「まだ'), b = K('1029', '1回ちゃんと'), w = K('1029', 'どんな人'), ks = K('1029', '「仮審査'), sw = lin(t, hn - 0.5, hn), sc = lin(t, b, ks);
  return <AbsoluteFill>
    <Svg o={1 - sw}>{[0, 1].map((i) => { const g = i ? 810 : 450, k = lin(t, o + 0.2 + i * 0.5, o + 0.7 + i * 0.5); return <g key={i} opacity={k}><Pg t={t} who="w" x={420} g={g} s={0.5} lean={i ? 0 : 8} /><Pg t={t} who="m" x={1500} g={g} s={0.5} look={-0.6} ph={i} />
      {i ? <path d={`M480 ${g - 90}Q960 ${g + 20 + Math.sin(t * 2) * 16} 1440 ${g - 90}`} fill="none" stroke={C.cyan} strokeWidth={5} /> : Array.from({length: 14}, (_, j) => <ellipse key={j} cx={500 + j * 71} cy={g - 90 + Math.sin(t * 20 + j) * 1.2} rx={46} ry={j % 2 ? 9 : 24} fill="none" stroke="#c98a8e" strokeWidth={13} />)}
      <Tx x={960} y={i ? g - 150 : g - 170} size={46} fill={i ? C.cyan : '#e0a4a8'}>{i ? '紹介・コミュニティ' : '職場'}</Tx></g>; })}
      </Svg>
    <Svg o={sw}>
      <Pg t={t} who="w" x={360} g={840} s={0.98} look={0.6} arm={0.55 * lin(t, b, b + 0.4)} nod={5 * Math.sin(t * 2)} />
      <g transform="translate(1310,490) rotate(2)"><rect x={-300} y={-350} width={600} height={690} rx={10} fill={PAPER} /><rect x={-90} y={-380} width={180} height={52} rx={12} fill="#8f7a68" />
        <rect x={-250} y={-290} width={200} height={240} fill="#c8cfdf" /><clipPath id="p1-id"><rect x={-250} y={-290} width={200} height={240} /></clipPath><g clipPath="url(#p1-id)"><Person t={t} who="m" x={-150} y={-130} s={0.62} col="#5a688c" /></g>
        <Tx x={110} y={-200} size={40} fill={INK} o={lin(t, a, a + 0.3)}>恋愛対象</Tx><Tx x={110} y={-120} size={64} fill="#8a8078" o={lin(t, a + 0.3, a + 0.6)}>まだ</Tx>
        <Tx x={0} y={20} size={44} fill={INK} o={lin(t, w, w + 0.3)}>どんな人か確かめる</Tx>
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(-230,${70 + i * 62})`} opacity={lin(t, b + i * 0.2, b + 0.3 + i * 0.2)}><rect width={40} height={40} rx={6} fill="none" stroke="#7a6f64" strokeWidth={5} /><path d={`M70 20h${[380, 300, 350, 260][i]}`} stroke="#b9ad9c" strokeWidth={12} strokeLinecap="round" /><Tx x={20} y={34} size={34} fill="#8a8078" o={lin(t, w + i * 0.35, w + 0.2 + i * 0.35)}>？</Tx></g>)}
      </g>
      <g transform={`translate(${mix(1100, 1450, 0.5 + 0.5 * Math.sin(sc * 11))},${mix(300, 720, sc)})`} opacity={io(t, b, ks, 0.3)}><circle r={86} fill="rgba(255,217,138,0.18)" stroke={C.gold} strokeWidth={14} /><path d="M62 62L150 150" stroke={C.gold} strokeWidth={24} strokeLinecap="round" /></g>
      <g transform={`translate(1310,520) rotate(-12) scale(${mix(2, 1, on(t, ks, 0.25))})`} opacity={lin(t, ks, ks + 0.15)}><rect x={-270} y={-96} width={540} height={192} rx={20} fill="rgba(243,236,224,0.94)" stroke={C.key} strokeWidth={13} /><Tx x={0} y={48} size={136} fill={C.key} serif>仮審査</Tx></g>
    </Svg><Foot from={855} />
    <Label t={t} at={gi} until={hn - 0.3} x={560} y={470} w={800} size={60} serif>職場ほど強い<span style={{color: C.rose}}>義理</span>はない</Label>
    <Label t={t} at={hn} x={90} y={130} w={620} size={56} serif color={C.rose}>女性の本音</Label>
  </AbsoluteFill>;
};

// 1030-1032 アプリで2人の写真が合わさる→低いハードルを軽くまたぐ→その先に高い壁
const B22: React.FC<P> = ({o}) => {
  const t = useT(o), ap = K('1030', 'マッチング'), pm = K('1030', '恋愛前提'), h = L('1031'), lo = K('1031', '入口'), yu = K('1031', 'もっとも'), sv = K('1032', '実は'), se = K('1032', 'シビア');
  const A = 1 - lin(t, h - 0.3, h + 0.1), j = lin(t, lo, lo + 1.1), cam = io3(lin(t, sv - 0.2, sv + 0.9)), mx = t < sv ? mix(300, 980, lin(t, h, yu + 0.8)) : mix(980, 1290, lin(t, sv, sv + 1.2)), jy = Math.sin(j * Math.PI) * 110, wall = back(lin(t, sv, sv + 0.7));
  return <AbsoluteFill>
    <Svg o={A}><g><rect x={690} y={130} width={540} height={710} rx={52} fill="#0c1020" stroke="#2b3147" strokeWidth={12} />
      {[0, 1].map((i) => { const k = on(t, ap + i * 0.25, 0.7), s = i ? 1 : -1; return <g key={i} transform={`translate(${960 + s * mix(560, 118, k)},${430}) rotate(${s * mix(26, 7, k)})`}><rect x={-128} y={-190} width={256} height={360} rx={24} fill={i ? '#5a3040' : '#2a3a62'} stroke={PAPER} strokeWidth={7} /><clipPath id={`p1-ap${i}`}><rect x={-124} y={-186} width={248} height={352} rx={20} /></clipPath><g clipPath={`url(#p1-ap${i})`}><Person t={t} who={i ? 'w' : 'm'} x={0} y={40} s={0.85} look={i ? -0.6 : 0.6} ph={i} /></g></g>; })}
      <Heart x={960} y={690} s={1.5 * back(lin(t, pm, pm + 0.5)) * (1 + 0.06 * Math.sin(t * 6))} o={lin(t, pm, pm + 0.1)} /></g></Svg>
    <Svg o={1 - A}><g transform={`translate(${-330 * cam},0)`}>
      <path d="M0 834H2400" stroke="#8c4a3a" strokeWidth={12} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 110} 852l-50 40`} stroke="#5b342c" strokeWidth={7} />)}
      <g transform="translate(700,832)"><path d="M-70 0V-120H70V0M-90 -120H90" fill="none" stroke={C.cyan} strokeWidth={14} strokeLinecap="round" /></g>
      <Pg t={t} who="m" x={mx} g={828 - jy} s={0.76} walk={1} arm={0.6 * Math.sin(j * Math.PI)} col={t < sv ? GOLD : undefined} droop={t > se ? 0 : 0} lean={t > se ? -8 : 0} />
      <g transform={`translate(1760,${mix(1700, 832, wall)})`}><rect x={-190} y={-640} width={420} height={650} fill="#4a3038" stroke={C.rose} strokeWidth={9} />{Array.from({length: 24}, (_, i) => <rect key={i} x={-184 + (i % 4) * 103} y={-632 + Math.floor(i / 4) * 107} width={95} height={99} fill={i % 3 ? '#5a3038' : '#6d3a42'} />)}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-190 + i * 72} -640l30 -44l30 44z`} fill={C.rose} />)}</g>
    </g></Svg><Foot from={855} />
    <div style={{position: 'absolute', left: 90, top: 128, width: 580, opacity: A, fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.white}}><div style={{width: 84, height: 84, borderRadius: 42, background: C.rose, fontSize: 56, textAlign: 'center', lineHeight: '84px', opacity: lin(t, o + 0.1, o + 0.4)}}>3</div><div style={{marginTop: 24, opacity: lin(t, ap, ap + 0.3), whiteSpace: 'nowrap'}}>マッチングアプリ</div></div>
    <Label t={t} at={pm + 0.3} until={h} x={1290} y={420} w={560} size={56} serif color={C.rose}>恋愛前提の出会い</Label>
    <Label t={t} at={lo} until={sv + 0.2} x={380} y={150} w={640} size={56} color={C.cyan}>入口のハードル</Label>
    <Label t={t} at={yu} until={sv + 0.2} x={1080} y={300} w={700} size={62} serif>もっとも有利に見える</Label>
    <Label t={t} at={se - 0.4} x={130} y={240} w={1000} size={88} serif color={C.rose}>もっともシビア</Label>
  </AbsoluteFill>;
};

// 1033 写真の風船がふくらむ（期待値）→ 席の実物に重ねて照合 → 減点が高速で始まる
const B23: React.FC<P> = ({o}) => {
  const t = useT(o), ph = K('1033', '写真'), ex = K('1033', '期待値'), re = K('1033', '目の前'), mt = K('1033', '照合'), de = K('1033', '「減点'), st = K('1033', '席に'), hi = K('1033', 'ハイスピード');
  const inf = on(t, ph, 0.6) * 0.62 + 0.38 * io3(lin(t, K('1033', '膨らませた'), ex + 0.5)), mv = io3(lin(t, mt - 0.2, mt + 0.8)), bx = mix(560, 1240, mv), by = mix(420, 525, mv), n = t < de ? 0 : t < hi ? Math.floor((t - de) / 0.75) : Math.floor((hi - de) / 0.75) + Math.floor((t - hi) / 0.2), bar = Math.max(0.16, 1 - n * 0.055), scan = 300 + 480 * (0.5 + 0.5 * Math.sin((t - mt) * 3));
  return <AbsoluteFill><Svg>
    {/* 実物の男：椅子と机 */}
    <g opacity={lin(t, re, re + 0.4)}><path d="M1130 830V560M1130 700H1290" stroke="#8f7a68" strokeWidth={16} strokeLinecap="round" /><Pg t={t} who="m" x={1240} g={mix(910, 950, on(t, st, 0.3))} s={0.92} look={-0.6} col={n > 6 ? DULL : undefined} droop={0.6 * lin(t, hi, hi + 1)} /><rect x={990} y={798} width={500} height={24} rx={8} fill="#a08a72" /><rect x={1020} y={822} width={440} height={240} fill="#0a0c16" /></g>
    {/* 期待値の風船（写真） */}
    <g transform={`translate(${bx},${by + Math.sin(t * 1.5) * 8 * (1 - mv)}) scale(${mix(inf, 0.86, mv)})`} opacity={lin(t, ph, ph + 0.2) * mix(1, 0.34, mv) * (1 - 0.4 * lin(t, de, de + 0.6))}><path d="M0 300C-30 340 30 370 0 420" fill="none" stroke={C.gold} strokeWidth={5} opacity={1 - mv} /><ellipse rx={280} ry={300} fill="#ffd98a" /><ellipse rx={250} ry={268} fill="#fff3cf" /><Person t={t} who="m" x={0} y={-10} s={0.8} look={-0.6} col="#d99a35" body={false} /><path d="M-62 60Q-56 8 0 8T62 60V170H-62z" fill="#d99a35" /><ellipse cx={-150} cy={-170} rx={36} ry={60} fill="#fff" opacity={0.8} transform="rotate(30 -150 -170)" /></g>
    {/* 会う前のスマホ */}
    <g transform="translate(230,640)" opacity={1 - mv}><rect x={-70} y={-130} width={140} height={250} rx={20} fill="#0c1020" stroke="#5a6380" strokeWidth={7} />{[0, 1, 2].map((i) => <rect key={i} x={i % 2 ? -16 : -50} y={-90 + i * 56} width={66} height={36} rx={12} fill={i % 2 ? C.cyan : PAPER} opacity={lin(t, ph + 0.4 + i * 0.3, ph + 0.7 + i * 0.3)} />)}</g>
    <rect x={960} y={scan} width={560} height={7} fill={C.key} opacity={io(t, mt, E('1033') + 1, 0.3)} /><path d="M940 270v-50h60M1540 270v-50h-60M940 760v50h60M1540 760v50h-60" fill="none" stroke={C.key} strokeWidth={9} opacity={lin(t, mt, mt + 0.3)} />
    <g opacity={lin(t, de, de + 0.3)}><rect x={1690} y={230} width={90} height={560} rx={16} fill="#0a0f1f" stroke={C.gray} strokeWidth={5} /><rect x={1698} y={238 + 544 * (1 - bar)} width={74} height={544 * bar} rx={10} fill={bar < 0.5 ? C.rose : C.cyan} /><Tx x={1735} y={208} size={42}>評価</Tx></g>
    {Array.from({length: Math.min(n, 16)}, (_, i) => { const at = i * 0.75 + de < hi ? de + (i + 1) * 0.75 : 0, a0 = at && at < hi ? at : hi + (i + 1 - Math.floor((hi - de) / 0.75)) * 0.2, k = lin(t, a0, a0 + 0.9); return <rect key={i} x={[985, 1420, 1030, 1390][i % 4] + (i * 37) % 50} y={330 + (i * 113) % 330 - k * 50} width={78} height={22} rx={6} fill={C.rose} opacity={1 - k * k} />; })}
  </Svg><Foot from={835} />
    <Label t={t} at={ex} until={mt} x={810} y={170} w={360} size={64} serif color={C.cyan} align="left">期待値</Label>
    <Label t={t} at={re + 0.2} until={mt} x={1380} y={400} w={400} size={56}>目の前の実物</Label>
    <Label t={t} at={mt} until={de} x={110} y={360} w={760} size={90} serif color={C.key}>照合</Label>
    <Label t={t} at={de} x={90} y={330} w={800} size={92} serif color={C.rose}>減点方式の<br />審査</Label>
    <Label t={t} at={hi} x={90} y={620} w={800} size={56}>席についた瞬間から</Label>
  </AbsoluteFill>;
};

// 1034 レストラン。身を乗り出してくる男、引く女、評価のろうそくが短くなる
const B24: React.FC<P> = ({o}) => {
  const t = useT(o), re = K('1034', '実際に'), cl = K('1034', '距離'), sc = K('1034', '少し怖い'), tp = K('1034', '「会話'), mi = K('1034', 'ほんの'), dn = K('1034', '一気に'), k = io3(lin(t, cl, sc + 0.3)), fall = on(t, dn, 0.8);
  const man = {x: mix(540, 790, k), lean: 14 * k, arm: 0.6 * k, talk: t > tp - 0.5 && t < mi ? 0.6 : 0.2} as unknown as Face, woman = {x: mix(1380, 1470, k), lean: -7 * k, look: t > tp ? 0.5 : -0.7, droop: 0.5 * lin(t, tp, tp + 0.4)} as unknown as Face;
  return <AbsoluteFill><Cam t={t} a={o} b={E('1034')} from={[1, 0, 0]} to={[1.05, -20, 0]}><DinnerStage t={t} man={man} woman={woman} warm={1 - 0.8 * fall} eaten={0.1} wine={[0.7, 0.75]} />
    <AbsoluteFill style={{background: '#05060c', opacity: 0.55 * fall}} /></Cam>
    <Foot from={860} />
    <Bubble28 t={t} at={o + 0.3} until={re + 0.1} x={1100} y={190} side="r" think rows={['メッセージでは', '優しそうだったけれど']} size={42} />
    <Bubble28 t={t} at={cl} until={tp} x={1060} y={190} side="r" think rows={['距離の詰め方が強引で', <span key="a" style={{opacity: lin(t, sc, sc + 0.2), color: '#c81e36'}}>少し怖い</span>]} size={42} tone="rose" />
    <Bubble28 t={t} at={tp} until={dn} x={1060} y={230} side="r" think rows={['会話のテンポが合わない']} size={42} tone="rose" />
    <Label t={t} at={mi} until={dn + 0.2} x={535} y={150} w={560} size={50} serif>ほんの数分の<span style={{color: C.key}}>違和感</span></Label>
    <Svg><g opacity={lin(t, mi, mi + 0.4)}><path d="M520 340H900C1000 340 1010 400 1040 520S1090 690 1180 700" fill="none" stroke={C.rose} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - (0.42 * lin(t, mi, dn) + 0.58 * fall)} opacity={lin(t, dn - 0.1, dn + 0.1)} /><path d="M1140 660l46 42l-56 26" fill="none" stroke={C.rose} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={lin(t, dn + 0.5, dn + 0.7)} /></g></Svg>
    <Label t={t} at={dn} x={400} y={150} w={1120} size={84} serif color={C.rose}>評価が一気に下がる</Label>
  </AbsoluteFill>;
};

// 1035 足切りの門：2つのランプが点いて扉が開き、彼が中へ通される
const B25: React.FC<P> = ({o}) => {
  const t = useT(o), ok = K('1035', 'OKして'), a = K('1035', '「生理的'), b = K('1035', '「最低限'), g = K('1035', '足切り'), op = io3(lin(t, g, g + 0.8)), wk = io3(lin(t, g + 0.6, E('1035') + 0.6)), ar = lin(t, o, o + 2);
  return <AbsoluteFill><Cam t={t} a={o} b={E('1035') + 0.6} from={[1, 0, 0]} to={[1.07, 0, -20]}><Svg>
    <rect width={1920} height={1080} fill="#0d101e" /><path d="M0 832H1920" stroke="#4a4250" strokeWidth={10} />
    <rect x={640} y={330} width={640} height={502} fill="#ffcf7d" opacity={0.75 * op} /><path d="M640 832H1280L1480 960H440z" fill="#ffcf7d" opacity={0.2 * op} />
    <Pg t={t} who="m" x={mix(mix(60, 330, ar), 960, wk)} g={832} s={mix(0.72, 0.6, wk)} walk={ar < 1 || (wk > 0 && wk < 1) ? 1 : 0} col={wk > 0 ? GOLD : undefined} arm={0.3} />
    <clipPath id="p1-gt"><rect x={640} y={330} width={640} height={502} /></clipPath><g clipPath="url(#p1-gt)">{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 320 * op},0)`}><rect x={s < 0 ? 640 : 960} y={330} width={320} height={502} fill="#3a4568" stroke="#5a6b94" strokeWidth={8} /><rect x={s < 0 ? 690 : 1010} y={390} width={220} height={390} fill="none" stroke="#5a6b94" strokeWidth={6} /><circle cx={960 + s * 36} cy={590} r={13} fill={C.gold} /></g>)}</g>
    <path d="M590 832V320M1330 832V320" stroke="#8f7a68" strokeWidth={56} /><rect x={540} y={250} width={840} height={78} rx={10} fill="#8f7a68" /><Tx x={960} y={306} size={48} fill={INK} o={lin(t, g, g + 0.3)}>足切り通過</Tx>
    {[a, b].map((at, i) => <g key={i} transform={`translate(${590 + i * 740},420)`}><circle r={44} fill={t > at ? '#7ed08c' : '#1c1a22'} stroke={INK} strokeWidth={6} /><path d="M-20 2L-5 18L22 -16" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={lin(t, at + 0.2, at + 0.4)} /><circle r={90} fill="#7ed08c" opacity={0.2 * lin(t, at, at + 0.3)} /></g>)}
  </Svg></Cam><Foot from={850} />
    <Label t={t} at={ok} until={a} y={118} size={52}>2人きりの食事を<span style={{color: C.cyan}}>OK</span>してくれた事実</Label>
    <Label t={t} at={a} x={90} y={122} w={760} size={48} from="left">生理的に無理ではない</Label>
    <Label t={t} at={b} x={1010} y={122} w={830} size={48} from="right">最低限の安心感はクリア</Label>
  </AbsoluteFill>;
};

// 1036-1037 審査会場。席についただけの男は合格通知を掲げ、彼女はこれから採点を始める
const B26: React.FC<P> = ({o}) => {
  const t = useT(o), v = K('1036', '「審査会場'), se = K('1036', '席に'), st = K('1036', '段階'), go = K('1037', '合格通知'), w = K('1037', 'これから'), wk = io3(lin(t, o, se + 0.3)), sit = on(t, se + 0.3, 0.4), g = back(lin(t, go, go + 0.5));
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#14121e" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 170} y={110} width={84} height={600} fill="#1b1828" />)}<rect y={800} width={1920} height={280} fill="#241c24" />
    <g opacity={lin(t, v - 0.1, v + 0.3)}><path d="M770 100V140M1150 100V140" stroke={C.gold} strokeWidth={6} /><rect x={700} y={138} width={520} height={110} rx={10} fill={PAPER} /><Tx x={960} y={217} size={72} fill={INK} serif>審査会場</Tx></g>
    {/* 審査員席（左） */}
    <Pg t={t} who="w" x={400} g={960} s={0.98} look={0.6} nod={8 * Math.sin(t * 2.2) * lin(t, w, w + 0.4)} /><rect x={130} y={735} width={560} height={26} rx={6} fill="#a08a72" /><rect x={155} y={761} width={510} height={260} fill="#5b4636" />
    <g transform="translate(575,650) rotate(8)"><rect x={-72} y={-96} width={144} height={180} rx={8} fill={PAPER} /><rect x={-30} y={-110} width={60} height={26} rx={6} fill="#8f7a68" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-54} y={-62 + i * 35} width={20} height={20} fill="none" stroke="#7a6f64" strokeWidth={4} /><path d={`M-22 ${-52 + i * 35}h${70 - (i % 2) * 18}`} stroke="#b9ad9c" strokeWidth={7} /></g>)}</g>
    <g transform={`translate(${548 + Math.sin(t * 5) * 24},${590 + ((t * 42) % 120)}) rotate(28)`} opacity={lin(t, w, w + 0.3)}><path d="M0 0L-8 -22V-100H8V-22z" fill={C.rose} /></g>
    {/* 受験者の席（右） */}
    <path d="M1590 850V560" stroke="#8f7a68" strokeWidth={16} strokeLinecap="round" /><Pg t={t} who="m" x={mix(2000, 1480, wk)} g={mix(838, 940, sit)} s={0.92} look={-0.6} walk={wk < 1 ? 1 : 0} col={t > go ? GOLD : undefined} arm={0.7 * g} /><path d="M1390 740H1600" stroke="#8f7a68" strokeWidth={20} strokeLinecap="round" opacity={0} />
    <rect x={1270} y={755} width={360} height={22} rx={6} fill="#a08a72" opacity={1} /><path d="M1300 777V900M1600 777V900" stroke="#a08a72" strokeWidth={14} />
    <g transform={`translate(1240,${mix(700, 560, g)}) rotate(-7) scale(${g})`} opacity={lin(t, go, go + 0.15)}><rect x={-160} y={-105} width={320} height={210} rx={8} fill="#fff6dc" stroke={C.gold} strokeWidth={9} /><Tx x={0} y={-10} size={62} fill="#a8321f" serif>合格通知</Tx><circle cx={98} cy={58} r={28} fill={C.rose} /><path d="M-120 44h150M-120 72h110" stroke="#c9b98f" strokeWidth={7} /></g>
  </Svg><Foot from={840} />
    <Label t={t} at={st - 0.8} until={go} x={700} y={350} w={520} size={56} serif color={C.key}>席についてくれた<br />段階</Label>
    <Label t={t} at={go + 0.2} x={1330} y={270} w={500} size={50} color={C.cyan}>合格した<span style={{color: C.white}}>つもり</span></Label>
    <Label t={t} at={w} x={90} y={270} w={620} size={50} color={C.rose}>これから見極める</Label>
  </AbsoluteFill>;
};

// 1038 合格通知で前が見えないまま歩く男。足もとの落とし穴が開く
const B27: React.FC<P> = ({o}) => {
  const t = useT(o), as = K('1038', '非対称'), tk = K('1038', '会話を'), tr = K('1038', '次の'), go = K('1038', '突っ込む'), x = mix(420, 1390, lin(t, o + 0.4, go - 0.1)), fall = lin(t, go, go + 0.55), dim = 1 - 0.35 * lin(t, go, go + 0.5), hole = lin(t, go - 0.15, go + 0.1);
  const wx = mix(190, 700, lin(t, o + 0.6, go));
  return <AbsoluteFill><Svg o={dim}>
    <Night t={t} off={t * 20} g={760} />
    <path d="M0 760H1240V1080H0zM1540 760H1920V1080H1540z" fill="#2a1f28" /><path d="M0 762H1240M1540 762H1920" stroke="#8f7a68" strokeWidth={12} /><path d="M1240 762L1300 1080H1480L1540 762z" fill="#050409" />
    <g opacity={io(t, o + 0.3, tk + 0.6, 0.4)}><path d="M420 780V850M190 780V850" stroke={C.white} strokeWidth={6} /><path d="M196 836H414" stroke={C.rose} strokeWidth={7} strokeDasharray="12 10" /></g>
    <Pg t={t} who="w" x={wx} g={758} s={0.72} walk={0.6} ph={1.5} />
    <g transform={`translate(0,${fall * fall * 520}) rotate(${fall * 24} ${x} 600)`} opacity={1 - lin(fall, 0.7, 1)}><Pg t={t} who="m" x={x} g={758} s={0.8} walk={fall ? 0 : 1} arm={0.95} talk={t > tk && !fall ? 0.4 : 0} col={GOLD} />
      <g transform={`translate(${x + 84},318) rotate(${-4 + Math.sin(t * 4) * 3})`}><rect x={-62} y={-52} width={176} height={116} rx={6} fill="#fff6dc" stroke={C.gold} strokeWidth={6} /><Tx x={26} y={20} size={38} fill="#a8321f" serif>合格通知</Tx></g></g>
    {/* 穴をふさぐ草むしろ：割れて落ちる */}
    {[-1, 1].map((s) => <g key={s} transform={`translate(${1390 + s * 150},758) rotate(${s * hole * -78})`} opacity={1 - lin(t, go + 0.5, go + 0.9)}><rect x={s < 0 ? 0 : -150} y={-6} width={150} height={16} fill="#5f6b3a" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${(s < 0 ? 8 : -142) + i * 21} -4l${i % 2 ? 8 : -6} -20`} stroke="#8a9a52" strokeWidth={6} strokeLinecap="round" />)}</g>)}
    <g opacity={lin(t, tr, tr + 0.2) * (1 - lin(x, 1200, 1270))}><path d="M1390 560l66 118h-132z" fill={C.key} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><Tx x={1390} y={666} size={78} fill={INK}>！</Tx></g>
  </Svg><Foot from={850} />
    <Label t={t} at={as} until={tr} x={90} y={140} w={1100} size={62} serif align="left">スタート地点の<span style={{color: C.rose}}>非対称さ</span></Label>
    <Telop28 t={t} at={go + 0.35} until={E('1038') + 1.75} fx="glass" y={260} x={820} w={1060} size={126} rows={[[['次の', false], ['大きな罠', true]]]} />
  </AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: B0}, {from: '1001', comp: B1, in: 'wipe'}, {from: '1003', comp: B2}, {from: '1005', comp: B3, in: 'slide'}, {from: '1006', comp: B4}, {from: '1007', comp: B5}, {from: '1008', comp: B6, in: 'slide'}, {from: '1009', comp: B7, in: 'wipe'}, {from: '1010', comp: B8},
  {from: '1011', comp: B9}, {from: '1012', comp: B10}, {from: '1014', comp: B11, in: 'slide'}, {from: '1015', comp: B12}, {from: '1018', comp: B13, in: 'wipe'}, {from: '1019', comp: B14}, {from: '1021', comp: B15, in: 'slide'}, {from: '1023', comp: B16}, {from: '1024', comp: B17}, {from: '1025', comp: B18, in: 'wipe'}, {from: '1026', comp: B19},
  {from: '1027', comp: B20, in: 'slide'}, {from: '1029', comp: B21}, {from: '1030', comp: B22, in: 'wipe'}, {from: '1033', comp: B23}, {from: '1034', comp: B24}, {from: '1035', comp: B25, in: 'slide'}, {from: '1036', comp: B26}, {from: '1038', comp: B27, in: 'wipe'},
];
