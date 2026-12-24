// 導入（00001〜00025）：触る場所の取り違え → 紳士の帰り道と翌朝の沈黙 → ドアの内と外の温度差 → 透明人間と、追われる男 → 全体の地図。最後は固定の題字
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter33';
import {C, F, Cam, Dim33, Label, P, Telop33, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, City, Foot, Glow, GOLDMAN, GRAY, Heart, Lamp, Mask, Near, Person, Restaurant, Room, Street, Svg, Talk, Train, Wine, Dish, Candle} from '../kit';

const {L, E, K, amp} = clock(0);
const on = (t: number, a: number, d = 0.6) => out3(lin(t, a, a + d));

// 1-2 暗がりで男が手を伸ばす。女の輪郭のまわりに探る光。胸の奥の「心」だけが光って残る
const A: React.FC<P> = ({o}) => {
  const t = useT(o), one = K('00001', 'たった1つ'), tp = L('00002'), q = on(t, tp + 0.7, 1.2), sw = Math.sin((t - o) * 1.1);
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 62% 45%, #2a1830, #070914 65%)'}} />
    <Cam t={t} a={o} b={L('00003')} from={[1, 0, 0]} to={[1.1, -40, 0]}><Svg>
      <Lamp x={1190} y={120} t={t} s={1.5} cone={860} on={0.7} />
      <Person t={t} who="w" x={1190} y={420} s={1.15} look={-0.5} dim={0.3 * (1 - q)} /><Person t={t} who="m" x={560} y={430} s={1.12} arm={0.55 + 0.35 * on(t, one)} lean={5} dim={0.05} />
      {/* 探る光：頭・肩・手のまわりをさまよい、どれも違う */}
      <g opacity={1 - q}>{[[1190, 300], [1090, 520], [1290, 700]].map(([x, y], i) => { const a = io(t, o + 0.8 + i * 1.15, o + 2.1 + i * 1.15, 0.4); return <g key={i} opacity={a}><circle cx={x + sw * 8} cy={y} r={92} fill="#8fb4ff" opacity={0.16} /><circle cx={x + sw * 8} cy={y} r={92} fill="none" stroke="#8fb4ff" strokeWidth={6} strokeDasharray="26 18" transform={`rotate(${t * 30},${x + sw * 8},${y})`} /><path d={`M${x - 30} ${y - 30}l60 60M${x + 30} ${y - 30}l-60 60`} stroke="#8fb4ff" strokeWidth={9} strokeLinecap="round" opacity={lin(t, o + 1.4 + i * 1.15, o + 1.6 + i * 1.15)} /></g>; })}</g>
      <Heart t={t} x={1190} y={550} s={0.25 + 0.75 * back((t - tp - 0.7) / 0.6)} o={q} beat={1.4} />
    </Svg></Cam>
    <Telop33 t={t} at={tp + 0.05} until={L('00003') - 0.05} fx="cut" rows={[[['「触る場所」', true], ['が違う', false]]]} x={60} w={960} y={104} size={96} />
    <Foot from={880} /></AbsoluteFill>;
};

