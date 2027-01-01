// 第2章（2001〜2023）丁寧すぎる誘い方が重い理由。時刻は clock(2) の L／E／K で台本の行と言葉から引く。下の小物は第4章でも使う
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter32';
import {C, Dim32, F, Label, P, Telop32, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, Foot, Person, Room, Snow, Svg, Talk, Town, Tree} from '../set';

const {L, E, K} = clock(2);
export const GR = '#8a978f', GO = C.cyan, PAPER = '#fbf6ea';
type Ch = {children?: React.ReactNode};
export const on = (t: number, a: number, d = 0.4) => out3(lin(t, a, a + d));
export const hexMix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
/** 落ちて少し弾む（0→1） */
export const drop = (t: number, a: number, d = 0.45) => { const k = lin(t, a, a + d); return t < a + d ? k * k : 1 - Math.abs(Math.sin((t - a - d) * 9)) * 0.06 * Math.exp(-(t - a - d) * 5); };
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; serif?: boolean} & Ch> = ({x, y, s = 40, c = C.white, o = 1, a = 'middle', serif, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o} letterSpacing={1}>{children}</text>;
/** 前へ出した手の先の位置（Person の arm と同じ計算） */
export const hand = (x: number, y: number, s: number, arm: number, dir = 1): [number, number] => { const r = (arm * 75 * Math.PI) / 180; return [x + dir * Math.sin(r) * 178 * s, y + 48 * s + Math.cos(r) * 178 * s]; };
/** 手に持つスマホ */
export const Mini: React.FC<{p: [number, number]; s?: number; rot?: number; on?: number}> = ({p, s = 1, rot = 8, on: g = 1}) => <g transform={`translate(${p[0]},${p[1]}) rotate(${rot}) scale(${s})`}><circle r={80} fill="#ffe7a8" opacity={0.18 * g} /><rect x={-22} y={-42} width={44} height={84} rx={9} fill="#0a2117" stroke="#fbf6ea" strokeWidth={4} /><rect x={-15} y={-32} width={30} height={62} rx={3} fill="#8fe3ad" opacity={0.25 + 0.75 * g} /></g>;
export const Cross: React.FC<{x: number; y: number; r?: number; t: number; at: number; w?: number; c?: string}> = ({x, y, r = 90, t, at, w = 20, c = C.rose}) => <g transform={`translate(${x},${y})`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round">{t >= at && <path d={`M${-r} ${-r}L${r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at, 0.3)} />}{t >= at + 0.18 && <path d={`M${r} ${-r}L${-r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at + 0.18, 0.3)} />}</g>;
export const Heart: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.rose, o = 1}) => <path d="M0 44C-78 -8 -44 -62 0 -28C44 -62 78 -8 0 44z" fill={c} opacity={o} transform={`translate(${x},${y}) scale(${s})`} />;
/** プレゼント箱。(x,y)＝底の中央。open 0〜1 でふたが上がる */
export const Gift: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; rb?: string; open?: number; rot?: number; o?: number} & Ch> = ({x, y, w = 200, h = 170, c = C.red, rb = C.cyan, open = 0, rot = 0, o = 1, children}) => <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
  {open > 0 && <path d={`M${-w / 2} ${-h}L${-w * 0.95} ${-h - 330}H${w * 0.95}L${w / 2} ${-h}z`} fill={GO} opacity={0.2 * open} />}
  <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={c} /><rect x={-w * 0.09} y={-h} width={w * 0.18} height={h} fill={rb} />
  <g transform={`translate(${open * w * 0.55},${-h - open * 90}) rotate(${open * 32})`}><rect x={-w / 2 - 10} y={-h * 0.2} width={w + 20} height={h * 0.24} rx={6} fill={c} style={{filter: 'brightness(1.18)'}} /><rect x={-w * 0.09} y={-h * 0.2} width={w * 0.18} height={h * 0.24} fill={rb} /><path d={`M0 ${-h * 0.2}C${-w * 0.42} ${-h * 0.62} ${-w * 0.4} ${-h * 0.05} 0 ${-h * 0.2}C${w * 0.42} ${-h * 0.62} ${w * 0.4} ${-h * 0.05} 0 ${-h * 0.2}z`} fill="none" stroke={rb} strokeWidth={w * 0.07} strokeLinejoin="round" /></g>
  {children}
