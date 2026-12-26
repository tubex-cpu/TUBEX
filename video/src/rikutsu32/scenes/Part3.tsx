// 第3章（chap〜3031）2行の誘い方 3パターン。1＝緑の駅前の帰り道、2＝赤い街とチキンとケーキ、3＝金と赤の金曜の夕方。時刻は clock(3) の L／E／K で台本から引く
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter32';
import {C, Dim32, F, Label, P, Telop32, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble, Cafe, Cake, Chicken, Foot, Mug, Person, Phone, Room, Snow, Svg, Town, Tree} from '../set';

const {L, E, K, tl} = clock(3);
const PAPER = '#fbf6ea', GY = '#8a978f', MINT = '#8fe3ad';
type Ch = {children?: React.ReactNode};
const on = (t: number, a: number, d = 0.4) => out3(lin(t, a, a + d));
const hexMix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; serif?: boolean} & Ch> = ({x, y, s = 40, c = C.white, o = 1, a = 'middle', serif, children}) => <text x={x} y={y} textAnchor={a} fontFamily={serif ? F.serif : F.sans} fontWeight={900} fontSize={s} fill={c} opacity={o} letterSpacing={1}>{children}</text>;
/** 前へ出した手の先（Person の arm と同じ計算） */
const hand = (x: number, y: number, s: number, arm: number, dir = 1): [number, number] => { const r = (arm * 75 * Math.PI) / 180; return [x + dir * Math.sin(r) * 178 * s, y + 48 * s + Math.cos(r) * 178 * s]; };
const Cross: React.FC<{x: number; y: number; r?: number; t: number; at: number; w?: number; c?: string}> = ({x, y, r = 90, t, at, w = 20, c = C.rose}) => <g transform={`translate(${x},${y})`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round">{t >= at && <path d={`M${-r} ${-r}L${r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at, 0.3)} />}{t >= at + 0.18 && <path d={`M${r} ${-r}L${-r} ${r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(t, at + 0.18, 0.3)} />}</g>;
/** 手に持つ小さなスマホ */
const Hand: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -12}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><circle r={74} fill={C.cyan} opacity={0.16} /><rect x={-24} y={-42} width={48} height={84} rx={9} fill="#0a2117" stroke={PAPER} strokeWidth={4} /><rect x={-15} y={-8} width={30} height={16} rx={5} fill={MINT} /></g>;

// ---- 誘い文（全文2行・効く言葉が光る） ----
type Seg = [string, number?];
const Rich: React.FC<{t: number; rows: Seg[][]}> = ({t, rows}) => <>{rows.map((r, i) => <div key={i} style={{whiteSpace: 'nowrap'}}>{r.map(([s, at], j) => { if (at === undefined) return <span key={j}>{s}</span>; const k = on(t, at, 0.45); return <span key={j} style={{borderRadius: 12, color: k > 0.4 ? C.red : C.ink, background: `linear-gradient(${C.cyan},${C.cyan}) no-repeat 0 0/${k * 100}% 100%`, boxShadow: `0 0 ${k * (24 + 8 * Math.sin(t * 2.5))}px rgba(255,215,122,${0.95 * k})`}}>{s}</span>; })}</div>)}</>;
/** 送った文の吹き出し（自分＝右）。cx＝中心 */
const Sent: React.FC<{t: number; at: number; cx: number; y: number; size: number; rows: Seg[][]; rot?: number; read?: number; tail?: 'r' | 'l'}> = ({t, at, cx, y, size, rows, rot = 0, read, tail = 'r'}) => { const k = back(lin(t, at, at + 0.45)); return <div style={{position: 'absolute', left: cx, top: y, opacity: lin(t, at, at + 0.15), transform: `translateX(-50%) translateY(${Math.sin(t * 1.2) * 4}px) rotate(${rot + Math.sin(t * 0.8) * 0.35}deg) scale(${0.6 + 0.4 * k})`, transformOrigin: tail === 'r' ? '90% 100%' : '12% 100%'}}>
  <div style={{position: 'relative', padding: `${size * 0.55}px ${size * 0.75}px`, borderRadius: size * 0.75, background: MINT, color: C.ink, fontFamily: F.sans, fontWeight: 900, fontSize: size, lineHeight: 1.62, boxShadow: '0 22px 60px rgba(0,0,0,.5)'}}><Rich t={t} rows={rows} />
    <div style={{position: 'absolute', bottom: -30, [tail === 'r' ? 'right' : 'left']: 90, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `34px solid ${MINT}`}} /></div>
  {read !== undefined && <div style={{position: 'absolute', right: 180, bottom: -46, fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: C.white, opacity: on(t, read)}}>既読</div>}
</div>; };
/** 横に大きく寄せたスマホの会話画面。中身は Sent などを children で重ねる */
const Wide: React.FC<{t: number; at: number; x: number; y: number; w: number; h: number; rot?: number; from?: number} & Ch> = ({t, at, x, y, w, h, rot = 0, from = 1, children}) => { const k = on(t, at, 0.6); return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 64, background: 'linear-gradient(160deg,#17452f,#0b2a1c)', border: '14px solid #061710', outline: `4px solid ${C.gold}`, boxShadow: '0 34px 90px rgba(0,0,0,.65)', transform: `translateY(${(1 - k) * 260 * from}px) rotate(${rot + (1 - k) * 5 + Math.sin(t * 0.6) * 0.4}deg)`, opacity: k}}>
  <div style={{display: 'flex', justifyContent: 'space-between', padding: '16px 46px 12px', fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.white, borderBottom: '2px solid rgba(255,255,255,.16)'}}><span>‹　あの人</span><span style={{letterSpacing: 6, color: C.gray}}>•••</span></div>{children}
</div>; };

// ---- 小物と舞台 ----
const Gift: React.FC<{x: number; y: number; s?: number; c?: string; r?: string; open?: number}> = ({x, y, s = 1, c = C.red, r = C.cyan, open = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-100} y={-130} width={200} height={130} rx={6} fill={c} /><rect x={-18} y={-130} width={36} height={130} fill={r} /><g transform={`translate(${open * 90},${-open * 90}) rotate(${open * 38},100,-130)`}><rect x={-114} y={-172} width={228} height={46} rx={8} fill={c} stroke="rgba(0,0,0,.18)" strokeWidth={3} /><rect x={-18} y={-172} width={36} height={46} fill={r} /><path d="M0 -172C-70 -250 -96 -176 0 -172C70 -250 96 -176 0 -172z" fill="none" stroke={r} strokeWidth={15} strokeLinejoin="round" /></g></g>;
const Plane: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-80 -40L90 0L-50 14z" fill={PAPER} /><path d="M-50 14L90 0L-64 54z" fill="#cfe0d4" /><path d="M-50 14L-40 50L-20 24z" fill="#9fb8a8" /></g>;
const Balloon: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; str?: number}> = ({x, y, s = 1, c = C.cyan, o = 1, str = 160}) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d={`M0 108q14 ${str / 2} 0 ${str}`} fill="none" stroke={PAPER} strokeWidth={4} /><path d="M0 100C-130 30 -120 -120 0 -124C120 -120 130 30 0 100z" fill={c} /><path d="M-12 112L0 96L12 112z" fill={c} /><path d="M-62 -58Q-54 -92 -26 -100" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.6} /></g>;
const Beer: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M46 -96q50 0 46 42t-46 40" fill="none" stroke={PAPER} strokeWidth={14} /><path d="M-50 -120H50V-8Q50 0 42 0H-42Q-50 0 -50 -8z" fill="#f0b83e" /><path d="M-24 -86V-22M0 -86V-22M24 -86V-22" stroke="#ffe6a0" strokeWidth={9} strokeLinecap="round" /><path d="M-60 -106q-8 -34 26 -34q14 -26 38 -8q30 -14 40 12q26 4 14 32z" fill="#fff" /></g>;
const Station: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-280} y={-270} width={560} height={270} fill="#1f6b47" /><path d="M-320 -262L0 -390L320 -262z" fill={C.red} /><path d="M-320 -262L0 -390L320 -262" fill="none" stroke="#fff" strokeWidth={14} strokeLinejoin="round" /><circle cy={-304} r={32} fill={PAPER} /><path d={`M0 -304V-324M0 -304L${15 * Math.cos(t * 0.1)} ${-304 + 15 * Math.sin(t * 0.1)}`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" /><rect x={-170} y={-248} width={340} height={84} rx={8} fill={PAPER} /><rect x={-170} y={-176} width={340} height={12} fill={C.green} /><Tx x={0} y={-190} s={54} c={C.ink}>〇〇駅</Tx>{[-190, 0, 190].map((q) => <g key={q}><rect x={q - 72} y={-146} width={144} height={146} fill="#ffdf96" /><path d={`M${q} -146V0`} stroke="#1f6b47" strokeWidth={7} /></g>)}</g>;
/** 上に文字を置く場面用の街（電飾を外したもの） */
const Town2: React.FC<{t: number; ground?: number; sx?: number}> = (p) => <g><Town {...p} snow={false} /><rect y={100} width={1920} height={160} fill="#04190f" /><Snow t={p.t} /></g>;
/** 赤い街：緑と白の日よけの店・電飾・雪 */
const RedTown: React.FC<{t: number; ground?: number; sx?: number}> = ({t, ground = 800, sx = 0}) => <g><rect width={1920} height={1080} fill="#4a0d16" /><circle cx={960} cy={ground} r={900} fill={C.red} opacity={0.16} />{Array.from({length: 7}, (_, i) => { const x = ((i * 330 - sx) % 2310 + 2310) % 2310 - 330, h = 380 + (i * 83) % 150; return <g key={i}><rect x={x} y={ground - h} width={318} height={h} fill={i % 2 ? '#7a1525' : '#68101d'} /><rect x={x - 5} y={ground - h - 10} width={328} height={14} rx={7} fill="#fff" opacity={0.85} />{[0, 1, 2].map((j) => <rect key={j} x={x + 34 + j * 92} y={ground - h + 40} width={60} height={70} rx={4} fill="#ffcf7d" opacity={(i + j) % 3 ? 0.6 : 0.2} />)}<rect x={x + 26} y={ground - 170} width={266} height={170} fill="#ffdf96" opacity={0.75} />{[0, 1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${x + 14 + j * 48.5} ${ground - 200}h48.5v34q-24 26 -48.5 0z`} fill={j % 2 ? PAPER : '#1f6b47'} />)}</g>; })}{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${i * 520 - 80} 120q260 110 520 0`} fill="none" stroke="#2fa866" strokeWidth={9} />{[1, 2, 3, 4, 5, 6].map((j) => <circle key={j} cx={i * 520 - 80 + j * 74} cy={122 + 220 * (j / 7) * (1 - j / 7)} r={10} fill={C.cyan} opacity={0.65 + 0.35 * Math.sin(t * 2 + i * 2 + j)} />)}</g>)}<rect y={ground} width={1920} height={1080 - ground} fill="#e9cfd0" opacity={0.38} /><Snow t={t} n={50} /></g>;
const Couple: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; walk?: number; dir?: number; dim?: number}> = ({t, x, y, s = 0.5, ph = 0, walk = 0, dir = 1, dim = 0}) => <g><Person t={t} who="m" x={x} y={y} s={s} ph={ph} walk={walk} look={dir} dim={dim} /><Person t={t} who="w" x={x + 135 * s} y={y + 8} s={s * 0.94} ph={ph + 1} walk={walk} look={walk ? dir : -1} dim={dim} lean={walk ? 0 : -5} /></g>;
/** 金曜の店：電球・棚・金のカウンター */
const Bar: React.FC<{t: number; top?: number}> = ({t, top = 800}) => <g><rect width={1920} height={1080} fill="#5a0f1a" /><rect y={560} width={1920} height={520} fill="#430a13" />{[2, 3, 4, 5, 6].map((i) => <g key={i}><path d={`M${150 + i * 270} 0V${90 + (i % 2) * 40}`} stroke={C.gold} strokeWidth={4} /><circle cx={150 + i * 270} cy={106 + (i % 2) * 40} r={70} fill={C.cyan} opacity={0.14 + 0.05 * Math.sin(t * 1.6 + i)} /><circle cx={150 + i * 270} cy={106 + (i % 2) * 40} r={18} fill={C.cyan} /></g>)}<rect y={top} width={1920} height={28} fill={C.gold} /><rect y={top + 28} width={1920} height={300} fill="#7a3a1e" opacity={0.55} /></g>;
/** 夕方の職場：大きな窓に金から赤へ沈む空 */
const Office: React.FC<{t: number} & Ch> = ({t, children}) => <g><defs><linearGradient id="p3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a1220" /><stop offset="0.6" stopColor="#d5503f" /><stop offset="1" stopColor="#ffd77a" /></linearGradient></defs><rect width={1920} height={1080} fill="#12402b" /><rect x={760} y={130} width={1060} height={500} fill="url(#p3sky)" /><circle cx={1500} cy={mix(470, 600, lin(t, L('sec3'), L('3025')))} r={70} fill="#fff1b8" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const h = 90 + (i * 67) % 150; return <g key={i}><rect x={764 + i * 132} y={626 - h} width={128} height={h} fill="#4a0d16" /><rect x={790 + i * 132} y={646 - h} width={22} height={20} fill={C.cyan} opacity={0.4 + 0.4 * Math.sin(t + i * 2)} /></g>; })}<path d="M760 130h1060v500h-1060zM1290 130v500" fill="none" stroke={PAPER} strokeWidth={14} /><rect y={860} width={1920} height={220} fill="#0a2418" />{children}</g>;

