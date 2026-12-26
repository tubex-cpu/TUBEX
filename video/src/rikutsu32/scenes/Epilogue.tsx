// エンディング（扉〜5011）迷惑な男と喜ばれる男 → 長文の重さと2行の軽さ → 分かれ道 → 前置きを削る → コメントの呼びかけ。最後は固定のエンディング
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter32';
import {C, F, Dim32, Label, P, Telop32, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, Foot, Person, Snow, Svg, Town, Tree} from '../set';
import {Bed, Cross, DULL, Letter, Mini, NewYear, Orn, PAPER, Plane, Tx, hand, on} from './Prologue';
import {FIXED} from './Fixed';

const {L, E, K} = clock(5);
const GOLD = C.cyan;

// 章の扉：雪の家に、左から大きな手紙を引きずる灰の男、右から短いカードを持った金の男。扉が開くのは右
const E0: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), w = lin(t, a, a + 2.6), op = on(t, a + 2.7, 0.7), lx = mix(90, 480, w * 0.8), rx = mix(1880, 1330, w), [hx, hy] = hand(rx, 500, 0.72, 0.8, -1);
  return <AbsoluteFill><Bed c="g" /><Svg><Snow t={t} n={80} k={0.6} />
    <path d="M0 800Q500 760 960 800T1920 790V1080H0z" fill="#e6f1ea" opacity={0.4} /><Tree t={t} x={330} y={800} s={0.8} /><Tree t={t} x={1640} y={796} s={0.9} />
    <rect x={740} y={440} width={440} height={376} fill="#8c1a2a" /><path d="M690 452L960 300L1230 452z" fill="#f2f7f3" /><rect x={780} y={500} width={110} height={110} rx={6} fill="#ffcf7d" opacity={0.85} /><path d="M835 500v110M780 555h110" stroke="#5a0d18" strokeWidth={7} />
    <rect x={970} y={520} width={150} height={296} fill="#ffdf9e" opacity={0.2 + 0.8 * op} /><Person t={t} who="w" x={1045} y={600} s={0.48} o={op} arm={0.7 * op} surprise={io(t, a + 2.9, a + 4, 0.2)} />
    <g transform={`translate(970,0) scale(${1 - 0.8 * op},1)`}><rect y={520} width={150} height={296} fill="#1d7a4a" stroke={C.gold} strokeWidth={5} /><circle cx={75} cy={610} r={34} fill="none" stroke="#6fdc9a" strokeWidth={14} /></g>
    <Letter x={lx - 150} y={690 + Math.sin(t * 5) * 4} s={0.85} rot={-16} /><Person t={t} who="m" x={lx + 40} y={500} s={0.72} col={DULL} walk={w < 1 ? 0.6 : 0} lean={16} droop={0.6} />
    <Person t={t} who="m" x={rx} y={500} s={0.72} col={GOLD} look={-0.5} walk={w < 1 ? 1 : 0} arm={0.8} /><g transform={`translate(${hx - 26},${hy - 26}) rotate(-8)`}><rect x={-46} y={-30} width={92} height={60} rx={8} fill="#fff" /><path d="M-32 -8h64M-32 10h44" stroke={C.red} strokeWidth={7} strokeLinecap="round" /></g>
  </Svg><Foot from={860} />
    <Label t={t} at={a} y={92} size={48} color={C.cyan}>エンディング</Label><Label t={t} at={a + 0.35} y={164} size={84} serif>迷惑な男と、喜ばれる男の違い</Label>
  </AbsoluteFill>;
};

