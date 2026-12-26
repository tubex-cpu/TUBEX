// 第4章（4001〜4029）クリスマスがダメでも年明けに逆転する。時刻は clock(4) の L／E／K で台本の行と言葉から引く。小物は Part2 のものを使う
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter32';
import {C, Dim32, Label, P, Telop32, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, Chicken, Cake, Foot, HeadView, Mug, Person, Room, Snow, Svg, Talk, Town, Tree} from '../set';
import {Wine} from '../cast';
import {Bouquet, Cal, GO, GR, Gift, Heart, Mini, PAPER, RedHill, Tx, Wall, drop, hand, hexMix, on, typed} from './Part2';

const {L, E, K} = clock(4);
const MAN = '#d9efe1';
/** 門松。(x,y)＝底の中央 */
const Kado: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>{[[-38, 190], [38, 210], [0, 270]].map(([q, h], i) => <g key={i}><path d={`M${q - 22} -60V${-h + 24}L${q + 22} ${-h - 24}V-60z`} fill={i === 2 ? '#3fae70' : '#2a8a56'} /><path d={`M${q - 22} ${-h + 24}L${q + 22} ${-h - 24}V${-h + 6}L${q - 22} ${-h + 46}z`} fill="#e9f3cf" /><path d={`M${q - 22} ${-h * 0.62}h44`} stroke="#16502f" strokeWidth={5} /></g>)}<path d="M-76 -92Q-110 -130 -84 -150Q-60 -130 -56 -96M76 -92Q110 -130 84 -150Q60 -130 56 -96" fill="#1c6b40" /><rect x={-76} y={-96} width={152} height={96} rx={10} fill="#d9b46a" /><path d="M-76 -66H76M-76 -32H76" stroke={C.red} strokeWidth={11} /><circle cy={-50} r={17} fill={C.red} /></g>;
/** 大きなキャンドル */
const Cand: React.FC<{x: number; y: number; t: number; k: number; h?: number; c?: string}> = ({x, y, t, k, h = 300, c = PAPER}) => { const f = k * (1 + 0.08 * Math.sin(t * 9 + x) + 0.05 * Math.sin(t * 17)); return <g transform={`translate(${x},${y})`}><circle cy={-h - 50} r={230 * f} fill="#ffc45e" opacity={0.2} /><circle cy={-h - 50} r={120 * f} fill="#ffc45e" opacity={0.25} /><rect x={-62} y={-h} width={124} height={h} rx={12} fill={c} /><path d={`M-62 ${-h + 8}q18 60 34 8t34 26 56 -30V${-h}H-62z`} fill="#fff" /><path d={`M0 ${-h}v-24`} stroke={C.ink} strokeWidth={7} /><path d={`M0 ${-h - 20 - 110 * f}C${44 * f} ${-h - 60} ${34 * f} ${-h - 14} 0 ${-h - 12}C${-34 * f} ${-h - 14} ${-44 * f} ${-h - 60} 0 ${-h - 20 - 110 * f}z`} fill="#ffc45e" /><path d={`M0 ${-h - 18 - 56 * f}C${20 * f} ${-h - 44} ${16 * f} ${-h - 16} 0 ${-h - 15}C${-16 * f} ${-h - 16} ${-20 * f} ${-h - 44} 0 ${-h - 18 - 56 * f}z`} fill="#fff3cf" /></g>; };

// 扉：12月の丘からそりで谷へ滑り、勢いのまま年明けの丘へ駆け上がる
const S0: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), k = lin(t, a + 0.2, a + 4.4), e = k * k * (3 - 2 * k), Y = (x: number) => 650 + 200 * Math.sin((Math.PI * (x - 150)) / 1500), x = mix(230, 1500, e), y = Y(x), rot = (Math.atan2(Y(x + 10) - Y(x - 10), 20) * 180) / Math.PI, sun = on(t, a + 1.8, 2.6);
  return <AbsoluteFill><Svg><defs><linearGradient id="p4sky" x1="0" x2="1"><stop offset="0" stopColor="#0c3524" /><stop offset="0.5" stopColor="#3a1f1c" /><stop offset="1" stopColor="#a11d30" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#p4sky)" /><circle cx={1620} cy={mix(760, 330, sun)} r={330} fill="#ffc45e" opacity={0.16 * sun} /><circle cx={1620} cy={mix(760, 330, sun)} r={130} fill="#ffd98a" /><Snow t={t} n={60} w={1300} />
    <Tree t={t} x={90} y={662} s={0.5} /><path d={`M0 1080V655${Array.from({length: 49}, (_, i) => `L${i * 40} ${Y(i * 40)}`).join('')}V1080z`} fill="#f1f3ec" /><Kado x={1760} y={650} s={0.95} />
    <g transform={`translate(${x},${y}) rotate(${rot})`}><path d="M-96 -12H84q38 0 32 -34M-60 -12V-34M50 -12V-34M-92 -36H74" fill="none" stroke={C.red} strokeWidth={13} strokeLinecap="round" /><Person t={t} who="m" x={-10} y={-300} s={0.6} col={hexMix(GR, GO, e)} lean={8} arm={0.5 + 0.7 * e} /></g>
    {[0, 1, 2, 3, 4].map((i) => { const u = (t * 1.6 + i * 0.2) % 1; return <circle key={i} cx={x - 90 - u * 130} cy={Y(x - 90 - u * 130) - Math.sin(u * 3.1) * 44} r={12} fill="#fff" opacity={(1 - u) * (k > 0 && k < 1 ? 1 : 0)} />; })}</Svg><Foot from={870} />
    <Label t={t} at={a} x={110} y={110} w={800} size={56} align="left" color={GO}>第4章</Label><Label t={t} at={a + 0.3} x={110} y={190} w={1300} size={70} align="left" serif>クリスマスがダメでも</Label><Label t={t} at={a + 0.8} x={110} y={290} w={1400} size={106} align="left" serif color={GO}>年明けに逆転する</Label>
  </AbsoluteFill>;
};

