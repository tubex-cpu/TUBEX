// 終章（6001〜6042）。解散後24時間の動き方と、大人の引き際。時刻は clock(6) の L／E／K で台本から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter28';
import {C, Cam, F, Label, P, Telop28, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble28, DinnerStage, Face, Foot, INK28, MAN28, Person, Talk, WOMAN28} from '../cast';
import {FIXED} from './Fixed';

const {L, E, K, tl} = clock(6);
const GOLD = '#ffe2a8', GREY = '#6d7387', CREAM = '#f3ece0';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; serif?: boolean; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s = 40, c = C.white, o = 1, serif, a = 'middle', children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o} letterSpacing={2}>{children}</text>;
/** 足もとを fl に合わせて立つ棒人間 */
const Fig: React.FC<{t: number; who: 'm' | 'w'; x: number; fl?: number; s?: number; o?: number; ph?: number; col?: string} & Face> = ({fl = 830, s = 1, ...p}) => <Person {...p} s={s} y={fl - 446 * s} />;
/** 手の位置（arm の角度から） */
const hand = (x: number, s: number, dir: number, arm: number, fl = 830) => { const a = (arm * 75 * Math.PI) / 180; return [x + dir * 3 * s * 66 * Math.sin(a), fl - 446 * s + 3 * s * (16 + 66 * Math.cos(a))]; };
const Cross: React.FC<{x: number; y: number; r?: number; k: number; w?: number}> = ({x, y, r = 90, k, w = 20}) => k <= 0 ? null : <g transform={`translate(${x},${y})`} stroke={C.rose} strokeWidth={w} strokeLinecap="round" fill="none"><path d={`M${-r} ${-r}L${r} ${r}`} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - lin(k, 0, 0.5)} /><path d={`M${r} ${-r}L${-r} ${r}`} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - lin(k, 0.5, 1)} opacity={k > 0.5 ? 1 : 0} /></g>;
const Dim: React.FC<{t: number; a: number; b: number; v?: number}> = ({t, a, b, v = 0.78}) => <AbsoluteFill style={{background: '#05060c', opacity: v * io(t, a, b, 0.35)}} />;
const Phone: React.FC<{x: number; y: number; s?: number; r?: number; on?: number; c?: string}> = ({x, y, s = 1, r = 0, on = 1, c = C.cyan}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><circle r={70} fill={c} opacity={0.16 * on} /><rect x={-22} y={-40} width={44} height={80} rx={9} fill="#11162a" stroke="#8a93ad" strokeWidth={4} /><rect x={-15} y={-30} width={30} height={58} rx={3} fill={c} opacity={0.15 + 0.85 * on} /></g>;
/** 手に持ったスマホ（Fig と同じ x・s・dir・arm を渡す） */
const Held: React.FC<{x: number; s?: number; dir?: number; arm: number; c?: string}> = ({x, s = 1, dir = 1, arm, c}) => { const [a, b] = hand(x, s, dir, arm); return <Phone x={a + dir * 14} y={b - 14} r={dir * -14} c={c} s={0.9} />; };
const Moon: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 46}) => <g><circle cx={x} cy={y} r={r * 2.2} fill="#ffe7b0" opacity={0.07} /><path d={`M${x + r * 0.3} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.35}A${r * 0.82} ${r * 0.82} 0 1 1 ${x + r * 0.3} ${y - r}z`} fill="#ffe7b0" /></g>;
/** 夜の街並み。sc＝流れた量。lit＝明るさ */
const Town: React.FC<{sc?: number; fl?: number; h?: number; c?: string; win?: string; o?: number; n?: number}> = ({sc = 0, fl = 830, h = 330, c = '#141c36', win = '#ffcf7d', o = 1, n = 17}) => <g opacity={o}>{Array.from({length: n}, (_, i) => { const W = n * 150, x = ((i * 150 - sc) % W + W) % W - 170, bh = h * (0.4 + ((i * 47) % 60) / 100); return <g key={i}><rect x={x} y={fl - bh} width={140} height={bh} fill={c} />{Array.from({length: Math.floor(bh / 56) * 3}, (_, j) => <rect key={j} x={x + 18 + (j % 3) * 40} y={fl - bh + 20 + Math.floor(j / 3) * 52} width={22} height={26} fill={win} opacity={(i * 5 + j * 3) % 4 === 0 ? 0.5 : 0.12} />)}</g>; })}</g>;
const Ground: React.FC<{fl?: number; c?: string}> = ({fl = 830, c = '#1b2238'}) => <g><rect y={fl - 4} width={1920} height={260} fill={c} /><path d={`M0 ${fl - 4}H1920`} stroke="rgba(243,236,224,0.25)" strokeWidth={4} /></g>;
const LampPost: React.FC<{x: number; fl?: number}> = ({x, fl = 830}) => <g transform={`translate(${x},${fl})`}><path d="M0 0V-430Q0 -470 40 -470H70" fill="none" stroke="#4a5370" strokeWidth={12} /><path d="M40 -462H110L190 0H-50z" fill="#ffd98a" opacity={0.09} /><path d="M40 -478H110V-460H40z" fill="#ffe7b0" /></g>;
const Dial: React.FC<{x: number; y: number; r: number; h: number; m: number; ring?: number; c?: string; face?: string}> = ({x, y, r, h, m, ring, c = C.cyan, face = '#0d1226'}) => <g transform={`translate(${x},${y})`}><circle r={r} fill={face} stroke="#525c7c" strokeWidth={r * 0.06} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${-r * 0.86}V${-r * (i % 3 ? 0.78 : 0.7)}`} stroke={C.gray} strokeWidth={r * 0.035} transform={`rotate(${i * 30})`} />)}{ring !== undefined && <circle r={r} fill="none" stroke={c} strokeWidth={r * 0.11} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - ring} transform="rotate(-90)" opacity={ring > 0 ? 1 : 0} />}<path d={`M0 0V${-r * 0.48}`} stroke={C.white} strokeWidth={r * 0.075} strokeLinecap="round" transform={`rotate(${h * 30})`} /><path d={`M0 0V${-r * 0.68}`} stroke={c} strokeWidth={r * 0.045} strokeLinecap="round" transform={`rotate(${m * 6})`} /><circle r={r * 0.06} fill={C.white} /></g>;
const grow = (t: number, rows: [string, number][]) => rows.filter(([, a]) => t >= a).map(([s]) => s); // 言う順に行を足す

// 章の扉：駅の改札で別れる2人と、24時間の輪
const A0: React.FC<P> = ({o}) => {
  const t = useT(o), w = lin(t, 0.8, 5.6), r = out3(lin(t, 0.5, 4.6));
  return <AbsoluteFill><Svg>
    <rect y={420} width={1920} height={410} fill="#0d1428" /><path d="M0 424H1920" stroke="#33405f" strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={40 + i * 320} y={470} width={250} height={200} rx={10} fill="#141d38" />)}
    <Ground />
    {[-2, -1, 1, 2].map((i) => <g key={i} transform={`translate(${960 + i * 150},830)`}><rect x={-42} y={-170} width={84} height={170} rx={14} fill="#33405f" /><rect x={-42} y={-170} width={84} height={26} rx={12} fill="#5a6890" /><circle cy={-120} r={13} fill={Math.abs(i) === 1 ? '#7ee0a0' : '#3f4b6b'} /></g>)}
    <Dial x={960} y={650} r={138} h={9 + 24 * r} m={(r * 24 * 60) % 60} ring={r} c={C.key} />
    <Fig t={t} who="m" x={mix(640, 260, w)} s={0.78} look={-1} walk={1} /><Fig t={t} who="w" x={mix(1280, 1660, w)} s={0.78} look={1} walk={1} ph={1.4} />
  </Svg><Foot from={845} />
    <Label t={t} at={0.3} y={104} size={50} color={C.cyan} serif>終章</Label>
    <Label t={t} at={0.8} y={176} size={54} serif>勝負を決める</Label>
    <Label t={t} at={1.2} y={252} size={86} serif><span style={{color: C.key}}>解散後24時間</span>の動き方と</Label>
    <Label t={t} at={1.7} y={372} size={86} serif>大人の引き際</Label>
  </AbsoluteFill>;
};

// 6001-6002 店を出た2人。持ち帰った「余韻」の光を、24時間以内に落として割る
const A1: React.FC<P> = ({o}) => {
  const t = useT(o), go = L('6002'), sc = Math.max(0, t - go) * 150, y0 = K('6002', 'いい余韻'), h24 = K('6002', '24時間'), dr = K('6002', 'すべてを'), many = K('6002', '驚くほど');
  const [hx, hy] = hand(900, 0.95, 1, 1.1), d = lin(t, dr, dr + 0.45), stop = t > dr, wk = t > go && !stop ? 1 : 0, sc2 = Math.min(sc, (dr - go) * 150);
  const orb = (x: number, y: number, r: number) => <g transform={`translate(${x},${y})`}><circle r={r * 2} fill={C.cyan} opacity={0.14 + 0.04 * Math.sin(t * 4)} /><circle r={r} fill="#ffe9b8" /><circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.3} fill="#fff" opacity={0.8} /></g>;
  const shards = (x: number, y: number, at: number, r: number) => { const k = out3(lin(t, at, at + 0.7)); return t < at ? null : <g>{Array.from({length: 11}, (_, i) => { const a = -Math.PI * (i + 0.5) / 11; return <path key={i} d={`M0 ${-r * 0.5}L${r * 0.4} ${r * 0.3}L${-r * 0.3} ${r * 0.35}z`} fill={i % 2 ? '#ffe9b8' : C.gold} opacity={1 - 0.45 * k} transform={`translate(${x + Math.cos(a) * r * 4 * k},${y + Math.sin(a) * r * 3 * k * (1 - k * 0.75)}) rotate(${i * 50 + k * 200})`} />; })}</g>; };
  return <AbsoluteFill><Svg>
    <Moon x={330} y={210} /><Town sc={sc2 * 0.4} h={420} /><Ground />
    <g transform={`translate(${-sc2 * 1.6},0)`}><rect x={150} y={330} width={520} height={500} fill="#3a1d25" /><path d="M130 330H690L650 420H170z" fill="#8c2f3e" /><rect x={330} y={480} width={170} height={350} fill="#ffcf7d" opacity={0.85} /><rect x={190} y={500} width={110} height={150} fill="#ffcf7d" opacity={0.6} /><rect x={530} y={500} width={110} height={150} fill="#ffcf7d" opacity={0.6} /><path d="M330 830L500 830L640 900H200z" fill="#ffcf7d" opacity={0.18} /></g>
    {[0, 1, 2].map((i) => <LampPost key={i} x={1500 + i * 700 - sc2} />)}
    <Fig t={t} who="w" x={640 - Math.max(0, t - go) * 260} s={0.9} look={t < go ? 1 : -1} walk={t > go ? 1 : 0} arm={t < go ? 0.9 + 0.25 * Math.sin(t * 8) : 0} ph={1} />
    {[0, 1, 2, 3].map((i) => { const at = many + i * 0.22, x = [250, 540, 1290, 1600][i]; return <g key={i} opacity={lin(t, many - 0.3, many)}><Fig t={t} who="m" x={x} s={0.52} fl={800} col={GREY} droop={lin(t, at + 0.2, at + 0.5)} />{t < at + 0.25 ? orb(x + 70, mix(620, 790, lin(t, at, at + 0.25)), 20) : shards(x + 70, 795, at + 0.25, 20)}</g>; })}
    <Fig t={t} who="m" x={900} s={0.95} look={1} walk={wk} arm={1.1 - 0.7 * lin(t, dr + 0.3, dr + 0.8)} droop={lin(t, dr + 0.4, dr + 0.9)} surprise={io(t, dr, dr + 0.6, 0.2)} col={t > dr + 0.5 ? GREY : undefined} />
    {t > y0 - 0.4 && t < dr + 0.45 && <g opacity={lin(t, y0 - 0.4, y0)}>{orb(hx + 20 + 40 * d, mix(hy - 40, 815, d * d), 38)}</g>}
    {shards(hx + 60, 812, dr + 0.45, 38)}
    <g opacity={io(t, h24, many - 0.2, 0.3)}><Dial x={1540} y={330} r={130} h={24 * lin(t, h24, dr + 1.2)} m={(lin(t, h24, dr + 1.2) * 1440) % 60} ring={lin(t, h24, dr + 1.2)} c={C.rose} /></g>
  </Svg><Foot from={845} />
    <Label t={t} at={o + 0.4} until={go + 0.1} x={760} y={135} w={1000} size={66} serif>食事が終わったあとの話</Label>
    <Label t={t} at={y0} until={h24} x={1010} y={190} w={560} size={78} serif color={C.cyan}>いい余韻</Label>
    <Label t={t} at={h24} until={many - 0.2} x={1320} y={480} w={440} size={50}>24時間以内</Label>
    <Label t={t} at={dr + 0.45} y={125} x={560} w={740} size={92} serif color={C.rose}>台無し</Label>
  </AbsoluteFill>;
};

// 6003 帰り道に落ちた2つのバナナの皮＝2つのミス
const Banana: React.FC<{x: number; y: number; k: number; n: number}> = ({x, y, k, n}) => <g transform={`translate(${x},${y - (1 - back(k)) * 420})`} opacity={lin(k, 0, 0.2)}><path d="M0 -92C-14 -60 -70 -44 -128 4C-86 -4 -50 -8 -26 -22C-24 0 -34 14 -40 26C-6 20 6 2 8 -20C34 -4 74 -2 120 8C76 -40 20 -58 12 -92z" fill="#ffd34d" stroke="#8a6410" strokeWidth={6} strokeLinejoin="round" /><rect x={-9} y={-112} width={22} height={24} rx={5} fill="#7a5a18" /><path d="M0 -140V-190" stroke="#8a93ad" strokeWidth={9} /><path d="M0 -360L92 -205H-92z" fill="#ffd34d" stroke={INK28} strokeWidth={7} strokeLinejoin="round" /><Tx x={1} y={-224} s={88} c={INK28}>{n}</Tx></g>;
const A2: React.FC<P> = ({o}) => {
  const t = useT(o), two = K('6003', '2つ'), x = mix(250, 610, lin(t, o, E('6003') + 0.6));
  return <AbsoluteFill><Svg><Town h={300} fl={700} sc={300} o={0.7} /><rect y={696} width={1920} height={384} fill="#262d45" /><path d="M0 770H1920" stroke="#f3ece0" strokeWidth={10} strokeDasharray="90 70" opacity={0.25} strokeDashoffset={t * 60} />
    <Banana x={1050} y={810} k={lin(t, two - 0.15, two + 0.4)} n={1} /><Banana x={1520} y={810} k={lin(t, two + 0.2, two + 0.75)} n={2} />
    <Fig t={t} who="m" x={x} s={1} walk={1} look={1} arm={0.8} droop={0.55} /><Held x={x} arm={0.8} />
  </Svg><Foot from={850} />
    <Label t={t} at={K('6003', '絶対に')} y={150} size={72} serif>絶対に<span style={{color: C.rose}}>やってはいけない</span>ミス</Label>
  </AbsoluteFill>;
};

// 6004-6005 熱いメッセージが、だんだん大きくなって画面からあふれ出す
const A3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6004', '過剰な'), hi = K('6004', '高すぎる'), end = E('6005');
  const ms: [string[], number, number, number][] = [[['今日は本当に夢のように', '楽しかったです！'], K('6005', '「今日は'), 40, 0], [['〇〇さんと話せて', '最高でした！'], K('6005', '〇〇さん'), 56, 30], [['次も絶対行きたいので、', 'いつでも予定教えてください！'], K('6005', '次も絶対'), 66, 30]];
  const n = ms.filter((m) => t >= m[1]).length, heat = 0.12 + 0.2 * lin(t, hi, hi + 0.8) + ms.reduce((s, m) => s + 0.23 * out3(lin(t, m[1], m[1] + 1)), 0), boil = lin(t, end - 2, end);
  const tops = [165, 335, 575], shake = Math.sin(t * 34) * 5 * boil;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 740 + shake, top: 122, width: 440, height: 718, borderRadius: 52, background: '#0c1020', border: '9px solid #2b3147', boxShadow: `0 0 ${60 + 80 * boil}px rgba(255,90,60,${0.1 + 0.35 * heat})`}} />
    <Svg>
      <Fig t={t} who="m" x={230} s={1} look={1} arm={0.9 + 0.15 * Math.sin(t * 16)} surprise={n ? Math.max(0, Math.sin(t * (6 + 2 * n))) * n * 1.3 : 0} col={n >= 2 ? '#ffb39a' : undefined} />
      <Held x={230} arm={0.9 + 0.15 * Math.sin(t * 16)} c={C.key} />
      {n > 0 && [0, 1, 2, 3].map((i) => { const k = ((t * 0.7 + i * 0.25) % 1); return <path key={i} d="M0 14C-28 -8 -12 -26 0 -12C12 -26 28 -8 0 14z" fill={C.rose} transform={`translate(${150 + i * 56 + Math.sin(t * 3 + i) * 14},${225 - k * 90}) scale(${1 + n * 0.2})`} opacity={(1 - k) * 0.9} />; })}
      <g transform="translate(1690,0)" opacity={lin(t, hi, hi + 0.4)}><rect x={-34} y={210} width={68} height={470} rx={34} fill="#141c36" stroke={C.gray} strokeWidth={6} /><circle cy={720} r={66} fill={C.rose} stroke={C.gray} strokeWidth={6} /><rect x={-17} y={690 - 440 * heat} width={34} height={440 * heat + 20} rx={14} fill={C.rose} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M44 ${270 + i * 60}H70`} stroke={C.gray} strokeWidth={5} />)}
        {boil > 0 && [0, 1, 2, 3, 4].map((i) => { const k = (t * 1.4 + i * 0.2) % 1; return <circle key={i} cx={(i - 2) * 46 * k * 1.3} cy={200 - k * 14} r={13 * (1 - k)} fill={C.key} opacity={boil} />; })}</g>
    </Svg>
    {ms.map(([r, at, s, dx], i) => { const k = back(lin(t, at, at + 0.5)); return t < at ? null : <div key={i} style={{position: 'absolute', left: 960 + dx - 600, top: tops[i], width: 1200, textAlign: 'center', transform: `translateX(${shake * (i - 1)}px) scale(${0.6 + 0.4 * k}) rotate(${Math.sin(t * 9 + i) * 0.7 * (1 + boil)}deg)`}}><div style={{display: 'inline-block', padding: `${s * 0.35}px ${s * 0.7}px`, borderRadius: s * 0.7, background: ['#ffd98a', '#ffb765', '#ff8f4a'][i], color: '#1b1420', fontFamily: F.sans, fontWeight: 900, fontSize: s, lineHeight: 1.35, whiteSpace: 'nowrap', boxShadow: '0 16px 44px rgba(0,0,0,0.5)'}}>{r.map((x) => <div key={x}>{x}</div>)}</div></div>; })}
    <Label t={t} at={hi} x={1500} y={125} w={380} size={42} color={C.rose}>テンション</Label>
    <Telop28 t={t} at={a} until={L('6005') + 0.25} fx="stampInk" y={390} size={120} rows={[[['過剰な長文', true]]]} />
    <Foot from={850} />
  </AbsoluteFill>;
};