// 5001-5002 左右の対比。店のセンスも、高価なプレゼントも、違いではない
const E1: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5001', '「迷惑'), b = K('5001', '「実は'), s = K('5002', 'お店'), g = K('5002', '高価'), no = K('5002', 'ありません'), k = on(t, b), d = on(t, s - 0.2), mx = mix(230, 330, on(t, o, 1));
  return <AbsoluteFill><Svg>
    <rect width={960} height={1080} fill="#7a1220" /><rect x={960} width={960} height={1080} fill="#135a39" /><Snow t={t} n={70} k={0.5} /><rect y={844} width={1920} height={240} fill="#e6f1ea" opacity={0.3} />
    <Person t={t} who="m" x={mx} y={450} s={0.9} col={DULL} arm={0.9} lean={12} droop={on(t, a + 0.6)} /><Letter x={mx + 200} y={490} s={0.55} rot={5} /><Person t={t} who="w" x={760 + 50 * on(t, a)} y={450} s={0.9} look={on(t, a) > 0.5 ? 0.5 : -0.5} lean={6 * on(t, a)} />
    <g opacity={0.3 + 0.7 * k}><Person t={t} who="m" x={1230} y={450} s={0.9} col={GOLD} arm={0.8} />{(() => { const [x, y] = hand(1230, 450, 0.9, 0.8); return <Mini x={x + 14} y={y - 22} rot={12} />; })()}<Person t={t} who="w" x={1660} y={450} s={0.9} look={-0.5} arm={0.75 * k} surprise={io(t, b, b + 1.6, 0.2)} blush={k} /></g>
    <path d="M960 0V1080" stroke={C.gold} strokeWidth={8} />
    <rect width={1920} height={1080} fill="#020d08" opacity={0.72 * d} />
    <g transform={`translate(600,${470 + (1 - on(t, s)) * 60})`} opacity={on(t, s)}><rect x={-230} y={-190} width={460} height={400} rx={24} fill="#1d7a4a" stroke={C.gold} strokeWidth={6} /><ellipse cy={40} rx={130} ry={42} fill={PAPER} /><ellipse cy={36} rx={86} ry={26} fill="#d8cfbd" /><path d="M-176 -70V-20Q-176 6 -160 6V120M-160 -70V0M-144 -70V-20Q-144 6 -160 6M160 -74Q192 -40 176 20H160V120" fill="none" stroke={PAPER} strokeWidth={9} strokeLinecap="round" /><path d={`M-150 -110a150 150 0 0 1 300 0z`} fill="none" /><path d="M-40 20q40 -60 80 0z" fill="#b8692c" />{[-20, 14].map((q, i) => <path key={q} d={`M${q} -34q${8 * Math.sin(t * 3 + i)} -18 0 -34t0 -30`} fill="none" stroke={C.white} strokeWidth={6} opacity={0.6} strokeLinecap="round" />)}<Tx x={0} y={178} s={46}>お店選びのセンス</Tx></g>
    <g transform={`translate(1320,${470 + (1 - on(t, g)) * 60})`} opacity={on(t, g)}><rect x={-230} y={-190} width={460} height={400} rx={24} fill={C.red} stroke={C.gold} strokeWidth={6} /><rect x={-100} y={-40} width={200} height={140} rx={6} fill={PAPER} /><rect x={-116} y={-72} width={232} height={44} rx={6} fill="#fff" /><rect x={-18} y={-72} width={36} height={172} fill={C.green} /><path d="M0 -72C-60 -136 -88 -56 0 -72C88 -56 60 -136 0 -72z" fill={C.green} />{[[-150, -90], [150, -50], [140, 70]].map(([x, y], i) => <path key={i} d="M0 -26Q3 -3 26 0Q3 3 0 26Q-3 3 -26 0Q-3 -3 0 -26z" fill={C.cyan} transform={`translate(${x},${y}) scale(${0.7 + 0.4 * Math.sin(t * 3 + i * 2)})`} />)}<Tx x={0} y={178} s={46}>高価なプレゼント</Tx></g>
    <Cross x={600} y={432} r={118} w={30} t={t} at={no - 0.3} c={C.white} /><Cross x={1320} y={432} r={118} w={30} t={t} at={no} c={C.white} />
  </Svg><Foot from={870} />
    <Label t={t} at={a} until={s} x={60} y={150} w={840} size={100} serif color={C.white}>迷惑</Label><Label t={t} at={b} until={s} x={1020} y={150} w={840} size={100} serif color={C.cyan}>実は待ってた</Label>
    <Label t={t} at={s} y={140} size={68} serif>違いは、これではない</Label>
  </AbsoluteFill>;
};