// 4001 送る前から、断られて背を向けられる場面を思い浮かべる男
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4001', 'でも'), b = K('4001', '断られたら'), k = on(t, b - 0.2, 0.6), w = lin(t, b, E('4001'));
  return <AbsoluteFill><Svg><Room t={t} who="m" warm={0.4} sofaX={560}><Person t={t} who="m" x={590} y={470} s={0.84} arm={0.45} droop={0.4 + 0.5 * k} /><Mini p={hand(590, 470, 0.84, 0.45)} /></Room>
    {[[860, 600, 16], [920, 585, 26]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * k} fill="#5a0d19" stroke={PAPER} strokeWidth={4} />)}
    <g opacity={k} transform={`translate(1420,602) scale(${0.85 + 0.15 * k})`}><ellipse rx={430} ry={272} fill="#5a0d19" stroke={PAPER} strokeWidth={6} /><clipPath id="p4c"><ellipse rx={426} ry={268} /></clipPath><g clipPath="url(#p4c)"><rect x={-440} y={170} width={880} height={200} fill="#f1e4e0" opacity={0.8} /><g transform="translate(-440,-300)"><Snow t={t * 1.6} n={50} w={880} h={600} /></g><Person t={t} who="m" x={-150} y={-70} s={0.56} droop={0.9} col={GR} /><Person t={t} who="w" x={mix(60, 280, w)} y={-70} s={0.56} look={0.5} walk={1} lean={4} /></g></g></Svg><Foot from={860} />
    <Bubble t={t} at={a} x={650} y={105} rows={['でも、やっぱり当日に', '断られたら気まずいよな……']} size={46} think /></AbsoluteFill>;
};

// 4002 「当日会える」の箱のうしろから、もっと大きな箱がせり上がる
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4002', '一番の'), b = K('4002', '当日会える'), c = K('4002', 'だけではない') - 0.3, r = out3(lin(t, c, c + 0.8)), op = on(t, c + 0.6, 0.8);
  return <AbsoluteFill><Svg><Wall t={t} c="r" /><clipPath id="p4f"><rect width={1920} height={842} /></clipPath><g clipPath="url(#p4f)"><Gift x={1240} y={842 + (1 - r) * 760} w={640} h={430} c={C.green} rb={GO} open={op * 0.9} rot={Math.sin(t * 6) * 0.8 * op} /></g>
    {r > 0.5 && <g opacity={on(t, c + 0.5)}><rect x={1050} y={590} width={380} height={118} rx={16} fill={PAPER} stroke={C.red} strokeWidth={6} /><Tx x={1240} y={672} s={62} c={C.ink}>もう1つある</Tx></g>}
    <Gift x={660} y={842 - Math.abs(Math.sin(Math.max(0, t - b) * 5)) * 30 * io(t, b, c + 0.2)} w={330} h={240} c={PAPER} rb={C.red} rot={Math.sin(t * 3) * 1.4} /><g opacity={on(t, b)}><rect x={520} y={690} width={280} height={92} rx={14} fill={C.greenDk} stroke={GO} strokeWidth={5} /><Tx x={660} y={753} s={48}>当日会える</Tx></g>
    <Person t={t} who="m" x={260} y={455} s={0.88} arm={0.6 * on(t, a)} surprise={op * Math.abs(Math.sin(t * 4))} col={hexMix(MAN, GO, op)} lean={-6 * r} /></Svg><Foot from={860} /></AbsoluteFill>;
};

// 4003 12か月のうち、12月24日と25日だけが灯る
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4003', '12月24日'), b = K('4003', '1年の中で'), c = K('4003', '断られても'), k = on(t, a, 0.8), run = Math.floor(lin(t, o + 0.3, a - 0.1) * 12.99);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0b2e1f" /><Tree t={t} x={150} y={930} s={1.3} lit={k} /><Tree t={t} x={1780} y={930} s={1.3} lit={k} /><Snow t={t} n={70} />
    {[0, 1].map((r) => <path key={r} d={`M250 ${220 + r * 330}Q960 ${280 + r * 330} 1670 ${220 + r * 330}`} fill="none" stroke={C.gold} strokeWidth={5} opacity={1 - 0.75 * k} />)}
    {Array.from({length: 12}, (_, i) => { const x = 385 + (i % 6) * 230, y = 385 + Math.floor(i / 6) * 330, last = i === 11, lit = i === Math.min(11, run - 1); return <g key={i} transform={`translate(${x},${y}) rotate(${Math.sin(t * 1.5 + i) * 3})`} opacity={last ? 1 - k : 1 - 0.8 * k}><path d="M0 -115V-80" stroke={C.gold} strokeWidth={5} /><rect x={-86} y={-84} width={172} height={176} rx={18} fill={lit || last && t > a - 0.6 ? C.red : '#1d5039'} stroke={PAPER} strokeWidth={5} /><Tx x={0} y={30} s={64}>{i + 1}月</Tx></g>; })}
    {k > 0 && <g opacity={1 - 0.88 * on(t, c - 0.3)} transform={`translate(${mix(1535, 960, k)},${mix(715, 510, k)}) scale(${mix(0.3, 1.75, k)})`}><circle r={250} fill={GO} opacity={0.16 + 0.07 * Math.sin(t * 3)} style={{filter: 'blur(20px)'}} /><Cal x={-128} y={0} top="12月" day="24" sub="木曜" rot={-3 + Math.sin(t * 2)} /><Cal x={128} y={0} top="12月" day="25" sub="金曜" rot={3 - Math.sin(t * 2)} /></g>}</Svg><Foot from={870} />
    <Label t={t} at={b} until={c} y={105} size={64} serif color={GO}>1年の中で、この2日だけ</Label><Dim32 t={t} a={c} b={E('4003') + 0.5} k={0.88} /><Telop32 t={t} at={c} until={E('4003') + 0.5} fx="bulbs" rows={[[['断られても気まずくない', false]], [['ボーナスタイム', true]]]} size={118} y={360} /></AbsoluteFill>;
};

// 4004 普段の土日に断られると、2人の間に重い空気が残る
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4004', '断られたら'), b = K('4004', '脈なし'), k = on(t, a, 1);
  return <AbsoluteFill><Svg><Wall t={t} c="r" /><Cal x={960} y={330} s={1.1} top="普段の" day="土日" c={C.green} rot={Math.sin(t * 1.6) * 3} />
    {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={960 + Math.sin(t * 0.8 + i * 1.7) * 60 + (i - 2.5) * 110} cy={640 + (i % 3) * 70 + Math.cos(t + i) * 12} rx={150} ry={58} fill="#2a1a1c" opacity={0.6 * k} style={{filter: 'blur(14px)'}} />)}
    <Person t={t} who="m" x={mix(700, 560, k)} y={455} s={0.88} droop={k} look={t > a + 0.4 ? -0.5 : 0.5} col={hexMix(MAN, GR, k)} /><Person t={t} who="w" x={mix(1220, 1370, k)} y={455} s={0.88} look={t > a + 0.4 ? 0.5 : -0.5} droop={0.5 * k} lean={4 * k} /></Svg><Foot from={860} />
    <Bubble t={t} at={b} x={180} y={150} rows={['脈なしなのかな']} size={52} think side="r" /></AbsoluteFill>;
};