// 6006 長文に押されて彼女が下がる。「大人の余裕」と「余韻」が吹き飛び、警戒のシャッターが下りる
const A4: React.FC<P> = ({o}) => {
  const t = useT(o), c1 = K('6006', '「大人の余裕」'), c2 = K('6006', '「余韻」'), fly = K('6006', '吹き飛び'), b1 = K('6006', '「あ、'), b2 = K('6006', '「ちょっと重い'), g = K('6006', '警戒心'), sh = back(lin(t, g, g + 0.7)), f = lin(t, fly, fly + 0.8);
  const wx = mix(1420, 1560, out3(lin(t, fly, fly + 0.6)) * 0.4 + out3(lin(t, b1, b1 + 0.6)) * 0.3 + out3(lin(t, b2, b2 + 0.6)) * 0.3), push = mix(0, 70, lin(t, fly, b2));
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#17131f" /><rect x={1180} y={150} width={420} height={330} rx={10} fill="#0b1226" stroke="#4a3a44" strokeWidth={12} /><path d="M1390 150V480" stroke="#4a3a44" strokeWidth={8} /><Moon x={1265} y={212} r={26} /><path d="M1690 830V420M1690 420L1630 520H1750z" stroke="#c98a3c" strokeWidth={9} fill="#ffcf7d" opacity={0.7} /><Ground c="#2a2230" />
    <g transform={`translate(${330 + push},480) rotate(${5 + push * 0.08})`}><rect x={-210} y={-350} width={420} height={700} rx={48} fill="#0c1020" stroke="#3a4260" strokeWidth={10} />
      <clipPath id="p6-lng"><rect x={-196} y={-336} width={392} height={672} rx={38} /></clipPath><g clipPath="url(#p6-lng)"><rect x={-172} y={-300} width={344} height={1500} rx={30} fill={C.cyan} transform={`translate(0,${-lin(t, o, g) * 340})`} />{Array.from({length: 26}, (_, i) => <rect key={i} x={-146} y={-268 + i * 46 - lin(t, o, g) * 340} width={[290, 260, 292, 180][i % 4]} height={18} rx={9} fill="#6a4a1c" />)}</g></g>
    <Fig t={t} who="w" x={wx} s={1} look={-1} lean={6 * lin(t, fly, b2)} ph={2} dim={0.25 * lin(t, g, g + 0.5)} />
    {([['大人の余裕', c1, 860, 230], ['余韻', c2, 1000, 420]] as [string, number, number, number][]).map(([s, at, x, y], i) => <g key={s} opacity={lin(t, at, at + 0.3) * (1 - lin(f, 0.7, 1))} transform={`translate(${x + f * f * 900},${y - f * 330 + Math.sin(t * 2 + i) * 6}) rotate(${f * (i ? 220 : 160)})`}><rect x={-s.length * 34 - 30} y={-56} width={s.length * 68 + 60} height={112} rx={18} fill="#2a2013" stroke={C.gold} strokeWidth={5} /><Tx x={0} y={22} s={62} c={C.cyan} serif>{s}</Tx></g>)}
    {f > 0 && f < 1 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${600 + f * 700 + i * 30} ${180 + i * 110}h${220 - i * 20}q50 0 40 -36`} stroke={C.gray} strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - f} />)}
    <g transform={`translate(0,${(1 - sh) * -760})`}><rect x={690} y={110} width={600} height={720} fill="#4b5468" />{Array.from({length: 14}, (_, i) => <rect key={i} x={690} y={112 + i * 52} width={600} height={38} fill={i % 2 ? '#646e86' : '#5a647b'} />)}<rect x={670} y={802} width={640} height={30} rx={8} fill="#8a93ad" /><rect x={770} y={390} width={440} height={150} rx={14} fill="#1a1426" stroke={C.rose} strokeWidth={6} /><Tx x={990} y={495} s={86} c={C.rose} serif>警戒心</Tx></g>
    <rect x={670} width={640} height={104} fill="#17131f" />
  </Svg>
    <Bubble28 t={t} at={b1} until={g} x={730} y={160} think side="r" rows={['あ、すごく', '舞い上がってるんだな']} size={46} tone="rose" />
    <Bubble28 t={t} at={b2} until={g} x={860} y={420} think side="r" rows={['ちょっと重いな']} size={52} tone="rose" />
    <Foot from={845} /></AbsoluteFill>;
};

// 6007 駅前の大時計の下を、スマホを見ながら行ったり来たり
const A5: React.FC<P> = ({o}) => {
  const t = useT(o), s = K('6007', '確認メッセージ'), x = 960 + Math.sin((t - o) * 1.75) * 330, dir = Math.cos((t - o) * 1.75) > 0 ? 1 : -1;
  return <AbsoluteFill><Svg>
    <Town h={360} sc={90} o={0.6} /><Ground /><path d="M960 830V400" stroke="#3b4562" strokeWidth={26} /><rect x={890} y={806} width={140} height={26} rx={6} fill="#3b4562" />
    <Dial x={960} y={255} r={135} h={9 + (t - o) * 0.5} m={(t - o) * 95} c={C.rose} face="#f3ece0" /><circle cx={960} cy={255} r={12} fill={INK28} /><path d={`M960 255V190`} stroke={INK28} strokeWidth={13} strokeLinecap="round" transform={`rotate(${(9 + (t - o) * 0.5) * 30} 960 255)`} />
    <Fig t={t * 1.5} who="m" x={x} s={0.72} look={dir} walk={1} arm={0.95} droop={0.5} /><Held x={x} s={0.72} dir={dir} arm={0.95} c={C.rose} />
    {[0, 1, 2].map((i) => { const at = s + i * 0.35, k = out3(lin(t, at, at + 0.6)); return <g key={i} opacity={lin(t, at, at + 0.2)} transform={`translate(${mix(x, 1330 + i * 175, k)},${mix(620, 330 + i * 120, k)}) scale(${0.4 + 0.6 * k})`}><path d="M-80 -56H80a20 20 0 0 1 20 20V26a20 20 0 0 1 -20 20H-40L-72 78V46H-80a20 20 0 0 1 -20 -20V-36a20 20 0 0 1 20 -20z" fill={C.cyan} /><Tx x={0} y={24} s={78} c={INK28}>？</Tx></g>; })}
  </Svg><Foot from={850} />
    <Label t={t} at={K('6007', '返信の遅さ')} x={130} y={200} w={620} size={64} serif align="left" from="left">返信の<span style={{color: C.rose}}>遅さ</span><br />に焦る</Label>
    <Label t={t} at={s} x={1190} y={150} w={640} size={58} serif color={C.cyan}>確認メッセージ</Label></AbsoluteFill>;
};

// 6008 夜道を歩く男の頭の上で、自分たちだけの反省会が始まる
const A6: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6008', '「あそこ'), b = K('6008', '「本当は'), m = K('6008', '反省会'), sc = (t - o) * 130, k = out3(lin(t, K('6008', '男性の脳'), K('6008', '男性の脳') + 0.8));
  return <AbsoluteFill><Svg>
    <Town sc={sc * 0.5} h={280} o={0.7} />{[0, 1, 2].map((i) => <LampPost key={i} x={((i * 760 - sc + 4000) % 2280) - 180} />)}<Ground />
    <Fig t={t} who="m" x={330} s={0.8} look={1} walk={1} droop={0.4 + 0.6 * lin(t, a, b)} />
    <g opacity={k}><circle cx={440} cy={420} r={17} fill="#222b49" stroke={C.gray} strokeWidth={4} /><circle cx={520} cy={380} r={28} fill="#222b49" stroke={C.gray} strokeWidth={4} /></g>
    <g opacity={k} transform={`translate(1190,440) scale(${0.85 + 0.15 * k}) translate(-1190,-440)`}>
      {[[0, 0], [1, 0]].map(([p]) => <g key={p} fill={p ? '#222b49' : '#8e96ac'}>{[[760, 420, 170], [900, 270, 150], [1130, 230, 150], [1380, 240, 150], [1590, 320, 165], [1640, 500, 160], [1480, 620, 150], [1200, 640, 160], [930, 600, 160]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + (p ? 0 : 5) + Math.sin(t * 0.8 + i) * 4} />)}<rect x={800} y={270} width={800} height={400} /></g>)}
      {[850, 1040, 1390, 1560].map((x, i) => <Fig key={x} t={t} who="m" x={x} s={0.46} fl={740} ph={i * 1.3} look={x < 1200 ? 1 : -1} col={[MAN28, '#a9b4cc', '#a9b4cc', MAN28][i]} talk={(i === 0 && t > a && t < b) || (i === 3 && t > b) ? 0.9 : 0} arm={(i === 0 && t > a && t < b) || (i === 3 && t > b) ? 0.9 : 0} droop={i === 1 || i === 2 ? 0.8 : 0.2} />)}
      <path d="M760 680H1640L1600 740H800z" fill="#7d5a3c" /><path d="M760 680H1640" stroke="#b98a5c" strokeWidth={8} />
    </g>
    <g opacity={lin(t, m, m + 0.2)} transform={`translate(1205,205) scale(${mix(1.8, 1, out3(lin(t, m, m + 0.35)))})`}><rect x={-210} y={-62} width={420} height={118} rx={10} fill={C.rose} /><Tx x={0} y={28} s={78} c="#fff" serif>反省会</Tx></g>
  </Svg>
    <Bubble28 t={t} at={a} until={m + 0.1} x={740} y={255} rows={['あそこ', '喋りすぎたかな']} size={44} />
    <Bubble28 t={t} at={b} until={E('6008') + 0.3} x={1190} y={284} side="r" rows={['本当は退屈', 'だったんじゃないか']} size={44} />
    <Foot from={850} /></AbsoluteFill>;
};

// 6009-6010 追いメッセージが「不安」の荷物に変わり、彼女の腕に積まれていく
const A7: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6009', '「もしかして'), b = K('6009', '「変なこと'), s = K('6009', '追いメッセージ'), c = K('6010', '「自分の不安'), cut = K('6010', '大人の魅力'), g = lin(t, cut - 1, cut + 0.8);
  const at = [s, s + 0.35, s + 0.7], load = at.filter((x) => t > x + 0.7).length;
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#101528" /><path d="M960 0V1080" stroke="#1d2540" strokeWidth={1920} opacity={0.4} /><Ground c="#1f2740" />
    <Fig t={t} who="m" x={330} s={0.98} look={1} arm={t > s && t < s + 1.2 ? 1.3 : 0.75} surprise={0.5 + 0.5 * Math.sin(t * 18)} droop={0.3} col={g > 0.5 ? GREY : undefined} />
    {t < s && <Held x={330} s={0.98} arm={0.75} c={C.rose} />}
    <g opacity={io(t, o + 0.3, a + 0.2, 0.4)}><Dial x={960} y={430} r={190} h={9 + (t - o) * 0.35} m={((t - o) * 95) % 60} c={C.rose} /></g>
    <Fig t={t} who="w" x={1590} s={0.98} look={-1} arm={load ? 0.85 : 0} droop={0.33 * load} lean={3 * load} ph={2} />
    {at.map((q, i) => { const k = lin(t, q, q + 0.7); if (t < q) return null; const x = mix(480, 1375, k), y = mix(560, 772 - i * 118, k) - Math.sin(k * Math.PI) * 260, sq = 1 - 0.12 * io(t, q + 0.7, q + 1, 0.15); return <g key={i} transform={`translate(${x},${y}) rotate(${(1 - k) * -200 + (i - 1) * 3}) scale(${1 / sq},${sq})`}><rect x={-88} y={-56} width={176} height={112} rx={8} fill="#8a4a55" stroke="#d79aa0" strokeWidth={5} /><path d="M-24 -56V56M24 -56V56" stroke="#6d3a42" strokeWidth={6} /><rect x={-66} y={-34} width={132} height={68} rx={6} fill={CREAM} /><Tx x={1} y={20} s={52} c="#7a1f2c">不安</Tx></g>; })}
    {g > 0 && Array.from({length: 16}, (_, i) => { const k = (t * 0.9 + i * 0.137) % 1; return <path key={i} d="M0 0q14 -12 26 4" stroke={C.cyan} strokeWidth={7} fill="none" strokeLinecap="round" transform={`translate(${290 + (i * 37) % 110 + k * 60},${420 + (i * 53) % 220 + k * 170}) rotate(${k * 260})`} opacity={(1 - k) * g} />; })}
  </Svg>
    <Bubble28 t={t} at={a} until={s + 0.2} x={470} y={170} rows={['もしかして', '疲れちゃったかな？']} size={46} tone="gold" />
    <Bubble28 t={t} at={b} until={s + 0.5} x={640} y={385} rows={['変なこと言っちゃったかな？']} size={46} tone="gold" />
    <Bubble28 t={t} at={c} until={cut} x={810} y={150} side="r" think tone="rose" rows={['自分の不安を', '私にケアさせようとしている']} size={44} />
    <Foot from={845} /><Dim t={t} a={cut} b={E('6010') + 0.6} v={0.6} />
    <Telop28 t={t} at={cut} until={E('6010') + 0.55} fx="pour" x={420} w={1080} y={330} size={112} rows={[[['大人の魅力を', false]], [['削る', true]]]} />
  </AbsoluteFill>;
};

// 6011-6012 もつれた線が、1本のまっすぐな線にほどける
const A8: React.FC<P> = ({o}) => {
  const t = useT(o), s = K('6012', '極めて'), k = out3(lin(t, s, s + 0.9)), tel = K('6011', '正解');
  let d = ''; for (let i = 0; i <= 240; i++) { const u = i / 240, a = (1 - k) * Math.sin(u * Math.PI); d += `${i ? 'L' : 'M'}${(600 + u * 860 + a * 120 * Math.sin(u * 41 + t * 0.8)).toFixed(1)} ${(500 + a * 190 * Math.cos(u * 33 + t * 0.6) + a * 40 * Math.sin(u * 71)).toFixed(1)}`; }
  return <AbsoluteFill><Svg>
    <Town h={240} sc={520} o={0.45} /><Ground />
    <path d={d} fill="none" stroke={k > 0.6 ? C.cyan : C.gray} strokeWidth={mix(7, 12, k)} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - lin(t, o + 0.1, o + 1.6)} />
    <g transform="translate(1540,500)"><Phone x={0} y={0} s={2.1} on={0.2 + 0.8 * k} /></g>
    {k > 0.8 && <circle cx={mix(600, 1460, (t * 0.8) % 1)} cy={500} r={20} fill="#fff" opacity={0.9} />}
    <Fig t={t} who="m" x={400} s={0.98} look={1} arm={0.75 + 0.3 * k} droop={0.6 * (1 - k)} col={k > 0.5 ? GOLD : undefined} />
  </Svg><Foot from={845} /><Dim t={t} a={tel - 0.2} b={L('6012') + 0.1} v={0.6} />
    <Telop28 t={t} at={K('6011', 'どう動く')} until={L('6012') + 0.1} fx="menu" y={360} size={104} rows={[[['解散後の', false], ['正解', true], ['は？', false]]]} />
    <Label t={t} at={s} x={560} y={250} w={940} size={92} serif color={C.cyan}>シンプル</Label></AbsoluteFill>;
};

// 6013 1〜2時間後、彼女が家に着く。窓が灯ったころに、短文が一通だけ飛んでいく
const A9: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6013', '1〜2時間後'), hm = K('6013', '家に着いた'), h = K('6013', 'その日の会話'), up = K('6013', '急に熱量'), s = K('6013', 'サラッと'), one = K('6013', '一通だけ');
  const w = lin(t, o, hm + 0.5), ck = lin(t, a, hm), lit = lin(t, hm + 0.6, hm + 1), f = lin(t, s, s + 1.5), e = f * f * (3 - 2 * f), px = mix(230, 1390, e), py = mix(640, 460, e) - Math.sin(e * Math.PI) * 180, ch = io(t, h, s + 0.1, 0.4);
  return <AbsoluteFill><Svg>
    <Moon x={1750} y={190} r={38} /><Town h={300} sc={60} o={0.55} /><Ground />
    <g><path d="M1190 450L1460 250L1730 450z" fill="#59324a" /><rect x={1230} y={446} width={460} height={384} fill="#2b2338" /><rect x={1300} y={500} width={150} height={130} rx={6} fill={lit > 0 ? '#ffcf7d' : '#11162a'} opacity={0.4 + 0.6 * lit} /><path d="M1375 500V630M1300 565H1450" stroke="#2b2338" strokeWidth={8} /><rect x={1530} y={570} width={120} height={260} rx={6} fill="#6d4a3a" /><circle cx={1632} cy={704} r={8} fill={C.gold} />{lit > 0 && <path d="M1300 630H1450L1560 830H1190z" fill="#ffcf7d" opacity={0.13 * lit} />}{lit > 0 && <g opacity={lit}><clipPath id="p6-win"><rect x={1300} y={500} width={150} height={130} /></clipPath><g clipPath="url(#p6-win)"><Fig t={t} who="w" x={1375} s={0.36} fl={720} col="#8c4a52" look={-1} /></g></g>}</g>
    <Fig t={t} who="w" x={mix(560, 1590, w)} s={0.58} look={1} walk={1} o={1 - lin(t, hm + 0.35, hm + 0.6)} />
    <g opacity={1 - lin(t, h - 0.3, h)}><Dial x={330} y={330} r={150} h={9 + 1.6 * ck} m={(ck * 96) % 60} ring={0.13 * ck} /></g>
    <g opacity={ch}><path d="M180 590H1010M180 590V250" stroke={C.gray} strokeWidth={5} /><path d={`M200 470Q300 450 400 470T600 470T${mix(600, 990, lin(t, up, up + 1))} 470`} fill="none" stroke={C.cyan} strokeWidth={13} strokeLinecap="round" /><path d="M600 470C720 460 790 340 850 262" fill="none" stroke={C.rose} strokeWidth={11} strokeDasharray="22 18" opacity={lin(t, up, up + 0.4)} /><Cross x={870} y={285} r={42} w={14} k={lin(t, up + 0.7, up + 1.2)} /></g>
    {f > 0 && <g><path d={`M230 640Q${810} ${190} ${px} ${py}`} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="4 18" opacity={0.0} />{Array.from({length: 9}, (_, i) => { const q = Math.max(0, e - i * 0.035); return <circle key={i} cx={mix(230, 1390, q)} cy={mix(640, 460, q) - Math.sin(q * Math.PI) * 180} r={9 - i * 0.8} fill={C.cyan} opacity={(f < 1 ? 0.6 : 0) * (1 - i / 9)} />; })}<g transform={`translate(${px},${py}) scale(${mix(1.25, 0.7, e)}) rotate(${mix(-14, 10, e)})`}><rect x={-76} y={-50} width={152} height={100} rx={12} fill={CREAM} stroke={C.gold} strokeWidth={5} /><path d="M-72 -44L0 14L72 -44" fill="none" stroke={C.gold} strokeWidth={6} /></g></g>}
  </Svg><Foot from={845} />
    <Label t={t} at={a} until={h} x={540} y={270} w={600} size={86} serif color={C.cyan} align="left">1〜2時間後</Label>
    <Label t={t} at={h} until={s + 0.2} x={190} y={150} w={820} size={48} align="left">その日の会話のテンション</Label>
    <Label t={t} at={one} x={200} y={200} w={820} size={88} serif color={C.cyan}>一通だけ</Label></AbsoluteFill>;
};

// 6014 彼女の部屋。お茶の横に置いたスマホに短文が届く
const A10: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6014', '「今日は'), g = K('6014', '〇〇の話'), z = K('6014', 'ゆっくり');
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#1d1722" /><circle cx={1700} cy={260} r={420} fill="#ffb65a" opacity={0.1} /><path d="M0 800H1920V1080H0z" fill="#3a2a26" /><path d="M0 800H1920" stroke="#7d5a3c" strokeWidth={8} />
    <path d="M1650 150H1800L1840 300H1610z" fill="#ffcf7d" /><path d="M1725 300V430" stroke="#c98a3c" strokeWidth={10} />
    <Fig t={t} who="w" x={1530} s={1.1} fl={960} look={-1} nod={t > g ? Math.max(0, Math.sin(t * 4)) * 14 : 0} blush={0.8 * lin(t, g, g + 0.6)} ph={2} lean={-3 * lin(t, z, z + 0.6)} />
    <rect y={800} width={1920} height={280} fill="#3a2a26" />
    <g transform="translate(1290,800)"><path d="M-56 -110H56L46 0H-46z" fill={CREAM} /><path d="M54 -90q52 4 40 44t-46 26" fill="none" stroke={CREAM} strokeWidth={13} />{[0, 1, 2].map((i) => <path key={i} d={`M${-28 + i * 28} -130q${Math.sin(t * 2 + i) * 22} -34 0 -64t0 -56`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.28} strokeLinecap="round" />)}</g>
  </Svg>
    <Cam t={t} a={o} b={E('6014')} from={[1, 0, 0]} to={[1.03, 0, 0]}><Talk t={t} x={150} y={150} w={960} h={630} name="彼" rot={-2} size={62} clockText="22:58" msgs={[{at: a, rows: grow(t, [['今日はありがとう。', a], ['〇〇の話、', g], ['すごく面白かったよ。', K('6014', 'すごく')], ['ゆっくり休んでね', z]]), time: '22:58'}]} /></Cam>
    <Foot from={845} /></AbsoluteFill>;
};

// 6015-6016 定型文ではなく、当日の話題を1つだけ入れる
const Topic: React.FC<{i: number; s?: number}> = ({i, s = 1}) => <g transform={`scale(${s})`} fill="none" stroke={INK28} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round"><circle r={78} fill={['#9ec9e8', C.cyan, '#e8a9b4'][i]} stroke="none" />{i === 0 && <path d="M-46 14L46 -30L18 40L2 14zM2 14L46 -30" />}{i === 1 && <><path d="M-18 32V-36L34 -46V22" /><circle cx={-32} cy={32} r={14} fill={INK28} /><circle cx={20} cy={22} r={14} fill={INK28} /></>}{i === 2 && <><rect x={-44} y={-26} width={88} height={60} rx={8} /><circle cy={4} r={17} /><path d="M-20 -26l8 -16h24l8 16" /></>}</g>;
const A11: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6016', '「楽しかった'), tk = K('6016', '定型文'), n = K('6016', '当日出た'), one = K('6016', '1つだけ'), k = out3(lin(t, one, one + 0.6)), out = out3(lin(t, n - 0.3, n + 0.3)), two = K('6015', '2つ');
  return <AbsoluteFill><Svg>
    {[0, 1].map((i) => { const q = back(lin(t, two + i * 0.2, two + 0.4 + i * 0.2)), m = out3(lin(t, L('6016') - 0.2, L('6016') + 0.4)); return <g key={i} transform={`translate(${mix(760 + i * 400, 150 + i * 120, m)},${mix(470, 200, m)}) scale(${q * mix(1.9, 0.75, m)})`} opacity={i && m > 0.5 ? 0.35 : 1}><circle r={66} fill="none" stroke={C.cyan} strokeWidth={9} /><Tx x={0} y={30} s={84} c={C.cyan}>{i + 1}</Tx></g>; })}
    <g transform={`translate(${-out * 1700},0)`} opacity={lin(t, a, a + 0.3)}>{[0, 1, 2].map((i) => { const q = out3(lin(t, a + i * 0.25, a + 0.3 + i * 0.25)); return <g key={i} transform={`translate(${960 + (i - 1) * 60},${300 + i * 165}) scale(${mix(1.5, 1, q)})`} opacity={q}><rect x={-330} y={-64} width={660} height={128} rx={30} fill="#8a8f9e" /><Tx x={0} y={24} s={68} c={INK28}>楽しかったです</Tx></g>; })}<Cross x={960} y={465} r={190} w={26} k={lin(t, tk, tk + 0.6)} /></g>
    <g opacity={lin(t, n, n + 0.4)} transform={`translate(${(1 - out3(lin(t, n, n + 0.6))) * 500},0)`}><path d="M450 480H1470a44 44 0 0 1 44 44V726a44 44 0 0 1 -44 44H620L540 830V770H450a44 44 0 0 1 -44 -44V524a44 44 0 0 1 44 -44z" fill={CREAM} /><circle cx={590} cy={625} r={88} fill="none" stroke={k > 0.9 ? C.key : '#9b8f84'} strokeWidth={7} strokeDasharray={k > 0.9 ? undefined : '18 14'} /><Tx x={710} y={610} s={64} c={INK28} a="start">の話、</Tx><Tx x={710} y={705} s={64} c={INK28} a="start">すごく面白かったよ</Tx></g>
    {[0, 1, 2].map((i) => { const q = back(lin(t, n + 0.35 + i * 0.25, n + 0.85 + i * 0.25)), hit = i === 1; const x = 640 + i * 320, y = 270 + Math.sin(t * 2 + i * 2) * 14; return <g key={i} transform={`translate(${hit ? mix(x, 590, k) : x},${hit ? mix(y, 625, k) - Math.sin(k * Math.PI) * 60 : y}) scale(${q})`} opacity={hit ? 1 : 1 - 0.75 * k}>{hit && <circle r={120 + 10 * Math.sin(t * 5)} fill={C.key} opacity={0.35 * k} />}<Topic i={i} /></g>; })}
  </Svg>
    <Label t={t} at={o + 0.1} until={L('6016') + 0.1} y={210} size={66} serif>ポイントは2つ</Label>
    <Label t={t} at={K('6016', '具体的な')} x={1560} y={250} w={290} size={50} align="left" from="right">具体的な<br />話題を</Label>
    <Label t={t} at={one} x={1560} y={400} w={330} size={68} serif align="left" color={C.key}>1つだけ</Label></AbsoluteFill>;
};
// 6017 その夜は手帳を閉じて、ペンを置く
const A12: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6017', '次の日程'), z = K('6017', '詰めようと'), k = out3(lin(t, z + 0.3, z + 1)), wr = lin(t, a, z + 0.2);
  return <AbsoluteFill><Svg>
    <path d="M0 760H1920V1080H0z" fill="#33251f" /><path d="M0 760H1920" stroke="#7d5a3c" strokeWidth={8} /><rect x={1330} y={130} width={420} height={400} rx={12} fill="#0b1226" stroke="#4a3a44" strokeWidth={12} /><Moon x={1540} y={300} r={64} /><path d="M1540 130V530" stroke="#4a3a44" strokeWidth={8} />
    <Fig t={t} who="m" x={1180} s={1} fl={890} look={-1} arm={0.8 * (1 - k)} col={k > 0.6 ? GOLD : undefined} /><rect y={764} width={1920} height={316} fill="#33251f" />
    {[1, 2].map((i) => <g key={i} transform={`translate(${70 + i * 1},${110 + i * 110}) scale(0.75)`} opacity={i === 1 ? 0.35 : 1}><circle cx={90} r={66} fill="none" stroke={C.cyan} strokeWidth={9} /><Tx x={90} y={30} s={84} c={C.cyan}>{i}</Tx></g>)}
    <g transform="translate(300,170)"><rect width={600} height={590} rx={18} fill={CREAM} /><rect width={600} height={96} rx={18} fill={C.rose} />{Array.from({length: 28}, (_, i) => <rect key={i} x={28 + (i % 7) * 78} y={124 + Math.floor(i / 7) * 112} width={68} height={96} rx={8} fill="#ddd3c4" />)}
      {[10, 12, 18].map((c, j) => <circle key={c} cx={62 + (c % 7) * 78} cy={172 + Math.floor(c / 7) * 112} r={40} fill="none" stroke={C.key} strokeWidth={8} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - lin(wr, j * 0.3, j * 0.3 + 0.28)} />)}
      <g transform={`scale(1,${k})`}><rect width={600} height={600} rx={18} fill="#59324a" stroke={C.gold} strokeWidth={5} /><path d="M300 210C160 90 60 250 300 420C540 250 440 90 300 210z" fill="none" stroke={C.gold} strokeWidth={6} opacity={0.6} /></g></g>
    <g transform={`translate(${mix(mix(640, 720, (Math.sin(t * 7) + 1) / 2), 1010, k)},${mix(420, 745, k)}) rotate(${mix(-35, 92, k)})`}><path d="M-10 -150H10V0L0 30L-10 0z" fill={C.cyan} stroke="#7a5a18" strokeWidth={3} /><path d="M-10 0L0 30L10 0z" fill="#3a2a26" /></g>
  </Svg><Foot from={845} />
    <Label t={t} at={K('6017', 'その日')} x={930} y={130} w={380} size={48} from="none">その日のうちに</Label><Label t={t} at={z} x={930} y={205} w={380} size={42} from="none" color={C.cyan}>詰めようとしない</Label></AbsoluteFill>;
};

// 6018-6019 公園のキャッチボール。ボールは彼女の手に渡り、温かい返事で終える
const A13: React.FC<P> = ({o}) => {
  const t = useT(o), th = K('6018', 'ボール') - 0.1, a = K('6019', '「こちらこそ'), b = K('6019', '私もあの話'), c = K('6019', 'またぜひ'), z = K('6019', '一旦'), k = lin(t, th, th + 0.95), e = lin(t, z, E('6019') + 0.4);
  const [mx, my] = hand(400, 0.85, 1, 1.2), [wx, wy] = hand(1530, 0.85, -1, 1.1), bx = mix(mx, wx - 26, k), by = mix(my, wy - 30, k) - Math.sin(k * Math.PI) * 300;
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#0e1a30" /><Moon x={470} y={170} r={36} />
    {[90, 250, 1700, 1850].map((x, i) => <g key={x}><rect x={x - 12} y={600} width={24} height={230} fill="#3a2a26" /><circle cx={x} cy={540 + (i % 2) * 40} r={120} fill={i % 2 ? '#1d4a3c' : '#17402f'} /></g>)}
    <rect y={826} width={1920} height={260} fill="#1d4a3c" />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 49 + 10} 830q4 -20 ${6 + Math.sin(t * 2 + i) * 6} -30`} stroke="#2f6b52" strokeWidth={5} fill="none" />)}
    <Fig t={t} who="m" x={400 - 250 * e} s={0.85} look={e > 0 ? -1 : 1} walk={e > 0 && e < 1 ? 1 : 0} arm={k < 0.05 ? 1.2 : 1.2 * (1 - lin(t, th + 0.2, th + 0.6))} col={GOLD} lean={io(t, th - 0.1, th + 0.5, 0.2) * 10} />
    <Fig t={t} who="w" x={1530} s={0.85} look={-1} arm={1.1} ph={2} surprise={io(t, th + 0.85, th + 1.3, 0.2)} blush={lin(t, a, a + 0.5)} nod={t > a && t < z ? Math.max(0, Math.sin(t * 5)) * 10 : 0} />
    {t > o && <g transform={`translate(${bx},${by}) rotate(${k * 720})`}><circle r={72 + 8 * Math.sin(t * 4)} fill={C.key} opacity={0.22 * (k >= 1 ? 1 : 0.4)} /><circle r={38} fill="#fff6e6" stroke="#d8c8b0" strokeWidth={4} /><path d="M-26 -28Q-6 0 -26 28M26 -28Q6 0 26 28" fill="none" stroke={C.rose} strokeWidth={5} strokeDasharray="8 6" /></g>}
  </Svg><Foot from={855} />
    <Label t={t} at={th + 0.7} until={a} x={560} y={610} w={800} size={84} serif>ボールは<span style={{color: C.key}}>彼女に</span></Label>
    <Bubble28 t={t} at={a} until={z} x={620} y={140} side="r" tone="rose" rows={['こちらこそ', 'ありがとうございました！']} size={44} />
    <Bubble28 t={t} at={b} until={z} x={700} y={350} side="r" tone="rose" rows={['私もあの話できて', 'すごく楽しかったです']} size={44} />
    <Bubble28 t={t} at={c} until={z} x={900} y={560} side="r" tone="rose" rows={['またぜひ！']} size={54} />
    <Label t={t} at={z} x={440} y={330} w={960} size={64} serif>そこで一旦<span style={{color: C.cyan}}>やり取りを終える</span></Label></AbsoluteFill>;
};