// 5003-5005 長文は頭の上にのしかかり、2行はふわりと来て、相手が乗れる
const LONG = ['お疲れ様です。今年もあと少しですね。', 'この前お話ししていたことも気になっていたので、', 'もしよろしければ今日か明日、お仕事終わりにでも', '少しだけお食事かお茶をご一緒できませんでしょうか？', '急なお誘いで恐縮ですが、', 'ご予定があれば全く気にしないでくださいね'];
const E2: React.FC<P> = ({o}) => {
  const t = useT(o), pr = K('5003', '重たい'), b = L('5004'), ride = K('5004', '乗っかり'), end = L('5006'), tl = L('5005') - 0.25, x = -1920 * lin(t, b - 0.25, b + 0.45) ** 2 * (3 - 2 * lin(t, b - 0.25, b + 0.45));
  const q = on(t, pr, 0.8), ly = mix(-420, 120, out3(lin(t, o - 0.1, o + 0.7))) + 70 * q, fl = out3(lin(t, b + 0.7, b + 2)), up = on(t, ride, 0.9), by = mix(430, 660, fl) - 60 * up + Math.sin(t * 2.2) * 10, bx = mix(-90, 500, fl), jp = lin(t, ride - 0.35, ride + 0.25), wx = 1920 + mix(1560, 1010, jp);
  const wy = jp <= 0 ? 480 : mix(480, by - 12 - 0.8 * 440, jp) - Math.sin(jp * Math.PI) * 130;
  return <AbsoluteFill><div style={{position: 'absolute', left: x, top: 0, width: 3840, height: 1080}}>
    <div style={{position: 'absolute', left: 0, width: 1920, height: 1080}}><Bed c="r" /></div><div style={{position: 'absolute', left: 1920, width: 1920, height: 1080}}><Bed c="g" /></div>
    <svg width={3840} height={1080} style={{position: 'absolute'}}><Snow t={t} n={110} w={3840} k={0.5} /><rect y={850} width={3840} height={230} fill="#e6f1ea" opacity={0.3} />
      <g transform={`translate(960,850) scale(${1 + 0.1 * q},${1 - 0.22 * q})`}><Person t={t} who="w" x={0} y={-242} s={0.55} look={-0.5} droop={q} lean={-4 * q} /></g>
      <Person t={t} who="m" x={230} y={480} s={0.84} col={DULL} arm={0.9} lean={10} />
      <Tree t={t} x={1920 + 1760} y={860} s={1} /><Person t={t} who="m" x={1920 + 210} y={480} s={0.84} col={GOLD} arm={0.9} /></svg>
    <div style={{position: 'absolute', left: 470, top: ly, width: 1160, height: 400, borderRadius: 26, background: PAPER, boxShadow: '0 26px 60px rgba(0,0,0,.5)', padding: '26px 44px', boxSizing: 'border-box', fontFamily: F.sans, fontWeight: 700, fontSize: 40, lineHeight: 1.45, color: C.ink, whiteSpace: 'nowrap', transform: `rotate(${Math.sin(t * 9) * 0.5 * q}deg)`}}>{LONG.map((r) => <div key={r}>{r}</div>)}</div>
    <div style={{position: 'absolute', left: 1920 + bx, top: by, width: 940, height: 170, borderRadius: 46, background: '#8fe3ad', boxShadow: '0 20px 50px rgba(0,0,0,.45)', padding: '24px 44px', boxSizing: 'border-box', fontFamily: F.sans, fontWeight: 700, fontSize: 42, lineHeight: 1.45, color: C.ink, whiteSpace: 'nowrap', opacity: lin(fl, 0, 0.1), transform: `scale(${0.12 + 0.88 * fl}) rotate(${(1 - fl) * -10 + Math.sin(t * 1.8) * 0.8}deg)`}}><div>今日、街がカップルだらけで帰りづらいから、</div><div>ちょっと避難して乾杯しない？</div></div>
    <svg width={3840} height={1080} style={{position: 'absolute'}}><Person t={t} who="w" x={wx} y={wy} s={0.8} look={-0.5} arm={0.3 + 0.7 * up} blush={up} o={on(t, b, 0.4)} /></svg>
  </div><Foot from={880} />
    <Label t={t} at={ride + 0.3} until={tl} x={1120} y={150} w={740} size={56} serif color={C.cyan}>2行なら、ひょいと乗れる</Label>
    <Dim32 t={t} a={tl} b={end} k={0.8} /><Telop32 t={t} at={tl} until={end + 0.2} fx="drift" y={330} size={124} rows={[[['重い', true], ['長文か', false]], [['軽い', true], ['2行か', false]]]} />
  </AbsoluteFill>;
};