// 3-5 店で気を遣う男（皿を寄せ、店員にも頭を下げ）→ 夜道を並んで駅へ。2人の間に「触れない」距離
const B: React.FC<P> = ({o}) => {
  const t = useT(o), n = K('00003', '必死'), k = (i: number) => on(t, n - 1.6 + i * 0.75), px = lin(t, o, L('00004')) * 1.4 - 0.7;
  return <Restaurant t={t} px={px} top={770} near={false} front={<><Dish x={760 + 40 * k(1)} y={820} s={0.9} /><Dish x={1180} y={820} s={0.9} /><Wine x={620} y={830} s={0.95} t={t} fill={0.5} /><Wine x={1330} y={830} s={0.95} t={t} fill={0.3 + 0.35 * k(0)} /><Candle x={965} y={800} t={t} s={0.9} /></>}>
    <Person t={t} who="m" x={620} y={515} s={1} arm={0.35 + 0.5 * io(t, n - 1.7, n + 1.4)} nod={8 * Math.abs(Math.sin(t * 3)) * io(t, n - 0.4, n + 2)} lean={6 * k(0)} /><Person t={t} who="w" x={1300} y={515} s={1} look={-0.5} nod={5 * Math.max(0, Math.sin(t * 2.2))} />
    {['水のおかわり', '料理の取り分け', '寒くないか'].map((s, i) => <g key={s} opacity={k(i)} transform={`translate(${470 + i * 350},${200 - 24 * (1 - k(i))})`}><rect x={0} y={0} width={310} height={84} rx={42} fill="#fbf6ea" /><circle cx={44} cy={42} r={19} fill={C.gold} /><path d="M35 42l7 8 13 -16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /><text x={78} y={55} fontFamily={F.sans} fontWeight={700} fontSize={31} fill="#1a1426">{s}</text></g>)}
  </Restaurant>;
};
const B2: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('00004'), s = L('00005'), e = L('00006'), w = lin(t, a, s + 2.6), st = w < 1 ? 1 : 0, sx = 900 * w, bow = io(t, s + 2.7, e, 0.5), g = on(t, a + 0.7);
  return <Street t={t} sx={sx} station ground={800}>
    <Person t={t} who="m" x={620} y={466} s={0.76} walk={st} nod={34 * bow} lean={12 * bow} /><Person t={t} who="w" x={1010 + 190 * on(t, s + 2.9, 1.6)} y={466} s={0.76} walk={Math.max(st, on(t, s + 2.9))} ph={1.4} look={0.5} />
    <g opacity={g * (1 - on(t, s + 2.6))}><path d="M716 560H904" stroke={C.cyan} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" /><path d="M716 540v40M904 540v40" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" /><text x={810} y={516} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={38} fill={C.cyan}>指一本 触れない</text></g>
    <g opacity={on(t, K('00005', '時間通り'))}><circle cx={250} cy={260} r={92} fill="#fbf6ea" stroke={C.gold} strokeWidth={8} /><path d={`M250 260V194M250 260l${44 * Math.cos(t * 0.4)} ${44 * Math.sin(t * 0.4)}`} stroke="#1a1426" strokeWidth={8} strokeLinecap="round" /></g>
  </Street>;
};

// 6-7 画面のこちら側へ。翌日のスマホ：既読のまま返事が短くなり、止まる
const D: React.FC<P> = ({o}) => {
  const t = useT(o), hand = K('00006', '胸に手'), n = L('00007'), nx = K('00007', '翌日'), cut = K('00007', '切られた'), p = on(t, n - 0.1, 0.8);
  return <AbsoluteFill><Room t={t} who="m" win={false}><Person t={t} who="m" x={mix(960, 520, p)} y={440} s={1.05} arm={0.6 * io(t, hand, n + 0.2) + 0.5 * p} droop={0.9 * on(t, cut)} look={0.5} /><Heart t={t} x={mix(960, 520, p)} y={560} s={0.6} beat={1} warm={0.3} o={io(t, hand, n + 0.6)} /></Room>
    <div style={{position: 'absolute', inset: 0, opacity: p, transform: `translateX(${(1 - p) * 260}px)`}}><Talk t={t} x={960} y={110} w={690} h={770} name="彼女" size={36} clockText="翌日 12:20" typing={[nx + 1.6, nx + 2.4]} msgs={[{at: n - 2, rows: ['昨日はありがとう！', 'また行きましょう'], me: true, read: nx + 0.4, time: '9:02'}, {at: nx + 1.0, rows: ['ありがとうございました'], time: '12:18'}, {at: nx + 1.7, rows: ['来週あたり、どうですか？'], me: true, read: cut - 0.2, time: '12:19'}]} /></div>
    <Label t={t} at={cut} x={960} w={690} y={262} size={46} color={C.rose}>ここから、返事がない</Label><Foot from={900} /></AbsoluteFill>;
};

// 8-10 男の独り言。頭の中で昨夜を巻き戻す（3つとも丸がついている）
const G: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('00009'), b = L('00010'), q = [on(t, a + 0.2), on(t, K('00009', 'ずっと')), on(t, b + 0.2)], hm = K('00010', 'なんで');
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#0b1226,#161a2e)'}} /><Svg><City t={t} y={260} h={620} px={Math.sin(t * 0.2)} /><rect y={840} width={1920} height={240} fill="#0b0f1d" /><rect y={836} width={1920} height={6} fill="#4a5578" /></Svg>
    <Svg><Person t={t} who="m" x={430} y={430} s={1.05} talk={amp(t)} arm={0.3 + 0.35 * on(t, hm)} lean={-5 * on(t, hm)} droop={0.35} /></Svg>
    {[['会話が途切れない', 'talk'], ['ずっと笑ってた', 'smile'], ['下心は見せてない', 'hand']].map(([s, kd], i) => <div key={s} style={{position: 'absolute', left: 740 + i * 370, top: 250 + (1 - q[i]) * 70, opacity: q[i], transform: `rotate(${(i - 1) * 2.5}deg)`, width: 340, background: '#fbf6ea', padding: 16, boxSizing: 'border-box', boxShadow: '0 24px 50px rgba(0,0,0,.5)'}}>
      <svg width={308} height={270} style={{background: '#2b1a22', display: 'block'}}><circle cx={154} cy={0} r={150} fill="#ffc873" opacity={0.22} /><g transform="translate(0,8)"><Person t={t} who="m" x={82} y={100} s={0.4} talk={kd === 'talk' ? Math.abs(Math.sin(t * 5)) * 0.8 : 0} /><Person t={t} who="w" x={226} y={100} s={0.4} look={-0.5} nod={kd === 'smile' ? 10 * Math.abs(Math.sin(t * 4)) : 0} blush={kd === 'smile' ? 0.8 : 0} />{kd === 'hand' && <path d="M112 175h84" stroke={C.cyan} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />}</g><rect y={206} width={308} height={70} fill="#e9ddc9" /></svg>
      <div style={{textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: '#1a1426', paddingTop: 16}}>{s}</div>
      <svg width={110} height={110} viewBox="-55 -55 110 110" style={{position: 'absolute', right: -26, top: -30}}><circle r={40} fill="none" stroke={C.rose} strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, [a, K('00009', 'ずっと'), b][i] + 0.7, 0.5)} strokeLinecap="round" transform="rotate(-90)" /></svg></div>)}
    <Label t={t} at={hm} x={740} w={1080} y={700} size={76} serif color={C.white}>なのに、なぜ？</Label><Foot from={880} /></AbsoluteFill>;
};