/** パターンの札 */
const Head: React.FC<{t: number; id: string; at: number; bg: string; fg: string; y: number; size: number; kind: 'sign' | 'awning' | 'coaster'}> = ({t, id, at, bg, fg, y, size, kind}) => {
  const h = tl.lines.find((l) => l.id === id)!.head!, m = h.match(/^(パターン\d)：(.*型)（([^（]*)）$/)!, k = on(t, at, 0.6), sw = Math.sin((t - at) * 5) * Math.exp(-(t - at) * 1.7) * 3;
  const tf = kind === 'sign' ? `translateY(${(1 - k) * -420}px) rotate(${sw}deg)` : kind === 'awning' ? `scaleY(${k})` : `scale(${1.7 - 0.7 * k}) rotate(${(1 - k) * -9}deg)`;
  return <div style={{position: 'absolute', left: 0, width: 1920, top: y, textAlign: 'center', opacity: lin(t, at, at + 0.2)}}><div style={{display: 'inline-block', position: 'relative', transform: tf, transformOrigin: kind === 'coaster' ? '50% 50%' : '50% 0', background: bg, border: `8px solid ${kind === 'coaster' ? C.red : C.cyan}`, borderRadius: kind === 'sign' ? 22 : kind === 'awning' ? '0 0 50px 50px' : 120, padding: '34px 76px 40px', boxShadow: '0 30px 80px rgba(0,0,0,.55)'}}>
    {kind === 'sign' && [180, -180].map((q) => <div key={q} style={{position: 'absolute', [q > 0 ? 'left' : 'right']: 180, top: -420, width: 8, height: 412, background: C.gold}} />)}
    <div style={{display: 'inline-block', padding: '4px 44px', borderRadius: 50, background: kind === 'coaster' ? C.red : C.cyan, color: kind === 'coaster' ? PAPER : C.ink, fontFamily: F.sans, fontWeight: 900, fontSize: 54, letterSpacing: 6}}>{m[1]}</div>
    <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: size, color: fg, whiteSpace: 'nowrap', margin: '22px 0 12px', clipPath: `inset(0 ${100 - 100 * lin(t, at + 0.35, at + 0.95)}% 0 0)`}}>{m[2]}</div>
    <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 46, color: fg, opacity: on(t, at + 0.85)}}>{m[3]}</div>
  </div></div>;
};

// ---- 場面 ----
// 扉：緑・赤・金の3つの箱から、2行だけの手紙が飛び出す
const S0: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('chap');
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0b2e1f" /><ellipse cx={960} cy={860} rx={1000} ry={260} fill={C.red} opacity={0.3} /><Tree t={t} x={150} y={880} s={1.15} /><Tree t={t} x={1770} y={880} s={1.15} /><Snow t={t} /><rect y={870} width={1920} height={210} fill="#dcebe2" opacity={0.3} />
    {[[540, C.green, C.cyan], [960, C.red, PAPER], [1380, C.gold, C.red]].map(([x, c, r], i) => { const at = a + 1.2 + i * 0.6, k = on(t, at, 0.7), X = x as number; return <g key={i}><g opacity={lin(t, at, at + 0.1)} transform={`translate(${X},${mix(780, 570, k) + Math.sin(t * 2 + i) * 6}) rotate(${(i - 1) * 7 * k})`}><rect x={-140} y={-62} width={280} height={124} rx={26} fill={MINT} /><rect x={-108} y={-30} width={k * 216} height={18} rx={9} fill={C.ink} /><rect x={-108} y={12} width={k * 160} height={18} rx={9} fill={C.ink} /></g><Gift x={X} y={890} c={c as string} r={r as string} s={1.15 * back(lin(t, a + 0.2 + i * 0.2, a + 0.8 + i * 0.2))} open={on(t, at - 0.1, 0.5)} /></g>; })}
  </Svg><Foot from={880} />
    <Label t={t} at={a} y={104} size={60} color={C.cyan}>第3章</Label><Label t={t} at={a + 0.3} y={190} size={66} serif>今日・明日すぐ送れる「脱・丁寧」の誘い方</Label><Label t={t} at={a + 0.7} y={286} size={124} serif color={C.cyan}>3パターン</Label>
  </AbsoluteFill>;
};