// 6020 飛び石のカレンダーを進み、翌日〜3日以内に次の打診を軽く投げる
const A14: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6020', '翌日'), b = K('6020', '3日以内'), s = K('6020', '軽く'), xs = [270, 640, 1010, 1380], p = 1 * lin(t, a, a + 0.5) + lin(t, b, b + 0.45), u = p % 1, x = xs[0] + p * 370, f = out3(lin(t, s, s + 0.9));
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p6-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16244a" /><stop offset="1" stopColor="#8a5a5c" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#p6-dawn)" opacity={0.75} /><circle cx={mix(820, 1330, lin(t, o, E('6020')))} cy={205 - Math.sin(lin(t, o, E('6020')) * Math.PI) * 40} r={54} fill="#ffcf7d" />
    <path d="M0 760Q480 730 960 760T1920 760V1080H0z" fill="#1b2c4e" />
    {xs.map((q, i) => { const on = i > 0 && t > (i === 1 ? a : b); return <g key={i} transform={`translate(${q},${736 + Math.sin(t * 1.6 + i) * 4})`}><ellipse cy={56} rx={160} ry={44} fill="#0b1226" opacity={0.5} /><path d="M-150 -14H150L130 84H-130z" fill={on ? '#c8762c' : '#59617c'} /><ellipse cy={-14} rx={150} ry={34} fill={on ? C.cyan : '#8a93ad'} /><Tx x={0} y={66} s={42} c={on ? '#fff' : INK28}>{['当日', '翌日', '2日', '3日'][i]}</Tx></g>; })}
    <Fig t={t} who="m" x={x} s={0.72} fl={724 - Math.sin(u * Math.PI) * 70} look={1} arm={t > s ? 1.4 - 0.6 * f : 0.2} col={GOLD} />
    <g transform={`translate(${mix(x + 110, 1640, f)},${mix(500, 330, f) - Math.sin(f * Math.PI) * 60}) scale(${0.5 + 0.5 * f}) rotate(${(1 - f) * -30})`} opacity={lin(t, s, s + 0.2)}><path d="M-140 -60H140a22 22 0 0 1 22 22V38a22 22 0 0 1 -22 22H-70L-110 96V60H-140a22 22 0 0 1 -22 -22V-38a22 22 0 0 1 22 -22z" fill={CREAM} /><Tx x={0} y={22} s={56} c={INK28}>次の打診</Tx></g>
  </Svg><Foot from={835} />
    <Label t={t} at={a} x={110} y={105} w={1000} size={80} serif align="left"><span style={{color: C.cyan}}>翌日</span><span style={{opacity: lin(t, b - 0.3, b)}}>〜<span style={{color: C.cyan}}>3日以内</span></span></Label></AbsoluteFill>;
};