// 4005 雪の夜の建物。3つの窓に、残業・友達・家族。断る女性も、下の男も手を振れる
const S5: React.FC<P> = ({o}) => {
  const t = useT(o), at = [K('4005', 'ごめん'), K('4005', '友達と'), K('4005', '家族と')], a = K('4005', '断る側'), b = K('4005', '断られた側'), v = on(t, a), g = on(t, b), wv = (i: number) => v * (1.15 + 0.22 * Math.sin(t * 7 + i));
  const X = [110, 540, 970], rows = [['ごめん、', '今日は残業で'], ['友達と', '予定があって'], ['家族と', '過ごすんだ']];
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#04190f" /><Tree t={t} x={1560} y={860} s={0.8} /><Snow t={t} n={80} /><rect x={60} y={300} width={1340} height={560} fill="#1a5439" /><path d="M36 300Q400 270 730 296T1424 300V322H36z" fill="#f2f7f3" /><rect y={858} width={1920} height={222} fill="#dfeae3" />
    {[0, 1, 2].map((i) => { const k = on(t, at[i]), x = X[i]; return <g key={i}><clipPath id={`p4w${i}`}><rect x={x} y={360} width={390} height={400} rx={8} /></clipPath><rect x={x} y={360} width={390} height={400} fill={i === 1 ? '#7a1a28' : '#5c1420'} /><g clipPath={`url(#p4w${i})`} style={{filter: `brightness(${0.22 + 0.78 * k})`}}><circle cx={x + 200} cy={400} r={220} fill="#ffb65a" opacity={0.28} />
        {i === 0 && <><Person t={t} who="w" x={x + 130} y={520} s={0.62} arm={v > 0 ? wv(0) : 0.8} nod={4 * Math.sin(t * 8)} /><rect x={x + 160} y={650} width={240} height={16} fill="#8a5c3c" /><rect x={x + 220} y={560} width={120} height={78} rx={6} fill="#0a2117" stroke={PAPER} strokeWidth={5} /><rect x={x + 268} y={638} width={24} height={14} fill={PAPER} />{[0, 1, 2].map((j) => <rect key={j} x={x + 350} y={634 - j * 14} width={36} height={10} fill={PAPER} />)}</>}
        {i === 1 && <><Person t={t} who="w" x={x + 85} y={520} s={0.6} arm={v > 0 ? wv(1) : 0.85} surprise={0.5 * Math.abs(Math.sin(t * 4))} /><Person t={t} who="w" x={x + 305} y={525} s={0.58} look={-0.5} arm={0.85} ph={2} col="#ffd9b0" surprise={0.5 * Math.abs(Math.sin(t * 4 + 1))} /><Wine x={x + 175} y={650} s={0.7} t={t} /><Wine x={x + 215} y={650} s={0.7} t={t + 1} /></>}
        {i === 2 && <><Tree t={t} x={x + 330} y={750} s={0.6} /><Person t={t} who="w" x={x + 80} y={520} s={0.6} arm={v > 0 ? wv(2) : 0.2} /><Person t={t} who="m" x={x + 180} y={515} s={0.6} look={-0.5} ph={1} /><Person t={t} who="w" x={x + 262} y={620} s={0.36} look={-0.5} ph={3} surprise={Math.abs(Math.sin(t * 4))} /></>}</g>
      <path d={`M${x} 360h390v400h-390zM${x + 195} 360V760`} fill="none" stroke={PAPER} strokeWidth={9} /><path d={`M${x - 14} 768h418`} stroke="#fff" strokeWidth={18} strokeLinecap="round" /></g>; })}
    {g > 0 && <circle cx={1700} cy={560} r={220} fill={GO} opacity={0.2 * g} style={{filter: 'blur(24px)'}} />}<Person t={t} who="m" x={1700} y={465} s={0.9} look={-0.5} arm={g * (1.15 + 0.2 * Math.sin(t * 7))} col={hexMix(MAN, GO, g)} surprise={g * Math.abs(Math.sin(t * 3.5))} /></Svg><Foot from={880} />
    {rows.map((r, i) => <Bubble key={i} t={t} at={at[i]} until={a + 1.4 + i * 0.001} x={X[i] + 10} y={110} rows={r} size={48} />)}
    <Label t={t} at={a + 1.5} x={60} y={170} w={1340} size={64} serif color={GO}>断る側も 罪悪感がない</Label><Label t={t} at={b + 0.4} x={1440} y={215} w={460} size={64} serif color={GO}>傷つかない</Label></AbsoluteFill>;
};

// 4006-4007 断りの返事を受けて、12月から1月へ贈り物を投げる
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), tp = K('4006', '年明け') - 0.2, a = K('4007', 'ごめんなさい'), b = K('4007', '終わらせず'), c = K('4007', '年明けへ') - 0.3, u = lin(t, c, c + 1.3), ph = io(t, a - 1, b + 0.9, 0.5), gx = mix(560, 1390, u), gy = 610 - Math.sin(u * Math.PI) * 330, got = lin(t, c + 1.2, c + 1.6);
  return <AbsoluteFill><Svg><RedHill t={t} moon={[960, 210]} /><Cal x={190} y={360} s={1.15} top="12月" day="25" sub="金曜" rot={-3 + Math.sin(t) * 1.5} /><Cal x={1730} y={360} s={1.15} top="1月" day="年明け" c={C.green} rot={3 + Math.sin(t + 1) * 1.5} />
    <Person t={t} who="m" x={430} y={432} s={0.84} arm={mix(0.5, 1.5, io(t, c - 0.1, c + 0.8, 0.25))} lean={-10 * io(t, c - 0.7, c, 0.3) + 12 * io(t, c, c + 1, 0.2)} col={hexMix(MAN, GO, on(t, c))} droop={0.7 * io(t, a + 1, b, 0.4)} /><Kado x={1740} y={812} s={0.8} /><Person t={t} who="w" x={1500} y={432} s={0.84} look={-0.5} arm={mix(0.3, 0.9, on(t, c + 0.5))} surprise={io(t, c + 1.2, c + 2.4)} blush={got} />
    {t > b && <Gift x={u >= 1 ? 1352 : gx} y={(u >= 1 ? 640 : gy) + 40} w={110} h={86} rot={u * 360} o={on(t, b + 0.2)} />}{u > 0 && Array.from({length: 12}, (_, i) => { const q = i / 12; return q < u && <circle key={i} cx={mix(560, 1390, q)} cy={610 - Math.sin(q * Math.PI) * 330 + 10} r={8} fill={GO} opacity={0.8 * (1 - lin(t, c + 1.6, c + 2.6))} />; })}</Svg><Foot from={860} />
    {ph > 0 && <Talk t={t} x={610} y={150 + (1 - ph) * 60} w={730} h={620} name="気になる女性" size={56} clockText="17:52" o={ph} msgs={[{at: a, rows: ['ごめんなさい、', '今日は予定があって…']}]} />}
    <Dim32 t={t} a={tp} b={E('4006') + 0.5} k={0.8} /><Telop32 t={t} at={tp} until={E('4006') + 0.5} fx="star" rows={[[['年明けに希望を残す', false]], [['大事な一手', true]]]} size={118} y={350} /></AbsoluteFill>;
};