// 3001-3002 長い手紙から前置き・言い訳・長文を切り落とし、残った2行が3通になる
const S1: React.FC<P> = ({o}) => {
  const t = useT(o), cut = [K('3002', '丁寧な'), K('3002', '言い訳'), K('3002', '長文')].map((q) => q + 0.45), two = K('3002', '2行以内'), tri = K('3002', '実践'), pon = K('3002', 'ポンと'), [hx, hy] = hand(330, 420, 0.92, 0.75);
  const secs: [string, number][] = [['丁寧な前置き', 3], ['言い訳', 2], ['長文', 3]]; let y = 130;
  return <AbsoluteFill><Svg><Room t={t} who="w" sofaX={2600} /><Person t={t} who="m" x={330} y={420} s={0.92} arm={0.75} droop={0.5 * (1 - on(t, two))} col={hexMix('#d9efe1', C.cyan, on(t, two, 0.8))} /><Hand x={hx} y={hy} s={1.2} />
    {secs.map(([s, n], i) => { const h = 60 + n * 44, y0 = y; y += h + 6; const f = lin(t, cut[i], cut[i] + 0.9), sc = io(t, cut[i] - 0.45, cut[i] + 0.15, 0.12); return <g key={s}><g transform={`translate(${(i % 2 ? -1 : 1) * f * 260},${f * f * 900}) rotate(${(i % 2 ? -1 : 1) * f * 34},1180,${y0 + h / 2})`} opacity={on(t, o + 0.2 + i * 0.25) * (1 - lin(f, 0.75, 1))}><rect x={840} y={y0} width={680} height={h} fill={PAPER} /><Tx x={880} y={y0 + 50} s={42} c={C.red} a="start">{s}</Tx>{Array.from({length: n}, (_, j) => <rect key={j} x={880} y={y0 + 76 + j * 40} width={(j === n - 1 ? 380 : 590) * lin(t, o + 0.4 + i * 0.4 + j * 0.15, o + 0.9 + i * 0.4 + j * 0.15)} height={13} rx={6} fill="#a9b8ae" />)}</g>
      <g opacity={sc} transform={`translate(${mix(1600, 1000, lin(t, cut[i] - 0.4, cut[i]))},${y0 + h}) rotate(${Math.sin(t * 22) * 3})`}><path d={`M0 0L-150 ${-30 - 14 * Math.sin(t * 16)}M0 0L-150 ${30 + 14 * Math.sin(t * 16)}`} stroke={C.greenDk} strokeWidth={18} strokeLinecap="round" /><circle cx={52} cy={-30} r={30} fill="none" stroke={C.green} strokeWidth={14} /><circle cx={52} cy={30} r={30} fill="none" stroke={C.green} strokeWidth={14} /></g></g>; })}
    {[-1, 0, 1].map((q) => { const k = on(t, tri + (q + 1) * 0.12, 0.6), c = [C.green, C.red, C.gold][q + 1]; return (q === 0 || t > tri) && <g key={q} transform={`translate(${mix(1180, 1060, on(t, tri, 0.5)) + q * 350 * k},${mix(700, 480, on(t, two - 0.1, 0.6)) - Math.sin(Math.PI * lin(t, pon, pon + 0.5)) * 50}) scale(${mix(1.75, 1, on(t, tri, 0.5))})`} opacity={q ? k : on(t, cut[2] + 0.35)}><rect x={-160} y={-80} width={320} height={160} rx={30} fill={MINT} stroke={c} strokeWidth={t > tri ? 12 : 0} /><rect x={-122} y={-38} width={244} height={22} rx={11} fill={C.ink} /><rect x={-122} y={14} width={180} height={22} rx={11} fill={C.ink} /><g opacity={on(t, tri + 0.3)}><circle cy={-128} r={46} fill={c} /><Tx x={0} y={-110} s={52} c={q === 1 ? C.ink : PAPER}>{q + 2}</Tx></g></g>; })}
  </Svg><Foot from={860} />
    <Label t={t} at={two} until={tri} x={780} y={120} w={800} size={104} serif color={C.cyan}>2行以内</Label>
    <Label t={t} at={tri} x={660} y={640} w={800} size={64} serif>そのまま送れる</Label>
    {t < cut[0] && <Bubble t={t} at={o + 0.4} until={cut[0] - 0.3} x={150} y={150} rows={['どんな言葉を送れば…']} think size={42} />}
  </AbsoluteFill>;
};

// 3003 木・金の仕事や学校の終わり。「暇です」と言わずに、ノリで返せる
const S2: React.FC<P> = ({o}) => {
  const t = useT(o), w = K('3003', '「仕事'), h = K('3003', '相手が'), hi = K('3003', '「暇です'), n = K('3003', '白状'), nori = K('3003', 'ノリ'), g = on(t, h - 0.2, 0.7), wx = mix(560, 1180, lin(t, o, h));
  return <AbsoluteFill><Svg><Town2 t={t} ground={840} />
    <g transform={`translate(${-g * 900},0)`}>{[[150, '会社', '#1f6b47'], [560, '学校', '#8f1a2a']].map(([x, s, c], i) => <g key={i}><rect x={x as number} y={430} width={350} height={410} fill={c as string} /><rect x={(x as number) - 10} y={418} width={370} height={18} rx={9} fill="#fff" />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={(x as number) + 36 + (j % 3) * 100} y={550 + Math.floor(j / 3) * 80} width={74} height={50} fill={C.cyan} opacity={t > w + j * 0.2 ? 0.15 : 0.85} />)}<rect x={(x as number) + 125} y={722} width={100} height={118} fill="#ffdf96" /><rect x={(x as number) + 65} y={322} width={220} height={96} rx={12} fill={PAPER} /><Tx x={(x as number) + 175} y={392} s={60} c={C.ink}>{s as string}</Tx></g>)}</g>
    <g transform={`translate(0,${-g * 500})`}>{['木', '金'].map((s, i) => { const k = back(lin(t, o + 1 + i * 0.4, o + 1.5 + i * 0.4)); return <g key={s} transform={`translate(${1230 + i * 290},230) scale(${k}) rotate(${Math.sin(t * 1.6 + i) * 3})`}><rect x={-115} y={-105} width={230} height={230} rx={18} fill={PAPER} /><rect x={-115} y={-105} width={230} height={56} rx={18} fill={i ? C.red : C.green} /><Tx x={0} y={96} s={136} c={C.ink}>{s}</Tx></g>; })}</g>
    <Person t={t} who="m" x={wx - 330} y={530} s={0.68} walk={t < h ? 1 : 0} ph={2} o={1 - g} /><Person t={t} who="w" x={wx - 160} y={530} s={0.68} walk={t < h ? 1 : 0} ph={1} o={1 - g} />
    <Person t={t} who="w" x={wx} y={mix(530, 440, g)} s={mix(0.68, 0.92, g)} walk={t < h ? 1 : 0} arm={g * 0.6} look={-1} droop={io(t, hi, nori, 0.3) * 0.7} surprise={Math.max(0, Math.sin((t - nori) * 7)) * io(t, nori, nori + 1.3)} />
    {g > 0.5 && (() => { const [a, b] = hand(1180, 440, 0.92, 0.6, -1); return <Hand x={a} y={b} rot={12} />; })()}
  </Svg><Foot from={870} />
    <Label t={t} at={w} until={h} x={120} y={170} w={820} size={72} serif color={C.cyan}>仕事や学校終わり</Label>
    {t < nori && <Bubble t={t} at={hi - 0.5} until={nori - 0.1} x={560} y={330} rows={['暇です…']} size={84} side="r" />}
    <Svg><Cross x={760} y={410} r={95} t={t} at={n - 0.2} w={24} c={t < nori - 0.1 ? C.rose : 'transparent'} /></Svg>
    <Bubble t={t} at={nori} x={480} y={330} rows={['お、いいね！']} size={92} side="r" tone="gold" />
  </AbsoluteFill>;
};

// 3004 相手との近さで語尾だけ変える
const S3: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('3004', '自分の'), q = on(t, m - 0.3, 0.9), wx = mix(1560, 960, q);
  return <AbsoluteFill><Svg><RedTown t={t} ground={840} /><rect width={1920} height={1080} fill="#2c060c" opacity={0.45} /><path d={`M560 800H${wx - 110}`} stroke={C.cyan} strokeWidth={8} strokeDasharray="6 22" strokeLinecap="round" /><Person t={t} who="m" x={430} y={430} s={0.9} talk={0.8} arm={0.3} col={C.cyan} /><Person t={t} who="w" x={wx} y={440} s={0.88} look={-1} walk={io(t, m - 0.3, m + 0.7, 0.2)} /></Svg><Foot from={870} />
    {q < 0.5 ? <Bubble t={t} at={o + 0.3} until={m} x={480} y={160} rows={['〜でもどうですか？']} size={68} /> : <Bubble t={t} at={m} x={480} y={160} rows={['〜どう？']} size={84} tone="gold" />}
    <Label t={t} at={o + 0.5} until={m} x={1240} y={210} w={640} size={52}>まだ距離がある</Label><Label t={t} at={m + 0.4} x={1130} y={205} w={720} size={64} serif color={C.cyan}>自分の普段の口調で</Label>
  </AbsoluteFill>;
};

const Sec1: React.FC<P> = ({o}) => { const t = useT(o); return <AbsoluteFill><Svg><Town t={t} ground={840} sx={(t - o) * 60} /><Station x={1500} y={850} t={t} s={0.95} /><Person t={t} who="m" x={mix(200, 620, lin(t, o, o + 3.4))} y={590} s={0.6} walk={1} col={C.cyan} /></Svg><Foot from={870} /><Head t={t} id="sec1" at={o + 0.1} bg="#1a6240" fg={PAPER} y={175} size={76} kind="sign" /></AbsoluteFill>; };

// 3005-3006 まだ遠い2人。花束で「誘う」のをやめて、同じ帰り道を歩く
const S5: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3005', '職場'), b = K('3005', '誘うのではなく'), c = K('3005', '「平日の'), ph = L('3006'), r = on(t, c - 0.2, 0.8), mx = mix(420, 560, r) + r * lin(t, c, E('3006')) * 160, wx = mix(1500, 1010, r) + r * lin(t, c, E('3006')) * 160, [hx, hy] = hand(420, 440, 0.88, 0.8), hp = hand(mx, 440, 0.88, 0.7);
  return <AbsoluteFill><Svg><Town2 t={t} ground={840} sx={r * (t - c) * 90} /><g opacity={r} transform={`translate(${(1 - r) * 500},0)`}><Station x={1590} y={850} t={t} s={0.95} /></g>
    <path d={`M560 640H1370`} stroke={PAPER} strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" opacity={(1 - r) * on(t, o + 0.4)} />
    {['職場', '学校', 'サークル'].map((s, i) => { const k = back(lin(t, a + i * 0.7, a + i * 0.7 + 0.5)); return <g key={s} transform={`translate(${680 + i * 285},${380 + Math.sin(t * 1.5 + i) * 8}) scale(${k * (1 - r)})`}><path d="M0 -118V-420" stroke={C.gold} strokeWidth={5} /><rect x={-20} y={-126} width={40} height={24} fill={C.gold} /><circle r={104} fill={i % 2 ? '#1f7a4e' : C.red} /><path d="M-70 -40Q-56 -76 -24 -84" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} /><Tx x={0} y={18} s={s.length > 2 ? 46 : 62}>{s}</Tx></g>; })}
    <Person t={t} who="m" x={mx} y={440} s={0.88} walk={r > 0.1 && t < ph ? 1 : r * 0.7} arm={t < c ? on(t, b, 0.3) * 0.8 : t > ph ? 0.7 : 0} col={hexMix('#d9efe1', C.cyan, r)} /><Person t={t} who="w" x={wx} y={450} s={0.86} walk={r > 0.1 ? 1 : 0} ph={1.4} look={t < c ? -1 : 1} lean={-6 * io(t, b, c)} />
    {t > b && t < c + 0.4 && <g transform={`translate(${hx + 10},${hy + r * 400}) rotate(${18 + r * 60})`} opacity={1 - r}><path d="M-60 -44L0 84L60 -44z" fill={PAPER} />{[[-40, -56], [0, -78], [40, -56], [-18, -36], [22, -36]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={27} fill={i % 2 ? '#ff7a86' : C.red} />)}</g>}
    {t < c + 0.2 && <g opacity={1 - r}><Cross x={hx + 10} y={hy} r={95} t={t} at={b + 0.7} w={22} c={PAPER} /></g>}
    {t > ph && <Hand x={hp[0]} y={hp[1]} s={1.1} />}
  </Svg><Foot from={870} />
    <Label t={t} at={o + 0.3} until={a + 0.1} x={300} y={150} w={1320} size={68} serif>まだ2人で出かけたことがない</Label>
    <Label t={t} at={c} x={140} y={170} w={1180} size={88} serif color={C.cyan} align="left">平日の帰り道の「ついで感」</Label>
  </AbsoluteFill>;
};