// 5006 何もしない道。24日、25日を通り過ぎて年が明け、「実は1人だった」と聞く
const Post: React.FC<{x: number; y: number; hi: 0 | 1}> = ({x, y, hi}) => <g transform={`translate(${x},${y})`}><rect x={-13} y={-700} width={26} height={700} fill="#6a4630" /><path d="M-300 -690H10V-600H-300L-345 -645z" fill={hi === 0 ? DULL : '#4a5a52'} /><path d="M-10 -590H300L345 -545L300 -500H-10z" fill={hi === 1 ? C.cyan : '#4a5a52'} /><Tx x={-150} y={-628} s={44} c={hi === 0 ? C.ink : C.white}>何もしない</Tx><Tx x={140} y={-529} s={44} c={hi === 1 ? C.ink : C.white}>2行だけ送る</Tx></g>;
const E3: React.FC<P> = ({o}) => {
  const t = useT(o), y = K('5006', '年を越して'), n = K('5006', '年明け'), s = K('5006', '「実は'), r = K('5006', '後悔'), k = lin(t, o + 0.4, s - 0.1), sc = 2500 * k ** 1.5, day = on(t, y, 1.4), wk = t < s - 0.1;
  return <AbsoluteFill><Svg><Town t={t} sx={sc * 0.5} ground={800} lit={1 - day} /><rect width={1920} height={800} fill="#b5404c" opacity={0.75 * day} />
    <g transform={`translate(${1500 + 2500 - sc},470)`}><NewYear k={on(t, n - 0.3, 1.2)} s={2.6} y={30} /></g><rect y={800} width={1920} height={280} fill="#e6f1ea" opacity={0.35} />
    <g transform={`translate(${-sc},0)`}><Post x={760} y={830} hi={0} />{[['24日', 1330], ['25日', 1760]].map(([w, x], i) => <g key={i} transform={`translate(${x},830)`}><rect x={-9} y={-520} width={18} height={520} fill="#6a4630" /><rect x={-105} y={-640} width={210} height={130} rx={14} fill={i ? '#1d7a4a' : C.red} stroke={C.white} strokeWidth={5} /><Tx x={0} y={-552} s={64}>{w}</Tx></g>)}</g>
    <Person t={t} who="m" x={mix(330, 560, k)} y={450} s={0.9} col={DULL} walk={wk ? 1 : 0} droop={0.35 + 0.65 * on(t, r - 0.4, 0.8)} lean={8 * on(t, r - 0.4, 0.8)} />
    <Person t={t} who="w" x={1400 + 2500 - sc} y={450} s={0.9} look={-0.5} talk={io(t, s, r - 0.3, 0.2)} arm={0.25} />
  </Svg><Foot from={880} />
    <Label t={t} at={n - 0.2} x={80} y={150} w={620} size={72} serif color={C.white}>そして、年明け</Label>
    <Bubble t={t} at={s} x={960} y={140} size={56} side="r" rows={['実は1人だったんだよね']} />
    <Bubble t={t} at={r - 0.2} x={150} y={262} size={42} think side="r" rows={['送っておけば……']} />
  </AbsoluteFill>;
};