// 11-13 画面が左右に割れる：弾んで帰る男と、玄関のドアを閉めた女。仮面が落ちて、本音がこぼれる
const H: React.FC<P> = ({o}) => {
  const t = useT(o), s = L('00012'), d = K('00012', 'ドアを閉めた'), v = L('00013'), sp = on(t, s + 2.2, 0.9), cl = lin(t, d - 0.1, d + 0.35), off = lin(t, d + 0.7, d + 2.1), W = 1920 - 960 * sp;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, overflow: 'hidden'}}><div style={{position: 'absolute', left: -480 * sp, width: 1920, height: 1080}}><Street t={t} sx={(t - o) * 210} ground={800}><Person t={t} who="m" x={960} y={440} s={0.84} walk={1} arm={0.45} surprise={0.5 + 0.5 * Math.sin(t * 8)} col={C.cyan} />{[0, 1, 2].map((i) => <text key={i} x={1070 + i * 60} y={330 - ((t * 60 + i * 50) % 150)} fontSize={58} fill={C.cyan} opacity={0.8 - ((t * 60 + i * 50) % 150) / 190} fontFamily={F.sans}>♪</text>)}</Street></div></div>
    <div style={{position: 'absolute', left: W, top: 0, width: 960, height: 1080, overflow: 'hidden', background: '#1d1421'}}><Svg>
      <rect x={90} y={200} width={330} height={620} fill="#3b2632" /><rect x={110} y={220} width={290} height={600} fill="#0a1328" /><g transform={`translate(110,0) scale(${0.12 + 0.88 * cl},1)`}><rect x={0} y={220} width={290} height={600} fill="#74485a" /><rect x={36} y={262} width={218} height={220} fill="none" stroke="#5a3546" strokeWidth={8} /><rect x={36} y={524} width={218} height={250} fill="none" stroke="#5a3546" strokeWidth={8} /><circle cx={256} cy={520} r={13} fill={C.gold} /></g>
      <rect y={820} width={960} height={260} fill="#120c15" /><rect y={816} width={960} height={6} fill="#6a4454" /><Glow x={600} y={130} r={480} o={0.45} /><path d="M560 60h80l24 60H536z" fill="#ffdf9e" />
      <Person t={t} who="w" x={560} y={450} s={0.84} look={0.5} droop={off} lean={8 * off} talk={t > v ? amp(t) * 0.5 : 0} /><Mask t={t} x={576} y={385} s={0.92} off={off} /></Svg></div>
    <div style={{position: 'absolute', left: W - 4, top: 0, width: 8, height: 1080, background: C.gold, opacity: sp}} />
    <Label t={t} at={s + 2.6} until={v - 0.2} x={0} w={960} y={150} size={50} color={C.cyan}>「今日は盛り上がったな」</Label>
    <Bubble t={t} at={v} x={1330} y={170} rows={['……ああ、疲れた。', 'もう二度と会わない']} size={46} tone="rose" side="l" />
    <Foot from={880} />
    <Telop33 t={t} at={L('00011')} until={s + 1.3} fx="deep" rows={[[['その夜、彼女は', true]]]} y={110} size={96} /></AbsoluteFill>;
};