</g>;
/** 封ろうつきの招待状。(x,y)＝中心 */
export const Env: React.FC<{x: number; y: number; w?: number; rot?: number; o?: number}> = ({x, y, w = 200, rot = 0, o = 1}) => { const h = w * 0.62; return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.025} fill={PAPER} stroke="#cdbb98" strokeWidth={w * 0.012} /><path d={`M${-w / 2} ${h / 2}L${-w * 0.1} 0M${w / 2} ${h / 2}L${w * 0.1} 0M${-w / 2} ${-h / 2}L0 ${h * 0.14}L${w / 2} ${-h / 2}`} fill="none" stroke="#cdbb98" strokeWidth={w * 0.014} /><rect x={-w * 0.03} y={-h / 2} width={w * 0.06} height={h} fill={C.green} opacity={0.85} /><circle cy={h * 0.1} r={w * 0.085} fill={C.red} /><path d="M0 44C-78 -8 -44 -62 0 -28C44 -62 78 -8 0 44z" fill="#ffd3d8" transform={`translate(0,${h * 0.115}) scale(${w * 0.00085})`} /></g>; };
/** 文字の行が並ぶ紙。(x,y)＝左上 */
export const Paper: React.FC<{x: number; y: number; w: number; h: number; k?: number; rot?: number; o?: number}> = ({x, y, w, h, k = 1, rot = 0, o = 1}) => { const n = Math.max(1, Math.floor((h - 20) / 34)); return <g transform={`rotate(${rot},${x + w / 2},${y + h / 2})`} opacity={o}><rect x={x} y={y} width={w} height={h} rx={8} fill={PAPER} stroke="#cdbb98" strokeWidth={3} />{Array.from({length: n}, (_, i) => <rect key={i} x={x + 22} y={y + h / 2 + (i - (n - 1) / 2) * 34 - 6} width={Math.max(0, (w - 44) * (i % 4 === 3 ? 0.6 : 1 - (i % 3) * 0.07) * lin(k, i / n, (i + 1) / n))} height={12} rx={6} fill="#6d7f74" />)}</g>; };
export const Crumple: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-30 -8L-18 -30L6 -26L28 -14L30 12L10 30L-20 26z" fill={PAPER} /><path d="M-18 -30L-4 -4L28 -14M-4 -4L-20 26M-4 -4L10 30" stroke="#b9ad96" strokeWidth={3} fill="none" /></g>;
export const Bouquet: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-52 -40L0 70L52 -40z" fill="#f3ece0" /><path d="M-14 38h28l-6 14h-16z" fill={C.gold} />{[[-38, -52], [0, -74], [38, -52], [-18, -34], [20, -34]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={25} fill={i % 2 ? '#ff5a6a' : '#d81f3d'} /><path d={`M${a - 10} ${b}q10-14 20 0q-10 14-20 0`} fill="none" stroke="#7d0f22" strokeWidth={4} /></g>)}</g>;
/** 日めくり。(x,y)＝中心、s=1 で 220×250 */
export const Cal: React.FC<{x: number; y: number; s?: number; top: string; day: string; sub?: string; c?: string; rot?: number; o?: number}> = ({x, y, s = 1, top, day, sub, c = C.red, rot = 0, o = 1}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-110} y={-125} width={220} height={250} rx={16} fill={PAPER} /><path d="M-110 -62V-109Q-110 -125 -94 -125H94Q110 -125 110 -109V-62z" fill={c} />{[-60, 60].map((q) => <rect key={q} x={q - 6} y={-142} width={12} height={34} rx={6} fill={C.gold} />)}<Tx x={0} y={-78} s={38}>{top}</Tx><Tx x={0} y={sub ? 50 : 72} s={day.length > 2 ? 50 : 112} c={C.ink}>{day}</Tx>{sub && <Tx x={0} y={104} s={38} c={c}>{sub}</Tx>}</g>;
/** 赤い夜の雪の丘 */
export const RedHill: React.FC<{t: number; sx?: number; ground?: number; moon?: [number, number]} & Ch> = ({t, sx = 0, ground = 800, moon = [1500, 230], children}) => <g><rect width={1920} height={1080} fill="#7d1423" /><circle cx={moon[0]} cy={moon[1] + 30} r={420} fill="#b5283a" opacity={0.35} /><circle cx={moon[0]} cy={moon[1]} r={74} fill="#fff1cf" opacity={0.92} />
  <path d={`M0 ${ground - 90}Q380 ${ground - 230} 820 ${ground - 80}T1920 ${ground - 150}V1080H0z`} fill="#5a0d19" />{[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = ((i * 330 - sx * 0.5) % 2310 + 2310) % 2310 - 160; return <Tree key={i} t={t + i} x={x} y={ground + 4} s={0.42 + (i % 3) * 0.12} lit={0.8} />; })}
  <path d={`M0 ${ground}Q480 ${ground - 26} 960 ${ground}T1920 ${ground}V1080H0z`} fill="#f1e4e0" opacity={0.9} /><Snow t={t} n={60} />{children}</g>;
/** 部屋の壁：縞の壁紙・ひいらぎの飾りひも・床。c＝'g' 緑／'r' 赤 */
export const Wall: React.FC<{t: number; c: 'g' | 'r'; floor?: number} & Ch> = ({t, c, floor = 840, children}) => { const r = c === 'r'; return <g><rect width={1920} height={1080} fill={r ? '#74111f' : '#0f3d29'} />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 170 + 30} width={70} height={floor} fill={r ? '#821a29' : '#134832'} />)}
  <path d="M-20 118Q230 190 480 122T980 122 1480 122 1980 122" fill="none" stroke={r ? '#1f6b47' : '#2b7d54'} strokeWidth={22} strokeLinecap="round" />{Array.from({length: 17}, (_, i) => <circle key={i} cx={30 + i * 116} cy={138 + (i % 4 === 1 ? 16 : i % 4 === 3 ? -8 : 4) + 14} r={11} fill={i % 2 ? C.cyan : r ? C.white : C.rose} opacity={0.65 + 0.35 * Math.sin(t * 2 + i)} />)}
  <rect y={floor} width={1920} height={1080 - floor} fill={r ? '#3a0a12' : '#07211a'} /><rect y={floor} width={1920} height={8} fill={C.gold} opacity={0.6} />{children}</g>; };
/** 読み上げに合わせて1文字ずつ増える行。rows は台本の文をそのまま区切ったもの */
export const typed = (t: number, k: (id: string, w: string) => number, id: string, end: number, rows: string[]) => { const at = rows.map((r) => k(id, r)); return rows.map((r, i) => r.slice(0, Math.floor(r.length * lin(t, at[i], (at[i + 1] ?? end) - 0.03) + 0.001))).filter((r) => r); };
/** 足もとを軸に縦につぶす */
export const Squash: React.FC<{x: number; y: number; q: number} & Ch> = ({x, y, q, children}) => <g transform={`translate(${x},${y}) scale(${1 + 0.26 * q},${1 - 0.42 * q}) translate(${-x},${-y})`}>{children}</g>;

const LONG = ['お疲れ様です。今年もあと少しですね。', 'この前お話ししていたことも', '気になっていたので、', 'もしよろしければ今日か明日、', 'お仕事終わりにでも少しだけ', 'お食事かお茶を', 'ご一緒できませんでしょうか？', '急なお誘いで恐縮ですが、', 'ご予定があれば全く', '気にしないでくださいね'];