// 5007 2行を投げた男。左の玉に当日の乾杯、右の玉に年明けの2人。両方を手に入れる
const E4: React.FC<P> = ({o}) => {
  const t = useT(o), th = K('5007', '軽く'), a = K('5007', '当日の'), b = K('5007', '年明け'), both = K('5007', '両方'), A = on(t, a, 0.7), B = on(t, b, 0.7), f = lin(t, th, a + 0.2), g = lin(t, th + 0.2, b + 0.2), z = on(t, both);
  const pl = (q: number, d: number) => q > 0 && q < 1 && <Plane x={960 + d * mix(90, 480, q)} y={mix(520, 430, q) - Math.sin(q * 3.14) * 150} rot={d > 0 ? mix(-50, 30, q) : 180 - mix(-50, 30, q)} />;
  return <AbsoluteFill><Bed c="r" /><Svg><Snow t={t} n={70} k={0.55} /><rect y={850} width={1920} height={230} fill="#e6f1ea" opacity={0.3} />
    <circle cx={960} cy={560} r={330 * z} fill={C.cyan} opacity={0.14} />
    <Orn t={t} x={390} y={430} r={280} c="#0f4a2f"><defs><clipPath id="e4a"><circle cx={390} cy={490} r={272} /></clipPath></defs><g transform="translate(0,-60)" clipPath="url(#e4a)"><rect x={100} y={200} width={600} height={600} fill="#ffcf7d" opacity={0.42 * A} /><g opacity={0.15 + 0.85 * A}><Tree t={t} x={390} y={700} s={0.72} lit={A} /><Person t={t} who="m" x={270} y={530} s={0.5} col={GOLD} arm={0.9 * A} /><Person t={t} who="w" x={510} y={530} s={0.5} look={-0.5} arm={0.9 * A} />{[[362, 556, 14], [418, 556, -14]].map(([x, y, r], i) => <path key={i} d="M-11 -26H11L7 14H-7zM0 14V32M-12 32H12" fill={C.cyan} stroke="#fff" strokeWidth={4} transform={`translate(${x},${y - 12}) rotate(${r + Math.sin(t * 4) * 4})`} />)}<rect x={100} y={750} width={600} height={60} fill="#1d7a4a" /></g></g></Orn>
    <Orn t={t} x={1530} y={430} r={280} c="#0f4a2f" ph={2}><defs><clipPath id="e4b"><circle cx={1530} cy={490} r={272} /></clipPath></defs><g transform="translate(0,-60)" clipPath="url(#e4b)"><rect x={1240} y={200} width={600} height={600} fill="#e58a7a" opacity={0.75 * B} /><g opacity={0.15 + 0.85 * B}><NewYear x={1530} y={500} s={1.7} k={B} /><rect x={1240} y={704} width={600} height={100} fill="#fbfdfb" /><Person t={t} who="m" x={1480} y={526} s={0.42} col={GOLD} walk={0.5} /><Person t={t} who="w" x={1580} y={526} s={0.42} walk={0.5} ph={1} /></g></g></Orn>
    <Person t={t} who="m" x={960} y={452} s={0.9} col={GOLD} arm={mix(t < th ? 0.4 : 1.3, 1.5, z)} surprise={io(t, both, both + 1.2, 0.2)} />
    {pl(f, -1)}{pl(g, 1)}
  </Svg><Foot from={880} />
    <Label t={t} at={a} x={110} y={738} w={560} size={52} color={C.cyan} serif>当日のチャンス</Label><Label t={t} at={b} x={1250} y={738} w={560} size={52} color={C.cyan} serif>年明けの希望</Label>
    <Label t={t} at={both} x={660} y={120} w={600} size={92} serif>両方</Label>
  </AbsoluteFill>;
};