// 3007 誘い文1：駅へ歩きながら
const S6: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('3007') + 0.1, id = '3007';
  return <AbsoluteFill><Svg><Town t={t} ground={850} sx={(t - o) * 45} /><Station x={1480} y={860} t={t} s={0.72} /><Person t={t} who="m" x={mix(300, 900, lin(t, o, E(id) + 0.6))} y={618} s={0.54} walk={1} arm={0.5} col={C.cyan} /></Svg><Foot from={880} />
    <Wide t={t} at={o} x={120} y={118} w={1680} h={400} rot={-1.2} from={-1}><Sent t={t} at={a} cx={812} y={104} size={50} read={E(id) - 0.4} rows={[[['メリークリスマス！ 今日'], ['たまたま', K(id, 'たまたま')], ['〇〇駅の方に出るんだけど、']], [['帰り道', K(id, '帰り道')], ['かぶったら'], ['軽く1杯', K(id, '軽く')], ['どう？']]]} /></Wide>
  </AbsoluteFill>;
};

// 3008-3009 お酒の代わりにコーヒー。窓の明るい店の中
const S7: React.FC<P> = ({o}) => {
  const t = useT(o), id = '3009', a = L(id), sw = K('3008', '昼'), k = on(t, sw - 0.6, 0.6), g = on(t, a - 0.5, 0.6), [hx, hy] = hand(300, 520, 0.72, 0.7);
  return <AbsoluteFill><Svg><Cafe t={t} /><rect x={429} y={119} width={522} height={462} fill="#ffe3a8" /><rect x={969} y={119} width={522} height={462} fill="#ffe3a8" /><circle cx={1330} cy={215} r={58} fill="#fffbe6" /><path d="M429 540Q690 450 951 530V581H429zM969 530Q1230 440 1491 520V581H969z" fill="#fff" />{[520, 850, 1050, 1420].map((x, i) => <path key={x} d={`M${x} ${360 + (i % 2) * 40}l46 90h-24l40 80h-124l40 -80h-24z`} fill={i % 2 ? C.green : '#1f6b47'} />)}<Person t={t} who="m" x={300} y={520} s={0.72} arm={0.7} talk={io(t, a, E(id))} col={C.cyan} /><Hand x={hx} y={hy} /><rect x={700} y={770} width={1000} height={26} rx={13} fill={PAPER} /><rect x={1180} y={796} width={40} height={110} fill="#1f6b47" />
    <g transform={`translate(${mix(1200, 1960, k * k)},${770 - Math.sin(k * Math.PI) * 60})`} opacity={1 - lin(k, 0.7, 1)}><Beer x={0} y={0} s={1.7} /></g>
    {[0, 1].map((i) => <Mug key={i} x={mix(1100 + i * 220, 1060 + i * 300, g)} y={770} t={t + i} s={mix(2, 1.35, g) * back(lin(t, sw - 0.2 + i * 0.25, sw + 0.35 + i * 0.25))} c={i ? '#2fa866' : PAPER} />)}
  </Svg><Foot from={880} />
    <Label t={t} at={o + 0.2} until={sw - 0.1} x={432} y={190} w={520} size={54} serif color={C.ink}>お酒を飲まない相手</Label><Label t={t} at={sw} until={a - 0.1} x={432} y={190} w={520} size={66} serif color={C.ink}>昼〜夕方の流れ</Label>
    <Sent t={t} at={a} cx={960} y={130} size={52} rot={1.2} tail="l" rows={[[['メリークリスマス！ 今日'], ['ちょっと早めに', K(id, 'ちょっと')], ['終わりそうなんだけど、']], [['帰りに', K(id, '帰りに')], ['コーヒーでも飲まない？']]]} />
  </AbsoluteFill>;
};

// 3010-3011 語尾の札だけくるっと替える → 長く伸びかけた文を2行に押し戻す
const S8: React.FC<P> = ({o}) => {
  const t = useT(o), f = K('3010', '語尾'), n = L('3011'), sh = n + 1.5, ex = on(t, n - 0.2, 0.9) * (1 - on(t, sh, 0.25));
  const Tile = (p: {x: number; y: number; a: string; b: string; at: number}) => { const k = lin(t, p.at, p.at + 0.6), r = k < 0.5 ? k * 180 : (k - 1) * 180, w = 390; return <div style={{position: 'absolute', left: p.x, top: p.y, width: w, height: 96, whiteSpace: 'nowrap', lineHeight: '96px', textAlign: 'center', borderRadius: 16, background: k < 0.5 ? PAPER : C.red, color: k < 0.5 ? C.ink : PAPER, transform: `perspective(700px) rotateX(${r}deg)`, boxShadow: '0 8px 20px rgba(0,0,0,.3)'}}>{k < 0.5 ? p.a : p.b}</div>; };
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0f4a2f" /><circle cx={960} cy={420} r={760} fill="#1f6b47" opacity={0.5} /><Tree t={t} x={1720} y={890} s={1.25} /><Snow t={t} n={50} k={0.5} /><Person t={t} who="m" x={220} y={440} s={0.9} nod={io(t, o + 0.6, f) * 30} arm={0.3 + 0.5 * ex} surprise={ex} /></Svg><Foot from={880} />
    <div style={{position: 'absolute', left: 430, top: 200, width: 1060, height: 290 + ex * 400, borderRadius: 46, background: MINT, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,.45)', fontFamily: F.sans, fontWeight: 900, fontSize: 58, color: C.ink}}>
      <div style={{position: 'absolute', left: 60, top: 36, lineHeight: '96px', whiteSpace: 'nowrap'}}>〇〇駅の方に出るん</div><Tile x={620} y={36} a="だけど" b="ですが" at={f} />
      <div style={{position: 'absolute', left: 60, top: 158, lineHeight: '96px', whiteSpace: 'nowrap'}}>軽くコーヒーでも</div><Tile x={620} y={158} a="どう？" b="どうですか？" at={f + 0.5} />
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 60, top: 300 + i * 62, width: (i % 3 === 2 ? 560 : 900) * lin(ex, i * 0.12, 0.4 + i * 0.12), height: 26, borderRadius: 13, background: '#4f8f6b'}} />)}
    </div>
    <Label t={t} at={f - 0.1} until={n - 0.1} x={430} y={530} w={1060} size={76} serif color={C.cyan}>変えるのは語尾だけ</Label>
    <Dim32 t={t} a={n + 0.7} b={L('3012')} k={0.7} /><Telop32 t={t} at={n + 0.6} until={L('3012') + 0.3} fx="sink" y={560} size={124} rows={[[['絶対に', false], ['長くしない', true]]]} />
  </AbsoluteFill>;
};

// 3012 誘い文（敬語）：帰りの電車が走る横で
const S9: React.FC<P> = ({o}) => {
  const t = useT(o), id = '3012', x = -((t - o) * 70) % 420;
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#04190f" />{Array.from({length: 16}, (_, i) => <rect key={i} x={((i * 160 - (t - o) * 200) % 2560 + 2560) % 2560 - 200} y={100 + (i * 53) % 90} width={120} height={300} fill="#0f3a27" />)}
    <rect y={150} width={1920} height={350} fill="#2fa866" /><rect y={150} width={1920} height={26} fill={PAPER} /><rect y={430} width={1920} height={26} fill={C.red} />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${x + i * 420},0)`}><rect x={30} y={205} width={300} height={195} rx={18} fill="#ffe3a0" /><clipPath id={`p3w${i}`}><rect x={30} y={205} width={300} height={195} rx={18} /></clipPath><g clipPath={`url(#p3w${i})`}><Person t={t} who={i % 2 ? 'w' : 'm'} x={120} y={330} s={0.6} ph={i} col={i % 2 ? '#d98983' : '#6fa88a'} /><Person t={t} who={i % 3 ? 'm' : 'w'} x={240} y={340} s={0.58} ph={i + 2} look={-1} col={i % 3 ? '#4f8f6b' : '#c86a68'} /></g><rect x={362} y={190} width={36} height={240} fill="#1f6b47" /></g>)}
    <rect y={500} width={1920} height={580} fill="#123a29" /><rect y={500} width={1920} height={18} fill={C.cyan} /><Snow t={t} n={40} />
  </Svg>
    <Wide t={t} at={o} x={130} y={490} w={1660} h={400} rot={1}><Sent t={t} at={o + 0.15} cx={802} y={102} size={48} read={E(id) - 0.3} rows={[[['メリークリスマスです！ 今日'], ['たまたま', K(id, 'たまたま')], ['〇〇駅の方に出るんですが、']], [['帰り道', K(id, '帰り道')], ['タイミング合えば'], ['軽く', K(id, '軽く')], ['コーヒーでもどうですか？']]]} /></Wide><Foot from={900} />
  </AbsoluteFill>;
};

