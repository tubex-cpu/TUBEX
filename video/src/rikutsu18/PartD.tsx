// 恋と欲の化学 rikutsu-018「両想いなのに始まらない大人の男女」パートD（結び・エンドカード）。
// 文ごとの時間は episodes/rikutsu-018-mutual-feelings/video/partD_timeline.json。台本は 03_script_narration.txt（結び、v5）。
// 018 の工夫：2人の心拍ライン（PulsePair）。結びの 901 で「ほぼ揃う」まで戻り、907「先に『あなただけ』を見せた側から始まります」で
//   完全に揃って金色に光る。ここで動画を締める（パートA 007 で一度揃い、第1章の放置でずれ、第4章で段階ごとに上がってきた流れの着地）。
// 強調テロップ Telop18：パートDは key＝halo、fx は shadow・dust・breath を各1回（orbit・bloom は使わない）。
// 908〜910 とエンドカードは 012 の結びと同じ扱い（908＝1字ずつ出る締めの言葉で字幕は出さない、910 の声と同時にエンドカード）。
// 絵はすべて SVG/HTML の自作（顔なしの人影）。画面の数字・年代は台本の語りにあるものだけ（40代・50代・半年・第4段階）。
// 第4章以外では段階の名前を出さない（906 の階段は名前なし）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Fig, Heart, ChapterCard, EndCard, useBokeh, MAN, WOMAN, GRAY,
} from '../rikutsu10/Kit10';
import {PulsePair, Telop18, T18, t18win, keyv, mix12, HIM, HER, GOLD18, KEYC18, COLD18} from './Kit18';

export type Body18DProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );
/** 小さな札（場面の中の補助の言葉）。strike：取り消し線 */
const Chip: React.FC<{o: number; x: number; y: number; text: React.ReactNode; col?: string; size?: number; strike?: number; glow?: number; dim?: number}> = ({o, x, y, text, col = GOLD18, size = 40, strike = 0, glow = 0, dim = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * out3(o)})`, opacity: cl(o * 1.4) * (1 - 0.55 * dim), whiteSpace: 'nowrap'}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: '#fff', letterSpacing: 3, padding: '12px 28px', borderRadius: 16, border: `2.5px solid ${col}`, background: 'rgba(8,10,20,0.78)',
        boxShadow: glow > 0 ? `0 0 ${20 + 30 * glow}px ${col}` : '0 10px 26px rgba(0,0,0,0.45)'}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 12, top: '52%', height: 6, width: `calc(${strike * 100}% - 24px)`, background: GOLD18, boxShadow: `0 0 12px ${GOLD18}`}} />}
      </span>
    </div>
  );

/** 駅前の喫茶店の小さなテーブルとカップ（湯気が揺れる） */
const CafeTable: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={210} ry={26} fill="#3a2a22" />
    <rect x={-200} y={-6} width={400} height={16} rx={8} fill="#5a4030" />
    <rect x={-10} y={10} width={20} height={150} fill="#3a2a22" />
    <rect x={-70} y={154} width={140} height={12} rx={6} fill="#3a2a22" />
    {[-90, 90].map((cx, i) => (
      <g key={i} transform={`translate(${cx},-6)`}>
        <path d="M-26,-40 L26,-40 L20,0 L-20,0 Z" fill="#e9dcc0" />
        <path d="M26,-32 Q44,-30 40,-16 Q36,-6 22,-8" fill="none" stroke="#e9dcc0" strokeWidth={6} />
        {[0, 1].map((k) => (
          <path key={k} d={`M${-8 + k * 14},-50 Q${-16 + k * 14 + Math.sin(t * 2 + i + k) * 8},-80 ${-6 + k * 14},-110`} fill="none" stroke="rgba(255,240,220,0.35)" strokeWidth={4} strokeLinecap="round" />
        ))}
      </g>
    ))}
  </g>
);

/** 夜の窓辺の壁掛けカレンダー（flip：めくれた枚数・小数で途中） */
const Calendar: React.FC<{x: number; y: number; flip: number; o?: number}> = ({x, y, flip, o = 1}) => {
  const n = Math.floor(flip), q = flip - n;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <rect x={-130} y={-10} width={260} height={300} rx={12} fill="#e9e2d2" />
      <rect x={-130} y={-10} width={260} height={64} rx={12} fill={C.crimson} />
      {[-70, 70].map((cx) => <circle key={cx} cx={cx} cy={-12} r={10} fill="#1a1426" />)}
      {Array.from({length: 20}).map((_, i) => <rect key={i} x={-104 + (i % 5) * 44} y={80 + Math.floor(i / 5) * 46} width={30} height={26} rx={4} fill="#bdb4a2" opacity={0.6 + 0.1 * ((i + n) % 3)} />)}
      {q > 0 && (
        <g transform={`translate(0,-10) scale(1,${1 - q})`} opacity={1 - q * 0.6}>
          <rect x={-130} y={0} width={260} height={300} rx={12} fill="#f3ecdc" />
          <rect x={-130} y={0} width={260} height={64} rx={12} fill={C.crimsonHi} />
        </g>
      )}
    </g>
  );
};

/** 止まっていた時計（run：動き出し 0〜1） */
const Clock: React.FC<{t: number; x: number; y: number; r?: number; run: number; t0: number}> = ({t, x, y, r = 90, run, t0}) => {
  const tt = Math.max(0, t - t0) * run;
  const mAng = -60 + tt * 140, hAng = 120 + tt * 12;
  const col = mix12('#8a92aa', GOLD18, run);
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r + 30} fill={GOLD18} opacity={0.12 * run} style={{filter: 'blur(18px)'}} />
      <circle r={r} fill="rgba(10,12,24,0.85)" stroke={col} strokeWidth={6} />
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * (r - 14)} y1={Math.sin(a) * (r - 14)} x2={Math.cos(a) * (r - 4)} y2={Math.sin(a) * (r - 4)} stroke={col} strokeWidth={i % 3 ? 3 : 6} />;
      })}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={col} strokeWidth={8} strokeLinecap="round" transform={`rotate(${hAng})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={col} strokeWidth={5} strokeLinecap="round" transform={`rotate(${mAng})`} />
      <circle r={8} fill={col} />
    </g>
  );
};