// 4008-4009 返し文1（通常）
const S7: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('4009');
  return <AbsoluteFill><Svg><Wall t={t} c="g" /><Tree t={t} x={1800} y={842} s={1} /><Person t={t} who="m" x={1610} y={460} s={0.86} look={-0.5} col={GO} arm={0.65} nod={5 * Math.sin(t * 4) * io(t, a, E('4009'))} surprise={io(t, E('4009') - 0.2, E('4009') + 0.6, 0.2)} /><Mini p={hand(1610, 460, 0.86, 0.65, -1)} s={1.1} /></Svg><Foot from={880} />
    <Talk t={t} x={70} y={300} w={1390} h={590} name="気になる女性" size={51} clockText="17:52" msgs={[{at: o - 1, rows: ['ごめんなさい、今日は予定があって…']}, {at: a, me: true, rows: typed(t, K, '4009', E('4009') - 0.5, ['そっか、楽しんでね！', 'じゃあ年明け、落ち着いたら美味しいものでも行こう'])}]} />
    <Label t={t} at={o + 0.4} x={70} y={185} w={1390} size={74} serif color={GO}>返し方は この2行だけ</Label></AbsoluteFill>;
};

// 4010-4011 返し文2（仕事で忙しい）
const S8: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('4011'), r = lin(t, a, a + 1);
  return <AbsoluteFill><Svg><Wall t={t} c="r" /><Person t={t} who="w" x={170} y={460} s={0.86} arm={0.75} droop={0.7 * (1 - r)} nod={(1 - r) * 6 * Math.sin(t * 9)} blush={r} surprise={io(t, a + 0.4, a + 1.4)} /><rect x={215} y={672} width={300} height={22} fill="#8a5c3c" /><rect x={400} y={690} width={22} height={154} fill="#6b4630" /><rect x={270} y={560} width={140} height={90} rx={6} fill="#0a2117" stroke={PAPER} strokeWidth={6} /><rect x={328} y={650} width={24} height={22} fill={PAPER} /></Svg><Foot from={880} />
    <Talk t={t} x={455} y={300} w={1390} h={590} name="気になる女性" size={51} clockText="19:10" msgs={[{at: o - 1, rows: ['ごめん、今日は残業で']}, {at: a, me: true, rows: typed(t, K, '4011', E('4011') - 0.5, ['お疲れ様、大変だね！', 'じゃあ年明け、落ち着いたら美味しいものでも行こう'])}]} />
    <Label t={t} at={o + 0.3} x={455} y={185} w={1390} size={74} serif color={GO}>仕事で忙しいと言われたら</Label></AbsoluteFill>;
};

// 4012-4013 返し文3（敬語）。画面の上で友達と乾杯する女性
const S9: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('4013'), h = (i: number) => 0.8 * Math.abs(Math.sin(t * 3.6 + i));
  return <AbsoluteFill><Svg><Town t={t} ground={860} /><g><Person t={t} who="w" x={830} y={162} s={0.5} arm={0.9} surprise={h(0)} col="#ffd9b0" /><Person t={t} who="w" x={1060} y={162} s={0.5} look={-0.5} arm={0.9} surprise={h(1)} /><Wine x={925} y={272} s={0.62} t={t} /><Wine x={968} y={272} s={0.62} t={t + 1} /><Tree t={t} x={1350} y={384} s={0.62} /><Tree t={t} x={560} y={384} s={0.62} /><Cake x={1200} y={384} s={0.7} /></g></Svg>
    <Talk t={t} x={265} y={376} w={1390} h={540} name="気になる女性" size={52} clockText="18:20" msgs={[{at: o - 1, rows: ['ごめんなさい、今日は予定があって…']}, {at: a, me: true, rows: typed(t, K, '4013', E('4013') - 0.5, ['そうなんですね、楽しんできてください！', 'じゃあ年明け、落ち着いたらご飯でも行きましょう'])}]} /><Foot from={925} />
    <Label t={t} at={o + 0.1} until={a + 0.2} x={265} y={570} w={1390} size={84} serif color={GO}>敬語で話す相手なら</Label></AbsoluteFill>;
};

// 4014-4015 2行の札を置くと、大きな灯りが2つともる
const S10: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4014', '状況') - 0.2, b = K('4015', '2つの') - 0.2, k = on(t, a, 0.7), k2 = on(t, a + 0.5, 0.7), p = hand(420, 432, 0.84, 0.9);
  return <AbsoluteFill><Svg><RedHill t={t} moon={[1760, 200]} /><rect width={1920} height={1080} fill="#1a0408" opacity={0.6 * (1 - k)} /><Cand x={1000} y={806} t={t} k={k} h={330} /><Cand x={1440} y={806} t={t + 2} k={k2} h={330} c="#cfe8d6" />
    <path d={`M${p[0] + 40} ${p[1]}Q800 ${840} 1000 ${420}`} fill="none" stroke={GO} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, o + 0.3, a)} opacity={1 - k * 0.8} /><Person t={t} who="m" x={420} y={432} s={0.84} arm={0.9} col={hexMix(MAN, GO, k)} surprise={k * Math.abs(Math.sin(t * 3.4)) * 0.8} /><g transform={`translate(${p[0] + 34},${p[1]}) rotate(${Math.sin(t * 2) * 5})`}><rect x={-62} y={-38} width={124} height={76} rx={18} fill="#8fe3ad" /><path d="M-40 -12H20M-40 12H40" stroke={C.ink} strokeWidth={9} strokeLinecap="round" /></g></Svg><Foot from={860} />
    <Dim32 t={t} a={b} b={E('4015') + 0.5} k={0.62} /><Telop32 t={t} at={b} until={E('4015') + 0.5} fx="card" rows={[[['2つの強い効果', true]], [['が同時に働く', false]]]} size={112} y={330} /></AbsoluteFill>;
};