// 6021 具体的なお店の名前と、来週か再来週。最後に「気にしないで」
const A15: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6021', '「そういえば'), s = K('6021', '〇〇のお店'), w1 = K('6021', '来週か'), w2 = K('6021', '再来週'), n = K('6021', 'もちろん');
  const k = back(lin(t, s, s + 0.6));
  return <AbsoluteFill><Svg>
    <Ground c="#1b2238" fl={600} /><rect y={600} width={1920} height={480} fill="#0b1122" />
    <g transform={`translate(500,600) scale(${0.6 + 0.4 * k},${k}) translate(-500,-600)`}><rect x={240} y={290} width={520} height={310} fill="#4a2a34" /><rect x={290} y={390} width={190} height={150} rx={6} fill="#ffcf7d" opacity={0.75 + 0.15 * Math.sin(t * 2)} /><rect x={560} y={380} width={130} height={220} rx={6} fill="#7d5a3c" /><circle cx={582} cy={495} r={8} fill={C.gold} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${220 + i * 70} 290h70v56q-35 34 -70 0z`} fill={i % 2 ? CREAM : C.rose} />)}<rect x={330} y={170} width={340} height={104} rx={14} fill="#1a1426" stroke={C.gold} strokeWidth={6} /><Tx x={500} y={242} s={60} c={C.cyan}>〇〇</Tx></g>
    <g opacity={lin(t, o + 0.1, o + 0.5) * (1 - lin(t, s - 0.2, s + 0.1))}><Fig t={t} who="m" x={330} s={0.7} fl={600} look={1} talk={0.9} arm={0.4} /><Fig t={t} who="w" x={690} s={0.7} fl={600} look={-1} nod={Math.max(0, Math.sin(t * 5)) * 12} ph={2} /></g>
    {[w1, w2].map((at, r) => <g key={r} opacity={lin(t, at, at + 0.3)}><Tx x={300} y={690 + r * 96} s={44} a="end" c={C.cyan}>{['来週', '再来週'][r]}</Tx>{Array.from({length: 7}, (_, i) => { const q = back(lin(t, at + i * 0.05, at + 0.35 + i * 0.05)); return <rect key={i} x={330 + i * 84} y={640 + r * 96} width={72 * q} height={72} rx={10} fill={i > 4 ? '#e8a9b4' : CREAM} opacity={0.9} />; })}</g>)}
  </Svg>
    <Talk t={t} x={1080} y={124} w={680} h={710} rot={3} size={42} clockText="12:20" msgs={[{at: a, me: true, time: '12:20', rows: grow(t, [['そういえば、', a], ['この前話していた', K('6021', 'この前')], ['〇〇のお店、', s], ['来週か再来週あたり', w1], ['どう？', K('6021', 'どう')]])}, {at: n, me: true, time: '12:20', rows: grow(t, [['もちろん、', n], ['忙しかったら', K('6021', '忙しかったら')], ['全然気にしないでね', K('6021', '全然')]])}]} />
    <Foot from={850} /></AbsoluteFill>;
};

// 6022 逃げ道の扉は開けておく。でも「また会いたい」はくっきり見せる
const A16: React.FC<P> = ({o}) => {
  const t = useT(o), d = K('6022', '逃げ道'), m = K('6022', '「また会いたい'), bl = K('6022', '曖昧に'), cl = K('6022', 'はっきり'), sm = K('6022', '大人の'), k = out3(lin(t, d - 0.3, d + 0.8));
  const blur = t < cl ? 4 + 16 * lin(t, bl - 0.3, bl + 0.4) : 20 * (1 - out3(lin(t, cl, cl + 0.5)));
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#1a1a2c" /><Ground c="#2a2a3e" />
    <rect x={190} y={250} width={300} height={580} fill="#0c0f1c" /><rect x={206} y={266} width={268} height={564} fill="#ffe9b8" opacity={0.95 * k} /><path d="M206 830H474L760 960H60z" fill="#ffe9b8" opacity={0.2 * k} /><path d="M206 830L340 640L474 830z" fill="#7fae84" opacity={k} /><path d="M330 830L340 640L352 830z" fill={CREAM} opacity={k} />
    <path d={`M206 266L${mix(474, 150, k)} ${mix(266, 226, k)}V${mix(830, 890, k)}L206 830z`} fill="#6d4a3a" stroke="#a5745a" strokeWidth={5} />
    <g opacity={lin(t, d, d + 0.3)}><rect x={210} y={140} width={260} height={84} rx={12} fill="#2f7a45" /><Tx x={340} y={200} s={52} c="#fff">逃げ道</Tx></g>
    <Fig t={t} who="w" x={760} s={0.95} look={t > d && t < m ? -1 : 1} ph={2} nod={t > cl ? Math.max(0, Math.sin(t * 4)) * 8 : 0} blush={lin(t, cl, cl + 0.5)} />
    <Fig t={t} who="m" x={1630} s={0.95} look={-1} col={GOLD} arm={0.5 + 0.4 * lin(t, m, m + 0.4)} />
  </Svg>
    <Bubble28 t={t} at={K('6022', '「忙しかったら')} until={m} x={1040} y={250} side="r" rows={['忙しかったら', '気にしないでね']} size={52} />
    <div style={{position: 'absolute', inset: 0, filter: `blur(${t > m ? blur : 0}px)`}}><Bubble28 t={t} at={m} x={960} y={280} side="r" tone="gold" rows={['また会いたい']} size={76} /></div>
    <Foot from={845} /><Dim t={t} a={sm - 0.1} b={E('6022') + 0.5} v={0.72} />
    <Telop28 t={t} at={sm} until={E('6022') + 0.5} fx="napkin" y={380} size={116} rows={[[['大人の', false], ['スマートさ', true]]]} /></AbsoluteFill>;
};

// 6023 最大の武器＝刀。抜いて斬るのではなく、静かに鞘へおさめる
const A17: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('6023', '最大の武器'), h = K('6023', '品格'), q = K('6023', '「潔い'), d = out3(lin(t, w, w + 0.8)) * (1 - out3(lin(t, h, q + 0.2))), gl = lin(t, w + 0.5, w + 1.6);
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p6-bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#9fb0d0" /></linearGradient></defs>
    <circle cx={960} cy={420} r={330} fill="#7a1f2c" opacity={0.55} /><circle cx={960} cy={420} r={330} fill="none" stroke={C.gold} strokeWidth={4} opacity={0.5} />
    {Array.from({length: 14}, (_, i) => { const k = (t * 0.12 + i * 0.071) % 1; return <ellipse key={i} cx={(i * 191 + k * 260) % 1920} cy={k * 860} rx={13} ry={7} fill="#f3c9c2" opacity={0.7 * Math.sin(k * Math.PI)} transform={`rotate(${k * 400 + i * 40} ${(i * 191 + k * 260) % 1920} ${k * 860})`} />; })}
    <Ground c="#1a1426" /><Fig t={t} who="m" x={960} s={1.15} fl={850} col={GOLD} look={1} droop={0.35 * lin(t, q, q + 0.6)} />
    <g transform="translate(960,640) rotate(-8)"><g transform={`translate(${d * 400},0)`}><rect x={-250} y={-13} width={560} height={26} fill="url(#p6-bl)" /><path d="M-250 -13L-330 13H-250z" fill="#c9d4ea" /><rect x={300} y={-44} width={22} height={88} rx={8} fill={C.gold} /><rect x={322} y={-20} width={210} height={40} rx={14} fill="#5a1f2a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${346 + i * 46} -20l22 20l-22 20`} stroke={C.gold} strokeWidth={5} fill="none" />)}{gl > 0 && gl < 1 && <path d="M0 -44L10 -10L44 0L10 10L0 44L-10 10L-44 0L-10 -10z" fill="#fff" transform={`translate(${-250 + gl * 520},-6)`} />}</g><path d="M300 -26H-480Q-520 -24 -522 0Q-520 24 -480 26H300z" fill="#2a1218" stroke={C.gold} strokeWidth={5} /><rect x={90} y={-32} width={26} height={64} rx={6} fill={C.gold} /></g>
  </Svg><Foot from={845} />
    <Label t={t} at={w} until={q} y={130} x={1240} w={600} size={70} serif color={C.cyan}>最大の武器</Label>
    <Dim t={t} a={q} b={E('6023') + 0.6} v={0.66} />
    <Telop28 t={t} at={q} until={E('6023') + 0.6} fx="thread" y={370} size={150} rows={[[['潔い', true], ['引き際', false]]]} /></AbsoluteFill>;
};