// 扉：そりに積んだ招待状がどんどん大きくなり、女性のほうへ引かれていく
const S0: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap'), k = lin(t, a, a + 4.8), x = mix(760, 1330, k), w = mix(150, 500, out3(k)), G = 850, sag = 26 * k;
  return <AbsoluteFill><Svg><RedHill t={t} sx={k * 160} ground={G} />
    <path d={`M${x - 60} ${G - 130}L${x + 10} ${G - 160}`} stroke={C.gold} strokeWidth={7} />
    <g transform={`translate(${x - 60 - w / 2},${G + sag})`}><Env x={0} y={-44 - w * 0.31} w={w} rot={Math.sin(t * 4) * 1.4} /><path d={`M${-w / 2 - 20} -38H${w / 2 + 20}M${-w * 0.3} -38V-4M${w * 0.3} -38V-4M${-w / 2 - 30} -4H${w / 2 + 10}q44 0 34 -44`} fill="none" stroke="#5a3a28" strokeWidth={13} strokeLinecap="round" /></g>
    <Person t={t} who="m" x={x + 60} y={G - 280} s={0.64} walk={1} lean={mix(6, 24, k)} />
    <Person t={t} who="w" x={1720} y={G - 280} s={0.64} look={-0.5} lean={-12 * lin(t, a + 2, a + 4)} surprise={io(t, a + 2.6, a + 4.6)} />
    <rect y={G + 8} width={1920} height={240} fill="#f1e4e0" /></Svg><Foot from={870} />
    <Label t={t} at={a} x={110} y={120} w={800} size={56} align="left" color={GO}>第2章</Label>
    <Label t={t} at={a + 0.3} x={110} y={205} w={1300} size={76} align="left" serif>丁寧すぎる誘い方が</Label>
    <Label t={t} at={a + 0.7} x={110} y={315} w={1300} size={128} align="left" serif color={GO}>一番重い理由</Label>
  </AbsoluteFill>;
};

// 2001-2002 きれいな招待状につられて、2つ目の穴に落ちる
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), G = 800, f = K('2001', '落とし穴'), x = mix(470, 1010, lin(t, o, f)), fl = lin(t, f, f + 0.55), y = G - 312 + fl * fl * 400, tp = K('2002', '誘い方') + 0.5;
  const pit = (cx: number) => <g><ellipse cx={cx} cy={G + 46} rx={214} ry={58} fill="#e6f1ea" opacity={0.75} /><ellipse cx={cx} cy={G + 50} rx={194} ry={46} fill="#010a06" /></g>;
  const sign = (sx: number, s: string, hot: boolean) => <g transform={`translate(${sx},${G})`}><rect x={-8} y={-130} width={16} height={130} fill="#6b4630" /><rect x={-92} y={-210} width={184} height={92} rx={10} fill={hot ? C.red : '#3f5d4e'} stroke={PAPER} strokeWidth={5} /><Tx x={0} y={-147} s={44}>{s}</Tx></g>;
  return <AbsoluteFill><Svg><Town t={t} ground={G} />{pit(230)}{sign(470, '1つ目', false)}{pit(1030)}{sign(1370, '2つ目', true)}
    <clipPath id="p2pit"><path d={`M0 0H1920V${G + 50}H1224A194 46 0 0 1 836 ${G + 50}H0z`} /></clipPath>
    <path d="M1090 0V330" stroke={C.gold} strokeWidth={4} opacity={1 - fl} /><Env x={1090 - fl * 10} y={390 + fl * fl * 270} w={210} rot={Math.sin(t * 2) * 6} />
    <g clipPath="url(#p2pit)"><Person t={t} who="m" x={x} y={y} s={0.8} walk={fl > 0 ? 0 : 1} arm={on(t, f - 0.9, 0.6)} lean={fl * -8} surprise={fl >= 1 ? 0.8 * Math.sin(t * 6) : 0} /></g>
    {fl >= 1 && [0, 1, 2, 3, 4, 5, 6].map((i) => { const u = lin(t, f + 0.5, f + 1.4); return <circle key={i} cx={1030 + (i - 3) * (60 + u * 50)} cy={G - Math.sin(u * Math.PI) * (90 + (i % 3) * 40)} r={14} fill="#fff" opacity={0.9 * (1 - u)} />; })}
  </Svg><Foot from={880} /><Dim32 t={t} a={tp} b={E('2002') + 0.55} k={0.76} />
    <Telop32 t={t} at={tp} until={E('2002') + 0.55} fx="bell" rows={[[['誘い方が', false]], [['丁寧すぎる', true]]]} size={120} y={350} />
  </AbsoluteFill>;
};

// 2003-2004 部屋で打つ男 → 全文がスマホいっぱいに。文が届くたび女性の頭に紙が積まれ、つぶれていく
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), z = out3(lin(t, L('2004') - 0.7, L('2004') + 0.1)), p = hand(760, 480, 0.82, 0.7);
  const at = ['お疲れ様', 'この前', 'もしよろ', 'お食事か', '急な', 'ご予定'].map((w) => K('2004', w)), W = [280, 340, 410, 470, 530, 580], n = at.reduce((s, a) => s + on(t, a + 0.5, 0.5), 0), q = n / 6, top = 900 - 432 * (1 - 0.42 * q);
  return <AbsoluteFill><Svg><Room t={t} who="m" sofaX={1180}><Tree t={t} x={1010} y={840} s={0.001} /><Person t={t} who="m" x={760} y={480} s={0.82} arm={0.7} droop={0.6} nod={5 * Math.sin(t * 3)} /><Mini p={p} s={1.1} /></Room></Svg>
    {z < 1 && <Bubble t={t} at={o + 0.5} x={860} y={220} rows={['お疲れ様です……']} size={48} think />}
    <AbsoluteFill style={{opacity: z}}><Svg><Wall t={t} c="r" floor={896} />
      <g transform={`translate(${q > 0.7 ? Math.sin(t * 24) * 2.5 * q : 0},0)`}><Squash x={1510} y={900} q={q}><Person t={t} who="w" x={1510} y={570} s={0.75} look={-0.5} droop={q * 0.8} surprise={io(t, at[0] + 0.4, at[0] + 1)} /></Squash>
        {at.map((a, i) => { const y0 = top - 58 * (i + 1); return t >= a && <Paper key={i} x={1510 - W[i] / 2 + (i % 2 ? 12 : -12)} y={mix(-120, y0, drop(t, a + 0.05, 0.5))} w={W[i]} h={56} rot={(i % 2 ? 1.6 : -1.6) + Math.sin(t * 3 + i) * 0.8} />; })}</g></Svg><Foot from={890} /></AbsoluteFill>
    <div style={{position: 'absolute', inset: 0, opacity: lin(z, 0, 0.3), transformOrigin: `${p[0]}px ${p[1]}px`, transform: `scale(${mix(0.08, 1, z)})`}}><Talk t={t} x={80} y={105} w={1010} h={832} name="気になる女性" size={46} clockText="17:30" msgs={[{at: L('2004'), me: true, rows: typed(t, K, '2004', E('2004') - 0.2, LONG)}]} /></div>
  </AbsoluteFill>;
};