// 3013 「予定がない」の札を首から下げなくていい
const S10: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3013', '相手が'), b = K('3013', '認め'), g = lin(t, b, b + 1), [hx, hy] = hand(760, 400, 1, 0.75);
  return <AbsoluteFill><Svg><Room t={t} who="w" sofaX={2700} /><Person t={t} who="w" x={760} y={400} s={1} arm={0.75} droop={(1 - g) * on(t, a)} surprise={io(t, b + 0.3, b + 1.5) * Math.abs(Math.sin(t * 6))} /><Hand x={hx} y={hy} s={1.2} />
    <g transform={`translate(${760 - g * 300},${690 + g * g * 420}) rotate(${-g * 50 + Math.sin(t * 2) * 1.5}) scale(${on(t, a)})`} opacity={1 - lin(g, 0.6, 1)}><path d="M-190 -66L0 -262L190 -66" fill="none" stroke={C.gold} strokeWidth={8} /><rect x={-330} y={-70} width={660} height={150} rx={14} fill={PAPER} stroke="#1f6b47" strokeWidth={12} /><Tx x={0} y={24} s={50} c={C.ink}>クリスマスに予定がない</Tx></g>
  </Svg><Foot from={860} />
    <Label t={t} at={b + 0.2} x={1010} y={250} w={540} size={92} serif color={C.cyan}>{'認めなくて'}<br />{'いい'}</Label>
  </AbsoluteFill>;
};

// 3014 2本の帰り道が駅で重なる。彼女に向いていた的が雪にほどける
const S11: React.FC<P> = ({o}) => {
  const t = useT(o), b = K('3014', '「たまたま早く'), c = K('3014', '平日の'), d = K('3014', '「クリスマスに狙'), p = out3(lin(t, o, d)) * 0.8, g = lin(t, c, c + 1.8);
  const A = (k: number): [number, number] => [mix(150, 960, k), 660 - 170 * Math.sin(k * 1.57)], B = (k: number): [number, number] => [mix(1770, 960, k), 660 - 170 * Math.sin(k * 1.57)];
  const [ax, ay] = A(p), [bx, by] = B(p), pathOf = (f: typeof A) => 'M' + Array.from({length: 21}, (_, i) => f(i / 20).map((v, j) => v + (j ? 170 : 0)).join(' ')).join('L');
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#14593a" />{Array.from({length: 12}, (_, i) => <rect key={i} x={(i % 6) * 330 + 20} y={470 + Math.floor(i / 6) * 330} width={250} height={170} rx={16} fill="#1f6b47" opacity={0.55} />)}<Station x={960} y={560} t={t} s={0.95} />
    <path d={pathOf(A)} fill="none" stroke={PAPER} strokeWidth={74} strokeLinecap="round" opacity={0.85} /><path d={pathOf(B)} fill="none" stroke={PAPER} strokeWidth={74} strokeLinecap="round" opacity={0.85} /><path d={pathOf(A)} fill="none" stroke={C.green} strokeWidth={8} strokeDasharray="4 26" strokeLinecap="round" strokeDashoffset={-t * 60} /><path d={pathOf(B)} fill="none" stroke={C.rose} strokeWidth={8} strokeDasharray="4 26" strokeLinecap="round" strokeDashoffset={-t * 60} />
    <Person t={t} who="m" x={ax} y={ay - 60} s={0.52} walk={1} col={C.cyan} /><Person t={t} who="w" x={bx} y={by - 60} s={0.52} walk={1} look={-1} />
    <g transform={`translate(${bx},${by + 20}) rotate(${t * 14})`}>{Array.from({length: 24}, (_, i) => { const r = (i % 2 ? 175 : 110) + g * 260, q = (i / 24) * 6.283; return <g key={i} transform={`translate(${Math.cos(q) * r},${Math.sin(q) * r}) rotate(${(q * 180) / Math.PI + 90})`} opacity={1 - g}><rect x={mix(i % 2 ? -25 : -16, -7, g)} y={-7} width={mix(i % 2 ? 50 : 32, 14, g)} height={14} rx={7} fill={hexMix(C.rose, '#ffffff', Math.min(1, g * 2))} /></g>; })}</g>
    <Snow t={t} n={60} k={0.5 + 0.4 * g} />
  </Svg><Foot from={880} />
    <Label t={t} at={o + 0.1} x={60} y={235} w={580} size={50} color={C.cyan}>たまたま近くにいる</Label><Label t={t} at={b} x={1280} y={235} w={600} size={50} color={C.cyan}>たまたま早く終わる</Label>
    <Dim32 t={t} a={d + 0.1} b={L('3015') + 0.5} /><Telop32 t={t} at={d} until={L('3015') + 0.45} fx="snow" size={112} rows={[[['「狙われてる感」', true], ['が', false]], [['消える', false]]]} />
  </AbsoluteFill>;
};

// 3015 彼女が隣に並ぶ。王冠（プライド）はのったまま
const S12: React.FC<P> = ({o}) => {
  const t = useT(o), p = K('3015', 'プライド'), q = on(t, p - 0.15, 1.2), wx = mix(1420, 960, q), hop = Math.abs(Math.sin(q * Math.PI * 2)) * 60;
  return <AbsoluteFill><Svg><Town2 t={t} ground={850} sx={(t - o) * 110} /><Person t={t} who="m" x={620} y={440} s={0.92} walk={1} col={C.cyan} /><g transform={`translate(0,${-hop})`}><Person t={t} who="w" x={wx} y={450} s={0.9} walk={1} look={q > 0.95 ? 1 : -1} blush={q} /><g transform={`translate(${wx},${298 + Math.sin(t * 3) * 3}) scale(${1.1 + 0.15 * Math.sin(t * 3)})`} opacity={on(t, p - 0.2)}><circle cy={-20} r={90} fill={C.cyan} opacity={0.18} /><path d="M-52 20L-60 -42L-26 -12L0 -58L26 -12L60 -42L52 20z" fill={C.cyan} /><circle cy={4} r={9} fill={C.red} /></g></g></Svg><Foot from={870} />
    <Bubble t={t} at={o + 0.2} until={p - 0.3} x={1060} y={128} rows={['あ、帰り道だし', 'ちょっとだけなら']} size={54} side="r" tone="rose" />
    <Label t={t} at={p + 0.1} x={1110} y={210} w={780} size={70} serif color={C.cyan}>プライドは守ったまま</Label>
  </AbsoluteFill>;
};

const Sec2: React.FC<P> = ({o}) => { const t = useT(o); return <AbsoluteFill><Svg><RedTown t={t} ground={850} sx={(t - o) * 30} />{[0, 1, 2, 3, 4].map((i) => <Couple key={i} t={t} x={160 + i * 400 + (t - o) * 40} y={628} s={0.5} ph={i} walk={1} />)}</Svg><Foot from={870} /><Head t={t} id="sec2" at={o + 0.1} bg={C.red} fg={PAPER} y={128} size={92} kind="awning" /></AbsoluteFill>; };

// 3016 冗談が通じる2人。気恥ずかしさの重い玉が「ネタ」の軽い風船に変わる
const S14: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3016', '平日の'), b = K('3016', 'そのまま'), g = on(t, b, 0.6), lf = io(t, o, a, 0.4), ly = io(t, b + 0.7, L('3017') + 1, 0.4);
  return <AbsoluteFill><Svg><RedTown t={t} ground={850} /><g opacity={on(t, a - 0.2)}>{[0, 1, 2, 3, 4, 5].map((i) => <Couple key={i} t={t} x={((i * 350 + (t - o) * 50) % 2100) - 100} y={600} s={0.44} ph={i * 1.3} walk={1} dim={0.45} />)}</g>
    <Person t={t} who="m" x={600} y={440} s={0.92} talk={Math.max(lf, ly)} blush={on(t, a) * (1 - g)} droop={on(t, a) * (1 - g) * 0.8} arm={0.6 * g} col={hexMix('#d9efe1', C.cyan, g)} /><Person t={t} who="w" x={1320} y={450} s={0.9} look={-1} talk={Math.max(lf * 0.7, ly)} surprise={ly * Math.abs(Math.sin(t * 7))} />
    <g opacity={on(t, a)}>{g < 0.5 ? <g transform={`translate(960,${mix(300, 460, on(t, a, 0.8))}) scale(${1 - g})`}><circle r={150} fill="#35443b" /><circle r={150} fill="none" stroke="#5a6b61" strokeWidth={10} /><Tx x={0} y={18} s={44}>気恥ずかしさ</Tx></g> : <><Balloon x={960} y={330 + Math.sin(t * 1.8) * 16} s={1.5 * g} str={240} /><Tx x={960} y={344 + Math.sin(t * 1.8) * 16} s={92} c={C.red}>ネタ</Tx></>}</g>
  </Svg><Foot from={870} />
    <Bubble t={t} at={o + 0.5} until={a - 0.2} x={420} y={180} rows={['あはは！']} size={60} /><Bubble t={t} at={o + 1.4} until={a - 0.1} x={1130} y={190} rows={['なにそれ（笑）']} size={56} side="r" tone="rose" />
  </AbsoluteFill>;
};

// 3017 誘い文：カップルの波の中に1人
const S15: React.FC<P> = ({o}) => {
  const t = useT(o), id = '3017', e = K(id, '避難'), [hx, hy] = hand(960, 610, 0.56, 0.7);
  return <AbsoluteFill><Svg><RedTown t={t} ground={860} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const x = ((i * 270 + (t - o) * 46) % 2160 + 2160) % 2160 - 120, d = Math.abs(x - 930); return <Couple key={i} t={t} x={x} y={610 + (i % 2) * 10} s={0.5} ph={i * 1.7} walk={1} dim={d < 170 ? 0.5 : 0.15} />; })}<circle cx={960} cy={720} r={200} fill={C.cyan} opacity={0.2} /><Person t={t} who="m" x={960} y={610} s={0.56} arm={0.7} col={C.cyan} lean={on(t, e) * 7} /><Hand x={hx} y={hy} s={0.8} /></Svg><Foot from={880} />
    <Sent t={t} at={o + 0.05} cx={960} y={170} size={66} rot={-1.4} rows={[[['街が'], ['カップルだらけ', K(id, 'カップル')], ['で帰りづらいから、']], [['避難がてら', e], ['美味しいものでも食べに行かない？']]]} />
  </AbsoluteFill>;
};

