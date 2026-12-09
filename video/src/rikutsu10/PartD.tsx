// 恋と欲の化学 rikutsu-010「40代が勝てるアプリは2つだけ」パートD（第7章「1通目で、第一印象はひっくり返せない」・結び・エンドカード）。
// 文ごとの時間は episodes/rikutsu-010-app-long-message/video/partD_timeline.json。台本は 03_script_narration.txt（第7章・結び）。
// 010 の工夫（このパート）：
//   ①トーク画面そのものを主役にする（定型文がゴミ箱へ飛ぶ・長文の吹き出しが伸び続ける・何十往復の吹き出しが色あせる）
//   ②「半分も伝わらない」を、声・余裕・振る舞いの文字が画面に入った瞬間に半分だけ切れて見える形で見せる
//   ③誘いの一言を送った瞬間、スマホの画面から人影が歩き出して現実の店へ向かう（画面の外へ連れ出す）
//   ④結びの「今日変える3つ」を、チェックと同時にプロフィール画面そのものが書き換わる形で見せる
// 絵はすべて SVG/HTML の自作（外部の画像・実在アプリの画面なし）。画面の数字は台本にあるものだけ（2倍・4都市・1都市・3秒・5秒・44歳・50歳・3つ・3行）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Fig, Bust, Heart, Tag, Stamp, Dinner, Fork, Cal, ChapterCard, Slam, slamLands, SW, FactTelop, Telop2, TType,
  BigPhone, AppBar, ProfilePhoto, ProfileCard, NGFolder, CountUp, TrapHUD, PopChart, EndCard, useBokeh,
  APP, APP2, OK, NG, MAN, WOMAN, GRAY,
} from './Kit10';

export type Body10DProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );

// ---------- トーク画面の部品（BigPhone の中、390×780 の画面座標） ----------
/** 折り返すトークの吹き出し。me＝自分（ピンク・右）、相手（紺・左） */
const PB: React.FC<{y: number; p: number; me?: boolean; children: React.ReactNode; w?: number; size?: number; gray?: number; glow?: number; o?: number}> = ({y, p, me, children, w = 290, size = 23, gray = 0, glow = 0, o = 1}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', top: y, left: me ? undefined : 18, right: me ? 18 : undefined, maxWidth: w, opacity: cl(p * 1.5) * o, transform: `translateY(${(1 - p) * 22}px) scale(${0.86 + 0.14 * p})`, transformOrigin: me ? '100% 100%' : '0% 100%',
      padding: '12px 18px', borderRadius: 20, borderBottomRightRadius: me ? 6 : 20, borderBottomLeftRadius: me ? 20 : 6, background: me ? APP : '#2c3458', color: '#fff', fontFamily: SANS, fontSize: size, lineHeight: 1.45,
      filter: gray ? `grayscale(${gray}) brightness(${1 - 0.35 * gray})` : undefined, boxShadow: glow ? `0 0 ${20 + 20 * glow}px rgba(255,90,122,${0.6 * glow})` : '0 6px 16px rgba(0,0,0,0.35)'}}>
      {children}
    </div>
  );