/** 高評価（親指）の自作アイコン */
const ThumbIcon: React.FC<{col: string}> = ({col}) => (
  <g fill={col}>
    <rect x={-46} y={-6} width={22} height={56} rx={5} />
    <path d="M-18,-4 L4,-46 Q12,-62 24,-54 Q32,-48 26,-30 L20,-12 L44,-12 Q60,-12 56,6 L48,40 Q44,52 30,52 L-18,52 Z" />
  </g>
);
/** ハイプ（上向きの光の矢印）の自作アイコン */
const HypeIcon: React.FC<{col: string; t: number}> = ({col, t}) => (
  <g>
    <path d="M0,-58 L40,-6 L16,-6 L16,48 L-16,48 L-16,-6 L-40,-6 Z" fill={col} />
    {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 52},${-30 + Math.sin(t * 4 + sg) * 4} l${sg * 12},-12 M${sg * 58},${4 + Math.sin(t * 4 + sg) * 4} l${sg * 16},0`} stroke={col} strokeWidth={6} strokeLinecap="round" />)}
  </g>
);

// ---------- 本体 ----------
export const Body18D: React.FC<Body18DProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const wn = (a: string, b: string, pre = 0.3, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const subAt = (id: string, n: number) => {
    const ss = subs.filter((s) => s.start >= S(id) - 0.01 && s.start < E(id) - 0.05);
    return ss[n] ? ss[n].start : S(id);
  };
  const subHas = (txt: string, fb: number) => subs.find((s) => s.text.includes(txt))?.start ?? fb;
  /** 文の中の語が読まれる時刻（文字の位置から比例で見積もる） */
  const kw = (id: string, word: string) => {
    const l = L(id), i = l.text.indexOf(word);
    return i < 0 ? l.start : l.start + (l.end - l.start) * i / l.text.length;
  };

  // ---- 強調テロップ（key は halo、fx は shadow → dust → breath を各1回） ----
  const TEL: (T18 & {dimK?: number})[] = [
    {a: subAt('901', 2) - 0.05, b: E('901') + 0.33, fx: 'shadow', key: 'halo', size: 104, rows: [[['隠そうとしても', false]], [['行動', true], ['に出ます', false]]], dimK: 0.75},
    {a: subAt('904', 3) - 0.05, b: E('904') + 0.33, fx: 'dust', key: 'halo', size: 104, rows: [[['後悔するほうが、', false]], [['ずっときつい', true]]], dimK: 0.8},
    {a: subAt('906', 1) - 0.05, b: E('906') + 0.3, fx: 'breath', key: 'halo', size: 92, rows: [[['あとはあなたが', false]], [['気づかないフリ', true], ['を終わらせるだけです', false]]], dimK: 0.75},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3) * (x.dimK ?? 1)));
  // 908 は 012 の 914 と同じく、1字ずつ出る締めの言葉だけにして字幕は出さない
  const BIG: TelopWin[] = [{a: S('908') - 0.1, b: E('908') + 0.3, text: '恋にも欲にも、理屈があります'}];
  const telops: TelopWin[] = [...TEL.map(t18win), ...BIG];

  // ---- 2人の心拍ライン：901 でほぼ揃う → 907「あなただけ」で完全に揃って金色 ----
  const SYNC = kw('907', '始まります');
  const sync = keyv(t, [[0, 0.55], [S('901') + 0.4, 0.62], [subAt('901', 1), 0.8], [S('907'), 0.84], [kw('907', 'あなただけ'), 0.93], [SYNC, 1]], 0.9);
  const flash = t >= SYNC ? Math.exp(-(t - SYNC) * 4) : 0;
  const bokeh = useBokeh(1818, 22);
  const warmth = t < S('907') ? 0.45 + 0.15 * ramp(t, S('903'), S('905') + 2) : 0.75 + 0.2 * ramp(t, SYNC, SYNC + 1.5);

  const g = {
    Z1: wn('901', '901'),
    Z2: wn('902', '902'),
    Z3: wn('903', '903'),
    Z4: wn('904', '904'),
    Z5: wn('905', '905'),
    Z6: wn('906', '906'),
    Z7: wn('907', '907'),
    Z8: wn('908', '908', 0.3, 0.3),
    Z9: wn('909', '909', 0.3, 0.3),
  };
  const gEnd = [S('910') - 0.3, duration] as const;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
        <LabBackground t={t + 4100} warm={warmth + 0.08 * Math.sin(t * 0.07)} />
        <AbsoluteFill style={{background: `radial-gradient(ellipse 62% 50% at ${50 + 14 * Math.sin(t * 0.05)}% 42%, ${t > SYNC ? GOLD18 : HER}${t > SYNC ? '22' : '12'} 0%, transparent 72%)`}} />
        <Svg>
          {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={i % 2 ? HER : GOLD18} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
        </Svg>

        {/* ===== 章カード：結び（下で2本の心拍ラインが近づいていく） ===== */}
        <ChapterCard t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} no="結び" num="終" title={['気づかないフリは、', '先に動いた側が終わらせる']} size={78} color={GOLD18} />
        <PulsePair t={t} o={fadeWin(t, S('c9') + 0.6, E('c9') + 0.2, 0.5) * 0.55} sync={0.35 + 0.25 * ramp(t, S('c9') + 0.6, E('c9'))} y={900} x={360} w={1200} amp={30} labels={false} />

        {/* ===== 901：喫茶店のテーブルの2人。上の心拍ラインがほぼ揃い、作れる「笑顔」と作れない「心拍のリズム」 ===== */}
        <Shot t={t} w={g.Z1} enter="fade" exit="blur" cam={[1.0, 1.08, 0, -30, 0, -10]}>
          {(() => {
            const a = S('901'), smile = r(a + 0.3, 0.8), beat = r(subAt('901', 1), 0.6);
            return (
              <>
                <PulsePair t={t} o={r(a - 0.1, 0.6)} sync={sync} y={170} x={300} w={1320} amp={40} />
                <Svg>
                  <CafeTable t={t} x={960} y={720} s={1.1} />
                  <Fig t={t} x={640} y={890} s={1.9} color={MAN} lean={0.15} ph={1} />
                  <Fig t={t} x={1280} y={890} s={1.9} color={WOMAN} female dir={-1} lean={0.1} ph={2.4} />
                  {/* 作れる笑顔：ペンで描ける弧 */}
                  <g transform="translate(400,380)" opacity={smile * (1 - 0.5 * beat)}>
                    <rect x={-150} y={-90} width={300} height={170} rx={20} fill="rgba(8,10,20,0.7)" stroke="#8a92aa" strokeWidth={3} strokeDasharray="10 8" />
                    <path d="M-80,-10 Q0,60 80,-10" fill="none" stroke="#c9cfdd" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - smile} />
                    <g transform={`translate(${-80 + 160 * smile},${-10 + Math.sin(smile * Math.PI) * 35 - 30}) rotate(30)`}>
                      <rect x={-6} y={-50} width={12} height={50} rx={3} fill={GOLD18} />
                      <path d="M-6,0 L6,0 L0,14 Z" fill="#c9cfdd" />
                    </g>
                  </g>
                  {/* 作れない心拍：2人の胸がそろって光る */}
                  {[[640, HIM], [1280, HER]].map(([x, col], i) => (
                    <circle key={i} cx={x as number} cy={890 - 1.9 * 110} r={26 + 10 * Math.max(0, Math.sin(t * 6.9))} fill={mix12(col as string, GOLD18, sync > 0.95 ? 1 : 0)} opacity={0.35 * beat} style={{filter: 'blur(8px)'}} />
                  ))}
                </Svg>
                <Label o={smile * (1 - 0.5 * beat)} x={400} y={480} text="笑顔" size={46} color="#c9cfdd" font={SERIFB} />
                <Label o={beat} x={1520} y={350} text={<><span style={{color: GOLD18}}>心拍のリズム</span>は</>} size={50} font={SERIFB} />
                <Label o={beat} x={960} y={300} text="駅前の喫茶店" size={30} color={C.dim} font={SANS} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 902：笑顔の回数を数える／試しに距離を置く → 2枚とも金の線で消す ===== */}
        <Shot t={t} w={g.Z2} enter="whipL" exit="fade" cam={[1.0, 1.06, 20, -20]}>
          {(() => {
            const a = S('902'), p1 = r(a, 0.5), p2 = r(subAt('902', 1) - 0.1, 0.5), end = r(subAt('902', 2) + 0.1, 0.6);
            const tally = Math.min(7, Math.floor(Math.max(0, t - a - 0.2) / 0.22));
            const gap = 120 + 260 * r(subAt('902', 1), 1.2);
            return (
              <>
                <Svg>
                  {/* 左：手元のメモに「正」の線を足していく */}
                  <g transform="translate(520,560)" opacity={p1 * (1 - 0.55 * end)}>
                    <rect x={-230} y={-200} width={460} height={330} rx={18} fill="#e9e2d2" transform={`rotate(${-3 + Math.sin(t) * 0.6})`} />
                    {Array.from({length: tally}).map((_, i) => {
                      const grp = Math.floor(i / 5), k = i % 5;
                      const ox = -130 + grp * 190;
                      const seg = [[ox - 50, -90, ox + 50, -90], [ox, -90, ox, 60], [ox, -20, ox + 46, -20], [ox - 40, -30, ox - 40, 60], [ox - 70, 60, ox + 70, 60]][k];
                      return <line key={i} x1={seg[0]} y1={seg[1]} x2={seg[2]} y2={seg[3]} stroke="#2a2016" strokeWidth={12} strokeLinecap="round" />;
                    })}
                  </g>
                  {/* 右：わざと距離を置いて帰る男と、残された女性 */}
                  <g opacity={p2 * (1 - 0.55 * end)}>
                    <rect x={1060} y={830} width={760} height={10} rx={5} fill="rgba(243,236,224,0.2)" />
                    <Fig t={t} x={1460 - gap} y={830} s={1.5} color={MAN} dir={-1} walk={t < subAt('902', 2) ? 1 : 0} ph={1} />
                    <Fig t={t} x={1560} y={830} s={1.5} color={mix12(WOMAN, GRAY, 0.4 * r(subAt('902', 1) + 0.6, 1))} female dir={-1} droop={0.6} ph={2} />
                    <path d={`M${1460 - gap + 40},600 L${1520},600`} stroke={COLD18} strokeWidth={3} strokeDasharray="8 10" opacity={0.8} />
                  </g>
                </Svg>
                <Chip o={p1} x={520} y={310} text="笑顔の回数を数える" col="#8a92aa" size={44} strike={end} dim={end} />
                <Chip o={p2} x={1440} y={310} text="試しに距離を置いて自滅" col={COLD18} size={44} strike={r(subAt('902', 2) + 0.3, 0.6)} dim={end} />
                <Label o={end} x={960} y={170} text={<><span style={{color: GOLD18}}>今日で</span>終わり</>} size={62} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 903：40代・50代の夜の帰り道。行き交う人影の中で、胸に灯る「いいな」が宝石のように光る ===== */}
        <Shot t={t} w={g.Z3} enter="fade" exit="whipL" cam={[1.04, 1.12, 0, -40, 0, -20]}>
          {(() => {
            const a = S('903'), glow = r(subAt('903', 1), 0.8), gem = r(subAt('903', 2), 0.8);
            return (
              <>
                <Svg>
                  <rect x={0} y={860} width={1920} height={6} fill="rgba(243,236,224,0.15)" />
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const x = ((i * 380 + t * (i % 2 ? 70 : -60)) % 2300 + 2300) % 2300 - 190;
                    return <Fig key={i} t={t} x={x} y={860} s={1.25} color="#4a5068" dir={i % 2 ? 1 : -1} walk={1} ph={i} o={0.65} />;
                  })}
                  <Fig t={t} x={760} y={870} s={2.0} color={MAN} ph={1} droop={0.3 * (1 - glow)} />
                  <circle cx={760} cy={870 - 2 * 110} r={30 + 70 * glow} fill={HER} opacity={0.22 * glow} style={{filter: 'blur(14px)'}} />
                  <Heart x={760} y={870 - 2 * 110} s={0.32 + 0.12 * glow + 0.03 * Math.sin(t * 6.9)} color={mix12(HER, GOLD18, gem)} o={glow} />
                  <Fig t={t} x={1260} y={870} s={1.9} color={mix12('#4a5068', WOMAN, glow)} female dir={-1} ph={2.2} />
                  {/* 貴重：胸の光が宝石の形になってきらめく */}
                  <g transform={`translate(1500,400) scale(${0.6 + 0.4 * out3(gem)}) rotate(${Math.sin(t * 1.4) * 6})`} opacity={gem}>
                    <circle r={110} fill={GOLD18} opacity={0.18} style={{filter: 'blur(20px)'}} />
                    <path d="M-70,-30 L-40,-70 L40,-70 L70,-30 L0,70 Z" fill="rgba(255,210,122,0.25)" stroke={GOLD18} strokeWidth={5} />
                    <path d="M-70,-30 L70,-30 M-40,-70 L-20,-30 L0,70 L20,-30 L40,-70" fill="none" stroke={GOLD18} strokeWidth={3} opacity={0.8} />
                    {[0, 1, 2].map((k) => {
                      const ang = t * 1.2 + k * 2.1;
                      return <path key={k} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#fff" transform={`translate(${Math.cos(ang) * 120},${Math.sin(ang) * 80}) scale(${0.6 + 0.4 * Math.sin(t * 5 + k)})`} />;
                    })}
                  </g>
                </Svg>
                <Label o={r(a - 0.1, 0.5)} x={760} y={200} text={<span style={{color: GOLD18}}>40代・50代</span>} size={64} font={SERIFB} />
                <Label o={glow * (1 - r(subAt('903', 2) + 0.2))} x={1010} y={330} text="「いいな」" size={54} color={HER} font={SERIFB} />
                <Label o={gem} x={1500} y={560} text="貴重" size={56} color={GOLD18} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 904：仕事と立場を背負った男 → 動かないまま半年後（カレンダーがめくれる） ===== */}
        <Shot t={t} w={g.Z4} enter="whipL" exit="fade" cam={[1.0, 1.07, 0, 30]}>
          {(() => {
            const a = S('904'), w1 = r(a, 0.5), w2 = r(a + 0.6, 0.5), fear = r(subAt('904', 1), 0.5);
            const later = r(subAt('904', 2) - 0.15, 0.6);
            const flip = later > 0 ? Math.min(6, Math.max(0, (t - subAt('904', 2)) / 0.35)) : 0;
            const shake = Math.sin(t * 40) * 3 * fear * (1 - later);
            return (
              <>
                <Svg>
                  <rect x={0} y={860} width={1920} height={6} fill="rgba(243,236,224,0.15)" />
                  {/* 夜のオフィスの窓 */}
                  <g opacity={0.4 + 0.3 * later}>
                    {[0, 1, 2].map((i) => <rect key={i} x={1100 + i * 230} y={250} width={200} height={420} rx={6} fill="rgba(60,80,130,0.18)" stroke="rgba(160,180,230,0.35)" strokeWidth={3} />)}
                  </g>
                  <g transform={`translate(${shake},0)`}>
                    <Fig t={t} x={720 + 140 * later} y={870} s={2.0} color={MAN} ph={1} droop={0.5 * fear} />
                    {/* 鞄 */}
                    <rect x={720 + 140 * later + 30} y={870 - 120} width={70} height={52} rx={6} fill="#3a3040" stroke="#8a7f90" strokeWidth={3} />
                    {/* 肩に乗る「仕事」「立場」の重し */}
                    <g opacity={1 - later}>
                      <g transform={`translate(${650},${520 - 30 * (1 - w1)})`} opacity={w1}><rect x={-80} y={-40} width={160} height={70} rx={10} fill="#2a3048" stroke="#8a92aa" strokeWidth={3} /></g>
                      <g transform={`translate(${790},${440 - 30 * (1 - w2)})`} opacity={w2}><rect x={-80} y={-40} width={160} height={70} rx={10} fill="#2a3048" stroke="#8a92aa" strokeWidth={3} /></g>
                    </g>
                    <Heart x={720 + 140 * later} y={870 - 220} s={0.3} color={mix12(HER, COLD18, fear)} o={fear * (1 - later)} outline />
                  </g>
                  <Calendar x={1430} y={300} flip={flip} o={later} />
                </Svg>
                <Label o={w1 * (1 - later)} x={650} y={460} text="仕事" size={40} font={SERIFB} />
                <Label o={w2 * (1 - later)} x={790} y={380} text="立場" size={40} font={SERIFB} />
                <Label o={fear * (1 - later)} x={1300} y={420} text={<>傷つくのが<span style={{color: COLD18}}>怖い</span></>} size={56} font={SERIFB} />
                <Label o={later} x={1430} y={170} text={<><span style={{color: C.crimsonHi}}>半年後</span></>} size={60} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 905：男が一歩踏み出す → 同じように待っていた彼女の止まった時計が動き出す ===== */}
        <Shot t={t} w={g.Z5} enter="fade" exit="fade" cam={[1.02, 1.1, -20, 20, 0, -20]}>
          {(() => {
            const a = S('905'), step = r(a + 0.4, 1.2), wait = r(subAt('905', 1) - 0.1, 0.6), run = r(subAt('905', 2) + 0.2, 1.0);
            return (
              <>
                <Svg>
                  <rect x={0} y={860} width={1920} height={6} fill="rgba(243,236,224,0.15)" />
                  {/* 足跡が光る一歩 */}
                  <ellipse cx={560 + 160 * step} cy={866} rx={60 * step} ry={10} fill={GOLD18} opacity={0.5 * step} style={{filter: 'blur(4px)'}} />
                  <Fig t={t} x={440 + 160 * step} y={860} s={2.0} color={mix12(MAN, '#ffe2b8', step * 0.5)} walk={step > 0 && step < 1 ? 1 : 0} ph={1} lean={-0.1 * step} />
                  <path d={`M${560 + 160 * step},640 Q${960},${560 + Math.sin(t * 2) * 12} ${1260},640`} fill="none" stroke={GOLD18} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - run} opacity={0.9} style={{filter: `drop-shadow(0 0 8px ${GOLD18})`}} />
                  <Fig t={t} x={1360} y={860} s={1.9} color={mix12(mix12(WOMAN, GRAY, 0.5), WOMAN, run)} female dir={-1} ph={2} droop={0.4 * (1 - run)} />
                  <g opacity={wait}><Clock t={t} x={1360} y={360} r={90} run={run} t0={subAt('905', 2)} /></g>
                </Svg>
                <Label o={r(a + 0.3)} x={600} y={300} text={<>一歩<span style={{color: GOLD18}}>踏み出す</span></>} size={54} font={SERIFB} />
                <Label o={wait * (1 - 0.3 * run)} x={1360} y={510} text="同じように待っていた" size={36} color={HER} font={SERIFB} />
                <Label o={run} x={1360} y={180} text={<>止まっていた時間が<span style={{color: GOLD18}}>動く</span></>} size={44} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 906：名前のない4段の階段の最上段に立つ男（第4段階） ===== */}
        <Shot t={t} w={g.Z6} enter="rise" exit="fade" cam={[1.0, 1.06, 0, 0, 0, 20]}>
          {(() => {
            const a = S('906'), climb = r(a + 0.2, 1.4);
            const lvl = Math.min(3, climb * 4);
            return (
              <>
                <Svg>
                  {[0, 1, 2, 3].map((i) => {
                    const x0 = 520 + i * 230, top = 860 - (i + 1) * 110, lit = cl(lvl - i + 1);
                    const col = i === 3 ? mix12('#5a6078', GOLD18, lit) : mix12('#3a3f55', '#9a8a70', lit);
                    return (
                      <g key={i}>
                        <rect x={x0} y={top} width={220} height={860 - top} rx={8} fill="#141826" stroke={col} strokeWidth={i === 3 ? 5 : 3} style={i === 3 && lit > 0.5 ? {filter: `drop-shadow(0 0 16px ${GOLD18})`} : undefined} />
                      </g>
                    );
                  })}
                  {(() => {
                    const k = Math.floor(lvl), q = lvl - k;
                    const x = 630 + (k + q) * 230, y = 860 - (k + 1) * 110 - (q > 0 ? Math.sin(q * Math.PI) * 30 + q * 110 : 0);
                    return <Fig t={t} x={x} y={y} s={1.6} color={MAN} walk={climb < 1 ? 0.6 : 0} ph={1} />;
                  })()}
                </Svg>
                <Label o={r(a + 1.2)} x={1335} y={330} text={<span style={{color: GOLD18}}>第4段階</span>} size={52} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 907：駅までの夜道を並んで歩く2人。心拍ラインが完全に揃って金色に（ここで締める） ===== */}
        <Shot t={t} w={g.Z7} enter="fade" exit="fade" cam={[1.06, 1.0, 0, 0, -20, 0]}>
          {(() => {
            const a = S('907'), gold = t >= SYNC ? 1 : 0, warmK = r(SYNC, 1.2), walkOn = r(subAt('907', 2), 0.8);
            const pos = (t - a) * 34 * (0.4 + walkOn);
            return (
              <>
                <PulsePair t={t} o={r(a - 0.1, 0.6)} sync={sync} y={220} x={260} w={1400} amp={48} />
                <Svg>
                  {/* 駅の灯り（奥） */}
                  <rect x={1500} y={480} width={300} height={380} rx={10} fill="rgba(255,226,170,0.08)" stroke={mix12('#6a6f88', GOLD18, warmK)} strokeWidth={3} />
                  <rect x={1540} y={520} width={220} height={60} rx={8} fill={mix12('#2a3048', '#ffe2b0', warmK)} opacity={0.6} />
                  <circle cx={1650} cy={600} r={160} fill={GOLD18} opacity={0.12 * warmK} style={{filter: 'blur(30px)'}} />
                  {/* 街灯 */}
                  {[260, 1000].map((x, i) => (
                    <g key={i}>
                      <rect x={x - 4} y={420} width={8} height={440} fill="#3a3f55" />
                      <circle cx={x} cy={420} r={18} fill="#ffe2b0" opacity={0.8} />
                      <path d={`M${x},430 L${x - 120},860 L${x + 120},860 Z`} fill="#ffe2b0" opacity={0.06} />
                    </g>
                  ))}
                  <rect x={0} y={860} width={1920} height={6} fill="rgba(243,236,224,0.15)" />
                  <Fig t={t} x={640 + pos} y={860} s={1.95} color={mix12(MAN, '#ffe2b8', warmK * 0.6)} walk={0.5 + 0.5 * walkOn} ph={1} />
                  <Fig t={t} x={790 + pos} y={860} s={1.85} color={mix12(WOMAN, '#ffe2c8', warmK * 0.4)} female walk={0.5 + 0.5 * walkOn} ph={1.15} />
                  {/* 2人の胸の光が同じ拍で灯る */}
                  {[[640, HIM], [790, HER]].map(([x, col], i) => {
                    const b = Math.max(0, Math.sin(t * 6.9 + (gold ? 0 : i * 1.4)));
                    return <circle key={i} cx={(x as number) + pos} cy={860 - 1.9 * 110} r={22 + 10 * b} fill={gold ? GOLD18 : (col as string)} opacity={0.45} style={{filter: 'blur(8px)'}} />;
                  })}
                  <path d={`M${660 + pos},${640} Q${715 + pos},${600 + Math.sin(t * 3) * 6} ${770 + pos},${640}`} fill="none" stroke={GOLD18} strokeWidth={4} opacity={warmK} style={{filter: `drop-shadow(0 0 8px ${GOLD18})`}} />
                </Svg>
                <Label o={r(a, 0.5)} x={960} y={360} text="大人の恋は" size={50} font={SERIFB} />
              </>
            );
          })()}
        </Shot>

        {/* ===== 908：恋にも欲にも、理屈があります（012 の結びと同じ、1字ずつ出る締めの言葉） ===== */}
        <Shot t={t} w={g.Z8} enter="fade" exit="fade" cam={[1.0, 1.04]}>
          {(() => {
            const a = S('908');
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

        {/* ===== 909：高評価とハイプ（声に合わせて2つのボタンが順に押される） ===== */}
        <Shot t={t} w={g.Z9} enter="fade" exit="fade" cam={[1.0, 1.05]}>
          {(() => {
            const a = S('909');
            const at = [kw('909', '高評価'), kw('909', 'ハイプ')];
            return (
              <>
                <Svg>
                  {at.map((p0, i) => {
                    const app = r(a + 0.1 + i * 0.2, 0.5), on = r(p0, 0.25), press = fadeWin(t, p0, p0 + 0.4, 0.12);
                    const cx = 760 + i * 400, col = on > 0.5 ? (i === 0 ? '#fff' : GOLD18) : '#c9cfdd';
                    return (
                      <g key={i} transform={`translate(${cx},540) scale(${(0.85 + 0.15 * out3(app)) * (1 - 0.08 * press)})`} opacity={app}>
                        <circle r={130} fill={i === 0 ? C.crimson : KEYC18} opacity={0.15 + 0.6 * on} style={on > 0.5 ? {filter: `drop-shadow(0 0 ${24 + 20 * press}px ${i === 0 ? C.crimsonHi : KEYC18})`} : undefined} />
                        <circle r={130} fill="none" stroke={on > 0.5 ? '#fff' : 'rgba(243,236,224,0.5)'} strokeWidth={5} />
                        <g transform="scale(1.3)">{i === 0 ? <ThumbIcon col={col} /> : <HypeIcon col={col} t={t} />}</g>
                      </g>
                    );
                  })}
                </Svg>
                <Label o={r(a + 0.1)} x={760} y={700} text="高評価" size={48} font={SERIFB} />
                <Label o={r(a + 0.3)} x={1160} y={700} text="ハイプ" size={48} font={SERIFB} color={GOLD18} />
              </>
            );
          })()}
        </Shot>

        {/* エンドカード（チャンネル登録の案内の声と同時にボタン） */}
        <EndCard t={t} from={gEnd[0]} endAt={subHas('チャンネル登録', S('910') + 2.3)} duration={duration} />
      </AbsoluteFill>

      {/* 心拍が揃った瞬間の光 */}
      <AbsoluteFill style={{background: 'rgba(255,226,170,1)', opacity: 0.18 * flash, pointerEvents: 'none'}} />

      {/* 強調テロップ */}
      {TEL.map((x, i) => <Telop18 key={i} t={t} x={x} />)}

      <Subs t={t} subs={subs} telops={telops} quoteColor={GOLD18} />
      {/* パートの頭は黒から、最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu18D: React.FC<Body18DProps> = (p) => {
  useFonts();
  return <Body18D {...p} />;
};
void H;