// 3018 誘い文：チキンもケーキもない空の皿
const S16: React.FC<P> = ({o}) => {
  const t = useT(o), id = '3018', a = K(id, 'チキン'), b = K(id, 'ケーキ'), c = K(id, 'クリスマスっぽい'), g = on(t, c, 0.6);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#7a1220" />{Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160} width={80} height={1080} fill="#8c1a2a" />)}<rect y={410} width={1920} height={40} fill="#1f6b47" /><rect y={450} width={1920} height={630} fill="#12402b" /><Tree t={t} x={1690} y={414} s={0.72 * (0.3 + 0.7 * g)} lit={g} />
    {[580, 1080].map((x, i) => <g key={x}><ellipse cx={x} cy={404} rx={170} ry={22} fill={PAPER} /><g opacity={1 - g} transform={`translate(${x},${310 + Math.sin(t * 2 + i) * 4})`}><rect x={-105} y={-90} width={210} height={160} rx={20} fill="none" stroke={PAPER} strokeWidth={6} strokeDasharray="16 14" strokeDashoffset={t * 16} opacity={on(t, i ? b : a)} /></g><g opacity={mix(0.28 * on(t, i ? b : a), 1, g)}>{i ? <Cake x={x} y={400} s={1.5 + 0.15 * g} box={false} /> : <Chicken x={x} y={400} s={1.3 + 0.15 * g} />}</g><g opacity={1 - g}><Cross x={x} y={300} r={66} t={t} at={(i ? b : a) + 0.35} w={16} c={PAPER} /></g></g>)}
  </Svg>
    <Wide t={t} at={o} x={150} y={478} w={1620} h={410} rot={-1.6}><Sent t={t} at={o + 0.05} cx={782} y={106} size={50} read={E(id) - 0.2} rows={[[['チキンもケーキも買ってない', a + 0.5], ['んだけど、']], [['今日'], ['ちょっとだけ', K(id, 'ちょっと')], ['クリスマスっぽいこと付き合ってくれない？']]]} /></Wide><Foot from={900} />
  </AbsoluteFill>;
};

// 3019-3020 クスッと笑う彼女 → 男が先に笑って、気まずさを吹き飛ばす
const S17: React.FC<P> = ({o}) => {
  const t = useT(o), k = K('3019', 'クスッ'), a = L('3020') - 0.2, b = K('3020', '男性側'), s = on(t, a, 0.6), g = lin(t, b + 0.1, b + 1.1), lf = io(t, k, a) * Math.abs(Math.sin(t * 8)), [hx, hy] = hand(mix(1080, 1420, s), 430, mix(1.05, 0.9, s), 0.7, -1);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0f4a2f" /><circle cx={1100} cy={460} r={520} fill="#ffb65a" opacity={0.1} /><rect x={220} y={130} width={420} height={440} fill="#04160e" /><svg x={220} y={130} width={420} height={440}><Snow t={t} n={34} w={420} h={440} /></svg><path d="M220 130h420v440h-420zM430 130v440M220 350h420" fill="none" stroke={C.red} strokeWidth={14} /><rect y={870} width={1920} height={210} fill="#0a2f1e" />
    <Person t={t} who="w" x={mix(1080, 1420, s)} y={430} s={mix(1.05, 0.9, s)} arm={0.7} look={-1} nod={lf * 16} surprise={lf + io(t, b + 0.6, b + 2) * Math.abs(Math.sin(t * 7))} blush={on(t, k)} /><Hand x={hx} y={hy} s={1.15} rot={12} />
    <g opacity={s}><Person t={t} who="m" x={mix(200, 470, s)} y={430} s={0.92} col={C.cyan} lean={-10 * io(t, b, b + 0.6, 0.2) + 6 * g} talk={on(t, b)} arm={0.5 * on(t, b)} /><g transform={`translate(${950 + g * g * 700},${470 - g * 520}) rotate(${g * 70}) scale(${1 - g * 0.5})`} opacity={1 - lin(g, 0.75, 1)}><path d="M-190 40C-240 -30 -170 -110 -90 -96C-50 -170 70 -170 100 -100C190 -110 240 -20 180 40C150 100 -150 100 -190 40z" fill="#26352c" stroke="#5a6b61" strokeWidth={8} /><Tx x={0} y={-20} s={46}>1人でいる</Tx><Tx x={0} y={46} s={56} c={C.cyan}>気まずさ</Tx></g>
      {[0, 1, 2].map((i) => { const w = io(t, b + i * 0.12, b + 1.2 + i * 0.12, 0.25); return <path key={i} d={`M${600 + ((t - b) * 260) % 200} ${400 + i * 56}q60 -26 120 0t120 0`} fill="none" stroke={PAPER} strokeWidth={10} strokeLinecap="round" opacity={w} />; })}</g>
  </Svg><Foot from={870} />
    <Label t={t} at={k} until={a} x={1200} y={200} w={620} size={130} serif color={C.cyan}>クスッ</Label>
    <Dim32 t={t} a={b + 1} b={L('3021') + 0.4} k={0.76} /><Telop32 t={t} at={b + 0.95} until={L('3021') + 0.4} fx="bulbs" y={400} size={112} rows={[[['男が先に', false], ['笑い飛ばす', true]]]} />
  </AbsoluteFill>;
};

// 3021-3022 シーソー：ちゃんとしたイベントは沈み、ちょっとしたネタは浮く
const S18: React.FC<P> = ({o}) => {
  const t = useT(o), box = K('3021', '「ちゃんと'), hv = K('3021', '重くなる'), r = L('3022'), nt = K('3022', '「ちょっと'), tilt = -7 * back(lin(t, hv - 0.1, hv + 0.7)), q = on(t, r - 0.2, 0.7), land = on(t, box, 0.5);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#26352c" /><path d="M960 0H1920V1080H960z" fill="#8f1a2a" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={1080 + i * 190} cy={100 + (i % 2) * 24} r={14} fill={C.cyan} opacity={0.35 + q * 0.6} />)}<svg x={960} width={960} height={1080}><Snow t={t} n={30} w={960} k={0.6} /></svg>
    <path d="M960 740L890 880H1030z" fill={C.gold} />
    <g transform={`rotate(${tilt + Math.sin(t * 1.4) * 0.6},960,740)`}><rect x={190} y={726} width={1540} height={28} rx={14} fill={PAPER} />
      <Person t={t} who="m" x={340} y={446} s={0.62} col={GY} arm={0.5} droop={on(t, hv)} /><g transform={`translate(620,${726 - (1 - land) * 700})`} opacity={lin(t, box, box + 0.1)}><rect x={-160} y={-290} width={320} height={290} fill={C.red} /><rect x={-24} y={-290} width={48} height={290} fill={C.gold} /><path d="M0 -290C-120 -400 -150 -290 0 -290C120 -400 150 -290 0 -290z" fill="none" stroke={C.gold} strokeWidth={20} /><rect x={-190} y={-196} width={380} height={86} rx={10} fill={PAPER} /><Tx x={0} y={-138} s={36} c={C.ink}>ちゃんとしたイベント</Tx></g>
      <g opacity={q}><Person t={t} who="m" x={1460} y={446 - 20 * Math.abs(Math.sin(t * 3)) * q} s={0.62} col={C.cyan} arm={0.9} look={-1} talk={0.7} /></g></g>
    <g opacity={on(t, nt)}><path d={`M1170 ${430 + Math.sin(t * 2) * 14}Q1200 560 1352 ${452 - 20 * Math.abs(Math.sin(t * 3))}`} fill="none" stroke={PAPER} strokeWidth={5} /><Balloon x={1170} y={290 + Math.sin(t * 2) * 14} s={1.35} c={C.green} str={1} /><Tx x={1170} y={278 + Math.sin(t * 2) * 14} s={40}>ちょっとした</Tx><Tx x={1170} y={344 + Math.sin(t * 2) * 14} s={68} c={C.cyan}>ネタ</Tx></g>
  </Svg><Foot from={880} />
    <Label t={t} at={o + 0.2} x={50} y={150} w={400} size={54} align="left" serif>丁寧すぎる男</Label><Label t={t} at={r} x={1370} y={165} w={530} size={50} serif color={C.cyan}>誘われるのが上手い男</Label>
  </AbsoluteFill>;
};

// 3023 冷えた男から離れ、灯りのそばの男の隣へ
const S19: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3023', '「この人'), b = K('3023', '安心感'), q = on(t, o + 0.5, 1.6), wx = mix(620, 1050, q);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0b2e1f" /><rect width={620} height={1080} fill="#1d2b24" /><circle cx={1300} cy={600} r={mix(300, 620, q)} fill="#ffb65a" opacity={0.17} /><circle cx={1300} cy={600} r={mix(160, 380, q)} fill="#ffb65a" opacity={0.17} /><Tree t={t} x={1700} y={880} s={1.35} /><rect y={870} width={1920} height={210} fill="#dcebe2" opacity={0.25} /><Snow t={t} n={30} w={620} k={0.9} />
    <Person t={t} who="m" x={250} y={450} s={0.88} col={GY} droop={0.8} /><Person t={t} who="m" x={1330} y={440} s={0.92} col={C.cyan} look={-1} talk={0.6} arm={0.35} /><Person t={t} who="w" x={wx} y={450} s={0.9} walk={q > 0.02 && q < 0.98 ? 1 : 0} blush={on(t, a)} lean={on(t, b) * 5} nod={io(t, b, E('3023') + 1) * 10 * Math.sin(t * 4)} />
  </Svg><Foot from={880} />
    <Bubble t={t} at={a} x={660} y={112} rows={['この人といると', '気楽で楽しそうだな']} size={50} think tone="rose" side="r" /><Label t={t} at={b} x={1330} y={180} w={400} size={92} serif color={C.cyan}>安心感</Label>
  </AbsoluteFill>;
};