// 14-15 温度差：2本の温度計。男だけが赤く上がり、女は下がったまま
const I: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('00014', '残酷'), s = L('00015'), k = on(t, a - 0.6, 1.6), th = (x: number, v: number, col: string) => <g><rect x={x - 34} y={190} width={68} height={520} rx={34} fill="#0a1020" stroke={C.white} strokeWidth={6} /><circle cx={x} cy={738} r={62} fill={col} stroke={C.white} strokeWidth={6} /><rect x={x - 17} y={700 - 470 * v} width={34} height={50 + 470 * v} rx={17} fill={col} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={x + 44} y1={230 + i * 90} x2={x + 66} y2={230 + i * 90} stroke={C.white} strokeWidth={4} opacity={0.6} />)}</g>;
  return <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(90deg, rgba(150,36,32,${0.55 * k}) 0%, #0a0d1a 50%, rgba(30,60,130,${0.5 * k}) 100%)`}} /><Svg>{th(700, 0.12 + 0.83 * k, C.rose)}{th(1220, 0.12 - 0.07 * k + 0.01 * Math.sin(t * 3), '#7fa2e8')}<Person t={t} who="m" x={380} y={400} s={0.95} surprise={0.5 + 0.5 * Math.sin(t * 6)} arm={0.6} /><Person t={t} who="w" x={1540} y={400} s={0.95} look={0.5} droop={k} /><path d="M790 460H1130" stroke={C.gold} strokeWidth={6} strokeDasharray={`${340 * k} 400`} /></Svg>
    <Label t={t} at={a} until={s - 0.05} x={760} w={400} y={376} size={54} serif color={C.cyan}>温度差</Label><Label t={t} at={s} x={760} w={400} y={376} size={54} serif color={C.white}>答えは単純</Label><Foot from={860} /></AbsoluteFill>;
};