// 6024 霧のかかった曖昧な返事
const A18: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6024', '「ありがとう'), f = K('6024', '曖昧な返事'), k = lin(t, K('6024', '今ちょっと'), f + 0.8);
  return <AbsoluteFill>
    <Svg><rect width={1920} height={1080} fill="#121a2c" /><Ground c="#1b2436" /><Fig t={t} who="m" x={360} s={1} look={1} droop={0.4 * lin(t, f, f + 0.5)} arm={0.8} /><Held x={360} arm={0.8} /></Svg>
    <Talk t={t} x={800} y={140} w={940} h={660} size={50} clockText="20:46" typing={[o + 1.6, a]} msgs={[{at: o, me: true, rows: ['来週か再来週あたりどう？'], read: o + 0.8}, {at: a, rows: grow(t, [['ありがとうございます！', a], ['今ちょっと予定が読めなくて、', K('6024', '今ちょっと')], ['また落ち着いたら', K('6024', 'また落ち着い')], ['連絡しますね', K('6024', '連絡します')]])}]} />
    <Svg><g style={{filter: 'blur(34px)'}}>{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={760 + i * 165 + Math.sin(t * 0.7 + i * 1.8) * 90} cy={470 + (i % 3) * 110 + Math.cos(t * 0.5 + i) * 26} rx={230} ry={70} fill="#c3cbdc" opacity={0.36 * k} />)}</g></Svg>
    <Foot from={845} />
    <Label t={t} at={f} x={60} y={118} w={620} size={74} serif color={C.white}>曖昧な返事</Label></AbsoluteFill>;
};

// 6025 返信の間隔。数時間 → 丸2日 → スタンプだけ
const A19: React.FC<P> = ({o}) => {
  const t = useT(o), h = K('6025', '数時間'), d = K('6025', '丸2日'), s = K('6025', 'スタンプ'), z = K('6025', '会話が'), xs = [180, 330, 480, 630], g = lin(t, d - 0.4, s - 0.1), px = t < d - 0.4 ? mix(110, 700, lin(t, o, d - 0.5)) : mix(700, 1480, g), y = 690;
  return <AbsoluteFill><Svg>
    <path d={`M90 ${y}H1830`} stroke={C.gray} strokeWidth={6} /><path d={`M90 ${y}H${px}`} stroke={C.cyan} strokeWidth={12} strokeLinecap="round" />
    {xs.map((x, i) => { const k = back(lin(px, x - 10, x + 60)); return <g key={x} transform={`translate(${x},${y - 20}) scale(${k})`}><path d={`M-56 -200H56a18 18 0 0 1 18 18V-112a18 18 0 0 1 -18 18H20L0 -62L-20 -94H-56a18 18 0 0 1 -18 -18V-182a18 18 0 0 1 18 -18z`} fill={i % 2 ? C.cyan : '#ffd3d8'} transform="translate(0,-60)" /><path d="M-44 -230H44M-44 -200H14" stroke={INK28} strokeWidth={9} strokeLinecap="round" /></g>; })}
    <g opacity={lin(t, h, h + 0.3)}><path d="M330 730v24h300v-24" fill="none" stroke={C.white} strokeWidth={5} /><Tx x={480} y={815} s={50}>数時間</Tx></g>
    {/* 太陽と月が2回めぐる */}
    <clipPath id="p6-day"><rect x={720} y={120} width={760} height={y - 124} /></clipPath><g clipPath="url(#p6-day)" opacity={lin(t, d - 0.4, d)}>{[0, 1].map((i) => <g key={i}><rect x={720 + i * 380} y={120} width={190} height={570} fill="#ffcf7d" opacity={0.13 * lin(g, i * 0.5, i * 0.5 + 0.1)} /><rect x={910 + i * 380} y={120} width={190} height={570} fill="#3a4a7a" opacity={0.35 * lin(g, i * 0.5 + 0.25, i * 0.5 + 0.35)} /><g opacity={lin(g, i * 0.5, i * 0.5 + 0.1)}><circle cx={815 + i * 380} cy={420} r={46} fill="#ffcf7d" />{Array.from({length: 8}, (_, j) => <path key={j} d="M0 -62V-80" stroke="#ffcf7d" strokeWidth={8} strokeLinecap="round" transform={`translate(${815 + i * 380},420) rotate(${j * 45 + t * 20})`} />)}</g><g opacity={lin(g, i * 0.5 + 0.25, i * 0.5 + 0.35)}><Moon x={1005 + i * 380} y={420} r={42} /></g></g>)}</g>
    <g opacity={lin(t, s, s + 0.2)} transform={`translate(1640,470) scale(${0.5 + 0.5 * back(lin(t, s, s + 0.5))}) rotate(${Math.sin(t * 3) * 4})`}><circle r={118} fill="#ffd3d8" /><path d="M-60 60C-70 -10 -58 -34 -48 -76L-20 -46H20L48 -76C58 -34 70 -10 60 60C30 84 -30 84 -60 60z" fill="#fff" stroke={INK28} strokeWidth={7} strokeLinejoin="round" /><circle cx={-24} cy={6} r={7} fill={INK28} /><circle cx={24} cy={6} r={7} fill={INK28} /><path d="M-10 26q10 10 20 0" stroke={INK28} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    <path d="M1520 690H1830" stroke="#03050b" strokeWidth={14} opacity={lin(t, z, z + 0.4)} /><path d="M1520 690H1830" stroke={C.rose} strokeWidth={6} strokeDasharray="10 24" opacity={lin(t, z, z + 0.4)} />
    <Fig t={t} who="m" x={px} s={0.3} fl={688} look={1} walk={t < s ? 1 : 0} droop={g} />
  </Svg>
    <Label t={t} at={d} x={720} y={160} w={760} size={110} serif color={C.rose}>丸2日</Label>
    <Label t={t} at={s} x={1450} y={215} w={390} size={50}>スタンプだけ</Label></AbsoluteFill>;
};

// 6026 質問を投げ縄のように投げて引っぱる。彼女はのけぞる
const A20: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6026', '「いつ頃'), b = K('6026', '「じゃあ'), z = K('6026', '食い下がって'), pull = Math.sin(t * 8) * 6;
  const rope = (at: number, y: number) => { const k = out3(lin(t, at + 0.5, at + 1)); return <g opacity={lin(t, at + 0.4, at + 0.5)}><path d={`M${mix(558, 492, lin(t, a + 0.8, a + 1)) - (t > a + 1 ? pull : 0)} ${mix(500, 462, lin(t, a + 0.8, a + 1))}Q${mix(560, 950, k)} ${mix(500, 640 + pull * 2 + y, k)} ${mix(560, 1400, k)} ${620 + y}`} stroke="#c98a5c" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="22 5" />{k > 0.9 && <ellipse cx={1450} cy={620 + y} rx={74} ry={20} fill="none" stroke="#c98a5c" strokeWidth={12} />}</g>; };
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#1c1220" /><Ground c="#2b1c2c" />
    <Fig t={t} who="m" x={380 - (t > a + 1 ? pull + 14 : 0)} s={0.95} look={1} arm={1} lean={t > a + 0.8 ? -14 : 4} col="#c9a0a4" /><Fig t={t} who="w" x={1450 - (t > a + 1 ? pull : 0)} s={0.95} look={t > a + 1 ? 1 : -1} lean={12 * lin(t, a + 1, b + 1.4)} ph={2} />
    {rope(a, 0)}{rope(b, 70)}
    <Cross x={945} y={560} r={210} w={34} k={lin(t, z, z + 0.6)} />
  </Svg>
    <Bubble28 t={t} at={a} until={z + 0.1} x={430} y={100} rows={['いつ頃なら', '落ち着きそう？']} size={48} tone="gold" />
    <Bubble28 t={t} at={b} until={z + 0.1} x={860} y={150} rows={['じゃあ来月はどう？']} size={48} tone="gold" />
    <Label t={t} at={z} y={150} size={84} serif color={C.rose}>食い下がらない</Label><Foot from={845} /></AbsoluteFill>;
};