const Sec3: React.FC<P> = ({o}) => { const t = useT(o), k = on(t, o + 0.7, 0.6); return <AbsoluteFill><Svg><Bar t={t} top={820} /><g transform={`translate(${mix(560, 880, k)},816) scale(-1,1)`}><Beer x={0} y={0} s={1.5} rot={-6 * k} /></g><Beer x={mix(1360, 1040, k)} y={816} s={1.5} rot={-6 * k} /></Svg><Foot from={860} /><Head t={t} id="sec3" at={o + 0.1} bg={C.cyan} fg={C.ink} y={150} size={72} kind="coaster" /></AbsoluteFill>; };

// 3024 25日金曜の夕方。こねくり回した言い訳を捨て、紙飛行機をまっすぐ投げる
const S21: React.FC<P> = ({o}) => {
  const t = useT(o), cal = K('3024', '25日'), th = K('3024', '「やっぱり'), kn = K('3024', '変に'), fr = K('3024', '金曜の'), th2 = K('3024', '潔く'), d = lin(t, fr - 0.2, fr + 0.6), fl = lin(t, fr + 0.7, th2 + 1.1), n = on(t, kn, 1.6), m: [number, number] = [500, 440], [hx, hy] = hand(m[0], m[1], 0.92, 0.8);
  const knot = 'M' + Array.from({length: 90}, (_, i) => { const q = i * 0.42; return `${(Math.cos(q * 1.3) * 120 + Math.sin(q * 2.9) * 50).toFixed(1)} ${(Math.sin(q * 1.7) * 85 + Math.cos(q * 3.3) * 34).toFixed(1)}`; }).join('L');
  const flip = lin(t, cal - 0.2, cal + 0.4);
  return <AbsoluteFill><Svg><Office t={t}><rect x={760} y={760} width={700} height={24} fill={C.gold} /><path d="M800 784V880M1420 784V880" stroke={C.gold} strokeWidth={16} /><Tree t={t} x={1330} y={762} s={0.27} /><Mug x={960} y={760} t={t} s={0.9} />{[730, 1700].map((x) => <path key={x} d={`M${x} 110h150q-30 300 -10 560h-140z`} fill={C.red} />)}<rect x={690} y={96} width={1200} height={20} rx={10} fill={C.gold} /></Office>
    <g transform="translate(190,260)"><rect x={-110} y={-100} width={220} height={240} rx={14} fill={PAPER} /><rect x={-110} y={-100} width={220} height={52} rx={14} fill={C.red} /><Tx x={0} y={48} s={92} c={C.red}>25</Tx><Tx x={0} y={116} s={54} c={C.ink}>金</Tx>{flip < 1 && <g transform={`translate(0,${flip * flip * 500}) rotate(${flip * 40})`} opacity={1 - flip}><rect x={-110} y={-100} width={220} height={240} rx={14} fill={PAPER} /><rect x={-110} y={-100} width={220} height={52} rx={14} fill={C.green} /><Tx x={0} y={48} s={92} c={C.ink}>24</Tx><Tx x={0} y={116} s={54} c={C.ink}>木</Tx></g>}</g>
    <Person t={t} who="m" x={m[0]} y={m[1]} s={0.92} arm={t > fr ? 0.8 + 0.4 * io(t, fr + 0.4, fr + 1.1, 0.25) : 0.6} droop={io(t, kn, fr, 0.4) * 0.8} lean={io(t, fr + 0.5, fr + 1.4, 0.3) * 10} col={hexMix('#d9efe1', C.cyan, on(t, fr))} />
    <g transform={`translate(${1070 - d * 260},${350 + d * d * 620}) rotate(${t * 12 + d * 120})`} opacity={(1 - lin(d, 0.7, 1)) * on(t, kn, 0.2)}><path d={knot} fill="none" stroke={PAPER} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - n} /></g>
    {t > fr + 0.3 && <Plane x={mix(hx + 20, 1700, fl)} y={mix(hy - 10, 250, fl) - Math.sin(fl * 3.14) * 30} s={1.2 - 0.5 * fl} rot={-14} />}{t > fr + 0.3 && <path d={`M${hx + 20} ${hy}L${mix(hx + 20, 1620, fl)} ${mix(hy, 280, fl)}`} stroke={C.cyan} strokeWidth={6} strokeDasharray="6 22" strokeLinecap="round" />}
  </Svg><Foot from={880} />
    <Bubble t={t} at={th} until={kn} x={560} y={150} rows={['やっぱり送ってみよう']} size={54} think /><Label t={t} at={kn + 0.3} until={fr + 0.1} x={1300} y={190} w={400} size={52} serif>こねくり回した<br />言い訳</Label>
    <Dim32 t={t} a={th2 + 0.5} b={L('3025') + 0.4} k={0.72} /><Telop32 t={t} at={th2 + 0.4} until={L('3025') + 0.4} fx="star" size={128} rows={[[['潔く', true], ['短く', true], ['投げる', false]]]} />
  </AbsoluteFill>;
};

// 3025 誘い文：金曜の店で乾杯
const S22: React.FC<P> = ({o}) => {
  const t = useT(o), id = '3025', a = K(id, '乾杯'), k = on(t, a - 0.1, 0.35), bump = Math.sin(lin(t, a + 0.2, a + 0.7) * 3.14) * 14;
  return <AbsoluteFill><Svg><Bar t={t} top={860} /><Person t={t} who="m" x={mix(560, 740, k)} y={662} s={0.64} col={C.cyan} arm={0.6 + 0.4 * k} /><Person t={t} who="w" x={mix(1360, 1180, k)} y={665} s={0.63} look={-1} arm={0.6 + 0.4 * k} blush={k} />{(() => { const [mx, my] = hand(mix(560, 740, k), 662, 0.64, 0.6 + 0.4 * k), [wx, wy] = hand(mix(1360, 1180, k), 665, 0.63, 0.6 + 0.4 * k, -1); return <><g transform={`translate(${mx + 52 - bump},${my + 40}) scale(-1,1)`}><Beer x={0} y={0} s={0.95} rot={-8 * k} /></g><Beer x={wx - 52 + bump} y={wy + 40} s={0.95} rot={-8 * k} /></>; })()}{[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = lin(t, a + 0.2, a + 1), r = -2.7 + i * 0.37; return <circle key={i} cx={960 + Math.cos(r) * 190 * q} cy={720 + Math.sin(r) * 60 * q} r={8} fill={C.cyan} opacity={q > 0 ? 1 - q : 0} />; })}<rect y={868} width={1920} height={24} fill={C.gold} /><rect y={892} width={1920} height={190} fill="#5a2415" /></Svg><Foot from={890} />
    <Wide t={t} at={o} x={210} y={112} w={1500} h={420} rot={1} from={-1}><Sent t={t} at={o + 0.05} cx={722} y={104} size={56} read={E(id) - 0.2} rows={[[['メリークリスマス！ '], ['今週もお疲れ様', K(id, '今週も')], ['。']], [['もし今日'], ['たまたま', K(id, 'たまたま')], ['夜空いてたら、'], ['軽く', K(id, '軽く')], ['乾杯しようよ']]]} /></Wide>
  </AbsoluteFill>;
};

// 3026-3027 誘い文（敬語）：手元のスマホから大きく飛び出す
const S23: React.FC<P> = ({o}) => {
  const t = useT(o), id = '3027', a = L(id) - 0.1;
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#8f1a2a" /><circle cx={1500} cy={300} r={800} fill={C.red} opacity={0.35} />{[[1450, 150], [1640, 165], [1800, 130]].map(([x, y], i) => <g key={i} transform={`rotate(${Math.sin(t * 1.3 + i) * 5},${x},0)`}><path d={`M${x} 0V${y - 60}`} stroke={C.gold} strokeWidth={5} /><circle cx={x} cy={y} r={62} fill={i === 1 ? C.green : C.cyan} /><path d={`M${x - 40} ${y - 18}q10 -24 30 -30`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}<Snow t={t} n={50} />
    <Phone x={150} y={540} s={0.9} rot={-9 + Math.sin(t) * 0.8} glow={1}><rect x={30} y={40} width={400} height={8} rx={4} fill={PAPER} opacity={0.2} /><Tx x={48} y={100} s={36} a="start">‹　あの人</Tx><rect x={26} y={125} width={408} height={3} fill={PAPER} opacity={0.3} /><g opacity={on(t, a)}><rect x={110} y={160} width={320} height={110} rx={24} fill={MINT} /><rect x={140} y={192} width={250} height={14} rx={7} fill={C.ink} /><rect x={140} y={224} width={200} height={14} rx={7} fill={C.ink} /></g></Phone>
    <Person t={t} who="m" x={1420} y={630} s={0.58} look={-1} nod={io(t, o, a + 0.8) * 34} arm={0.3} col={C.cyan} /><g transform={`translate(1640,860)`}><Gift x={0} y={20} s={0.8} c={C.green} r={C.cyan} /></g>
  </Svg><Foot from={880} />
    <Label t={t} at={o} until={a} x={560} y={300} w={800} size={110} serif color={C.cyan}>敬語なら</Label>
    <Sent t={t} at={a} cx={960} y={258} size={52} rot={-0.8} tail="l" rows={[[['メリークリスマスです！ '], ['今週もお疲れ様でした', K(id, '今週も')], ['。']], [['もし今日'], ['たまたま', K(id, 'たまたま')], ['夜空いてたら、'], ['軽く一杯だけ', K(id, '軽く')], ['でもどうですか？']]]} />
  </AbsoluteFill>;
};