// 16-18 体には触れない（当然）→ カメラが女の胸の奥へ入る。鍵のかかった小部屋に、本音と素顔が置いてある。男はその手前で帰る
const J: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('00018'), h = K('00018', '「心」'), r = K('00018', '普段は'), z = K('00018', '1ミリも'), q = out3(lin(t, h - 0.5, h + 1.3)), inn = lin(t, h + 0.3, h + 1.2);
  return <AbsoluteFill><AbsoluteFill style={{background: '#0c0f1e'}} /><AbsoluteFill style={{transform: `translate(${-560 * q}px,${-90 * q}px) scale(${1 + 2.2 * q})`, transformOrigin: '1300px 560px', opacity: 1 - inn}}><Svg><Glow x={1300} y={520} r={640} o={0.25} /><rect y={850} width={1920} height={230} fill="#090b16" />
      <Person t={t} who="m" x={620} y={420} s={1} /><Person t={t} who="w" x={1300} y={420} s={1} look={-0.5} /><g opacity={1 - on(t, a)}><path d="M740 560H1170" stroke={C.cyan} strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" /><path d="M740 530v60M1170 530v60" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" /></g><Heart t={t} x={1300} y={550} s={0.7} o={on(t, a + 0.3)} /></Svg></AbsoluteFill>
    <AbsoluteFill style={{opacity: inn, background: 'radial-gradient(circle at 60% 45%, #6b1d33, #1c0a16 70%)'}}><Svg>
      {[0, 1, 2].map((i) => <circle key={i} cx={1180} cy={450} r={330 + i * 130 + 14 * Math.sin(t * 2 + i)} fill="none" stroke={C.rose} strokeWidth={5} opacity={0.3 - i * 0.08} />)}
      <rect x={900} y={170} width={560} height={560} rx={280} fill="#2a0f1c" stroke={C.gold} strokeWidth={10} /><Person t={t} who="w" x={1180} y={400} s={0.68} look={-0.5} droop={0.5} /><rect x={1010} y={690} width={340} height={14} fill={C.gold} />
      {[['本音', 1000, 300], ['素顔', 1360, 300]].map(([s, x, y], i) => <g key={s as string} opacity={on(t, r + 0.5 + i * 0.9)} transform={`translate(${x},${(y as number) + 8 * Math.sin(t * 1.6 + i * 2)})`}><circle r={74} fill={C.rose} opacity={0.9} /><text y={16} textAnchor="middle" fontFamily={F.serif} fontWeight={900} fontSize={46} fill="#fff">{s}</text></g>)}
      <g transform={`translate(${-420 * out3(lin(t, z + 0.6, z + 2.4))},0)`}><Person t={t} who="m" x={470} y={430} s={0.8} look={t > z + 0.5 ? -0.5 : 0.5} walk={t > z + 0.6 ? 1 : 0} col={GRAY} /></g></Svg></AbsoluteFill>
    <Label t={t} at={L('00016')} until={a - 0.1} y={96} size={72} serif>体には、触れない</Label><Label t={t} at={L('00017') + 0.4} until={a - 0.1} y={196} size={40} color={C.cyan}>大人の男性として、当然のこと</Label>
    <Telop33 t={t} at={z - 0.1} until={L('00019') - 0.05} fx="peel" rows={[[['心にも', false]], [['1ミリも触れず', true]]]} x={60} w={900} y={56} size={84} /><Foot from={870} /></AbsoluteFill>;
};

// 19 手を出さないだけの男が、だんだん透けていく。女のスマホで名前が灰色になる
const M: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('00019', '追われる'), n = K('00019', '9割'), f = K('00019', '「安全'), c = K('00019', '一発'), q = lin(t, f - 0.4, f + 2.2), px = lin(t, o, L('00020')) - 0.5;
  return <AbsoluteFill><Restaurant t={t} px={px} warm={1 - 0.45 * q} top={770} front={<><Dish x={760} y={820} /><Dish x={1190} y={820} /><Wine x={640} y={834} t={t} /><Wine x={1330} y={834} t={t} /></>}>
      <g transform="translate(-60,40)"><g opacity={1 - 0.86 * q}><Person t={t} who="m" x={620} y={470} s={1} arm={0.2} nod={6 * Math.max(0, Math.sin(t * 2))} /></g><path d="M558 404a74 74 0 1 1 148 0a74 74 0 1 1 -148 0M552 486h136v240H552z" fill="none" stroke={C.white} strokeWidth={4} strokeDasharray="12 12" opacity={0.75 * q} /></g>
      <Person t={t} who="w" x={1370} y={510} s={1} look={q > 0.6 ? 0.5 : -0.5} lean={5 * q} /></Restaurant>
    <Dim33 t={t} at={n} until={L('00020') - 0.1} k={0.4} /><Telop33 t={t} at={f} until={L('00020') - 0.1} fx="rise" rows={[[['安全で退屈な', false]], [['透明人間', true]]]} y={300} x={620} w={680} size={86} /><Foot from={900} /></AbsoluteFill>;
};