// 6027 電車の扉ごしに手を振り、一発ですっと去る
const A21: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6027', '「了解'), b = K('6027', 'また'), z = K('6027', '一発で'), q = lin(t, z, E('6027') + 0.5), dx = q * q * 2300, door = out3(lin(t, z - 0.7, z - 0.05));
  return <AbsoluteFill><Svg>
    <Town h={360} fl={700} sc={240} o={0.6} />
    <g transform={`translate(${dx},0)`}><rect x={640} y={230} width={1700} height={570} rx={36} fill="#c9d2e2" /><rect x={640} y={640} width={1700} height={40} fill={C.key} /><rect x={1130} y={300} width={420} height={250} rx={18} fill="#ffe9b8" /><rect x={1620} y={300} width={420} height={250} rx={18} fill="#ffe9b8" /><rect x={740} y={290} width={300} height={510} rx={10} fill="#ffe9b8" /><clipPath id="p6-door"><rect x={740} y={290} width={300} height={510} /></clipPath><g clipPath="url(#p6-door)"><Fig t={t} who="m" x={890} s={0.88} fl={800} look={-1} col="#e09a2c" arm={1.42 + 0.14 * Math.sin(t * 9)} />{[0, 1].map((i) => <rect key={i} x={i ? mix(1040, 890, door) : mix(590, 740, door)} y={290} width={150} height={510} fill="rgba(170,185,210,0.42)" stroke="#8a93ad" strokeWidth={6} />)}</g>{[800, 1200, 1700, 2100].map((x) => <circle key={x} cx={x} cy={806} r={26} fill="#2a3048" />)}</g>
    <rect y={810} width={1920} height={270} fill="#2a3048" /><path d="M0 822H1920" stroke="#ffd34d" strokeWidth={14} strokeDasharray="46 14" />
    <Fig t={t} who="w" x={330} s={0.88} fl={815} look={1} ph={2} arm={t > z ? 0.9 + 0.2 * Math.sin(t * 7) : 0} nod={t > a && t < z ? Math.max(0, Math.sin(t * 4)) * 8 : 0} />
    {q > 0 && q < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${500 + dx - 260 - i * 90} ${380 + i * 130}h-240`} stroke={C.white} strokeWidth={7} strokeLinecap="round" opacity={0.4 * (1 - q)} />)}
  </Svg>
    <Bubble28 t={t} at={a} until={b} x={290} y={100} side="r" rows={['了解！', '忙しいところごめんね。']} size={46} tone="gold" />
    <Bubble28 t={t} at={b} until={z} x={290} y={100} side="r" rows={['またタイミング合ったら', '声かけてね']} size={46} tone="gold" />
    <Label t={t} at={z} x={500} y={104} w={1300} size={84} serif color={C.cyan}><span style={{opacity: lin(t, z, z + 0.3)}}>一発で　</span><span style={{opacity: lin(t, K('6027', 'すっと'), K('6027', 'すっと') + 0.4)}}>すっと引く</span></Label><Foot from={855} /></AbsoluteFill>;
};

// 6028-6029 彼女の記憶の棚。灰色の写真の中から、1枚だけが台座へ上がる
const A22: React.FC<P> = ({o}) => {
  const t = useT(o), ph = K('6028', '面白い'), m1 = K('6029', '一切ムッと'), m2 = K('6029', '追いすがり'), mem = K('6029', '女性の記憶'), p1 = K('6029', '「器が'), p2 = K('6029', '執着しない'), p3 = K('6029', '希少価値'), up = K('6029', '強烈に'), k = out3(lin(t, mem - 0.2, mem + 1)), gd = lin(t, ph, ph + 0.8);
  const frame = (x: number, y: number, s: number, c: string, i: number, hot = 0) => <g key={i} transform={`translate(${x},${y}) scale(${s}) rotate(${hot ? Math.sin(t * 2) * 1.5 : 0})`}>{hot > 0 && <circle r={190 + 8 * Math.sin(t * 3)} fill={C.cyan} opacity={0.2 * hot} />}<rect x={-95} y={-120} width={190} height={240} rx={8} fill={hot ? '#2a2013' : '#1a2036'} stroke={hot ? C.gold : '#48506a'} strokeWidth={12} /><clipPath id={`p6-fr${i}`}><rect x={-88} y={-113} width={176} height={226} /></clipPath><g clipPath={`url(#p6-fr${i})`}><Person t={t} who="m" x={0} y={0} s={0.85} col={c} ph={i} look={i % 2 ? 0.6 : -0.6} /></g></g>;
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#1a121c" />
    <g opacity={1 - 0.8 * k} transform={`translate(${-60 * lin(t, o, E('6029'))},0)`}>{[430, 780].map((y) => <rect key={y} x={0} y={y} width={2100} height={24} fill="#5a3a30" />)}{Array.from({length: 7}, (_, i) => frame(170 + i * 290, 296, 0.95, '#4a5168', i))}{Array.from({length: 7}, (_, i) => i === 2 ? null : <g key={i} opacity={i > 2 ? 1 - 0.88 * lin(t, m1 - 0.3, m1 + 0.2) : 1}>{frame(170 + i * 290, 646, 0.95, '#4a5168', i + 10)}</g>)}</g>
    <g opacity={k}><path d="M560 -20L330 860H1010z" fill="#ffe9b8" opacity={0.12} /><path d="M500 720H850L890 830H460z" fill="#7a5a30" /><rect x={480} y={696} width={390} height={34} rx={8} fill={C.gold} /></g>
    {frame(mix(750 - 60 * lin(t, o, mem), 675, k), mix(646, 460, k), mix(0.95, 1.85, k), gd > 0.4 ? GOLD : '#4a5168', 30, Math.max(0.01, gd))}
    {k > 0.7 && Array.from({length: 12}, (_, i) => { const q = (t * 0.4 + i / 12) % 1; return <path key={i} d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4z" fill="#fff3cf" transform={`translate(${675 + Math.cos(i * 2.4) * 300},${700 - q * 540}) scale(${1.3 * Math.sin(q * Math.PI)})`} />; })}
  </Svg>
    <div style={{position: 'absolute', left: 690, top: 112, width: 540, height: 116, borderRadius: 14, background: '#2a1218', border: `4px solid ${C.gold}`, boxSizing: 'border-box', opacity: io(t, ph, m1, 0.35)}} />
    <Label t={t} at={ph} until={m1} y={122} size={70} serif color={C.cyan}>面白い現象</Label>
    <Label t={t} at={m1} until={mem} x={900} y={530} w={800} size={62} align="left" from="left">一切<span style={{color: C.cyan}}>ムッとせず</span></Label>
    <Label t={t} at={m2} until={mem} x={900} y={640} w={800} size={62} align="left" from="left">追いすがりもせず</Label>
    <Label t={t} at={mem + 0.2} x={1080} y={150} w={760} size={48} color={C.gray} align="left">女性の記憶の中で</Label>
    {([['器が大きくて', p1], ['執着しない', p2], ['希少価値の高い大人の男', p3]] as [string, number][]).map(([s, at], i) => <div key={s} style={{position: 'absolute', left: 1080, top: 260 + i * 160, width: 740, height: 124, boxSizing: 'border-box', borderLeft: `10px solid ${C.gold}`, background: 'linear-gradient(90deg, rgba(217,179,106,0.32), rgba(217,179,106,0.04))', padding: '0 34px', fontFamily: F.serif, fontWeight: 900, fontSize: 56, lineHeight: '124px', color: C.white, whiteSpace: 'nowrap', opacity: lin(t, at, at + 0.35), transform: `translateX(${(1 - out3(lin(t, at, at + 0.5))) * 90}px)`}}>{s}</div>)}
    <Dim t={t} a={up - 0.1} b={E('6029') + 0.7} v={0.82} /><Telop28 t={t} at={up} until={E('6029') + 0.65} fx="spot" y={370} size={150} rows={[[['強烈に', false], ['格上げ', true]]]} /></AbsoluteFill>;
};

// 6030 窓の木が季節を変え、彼女の方からLINEが届く
const A23: React.FC<P> = ({o}) => {
  const t = useT(o), m1 = K('6030', '1ヶ月後'), m3 = K('6030', '3ヶ月後'), a = K('6030', '「お久しぶり'), r = K('6030', '逆転劇'), s1 = lin(t, m1, m1 + 0.8), s3 = lin(t, m3, m3 + 0.8), hit = lin(t, a, a + 0.4);
  const leaf = s3 > 0.5 ? '#dfe7f2' : s1 > 0.5 ? '#d9782c' : '#3f8a5c';
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#1d1a28" /><rect x={130} y={130} width={640} height={500} rx={12} fill={s3 > 0.5 ? '#33425f' : '#2a3a5a'} stroke="#6d4a3a" strokeWidth={18} /><clipPath id="p6-wn"><rect x={140} y={140} width={620} height={480} /></clipPath>
    <g clipPath="url(#p6-wn)"><rect x={130} y={560} width={640} height={80} fill={s3 > 0.5 ? '#e6edf6' : '#2f5a44'} /><path d="M430 590V360M430 450L350 370M430 420L510 330" stroke="#5a3a28" strokeWidth={26} strokeLinecap="round" />{Array.from({length: 13}, (_, i) => <circle key={i} cx={430 + Math.cos(i * 2.4) * (50 + i * 9)} cy={310 + Math.sin(i * 2.4) * (32 + i * 6) + Math.sin(t + i) * 4} r={mix(50, s3 > 0.5 ? 28 : 46, s3)} fill={leaf} opacity={0.92} />)}
      {Array.from({length: 22}, (_, i) => { const k = (t * (0.18 + (i % 4) * 0.03) + i * 0.09) % 1; return <circle key={i} cx={150 + (i * 97) % 600 + Math.sin(k * 8 + i) * 22} cy={140 + k * 460} r={s3 > 0.5 ? 7 : 9} fill={s3 > 0.5 ? '#fff' : '#e8924a'} opacity={s3 > 0.5 ? 0.9 : 0.8 * s1} />; })}</g><path d="M450 130V630" stroke="#6d4a3a" strokeWidth={12} />
    <g opacity={io(t, o + 0.2, a - 0.4, 0.5)} transform="translate(1460,480)"><rect x={-210} y={-230} width={420} height={470} rx={18} fill="#b9ae9f" /><rect x={-210} y={-240} width={420} height={470} rx={18} fill={CREAM} /><rect x={-210} y={-240} width={420} height={90} rx={18} fill={C.rose} />{Array.from({length: 20}, (_, i) => <rect key={i} x={-180 + (i % 5) * 75} y={-120 + Math.floor(i / 5) * 80} width={60} height={62} rx={7} fill="#ddd3c4" />)}{[0, 1, 2].map((i) => { const k = (t * 0.7 + i / 3) % 1; return <g key={i} transform={`translate(${k * k * 330},${-k * 170 + k * k * 120}) rotate(${k * 46})`} opacity={1 - k}><rect x={-210} y={-150} width={420} height={380} rx={12} fill={CREAM} stroke="#cbbda8" strokeWidth={4} />{Array.from({length: 20}, (_, j) => <rect key={j} x={-180 + (j % 5) * 75} y={-120 + Math.floor(j / 5) * 80} width={60} height={62} rx={7} fill="#ddd3c4" />)}</g>; })}</g>
    <Ground c="#2b2534" /><Fig t={t} who="m" x={930} s={0.92} look={hit > 0 ? 1 : -1} col={hit > 0.5 ? GOLD : undefined} surprise={io(t, a, a + 0.9, 0.2) * 3 + io(t, r, r + 1.4, 0.3) * (1 + Math.sin(t * 9)) * 1.6} arm={lin(t, r, r + 0.4) * 1.45} />
  </Svg>
    <Label t={t} at={m1} until={m3} x={130} y={665} w={640} size={86} serif color={C.key}>1ヶ月後</Label><Label t={t} at={m3} until={r} x={130} y={665} w={640} size={86} serif color={C.cyan}>3ヶ月後</Label><Label t={t} at={r} x={130} y={655} w={640} size={104} serif color={C.key}>逆転劇</Label>
    {t > a - 0.6 && <Talk t={t} x={mix(2000, 1150, out3(lin(t, a - 0.5, a)))} y={126} w={640} h={700} rot={-3 + Math.sin(t * 40) * 1.2 * io(t, a, a + 0.5, 0.1)} size={44} clockText="19:12" msgs={[{at: a, rows: ['お久しぶりです！'], time: '19:12'}, {at: K('6030', 'この前'), rows: grow(t, [['この前お話し', K('6030', 'この前')], ['していたお店、', K('6030', 'していた')], ['今度行けたり', K('6030', '今度行け')], ['しますか？', K('6030', 'しますか')]]), time: '19:12'}]} />}
    <Foot from={845} /></AbsoluteFill>;
};

// 6031 パズルの形が合わなかっただけ。それぞれ手を振って別の道へ
const piece = (knob: number) => `M-110 -110H-30C-50 -160 50 -160 30 -110H110V-34C${knob > 0 ? '170 -56 170 56 110 34' : '56 -56 56 56 110 34'}V110H-110z`;
const A24: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6031', '「今の彼女'), b = K('6031', '合わなかった'), z = K('6031', '綺麗に'), k = out3(lin(t, o + 0.4, a)), hit = io(t, a, b + 0.3, 0.3) * Math.abs(Math.sin((t - a) * 3.2)), rel = out3(lin(t, z, z + 1.4)), g = mix(330, 172, k) - 14 * hit + rel * 300;
  return <AbsoluteFill><Svg>
    <defs><linearGradient id="p6-ev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2648" /><stop offset="1" stopColor="#4a3550" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#p6-ev)" opacity={0.8} /><Ground c="#241f36" />
    <Fig t={t} who="m" x={mix(480, 240, rel)} s={0.92} look={rel > 0.05 ? -1 : 1} arm={rel > 0.05 ? 0 : 1.15} walk={rel > 0.05 && rel < 0.98 ? 1 : 0} col={rel > 0.2 ? GOLD : undefined} /><Fig t={t} who="w" x={mix(1440, 1680, rel)} s={0.92} look={rel > 0.05 ? 1 : -1} arm={rel > 0.05 ? 0 : 1.15} walk={rel > 0.05 && rel < 0.98 ? 1 : 0} ph={2} />
    <g opacity={1 - rel}><path d={piece(1)} fill="#8fb0e8" stroke={INK28} strokeWidth={6} transform={`translate(${960 - g},480) rotate(${-3 * hit})`} /><path d={piece(1)} fill="#e8a9b4" stroke={INK28} strokeWidth={6} transform={`translate(${960 + g},480) scale(-1,1) rotate(${-3 * hit})`} /></g>
    {hit > 0.8 && <g stroke={C.cyan} strokeWidth={9} strokeLinecap="round">{[-50, 0, 50].map((d) => <path key={d} d="M0 -80V-120" transform={`translate(960,440) rotate(${d})`} />)}</g>}
  </Svg><Foot from={845} />
    <Label t={t} at={K('6031', 'タイミング')} until={z} x={360} y={160} w={1200} size={64} serif>タイミングや相性が</Label>
    <Label t={t} at={b} until={z + 0.2} x={360} y={690} w={1200} size={66} serif color={C.cyan}>合わなかっただけ</Label>
    <Label t={t} at={z} x={360} y={400} w={1200} size={84} serif>綺麗に<span style={{color: C.cyan}}>切り上げる</span></Label></AbsoluteFill>;
};

// 6032 ルームランナーで、振り向かない背中を追い続ける。時間とプライドがすり減る
const A25: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6032', '大切な時間'), p = K('6032', 'プライド'), c = K('6032', '追い続ける'), l = K('6032', '人生の中'), d1 = lin(t, a, l), d2 = lin(t, p, l + 0.6), off = lin(t, l + 0.3, l + 0.9), run = off < 0.1 ? 1 : 0;
  const bar = (x: number, lab: string, v: number, at: number, col: string) => <g opacity={lin(t, at, at + 0.3)}><Tx x={x} y={198} s={48}>{lab}</Tx><rect x={x - 190} y={225} width={380} height={48} rx={24} fill="#141c36" stroke={C.gray} strokeWidth={5} /><rect x={x - 182} y={233} width={Math.max(0, 364 * (1 - v))} height={32} rx={16} fill={col} />{Array.from({length: 6}, (_, i) => { const k = (t * 1.2 + i / 6) % 1; return v < 1 && v > 0 ? <circle key={i} cx={x - 182 + 364 * (1 - v) + k * 50} cy={250 + k * 130} r={9 * (1 - k)} fill={col} /> : null; })}</g>;
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill="#161426" /><Ground c="#221f36" />
    {bar(480, '時間', d1, a, C.cyan)}{bar(960, 'プライド', d2, p, C.key)}
    <g><rect x={330} y={770} width={720} height={48} rx={24} fill="#3b4562" />{Array.from({length: 13}, (_, i) => <path key={i} d="M0 -18l-16 36" stroke="#6b7694" strokeWidth={7} transform={`translate(${350 + (((i * 54 - (run ? t * 330 : 0)) % 690) + 690) % 690},794)`} />)}<path d="M1010 780L1070 500H980" stroke="#6b7694" strokeWidth={18} fill="none" strokeLinecap="round" /></g>
    <Fig t={t * 1.9} who="m" x={690} s={0.85} fl={772} look={1} walk={run} arm={0.9 * (1 - off)} lean={10 * (1 - off)} droop={0.5 * d1} col={off > 0.5 ? MAN28 : `rgb(${mix(207, 120, d1)},${mix(216, 126, d1)},${mix(234, 146, d1)})`} />
    <Fig t={t} who="w" x={1560} s={0.85} look={1} walk={1} ph={2} o={0.85} />
    {run === 1 && t > c - 1 && [0, 1, 2].map((i) => <path key={i} d={`M${560 - i * 34} ${470 + i * 90}h-90`} stroke={C.gray} strokeWidth={7} strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(t * 9 + i)} />)}
  </Svg><Foot from={845} />
    <Label t={t} at={K('6032', '振り向かない')} until={l} x={1300} y={170} w={530} size={54}>振り向かない相手</Label>
    <Label t={t} at={K('6032', 'もっとも')} x={1230} y={112} w={600} size={54} serif>もっとも避けるべき<br /><span style={{color: C.rose, fontSize: 92}}>損失</span></Label></AbsoluteFill>;
};

// 6033 ゴールテープでも、風船で舞い上がる理由でも、罠でもない
const A26: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6033', 'ゴールでも'), b = K('6033', '舞い上がる'), c = K('6033', '怯える'), z = E('6033'), x = t < b ? mix(110, 640, lin(t, o, b)) : t < c ? mix(640, 1180, lin(t, b, c)) : mix(1180, 1330, lin(t, c, c + 0.6)), fly = io(t, b, c - 0.05, 0.6);
  return <AbsoluteFill><Svg>
    <Town h={260} sc={(t - o) * 14} o={0.45} /><Ground />
    <g opacity={mix(0.22, 1, lin(t, a - 0.3, a))}><path d="M330 830V330M610 830V330" stroke={CREAM} strokeWidth={16} /><rect x={312} y={300} width={316} height={96} fill={C.rose} /><Tx x={470} y={368} s={60} c="#fff" o={lin(t, a - 0.1, a + 0.1)}>ゴール</Tx>{t < a + 0.5 ? <path d="M330 580H610" stroke={C.cyan} strokeWidth={12} /> : <path d={`M330 580q${40} ${120} ${30 + Math.sin(t * 6) * 14} 200M610 580q-40 120 ${-30 + Math.sin(t * 5) * 14} 200`} stroke={C.cyan} strokeWidth={12} fill="none" />}</g>
    <Fig t={t} who="m" x={x} s={0.7} fl={830 - fly * 160} look={1} walk={fly > 0.1 || t > c + 0.6 ? 0 : 1} arm={fly * 1.45} surprise={t > c + 0.5 ? 0.5 + 0.5 * Math.sin(t * 22) : 0} />
    {fly > 0 && [0, 1, 2].map((i) => <g key={i} opacity={fly}><path d={`M${x + 40} ${520 - fly * 160}L${x + 10 + i * 70} ${330 - fly * 60}`} stroke={C.gray} strokeWidth={4} /><ellipse cx={x + 10 + i * 70} cy={270 - fly * 60 + Math.sin(t * 3 + i) * 8 + (i === 1 ? -50 : 0)} rx={46} ry={56} fill={[C.rose, C.cyan, C.key][i]} /></g>)}
    {(t > c - 0.3 || t < b) && <g opacity={t < b ? 0.22 * (1 - lin(t, b - 0.3, b)) : 0.55 * lin(t, c - 0.3, c)}>{[0, 1, 2].map((i) => <g key={i}><path d={`M900 560L${830 + i * 70} 400`} stroke={C.gray} strokeWidth={4} /><ellipse cx={830 + i * 70} cy={370 - (i === 1 ? 40 : 0) + Math.sin(t * 2 + i) * 6} rx={46} ry={56} fill={[C.rose, C.cyan, C.key][i]} /></g>)}</g>}
    <g opacity={mix(0.22, 1, lin(t, c - 0.2, c + 0.1))} transform="translate(1610,826)"><path d={Array.from({length: 7}, (_, i) => `M${-150 + i * 50} -20l18 -74l18 74`).join('')} fill="#8a93ad" transform={`rotate(${-8 - 6 * Math.sin(t * 3)})`} /><rect x={-170} y={-30} width={340} height={30} rx={12} fill="#59617c" /><circle cx={0} cy={-34} r={20} fill={C.rose} /></g>
    {([[470, 600, a + 0.5], [900, 420, c - 0.25], [1610, 740, z - 0.9]] as number[][]).map(([q, y, at], i) => <Cross key={i} x={q} y={y} r={96} w={24} k={lin(t, at, at + 0.45)} />)}
  </Svg><Foot from={845} />
    <Label t={t} at={o + 0.2} until={a + 0.6} y={130} size={64} serif>2人きりの食事をOK</Label>
    <Label t={t} at={b} x={680} y={745} w={460} size={48} from="none">舞い上がる理由</Label><Label t={t} at={K('6033', '罠')} x={1420} y={580} w={380} size={64} serif>罠</Label></AbsoluteFill>;
};