// 2005-2006 左：会社なら花丸。右：同じ文が届いた女性は後ずさり
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('2005', '100点'), b = L('2006') + 0.9, tp = K('2006', 'かなり'), fly = lin(t, L('2006') + 0.2, b), back = on(t, b, 1);
  return <AbsoluteFill><Svg><Wall t={t} c="g" /><clipPath id="p2h"><rect x={960} width={960} height={1080} /></clipPath>
    <Paper x={300} y={190} w={400} h={540} /><rect x={270} y={732} width={560} height={26} rx={8} fill="#7a5236" /><rect x={300} y={758} width={24} height={90} fill="#5a3a28" /><rect x={780} y={758} width={24} height={90} fill="#5a3a28" />
    <g transform="translate(500,430) rotate(-10)" opacity={t >= m ? 1 : 0}><path d="M-20 0C-20 -30 34 -30 34 6C34 54 -62 54 -62 0C-62 -76 84 -80 84 6C84 100 -112 104 -118 0C-120 -60 -80 -110 -20 -122" fill="none" stroke={C.red} strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, m, m + 0.6)} /></g><g opacity={on(t, m + 0.4)}><rect x={322} y={596} width={356} height={118} fill={PAPER} /><Tx x={500} y={694} s={104} c={C.red}>100点</Tx></g>
    <Person t={t} who="m" x={810} y={460} s={0.86} look={-0.5} arm={0.9 * io(t, m - 0.3, m + 1)} nod={10 * Math.abs(Math.sin(t * 4)) * lin(t, m + 0.6, m + 1)} />
    <g clipPath="url(#p2h)"><Wall t={t} c="r" /><Tree t={t} x={1790} y={842} s={1.15} /><Person t={t} who="w" x={mix(1360, 1590, back)} y={460} s={0.86} look={-0.5} lean={-16 * back} walk={back > 0 && back < 1 ? 1 : 0} surprise={io(t, b, b + 0.8)} arm={0.2 + 0.7 * back} dim={t < L('2006') ? 0.6 : 0} /></g>
    <rect x={954} width={12} height={1080} fill={C.gold} /><Env x={mix(500, 1220, fly)} y={460 - Math.sin(fly * Math.PI) * 310} w={mix(150, 330, fly)} rot={fly * 354} o={fly > 0 ? 1 : 0} />
  </Svg><Foot from={860} /><Label t={t} at={o + 0.2} until={tp - 0.2} x={300} y={850} w={400} size={44}>ビジネスメール</Label><Label t={t} at={L('2006')} until={tp - 0.1} x={1000} y={850} w={880} size={44}>クリスマス直前の女性</Label>
    <Dim32 t={t} a={tp + 0.6} b={E('2006') + 0.5} k={0.84} /><Telop32 t={t} at={tp + 0.6} until={E('2006') + 0.5} fx="sink" rows={[[['かなりの確率で', false]], [['引かれる', true]]]} size={126} y={340} />
  </AbsoluteFill>;
};

// 2007-2008 ツリーの下に「理由」の箱が2つ
const S4: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('2008') - 0.6, w = (i: number) => Math.sin(t * 8 + i) * 5 * lin(t, a + 0.8, a + 1.4);
  return <AbsoluteFill><Svg><Wall t={t} c="g" /><Tree t={t} x={960} y={860} s={1.6} lit={0.35 + 0.65 * on(t, a)} />
    {[0, 1].map((i) => <g key={i} transform={`translate(0,${(1 - drop(t, a + i * 0.35)) * -1000})`}><Gift x={i ? 1460 : 460} y={845} w={420} h={330} c={i ? PAPER : C.red} rb={i ? C.red : GO} rot={w(i * 2)} /><rect x={(i ? 1460 : 460) - 145} y={660} width={290} height={110} rx={14} fill={C.greenDk} stroke={GO} strokeWidth={5} /><Tx x={i ? 1460 : 460} y={738} s={66}>理由{i + 1}</Tx></g>)}
  </Svg><Foot from={870} /></AbsoluteFill>;
};

// 2009 文面の向こうに、スマホの前で練りに練る男が透けて見える
const S5: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2009', 'スマホ'), k = lin(t, a, a + 1.2), s = lin(t, o, E('2009')), X = 480, Y = 115, W = 900, H = 800;
  return <AbsoluteFill><Svg><Wall t={t} c="r" /><clipPath id="p2s"><rect x={X + 14} y={Y + 14} width={W - 28} height={H - 28} rx={44} /></clipPath>
    <rect x={X} y={Y} width={W} height={H} rx={58} fill="#0a2117" stroke="#fbf6ea" strokeWidth={10} />
    <g clipPath="url(#p2s)"><rect x={X} y={Y} width={W} height={H} fill="#135238" /><circle cx={X + 660} cy={Y + 180} r={300} fill="#ffb65a" opacity={0.18 * k} />
      <g transform={`translate(${X + 660},${Y + 175})`} opacity={k}><circle r={86} fill={PAPER} stroke={C.gold} strokeWidth={9} /><path d="M0 0V-58" stroke={C.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 260})`} /><path d="M0 0V-38" stroke={C.red} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 44})`} /></g>
      <g opacity={k}><Person t={t} who="m" x={X + 330} y={Y + 300} s={0.98} arm={0.72} droop={1} lean={12} nod={8 * Math.sin(t * 9)} /><Mini p={hand(X + 365, Y + 300, 0.98, 0.72)} s={1.5} />
        <rect x={X + 460} y={Y + 590} width={420} height={24} fill="#8a5c3c" /><rect x={X + 800} y={Y + 610} width={26} height={200} fill="#6b4630" />
        {Array.from({length: 13}, (_, i) => { const at = a + 0.3 + i * 0.27, u = lin(t, at, at + 0.4); return u > 0 && <Crumple key={i} x={X + 540 + ((i * 97) % 330) * (i < 6 ? 0.85 : 1) - (1 - u) * 120} y={mix(Y + 420, i < 6 ? Y + 566 - (i % 2) * 40 : Y + 745 - (i % 3) * 34, u * u)} rot={i * 50 + u * 200} s={0.95} />; })}</g>
      <g opacity={mix(1, 0.16, k)}><Paper x={X + 70} y={Y + 70} w={W - 140} h={H - 150} /></g></g>
    <Person t={t} who="w" x={1640} y={460} s={0.86} look={-0.5} arm={0.75 * on(t, K('2009', '透けて'))} lean={5 * lin(s, 0.3, 1)} surprise={io(t, K('2009', '透けて'), E('2009'))} />
    <Tree t={t} x={230} y={842} s={1.2} /></Svg><Foot from={880} /></AbsoluteFill>;
};