// 20 同じ帰り道。電車の女の頭の中がかき乱され、自分から打つ
const N: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('00020', '解散した'), g = K('00020', 'ぐちゃぐちゃ'), m = K('00020', '「次は'), q = on(t, g - 0.2, 1), sl = on(t, a - 0.3, 0.8), ph = on(t, m - 0.7);
  return <AbsoluteFill><Street t={t} station ground={800}><Person t={t} who="m" x={560} y={466} s={0.76} col={GOLDMAN} arm={0.5 * io(t, o + 0.8, a)} /><Person t={t} who="w" x={960} y={466} s={0.76} look={-0.5} blush={0.7} /><path d="M656 560H864" stroke={C.cyan} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" /></Street>
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${100 - 100 * sl}%)`}}><Train t={t}><Person t={t} who="w" x={620} y={500} s={0.95} arm={0.5 + 0.3 * ph} blush={q} surprise={0.4 * q * Math.abs(Math.sin(t * 5))} /><g opacity={q} transform="translate(640,240)">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-110 + i * 12} 0C-60 ${-130 - i * 14} 70 ${-120 + i * 12} 96 ${-10 + i * 8}S-20 ${90 - i * 20} -64 ${6 + i * 8}S60 ${-70 + i * 16} 44 ${20 - i * 6}`} fill="none" stroke={i % 2 ? C.rose : C.cyan} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, g - 0.2 + i * 0.25, g + 1 + i * 0.25)} transform={`rotate(${Math.sin(t * 2 + i) * 12})`} />)}</g></Train>
      <div style={{opacity: ph, transform: `translateY(${(1 - ph) * 120}px)`}}><Talk t={t} x={1130} y={180} w={620} h={600} name="あの人" clockText="22:48" size={40} typing={[m - 0.6, m]} msgs={[{at: m, rows: ['次はいつ会えますか？'], me: true, time: '22:48'}]} /></div></AbsoluteFill><Foot from={890} /></AbsoluteFill>;
};

// 21 顔・年収・作法の札が順に倒れる
const O1: React.FC<P> = ({o}) => {
  const t = useT(o), w = ['顔', '年収', '作法'], ks = ['顔', '年収', 'スマート'].map((s) => K('00021', s)), no = K('00021', 'ありません');
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #2b2036, #070912 70%)'}} /><Svg><rect y={800} width={1920} height={280} fill="#0b0e1b" /><rect y={796} width={1920} height={5} fill="#5a5070" />{w.map((s, i) => { const q = back((t - ks[i] + 0.25) / 0.5), f = out3(lin(t, no - 0.2 + i * 0.16, no + 0.5 + i * 0.16)); return <g key={s} transform={`translate(${480 + i * 480},800) scale(1,${1 - 0.93 * f}) skewX(${-24 * f})`} opacity={lin(t, ks[i] - 0.25, ks[i])}><g transform={`translate(0,${(1 - q) * 120})`}><rect x={-170} y={-470} width={340} height={470} rx={20} fill={f > 0.4 ? '#56586a' : '#fbf6ea'} stroke={C.gold} strokeWidth={6} />{i === 0 ? <><circle cy={-290} r={96} fill={'#cfd8ea'} /><circle cx={42} cy={-300} r={11} fill="#1a1426" /></> : i === 1 ? [0, 1, 2, 3].map((n) => <g key={n}><ellipse cy={-220 - n * 44} rx={92} ry={26} fill={C.gold} stroke="#8a6a34" strokeWidth={4} /></g>) : <><path d="M-50 -390v90q0 30 25 34v110M0 -390v90q0 30 -25 34M-25 -390v90" stroke="#8d97b5" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M56 -156V-390Q100 -340 86 -260H56" stroke="#8d97b5" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>}<text y={-54} textAnchor="middle" fontFamily={F.serif} fontWeight={900} fontSize={76} fill="#1a1426">{s}</text></g></g>; })}</Svg>
    <Label t={t} at={no + 0.4} y={150} size={80} serif color={C.key}>どれでもない</Label><Foot from={880} /></AbsoluteFill>;
};