// 6034 真上から見たテーブル。90分の輪が、いま動き始める
const A27: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6034', '「この人と'), n = K('6034', '最初の90分'), s = K('6034', '始まり'), k = out3(lin(t, n, n + 0.8));
  const top = (x: number, c: string, dir: number, w: boolean) => <g transform={`translate(${x},500) rotate(${Math.sin(t * 1.4 + x) * 3})`}><rect x={-70} y={-110} width={140} height={220} rx={60} fill={c} opacity={0.75} />{w && <circle cx={-dir * 26} r={66} fill={c} />}<circle r={62} fill={c} /><circle cx={dir * 44} cy={-14} r={7} fill={INK28} /><circle cx={dir * 44} cy={14} r={7} fill={INK28} /></g>;
  return <AbsoluteFill><Svg>
    {Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160 - 40} y={0} width={152} height={1080} fill={i % 2 ? '#1f1620' : '#241a25'} />)}<circle cx={960} cy={500} r={520} fill="#ffb65a" opacity={0.07} />
    {top(500, MAN28, 1, false)}{top(1420, WOMAN28, -1, true)}
    <circle cx={960} cy={500} r={300} fill="#eadfce" /><circle cx={960} cy={500} r={300} fill="none" stroke="#b9a892" strokeWidth={5} />
    {[770, 1150].map((x) => <g key={x}><circle cx={x} cy={500} r={84} fill="#fff" stroke="#cbbda8" strokeWidth={5} /><circle cx={x} cy={500} r={54} fill="none" stroke="#ddd0bd" strokeWidth={4} /><circle cx={x} cy={370} r={27} fill="#a3182f" stroke="#e8d8d0" strokeWidth={5} /><path d={`M${x + (x < 960 ? -20 : 20)} 604H${x + (x < 960 ? 70 : -70)}`} stroke="#9aa3b8" strokeWidth={9} strokeLinecap="round" /></g>)}
    <circle cx={960} cy={500} r={50 + 5 * Math.sin(t * 9)} fill="#ffb65a" opacity={0.5} /><circle cx={960} cy={500} r={20} fill="#fff3cf" />
    {t > K('6034', '静かに') && [0, 1, 2, 3].map((i) => { const u = (t * 0.35 + i * 0.25) % 1, d = i % 2; return <circle key={i} cx={d ? mix(1340, 580, u) : mix(580, 1340, u)} cy={500 + (d ? 1 : -1) * Math.sin(u * Math.PI) * 170} r={12} fill={d ? C.rose : '#3f6fc4'} opacity={Math.sin(u * Math.PI)} />; })}
    <g opacity={k}><circle cx={960} cy={500} r={336} fill="none" stroke="#3a3540" strokeWidth={34} /><circle cx={960} cy={500} r={336} fill="none" stroke={C.key} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.max(0.004, 0.1 * lin(t, s, E('6034') + 0.6))} transform="rotate(-90 960 500)" />{Array.from({length: 9}, (_, i) => <path key={i} d="M960 146V182" stroke={C.white} strokeWidth={5} transform={`rotate(${i * 40} 960 500)`} />)}</g>
  </Svg><Foot from={860} />
    <Bubble28 t={t} at={a} until={n} x={90} y={150} side="r" think rows={['この人と時間を', '重ねていきたいか']} size={50} />
    <Label t={t} at={n} x={90} y={150} w={520} size={104} serif color={C.key} align="left"><span style={{fontSize: 52, color: C.white}}>最初の</span><br />90分</Label>
    <Label t={t} at={s} x={1360} y={180} w={470} size={104} serif>始まり</Label></AbsoluteFill>;
};

// 6035-6036 肩の力が抜けて、金色の男が静かに座る
const A28: React.FC<P> = ({o}) => {
  const t = useT(o), f = K('6035', '力むのを'), s = K('6035', '表面的な'), y = K('6035', '一喜一憂'), z = E('6035'), b = L('6036'), r1 = K('6036', '基準'), r2 = K('6036', '余裕'), rel = out3(lin(t, f + 0.4, f + 1.3)), calm = out3(lin(t, y + 0.9, z + 0.3)), g = lin(t, b, b + 0.8);
  let d = ''; for (let i = 0; i <= 60; i++) d += `${i ? 'L' : 'M'}${720 + i * 8} ${(330 + Math.sin(i * 0.62 + t * 5) * 88 * (1 - calm) * (i % 7 > 3 ? 1 : 0.6)).toFixed(1)}`;
  return <AbsoluteFill>
    <Cam t={t} a={b - 0.2} b={E('6036')} from={[1, 0, 0]} to={[1.3, 260, 50]}>
      <DinnerStage t={t} s={1.05} gap={470} wine={[0.6, 0.5]} man={{lean: mix(16, 0, rel), surprise: (1 - rel) * (0.5 + 0.5 * Math.sin(t * 26)), arm: mix(0.9, 0.05, rel), col: g > 0.4 ? GOLD : rel > 0.4 ? MAN28 : '#ffab96'} as never} woman={{nod: Math.sin(t * 2) * 5, blush: 0.6 * g}}>
        {rel < 1 && [0, 1, 2, 3].map((i) => { const k = (t * 1.1 + i * 0.25) % 1; return <circle key={i} cx={430 + i * 46 - k * 30} cy={440 - k * 170} r={14 + k * 26} fill="#fff" opacity={0.3 * (1 - k) * (1 - rel)} />; })}
      </DinnerStage></Cam>
    <Svg><g opacity={io(t, s, b, 0.4)}><rect x={690} y={210} width={540} height={240} rx={22} fill="#0d1226" opacity={0.92} stroke={C.line} strokeWidth={4} /><path d={d} fill="none" stroke={calm > 0.6 ? C.cyan : C.rose} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" /></g></Svg><Foot from={835} />
    <Label t={t} at={K('6035', '力む')} until={s} x={620} y={130} w={760} size={78} serif>力むのを<span style={{color: C.cyan}}>やめる</span></Label>
    <Label t={t} at={y} until={b} x={620} y={130} w={680} size={54} serif>一喜一憂<span style={{color: C.cyan, opacity: lin(t, y + 0.9, y + 1.2)}}>をやめる</span></Label>
    <Label t={t} at={r1 - 0.6} x={960} y={150} w={860} size={84} serif color={C.cyan} align="left">自分自身の基準</Label><Label t={t} at={r2} x={960} y={280} w={860} size={84} serif align="left">と<span style={{color: C.cyan}}>余裕</span></Label>
  </AbsoluteFill>;
};

// 6037 彼女の目のピントが合い直す（ファインダー越し）
const A29: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6037', '「1回きり'), b = K('6037', '「もっと'), k = out3(lin(t, b, b + 0.8)), bl = t < b ? 7 * lin(t, b - 0.7, b - 0.1) : 14 * (1 - k), z = mix(0.95, 1.35, k), q = mix(1, 0.84, k);
  return <AbsoluteFill><Svg>
    <clipPath id="p6-vf"><rect x={620} y={130} width={1180} height={700} rx={22} /></clipPath><g clipPath="url(#p6-vf)"><rect x={620} y={130} width={1180} height={700} fill={k > 0.4 ? '#3a1d25' : '#191d2c'} />
      <g style={{filter: `blur(${bl * 0.6 + 3}px)`}}>{Array.from({length: 12}, (_, i) => <circle key={i} cx={660 + (i * 211) % 1100} cy={180 + (i * 97) % 420} r={30 + (i % 4) * 14} fill={k > 0.4 ? '#ffb65a' : '#48506a'} opacity={0.22 + 0.06 * Math.sin(t + i)} />)}</g>
      <g style={{filter: `blur(${bl}px)`}}><Person t={t} who="m" x={1210} y={460} s={z} col={k > 0.4 ? GOLD : GREY} look={-0.6} /></g></g>
    <rect x={620} y={130} width={1180} height={700} rx={22} fill="none" stroke="#3b4562" strokeWidth={14} />
    <g transform={`translate(1210,480) scale(${q})`} fill="none" stroke={k > 0.5 ? C.key : C.white} strokeWidth={10}>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y], i) => <path key={i} d={`M${x * 260} ${y * 210}V${y * 290}H${x * 170}`} />)}</g>
    <Fig t={t} who="w" x={330} s={1.05} look={1} arm={1.15} blush={k} surprise={io(t, b, b + 0.6, 0.2) * 2} /><g transform="translate(548,428)"><rect x={-66} y={-46} width={132} height={92} rx={14} fill="#59617c" stroke={C.white} strokeWidth={4} /><circle cx={28} r={30} fill="#11162a" stroke={C.cyan} strokeWidth={6} /></g>
  </Svg>
    <div style={{position: 'absolute', left: 620, width: 1180, top: 700, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, whiteSpace: 'nowrap'}}><div style={{position: 'absolute', width: '100%', opacity: io(t, a, b, 0.3), fontSize: 58}}><span style={{background: '#59617c', color: '#fff', padding: '10px 36px', borderRadius: 14}}>1回きりの無難な相手</span></div><div style={{position: 'absolute', width: '100%', opacity: lin(t, b, b + 0.4), fontSize: 58}}><span style={{background: C.cyan, color: INK28, padding: '10px 36px', borderRadius: 14}}>もっと知りたい{t > K('6037', '次も') ? '・次も会いたい異性' : ''}</span></div></div>
    <Foot from={850} /></AbsoluteFill>;
};