// 5008 見上げるほど高く見えたハードルが、足首の高さまで下がる
const E5: React.FC<P> = ({o}) => {
  const t = useT(o), d = K('5008', 'ずっと'), k = back(lin(t, d - 0.5, d + 0.5)), h = mix(560, 78, Math.min(1.03, k)), go = lin(t, d + 0.5, L('5009') + 0.2), x = mix(520, 1420, go), jump = Math.max(0, 1 - Math.abs(x - 960) / 190), J = Math.sin(jump * Math.PI / 2) * 105;
  return <AbsoluteFill><Svg><Town t={t} ground={830} sx={300} />
    <Tree t={t} x={1690} y={850} s={1.1} />
    <Person t={t} who="m" x={x} y={450 - J} s={0.88} col={GOLD} walk={go > 0 && go < 1 ? 1 : 0} arm={0.3 + 0.5 * jump} look={0.5} lean={go > 0 ? 6 : -6} />
    <g><rect x={895} y={840 - h} width={18} height={h} fill={C.white} /><rect x={1007} y={840 - h} width={18} height={h} fill={C.white} />{[0, 1, 2, 3].map((i) => <rect key={i} x={870 + i * 45} y={840 - h - 4} width={45} height={40} fill={i % 2 ? C.white : C.red} />)}<rect x={850} y={836} width={220} height={14} rx={7} fill={C.white} /></g>
    <path d={`M790 ${280}V${Math.max(300, 800 - h)}m-24 -34l24 34l24 -34`} fill="none" stroke={C.cyan} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={io(t, d - 0.3, d + 1.2, 0.3)} />
  </Svg><Foot from={880} />
    <Label t={t} at={o + 0.2} until={d - 0.2} x={1060} y={225} w={560} size={56} color={C.white}>送るハードル</Label>
    <Telop32 t={t} at={d} until={L('5009') + 0.4} fx="snow" x={1050} w={850} y={205} size={76} rows={[[['こんなに', false], ['低くていい', true]]]} />
  </AbsoluteFill>;
};