// 3028 2行の中の3つのポイント
const S24: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3028', '「今週'), b = K('3028', '「たまたま'), c = K('3028', '余計な'), Pin = (p: {n: number; at: number; x: number; y: number; w: number; s: string; dy: number; px: number}) => { const k = on(t, p.at + 0.2, 0.5); return <><Svg><path d={`M${p.px} ${p.dy > 0 ? p.y + 88 : p.y}V${p.dy > 0 ? p.y + 88 + p.dy * k : p.y + p.dy * k}`} stroke={C.cyan} strokeWidth={7} opacity={k} /></Svg><div style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: 88, borderRadius: 44, background: C.red, display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px 0 10px', boxSizing: 'border-box', fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: PAPER, whiteSpace: 'nowrap', opacity: k, transform: `scale(${0.8 + 0.2 * k})`}}><span style={{width: 68, height: 68, lineHeight: '66px', borderRadius: 40, background: C.cyan, color: C.ink, textAlign: 'center'}}>{p.n}</span>{p.s}</div></>; };
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#0f4a2f" /><path d="M0 1080L1920 300V1080z" fill="#17603f" /><Tree t={t} x={130} y={890} s={0.95} /><Snow t={t} n={46} k={0.5} /></Svg><Foot from={880} />
    <Sent t={t} at={o + 0.05} cx={960} y={330} size={60} rows={[[['メリークリスマス！ '], ['今週もお疲れ様', a], ['。']], [['もし今日'], ['たまたま', b], ['夜空いてたら、軽く乾杯しようよ']]]} />
    <Pin n={1} at={a} x={840} y={180} w={510} px={1060} dy={100} s="平日の流れを作る" /><Pin n={2} at={b} x={360} y={660} w={480} px={620} dy={-115} s="この一言を入れる" />
    {t > c - 0.2 && <><Svg><g opacity={on(t, c)}><rect x={960} y={646} width={620} height={130} rx={40} fill="none" stroke={PAPER} strokeWidth={5} strokeDasharray="16 14" strokeDashoffset={-t * 20} /><Tx x={1270} y={728} s={46} c={C.gray}>余計な気遣い</Tx><Cross x={1270} y={711} r={64} t={t} at={c + 0.5} w={18} /></g></Svg><Pin n={3} at={c + 0.4} x={1110} y={790} w={350} px={1270} dy={0} s="足さない" /></>}
  </AbsoluteFill>;
};

// 3029 風船で浮いていた2行に気遣いの重りがつき、重い箱になって落ちる
const S25: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('3029', '「急で'), b = K('3029', '「ご予定'), c = K('3029', '付け足した'), d = K('3029', '急に', 0), g = on(t, c + 0.1, 0.5), f = lin(t, c + 0.3, c + 0.8), y = 330 + on(t, a, 0.6) * 40 + on(t, b, 0.6) * 60 + Math.sin(t * 1.6) * 14 * (1 - g) + f * f * 215, shake = f >= 1 ? Math.sin((t - c) * 40) * 9 * Math.exp(-(t - c - 0.8) * 5) : 0, tel = K('3029', '急に自信');
  return <AbsoluteFill><Svg><Town t={t} ground={860} lit={1 - 0.6 * g} /><g transform={`translate(0,${shake})`}><Person t={t} who="m" x={330} y={490} s={0.8} arm={0.9 * (1 - g)} droop={g} col={hexMix(C.cyan, GY, g)} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const q = lin(t, c + 0.8, c + 1.7); return <circle key={i} cx={1120 + (i - 2.5) * (190 + q * 70)} cy={870 - Math.sin(q * 3.14) * 60} r={26 + q * 20} fill="#fff" opacity={q > 0 ? 0.6 * (1 - q) : 0} />; })}
    <g opacity={1 - g}>{[-300, 0, 300].map((q, i) => <Balloon key={q} x={1120 + q} y={y - 190 - (i === 1 ? 20 : 0)} s={0.72} c={[C.red, C.cyan, C.green][i]} str={110} />)}</g>
    <g transform={`translate(1120,${y})`}><rect x={mix(-500, -470, g)} y={-60} width={mix(1000, 940, g)} height={mix(170, 330, g)} rx={mix(44, 6, g)} fill={hexMix(MINT, '#4a554e', g)} stroke={g > 0.3 ? '#29332d' : 'none'} strokeWidth={14 * g} /><Tx x={-450} y={8} s={38} c={g > 0.5 ? PAPER : C.ink} a="start">メリークリスマス！ 今週もお疲れ様。</Tx><Tx x={-450} y={74} s={38} c={g > 0.5 ? PAPER : C.ink} a="start">もし今日たまたま夜空いてたら、軽く乾杯しようよ</Tx>
      {[['急ですみません', a], ['ご予定があれば気にしないでください', b]].map(([s, at], i) => { const k = on(t, at as number, 0.45); return <g key={i} opacity={k} transform={`translate(0,${(1 - k) * -260})`}><rect x={-458} y={mix(122, 104, g) + i * 78} width={i ? 740 : 350} height={66} rx={10} fill={C.red} /><Tx x={-436} y={mix(122, 104, g) + 46 + i * 78} s={38} a="start">{s as string}</Tx></g>; })}</g>
    {f >= 1 && <path d="M600 878L560 910M560 850l-52 14M1640 878l44 30M1680 850l52 12" stroke={PAPER} strokeWidth={8} strokeLinecap="round" />}
    </g>
  </Svg><Foot from={880} />
    <Label t={t} at={o + 0.05} until={a + 0.5} x={90} y={250} w={460} size={72} serif color={C.cyan}>軽い</Label>
    <Dim32 t={t} a={tel} b={L('3030') + 0.3} /><Telop32 t={t} at={Math.max(tel, d)} until={L('3030') + 0.3} fx="card" y={400} size={112} rows={[[['一気に', false], ['重く', true], ['なる', false]]]} />
  </AbsoluteFill>;
};

// 3030-3031 2行でピタッ → 彼女の指がすぐ動く
const S26: React.FC<P> = ({o}) => {
  const t = useT(o), a = L('3031'), b = K('3031', '相手にとって'), s = on(t, a - 0.1, 0.6), re = b + 1.1, [hx, hy] = hand(1500, 480, 0.86, 0.75, -1), stop = on(t, o + 0.35, 0.2);
  return <AbsoluteFill><Svg><rect width={1920} height={1080} fill="#5a0f1a" /><path d="M0 0H1920L0 900z" fill="#7a1220" /><g opacity={s}><Tree t={t} x={1780} y={890} s={0.9} /></g><Snow t={t} n={60} k={0.6} /><g opacity={s}><Person t={t} who="w" x={1500} y={480} s={0.86} look={-1} arm={0.75} talk={0.3} blush={on(t, re)} surprise={io(t, re, re + 1.4) * Math.abs(Math.sin(t * 6))} /><Hand x={hx} y={hy} s={1.15} rot={12} /></g>
    <g opacity={stop * (1 - s)} transform={`translate(${(1 - stop) * 600},0)`}><rect x={330} y={470} width={1260} height={26} rx={13} fill={C.cyan} />{[430, 1490].map((x) => <rect key={x} x={x} y={496} width={24} height={120} fill={C.gold} />)}</g>
  </Svg><Foot from={880} />
    <Wide t={t} at={a - 0.15} x={150} y={150} w={1130} h={690} rot={-1.5}><div style={{position: 'absolute', left: 40, bottom: 80, display: 'flex', alignItems: 'center', opacity: on(t, b, 0.3)}}>{t < re ? <div style={{display: 'flex', gap: 14, padding: '30px 38px', borderRadius: 40, background: PAPER}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 20, height: 20, borderRadius: 10, background: '#4d6357', transform: `translateY(${Math.sin(t * 7 - i) * 8}px)`}} />)}</div> : <div style={{padding: '22px 44px', borderRadius: 40, background: PAPER, color: C.red, fontFamily: F.sans, fontWeight: 900, fontSize: 68, transform: `scale(${back(lin(t, re, re + 0.4))})`, transformOrigin: '0 100%'}}>いいね！</div>}</div></Wide>
    <Sent t={t} at={o} cx={mix(960, 722, s)} y={mix(226, 290, s)} size={mix(58, 43, s)} rot={-1.5 * s} read={b - 0.3} rows={[[['メリークリスマス！ 今週もお疲れ様。']], [['もし今日たまたま夜空いてたら、軽く乾杯しようよ']]]} />
    <Telop32 t={t} at={o + 0.3} until={a} fx="ribbon" y={585} size={124} rows={[[['2行で', false], ['ピタッ', true], ['と止める', false]]]} />
  </AbsoluteFill>;
};

export const SCENES: Scene[] = [
  {from: 'chap', comp: S0}, {from: '3001', comp: S1, in: 'wipe'}, {from: '3003', comp: S2, in: 'slide'}, {from: '3004', comp: S3},
  {from: 'sec1', comp: Sec1, in: 'wipe'}, {from: '3005', comp: S5}, {from: '3007', comp: S6}, {from: '3008', comp: S7, in: 'slide'}, {from: '3010', comp: S8}, {from: '3012', comp: S9, in: 'slide'}, {from: '3013', comp: S10}, {from: '3014', comp: S11, in: 'wipe'}, {from: '3015', comp: S12},
  {from: 'sec2', comp: Sec2, in: 'wipe'}, {from: '3016', comp: S14}, {from: '3017', comp: S15}, {from: '3018', comp: S16, in: 'slide'}, {from: '3019', comp: S17}, {from: '3021', comp: S18, in: 'slide'}, {from: '3023', comp: S19},
  {from: 'sec3', comp: Sec3, in: 'wipe'}, {from: '3024', comp: S21}, {from: '3025', comp: S22}, {from: '3026', comp: S23, in: 'slide'}, {from: '3028', comp: S24}, {from: '3029', comp: S25}, {from: '3030', comp: S26},
];