/** 文字の代わりの灰色の行（長文の見た目。中身の文を作らない） */
const Bars: React.FC<{n: number; w?: number; seed?: number; c?: string}> = ({n, w = 250, seed = 1, c = 'rgba(255,255,255,0.75)'}) => (
  <div>
    {Array.from({length: Math.max(0, Math.floor(n))}, (_, i) => (
      <div key={i} style={{height: 11, borderRadius: 6, margin: '7px 0', background: c, width: i === Math.floor(n) - 1 ? w * (0.35 + 0.4 * ((i * 37 + seed * 13) % 10) / 10) : w * (0.86 + 0.14 * ((i * 53 + seed) % 7) / 7)}} />
    ))}
  </div>
);
const ChatHead: React.FC<{name?: string}> = ({name = 'Mさん'}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 74, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 24, borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(15,20,38,0.96)', zIndex: 2}}>
    <svg width={22} height={22} viewBox="-11 -11 22 22"><path d="M5,-9 L-4,0 L5,9" stroke={APP2} strokeWidth={3} fill="none" strokeLinecap="round" /></svg>
    <div style={{width: 44, height: 44, borderRadius: 22, background: 'linear-gradient(160deg,#f3c9c2,#a6708a)'}} />
    <span style={{fontFamily: SANS, fontSize: 25, color: '#fff', letterSpacing: 2}}>{name}</span>
  </div>
);
const InputBar: React.FC<{t: number; typing?: number}> = ({t, typing = 0}) => (
  <div style={{position: 'absolute', left: 14, right: 14, bottom: 16, height: 58, borderRadius: 29, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', paddingLeft: 22, zIndex: 2}}>
    {typing > 0 && <Bars n={1} w={190 * typing} />}
    <div style={{width: 3, height: 30, marginLeft: 6, background: APP2, opacity: Math.sin(t * 7) > 0 ? 1 : 0}} />
  </div>
);
/** ゴミ箱（SVG、x,y は底の中心） */
const Trash: React.FC<{x: number; y: number; s?: number; lid?: number; o?: number; glow?: number}> = ({x, y, s = 1, lid = 0, o = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={-90} rx={140} ry={120} fill={NG} opacity={0.12 * glow} style={{filter: 'blur(20px)'}} />
    <path d="M-80,-170 L80,-170 L66,0 L-66,0 Z" fill="#2a2f44" stroke="rgba(255,245,230,0.75)" strokeWidth={4} />
    {[-36, 0, 36].map((dx) => <line key={dx} x1={dx} y1={-145} x2={dx * 0.85} y2={-22} stroke="rgba(255,245,230,0.4)" strokeWidth={5} strokeLinecap="round" />)}
    <g transform={`rotate(${-38 * lid},-92,-176)`}>
      <rect x={-96} y={-192} width={192} height={18} rx={6} fill="#3a4060" stroke="rgba(255,245,230,0.75)" strokeWidth={4} />
      <rect x={-24} y={-208} width={48} height={18} rx={5} fill="none" stroke="rgba(255,245,230,0.75)" strokeWidth={4} />
    </g>
  </g>
);
/** パスタの皿（相手のプロフィール写真の中身） */
const Pasta: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={120} ry={52} fill="#f4efe6" />
    <ellipse cx={0} cy={6} rx={92} ry={36} fill="#e9e1d2" />
    {Array.from({length: 7}, (_, i) => (
      <path key={i} d={`M${-60 + i * 14},${8} q${18},-${26 + (i % 3) * 6} ${36},0 q${-14},${20} ${-30},${6}`} fill="none" stroke="#f1c46a" strokeWidth={6} strokeLinecap="round" />
    ))}
    {[[-30, -8], [20, -4], [4, 12]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill="#d8453a" />)}
    <path d={`M50,-40 q8,-${16 + 3 * Math.sin(t * 3)} 0,-30`} stroke="rgba(255,255,255,0.5)" strokeWidth={3} fill="none" />
    <path d={`M-40,-38 q-8,-${14 + 3 * Math.sin(t * 3 + 1)} 0,-28`} stroke="rgba(255,255,255,0.5)" strokeWidth={3} fill="none" />
  </g>
);
/** 店（現実の場所。暖かい灯りの窓と日よけ）。x,y は入口の下 */
const Shop: React.FC<{x: number; y: number; s?: number; t: number; o?: number; glow?: number}> = ({x, y, s = 1, t, o = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={-180} rx={330} ry={240} fill={C.goldHi} opacity={0.1 + 0.12 * glow + 0.03 * Math.sin(t * 2)} style={{filter: 'blur(30px)'}} />
    <rect x={-230} y={-380} width={460} height={380} fill="#241a22" stroke={C.gold} strokeWidth={3} />
    <path d="M-250,-380 L250,-380 L230,-320 L-230,-320 Z" fill={C.crimson} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-230 + i * 57.5},-320 q28.75,26 57.5,0`} fill={i % 2 ? C.crimson : '#f3ece0'} />)}
    <rect x={-200} y={-270} width={170} height={150} rx={6} fill={C.goldHi} opacity={0.55 + 0.1 * Math.sin(t * 2.4)} />
    <rect x={30} y={-270} width={170} height={150} rx={6} fill={C.goldHi} opacity={0.5 + 0.1 * Math.sin(t * 2.1 + 1)} />
    <rect x={-50} y={-150} width={100} height={150} rx={4} fill="#3a2a1c" stroke={C.goldHi} strokeWidth={3} />
    <circle cx={30} cy={-75} r={5} fill={C.goldHi} />
    <Fork x={-115} y={-195} s={0.9} color="#3a2a1c" />
  </g>
);
/** 4つの都市の印（地図は描かない。ピンだけ） */
const Pin: React.FC<{x: number; y: number; on: number; o?: number; t: number; ph?: number}> = ({x, y, on, o = 1, t, ph = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.5 + ph) * 4})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={40} ry={12} fill="#000" opacity={0.35} />
    {on > 0 && <circle cx={0} cy={-80} r={90 + 10 * Math.sin(t * 4)} fill={OK} opacity={0.18 * on} style={{filter: 'blur(14px)'}} />}
    <path d="M0,0 C-18,-34 -48,-56 -48,-90 A48,48 0 1 1 48,-90 C48,-56 18,-34 0,0 Z" fill={on > 0.5 ? OK : '#3a4058'} stroke={on > 0.5 ? '#fff' : 'rgba(255,245,230,0.5)'} strokeWidth={4} />
    <circle cx={0} cy={-92} r={18} fill={on > 0.5 ? '#fff' : '#1a1e30'} />
  </g>
);
/** 小さなプロフィール札（一括削除される側） */
const MiniCard: React.FC<{t: number; x: number; y: number; o?: number; dx?: number; rot?: number; ph?: number; gold?: number; label?: string}> = ({t, x, y, o = 1, dx = 0, rot = 0, ph = 0, gold = 0, label}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 110 + dx, top: y, width: 220, height: 300, borderRadius: 18, overflow: 'hidden', opacity: o, transform: `rotate(${rot}deg) translateY(${Math.sin(t * 1.3 + ph) * 4}px)`,
      background: '#161c33', border: `3px solid ${gold ? C.goldHi : 'rgba(255,255,255,0.2)'}`, boxShadow: gold ? `0 0 ${30 + 20 * gold}px rgba(255,217,138,${0.6 * gold})` : '0 10px 24px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 220, height: 210}}><ProfilePhoto t={t} w={220} h={210} mood={gold ? 'ok' : 'plain'} ph={ph} /></div>
      {label ? <div style={{position: 'absolute', left: 16, top: 222, fontFamily: SANS, fontSize: 30, color: gold ? C.goldHi : '#fff'}}>{label}</div> : <div style={{position: 'absolute', left: 16, top: 226, width: 120, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.35)'}} />}
      {!label && <div style={{position: 'absolute', left: 16, top: 254, width: 170, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.18)'}} />}
    </div>
  );
/** 年齢の壁（レンガ）。fall：崩れる 0〜1 */
const AgeWall: React.FC<{x: number; y: number; fall: number; t: number}> = ({x, y, fall, t}) => {
  const bricks = useMemo(() => {
    const q = rng(4410);
    return Array.from({length: 24}, (_, i) => ({r: Math.floor(i / 3), c: i % 3, vx: (q() - 0.5) * 380, rot: (q() - 0.5) * 140, d: q() * 0.25}));
  }, []);
  return (
    <g transform={`translate(${x},${y})`}>
      {bricks.map((b, i) => {
        const p = cl((fall - b.d) / 0.75);
        const bx = -90 + b.c * 60 + (b.r % 2 ? 15 : 0) + b.vx * p, by = -480 + b.r * 60 + p * p * (520 - b.r * 30);
        return <rect key={i} x={bx} y={by} width={56} height={54} rx={4} fill="#5a3a30" stroke="#c08060" strokeWidth={2} opacity={1 - 0.8 * p} transform={`rotate(${b.rot * p},${bx + 28},${by + 27})`} />;
      })}
      <text x={0} y={-500 - 6 * Math.sin(t * 2)} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill="#f0c8a8" opacity={1 - fall}>年齢の壁</text>
    </g>
  );
};

type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
type SlamT = {id: string; a: number; b: number; rows: SW[][]; size?: number; mode?: 'drop' | 'zoom'; y?: number};

// ---------- 本体 ----------
export const Body10D: React.FC<Body10DProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  // エンドカードはチャンネル登録の案内（917）の声と同時に出す。917 がなければ end から
  const END_ID = lines.some((l) => l.id === '917') ? '917' : 'end';
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.35, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;

  // ---- 強調テロップ（約3分で8個。型を続けて同じにしない） ----
  const TT: TTx[] = [
    {id: '714', a: S('714') + 0.1, b: E('714') + 0.5, parts: [['長文は、誠意ではなく「', false], ['必死さ', true], ['」', false]], type: 'stamp', size: 92},
    {id: '726', a: S('726') + 0.1, b: E('726') + 0.3, parts: [['アプリは、', false], ['会うための段取り', true], ['をする場所', false]], type: 'title', size: 86},
    {id: '908', a: at('908', 0.15), b: E('908') + 0.35, parts: [['足りなかったのは、', false], ['順番と戦場', true]], type: 'serif', size: 100},
    {id: '909', a: S('909') + 0.1, b: E('909') + 0.3, parts: [['変えるのは、', false], ['文章ではない', true]], type: 'chat', size: 100},
  ];
  const SL: SlamT[] = [
    {id: '712', a: S('712') - 0.05, b: E('712') + 0.4, rows: [[['メッセージで、', false]], [['第一印象は', false], ['ひっくり返せない', true]]], size: 108},
    {id: '731', a: S('731') + 0.05, b: E('732') + 0.5, rows: [[['恋愛は、', false], ['努力の量', false], ['ではなく', false]], [['努力する', false], ['「場所」', true], ['で決まる', false]]], size: 104},
    {id: '914', a: S('914') - 0.05, b: E('914') + 0.4, rows: [[['年上の男は、', false], ['画面の中で負けて、', false]], [['会えば', true], ['勝つ', true]]], size: 100, mode: 'zoom'},
  ];
  const FT = {a: at('710', 0.62), b: E('710') + 0.4};
  const winAll = [...TT.map((x) => ({a: x.a, b: x.b})), ...SL.map((x) => ({a: x.a, b: x.b})), FT];
  const dim = Math.max(0, ...winAll.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // 画面に語りと同じ言葉を大きく出している間は字幕を出さない
  const BIG: TelopWin[] = [{a: S('916') - 0.1, b: E('916') + 0.3, text: '恋にも欲にも、理屈があります'}];
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
    {a: FT.a, b: FT.b, text: '長文の努力は、ほぼ無意味'},
    ...BIG,
  ];

  // ---- 効果音の位置（ゴミ箱・一括削除）と山場の揺れ ----
  const TRASH = at('705', 0.74);
  const DEL = at('913', 0.62);
  const LANDS = SL.flatMap((x) => slamLands(x.a, x.rows));
  const BEATS = [TRASH, S('707') + 0.4, at('906', 0.62), DEL, S('730') + 0.6];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.5 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.8 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 9) : 0)));

  const bokeh = useBokeh(1010, 22);
  const tint = t < S('c9') - 0.5 ? APP : C.goldHi;

  const g = {
    S1: win('701', '702', 0.3, 0.35),
    S2: win('703', '705'),
    S3: win('706', '707', 0.3, 0.4),
    S4a: win('708', '709'),
    S4b: win('710', '710'),
    S5: win('711', '713'),
    S6: win('714', '715'),
    S7: win('716', '718'),
    S7b: win('719', '719'),
    S8: win('720', '722'),
    S9: win('723', '724'),
    S9b: win('725', '725'),
    S10: win('726', '726'),
    S11: win('727', '727'),
    S12: win('728', '729'),
    S13: win('730', '730'),
    S14: win('731', '732', 0.3, 0.6),
    Z1: win('901', '903', 0.4, 0.35),
    Z1b: win('904', '904'),
    Z2a: win('905', '905'),
    Z2b: win('906', '906'),
    Z2c: win('907', '908'),
    Z3a: win('909', '909'),
    Z3b: win('910', '912'),
    Z3c: win('913', '913'),
    Z4: win('914', '914'),
    Z5: win('915', '915'),
    Z6: win('916', '916', 0.3, 0.3),
  };
  const gEnd = [S(END_ID) - 0.3, duration] as const;
  const trapO = fadeWin(t, S('904') - 0.3, E('904') + 0.4, 0.35);

  // 定型文（704）
  const TEMPLATE = 'はじめまして！ プロフィールを見て素敵だなと思いました。よろしくお願いします！';
  const INVITE = '今度、その店に行きませんか？ 平日の夜なら合わせられますよ';

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 1200} warm={0.45 + 0.25 * Math.sin(t * 0.07)} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${50 + 20 * Math.sin(t * 0.05)}% 40%, ${tint}14 0%, transparent 70%)`}} />
          <Svg>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={b.c} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          <ChapterCard t={t} a={0} b={E('c7') + 0.25} no="第7章" num="07" title={['1通目で、', '第一印象はひっくり返せない']} size={76} color={APP} />
          <ChapterCard t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} no="結び" num="終" title={['変えるのは、文章ではない']} size={86} color={C.goldHi} />

          {/* ===== 701〜702：トーク画面の入力欄でカーソルが点滅。1通目、どう送る？ ===== */}
          <Shot t={t} w={g.S1} enter="rise" exit="whipL" cam={[1.0, 1.07, 0, -30, 10, -10]}>
            {(() => {
              const a = S('701'), b = S('702');
              return (
                <>
                  <BigPhone x={700} y={500} s={0.98} glow={0.4 + 0.2 * Math.sin(t * 2)}>
                    <ChatHead />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: SANS, fontSize: 22, color: 'rgba(255,255,255,0.55)', letterSpacing: 2}}>マッチしました</div>
                    <svg width={390} height={120} style={{position: 'absolute', top: 120}}><Heart x={195} y={50} s={1.6} color={APP} o={0.8 + 0.2 * Math.sin(t * 3)} /></svg>
                    <InputBar t={t} typing={0.2 * Math.abs(Math.sin(t * 1.2))} />
                  </BigPhone>
                  <svg width={W} height={H} style={{position: 'absolute'}}><Fig t={t} x={1260} y={880} s={1.9} color={MAN} lean={0.15} droop={0.4} reach={0.35} ph={1} /></svg>
                  <Label o={r(a + 0.2)} x={1350} y={200} text={<>1通目、<span style={{color: APP}}>どう送る？</span></>} size={64} />
                  <Tag x={1350} y={330} o={r(b + 0.2)} text="メッセージの正解" color={C.goldHi} size={44} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 703〜705：定型文 → コピペが量産される → ゴミ箱へ ===== */}
          <Shot t={t} w={g.S2} enter="whipL" exit="zoom" cam={[1.02, 1.08, 0, -20]}>
            {(() => {
              const a = S('703'), b = S('704'), c = S('705');
              const fly = ramp(t, TRASH - 0.45, TRASH);
              const lid = Math.max(ramp(t, TRASH - 0.8, TRASH - 0.5) * (1 - ramp(t, TRASH + 0.1, TRASH + 0.4)), 0);
              const copies = Math.floor(ramp(t, c + 0.2, c + 1.6) * 4);
              const bx = 700 - 215 + 20 + 390 - 18 - 300, by = 500 - 430 + 40 + 120;
              return (
                <>
                  <BigPhone x={700} y={500} s={0.98}>
                    <ChatHead />
                    {fly < 0.05 && (
                      <PB y={120} p={r(b + 0.1, 0.5)} me w={300}>{TEMPLATE}</PB>
                    )}
                    {Array.from({length: copies}, (_, i) => (
                      <PB key={i} y={300 + i * 90} p={fly < 0.05 ? 1 : 1 - fly} me w={300} gray={0.6} o={0.55}>
                        <Bars n={2} w={230} seed={i} />
                      </PB>
                    ))}
                    <InputBar t={t} />
                  </BigPhone>
                  {/* 飛んでいく吹き出し */}
                  {fly >= 0.05 && fly < 1 && (
                    <div style={{position: 'absolute', left: bx + (1340 - bx) * fly, top: by + (560 - by) * fly - Math.sin(Math.PI * fly) * 240, width: 300, transform: `scale(${1 - 0.8 * fly}) rotate(${fly * 220}deg)`, transformOrigin: '50% 50%',
                      padding: '12px 18px', borderRadius: 20, background: APP, color: '#fff', fontFamily: SANS, fontSize: 23, lineHeight: 1.45}}>{TEMPLATE}</div>
                  )}
                  <Svg>
                    <Trash x={1340} y={780} s={1.25} lid={lid} o={r(c + 0.6)} glow={t > TRASH ? Math.exp(-(t - TRASH) * 3) : 0} />
                  </Svg>
                  <Label o={r(a + 0.1)} x={1400} y={150} text={<>定型文は<span style={{color: NG}}>論外</span></>} size={70} />
                  <Tag x={1400} y={280} o={r(c + 0.2)} text="誰にでも送れるコピペ" color={GRAY} size={40} w={700} />
                  <Stamp x={1520} y={560} p={r(TRASH + 0.15, 0.3)} text="ゴミ箱行き" size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 706〜707：長く、丁寧に……吹き出しがどんどん伸びる → ハズレ ===== */}
          <Shot t={t} w={g.S3} enter="iris" exit="whipR" cam={[1.0, 1.05, 0, 0, 0, -20]}>
            {(() => {
              const a = S('706'), b = S('707');
              const grow = ramp(t, a + 0.2, b + 0.4);
              const n = 3 + grow * 30;
              const scroll = Math.max(0, n * 25 - 520);
              return (
                <>
                  <BigPhone x={700} y={500} s={0.98} tilt={Math.sin(t * 0.8) * 1.2}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 90 - scroll}}>
                      <PB y={0} p={r(a, 0.4)} me w={310}><Bars n={n} w={260} seed={3} /></PB>
                    </div>
                    <ChatHead />
                    <InputBar t={t} />
                  </BigPhone>
                  {['長く', '丁寧に', '誠意を込めて'].map((s, i) => (
                    <Tag key={s} x={1380} y={150 + i * 120} o={r(a + 0.3 + i * 0.8)} text={s} color={APP2} size={44} w={600} strike={r(b + 0.3, 0.4)} />
                  ))}
                  <Stamp x={1380} y={620} p={r(b + 0.25, 0.3)} text="ハズレ" size={96} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 708〜709：アメリカの出会い系サイトの研究。人気のある相手ほど2倍近い長さ ===== */}
          <Shot t={t} w={g.S4a} enter="flip" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('708'), b = S('709');
              const h1 = r(b + 0.4, 0.8), h2 = r(b + 1.0, 1.3);
              return (
                <>
                  <FactTelop t={t} a={a - 0.2} b={g.S4a[1] + 0.5} label="アメリカの出会い系サイトの研究" parts={[['メッセージの長さ', false]]} size={56} y={70} accent={APP} />
                  <Svg>
                    <line x1={420} y1={820} x2={1500} y2={820} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <rect x={560} y={820 - 220 * h1} width={240} height={220 * h1} rx={10} fill={GRAY} />
                    <rect x={1120} y={820 - 420 * h2} width={240} height={420 * h2} rx={10} fill={APP} style={{filter: `drop-shadow(0 0 20px ${APP})`}} />
                    {[0, 1, 2].map((i) => <rect key={i} x={1150} y={820 - 420 * h2 + 30 + i * 30} width={180 - i * 30} height={10} rx={5} fill="rgba(255,255,255,0.6)" opacity={h2} />)}
                    <rect x={590} y={820 - 220 * h1 + 30} width={170} height={10} rx={5} fill="rgba(255,255,255,0.6)" opacity={h1} />
                  </Svg>
                  <Label o={r(b + 0.2)} x={680} y={840} text="ふつうの相手へ" size={40} color={C.dim} font={SANS} />
                  <Label o={r(b + 0.6)} x={1240} y={840} text="人気のある相手へ" size={40} color={APP2} font={SANS} />
                  <div style={{position: 'absolute', left: 1240 - 300, top: 220, width: 600, opacity: r(b + 1.2)}}>
                    <CountUp t={t} a={b + 1.2} to={2} unit="倍近い長さ" size={130} color={C.key} dur={1.0} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 710：男性の長文で返信が増えたのは、4都市のうち1都市だけ ===== */}
          <Shot t={t} w={g.S4b} enter="whipL" exit="blur" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const a = S('710');
              const lit = r(at('710', 0.32), 0.5);
              const xs = [520, 820, 1120, 1420];
              return (
                <>
                  <div style={{position: 'absolute', left: 660, top: 80, width: 600, opacity: r(a)}}>
                    <CountUp t={t} a={a + 0.2} to={4} unit="都市" size={120} dur={0.8} label="男性が長文を送ったとき" />
                  </div>
                  <Svg>
                    {xs.map((x, i) => (
                      <g key={i}>
                        <Pin x={x} y={700} on={i === 2 ? lit : 0} o={r(a + 0.4 + i * 0.2)} t={t} ph={i} />
                        {i !== 2 && lit > 0.5 && <path d={`M${x - 26},560 L${x + 26},612 M${x + 26},560 L${x - 26},612`} stroke={NG} strokeWidth={9} strokeLinecap="round" opacity={r(at('710', 0.36) + i * 0.1, 0.3)} />}
                      </g>
                    ))}
                  </Svg>
                  <Label o={lit} x={1120} y={740} text={<>返信が増えたのは<span style={{color: OK, fontSize: 56}}>1都市</span>だけ</>} size={40} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 711〜713：チャンネルの見立て。写真と年齢で決まった評価は、文章でひっくり返らない ===== */}
          <Shot t={t} w={g.S5} enter="zoom" exit="whipL" cam={[1.0, 1.06, 20, -20]}>
            {(() => {
              const a = S('711'), c = S('713');
              const tryFlip = Math.sin(Math.max(0, t - a - 0.8) * 2.6) * 0.5 + 0.5;
              const flipAng = t > a + 0.8 && t < c ? 24 * tryFlip : 0;
              const plus = r(c + 0.3, 0.6), minus = r(at('713', 0.55), 0.8);
              return (
                <>
                  <Tag x={960} y={70} o={r(a)} text="ここからは、このチャンネルの見立て" color={C.goldHi} size={38} w={1000} />
                  <BigPhone x={620} y={540} s={0.88} tilt={-2}>
                    <AppBar />
                    <div style={{position: 'absolute', inset: 0, transform: `perspective(900px) rotateY(${flipAng}deg)`, transformOrigin: '0% 50%'}}>
                      <ProfileCard t={t} age="44歳" mood="selfie" ageGlow={0.6 + 0.3 * Math.sin(t * 3)} lines={['写真と年齢で', '評価はもう決まっている']} />
                    </div>
                  </BigPhone>
                  {/* 文章の吹き出しがカードを押し返そうとする */}
                  <div style={{position: 'absolute', left: 900, top: 380, opacity: r(a + 0.6) * (1 - r(c, 0.4)), transform: `translateX(${-20 * tryFlip}px)`}}>
                    <div style={{padding: '16px 22px', borderRadius: 20, background: APP, width: 260}}><Bars n={4} w={216} /></div>
                    <div style={{fontFamily: SANS, fontSize: 30, color: APP2, marginTop: 14, textAlign: 'center'}}>文章で挽回？</div>
                  </div>
                  {/* プラスは少し、マイナスは大きく */}
                  <Svg>
                    <g opacity={plus}>
                      <path d={`M1300,520 L1300,${520 - 90 * plus}`} stroke={OK} strokeWidth={26} strokeLinecap="round" />
                      <path d={`M1268,${548 - 90 * plus} L1300,${510 - 90 * plus} L1332,${548 - 90 * plus}`} fill="none" stroke={OK} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
                    </g>
                    <g opacity={minus}>
                      <path d={`M1560,360 L1560,${360 + 380 * minus}`} stroke={NG} strokeWidth={46} strokeLinecap="round" style={{filter: `drop-shadow(0 0 16px ${NG})`}} />
                      <path d={`M1505,${330 + 380 * minus} L1560,${400 + 380 * minus} L1615,${330 + 380 * minus}`} fill="none" stroke={NG} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
                    </g>
                  </Svg>
                  <Label o={plus} x={1300} y={560} text="プラスは少し" size={36} color={OK} font={SANS} />
                  <Label o={minus} x={1560} y={300} text="マイナスは大きい" size={36} color={NG} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 714〜715：長文を打ち続ける男 →「余裕のないおじさん」 ===== */}
          <Shot t={t} w={g.S6} enter="whipL" exit="iris" cam={[1.02, 1.08, 0, 20]}>
            {(() => {
              const b = S('715');
              const n = 2 + ramp(t, S('714'), E('715')) * 26;
              return (
                <>
                  <svg width={W} height={H} style={{position: 'absolute'}}>
                    <Bust t={t} x={560} y={700} s={2.4} color={MAN} bow={0.5 + 0.15 * Math.sin(t * 6)} />
                    {Array.from({length: 6}, (_, i) => <circle key={i} cx={420 + i * 50} cy={420 - ((t * 120 + i * 40) % 120)} r={6} fill="#7fd8ff" opacity={0.5 * (1 - ((t * 120 + i * 40) % 120) / 120)} />)}
                  </svg>
                  <BigPhone x={1180} y={500} s={0.9} glow={0.5}>
                    <ChatHead />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 90 - Math.max(0, n * 25 - 520)}}>
                      <PB y={0} p={1} me w={310}><Bars n={n} w={260} seed={7} /></PB>
                    </div>
                    <InputBar t={t} typing={Math.abs(Math.sin(t * 5))} />
                  </BigPhone>
                  <Tag x={1180} y={60} o={r(b + 0.3)} text="写真と年齢で決まった評価を、文章で挽回" color={GRAY} size={32} w={900} />
                  <Stamp x={600} y={260} p={r(at('715', 0.6), 0.3)} text="余裕のないおじさん" size={56} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 716〜718：相手のプロフィールから1つだけ拾う → 短くて具体的な一言 ===== */}
          <Shot t={t} w={g.S7} enter="iris" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('716'), b = S('717'), c = S('718');
              const toChat = ramp(t, c - 0.2, c + 0.3);
              const pick = r(at('717', 0.35), 0.5);
              return (
                <>
                  <BigPhone x={700} y={500} s={0.98} glow={0.3 + 0.4 * toChat}>
                    {/* 相手のプロフィール */}
                    <div style={{position: 'absolute', inset: 0, opacity: 1 - toChat, transform: `translateX(${-toChat * 390}px)`}}>
                      <AppBar />
                      <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 600, borderRadius: 26, overflow: 'hidden', background: '#161c33'}}>
                        <div style={{position: 'absolute', inset: 0, height: 380, background: 'linear-gradient(160deg,#ffd8a8,#c98a6a)'}} />
                        <svg width={342} height={380} style={{position: 'absolute'}}><Pasta x={171} y={210} s={1.15} t={t} /></svg>
                        <div style={{position: 'absolute', left: 22, top: 396, fontFamily: SANS, fontSize: 30, color: '#fff'}}>Mさん</div>
                        <div style={{position: 'absolute', left: 22, right: 22, top: 448}}><Bars n={3} w={290} c="rgba(255,255,255,0.35)" /></div>
                        {/* 1つだけ拾う丸 */}
                        <svg width={342} height={380} style={{position: 'absolute'}}>
                          <circle cx={171} cy={215} r={150 - 20 * pick} fill="none" stroke={C.key} strokeWidth={6} strokeDasharray={940} strokeDashoffset={940 * (1 - pick)} />
                        </svg>
                      </div>
                    </div>
                    {/* トーク画面 */}
                    <div style={{position: 'absolute', inset: 0, opacity: toChat, transform: `translateX(${(1 - toChat) * 390}px)`}}>
                      <ChatHead />
                      <PB y={130} p={r(c + 0.2, 0.5)} me w={300} size={25} glow={0.6}>写真のパスタ美味しそうですね、どこのお店ですか？</PB>
                      <PB y={300} p={r(at('718', 0.6), 0.5)} me w={300} size={25}>その店、ずっと行ってみたかったんです</PB>
                      <InputBar t={t} />
                    </div>
                  </BigPhone>
                  <Tag x={1380} y={180} o={r(a + 0.2)} text="長さ" color={GRAY} size={50} w={500} strike={r(a + 1.0, 0.4)} />
                  <Tag x={1380} y={330} o={r(b + 0.2)} text="プロフィールから1つだけ拾う" color={C.goldHi} size={40} w={800} />
                  <Tag x={1380} y={450} o={r(b + 1.0)} text="短く、具体的に" color={C.key} size={50} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 719：読むのに3秒、返すのに5秒 ===== */}
          <Shot t={t} w={g.S7b} enter="whipL" exit="zoom" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('719');
              const ring = (cx: number, p: number, col: string) => (
                <g>
                  <circle cx={cx} cy={430} r={190} fill="rgba(8,10,20,0.7)" stroke="rgba(255,245,230,0.25)" strokeWidth={14} />
                  <circle cx={cx} cy={430} r={190} fill="none" stroke={col} strokeWidth={14} strokeDasharray={1194} strokeDashoffset={1194 * (1 - p)} transform={`rotate(-90 ${cx} 430)`} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${col})`}} />
                </g>
              );
              const p3 = r(a + 0.1, 1.0), p5 = r(at('719', 0.45), 1.0);
              return (
                <>
                  <Svg>{ring(660, p3, C.goldHi)}{ring(1260, p5, APP)}</Svg>
                  <div style={{position: 'absolute', left: 660 - 200, top: 300, width: 400, opacity: r(a)}}><CountUp t={t} a={a + 0.1} to={3} unit="秒" size={170} dur={0.8} /></div>
                  <div style={{position: 'absolute', left: 1260 - 200, top: 300, width: 400, opacity: r(at('719', 0.45))}}><CountUp t={t} a={at('719', 0.45)} to={5} unit="秒" size={170} dur={0.8} color={APP} /></div>
                  <Label o={r(a)} x={660} y={680} text="読むのに" size={48} font={SERIFB} />
                  <Label o={r(at('719', 0.45))} x={1260} y={680} text="返すのに" size={48} font={SERIFB} />
                  <Label o={r(E('719') - 0.6)} x={960} y={110} text={<>これで<span style={{color: C.key}}>十分</span></>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 720〜722：マッチしたあとの鉄則。やり取りをダラダラ長引かせない ===== */}
          <Shot t={t} w={g.S8} enter="drop" exit="whipL" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const a = S('720'), b = S('721');
              const scroll = (t - a) * 90;
              return (
                <>
                  <BigPhone x={620} y={500} s={0.9}>
                    <ChatHead />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 100 - (scroll % 200)}}>
                      {Array.from({length: 10}, (_, i) => (
                        <PB key={i} y={i * 100} p={1} me={i % 2 === 0} w={220} gray={r(b, 0.8) * 0.7}><Bars n={1 + (i % 2)} w={170} seed={i} /></PB>
                      ))}
                    </div>
                    <InputBar t={t} />
                  </BigPhone>
                  <Label o={r(a + 0.1)} x={1340} y={170} text="マッチしたあとの" size={50} color={C.dim} />
                  <div style={{position: 'absolute', left: 1340 - 260, top: 260, width: 520, textAlign: 'center', opacity: r(a + 0.6), transform: `scale(${0.8 + 0.2 * out3(r(a + 0.6))})`,
                    fontFamily: SERIF, fontSize: 120, color: C.goldHi, letterSpacing: 20, textShadow: `0 0 40px ${C.gold}`}}>鉄則</div>
                  <Tag x={1340} y={480} o={r(b)} text="ダラダラ長引かせない" color={C.key} size={50} w={760} />
                  <Label o={r(S('722'))} x={1340} y={610} text="思い出してください" size={40} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 723〜724：画面の中の条件 ⇔ 会って話したあと。武器が発動するのは会ってから ===== */}
          <Shot t={t} w={g.S9} enter="iris" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('723'), b = S('724');
              const glow = r(b + 0.3, 0.8);
              return (
                <>
                  <Label o={r(a)} x={480} y={60} text="画面の中で、条件を見る" size={40} color={APP2} font={SANS} />
                  <Label o={r(a + 1.4)} x={1400} y={60} text="会って、話したあと" size={40} color={C.goldHi} font={SANS} />
                  <BigPhone x={480} y={560} s={0.82}>
                    <AppBar />
                    <ProfileCard t={t} age="44歳" mood="selfie" ageGlow={0.5} lines={['条件だけで', '判断される']} />
                  </BigPhone>
                  <Svg>
                    <line x1={940} y1={150} x2={940} y2={900} stroke="rgba(255,245,230,0.25)" strokeWidth={3} strokeDasharray="10 10" />
                    <g opacity={r(a + 1.4, 0.6)}>
                      <ellipse cx={1400 - 180} cy={520} rx={200 * glow} ry={220 * glow} fill={C.goldHi} opacity={0.25} style={{filter: 'blur(26px)'}} />
                      <Dinner t={t} x={1400} y={660} s={0.75} />
                      {Array.from({length: 4}, (_, i) => {
                        const k = ((t * 0.6 + i * 0.25) % 1);
                        return <Heart key={i} x={1580 + i * 22} y={470 - k * 180} s={0.7} o={glow * (1 - k)} />;
                      })}
                    </g>
                  </Svg>
                  <Tag x={1400} y={820} o={glow} text="年上の男の武器が発動" color={C.goldHi} size={36} w={700} />
                  <Stamp x={1400} y={330} p={r(at('723', 0.7), 0.3)} text="まったくの別物" size={52} color={C.key} rot={-6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 725：声・余裕・振る舞いが、文字のやり取りでは半分も伝わらない ===== */}
          <Shot t={t} w={g.S9b} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('725');
              const items = ['落ち着いた声', '余裕', 'スマートな振る舞い'];
              const into = (i: number) => r(at('725', 0.3) + i * 0.4, 0.6);
              return (
                <>
                  {items.map((s, i) => (
                    <Tag key={s} x={480} y={200 + i * 150} o={r(a + i * 0.4) * (1 - 0.6 * into(i))} text={s} color={C.goldHi} size={46} w={600} />
                  ))}
                  <Svg>
                    {items.map((_, i) => <path key={i} d={`M${760},${235 + i * 150} L${1060},${235 + i * 150}`} stroke={C.goldHi} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-t * 60} opacity={into(i)} />)}
                  </Svg>
                  <BigPhone x={1340} y={480} s={0.88}>
                    <ChatHead />
                    {items.map((s, i) => (
                      <div key={s} style={{position: 'absolute', left: 30, top: 150 + i * 140, opacity: into(i), fontFamily: SERIFB, fontSize: 40, color: '#fff', whiteSpace: 'nowrap', clipPath: 'inset(0 0 48% 0)'}}>{s}</div>
                    ))}
                    {items.map((s, i) => (
                      <div key={s + 'g'} style={{position: 'absolute', left: 30, top: 150 + i * 140, opacity: into(i) * 0.2, fontFamily: SERIFB, fontSize: 40, color: '#fff', whiteSpace: 'nowrap', clipPath: 'inset(52% 0 0 0)'}}>{s}</div>
                    ))}
                    <InputBar t={t} />
                  </BigPhone>
                  <Label o={r(at('725', 0.75))} x={1340} y={880} text={<>文字では<span style={{color: C.key}}>半分も伝わらない</span></>} size={42} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 726：アプリは会うための段取りをする場所（強調テロップの下） ===== */}
          <Shot t={t} w={g.S10} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <BigPhone x={560} y={500} s={0.8}><ChatHead /><InputBar t={t} /></BigPhone>
            <Svg>
              <Cal x={1000} y={480} s={2.2} />
              <Shop x={1460} y={760} s={0.9} t={t} />
            </Svg>
          </Shot>

          {/* ===== 727：何十往復もダラダラ → 色あせて「ただの44歳」として消える ===== */}
          <Shot t={t} w={g.S11} enter="whipR" exit="blur" cam={[1.0, 1.1]}>
            {(() => {
              const a = S('727');
              const fade = r(at('727', 0.45), 1.6);
              const scroll = (t - a) * 260;
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.75 * r(at('727', 0.8), 0.8), transform: `scale(${1 - 0.15 * r(at('727', 0.8), 0.8)})`, transformOrigin: '700px 500px'}}>
                    <BigPhone x={700} y={500} s={0.98}>
                      <ChatHead />
                      <div style={{position: 'absolute', left: 0, right: 0, top: 100 - (scroll % 600)}}>
                        {Array.from({length: 16}, (_, i) => (
                          <PB key={i} y={i * 95} p={1} me={i % 2 === 0} w={230} gray={fade}><Bars n={1 + ((i * 3) % 2)} w={180} seed={i} /></PB>
                        ))}
                      </div>
                    </BigPhone>
                  </div>
                  <Label o={r(a + 0.2)} x={1400} y={170} text="何十往復も、ダラダラ" size={56} color={C.dim} />
                  <Svg>
                    {Array.from({length: 8}, (_, i) => {
                      const k = ((t * 0.9 + i / 8) % 1);
                      return <path key={i} d={`M1240,${330 + i * 6} q160,${-40 + k * 80} 320,0`} stroke={GRAY} strokeWidth={3} fill="none" opacity={0.4 * (1 - fade)} />;
                    })}
                  </Svg>
                  <div style={{position: 'absolute', left: 1400 - 260, top: 420, width: 520, height: 120, opacity: r(at('727', 0.55)) * (1 - 0.6 * r(E('727') - 0.6, 0.6)), filter: `grayscale(${fade})`, transform: `translateY(${Math.sin(t * 1.4) * 5}px)`,
                    textAlign: 'center', fontFamily: SERIF, fontSize: 84, color: C.ink, letterSpacing: 6}}>ただの<span style={{color: C.key}}>44歳</span></div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 728〜729：食べ物の話が出たら、すかさず誘う ===== */}
          <Shot t={t} w={g.S12} enter="iris" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('728'), b = S('729');
              return (
                <>
                  <BigPhone x={760} y={500} s={0.98} glow={0.3 + 0.5 * r(b + 0.3)}>
                    <ChatHead />
                    <PB y={110} p={r(a + 0.1)} me w={220}><Bars n={1} w={160} /></PB>
                    <PB y={190} p={r(a + 0.5)} w={240}><Bars n={1} w={180} /></PB>
                    <PB y={270} p={r(a + 1.0)} w={280}>
                      <span style={{display: 'inline-flex', alignItems: 'center', gap: 10}}>
                        <svg width={40} height={40} viewBox="-50 -50 100 100"><Fork x={0} y={0} s={0.9} color={C.goldHi} /></svg>
                        <Bars n={1} w={170} />
                      </span>
                    </PB>
                    <PB y={400} p={r(b + 0.1, 0.5)} me w={310} size={25} glow={0.6 + 0.3 * Math.sin(t * 4)}>{INVITE}</PB>
                    <InputBar t={t} />
                  </BigPhone>
                  <Tag x={1430} y={180} o={r(a + 0.2)} text="数往復" color={GRAY} size={44} w={500} />
                  <Tag x={1430} y={300} o={r(at('728', 0.4))} text="相手の好きな食べ物の話" color={C.goldHi} size={40} w={700} />
                  <Label o={r(at('728', 0.75))} x={1430} y={440} text={<>→ <span style={{color: C.key}}>すかさず誘う</span></>} size={64} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 730：スマホの画面から、現実の店へ人影が出ていく ===== */}
          <Shot t={t} w={g.S13} enter="fade" exit="whipL" cam={[1.0, 1.08, 0, -60]}>
            {(() => {
              const a = S('730');
              const step = ramp(t, a + 0.3, E('730') + 0.2);
              const out = ramp(t, a + 0.3, a + 1.0);
              const mx = 520 + step * 760, wx = 1380;
              return (
                <>
                  <BigPhone x={520} y={500} s={0.85} glow={0.6 * (1 - step)}>
                    <ChatHead />
                    <PB y={130} p={1} me w={310} size={23}>{INVITE}</PB>
                    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 60%, rgba(255,217,138,${0.5 * out * (1 - step)}), transparent 60%)`}} />
                  </BigPhone>
                  <Svg>
                    <Shop x={1520} y={860} s={1.0} t={t} glow={step} />
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Fig t={t} x={mx} y={860} s={1.6 - 0.2 * (1 - out)} color={MAN} walk={step < 1 ? 1 : 0} o={out} />
                    <Fig t={t} x={wx + 260} y={860} s={1.5} color={WOMAN} female dir={-1} o={r(a + 1.5, 0.6)} ph={2} />
                  </Svg>
                  <Label o={r(at('730', 0.5))} x={960} y={90} text={<>ここから、<span style={{color: C.goldHi}}>本当の勝負</span>が始まる</>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 731〜732：努力の量ではなく、努力する場所（強調テロップの下） ===== */}
          <Shot t={t} w={g.S14} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <BigPhone x={480} y={500} s={0.8} o={0.8}>
              <ChatHead />
              <PB y={100} p={1} me w={300} gray={0.8}><Bars n={20} w={250} /></PB>
            </BigPhone>
            <Svg><Shop x={1440} y={860} s={1.0} t={t} glow={1} /></Svg>
          </Shot>

          {/* ===== 901〜903：いいねが返ってこない理由。年齢のせいでも、文章力のせいでもない ===== */}
          <Shot t={t} w={g.Z1} enter="rise" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('901'), b = S('902'), c = S('903');
              return (
                <>
                  <BigPhone x={560} y={500} s={0.9}>
                    <AppBar />
                    <svg width={390} height={500} style={{position: 'absolute', top: 160}}>
                      <Heart x={195} y={170} s={3.4} color={APP} outline o={0.6 + 0.3 * Math.sin(t * 2.5)} />
                    </svg>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: 'rgba(255,255,255,0.6)', letterSpacing: 3}}>いいねが返ってこない</div>
                  </BigPhone>
                  <Label o={r(a + 0.3)} x={1340} y={140} text={<>理由は、<span style={{color: C.goldHi}}>もうはっきりした</span></>} size={56} />
                  <Tag x={1340} y={330} o={r(b + 0.1)} text="年齢のせい" color={GRAY} size={56} w={600} strike={r(at('902', 0.75), 0.35)} />
                  <Tag x={1340} y={490} o={r(c + 0.05)} text="文章力のせい" color={GRAY} size={56} w={600} strike={r(at('903', 0.7), 0.35)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 904：年齢の数字が真っ先に晒される場所で、「おじさん」のラベル ===== */}
          <Shot t={t} w={g.Z1b} enter="punch" exit="zoom" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const a = S('904');
              return (
                <>
                  <Svg><path d={`M960,-40 L640,980 L1280,980 Z`} fill={C.goldHi} opacity={0.07 + 0.02 * Math.sin(t * 2)} /></Svg>
                  <BigPhone x={960} y={520} s={0.98} glow={0.6}>
                    <AppBar />
                    <ProfileCard t={t} age="44歳" mood="blank" ageGlow={r(a + 0.3, 0.6)} lines={['趣味：', '仕事：']} stamp="おじさん" stampP={r(at('904', 0.55), 0.35)} stampColor={NG} />
                  </BigPhone>
                  <Tag x={420} y={300} o={r(a + 0.5)} text="年齢の数字が真っ先に晒される" color={APP2} size={34} w={620} />
                  <Tag x={1500} y={620} o={r(at('904', 0.6))} text="ラベルを貼られたまま戦っていた" color={NG} size={34} w={640} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 905：男の人気は50歳まで上がり続ける（グラフの再登場） ===== */}
          <Shot t={t} w={g.Z2a} enter="flip" exit="fade" cam={[0.98, 1.03]}>
            <PopChart p={1} pm={ramp(t, S('905') + 0.1, E('905') + 0.1)} />
          </Shot>

          {/* ===== 906：会って話せば「年齢の壁」が崩れる ===== */}
          <Shot t={t} w={g.Z2b} enter="whipL" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const fall = ramp(t, at('906', 0.55), at('906', 0.55) + 1.4);
              return (
                <Svg>
                  <ellipse cx={960} cy={820} rx={620} ry={40} fill="#000" opacity={0.3} />
                  <Fig t={t} x={640} y={840} s={2.0} color={MAN} lean={0.1 * fall} />
                  <Fig t={t} x={1280} y={840} s={2.0} color={WOMAN} female dir={-1} ph={2} lean={0.15 * fall} />
                  <AgeWall x={960} y={840} fall={fall} t={t} />
                  {fall > 0.6 && Array.from({length: 4}, (_, i) => {
                    const k = ((t * 0.6 + i * 0.25) % 1);
                    return <Heart key={i} x={930 + i * 22} y={500 - k * 160} s={0.8} o={(fall - 0.6) * 2.5 * (1 - k)} />;
                  })}
                </Svg>
              );
            })()}
          </Shot>

          {/* ===== 907〜908：武器はもともとあなたの中に。足りなかったのは順番と戦場 ===== */}
          <Shot t={t} w={g.Z2c} enter="iris" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('907');
              const core = r(a + 0.4, 1.0);
              return (
                <>
                  <Svg>
                    <circle cx={960} cy={560} r={260 * core} fill={C.goldHi} opacity={0.18} style={{filter: 'blur(40px)'}} />
                    <Fig t={t} x={960} y={880} s={2.6} color={MAN} />
                    <circle cx={960} cy={560} r={30 + 8 * Math.sin(t * 4)} fill={C.goldHi} opacity={core} style={{filter: `drop-shadow(0 0 30px ${C.goldHi})`}} />
                  </Svg>
                  {['落ち着いた声', '余裕', 'スマートな振る舞い'].map((s, i) => (
                    <Tag key={s} x={i === 1 ? 1460 : 460} y={i === 2 ? 560 : 260 + (i === 1 ? 140 : 0)} o={r(a + 0.8 + i * 0.4)} text={s} color={C.goldHi} size={40} w={560} />
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 909：変えるのは文章ではない（強調テロップの下） ===== */}
          <Shot t={t} w={g.Z3a} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <BigPhone x={960} y={500} s={0.85} o={0.8}><ChatHead /><PB y={110} p={1} me w={300} gray={0.7}><Bars n={10} w={250} /></PB></BigPhone>
          </Shot>

          {/* ===== 910〜912：今日変える3つ。チェックと同時にプロフィール画面が書き換わる ===== */}
          <Shot t={t} w={g.Z3b} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const ats = [S('910'), S('911'), S('912')];
              const items = ['戦うアプリ', '1枚目の写真', '趣味欄の3行'];
              const ph = r(ats[1] + 0.2, 0.5), hob = r(ats[2] + 0.2, 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: 170, top: 150, width: 700, padding: '30px 36px 20px', borderRadius: 12, background: 'linear-gradient(160deg, rgba(20,26,48,0.92), rgba(8,10,20,0.92))', border: `1.5px solid ${C.gold}`}}>
                    <div style={{fontFamily: SANS, fontSize: 34, color: C.gold, letterSpacing: 8}}>今日変える<span style={{color: C.key, fontSize: 44}}>3つ</span></div>
                    <div style={{height: 1, background: `linear-gradient(90deg, ${C.gold}, transparent)`, margin: '16px 0 8px'}} />
                    {items.map((s, i) => {
                      const ap = r(ats[i] - 0.4, 0.3), ck = r(ats[i] + 0.2, 0.35);
                      const on = t >= ats[i] && (i === 2 || t < ats[i + 1]);
                      return (
                        <div key={s} style={{display: 'flex', alignItems: 'center', gap: 24, height: 104, opacity: 0.25 + 0.75 * ap, borderRadius: 8, padding: '0 12px', background: on ? 'rgba(255,190,120,0.12)' : 'transparent'}}>
                          <svg width={56} height={56}>
                            <rect x={3} y={3} width={50} height={50} rx={8} fill="none" stroke={on ? C.goldHi : 'rgba(255,245,230,0.6)'} strokeWidth={3} />
                            <path d="M12,30 L24,42 L46,12" fill="none" stroke={C.key} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - ck)} />
                          </svg>
                          <span style={{fontFamily: SERIFB, fontSize: 52, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 3}}>{s}</span>
                        </div>
                      );
                    })}
                  </div>
                  <BigPhone x={1380} y={500} s={0.92} glow={0.3 + 0.4 * hob}>
                    <AppBar title={t < ats[0] + 0.3 ? 'マッチングアプリ' : '40代が勝てるアプリ'} color={t < ats[0] + 0.3 ? APP : C.goldHi} />
                    <div style={{position: 'absolute', inset: 0, opacity: 1 - ph}}>
                      <ProfileCard t={t} age="44歳" mood="selfie" lines={hob > 0.5 ? [] : ['趣味：特になし']} />
                    </div>
                    <div style={{position: 'absolute', inset: 0, opacity: ph}}>
                      <ProfileCard t={t} age="44歳" mood="ok" lines={[]} />
                    </div>
                    <div style={{position: 'absolute', left: 46, right: 46, top: 514, opacity: hob}}>
                      {[0, 1, 2].map((i) => <div key={i} style={{opacity: r(ats[2] + 0.3 + i * 0.25, 0.3), height: 12, borderRadius: 6, margin: '10px 0', background: C.goldHi, width: `${[92, 80, 64][i]}%`}} />)}
                    </div>
                  </BigPhone>
                </>
              );
            })()}
          </Shot>

          {/* ===== 913：もう数字だけで一括削除される男ではない ===== */}
          <Shot t={t} w={g.Z3c} enter="zoom" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const sweep = ramp(t, DEL - 0.1, DEL + 0.6);
              const others = [[360, 170], [660, 170], [1260, 170], [1560, 170], [360, 520], [1560, 520]];
              return (
                <>
                  {others.map(([x, y], i) => (
                    <MiniCard key={i} t={t} x={x} y={y} ph={i} o={1 - sweep} dx={(x < 960 ? -1 : 1) * 500 * sweep} rot={(x < 960 ? -1 : 1) * 30 * sweep} />
                  ))}
                  <MiniCard t={t} x={960} y={300} gold={r(DEL + 0.2, 0.6)} label="44歳" />
                  <div style={{position: 'absolute', left: 960 - 160, top: 300, width: 320}}>
                    <Stamp x={160} y={130} p={r(DEL + 0.6, 0.3)} text="残る" size={64} color={C.goldHi} rot={-10} />
                  </div>
                  <Svg><NGFolder x={960} y={800} s={0.6} o={1 - r(DEL + 0.8, 0.5)} fill={0.2} lid={0} label="一括削除" /></Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 914：年上の男は、画面の中で負けて、会えば勝つ（強調テロップの下） ===== */}
          <Shot t={t} w={g.Z4} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <BigPhone x={460} y={500} s={0.8} o={0.8}><AppBar /><ProfileCard t={t} age="44歳" mood="selfie" ageGlow={0.6} /></BigPhone>
            <Svg><Dinner t={t} x={1420} y={680} s={0.75} /></Svg>
          </Shot>

          {/* ===== 915：会うところまで、自分の手でスマートに連れていく ===== */}
          <Shot t={t} w={g.Z5} enter="whipL" exit="fade" cam={[1.0, 1.07, 0, -50]}>
            {(() => {
              const a = S('915');
              const step = ramp(t, a + 0.2, E('915') + 0.3);
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Shop x={1560} y={860} s={1.0} t={t} glow={step} />
                    <Fig t={t} x={420 + step * 760} y={860} s={1.6} color={MAN} walk={1} />
                    <Fig t={t} x={250 + step * 720} y={860} s={1.5} color={WOMAN} female walk={1} ph={1.3} />
                  </Svg>
                  <Label o={r(a + 0.4)} x={960} y={110} text={<>会うところまで、<span style={{color: C.goldHi}}>スマートに連れていく</span></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 916：恋にも欲にも、理屈があります ===== */}
          <Shot t={t} w={g.Z6} enter="fade" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('916');
              const ch = Array.from('恋にも欲にも、理屈があります。');
              return (
                <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{marginTop: -60, fontFamily: SERIF, fontSize: 112, letterSpacing: 8, whiteSpace: 'nowrap'}}>
                    {ch.map((s, i) => {
                      const p = r(a + i * 0.07, 0.35);
                      const key = s === '理' || s === '屈';
                      return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, color: key ? C.key : s === '恋' ? C.crimsonHi : s === '欲' ? C.goldHi : '#fff', textShadow: key ? '0 0 30px rgba(255,90,30,0.6)' : '0 0 24px rgba(255,214,150,0.35)'}}>{s}</span>;
                    })}
                  </div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* エンドカード（チャンネル登録の案内の声と同時に出す） */}
          <EndCard t={t} from={gEnd[0]} endAt={S(END_ID)} duration={duration} />

          <TrapHUD t={t} o={trapO} cur={3} />
        </AbsoluteFill>

        {/* 山場の光 */}
        <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.16 * flash, pointerEvents: 'none'}} />

        {/* 強調テロップ */}
        {TT.map((x) => <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />)}
        <FactTelop t={t} a={FT.a} b={FT.b} label="全体で見ると" parts={[['長文の努力は、', false], ['ほぼ無意味', true]]} size={96} y={360} accent={C.key} />
        {SL.map((x) => <Slam key={x.id} t={t} a={x.a} b={x.b} rows={x.rows} size={x.size} mode={x.mode} y={x.y} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} />
      {/* パートの頭は黒から、最後は 'end' 枠の終わりで暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu10D: React.FC<Body10DProps> = (p) => {
  useFonts();
  return <Body10D {...p} />;
};