// 4016 女性の頭の中に、声をかけてくれた男の写真が飾られる
const S11: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4016', 'クリスマス'), k = drop(t, a, 0.5);
  return <AbsoluteFill><Svg><Wall t={t} c="g" /><Tree t={t} x={1790} y={842} s={0.9} /><HeadView x={1330} y={700} s={1.62} who="w" flip><g transform={`translate(0,${-160 - (1 - k) * 330})`}><g transform={`rotate(${Math.sin(t * 2.2) * 4},0,-120)`}><path d="M0 -120L-60 -84M0 -120L60 -84" stroke={GO} strokeWidth={4} /><rect x={-84} y={-86} width={168} height={186} rx={6} fill={PAPER} /><rect x={-72} y={-74} width={144} height={136} fill="#7d1423" /><svg x={-72} y={-74} width={144} height={136} viewBox="0 0 144 136"><Snow t={t} n={20} w={144} h={136} k={0.5} /><Person t={t} who="m" x={66} y={62} s={0.34} col={GO} arm={1.1 + 0.2 * Math.sin(t * 6)} /></svg><Heart x={0} y={82} s={0.22} /></g></g></HeadView></Svg><Foot from={850} />
    <Label t={t} at={a} x={90} y={330} w={900} size={74} align="left" serif>クリスマスに</Label><Label t={t} at={a + 0.4} x={90} y={440} w={900} size={74} align="left" serif color={GO}>声をかけてくれた男</Label><Label t={t} at={K('4016', '記憶')} x={90} y={560} w={900} size={56} align="left">記憶に残る</Label></AbsoluteFill>;
};

// 4017-4018 黙って年を越す男たち。その中から1人が前に出る
const S12: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4017', 'どうせ'), b = K('4017', '何も送らず'), c = K('4018', 'その中で'), d = K('4018', 'さらっと'), e = K('4018', 'その他大勢') - 0.3, dk = on(t, b, 1), st = on(t, c, 1), s2 = on(t, e, 0.9), gx = mix(mix(790, 1230, st), 1340, s2), gs = mix(0.62, 0.86, st) + 0.08 * s2, gy = 800 + 50 * st - 440 * gs, u = lin(t, d, d + 1);
  return <AbsoluteFill><Svg><RedHill t={t} sx={(t - o) * 8} moon={[1500, 190]} /><rect width={1920} height={1080} fill="#1a0408" opacity={0.35 * dk} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 130 + i * 165, hop = i === 4; return !(hop && st > 0) && <g key={i} transform={`translate(${-60 * lin(t, b, E('4018')) - (hop ? 0 : 0)},0)`}><Person t={t} who="m" x={x} y={800 - 273} s={0.62} ph={i * 1.3} col={hexMix(MAN, GR, 0.6 + 0.4 * dk)} droop={0.4 + 0.6 * dk} arm={0.5 * (1 - dk)} dim={0.45 * dk} look={i % 2 ? 0.5 : -0.5} /><Mini p={hand(x, 527, 0.62, 0.5 * (1 - dk), i % 2 ? 1 : -1)} s={0.65} on={1 - dk} rot={0} /></g>; })}
    <circle cx={gx} cy={gy + 170} r={280 * st} fill={GO} opacity={0.25} style={{filter: 'blur(30px)'}} />{st > 0 && <Person t={t} who="m" x={gx} y={gy} s={gs} col={hexMix(GR, GO, st)} walk={(st > 0 && st < 0.98) || (s2 > 0 && s2 < 0.98) ? 1 : 0} arm={0.9 * on(t, d - 0.3)} />}
    <Person t={t} who="w" x={1700} y={432} s={0.84} look={-0.5} surprise={io(t, d + 0.8, d + 2)} blush={lin(t, d + 0.9, d + 1.5)} arm={0.4 * on(t, d + 0.8)} />{u > 0 && u < 1 && <g transform={`translate(${mix(1400, 1620, u)},${570 - Math.sin(u * 3.14) * 120})`}><rect x={-62} y={-38} width={124} height={76} rx={18} fill="#8fe3ad" /><path d="M-40 -12H20M-40 12H40" stroke={C.ink} strokeWidth={9} strokeLinecap="round" /></g>}</Svg><Foot from={860} />
    <Bubble t={t} at={a} until={c} x={330} y={190} rows={['どうせ無理だろう']} size={58} think /><Dim32 t={t} a={e} b={E('4018') + 0.5} k={0.72} /><Telop32 t={t} at={e} until={E('4018') + 0.5} fx="write" rows={[[['「その他大勢」から', false]], [['一歩抜け出す', true]]]} size={122} y={300} /></AbsoluteFill>;
};