// 2010 文面を4つに分けて、札をつけていく
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), R: [string, string, string][] = [['丁寧な前置き', 'お疲れ様です。今年もあと少しですね。', '丁寧な前置き'], ['もっともらしい', '気になっていたので、', 'もっともらしい理由づけ'], ['敬語', 'ご一緒できませんでしょうか？', '敬語のオンパレード'], ['最後の', '全く気にしないでくださいね', '最後の気遣い']], q = R.reduce((s, r) => s + on(t, K('2010', r[0]) + 0.3), 0) / 4;
  return <AbsoluteFill><Svg><Wall t={t} c="g" floor={900} />{R.map(([w, s, tag], i) => { const a = i ? K('2010', w) : o + 0.1, k = on(t, a, 0.5), g = on(t, a + 0.25, 0.5), y = 165 + i * 185; return <g key={i}>
      <g opacity={k} transform={`translate(${(1 - k) * -500},0) rotate(${Math.sin(t * 1.4 + i) * 0.5},500,${y})`}><rect x={90} y={y} width={820} height={140} rx={18} fill={PAPER} /><Tx x={122} y={y + 85} s={41} c={C.ink} a="start">{s}</Tx></g>
      <g opacity={g} transform={`translate(${(1 - g) * 260},0) rotate(${Math.sin(t * 2 + i) * 1},900,${y + 70})`}><path d={`M925 ${y + 70}L985 ${y + 8}H1545V${y + 132}H985z`} fill={C.red} stroke={GO} strokeWidth={5} /><circle cx={975} cy={y + 70} r={11} fill="#0f3d29" stroke={GO} strokeWidth={4} /><Tx x={1272} y={y + 87} s={46}>{tag}</Tx></g></g>; })}
    <Squash x={1720} y={900} q={q * 0.6}><Person t={t} who="w" x={1720} y={560} s={0.77} look={-0.5} droop={q} lean={-10 * q} /></Squash></Svg><Foot from={905} /></AbsoluteFill>;
};

// 2011 部屋で受け取った女性。花束を抱えた男が頭の中でどんどん迫ってきて、身構える
const S7: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2011', 'あ、この人'), b = K('2011', '行くって'), g = K('2011', '身構え'), k = mix(0.42, 0.96, lin(t, a, g + 0.4)), bk = on(t, g - 0.2, 0.6), p = hand(1180, 470, 0.84, 0.5, -1);
  const mx = 370, my = 842 - 440 * k, h = hand(mx, my, k, 0.95);
  return <AbsoluteFill><Svg><Room t={t} who="w" sofaX={1230}>
    <g opacity={0.92 * on(t, a)}><circle cx={mx + 60} cy={my + 60 * k} r={420 * k} fill="#1c070b" opacity={0.45} style={{filter: 'blur(40px)'}} /><Person t={t} who="m" x={mx} y={my} s={k} col={GR} arm={0.95} walk={0.6} lean={8} />{[[-60, -40], [0, 0], [60, -46]].slice(0, t > b ? 3 : 1).map(([x, y], i) => <Bouquet key={i} x={h[0] + (t > b ? x : 20) * k + 20} y={h[1] + y * k} s={1.35 * k} rot={14 + x * 0.3} />)}</g>
    <g transform={`translate(${bk * 60},0)`}><Person t={t} who="w" x={1180} y={470} s={0.84} look={-0.5} arm={0.5 + 0.5 * bk} lean={-15 * bk} surprise={io(t, g, g + 1)} />{bk < 0.5 && <Mini p={p} />}</g></Room></Svg><Foot from={860} />
    <Bubble t={t} at={o + 0.5} until={a} x={990} y={200} rows={['文章が長い……']} size={46} think />
    <Bubble t={t} at={a} until={b} x={860} y={120} rows={['あ、この人、かなり本気で', '口説きにきてるな']} size={50} think />
    <Bubble t={t} at={b} x={800} y={120} rows={['行くって答えたら、', 'めちゃくちゃ期待させちゃうな']} size={50} think />
  </AbsoluteFill>;
};

// 2012 普段の日の小さな封筒 → 24日・25日には巨大な招待状が落ちてくる
const S8: React.FC<P> = ({o}) => {
  const t = useT(o), d = K('2012', '24日'), h = K('2012', 'この重さ'), r = K('2012', '返事'), G = 800, f = on(t, d, 0.6), q = lin(t, h + 0.4, h + 0.7) * (0.9 + 0.1 * Math.sin(t * 12)), top = G - 497 * (1 - 0.42 * q), sm = 1 - lin(t, d - 0.3, d);
  return <AbsoluteFill><Svg><Town t={t} ground={G} /><g transform={`translate(0,${f * f * -40})`}><Cal x={330 - f * 6} y={480} s={1.25} top="12月" day="24" sub="木曜" rot={-f * 9} o={1} /></g>
    {f < 1 && <Cal x={330} y={480 + f * 260} s={1.25} top="カレンダー" day="普段の日" c={C.green} rot={f * -30} o={1 - f} />}{f > 0 && <Cal x={330 + 300 * f} y={480} s={1.25} top="12月" day="25" sub="金曜" rot={5} o={f} />}
    <Squash x={1280} y={G} q={q}><Person t={t} who="w" x={1280} y={G - 387} s={0.88} look={-0.5} droop={q} /></Squash><g opacity={sm}><Env x={1130} y={530 + Math.sin(t * 2.2) * 24} w={130} rot={-8 + Math.sin(t * 1.6) * 6} /></g>
    {t >= h && <Env x={1280} y={mix(-260, top - 196, drop(t, h, 0.4))} w={640} rot={Math.sin(t * 5) * 1.2} />}
    {[0, 1, 2, 3, 4, 5].map((i) => { const u = lin(t, h + 0.4, h + 1.2); return u > 0 && u < 1 && <circle key={i} cx={1280 + (i < 3 ? -1 : 1) * (140 + (i % 3) * 60 + u * 130)} cy={G - Math.sin(u * 3.1) * 90} r={16} fill="#fff" opacity={1 - u} />; })}
  </Svg><Foot from={870} /><Dim32 t={t} a={r} b={E('2012') + 0.45} k={0.86} /><Telop32 t={t} at={r} until={E('2012') + 0.45} fx="snow" rows={[[['返事をするだけで', false]], [['疲れる', true]]]} size={122} y={340} /></AbsoluteFill>;
};