// 6038 背伸びの帽子・サングラス・手品のトランプが落ち、足元に根が張る
const A30: React.FC<P> = ({o}) => {
  const t = useT(o), y = K('6038', '背伸び'), h = K('6038', '小手先'), n = K('6038', 'ではなく'), fr = K('6038', '相手の自由'), ax = K('6038', '自分の軸'), q = K('6038', '静かな余裕'), dr = lin(t, n, n + 0.8), d2 = dr * dr, k = lin(t, y, y + 0.4) * (1 - lin(t, n, n + 0.4)), a = out3(lin(t, ax, ax + 0.8)), fl = 830 - 70 * k, g = lin(t, ax, ax + 0.5);
  const hy = fl - 446 - 66;
  return <AbsoluteFill><Svg>
    <rect width={1920} height={1080} fill={g > 0 ? '#15182c' : '#1b1626'} /><Ground c="#24203a" />
    <g opacity={lin(t, fr, fr + 0.4)}>{[0, 1, 2].map((i) => { const u = (t - fr) * 0.55 + i * 2.1, x = 960 + Math.cos(u) * (520 + i * 60), yy = 330 + Math.sin(u * 1.3) * 130, w = Math.sin(t * 11 + i) * 26; return <path key={i} d={`M-54 ${-w}Q-24 -16 0 6Q24 -16 54 ${-w}Q24 0 0 22Q-24 0 -54 ${-w}z`} fill="#f3c9c2" transform={`translate(${x},${yy}) scale(${1.2 - i * 0.15})`} />; })}</g>
    <g fill="none" stroke={C.cyan} strokeWidth={10} strokeLinecap="round" opacity={0.85 * a}>{[-300, -170, 170, 300].map((d, i) => <path key={i} d={`M960 834Q${960 + d * 0.35 * a} ${838 + 16 * a} ${960 + d * a} ${840 + (i % 3 ? 78 : 40) * a}`} />)}</g><ellipse cx={960} cy={830} rx={240 * a} ry={26 * a} fill={C.cyan} opacity={0.25} />
    {k > 0 && <rect x={880} y={fl} width={160} height={70 * k} fill="#c98a3c" stroke="#7a5a18" strokeWidth={5} />}
    <Fig t={t} who="m" x={960} s={1} fl={fl} look={1} lean={k * Math.sin(t * 7) * 6} arm={k * 1.1} col={g > 0.4 ? GOLD : undefined} />
    {/* 若作りの帽子とサングラス */}
    <g opacity={lin(t, y, y + 0.3) * (1 - lin(dr, 0.8, 1))} transform={`translate(${972 + d2 * -330},${hy + d2 * 420}) rotate(${d2 * -160})`}><path d="M-70 -34C-66 -104 66 -104 70 -34L150 -26L148 -10H-70z" fill={C.rose} /><rect x={8} y={-14} width={56} height={32} rx={12} fill="#0a0d18" /><path d="M8 -4H-60" stroke="#0a0d18" strokeWidth={8} /></g>
    <Tx x={530} y={420} s={56} o={io(t, K('6038', '若作り'), n + 0.4, 0.3)}>若作り</Tx>
    {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={lin(t, h + i * 0.1, h + 0.2 + i * 0.1) * (1 - lin(dr, 0.8, 1))} transform={`translate(${1200 + d2 * (60 + i * 70)},${fl - 260 + d2 * 300}) rotate(${-50 + i * 25 + d2 * 200}) translate(0,-110)`}><rect x={-38} y={-55} width={76} height={110} rx={9} fill={CREAM} stroke="#8a7a66" strokeWidth={4} /><path d="M0 20C-34 -4 -12 -26 0 -10C12 -26 34 -4 0 20z" fill={i % 2 ? INK28 : C.rose} /></g>)}
    <Tx x={1500} y={290} s={56} o={io(t, h, n + 0.4, 0.3)}>小手先のテクニック</Tx>
  </Svg><Foot from={850} />
    <Label t={t} at={fr} until={q} x={170} y={560} w={600} size={58} serif color="#f3c9c2">相手の自由を尊重</Label>
    <Label t={t} at={ax} until={q} x={1150} y={560} w={640} size={58} serif color={C.cyan}>自分の軸をぶらさない</Label>
    <Dim t={t} a={q - 0.2} b={E('6038') + 0.6} v={0.66} /><Telop28 t={t} at={q} until={E('6038') + 0.6} fx="steam" y={370} size={150} rows={[[['静かな', false], ['余裕', true]]]} /></AbsoluteFill>;
};

// 6039 皿回しをやめて皿を置く。残すのは「余韻」と「余白」
const A31: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6039', '完璧に'), r = K('6039', '一度手放して'), q = K('6039', '「余韻」'), k = lin(t, r, r + 0.9), e = k * k * (3 - 2 * k), xs = [420, 690, 960, 1230, 1500], run = lin(t, a, a + 0.3) * (1 - lin(t, r - 0.1, r + 0.2)), mx = 960 + Math.sin(t * 3.4) * 330 * run;
  return <AbsoluteFill><Svg>
    <path d="M200 0Q960 160 1720 0V-10H200z" fill="#7a1f2c" /><Ground c="#2a1a24" />
    {xs.map((x, i) => { const tilt = Math.sin(t * 9 + i * 1.7) * 13 * (1 - e), on = back(lin(t, o + 0.2 + i * 0.12, o + 0.6 + i * 0.12)); return <g key={x}><path d={`M${x} 826V${mix(290 + (i % 2) * 25, 826, e)}`} stroke="#8a93ad" strokeWidth={8} opacity={on} /><g transform={`translate(${mix(x, 1560, e)},${mix(280 + (i % 2) * 25, 800 - i * 20, e) - Math.sin(e * Math.PI) * 60}) rotate(${tilt}) scale(${on})`}><ellipse rx={108} ry={25} fill="#efe6d8" /><ellipse rx={68} ry={13} fill="#c9bba5" /></g></g>; })}
    <Fig t={t * (1 + run)} who="m" x={mx} s={0.82} look={Math.cos(t * 3.4) > 0 || run < 0.2 ? 1 : -1} walk={run} arm={1.4 * run + 0.3} col={k > 0.7 ? GOLD : undefined} />
    {run > 0.3 && [0, 1, 2].map((i) => <path key={i} d="M0 -16C12 0 10 14 0 14C-10 14 -12 0 0 -16z" fill="#8fc4f0" transform={`translate(${mx - 100 + i * 100},${400 - ((t * 1.6 + i * 0.33) % 1) * 60})`} opacity={1 - ((t * 1.6 + i * 0.33) % 1)} />)}
  </Svg><Foot from={845} />
    <Label t={t} at={a} until={r} y={112} size={66} serif>完璧に楽しませようとする</Label><Label t={t} at={r} until={q} y={200} size={88} serif color={C.cyan}>一度手放す</Label>
    <Dim t={t} a={q - 0.2} b={K('6039', '試して') + 0.9} v={0.78} /><Telop28 t={t} at={q} until={K('6039', '試して') + 0.9} fx="plate" y={370} size={140} rows={[[['余韻', true], ['と', false], ['余白', true]]]} /></AbsoluteFill>;
};

// 6040 灰色だった帰り道に、色が広がる
const A32: React.FC<P> = ({o}) => {
  const t = useT(o), c = K('6040', 'その後の'), z = K('6040', 'まるで'), k = out3(lin(t, K('6040', '景色') - 0.1, z + 1.2)), sc = (t - o) * 120, X = 620, R = k * 1700;
  const world = (lit: boolean) => <g><rect width={1920} height={1080} fill={lit ? 'url(#p6-sun)' : '#1a1d28'} />{lit && <><circle cx={1480} cy={440} r={220} fill="#ffe9b8" opacity={0.35} /><circle cx={1480} cy={440} r={120} fill="#fff3cf" /></>}<Town sc={sc * 0.4} h={380} c={lit ? '#7a4a68' : '#2a2e3b'} win={lit ? '#fff3cf' : '#4a4f5e'} /><Ground c={lit ? '#a8604e' : '#343846'} />{[0, 1, 2, 3].map((i) => { const x = ((i * 560 - sc + 6000) % 2240) - 160; return <g key={i}><rect x={x - 13} y={560} width={26} height={270} fill={lit ? '#5a3a30' : '#3a3d48'} /><circle cx={x} cy={510} r={112} fill={lit ? '#ff9db0' : '#454957'} /><circle cx={x + 74} cy={570} r={72} fill={lit ? '#ffb9c4' : '#4c5060'} /></g>; })}</g>;
  return <AbsoluteFill><Svg><defs><linearGradient id="p6-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f5fa0" /><stop offset="0.75" stopColor="#ff9d6a" /></linearGradient><clipPath id="p6-col"><circle cx={X} cy={560} r={R} /></clipPath></defs>
    {world(false)}<g clipPath="url(#p6-col)">{world(true)}</g>
    <Fig t={t} who="m" x={X} s={0.95} look={1} walk={1} col={k > 0.1 ? GOLD : '#8a90a2'} droop={0.5 * (1 - lin(k, 0, 0.3))} /><g opacity={lin(t, c, c + 0.6)}><Fig t={t} who="w" x={mix(1060, 860, out3(lin(t, c, c + 1.5)))} s={0.92} look={1} walk={1} ph={1.5} col="#ffe0da" /></g>
    {k > 0.2 && Array.from({length: 18}, (_, i) => { const u = (t * 0.2 + i * 0.077) % 1; return <ellipse key={i} cx={((i * 173 - u * 500) % 1920 + 1920) % 1920} cy={120 + u * 700} rx={12} ry={7} fill="#ffd3d8" opacity={0.85 * Math.sin(u * Math.PI) * k} transform={`rotate(${u * 500} ${((i * 173 - u * 500) % 1920 + 1920) % 1920} ${120 + u * 700})`} />; })}
  </Svg><Foot from={835} /><Label t={t} at={z} y={140} size={92} serif>まるで違って見える</Label></AbsoluteFill>;
};

// 6041 コメント欄に書き込まれていく
const A33: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('6041', '「これは'), b = K('6041', '実際の'), c = K('6041', 'コメント欄'), full = 'これは自分もやってしまっていたな', n = Math.floor(lin(t, a, a + 2) * full.length);
  const row = (y: number, at: number, col: string, body: React.ReactNode) => { const k = out3(lin(t, at, at + 0.5)); return <div style={{position: 'absolute', left: 560, top: y + (1 - k) * 50, width: 1220, height: 170, borderRadius: 24, background: 'rgba(243,236,224,0.08)', border: `3px solid ${C.line}`, opacity: k, display: 'flex', alignItems: 'center', gap: 32, paddingLeft: 34, boxSizing: 'border-box'}}><svg width={104} height={104} viewBox="0 0 104 104" style={{flex: 'none'}}><circle cx={52} cy={52} r={52} fill="#1b2340" /><circle cx={52} cy={42} r={19} fill={col} /><path d="M18 92Q22 64 52 64T86 92" fill={col} /></svg><div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 50, color: C.white, whiteSpace: 'nowrap'}}>{body}</div></div>; };
  return <AbsoluteFill><Svg><Ground /><Fig t={t} who="m" x={300} s={0.98} look={1} arm={0.95 + 0.1 * Math.sin(t * 14)} nod={Math.max(0, Math.sin(t * 3)) * 8} /><Held x={300} s={0.98} arm={0.95 + 0.1 * Math.sin(t * 14)} /></Svg>
    <div style={{position: 'absolute', left: 560, top: 140, fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.cyan, opacity: lin(t, c, c + 0.4)}}>▼ コメント欄</div>
    {row(250, a - 0.2, MAN28, <>{full.slice(0, n)}<span style={{color: C.key}}>{n < full.length ? '|' : ''}</span></>)}
    {row(445, b, GOLD, <>実際の食事デートでの体験</>)}
    {row(640, c, '#a9b4cc', <span style={{display: 'flex', gap: 18}}>{[0, 1, 2].map((i) => <span key={i} style={{width: 24, height: 24, borderRadius: 12, background: C.cyan, transform: `translateY(${Math.sin(t * 7 - i) * 9}px)`}} />)}</span>)}
    <Foot from={850} /></AbsoluteFill>;
};

// 6042 ハートの錠前に、2本の鍵を差して解き明かす
const A34: React.FC<P> = ({o}) => {
  const t = useT(o), h = K('6042', '恋愛の本質'), a = K('6042', '心理学'), b = K('6042', 'リアルな'), z = K('6042', '解き明かし'), op = out3(lin(t, z, z + 0.8)), ka = out3(lin(t, a, a + 0.7)), kb = out3(lin(t, b, b + 0.7));
  const key = (c: string) => <g fill="none" stroke={c} strokeWidth={24} strokeLinecap="round"><circle cx={-270} r={56} /><path d="M-214 0H0M-40 0V44M-86 0V34" /></g>;
  return <AbsoluteFill><Svg>
    {Array.from({length: 16}, (_, i) => <path key={i} d="M0 -190L26 -700H-26z" fill={C.cyan} opacity={0.16 * op} transform={`translate(960,565) rotate(${i * 22.5 + t * 8})`} />)}
    <g opacity={lin(t, h - 0.3, h + 0.2)} transform={`translate(960,565) scale(${0.8 + 0.2 * back(lin(t, h - 0.3, h + 0.4)) + 0.02 * Math.sin(t * 4)})`}>
      <path d="M-90 -110V-190A90 90 0 0 1 90 -190V-110" fill="none" stroke="#9aa3b8" strokeWidth={34} transform={`translate(0,${-50 * op}) rotate(${op * 24} 90 -110)`} />
      <path d="M0 250C-330 40 -230 -170 -100 -140C-46 -128 -16 -100 0 -66C16 -100 46 -128 100 -140C230 -170 330 40 0 250z" fill={op > 0.3 ? '#ff6a7a' : '#8c2f3e'} stroke={C.gold} strokeWidth={9} />
      <circle cx={-80} cy={0} r={24} fill={INK28} opacity={lin(t, a, a + 0.3)} /><circle cx={80} cy={0} r={24} fill={INK28} opacity={lin(t, b, b + 0.3)} /></g>
    <g opacity={lin(t, a, a + 0.2)} transform={`translate(${mix(560, 880, ka)},565) scale(1,${1 - 0.6 * io(t, z - 0.3, z + 0.3, 0.3)})`}>{key('#8fb0e8')}</g><g opacity={lin(t, b, b + 0.2)} transform={`translate(${mix(1360, 1040, kb)},565) scale(-1,${1 - 0.6 * io(t, z - 0.3, z + 0.3, 0.3)})`}>{key(C.key)}</g>
    <Fig t={t} who="m" x={230} s={0.75} look={1} arm={0.4 + 0.8 * ka} /><Fig t={t} who="w" x={1690} s={0.75} look={-1} arm={0.4 + 0.8 * kb} ph={2} />
  </Svg><Foot from={835} />
    <Label t={t} at={h} y={104} size={70} serif>大人の恋愛の<span style={{color: C.key}}>本質</span></Label>
    <Label t={t} at={a} x={350} y={390} w={420} size={60} serif color="#a9c4f0">心理学</Label><Label t={t} at={b} x={1160} y={312} w={600} size={56} serif color={C.key}>リアルな行動力学</Label></AbsoluteFill>;
};

const endId = tl.lines.find((l) => l.text.includes('チャンネル登録で応援'))!.id;
export const SCENES: Scene[] = [
  {from: 'chap', comp: A0}, {from: '6001', comp: A1}, {from: '6003', comp: A2, in: 'slide'}, {from: '6004', comp: A3}, {from: '6006', comp: A4, in: 'wipe'}, {from: '6007', comp: A5, in: 'slide'}, {from: '6008', comp: A6}, {from: '6009', comp: A7, in: 'wipe'},
  {from: '6011', comp: A8}, {from: '6013', comp: A9, in: 'slide'}, {from: '6014', comp: A10}, {from: '6015', comp: A11, in: 'wipe'}, {from: '6017', comp: A12}, {from: '6018', comp: A13, in: 'slide'}, {from: '6020', comp: A14}, {from: '6021', comp: A15, in: 'wipe'}, {from: '6022', comp: A16},
  {from: '6023', comp: A17}, {from: '6024', comp: A18, in: 'slide'}, {from: '6025', comp: A19, in: 'wipe'}, {from: '6026', comp: A20}, {from: '6027', comp: A21, in: 'slide'}, {from: '6028', comp: A22}, {from: '6030', comp: A23, in: 'wipe'}, {from: '6031', comp: A24}, {from: '6032', comp: A25, in: 'slide'},
  {from: '6033', comp: A26}, {from: '6034', comp: A27, in: 'wipe'}, {from: '6035', comp: A28}, {from: '6037', comp: A29, in: 'slide'}, {from: '6038', comp: A30}, {from: '6039', comp: A31, in: 'wipe'}, {from: '6040', comp: A32}, {from: '6041', comp: A33, in: 'slide'}, {from: '6042', comp: A34}, {from: endId, comp: FIXED.End, fixed: true},
];