// 4019 高かった年明けのハードルが、すとんと下がる
const S13: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4019', '劇的に'), k = drop(t, a - 0.1, 0.45), h = mix(430, 110, k), j = lin(t, a + 0.5, a + 1.5), G = 805, x = mix(mix(330, 560, lin(t, o, a)), 1390, j), y = G - 370 - Math.sin(j * Math.PI) * 190;
  return <AbsoluteFill><Svg><Town t={t} ground={G} /><Kado x={1700} y={G + 14} s={1.1} />
    <g>{[860, 1100].map((q) => <rect key={q} x={q - 11} y={G - 450} width={22} height={456} rx={8} fill={PAPER} />)}<rect x={830} y={G - h - 26} width={300} height={64} rx={10} fill={C.red} stroke={PAPER} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${846 + i * 76} ${G - h + 34}l26 -56h22l-26 56z`} fill={PAPER} />)}</g>
    <Person t={t} who="m" x={x} y={y} s={0.84} walk={j > 0 && j < 1 ? 0.6 : 1} col={hexMix(MAN, GO, k)} arm={0.8 * j} lean={6 * j} surprise={k < 1 && t > a ? 1 : 0} />{[0, 1, 2, 3].map((i) => { const u = lin(t, a + 0.3, a + 1); return <circle key={i} cx={980 + (i - 1.5) * (110 + u * 60)} cy={G - Math.sin(u * 3.1) * 60} r={15} fill="#fff" opacity={u > 0 ? 1 - u : 0} />; })}</Svg><Foot from={860} />
    <Label t={t} at={K('4019', '年明け')} until={a + 0.75} x={560} y={215} w={840} size={64} serif color={GO}>年明けの誘いのハードル</Label></AbsoluteFill>;
};

// 4020 さわやかな返事を受け取った女性の部屋に、安心の灯りが広がる
const S14: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4020', '楽しんでね'), b = K('4020', 'あ、この人'), c = K('4020', '安心感'), k = on(t, c, 1), g = 0.4 + 0.6 * lin(t, b, c + 0.6), p = hand(1190, 470, 0.84, 0.5, -1);
  return <AbsoluteFill><Svg><Room t={t} who="w" sofaX={1240} warm={g}><circle cx={1190} cy={620} r={mix(60, 520, k)} fill="#ffc45e" opacity={0.2 * k} style={{filter: 'blur(40px)'}} /><Person t={t} who="w" x={1190} y={470} s={0.84} look={-0.5} arm={0.5 * (1 - k)} blush={lin(t, a, a + 0.6)} nod={6 * Math.sin(t * 3) * lin(t, b, b + 1)} droop={0.5 * (1 - lin(t, a, a + 0.5))} />{k < 0.5 && <Mini p={p} />}<rect x={1500} y={740} width={150} height={14} fill="#8a5c3c" /><rect x={1568} y={754} width={14} height={90} fill="#6b4630" /><Mug x={1575} y={740} t={t} s={0.95} c={C.green} /><g transform={`translate(1200,${625 + Math.sin(t * 2.4) * 5})`}><Heart x={0} y={0} s={0.85 * k} c={C.red} /></g></Room></Svg><Foot from={860} />
    <Talk t={t} x={90} y={112} w={700} h={740} name="誘ってくれた男性" size={50} clockText="17:55" msgs={[{at: o - 1, me: true, rows: ['ごめんなさい、', '今日は予定が', 'あって…']}, {at: a - 0.2, rows: ['そっか、楽しんでね！']}]} />
    <Bubble t={t} at={b} until={c + 0.1} x={900} y={120} rows={['あ、この人は変に重くないし、', '断っても大丈夫な人だ']} size={52} think /><Label t={t} at={c + 0.1} x={860} y={170} w={680} size={110} serif color={GO}>安心感</Label></AbsoluteFill>;
};

// 4021 雪の下にまいた種が、年が明けて芽を出す
const S15: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4021', '軽く種'), b = K('4021', '年が明けて'), d = K('4021', '1月3日'), G = 790, dawn = on(t, b, 1.2), sp = on(t, b + 0.4, 1.6), f = lin(t, a, a + 0.5), day = t < b ? 25 : t < d + 0.35 ? 3 : t < d + 0.8 ? 4 : 5, h = hand(560, G - 379, 0.86, 0.75), fl = (m: number) => io(t, m - 0.12, m + 0.12, 0.12);
  return <AbsoluteFill><Svg><Town t={t} ground={G} lit={1 - 0.6 * dawn} /><circle cx={1050} cy={mix(330, 215, dawn)} r={270} fill="#ffc45e" opacity={0.2 * dawn} /><circle cx={1050} cy={mix(330, 215, dawn)} r={84} fill="#ffe2a0" opacity={dawn} /><rect y={G} width={1920} height={300} fill="#eef4ee" />
    <ellipse cx={860} cy={G + 34} rx={100} ry={20} fill="#6b4630" /><circle cx={mix(h[0] + 10, 860, f)} cy={mix(h[1], G + 26, f * f)} r={16} fill={GO} stroke="#8a5c3c" strokeWidth={4} opacity={f < 1 ? 1 : 0} />
    <g transform={`translate(860,${G + 34}) rotate(${Math.sin(t * 2) * 3}) scale(${1.5})`}><path d={`M0 0Q8 ${-70 * sp} 0 ${-150 * sp}`} fill="none" stroke={C.green} strokeWidth={12} strokeLinecap="round" />{sp > 0.3 && <g transform={`translate(0,${-140 * sp}) scale(${lin(sp, 0.3, 1)})`}><path d="M0 0C-20 -60 -80 -60 -96 -36C-70 -4 -30 6 0 0zM0 0C20 -70 80 -76 98 -50C72 -10 30 4 0 0z" fill={C.greenHi} /></g>}</g>
    <Person t={t} who="m" x={560} y={G - 379} s={0.86} col={GO} arm={0.75 - 0.4 * dawn} lean={10 * (1 - dawn)} surprise={dawn * Math.abs(Math.sin(t * 3))} /><Kado x={250} y={G + 26} s={1.05} o={dawn} />
    <g transform={`translate(1580,420) scale(1,${1 - 0.9 * Math.max(fl(b), fl(d + 0.35), fl(d + 0.8))})`}><Cal x={0} y={0} s={1.7} top={t < b ? '12月' : '1月'} day={String(day)} c={t < b ? C.red : C.green} rot={Math.sin(t * 1.5) * 2} /></g></Svg><Foot from={860} /></AbsoluteFill>;
};

// 4022-4023 年明けの一通。ゼロから誘う男より、ずっと手前から話が進む
const S16: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4023', 'ゼロから'), b = K('4023', 'はるかに'), k = on(t, a), m = out3(lin(t, b - 0.3, b + 1.4)), w = lin(t, o, E('4022'));
  return <AbsoluteFill><Svg><Wall t={t} c="r" /><Kado x={1262} y={844} s={0.9} o={1 - k} />
    <g opacity={k}><Person t={t} who="m" x={1240} y={844 - 440 * 0.36} s={0.36} col={GR} walk={0.7} dim={0.2} droop={0.5} /></g>
    <Person t={t} who="m" x={mix(1430, 1560, m)} y={844 - 387} s={0.88} col={GO} arm={0.6 + 0.4 * m} walk={m > 0 && m < 1 ? 1 : 0} nod={4 * Math.sin(t * 3)} o={0.25 + 0.75 * lin(w, 0, 0.1)} /><Person t={t} who="w" x={1790} y={844 - 378} s={0.86} look={-0.5} surprise={m * Math.abs(Math.sin(t * 3.4))} blush={m} arm={0.7 * m} />{m > 0.3 && <Heart x={1680} y={300 - Math.sin(t * 3) * 10} s={0.9 * lin(m, 0.3, 1)} c="#ff9aa2" />}</Svg><Foot from={880} />
    <Talk t={t} x={70} y={130} w={1060} h={770} name="気になる女性" size={62} clockText="12:10" msgs={[{at: o + 0.1, me: true, rows: typed(t, K, '4022', E('4022') - 0.3, ['あけましておめでとう！', 'そういえば年末言ってたご飯、', '来週あたりどう？'])}]} /></AbsoluteFill>;
};

// 4024-4026 分かれ道。左は当日の乾杯、右は年明けの一番前の席
const S17: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('4024'), b = L('4025'), c = L('4026'), d = K('4026', 'どっちに'), k1 = on(t, a, 0.8), k2 = on(t, b, 0.8), both = on(t, c, 0.8), glow = [Math.max(io(t, a, b + 0.3), both), Math.max(k2, 0)];
  const side = t < b ? -0.5 : t < c ? 0.5 : Math.sin(t * 2.4);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0b2e1f" /><Snow t={t} n={70} />
    <path d="M880 960Q880 800 560 700L660 660Q900 730 960 790Q1020 730 1260 660L1360 700Q1040 800 1040 960z" fill="#e6f1ea" opacity={0.85} />{[0, 1].map((r) => Array.from({length: 7}, (_, i) => { const u = i / 6, x = 960 + (r ? 1 : -1) * (30 + u * 300), y = 850 - u * 165, on1 = lin((r ? t - b : t - a) * 2, u, u + 0.3); return <circle key={`${r}${i}`} cx={x} cy={y} r={11} fill={GO} opacity={on1 * (0.7 + 0.3 * Math.sin(t * 4 - i))} />; }))}
    {[430, 1490].map((x, i) => <g key={i} style={{filter: `brightness(${0.35 + 0.65 * glow[i]})`}}><ellipse cx={x} cy={440} rx={400} ry={300} fill={GO} opacity={0.14 * glow[i]} /><rect x={x - 350} y={215} width={700} height={450} rx={24} fill={i ? '#7d1423' : '#1f6b47'} stroke={GO} strokeWidth={7} /></g>)}
    <g opacity={0.3 + 0.7 * glow[0]}><Person t={t} who="m" x={270} y={430} s={0.52} col={GO} arm={0.9} surprise={k1 * 0.6 * Math.abs(Math.sin(t * 4))} /><Person t={t} who="w" x={590} y={430} s={0.52} look={-0.5} arm={0.9} surprise={k1 * 0.6 * Math.abs(Math.sin(t * 4 + 1))} /><rect x={330} y={575} width={200} height={14} fill="#8a5c3c" /><rect x={423} y={588} width={14} height={76} fill="#6b4630" /><Wine x={385} y={545} s={0.8} t={t} /><Wine x={475} y={545} s={0.8} t={t + 1} /></g>
    <g opacity={0.3 + 0.7 * glow[1]}><Kado x={1245} y={660} s={0.82} /><rect x={1420} y={590} width={150} height={74} fill={GO} /><Tx x={1495} y={644} s={52} c={C.ink}>1番</Tx><Person t={t} who="m" x={1495} y={590 - 194} s={0.44} col={GO} arm={1.1 * k2} surprise={k2 * Math.abs(Math.sin(t * 3))} />{[0, 1].map((i) => <Person key={i} t={t} who="m" x={1650 + i * 86} y={664 - 150} s={0.34} look={-0.5} ph={i} col={GR} droop={0.4} />)}</g>
    <Person t={t} who="m" x={960} y={870 - 229} s={0.52} look={side} arm={0.8} col={MAN} surprise={both * Math.abs(Math.sin(t * 4))} /></Svg><Foot from={870} />
    <Label t={t} at={a + 0.4} x={80} y={120} w={700} size={62} serif color={GO}>当日に会えれば大成功</Label><Label t={t} at={b + 0.4} x={1040} y={128} w={880} size={50} serif color={GO}>年明けの一番いい場所を先取り</Label>
    <Dim32 t={t} a={d} b={E('4026') + 0.5} k={0.8} /><Telop32 t={t} at={d} until={E('4026') + 0.5} fx="ribbon" rows={[[['どっちに転んでも', false]], [['損をしない', true]]]} size={112} y={350} /></AbsoluteFill>;
};

// 4027-4028 OKをもらった途端に気合を入れ直し、どんどん重くなる男
const S18: React.FC<P> = ({o}) => {
  const t = useT(o), ok = K('4027', '当日OK'), a = K('4028', 'じゃあ'), b = K('4028', 'イルミ'), c = K('4028', '気合'), k = lin(t, a - 0.2, c), h = on(t, a - 0.2), p = hand(640, 455, 0.88, 0.95), bk = on(t, a + 0.5, 1) * 0.5 + on(t, b + 0.3, 1) * 0.5;
  return <AbsoluteFill><Svg><Wall t={t} c="r" />{[0, 1, 2, 3, 4].map((i) => { const at = a + i * 0.55, q = drop(t, at, 0.4); return t > at && <Gift key={i} x={[180, 380, 280, 190, 350][i]} y={mix(-100, [844, 844, 654, 480, 478][i], q)} w={[190, 180, 200, 150, 140][i]} h={[170, 160, 150, 110, 104][i]} c={[C.green, PAPER, C.green, PAPER, C.greenDk][i]} rb={[GO, C.red, PAPER, C.green, GO][i]} />; })}
    <Person t={t} who="m" x={640} y={455} s={0.88 + 0.06 * k} col={hexMix(GO, GR, k)} arm={mix(0.5, 0.95, h)} surprise={io(t, ok, a - 0.3, 0.3) * Math.abs(Math.sin(t * 5)) * 4} lean={10 * h} talk={io(t, a, c)} />
    {h > 0 && <><path d="M650 480l-34 -20v40zM650 480l34 -20v40z" fill={C.red} opacity={h} /><Bouquet x={p[0] + 70} y={p[1] - 30} s={0.6 + 1.5 * k} rot={14 + Math.sin(t * 3) * 3} /></>}
    <Person t={t} who="w" x={mix(1360, 1620, bk)} y={455} s={0.88} look={-0.5} lean={-15 * bk} arm={0.3 + 0.6 * bk} droop={0.5 * bk} walk={bk > 0 && bk < 1 ? 0.6 : 0} blush={1 - bk} /></Svg><Foot from={860} />
    <Bubble t={t} at={ok} until={a - 0.2} x={1050} y={165} rows={['OK！']} size={80} tone="gold" side="r" />
    <Bubble t={t} at={a} until={b} x={620} y={140} rows={['じゃあコース予約しようか']} size={54} /><Bubble t={t} at={b} until={c + 0.2} x={620} y={140} rows={['イルミネーション見に行こう']} size={54} />
    <Dim32 t={t} a={c} b={E('4028') + 0.6} k={0.8} /><Telop32 t={t} at={c} until={E('4028') + 0.6} fx="bell" rows={[[['気合を', false]], [['入れ直さない', true]]]} size={118} y={350} /></AbsoluteFill>;
};

// 4029 立ち飲みで軽く1杯 → 早めに手を振って解散 → 年明けの2回目へ
const S19: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('4029', '軽く1杯'), a2 = K('4029', 'ちょっと美味しい'), b = K('4029', '少し物足りない'), c = K('4029', '年明けの2回目') - 0.2, A = 1 - lin(t, b - 0.3, b + 0.2), D = lin(t, c - 0.3, c + 0.15), cl = 0.5 + 0.5 * Math.sin(t * 3.4), w = lin(t, b, c + 0.3), m = out3(lin(t, c, c + 2.2));
  return <AbsoluteFill>
    <Svg><Town t={t} ground={805} /><rect x={760} y={300} width={400} height={505} fill="#7a1220" /><path d="M740 300H1180L1160 390H760z" fill={C.red} />{[0, 1, 2].map((i) => <path key={i} d={`M${770 + i * 150} 300h70l-4 90h-62z`} fill={PAPER} />)}<rect x={880} y={440} width={160} height={365} rx={8} fill="#ffcf7d" /><Person t={t} who="m" x={mix(820, 380, w)} y={426} s={0.86} col={GO} look={0.5} arm={1.15 + 0.22 * Math.sin(t * 7)} walk={0.5} /><Person t={t} who="w" x={mix(1100, 1540, w)} y={426} s={0.86} look={-0.5} arm={1.15 + 0.22 * Math.sin(t * 7 + 1)} walk={0.5} blush={1} /></Svg>
    {A > 0 && <AbsoluteFill style={{opacity: A}}><Svg><Wall t={t} c="g" /><path d="M600 320H1320" stroke="#8a5c3c" strokeWidth={16} />{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${660 + i * 100},312)`}><path d="M-18 0V-70L-8 -92V-120H8V-92L18 -70V0z" fill={[PAPER, GO, C.red][i % 3]} opacity={0.9} /></g>)}
      <circle cx={960} cy={470} r={330} fill="#ffb65a" opacity={0.18} /><Person t={t} who="m" x={620} y={455} s={0.88} col={GO} arm={mix(0.85, 1.05, cl * on(t, a))} /><Person t={t} who="w" x={1300} y={455} s={0.88} look={-0.5} arm={mix(0.85, 1.05, cl * on(t, a))} blush={1} surprise={0.4 * cl} />
      <g transform={`rotate(${mix(-4, 10, cl * on(t, a))},${800},620)`}><Wine x={788} y={596} s={1.25} t={t} fill={0.55} /></g><g transform={`rotate(${mix(4, -10, cl * on(t, a))},${1110},620)`}><Wine x={1132} y={596} s={1.25} t={t + 1} fill={0.55} /></g><rect x={700} y={660} width={520} height={26} rx={8} fill="#a8734a" /><rect x={760} y={686} width={400} height={160} fill="#6b4630" /><g transform={`translate(960,${662 - (1 - drop(t, a2, 0.4)) * 400})`} opacity={on(t, a2, 0.2)}><ellipse rx={90} ry={14} fill={PAPER} /><Chicken x={0} y={-4} s={0.75} /></g></Svg>
      <Label t={t} at={a} x={130} y={190} w={400} size={62} serif color={GO}>軽く1杯</Label><Label t={t} at={a2} x={1300} y={195} w={620} size={50} serif color={GO}>ちょっと美味しいもの</Label></AbsoluteFill>}
    <Dim32 t={t} a={b + 0.5} b={c - 0.3} k={0.62} /><Telop32 t={t} at={b + 0.4} until={c - 0.3} fx="sink" rows={[[['少し物足りない', true]], [['くらいで解散', false]]]} size={122} y={330} />
    {D > 0 && <AbsoluteFill style={{opacity: D}}><Svg><rect width={1920} height={1080} fill="#1a5439" /><circle cx={960} cy={420} r={420} fill="#ffc45e" opacity={0.2} /><circle cx={960} cy={mix(620, 470, m)} r={200} fill={C.red} /><path d="M0 800Q480 770 960 800T1920 800V1080H0z" fill="#eef4ee" /><Snow t={t} n={36} /><Kado x={330} y={822} s={1.25} /><Kado x={1590} y={822} s={1.25} /><Person t={t} who="m" x={mix(560, 860, m)} y={426} s={0.86} col={GO} walk={m < 0.95 ? 1 : 0} arm={0.8} /><Person t={t} who="w" x={mix(1360, 1080, m)} y={426} s={0.86} look={-0.5} walk={m < 0.95 ? 1 : 0} arm={0.8} blush={1} surprise={m * Math.abs(Math.sin(t * 3.4))} /><Heart x={970} y={300 - Math.sin(t * 3) * 10} s={lin(m, 0.6, 1)} c={PAPER} /></Svg><Label t={t} at={c + 0.2} y={115} size={88} serif color={GO}>年明けの2回目へ</Label></AbsoluteFill>}
    <Foot from={860} /></AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: S0}, {from: '4001', comp: S1}, {from: '4002', comp: S2, in: 'wipe'}, {from: '4003', comp: S3}, {from: '4004', comp: S4, in: 'slide'}, {from: '4005', comp: S5}, {from: '4006', comp: S6, in: 'wipe'}, {from: '4008', comp: S7}, {from: '4010', comp: S8, in: 'slide'}, {from: '4012', comp: S9, in: 'slide'},
  {from: '4014', comp: S10}, {from: '4016', comp: S11, in: 'wipe'}, {from: '4017', comp: S12}, {from: '4019', comp: S13, in: 'slide'}, {from: '4020', comp: S14}, {from: '4021', comp: S15, in: 'wipe'}, {from: '4022', comp: S16}, {from: '4024', comp: S17, in: 'slide'}, {from: '4027', comp: S18}, {from: '4029', comp: S19, in: 'wipe'},
];