// 2013 近づいていた2人が、名刺を差し出す他人行儀な2人に戻る
const S9: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2013', '一気に') - 0.3, k = on(t, a, 0.8), mx = mix(800, 600, k), wx = mix(1110, 1320, k), y = 455, s = 0.88, m = hand(mx, y, s, 0.8 * k), w = hand(wx, y, s, 0.8 * k, -1);
  return <AbsoluteFill><Svg><Wall t={t} c="r" /><Tree t={t} x={170} y={842} s={1.1} lit={1 - 0.8 * k} /><Tree t={t} x={1750} y={842} s={1.1} lit={1 - 0.8 * k} />
    <circle cx={955} cy={430} r={300} fill="#ffb65a" opacity={0.25 * (1 - k)} style={{filter: 'blur(30px)'}} /><Heart x={955} y={330} s={(0.9 + 0.08 * Math.sin(t * 5)) * (1 - k)} c="#ffb0b6" />
    <Person t={t} who="m" x={mx} y={y} s={s} arm={0.8 * k} lean={26 * k * (0.8 + 0.2 * Math.sin(t * 2.4))} col={hexMix('#d9efe1', GR, k)} walk={k > 0 && k < 1 ? 1 : 0} /><Person t={t} who="w" x={wx} y={y} s={s} look={-0.5} arm={0.8 * k} lean={20 * k * (0.8 + 0.2 * Math.sin(t * 2.4 + 1))} />
    {[m, w].map(([x, yy], i) => <g key={i} opacity={k} transform={`translate(${x + (i ? -72 : 72)},${yy + 44}) rotate(${i ? 4 : -4})`}><rect x={-62} y={-38} width={124} height={76} rx={5} fill={PAPER} /><rect x={-46} y={-20} width={46} height={10} fill="#6d7f74" /><rect x={-46} y={2} width={86} height={14} fill={C.ink} /></g>)}
  </Svg><Foot from={860} /><Label t={t} at={K('2013', 'ただの')} y={165} size={70} serif>ただの礼儀正しい知り合い</Label></AbsoluteFill>;
};