// 5009 思い浮かべた相手へ。長文の前置きと敬語に線が入り、縮んで2行になる
const E6: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5009', '敬語'), c = K('5009', '半分'), s = K('5009', '短い'), kill = (i: number) => on(t, a + (i * (s - a - 0.5)) / 6, 0.4), g = out3(lin(t, s - 0.45, s + 0.35));
  return <AbsoluteFill><Bed c="g" /><Svg><Snow t={t} n={50} k={0.4} />
    <Person t={t} who="m" x={300} y={440} s={0.94} col={g > 0.5 ? GOLD : undefined} arm={0.75} nod={g * 6 * Math.max(0, Math.sin(t * 3))} />{(() => { const [x, y] = hand(300, 440, 0.94, 0.75); return <Mini x={x + 14} y={y - 22} rot={12} />; })()}
    <circle cx={440} cy={200} r={102} fill="#fbf6ea" opacity={0.95 * on(t, o + 0.4)} /><g opacity={on(t, o + 0.4)}><circle cx={388} cy={312} r={10} fill="#fbf6ea" /><Person t={t} who="w" x={436} y={258} s={0.88} body={false} col="#e8737c" /></g>
  </Svg>
    <div style={{position: 'absolute', left: 600, top: mix(170, 330, g), width: 1240, height: mix(600, 230, g), borderRadius: 34, background: g > 0.6 ? '#8fe3ad' : PAPER, boxShadow: '0 26px 60px rgba(0,0,0,.5)', overflow: 'hidden', fontFamily: F.sans, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>
      {LONG.map((r, i) => <div key={i} style={{position: 'absolute', left: 50, top: 42 + i * 88, fontSize: 43, lineHeight: 1.4, opacity: (1 - 0.55 * kill(i)) * (1 - lin(g, 0.05, 0.4)), transform: `translateX(${g * (i % 2 ? 300 : -300)}px)`}}>{r}<div style={{position: 'absolute', left: -8, top: 27, height: 9, width: `calc(${kill(i) * 100}% + ${kill(i) * 16}px)`, background: C.red, borderRadius: 5}} /></div>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontSize: 50, lineHeight: 1.5, opacity: lin(g, 0.6, 1)}}>今日ちょっと早めに終わりそうなんだけど、<br />帰りにコーヒーでも飲まない？</div>
    </div>
    <Foot from={880} />
    <Label t={t} at={a} until={s - 0.3} x={600} y={100} w={1240} size={46} color={C.white}>前置きと敬語を、<span style={{color: C.cyan}}>削る</span></Label>
    <Label t={t} at={s + 0.2} x={600} y={210} w={1240} size={64} serif color={C.cyan}>短いひとこと</Label>
    {t > c && <Label t={t} at={s + 0.6} x={600} y={620} w={1240} size={46} color={C.white}>頭に浮かんだ、あの人へ</Label>}
  </AbsoluteFill>;
};

// 5010-5011 雪の道に立つ3つの灯り。相手との距離を選ぶように行き来し、コメント欄へ
const E7: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('5010', '「送ろう'), d = K('5010', 'どのくらい'), c = L('5011'), ds: [string, string, number][] = [['冗談が通じる', '相手', 700], ['職場や学校の', '知り合い', 1130], ['まだ2人で出かけた', 'ことがない相手', 1580]];
  const p = lin(t, a, c) * 2, i = Math.min(1, Math.floor(p)), e = out3((p - i) * 1.5), wx = mix(ds[i][2], ds[i + 1][2], e), up = on(t, c, 0.6), txt = 'まだ2人で出かけたことがない、職場の人です', nn = Math.floor(lin(t, c + 0.4, E('5011') - 0.4) * txt.length);
  return <AbsoluteFill><Bed c="r" /><Svg><Snow t={t} n={70} k={0.55} /><rect y={800} width={1920} height={280} fill="#e6f1ea" opacity={0.3} />
    <Person t={t} who="m" x={230} y={440} s={0.84} arm={0.7} />{(() => { const [x, y] = hand(230, 440, 0.84, 0.7); return <Mini x={x + 14} y={y - 20} rot={12} s={0.9} />; })()}
    <path d={`M330 830H${wx}`} stroke={C.cyan} strokeWidth={8} strokeDasharray="4 20" strokeLinecap="round" strokeDashoffset={-t * 40} />
    {ds.map(([r1, r2, x], j) => { const k = on(t, o + 0.5 + j * 0.5), hot = Math.max(0, 1 - Math.abs(wx - x) / 200); return <g key={j} opacity={k}><rect x={x - 205} y={150} width={410} height={140} rx={20} fill={hot > 0.5 ? C.cyan : '#0f4a2f'} stroke={C.gold} strokeWidth={5} /><Tx x={x} y={208} s={42} c={hot > 0.5 ? C.ink : C.white}>{r1}</Tx><Tx x={x} y={262} s={42} c={hot > 0.5 ? C.ink : C.white}>{r2}</Tx><path d={`M${x} 290V340`} stroke={C.gold} strokeWidth={5} /><circle cx={x} cy={810} r={16} fill={C.cyan} opacity={0.4 + 0.6 * hot} /></g>; })}
    <Person t={t} who="w" x={wx} y={450} s={0.8} look={-0.5} walk={Math.abs(e - 0.5) < 0.49 ? 1 : 0} o={on(t, o + 0.2)} />
  </Svg><Foot from={880} />
    <div style={{position: 'absolute', left: 460, top: mix(980, 580, up), width: 1020, padding: '26px 40px 30px', boxSizing: 'border-box', borderRadius: 30, background: C.white, color: C.ink, fontFamily: F.sans, opacity: up, boxShadow: '0 24px 70px rgba(0,0,0,.6)'}}>
      <div style={{fontSize: 38, fontWeight: 900, color: C.red, marginBottom: 14}}>コメント欄</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}><svg width={76} height={76} viewBox="-38 -38 76 76"><circle r={38} fill={C.green} /><circle cy={-8} r={14} fill={C.white} /><path d="M-24 28Q-22 8 0 8T24 28z" fill={C.white} /></svg><div style={{flex: 1, height: 70, borderBottom: '4px solid #1d7a4a', fontSize: 38, fontWeight: 700, lineHeight: '70px', whiteSpace: 'nowrap'}}>{txt.slice(0, nn)}<span style={{color: C.red}}>|</span></div></div>
    </div>
  </AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: E0}, {from: '5001', comp: E1, in: 'wipe'}, {from: '5003', comp: E2}, {from: '5006', comp: E3}, {from: '5007', comp: E4, in: 'slide'}, {from: '5008', comp: E5}, {from: '5009', comp: E6, in: 'wipe'}, {from: '5010', comp: E7},
  {from: '5012', comp: FIXED.End, fixed: true},
];