// 22 立入禁止の柵の前で固まる男たち。金の男だけが、奥の「心」まで歩く。体には触れず帰る
const Q: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('00022', '他の男'), h = K('00022', '「女性の心'), y = K('00022', '容赦'), r = K('00022', '体には'), w = lin(t, h - 0.3, y + 1.2), back2 = lin(t, r, r + 2.2), x = mix(520, 1210, w) - 300 * back2, moving = (w > 0 && w < 1) || (back2 > 0 && back2 < 1), warm = lin(t, y + 0.4, y + 1.4);
  return <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(90deg,#0b0f1f 45%, rgb(${mix(28, 96, warm)},${mix(14, 24, warm)},${mix(30, 48, warm)}))`}} /><Svg>
      <path d="M1100 830C1120 330 1240 150 1470 150S1830 330 1850 830z" fill="#1a0a16" stroke={C.gold} strokeWidth={8} /><Heart t={t} x={1500} y={440} s={1.5} warm={warm} beat={0.4 + warm} /><rect y={826} width={1920} height={260} fill="#090b16" />
      {[0, 1, 2].map((i) => <Person key={i} t={t} who="m" x={170 + i * 165} y={500 - i * 14} s={0.74} ph={i} col={GRAY} lean={-5 * on(t, a + 0.4)} droop={0.4 * on(t, a + 0.6)} />)}
      <g opacity={1 - 0.75 * lin(t, h, h + 0.8)}><rect x={690} y={600} width={16} height={226} fill="#d9b36a" /><rect x={960} y={600} width={16} height={226} fill="#d9b36a" /><rect x={680} y={640} width={310} height={56} fill="#fbf6ea" transform={`rotate(${-60 * out3(lin(t, h - 0.2, h + 0.7))},690,668)`} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${696 + i * 76} 696l34 -56h34l-34 56z`} fill={C.rose} transform={`rotate(${-60 * out3(lin(t, h - 0.2, h + 0.7))},690,668)`} />)}</g>
      <Person t={t} who="m" x={x} y={490} s={0.78} col={GOLDMAN} look={back2 > 0 ? -0.5 : 0.5} walk={moving ? 1 : 0} arm={0.8 * io(t, y + 0.5, r + 0.1)} o={on(t, h - 0.9)} /></Svg>
    <Telop33 t={t} at={h} until={h + 3.1} fx="beam" rows={[[['心の奥', true], ['にだけ', false]]]} x={60} w={960} y={180} size={112} /><Foot from={870} /></AbsoluteFill>;
};

// 23 地図①：最初の2章。閉じた2つの扉に光が走る
const R: React.FC<P> = ({o}) => {
  const t = useT(o), ks = [K('00023', '「なぜ'), K('00023', '「男だけ')], b = K('00023', '暴き');
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#10142a,#080a14)'}} /><Svg>{ks.map((a, i) => { const q = on(t, a - 0.2), op = on(t, b - 0.2 + i * 0.12, 0.8), x = 260 + i * 760; return <g key={i} opacity={0.25 + 0.75 * q}><rect x={x} y={180} width={640} height={650} rx={16} fill="#3b2632" /><rect x={x + 26} y={206} width={588} height={624} fill={`rgba(255,207,125,${0.25 + 0.6 * op})`} /><g transform={`translate(${x + 26},0) scale(${1 - 0.86 * op},1)`}><rect y={206} width={588} height={624} fill="#5d2434" /><rect x={36} y={246} width={516} height={544} fill="none" stroke={C.gold} strokeWidth={5} /><circle cx={540} cy={540} r={16} fill={C.gold} /></g></g>; })}<rect y={828} width={1920} height={260} fill="#07080f" /></Svg>
    {[['第1章', 'なぜ紳士ほど', '切られるのか'], ['第2章', '男だけが', '盛り上がる正体']].map((r, i) => <div key={i} style={{position: 'absolute', left: 260 + i * 760, width: 640, top: 330, textAlign: 'center', opacity: on(t, ks[i]) * (1 - on(t, b - 0.55, 0.35)), fontFamily: F.serif, fontWeight: 900, color: '#fff'}}><div style={{fontSize: 44, color: C.cyan, marginBottom: 20}}>{r[0]}</div><div style={{fontSize: 56, lineHeight: 1.4}}>{r[1]}<br />{r[2]}</div></div>)}<Foot from={880} /></AbsoluteFill>;
};

// 24-25 地図②：深さメーターを降りていく。止まるたびに道具が1つずつ手に入る
const U: React.FC<P> = ({o}) => {
  const t = useT(o), it: [string, string, string][] = [['雑談から', '深い話へのスイッチ', '雑談から'], ['4つの領域', '会話の実演と立て直し', '「4つのプライベート'], ['4つの独自技術', '会話の深さで主導権', '会話の深度'], ['完全設計図', '1回目〜2回目', '1回目'], ['見極めと撤退', '社交辞令に騙されない', '社交辞令']], ks = it.map((x) => K('00024', x[2])), go = L('00025');
  const idx = ks.filter((k) => t >= k - 0.3).length - 1, v = ks.reduce((s, k, i) => s + (i ? 25 : 0) * out3(lin(t, k - 0.4, k + 0.7)), 0), yy = 170 + 6 * v;
  return <AbsoluteFill><AbsoluteFill style={{background: `linear-gradient(#141a34, #2a1024 ${150 - v}%, #5b1530 ${230 - v}%)`}} /><Svg>{Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={((i * 211 - v * 14 - t * 12) % 1180 + 1180) % 1180} r={3 + (i % 4) * 2} fill={C.cyan} opacity={0.18} />)}<path d="M330 0V1080" stroke="#0a0c18" strokeWidth={190} opacity={0.55} /><path d={`M330 0V${yy - 40}`} stroke={C.gold} strokeWidth={6} /><g transform={`translate(330,${yy - 40})`}><path d="M-70 0H70L58 190H-58z" fill="#3b2632" stroke={C.gold} strokeWidth={6} /><path d="M0 -40L-66 0M0 -40L66 0" stroke={C.gold} strokeWidth={5} /></g><g><Person t={t} who="m" x={330} y={yy + 22} s={0.36} col={GOLDMAN} arm={0.5} /></g></Svg>
    {it.map((r, i) => { const q = on(t, ks[i] - 0.3), cur = i === idx || t > K('00024', '現場で') + i * 0.35; return <div key={i} style={{position: 'absolute', left: 500 + (1 - q) * 120, top: 128 + i * 146, width: 1180, height: 126, opacity: q * (cur ? 1 : 0.62), borderRadius: 18, background: cur ? '#fbf6ea' : 'rgba(251,246,234,0.14)', display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', boxSizing: 'border-box', color: cur ? '#1a1426' : C.white, borderLeft: `12px solid ${C.rose}`}}><span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 62, whiteSpace: 'nowrap', width: 480}}>{r[0]}</span><span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, whiteSpace: 'nowrap'}}>{r[1]}</span></div>; })}
    <Label t={t} at={K('00024', '第3章')} until={ks[0] - 0.1} x={500} w={1180} y={330} size={96} serif color={C.cyan}>第3章から、核へ降りる</Label>
    <AbsoluteFill style={{background: '#05060e', opacity: 0.8 * on(t, go - 0.1)}} /><Telop33 t={t} at={go} until={L('title') + 0.1} fx="turn" rows={[[['本題', true], ['へ', false]]]} y={360} size={150} /></AbsoluteFill>;
};
export const SCENES: Scene[] = [{from: '00001', comp: A}, {from: '00003', comp: B}, {from: '00004', comp: B2, in: 'slide'}, {from: '00006', comp: D}, {from: '00008', comp: G}, {from: '00011', comp: H}, {from: '00014', comp: I, in: 'wipe'}, {from: '00016', comp: J}, {from: '00019', comp: M}, {from: '00020', comp: N}, {from: '00021', comp: O1, in: 'up'}, {from: '00022', comp: Q}, {from: '00023', comp: R}, {from: '00024', comp: U, in: 'up'}];