// 2014 店の入口。書類を読み上げる男ではなく、気楽に手を振る男のほうへ女性が動く
const S10: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2014', 'ちょっと行って'), b = K('2014', '正論'), c = K('2014', 'ちょっとした'), G = 810, y = G - 379, s = 0.86, mv = lin(t, c, c + 1.6), wx = mix(880, 1240, out3(mv)), l = on(t, b), r = on(t, c);
  return <AbsoluteFill><Svg><Town t={t} ground={G} /><g><rect x={1290} y={300} width={520} height={G - 300} rx={14} fill="#7a1220" /><path d={`M1270 300H1830L1800 400H1300z`} fill={C.red} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${1300 + i * 140} 300h70l-6 100h-60z`} fill={PAPER} />)}<rect x={1450} y={440} width={210} height={G - 440} rx={10} fill="#ffcf7d" opacity={0.45 + 0.5 * r} /></g>
    <path d={`M1450 ${G}L1200 900H1800L1660 ${G}z`} fill="#ffcf7d" opacity={0.35 * r} />
    <Person t={t} who="m" x={380} y={y} s={s} col={GR} arm={0.75} talk={io(t, b, c)} nod={8 * Math.sin(t * 5) * io(t, b, c)} dim={1 - l * (1 - 0.5 * r)} /><Paper x={hand(380, y, s, 0.75)[0] - 30} y={y - 40} w={170} h={330} k={0.3 + 0.7 * lin(t, b, c)} rot={6} />
    <Person t={t} who="m" x={1570} y={y} s={s} col={GO} look={-0.5} arm={r * (0.9 + 0.3 * Math.sin(t * 6))} surprise={r * Math.abs(Math.sin(t * 4))} dim={1 - r} />
    <Person t={t} who="w" x={wx} y={y} s={s} look={t < b ? 0.5 : t < c ? -0.5 : 0.5} walk={mv > 0 && mv < 1 ? 1 : 0} blush={r} lean={io(t, b, c) * -7} />{r > 0 && <Heart x={wx + 10} y={y - 180 - Math.sin(t * 3) * 10} s={0.8 * r} c="#ff6b78" />}
  </Svg><Foot from={860} /><Bubble t={t} at={a} until={b} x={700} y={150} rows={['ちょっと行ってみようかな']} size={48} think />
    <Label t={t} at={b} x={110} y={205} w={620} size={56} color={t > c ? C.gray : C.white}>正論・礼儀正しさ</Label><Label t={t} at={c} x={1240} y={205} w={620} size={62} color={GO}>ノリ・気楽さ</Label></AbsoluteFill>;
};

// 2015 縮まっていた2人の間に長い文面が伸び、男が仕事机まで押し戻される
const S11: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('2015', '一瞬で') - 0.5, G = 800, s = 0.86, y = G - 378, k = lin(t, b, b + 0.8), mx = mix(mix(520, 1210, out3(lin(t, o, b - 0.2))), 420, k * k * (3 - 2 * k)), wx = 1500, dx = wx - mx;
  return <AbsoluteFill><Svg><RedHill t={t} ground={G} moon={[900, 210]} />
    <g><rect x={60} y={G - 160} width={260} height={18} fill="#8a5c3c" /><rect x={80} y={G - 144} width={18} height={150} fill="#6b4630" /><rect x={284} y={G - 144} width={18} height={150} fill="#6b4630" /><rect x={100} y={G - 270} width={150} height={96} rx={8} fill="#0a2117" stroke={PAPER} strokeWidth={6} /><rect x={165} y={G - 174} width={20} height={16} fill={PAPER} /></g>
    <path d={`M${mx} ${y + 130}Q${mx + dx / 2} ${y + 130 + 60 + (980 - dx) * 0.08} ${wx} ${y + 130}`} fill="none" stroke={C.green} strokeWidth={6} />{Array.from({length: 9}, (_, i) => { const u = (i + 0.5) / 9; return <circle key={i} cx={mx + dx * u} cy={y + 130 + 2 * u * (1 - u) * (60 + (980 - dx) * 0.08) + 8} r={11} fill={k > 0.5 ? '#6d5a55' : i % 2 ? GO : C.white} />; })}
    {k > 0 && <Paper x={mx + 75} y={y + 40} w={Math.max(60, dx - 150)} h={150} />}
    <Person t={t} who="m" x={mx} y={y} s={s} walk={t < b - 0.2 || (k > 0 && k < 1) ? 1 : 0} lean={-14 * io(t, b, b + 1.2)} arm={0.5 * k} col={hexMix('#d9efe1', '#8a978f', k)} /><Person t={t} who="w" x={wx} y={y} s={s} look={-0.5} droop={k} surprise={io(t, b, b + 0.7)} />
    {k === 0 && <Heart x={mx + dx / 2} y={y - 40} s={0.4 + 0.6 * lin(t, o + 1, b)} c="#ff8f98" />}
  </Svg><Foot from={860} /><Dim32 t={t} a={b + 1.5} b={E('2015') + 0.5} k={0.88} /><Telop32 t={t} at={b + 1.5} until={E('2015') + 0.5} fx="drift" rows={[[['一瞬で', false]], [['仕事相手の距離', true]]]} size={122} y={340} /></AbsoluteFill>;
};

// 2016-2017 仕事帰りの街。カップルとすれ違いながら1人で歩く女性
const S12: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2017', 'なんか'), G = 810, sx = (t - o) * 105, dr = 760 - (t - o) * 150;
  return <AbsoluteFill><Svg><Town t={t} sx={sx} ground={G} />
    <g transform={`translate(${dr},0)`}><rect x={-260} y={250} width={520} height={G - 250} fill="#184b34" /><rect x={-276} y={236} width={552} height={18} fill="#f2f7f3" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-220 + (i % 3) * 160} y={300 + Math.floor(i / 3) * 110} width={110} height={70} fill="#ffcf7d" opacity={i % 2 ? 0.25 : 0.8} />)}<rect x={-85} y={550} width={170} height={G - 550} fill="#ffe2a0" /></g>
    {[0, 1, 2, 3].map((i) => { const x = 2100 + i * 520 - (t - o) * (270 + (i % 2) * 40); return <g key={i} opacity={0.9}><Person t={t} who="m" x={x} y={G - 290} s={0.64} look={-0.5} walk={1} ph={i} arm={0.3} /><Person t={t} who="w" x={x + 88} y={G - 282} s={0.62} look={-0.5} walk={1} ph={i + 1} />{i % 2 === 0 ? <Heart x={x + 44} y={G - 430} s={0.45} c="#ff6b78" /> : <Gift x={x - 50} y={G - 90} w={60} h={50} />}</g>; })}
    <Person t={t} who="w" x={820} y={G - 400} s={0.92} walk={0.7} droop={0.35 + 0.4 * lin(t, a, a + 1)} />
    <g transform={`translate(${800 - 40},${G - 210})`}><path d="M0 0q0 -34 22 -34t22 34" fill="none" stroke="#7a1220" strokeWidth={8} /><rect x={-14} width={72} height={58} rx={8} fill={C.red} /></g>
  </Svg><Foot from={870} /><Bubble t={t} at={a} x={945} y={120} rows={['なんかこのまま', '1人で帰るのもな…']} size={54} think /></AbsoluteFill>;
};

// 2018-2020 長文の招待状と、短い一言。女性の指がどちらへ動くか
const S13: React.FC<P> = ({o}) => {
  const t = useT(o), b = L('2019'), d = K('2020', 'どっち'), g = K('2020', '指が'), k = lin(t, g - 0.6, g + 0.4), e = k * k * (3 - 2 * k), fx = mix(1600, 1410, e) + Math.abs(Math.sin(Math.max(0, t - g - 0.4) * 6)) * 14, fy = mix(640, 800, e);
  const rows = ['今日、街がカップルだらけで', '帰りづらいから、', 'ちょっと避難して', '乾杯しない？'];
  return <AbsoluteFill><Svg><RedHill t={t} moon={[400, 420]} /><circle cx={1690} cy={560} r={260} fill="#ffb65a" opacity={0.16 * e} /><Person t={t} who="w" x={1690} y={440} s={0.84} look={-0.5} arm={0.45} lean={4 * lin(t, b, b + 1)} blush={e} surprise={io(t, b, b + 0.7)} droop={0.6 * (1 - lin(t, b, b + 0.8))} /><Mini p={hand(1690, 440, 0.84, 0.45, -1)} /></Svg><Foot from={870} />
    <div style={{position: 'absolute', inset: 0, filter: `brightness(${1 - 0.5 * lin(t, b, b + 0.5) + (t > d - 0.4 ? 0.3 * (1 - e) : 0)})`, transform: `translateY(${10 * e}px)`}}><Talk t={t} x={80} y={120} w={620} h={790} name="男性A" size={28} clockText="18:40" msgs={[{at: L('2018') + 0.2, rows: LONG}]} /></div>
    <Talk t={t} x={760} y={120} w={730} h={790} name="男性B" size={46} clockText="18:40" rot={0} o={0.45 + 0.55 * on(t, b - 0.4)} msgs={[{at: b, rows: typed(t, K, '2019', E('2019') - 0.3, rows)}]} />
    <Bubble t={t} at={K('2020', 'あ、')} x={1540} y={130} rows={['あ、ちょっと', '行こうかな']} size={46} think />
    {t > d && <Svg><g opacity={on(t, d)} transform={`translate(${fx},${fy}) rotate(-66)`}><path d="M-24 0V-92Q-24 -118 0 -118T24 -92V-20Q92 -20 92 34V130H-46Q-78 60 -24 0z" fill="#ffc4c0" stroke="#7a1220" strokeWidth={5} /></g></Svg>}<Foot from={930} /></AbsoluteFill>;
};

// 2021-2022 天びん：重い招待状は沈み、軽い一言が女性の手に届く。礼儀正しさには×
const S14: React.FC<P> = ({o}) => {
  const t = useT(o), a = o + 0.3, k = out3(lin(t, a, a + 1.1)), an = -13 * k + Math.sin(t * 2.2) * 0.8, r = (an * Math.PI) / 180, R = 470, cx = 860, cy = 270, lx = cx - Math.cos(r) * R, ly = cy - Math.sin(r) * R, rx = cx + Math.cos(r) * R, ry = cy + Math.sin(r) * R, x = K('2022', '完璧な'), z = on(t, K('2022', 'ありません'), 0.5);
  const pan = (px: number, py: number, ch: React.ReactNode) => <g transform={`translate(${px},${py})`}><path d="M0 0L-150 300M0 0L150 300" stroke={C.gold} strokeWidth={5} /><path d="M-175 300H175Q150 350 0 352T-175 300z" fill={C.gold} />{ch}</g>;
  return <AbsoluteFill><Svg><Wall t={t} c="g" /><rect x={cx - 13} y={cy} width={26} height={580} fill={C.gold} /><path d={`M${cx - 130} 850h260l-40 -40h-180z`} fill={C.gold} />
    <g transform={`rotate(${an},${cx},${cy})`}><rect x={cx - R} y={cy - 11} width={R * 2} height={22} rx={11} fill={C.gold} /></g><circle cx={cx} cy={cy} r={30} fill={C.red} stroke={GO} strokeWidth={6} />
    {pan(lx, ly, <g opacity={1 - 0.35 * z}><Paper x={-110} y={62} w={220} h={236} /><Env x={0} y={228} w={226} rot={-4} /></g>)}
    {pan(rx, ry, <g transform={`translate(0,${-14 - Math.sin(t * 3) * 8})`}><circle cy={240} r={150} fill={GO} opacity={0.25 * k} /><rect x={-128} y={196} width={256} height={92} rx={24} fill={GO} /><path d="M-60 284l-24 34l52 -34z" fill={GO} /><Tx x={0} y={256} s={38} c={C.ink}>乾杯しない？</Tx></g>)}
    <Person t={t} who="w" x={1640} y={455} s={0.88} look={-0.5} arm={1.1 * on(t, a + 0.5, 0.7)} lean={7 * k} blush={k} surprise={io(t, a + 0.8, a + 2)} /><Heart x={1640} y={270 - Math.sin(t * 3) * 10} s={0.8 * on(t, a + 1)} c="#ff6b78" />
    <Cross x={lx} y={ly + 180} r={150} t={t} at={K('2022', 'ありません')} w={30} c={C.key} />
  </Svg><Foot from={870} /><Label t={t} at={x} x={90} y={175} w={620} size={58} color={z > 0 ? C.gray : C.white}>完璧な礼儀正しさ</Label></AbsoluteFill>;
};

// 2023 背負っていた大きな招待状がどさっと落ち、体が軽くなって跳ねる男
const S15: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('2023', 'え、'), b = K('2023', '拍子抜け'), c = K('2023', '肩の力'), G = 800, f = lin(t, b, b + 0.5), hop = f >= 1 ? Math.abs(Math.sin((t - b - 0.5) * 3.4)) * 40 : 0, x = mix(780, 1240, lin(t, b + 0.5, E('2023') + 1));
  return <AbsoluteFill><Svg><RedHill t={t} sx={(t - o) * 40} ground={G} />
    <Env x={620 - f * 90} y={mix(470, G - 150, f * f)} w={480} rot={mix(-62 + Math.sin(t * 5) * 2, 0, f)} />{f > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const u = lin(t, b + 0.45, b + 1.2); return <circle key={i} cx={530 + (i - 2.5) * (90 + u * 40)} cy={G - Math.sin(u * 3.1) * 80} r={18} fill="#fff" opacity={u > 0 ? 1 - u : 0} />; })}
    {f >= 1 && <circle cx={x} cy={G - 260 - hop} r={260} fill={GO} opacity={0.2} style={{filter: 'blur(30px)'}} />}<Person t={t} who="m" x={x} y={G - 387 - hop} s={0.88} lean={mix(26, -3, f)} droop={1 - f} col={hexMix(GR, GO, f)} arm={f * (0.9 + 0.2 * Math.sin(t * 5))} walk={f >= 1 ? 1 : 0} />
  </Svg><Foot from={860} /><Bubble t={t} at={a} until={c - 0.1} x={900} y={110} rows={['え、そんな軽くていいの？']} size={52} />
    <Dim32 t={t} a={c} b={E('2023') + 1} k={0.7} /><Telop32 t={t} at={c} until={E('2023') + 1} fx="ribbon" rows={[[['肩の力の', false], ['抜け方', true]]]} size={128} y={400} /></AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: S0}, {from: '2001', comp: S1, in: 'wipe'}, {from: '2003', comp: S2}, {from: '2005', comp: S3, in: 'slide'}, {from: '2007', comp: S4}, {from: '2009', comp: S5}, {from: '2010', comp: S6, in: 'wipe'}, {from: '2011', comp: S7},
  {from: '2012', comp: S8, in: 'slide'}, {from: '2013', comp: S9}, {from: '2014', comp: S10, in: 'wipe'}, {from: '2015', comp: S11}, {from: '2016', comp: S12, in: 'slide'}, {from: '2018', comp: S13}, {from: '2021', comp: S14, in: 'wipe'}, {from: '2023', comp: S15},
];
