// 恋と欲の化学 rikutsu-012「女が本気で惚れる男の会話」パートD（第6章 実践編「共感・僕・問い」の3段返し・結び・エンドカード）。
// 文ごとの時間は episodes/rikutsu-012-conversation/video/partD_timeline.json。台本は 03_script_narration.txt（第6章・結び、v5）。
// 012 の共通の工夫（Kit12）：彼女の気持ちメーター（HeartMeter、左端）・地雷トラッカー（MineHUD、結びの 904〜907 で all=1）・連想の糸（ChatChain）。
// このパートの新しい工夫（015・011 になかったもの）：
//   ①3段の階段：「共感」「僕」「問い」の1段ずつが、音声のチャイム（narration.py と同じ式で語の位置から計算）と同じ瞬間に光って上がる。第6章の間は右上に小さく常駐する
//   ②会話ボードの段バッジ：連想の糸の吹き出しの横に「①共感 ②僕 ③問い」の札が付き、どの返しがどの段かが一目で分かる
//   ③言葉のダーツ：「大変だったね」に線が引かれ、「悔しい」「恥ずかしい」「腹が立つ」が彼女の胸の的に刺さって光る
//   ④巻き戻し：京都の悪い例のあと、画面が巻き戻って同じ場面を3段返しでやり直す（メーターも元の位置へ戻ってから上がる）
//   ⑤場面ごとに違う場所：夜の公園のベンチ（先輩の話）・昼のカフェ（京都の話）・夜のバーのカウンター（「実はね…」）
//   ⑥「ただのいい人」の枠が割れて男が外へ踏み出す／「1つの話を深く掘る」の縦坑
// 絵はすべて SVG/HTML の自作（外部の画像・実在のロゴなし。顔なしの人影）。画面の数字は台本にあるものだけ（3段・3つ・1つ目〜3つ目・1人・2章）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Fig, Bust, Heart, Tag, Say, ChapterCard, Slam, slamLands, SW, Telop2, TType, EndCard, useBokeh, Stamp, CountUp,
  MAN, WOMAN, GRAY,
} from '../rikutsu10/Kit10';
import {HeartMeter, MineHUD, ChatChain, ChatItem, keyv, mix12, HOT, HOT2, ICE, ICE2, NG12, MINES} from './Kit12';

export type Body12DProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );
/** 小さな札（場面の中の補助の言葉） */
const Chip: React.FC<{o: number; x: number; y: number; text: React.ReactNode; col?: string; size?: number; bg?: string; strike?: number; rot?: number; glow?: number}> = ({o, x, y, text, col = C.goldHi, size = 40, bg = 'rgba(8,10,20,0.8)', strike = 0, rot = 0, glow = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${0.85 + 0.15 * out3(o)})`, opacity: cl(o * 1.4), whiteSpace: 'nowrap'}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: '#fff', letterSpacing: 3, padding: '12px 28px', borderRadius: 16, border: `2.5px solid ${col}`, background: bg,
        boxShadow: glow > 0 ? `0 0 ${20 + 30 * glow}px ${col}` : '0 10px 26px rgba(0,0,0,0.45)'}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 12, top: '52%', height: 6, width: `calc(${strike * 100}% - 24px)`, background: NG12, boxShadow: `0 0 12px ${NG12}`}} />}
      </span>
    </div>
  );

// ---------- 3段の階段（このパートの主役の図）。lit：各段の光 0〜1、hint：輪郭だけ光る、bump：段が上がる、labels：名前を出すか ----------
const STEP = ['共感', '僕', '問い'];
const Stairs: React.FC<{t: number; x: number; y: number; s?: number; lit: number[]; hint?: number[]; bump?: number[]; labels?: boolean; o?: number; compact?: boolean}> = ({t, x, y, s = 1, lit, hint = [0, 0, 0], bump = [0, 0, 0], labels = true, o = 1, compact}) => {
  if (o <= 0) return null;
  const SW_ = 250, R = compact ? 118 : 180;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[0, 1, 2].map((i) => {
        const L = cl(lit[i]), hh = cl(hint[i]);
        const top = -R * (i + 1) - 14 * bump[i];
        const x0 = i * (SW_ + 14);
        const col = mix12('#3a3f55', i === 0 ? HOT : i === 1 ? C.goldHi : '#ffb070', L);
        return (
          <g key={i}>
            {L > 0 && <ellipse cx={x0 + SW_ / 2} cy={top} rx={SW_ * 0.75} ry={60} fill={col} opacity={0.25 * L} style={{filter: 'blur(18px)'}} />}
            <rect x={x0} y={top} width={SW_} height={-top} rx={10} fill={mix12('#141826', '#3a2a24', L * 0.6)} stroke={L > 0.05 ? col : hh > 0 ? mix12('#5a6078', C.goldHi, hh) : 'rgba(243,236,224,0.28)'} strokeWidth={L > 0.05 ? 5 : 3}
              style={L > 0.05 ? {filter: `drop-shadow(0 0 ${10 + 20 * L}px ${col})`} : undefined} />
            <rect x={x0 + 8} y={top + 6} width={SW_ - 16} height={14} rx={7} fill={col} opacity={0.35 + 0.65 * L} />
            {!compact && <text x={x0 + 26} y={top + 62} fontFamily={SANS} fontSize={34} fill={L > 0.05 ? col : 'rgba(243,236,224,0.5)'} letterSpacing={2}>{['1つ目', '2つ目', '3つ目'][i]}</text>}
            <text x={x0 + SW_ / 2} y={top + (compact ? 80 : 128)} textAnchor="middle" fontFamily={SERIFB} fontSize={compact ? 64 : 70} fill={L > 0.05 ? '#fff' : labels ? 'rgba(243,236,224,0.55)' : 'rgba(243,236,224,0.4)'} letterSpacing={4}
              style={L > 0.5 ? {filter: `drop-shadow(0 0 12px ${col})`} : undefined}>{labels ? STEP[i] : '？'}</text>
            {/* チャイムの瞬間に広がる輪 */}
            {bump[i] > 0.02 && <rect x={x0 - 30 * (1 - bump[i])} y={top - 30 * (1 - bump[i])} width={SW_ + 60 * (1 - bump[i])} height={-top + 60 * (1 - bump[i])} rx={14} fill="none" stroke="#fff6e0" strokeWidth={4} opacity={bump[i] * 0.8} />}
          </g>
        );
      })}
      <line x1={-60} y1={0} x2={3 * (SW_ + 14) + 40} y2={0} stroke="rgba(243,236,224,0.3)" strokeWidth={3} />
      {/* 光の粒が段を上っていく */}
      {lit.some((v) => v > 0.5) && [0, 1, 2, 3, 4].map((k) => {
        const q = (t * 0.35 + k / 5) % 1;
        const n = lit.filter((v) => v > 0.5).length;
        const px = q * n * (SW_ + 14);
        const step = Math.min(n - 1, Math.floor(q * n));
        return <circle key={k} cx={px} cy={-R * (step + 1) - 30 - Math.sin(q * 30) * 6} r={5} fill="#fff1d0" opacity={Math.sin(Math.PI * q) * 0.9} />;
      })}
    </g>
  );
};

// ---------- 場所：夜の公園のベンチ ----------
const Bench: React.FC<{t: number; x: number; y: number; s?: number; gap?: number; man?: number; woman?: number; droop?: number; lamp?: number}> = ({t, x, y, s = 1, gap = 420, man = 1, woman = 1, droop = 0, lamp = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs>
      <linearGradient id="r12dlamp" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.4} /><stop offset="1" stopColor="#ffe2a8" stopOpacity={0} /></linearGradient>
    </defs>
    {/* 木の影 */}
    {[[-760, -360, 200], [-520, -420, 240], [640, -380, 230], [880, -330, 190]].map(([cx, cy, r], i) => (
      <g key={i}>
        <rect x={cx - 12} y={cy} width={24} height={-cy + 120} fill="#0c1222" />
        <circle cx={cx + Math.sin(t * 0.6 + i) * 6} cy={cy} r={r} fill="#0e1628" opacity={0.95} />
      </g>
    ))}
    {/* 街灯 */}
    <g opacity={lamp}>
      <rect x={-574} y={-640} width={12} height={760} fill="#232838" />
      <path d="M-610,-640 L-526,-640 L-546,-680 L-590,-680 Z" fill="#2c3246" stroke={C.gold} strokeWidth={2} />
      <path d="M-600,-640 L-900,120 L-240,120 L-536,-640 Z" fill="url(#r12dlamp)" opacity={0.75 + 0.1 * Math.sin(t * 2)} />
      <circle cx={-568} cy={-636} r={16} fill="#fff1d0" style={{filter: 'drop-shadow(0 0 20px #ffd98a)'}} />
    </g>
    <line x1={-1000} y1={120} x2={1000} y2={120} stroke="rgba(243,236,224,0.2)" strokeWidth={3} />
    {/* 背もたれ */}
    {[0, 1, 2].map((i) => <rect key={i} x={-360} y={-150 + i * 40} width={720} height={22} rx={6} fill="#3a2c24" stroke="rgba(217,179,106,0.35)" strokeWidth={1.5} />)}
    <Bust t={t} x={-gap / 2} y={-80} s={1.35} color={MAN} o={man} />
    <Bust t={t} x={gap / 2} y={-80 + droop * 10} s={1.35} color={WOMAN} female o={woman} ph={2} bow={droop} />
    {/* 座面と脚 */}
    <rect x={-380} y={36} width={760} height={28} rx={8} fill="#4a3628" stroke="rgba(217,179,106,0.45)" strokeWidth={2} />
    {[-320, 300].map((lx) => <rect key={lx} x={lx} y={60} width={22} height={62} fill="#1d1a22" />)}
  </g>
);

// ---------- 場所：昼のカフェ ----------
const Cafe: React.FC<{t: number; x: number; y: number; s?: number; man?: number; woman?: number; manBig?: number}> = ({t, x, y, s = 1, man = 1, woman = 1, manBig = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs>
      <linearGradient id="r12dwin" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffe9c4" stopOpacity={0.5} /><stop offset="1" stopColor="#f0a070" stopOpacity={0.12} /></linearGradient>
    </defs>
    {/* 大きな窓と日差し */}
    <rect x={-560} y={-640} width={1120} height={440} rx={8} fill="url(#r12dwin)" stroke="rgba(255,236,200,0.5)" strokeWidth={4} />
    {[-187, 187].map((mx) => <line key={mx} x1={mx} y1={-640} x2={mx} y2={-200} stroke="rgba(255,236,200,0.45)" strokeWidth={6} />)}
    <line x1={-560} y1={-420} x2={560} y2={-420} stroke="rgba(255,236,200,0.3)" strokeWidth={4} />
    <path d="M-560,-200 L-300,140 L420,140 L560,-200 Z" fill="#ffe2b0" opacity={0.06 + 0.02 * Math.sin(t * 0.8)} />
    {/* 吊りランプ */}
    {[-380, 380].map((lx, i) => (
      <g key={lx} transform={`rotate(${Math.sin(t * 0.7 + i) * 1.5},${lx},-760)`}>
        <line x1={lx} y1={-760} x2={lx} y2={-680} stroke="rgba(243,236,224,0.35)" strokeWidth={2} />
        <path d={`M${lx - 34},-650 Q${lx},-700 ${lx + 34},-650 Z`} fill="#3a2a20" stroke={C.gold} strokeWidth={2} />
        <ellipse cx={lx} cy={-646} rx={20} ry={7} fill="#fff1d0" style={{filter: 'drop-shadow(0 0 14px #ffd98a)'}} />
      </g>
    ))}
    <Bust t={t} x={-260} y={-120} s={1.4 * (1 + 0.25 * manBig)} color={MAN} o={man} />
    <Bust t={t} x={260} y={-120} s={1.4} color={WOMAN} female o={woman} ph={2} />
    {/* 丸テーブルとカップ */}
    <ellipse cx={0} cy={20} rx={330} ry={48} fill="#3a2a22" stroke="rgba(217,179,106,0.5)" strokeWidth={2} />
    <rect x={-14} y={60} width={28} height={120} fill="#1d1820" />
    {[-120, 130].map((cx, i) => (
      <g key={cx}>
        <path d={`M${cx - 26},-12 L${cx + 26},-12 L${cx + 20},20 L${cx - 20},20 Z`} fill="#efe4d0" />
        <path d={`M${cx + 26},-4 Q${cx + 44},2 ${cx + 24},14`} fill="none" stroke="#efe4d0" strokeWidth={5} />
        {[0, 1].map((k) => {
          const q = (t * 0.5 + k / 2 + i * 0.3) % 1;
          return <path key={k} d={`M${cx - 6 + k * 12},${-18 - q * 50} q8,-10 0,-20`} stroke="rgba(255,255,255,0.5)" strokeWidth={3} fill="none" opacity={Math.sin(Math.PI * q)} />;
        })}
      </g>
    ))}
  </g>
);

// ---------- 場所：夜のバーのカウンター ----------
const Bar: React.FC<{t: number; x: number; y: number; s?: number; glow?: number; lean?: number}> = ({t, x, y, s = 1, glow = 0, lean = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* 奥の棚とボトル */}
    <rect x={-700} y={-640} width={1400} height={10} fill="rgba(217,179,106,0.4)" />
    <rect x={-700} y={-430} width={1400} height={10} fill="rgba(217,179,106,0.4)" />
    {Array.from({length: 18}, (_, i) => {
      const bx = -660 + i * 78, row = i % 2;
      const hgt = 90 + ((i * 37) % 50);
      return (
        <g key={i} transform={`translate(${bx},${row ? -430 : -640})`}>
          <rect x={-14} y={-hgt} width={28} height={hgt} rx={8} fill={['#5a2a2a', '#2a4a3a', '#5a4a2a', '#2a3a5a'][i % 4]} opacity={0.75} />
          <rect x={-5} y={-hgt - 26} width={10} height={30} fill={['#5a2a2a', '#2a4a3a', '#5a4a2a', '#2a3a5a'][i % 4]} opacity={0.75} />
          <rect x={-10} y={-hgt + 10} width={4} height={hgt - 20} fill="rgba(255,240,210,0.25)" />
        </g>
      );
    })}
    {/* ペンダントライト */}
    {[-260, 260].map((lx, i) => (
      <g key={lx}>
        <line x1={lx} y1={-900} x2={lx} y2={-360} stroke="rgba(243,236,224,0.25)" strokeWidth={2} />
        <path d={`M${lx - 40},-330 L${lx + 40},-330 L${lx + 20},-370 L${lx - 20},-370 Z`} fill="#2a2234" stroke={C.gold} strokeWidth={2} />
        <path d={`M${lx - 40},-330 L${lx - 260},40 L${lx + 260},40 L${lx + 40},-330 Z`} fill="#ffd98a" opacity={0.07 + 0.03 * Math.sin(t * 1.7 + i) + 0.08 * glow} />
      </g>
    ))}
    <Bust t={t} x={-230 + 40 * lean} y={-100} s={1.45} color={MAN} />
    <Bust t={t} x={230 - 40 * lean} y={-100} s={1.45} color={WOMAN} female ph={2} />
    {/* カウンター */}
    <rect x={-720} y={10} width={1440} height={34} rx={6} fill="#3a2418" stroke="rgba(217,179,106,0.6)" strokeWidth={2} />
    <rect x={-700} y={44} width={1400} height={150} fill="#1a1218" />
    {[-120, 120].map((gx) => (
      <g key={gx} transform={`translate(${gx},10)`}>
        <path d="M-20,-70 L20,-70 L16,0 L-16,0 Z" fill="rgba(255,190,110,0.35)" stroke="rgba(255,245,230,0.7)" strokeWidth={2} />
        <rect x={-14} y={-34} width={28} height={30} fill="#d08a3a" opacity={0.6} />
      </g>
    ))}
  </g>
);

/** 一般的な五重の塔の影（実在の特定の寺ではない） */
const Pagoda: React.FC<{x: number; y: number; s?: number; col?: string; o?: number}> = ({x, y, s = 1, col = '#e8b08a', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} fill={col}>
    <rect x={-6} y={-470} width={12} height={90} />
    {[0, 1, 2, 3, 4].map((i) => {
      const w = 170 - i * 22, yy = -i * 78;
      return (
        <g key={i}>
          <rect x={-w * 0.36} y={yy - 60} width={w * 0.72} height={60} opacity={0.85} />
          <path d={`M${-w},${yy - 54} Q0,${yy - 96} ${w},${yy - 54} L${w * 0.5},${yy - 74} L${-w * 0.5},${yy - 74} Z`} />
        </g>
      );
    })}
    <rect x={-80} y={0} width={160} height={14} />
  </g>
);

/** 点線の雲（頭の中） */
const Cloud: React.FC<{x: number; y: number; w: number; h: number; o: number; col?: string}> = ({x, y, w, h, o, col = 'rgba(243,201,194,0.6)'}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${(0.9 + 0.1 * out3(o)) * w / 600},${(0.9 + 0.1 * out3(o)) * h / 400})`} opacity={o}>
      <path d="M-260,40 Q-320,-60 -210,-110 Q-190,-200 -60,-180 Q20,-240 130,-180 Q260,-200 270,-90 Q340,-20 270,70 Q280,170 150,170 Q60,220 -40,175 Q-170,210 -220,140 Q-320,120 -260,40 Z"
        fill="rgba(14,16,30,0.82)" stroke={col} strokeWidth={3} strokeDasharray="10 10" vectorEffect="non-scaling-stroke" />
    </g>
  );

/** 地雷の小さなアイコン */
const Mine: React.FC<{x: number; y: number; s?: number; col?: string; done?: number; t: number; shake?: number}> = ({x, y, s = 1, col = NG12, done = 0, t, shake = 0}) => {
  const c = mix12(col, C.gold, done);
  return (
    <g transform={`translate(${x + Math.sin(t * 60) * 6 * shake},${y}) scale(${s})`}>
      <circle r={26} fill={c} style={{filter: `drop-shadow(0 0 ${8 + 10 * (1 - done)}px ${c})`}} />
      {Array.from({length: 8}, (_, k) => {
        const a = (k / 8) * Math.PI * 2;
        return <line key={k} x1={Math.cos(a) * 24} y1={Math.sin(a) * 24} x2={Math.cos(a) * 40} y2={Math.sin(a) * 40} stroke={c} strokeWidth={7} strokeLinecap="round" />;
      })}
      {done > 0.5 ? <path d="M-14,0 L-4,11 L16,-12" fill="none" stroke="#10131f" strokeWidth={7} strokeLinecap="round" /> : <circle cx={-8} cy={-8} r={7} fill="#fff" opacity={0.6} />}
    </g>
  );
};

type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
type SlamT = {id: string; a: number; b: number; rows: SW[][]; size?: number; mode?: 'drop' | 'zoom'; y?: number; dimK?: number};

// ---------- 本体 ----------
export const Body12D: React.FC<Body12DProps> = ({lines, subs, duration}) => {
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

  // ---- 3段のチャイム（音声側：607「共感」・610「僕」・616「問い」の語の直後。narration.py の step_chime と同じ式） ----
  const CH = ([['607', '1つ目、「共感」'], ['610', '2つ目、「僕」'], ['616', '3つ目、「問い」']] as const).map(([id, k]) => {
    const l = L(id);
    return l.start + (l.end - l.start) * k.length / l.text.length - 0.05;
  });
  const chimeLit = CH.map((c) => ramp(t, c, c + 0.3));
  const chimeBump = CH.map((c) => (t >= c ? Math.exp(-(t - c) * 3.2) : 0));

  // ---- 強調テロップ（約3分半で7個＋結びの言葉。型を続けて同じにしない） ----
  const TT: TTx[] = [
    {id: '603', a: S('603') - 0.1, b: E('603') + 0.7, parts: [['「共感」「僕」「問い」の', false], ['3段返し', true]], type: 'title', size: 80},
    {id: '627', a: subAt('627', 1) - 0.1, b: E('627') + 0.4, parts: [['あなたの', false], ['京都自慢', true], ['に乗っ取られました', false]], type: 'stamp', size: 76},
  ];
  const SL: SlamT[] = [
    {id: '615', a: subAt('615', 1) + 0.35, b: E('615') + 0.3, rows: [[['「男らしさ」と「安心感」が', false]], [['この一言で', false], ['同時に届く', true]]], size: 96, mode: 'zoom', dimK: 0.8},
    {id: '618', a: subAt('618', 1) - 0.1, b: E('618') + 0.3, rows: [[['女性の気持ちを、', false]], [['もう一段深く', true], ['掘る', false]]], size: 104, dimK: 0.6},
    {id: '633', a: S('633') - 0.05, b: E('633') + 0.35, rows: [[['これが、', false]], [['モテる男にしか出せない', false], ['余裕', true]]], size: 96},
    {id: '638', a: subAt('638', 1) - 0.1, b: E('638') + 0.5, rows: [[['「ただのいい人」を抜けて', false]], [['恋愛対象フォルダ', true], ['に入る', false]]], size: 96, mode: 'zoom', dimK: 0.65},
    {id: '913', a: S('913') - 0.05, b: E('913') + 0.35, rows: [[['自分の気持ちを', false]], [['動かしてくれる男', true], ['です', false]]], size: 108, y: 330, dimK: 0.9},
  ];
  const dim = Math.max(0, ...TT.map((x) => fadeWin(t, x.a, x.b, 0.3)), ...SL.map((x) => fadeWin(t, x.a, x.b, 0.3) * (x.dimK ?? 1)));
  const hideHud = Math.max(0, ...TT.map((x) => fadeWin(t, x.a, x.b, 0.3)), ...SL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const BIG: TelopWin[] = [{a: S('914') - 0.1, b: E('914') + 0.3, text: '恋にも欲にも、理屈があります'}];
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
    ...BIG,
  ];

  // ---- 山場：「実はね…」（気持ちが最高に）・地雷が4つとも解除される瞬間 ----
  const JITSU = subHas('実はね', S('637') + 2.2) + 0.15;
  const ALLMINE = E('907') - 0.25;
  const LANDS = SL.flatMap((x) => slamLands(x.a, x.rows));
  const BEATS = [JITSU, ALLMINE];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.45 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.6 * Math.exp(-(t - b) * 7) : 0), 0)
    + CH.reduce((s, b) => s + (t >= b ? 0.25 * Math.exp(-(t - b) * 9) : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 6) : 0)), ...CH.map((b) => (t >= b ? 0.5 * Math.exp(-(t - b) * 8) : 0)));

  // ---- 彼女の気持ちメーター（会話の例が出ている間だけ。良い返しで上がり、京都の悪い例で下がる） ----
  const REW = S('628');  // 巻き戻し
  const heat = keyv(t, [
    [0, 0.3], [S('606') + 2.5, 0.22], [CH[0], 0.42], [S('608') + 0.6, 0.52], [subAt('609', 1) + 0.6, 0.6], [CH[1], 0.66], [S('611') + 1.5, 0.71], [S('614') + 2.0, 0.76],
    [CH[2], 0.81], [S('617') + 1.0, 0.84], [subAt('619', 2), 0.92], [S('623'), 0.62], [S('625') + 0.4, 0.38], [subAt('625', 1) + 0.3, 0.22], [subAt('627', 1), 0.1],
    [REW + 0.6, 0.62], [S('629') + 0.8, 0.72], [S('630') + 0.8, 0.82], [S('631') + 0.8, 0.9], [JITSU, 1],
  ]);
  const meterO = Math.max(fadeWin(t, S('605') + 0.2, E('621') + 0.3, 0.5), fadeWin(t, S('623') - 0.2, E('631') + 0.35, 0.5), fadeWin(t, S('637') - 0.3, E('638') + 0.2, 0.5));
  const warmth = meterO > 0.05 ? heat : t > S('c9') ? 0.75 : 0.55;
  const tint = mix12(ICE, HOT, warmth);
  const bokeh = useBokeh(1240, 22);

  // ---- 右上の3段（第6章の間。京都の悪い例の間は隠し、巻き戻しのあとは1段ずつ点け直す） ----
  const hudLit = t < S('622') ? chimeLit : [S('629'), S('630'), S('631')].map((a) => ramp(t, a, a + 0.3));
  const hudBump = t < S('622') ? chimeBump : [S('629'), S('630'), S('631')].map((a) => (t >= a ? Math.exp(-(t - a) * 3.2) : 0));
  const ownStairs = Math.max(fadeWin(t, S('607') - 0.3, E('608') + 0.3, 0.3), fadeWin(t, S('616') - 0.3, E('617') + 0.35, 0.3));
  const hudO = (1 - ownStairs) * Math.max(fadeWin(t, E('604') + 0.2, E('621') + 0.3, 0.4), fadeWin(t, S('628') - 0.1, E('638') + 0.3, 0.4)) * (1 - hideHud);

  const g = {
    D1: wn('601', '604', 0.3, 0.3),
    D2: wn('605', '606'),
    D3: wn('607', '608', 0.3, 0.3),
    D4: wn('609', '609', 0.3, 0.3),
    D5: wn('610', '610', 0.3, 0.3),
    D6: wn('611', '611', 0.3, 0.3),
    D7: wn('612', '613'),
    D8: wn('614', '614'),
    D9: wn('615', '615', 0.3, 0.3),
    D10: wn('616', '617'),
    D11: wn('618', '618', 0.3, 0.3),
    D12: wn('619', '620'),
    D13: wn('621', '621', 0.3, 0.3),
    K1: wn('622', '623'),
    K2: wn('624', '625'),
    K3: wn('626', '627', 0.3, 0.3),
    K4: wn('628', '631'),
    K5: wn('632', '633'),
    K6: wn('634', '635'),
    K7: wn('636', '636'),
    K8: wn('637', '637', 0.3, 0.3),
    K9: wn('638', '638', 0.3, 0.3),
    Z1: wn('901', '902', 0.35, 0.35),
    Z2: wn('903', '903'),
    Z3: wn('904', '907', 0.3, 0.3),
    Z4: wn('908', '910'),
    Z5: wn('911', '911', 0.3, 0.3),
    Z6: wn('912', '913'),
    Z7: wn('914', '914', 0.3, 0.3),
  };
  const gEnd = [S('915') - 0.3, duration] as const;

  // ---- 会話ボード（先輩の話）。段ごとに吹き出しが積み上がる ----
  const work: ChatItem[] = [
    {who: 'her', text: '私のミスでもないのに、みんなの前で怒られたんです', at: 0, hook: 'みんなの前'},
    {who: 'me', text: 'みんなの前で？ それは悔しいね', at: S('608') - 0.05, hook: '悔しい'},
    {who: 'me', text: '僕だったら、その日は家に帰ってからも、ずっとモヤモヤして眠れないな', at: S('611') - 0.05, hook: '僕だったら'},
    {who: 'me', text: '一番カチンときたのって、どの一言だった？', at: S('617') - 0.05, hook: 'どの一言'},
  ];
  const kyotoHer: ChatItem = {who: 'her', text: 'この前、1人で京都に行ってきたんです', at: 0, hook: '1人で京都'};
  const kyotoBad: ChatItem[] = [
    kyotoHer,
    {who: 'me', text: '京都なら、あの寺は行った？', at: S('625') - 0.05, bad: true},
    {who: 'me', text: '俺は何回も行ってるけど、あそこは朝イチが穴場なんだよ', at: subAt('625', 1) - 0.05, bad: true},
  ];
  const kyotoGood: ChatItem[] = [
    kyotoHer,
    {who: 'me', text: '1人で京都って、けっこう行動力あるね。気持ちよさそう', at: S('629') - 0.05, hook: '行動力'},
    {who: 'me', text: '僕、1人旅ってやったことないから、素直にちょっと憧れるな', at: S('630') - 0.05, hook: '憧れる'},
    {who: 'me', text: '一番テンションが上がったのって、どこだった？', at: S('631') - 0.05, hook: 'どこだった'},
  ];
  const CB = {x: 1120, y: 250, w: 1400, size: 36};
  const rowH = CB.size * 1.35 + 36 + 30;
  const Badges: React.FC<{items: ChatItem[]}> = ({items}) => (
    <>
      {items.slice(1).map((it, i) => {
        const p = r(it.at, 0.4);
        const col = i === 0 ? HOT : i === 1 ? C.goldHi : '#ffb070';
        return p <= 0 ? null : (
          <div key={i} style={{position: 'absolute', left: CB.x - CB.w / 2 - 90, top: CB.y + (i + 1) * rowH + 8, opacity: p, transform: `translateX(${(1 - p) * -30}px)`, display: 'flex', alignItems: 'center', gap: 10,
            fontFamily: SERIFB, fontSize: 34, color: col, letterSpacing: 2, whiteSpace: 'nowrap', padding: '8px 18px', borderRadius: 12, border: `2px solid ${col}`, background: 'rgba(8,10,20,0.7)', boxShadow: `0 0 18px ${col}55`}}>
            {'①②③'[i]} {STEP[i]}
          </div>
        );
      })}
    </>
  );

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 3300} warm={0.3 + 0.55 * warmth + 0.1 * Math.sin(t * 0.07)} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 62% 50% at ${52 + 16 * Math.sin(t * 0.05)}% 40%, ${tint}${warmth > 0.55 ? '24' : '16'} 0%, transparent 72%)`}} />
          <Svg>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={i % 2 ? tint : C.goldHi} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          {/* ===== 章カード：第6章（階段の影が下で順に灯る）・結び ===== */}
          <ChapterCard t={t} a={0} b={E('c6') + 0.25} no="第6章　実践編" num="06" title={['いい人止まりを抜ける', '「共感・僕・問い」の3段返し']} size={76} color={HOT} />
          {(() => {
            const o = fadeWin(t, S('c6'), E('c6') + 0.25, 0.4);
            return o > 0 ? (
              <Svg>
                <Stairs t={t} x={960 - 400 * 0.62} y={985} s={0.62} o={o * 0.85} compact lit={[0, 1, 2].map((i) => ramp(t, S('c6') + 1.2 + i * 0.45, S('c6') + 1.5 + i * 0.45))} />
              </Svg>
            ) : null;
          })()}
          <ChapterCard t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} no="結び" num="終" title={['女性が本気で惚れるのは、', '答えをくれる男ではない']} size={78} color={C.goldHi} />

          {/* ===== 601〜604：連想ゲームの床の上に、3段の階段。603 で名前が出て、604 で順に輪郭が灯る ===== */}
          <Shot t={t} w={g.D1} enter="zoom" exit="whipL" cam={[1.0, 1.08, 0, -40, 0, -30]}>
            {(() => {
              const a = S('601');
              const named = t >= S('603') - 0.05;
              const hint = [0, 1, 2].map((i) => fadeWin(t, S('604') + 0.3 + i * 0.55, S('604') + 1.6 + i * 0.55, 0.25));
              const chainP = r(a + 0.2, 0.8);
              return (
                <>
                  <Svg>
                    {/* 連想ゲームの床：金の糸でつながった吹き出しの列 */}
                    <g opacity={chainP}>
                      <rect x={180} y={820} width={1560} height={70} rx={14} fill="rgba(217,179,106,0.1)" stroke="rgba(217,179,106,0.55)" strokeWidth={2.5} />
                      {[0, 1, 2, 3, 4, 5].map((i) => {
                        const cx = 300 + i * 260, q = r(a + 0.3 + i * 0.25, 0.4);
                        return (
                          <g key={i} opacity={q}>
                            {i > 0 && <path d={`M${cx - 200},855 Q${cx - 130},${820 + Math.sin(t * 2 + i) * 8} ${cx - 60},855`} stroke={C.goldHi} strokeWidth={4} fill="none" style={{filter: `drop-shadow(0 0 6px ${C.goldHi})`}} />}
                            <rect x={cx - 60} y={835} width={120} height={40} rx={20} fill={i % 2 ? '#e9dcc0' : '#2c3458'} />
                          </g>
                        );
                      })}
                    </g>
                    <Stairs t={t} x={600} y={800} s={1.05} lit={[0, 0, 0]} hint={hint} labels={named} o={r(S('602') + 0.6, 0.6)} />
                    <Fig t={t} x={430} y={812} s={1.35} color={MAN} lean={-0.15} ph={1} o={r(S('602') + 0.3, 0.5)} />
                  </Svg>
                  <Label o={chainP} x={960} y={900} text={<>土台は<span style={{color: C.goldHi}}>連想ゲーム</span></>} size={42} font={SERIFB} />
                  <Label o={r(a, 0.5) * (1 - r(S('602') + 0.4))} x={960} y={300} text={<span style={{color: HOT2}}>実践編</span>} size={110} />
                  <Label o={r(S('602') + 0.8)} x={1640} y={250} text={<>次の<span style={{color: HOT2}}>返し方</span></>} size={58} />
                  {t > S('604') + 0.4 && <div style={{position: 'absolute', left: 1540, top: 360, opacity: r(S('604') + 0.4)}}><CountUp t={t} a={S('604') + 0.4} to={3} unit="つ" size={170} dur={0.9} color={HOT2} /></div>}
                </>
              );
            })()}
          </Shot>

          {/* ===== 605〜606：夜の公園のベンチ。彼女の頭の中に「みんなの前で怒られた」場面 ===== */}
          <Shot t={t} w={g.D2} enter="whipL" exit="fade" cam={[1.0, 1.07, 30, -10, 0, -20]}>
            {(() => {
              const a = S('606');
              const cloud = r(subAt('606', 1) - 0.2, 0.6);
              const point = r(subAt('606', 2), 0.5);
              return (
                <>
                  <Svg>
                    <Bench t={t} x={1100} y={790} s={0.95} droop={0.6 * r(a)} />
                    <Cloud x={1240} y={300} w={760} h={440} o={cloud} />
                    {cloud > 0 && (
                      <g opacity={cloud}>
                        {/* オフィスの机と、怒る先輩、うつむく彼女、見ている同僚 */}
                        <rect x={960} y={440} width={560} height={14} rx={4} fill="rgba(243,236,224,0.25)" />
                        <Fig t={t} x={1080} y={440} s={0.7} color="#9aa6c4" reach={0.7 + 0.15 * Math.sin(t * 9) * point} lean={0.15} ph={0.4} />
                        <Fig t={t} x={1230} y={440} s={0.6} color={WOMAN} female dir={-1} droop={1} ph={2} />
                        {[1360, 1420, 1480].map((px, i) => <Fig key={i} t={t} x={px} y={440} s={0.45} color={GRAY} dir={-1} ph={i} o={0.4 + 0.6 * point} />)}
                        {point > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${1135 + i * 6},${300 - i * 14} l${18 + i * 6},${-10}`} stroke={NG12} strokeWidth={4} opacity={point * (0.6 + 0.4 * Math.sin(t * 12 + i))} />)}
                      </g>
                    )}
                  </Svg>
                  <Label o={r(S('605'), 0.5) * (1 - r(a - 0.3))} x={960} y={150} text={<>もう一度、<span style={{color: C.goldHi}}>職場の先輩</span>の話</>} size={60} />
                  <Say x={920} y={170} p={r(a, 0.45) * (1 - r(subAt('606', 1) - 0.3))} lines={['最近、職場の先輩が', 'ほんとにきつくて']} size={44} tail="r" />
                  <Chip o={point} x={1240} y={590} text={<><span style={{color: NG12}}>みんなの前</span>で怒られた</>} col={NG12} size={38} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 607〜608：1つ目「共感」。会話ボードに最初の返しが積まれる ===== */}
          <Shot t={t} w={g.D3} enter="rise" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            <ChatChain t={t} items={work.slice(0, 2)} x={CB.x} y={CB.y} w={CB.w} size={CB.size} />
            <Badges items={work.slice(0, 2)} />
            <Label o={r(S('607') - 0.2)} x={1090} y={110} text={<>1つ目　<span style={{color: HOT2}}>「共感」</span></>} size={64} />
            <Svg><Stairs t={t} x={760} y={900} s={0.55} compact lit={[chimeLit[0], 0, 0]} bump={[chimeBump[0], 0, 0]} /></Svg>
          </Shot>

          {/* ===== 609：言葉のダーツ。「大変だったね」に線、3つの気持ちの言葉が彼女の胸の的に刺さる ===== */}
          <Shot t={t} w={g.D4} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const a = S('609');
              const strike = r(a + 0.6, 0.5);
              const words = ['悔しい', '恥ずかしい', '腹が立つ'];
              const tx = 1500, ty = 520;
              const hitAt = words.map((_, i) => subAt('609', 1) + 0.2 + i * 0.5);
              const hits = hitAt.filter((h) => t > h + 0.5).length;
              return (
                <>
                  <Svg>
                    <Bust t={t} x={tx} y={560} s={2.4} color={WOMAN} female ph={2} />
                    {/* 的 */}
                    {[90, 60, 30].map((rr, i) => <circle key={i} cx={tx} cy={ty + 140} r={rr} fill="none" stroke={mix12('#7f8aa8', HOT, hits / 3)} strokeWidth={4} opacity={0.5 + 0.15 * hits} />)}
                    <Heart x={tx} y={ty + 128} s={1.1 + 0.3 * (hits / 3) + 0.06 * Math.sin(t * 6) * (hits / 3)} color={mix12(ICE2, HOT, hits / 3)} o={0.4 + 0.2 * hits} />
                  </Svg>
                  <Chip o={r(a - 0.1)} x={620} y={260} text="「大変だったね」" col="#8a92aa" size={52} strike={strike} bg="rgba(30,34,48,0.85)" />
                  {strike > 0.9 && <Label o={r(a + 1.0)} x={620} y={330} text="で終わらせない" size={36} color={C.dim} font={SANS} />}
                  {words.map((w, i) => {
                    const h = hitAt[i];
                    const p = out3(cl((t - (h - 0.1)) / 0.6));
                    const sx = 520, sy = 480 + i * 130;
                    const ex = tx - 330, ey = ty + 20 + i * 110;
                    const x = sx + (ex - sx) * p, y = sy + (ey - sy) * p;
                    return <Chip key={i} o={r(h - 0.5, 0.3)} x={x} y={y} text={`「${w}」`} col={HOT} size={48} rot={(1 - p) * -6} glow={t > h + 0.5 ? 0.6 + 0.4 * Math.sin(t * 4 + i) : 0} />;
                  })}
                  <Label o={r(subAt('609', 2))} x={900} y={110} text={<>気持ちを<span style={{color: HOT2}}>ズバリ</span>言葉にする</>} size={58} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 610：2つ目「僕」。主語の札が「君」から「僕」へ裏返る ===== */}
          <Shot t={t} w={g.D5} enter="punch" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('610');
              const flip = r(subAt('610', 1) + 0.2, 0.6);
              const ang = flip * 180;
              const front = ang < 90;
              return (
                <>
                  <Label o={r(a - 0.2)} x={960} y={110} text={<>2つ目　<span style={{color: C.goldHi}}>「僕」</span></>} size={64} />
                  <div style={{position: 'absolute', left: 960 - 520, top: 330, width: 1040, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
                    <div style={{fontFamily: SANS, fontSize: 34, color: C.dim, letterSpacing: 6}}>主語</div>
                    <div style={{width: 300, height: 220, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `perspective(1400px) rotateY(${front ? ang : ang - 180}deg)`,
                      background: front ? 'rgba(40,50,80,0.9)' : 'linear-gradient(160deg, rgba(255,214,150,0.25), rgba(60,40,20,0.9))', border: `4px solid ${front ? ICE : C.goldHi}`,
                      boxShadow: front ? `0 0 30px ${ICE}55` : `0 0 ${40 + 20 * Math.sin(t * 3)}px rgba(255,217,138,0.6)`}}>
                      <span style={{fontFamily: SERIF, fontSize: 150, color: front ? ICE : '#fff', textShadow: front ? undefined : `0 0 30px ${C.goldHi}`}}>{front ? '君' : '僕'}</span>
                    </div>
                    <div style={{fontFamily: SERIFB, fontSize: 64, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap'}}>{front ? 'は、こうすべき' : 'なら、こう感じる'}</div>
                  </div>
                  <Svg>
                    {/* フラット：水平の線 */}
                    <line x1={480} y1={680} x2={480 + 960 * r(subAt('610', 1) + 0.8, 0.8)} y2={680} stroke={C.goldHi} strokeWidth={5} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${C.goldHi})`}} />
                  </Svg>
                  <Label o={r(subAt('610', 1) + 0.9)} x={960} y={710} text={<span style={{color: C.goldHi}}>フラットな一言</span>} size={50} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 611：夜の部屋。眠れずにモヤモヤしている男（「僕だったら…」の一言） ===== */}
          <Shot t={t} w={g.D6} enter="whipL" exit="fade" cam={[1.02, 1.08, 0, 20, 0, -10]}>
            {(() => {
              const a = S('611');
              return (
                <>
                  <Svg>
                    <rect x={1440} y={300} width={360} height={300} rx={8} fill="#0d1428" stroke="rgba(243,236,224,0.4)" strokeWidth={5} />
                    <line x1={1620} y1={300} x2={1620} y2={600} stroke="rgba(243,236,224,0.3)" strokeWidth={4} />
                    <path d="M1700,370 A50,50 0 1 0 1740,440 A40,40 0 1 1 1700,370 Z" fill="#fff1d0" style={{filter: 'drop-shadow(0 0 20px #ffd98a)'}} />
                    {/* ベッド */}
                    <rect x={500} y={690} width={900} height={70} rx={14} fill="#2a2f46" />
                    <rect x={480} y={600} width={40} height={180} rx={8} fill="#1d2134" />
                    <rect x={540} y={640} width={200} height={60} rx={26} fill="#d8d2c6" opacity={0.85} />
                    <Bust t={t} x={700} y={590} s={1.25} color={MAN} />
                    <path d="M760,700 Q1000,640 1360,690 L1380,760 L760,760 Z" fill="#3a4060" />
                    {/* モヤモヤの渦 */}
                    {[0, 1, 2].map((i) => {
                      const q = (t * 0.4 + i / 3) % 1;
                      const cx = 700 + Math.sin(t * 1.2 + i) * 30, cy = 430 - q * 140;
                      return <path key={i} d={`M${cx - 40},${cy} q20,-30 40,0 t40,0 q-20,30 -40,10`} fill="none" stroke="#9aa6c4" strokeWidth={5} opacity={Math.sin(Math.PI * q) * r(a + 1.5)} />;
                    })}
                  </Svg>
                  <Say x={960} y={70} p={r(a, 0.45)} lines={['「僕だったら、その日は家に帰ってからも、', 'ずっとモヤモヤして眠れないな」']} size={46} gold />
                </>
              );
            })()}
          </Shot>

          {/* ===== 612〜613：矢印の向き。「君はこうすべき」は彼女へ刺さる／「僕ならこう感じる」は自分の胸へ戻る ===== */}
          <Shot t={t} w={g.D7} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('612');
              const p2 = r(subAt('612', 1) - 0.1, 0.6);
              const no = r(S('613'), 0.5);
              return (
                <>
                  <Svg>
                    <line x1={960} y1={230} x2={960} y2={830} stroke="rgba(243,236,224,0.2)" strokeWidth={3} strokeDasharray="12 12" />
                    {/* 左：指示 */}
                    <g opacity={1 - 0.45 * p2}>
                      <Fig t={t} x={420} y={830} s={1.5} color={MAN} reach={0.8 * r(a)} ph={1} />
                      <Fig t={t} x={760} y={830} s={1.4} color={WOMAN} female dir={-1} droop={0.7 * r(a + 0.3)} ph={2} />
                      <path d={`M470,580 L${470 + 210 * r(a + 0.2)},${580 + 20 * r(a + 0.2)}`} stroke={ICE} strokeWidth={10} strokeLinecap="round" />
                      <path d={`M${680 * 1},600 l-30,-26 M680,600 l-34,14`} stroke={ICE} strokeWidth={10} strokeLinecap="round" opacity={r(a + 0.5)} />
                    </g>
                    {/* 右：感じ方 */}
                    <g opacity={0.3 + 0.7 * p2}>
                      <Fig t={t} x={1200} y={830} s={1.5} color={mix12(MAN, '#ffe2b8', p2)} ph={3} />
                      <Fig t={t} x={1580} y={830} s={1.4} color={WOMAN} female dir={-1} ph={2} />
                      <path d={`M1250,560 C1420,${470} 1420,${700} 1225,690`} fill="none" stroke={C.goldHi} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p2}
                        style={{filter: `drop-shadow(0 0 10px ${C.goldHi})`}} />
                      <Heart x={1205} y={680} s={0.6 * p2} color={C.goldHi} o={p2} />
                    </g>
                  </Svg>
                  <Chip o={r(a - 0.1)} x={580} y={300} text="「君はこうすべき」" col={ICE} size={46} strike={no} />
                  <Chip o={p2} x={1380} y={300} text="「僕ならこう感じる」" col={C.goldHi} size={46} glow={0.4 * p2} />
                  <Label o={no} x={580} y={370} text="指示" size={46} color={ICE} font={SERIFB} />
                  <Label o={r(subAt('613', 1))} x={1380} y={370} text="感じ方を伝える" size={46} color={C.goldHi} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 614：男の中に金の軸が立ち、彼女の肩の力が抜ける（責められていない安心） ===== */}
          <Shot t={t} w={g.D8} enter="whipL" exit="fade" cam={[1.0, 1.06, 20, -20]}>
            {(() => {
              const a = S('614');
              const axis = r(subAt('614', 1) - 0.2, 0.8);
              const relief = r(subAt('614', 2), 0.9);
              return (
                <>
                  <Svg>
                    <line x1={640} y1={870 - 640 * axis} x2={640} y2={870} stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${14 + 6 * Math.sin(t * 3)}px ${C.goldHi})`}} />
                    <Fig t={t} x={640} y={840} s={1.9} color={MAN} ph={1} />
                    {/* 彼女：うつむき → 肩の力が抜けて顔が上がる。まわりに温かい光 */}
                    <circle cx={1300} cy={600} r={150 + 90 * relief} fill={HOT} opacity={0.12 * relief} style={{filter: 'blur(30px)'}} />
                    <Fig t={t} x={1300} y={840} s={1.8} color={WOMAN} female dir={-1} droop={0.9 * (1 - relief)} lean={0.2 * (1 - relief)} ph={2} />
                  </Svg>
                  <Say x={1250} y={200} p={r(subAt('614', 1) - 0.1) * (1 - r(subAt('614', 2) - 0.3))} lines={['この人にも、', 'ちゃんと自分の軸がある']} size={44} think tail="r" />
                  <Say x={1250} y={220} p={r(subAt('614', 2) - 0.1)} lines={['自分は責められていない']} size={46} think tail="r" gold />
                  <Label o={axis} x={640} y={110} text={<span style={{color: C.goldHi}}>自分の軸</span>} size={52} font={SERIFB} />
                  <Label o={relief} x={1300} y={880} text={<span style={{color: HOT2}}>安心</span>} size={52} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 615：2人の男に欠けているもの（男らしさ／安心感）が、1つの吹き出しに入って届く ===== */}
          <Shot t={t} w={g.D9} enter="fade" exit="zoomOut" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('615');
              const p1 = r(a), p2 = r(subAt('615', 1) - 0.1);
              const merge = r(subAt('615', 1) + 0.6, 0.8);
              const gem = (x0: number, y0: number, col: string, txt: string, p: number) => {
                const x = x0 + (900 - x0) * merge, y = y0 + (520 - y0) * merge;
                return <Chip o={p} x={x} y={y} text={txt} col={col} size={44} glow={0.5 + 0.3 * Math.sin(t * 4)} />;
              };
              return (
                <>
                  <Svg>
                    <g opacity={p1 * (1 - 0.5 * merge)}>
                      <Fig t={t} x={400} y={840} s={1.5} color="#8890a6" ph={1} />
                      <circle cx={400} cy={430} r={60} fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="10 8" opacity={1 - merge} />
                    </g>
                    <g opacity={p2 * (1 - 0.5 * merge)}>
                      <Fig t={t} x={1520} y={840} s={1.5} color="#8890a6" dir={-1} reach={0.6} ph={2} />
                      <circle cx={1520} cy={430} r={60} fill="none" stroke={HOT} strokeWidth={4} strokeDasharray="10 8" opacity={1 - merge} />
                    </g>
                    {/* 1つの吹き出し */}
                    <g opacity={merge}>
                      <rect x={700} y={430} width={400} height={180} rx={40} fill="rgba(255,214,150,0.12)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}} />
                      <path d="M760,610 L740,660 L810,610 Z" fill="rgba(255,214,150,0.12)" stroke={C.goldHi} strokeWidth={4} />
                    </g>
                  </Svg>
                  <Label o={p1} x={400} y={880} text="共感だけの男" size={42} font={SERIFB} color={C.dim} />
                  <Label o={p2} x={1520} y={880} text="説教する男" size={42} font={SERIFB} color={C.dim} />
                  {gem(400, 430, C.goldHi, '男らしさ', p1)}
                  {gem(1520, 430, HOT, '安心感', p2)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 616〜617：3つ目「問い」。会話ボードに3段目が積まれ、3段そろう ===== */}
          <Shot t={t} w={g.D10} enter="rise" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            <ChatChain t={t} items={work} x={CB.x} y={CB.y} w={CB.w} size={CB.size} />
            <Badges items={work} />
            <Label o={r(S('616') - 0.2)} x={1090} y={110} text={<>3つ目　<span style={{color: '#ffb070'}}>「問い」</span></>} size={64} />
            <Svg><Stairs t={t} x={760} y={920} s={0.5} compact lit={[1, 1, chimeLit[2]]} bump={[0, 0, chimeBump[2]]} /></Svg>
          </Shot>

          {/* ===== 618：答えを出す（横へ流れる）ではなく、気持ちを一段深く掘る（縦へ） ===== */}
          <Shot t={t} w={g.D11} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -30]}>
            {(() => {
              const a = S('618');
              const dig = r(S('618') + 0.5, 1.2);
              return (
                <>
                  <Svg>
                    <rect x={300} y={420} width={1320} height={160} fill="#2a2430" />
                    <rect x={300} y={580} width={1320} height={260} fill="#3a1e2a" />
                    <line x1={300} y1={420} x2={1620} y2={420} stroke="rgba(243,236,224,0.4)" strokeWidth={3} />
                    <line x1={300} y1={580} x2={1620} y2={580} stroke="rgba(243,236,224,0.25)" strokeWidth={2} strokeDasharray="10 10" />
                    {/* 横の矢印（答え） */}
                    <path d={`M420,370 L${420 + 520 * r(a, 0.6)},370`} stroke="#8a92aa" strokeWidth={10} strokeLinecap="round" opacity={1 - 0.5 * dig} />
                    <path d="M940,370 l-30,-22 M940,370 l-30,22" stroke="#8a92aa" strokeWidth={10} strokeLinecap="round" opacity={r(a + 0.5) * (1 - 0.5 * dig)} />
                    {/* 縦に掘る */}
                    <rect x={1240} y={420} width={110} height={300 * dig} fill="#0a0810" />
                    <path d={`M1295,${360 + 300 * dig} l-28,-34 M1295,${360 + 300 * dig} l28,-34 M1295,${360 + 300 * dig} L1295,${330}`} stroke={HOT} strokeWidth={10} strokeLinecap="round" opacity={r(S('618') + 0.4)} />
                    <ellipse cx={1295} cy={720} rx={120} ry={40} fill={HOT} opacity={0.5 * cl(dig * 2 - 1) + 0.1 * Math.sin(t * 4)} style={{filter: 'blur(14px)'}} />
                  </Svg>
                  <Chip o={r(a + 0.3)} x={680} y={300} text="答えを出す" col="#8a92aa" size={44} strike={r(a + 1.0, 0.4)} />
                  <Label o={r(a)} x={480} y={470} text="出来事" size={44} color={C.dim} font={SERIFB} />
                  <Label o={r(a + 0.3)} x={480} y={680} text="気持ち" size={44} color={HOT2} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 619〜620：ベンチに戻る。「印象深い人の話」を混ぜると、2人の距離がぐっと縮まる ===== */}
          <Shot t={t} w={g.D12} enter="fade" exit="whipL" cam={[1.0, 1.08, 0, -20, 0, -20]}>
            {(() => {
              const a = S('619');
              const close = r(subAt('619', 2) - 0.1, 1.0);
              const gap = 560 - 260 * close;
              const ask = r(subAt('620', 1) - 0.1, 0.5);
              const ally = r(subAt('620', 2) - 0.2, 0.6);
              return (
                <>
                  <Svg>
                    <Bench t={t} x={1060} y={800} s={0.95} gap={gap} />
                    {/* 距離の矢印 */}
                    <g opacity={r(subAt('619', 2) - 0.4) * (1 - r(S('620') - 0.2))}>
                      <line x1={1060 - gap * 0.475 + 60} y1={560} x2={1060 + gap * 0.475 - 60} y2={560} stroke={HOT2} strokeWidth={5} />
                      <path d={`M${1060 - gap * 0.475 + 60},560 l20,-14 M${1060 - gap * 0.475 + 60},560 l20,14 M${1060 + gap * 0.475 - 60},560 l-20,-14 M${1060 + gap * 0.475 - 60},560 l-20,14`} stroke={HOT2} strokeWidth={5} />
                    </g>
                    <Cloud x={1420} y={330} w={460} h={300} o={ally} col="rgba(255,217,138,0.7)" />
                    {ally > 0 && (
                      <g opacity={ally}>
                        <Fig t={t} x={1370} y={420} s={0.55} color={WOMAN} female ph={2} />
                        <Fig t={t} x={1470} y={420} s={0.6} color="#ffe2b8" dir={-1} ph={4} />
                        <path d="M1395,330 Q1420,300 1445,330" stroke={C.goldHi} strokeWidth={4} fill="none" />
                      </g>
                    )}
                  </Svg>
                  <Chip o={r(subAt('619', 1) - 0.2) * (1 - r(S('620') - 0.2))} x={960} y={200} text={<>第2章の<span style={{color: C.goldHi}}>「印象深い人の話」</span></>} col={C.goldHi} size={46} glow={0.3} />
                  <Label o={close * (1 - r(S('620') - 0.2))} x={1060} y={600} text={<span style={{color: HOT2}}>距離が縮まる</span>} size={44} font={SERIFB} />
                  <Say x={760} y={120} p={ask} lines={['「ちなみに、職場で', '味方になってくれる人とかいる？」']} size={44} gold tail="l" />
                  <Label o={ally} x={1420} y={540} text={<span style={{color: C.goldHi}}>味方</span>} size={40} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 621：ジャッジされない安心の中で、彼女の胸の奥の「本音」が灯っていく ===== */}
          <Shot t={t} w={g.D13} enter="whipL" exit="fade" cam={[1.0, 1.1, 0, -20, 0, -40]}>
            {(() => {
              const a = S('621');
              const core = r(subAt('621', 1), 2.2);
              return (
                <>
                  <Svg>
                    <Bust t={t} x={620} y={720} s={1.7} color={MAN} />
                    <Bust t={t} x={1340} y={680} s={2.6} color={WOMAN} female ph={2} />
                    {/* 話す声の波（彼女から彼へ） */}
                    {[0, 1, 2, 3].map((i) => {
                      const q = (t * 0.6 + i / 4) % 1;
                      return <path key={i} d={`M${1150 - q * 380},${490} q-26,60 0,120`} fill="none" stroke={HOT2} strokeWidth={4} opacity={Math.sin(Math.PI * q) * 0.7} />;
                    })}
                    <circle cx={1340} cy={820} r={40 + 50 * core + 6 * Math.sin(t * 5)} fill={C.goldHi} opacity={0.2 + 0.5 * core} style={{filter: `blur(${10 + 10 * core}px)`}} />
                    <circle cx={1340} cy={820} r={14 + 10 * core} fill="#fff6e0" opacity={0.4 + 0.6 * core} />
                    {/* ジャッジの小槌（使わない） */}
                    <g transform="translate(620,330)" opacity={r(a, 0.4)}>
                      <rect x={-60} y={-20} width={90} height={40} rx={8} fill="#8a92aa" transform="rotate(-20)" />
                      <rect x={0} y={-6} width={110} height={12} rx={6} fill="#8a92aa" transform="rotate(-20)" />
                      <line x1={-80} y1={-70} x2={90} y2={70} stroke={NG12} strokeWidth={9} strokeLinecap="round" />
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={620} y={420} text="ジャッジしない" size={40} font={SERIFB} color={C.dim} />
                  <Label o={core} x={1340} y={260} text={<span style={{color: C.goldHi}}>自分の本音</span>} size={50} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 622〜623：昼のカフェ。楽しかった話「1人で京都に行ってきた」 ===== */}
          <Shot t={t} w={g.K1} enter="iris" exit="whipL" cam={[1.0, 1.06, 0, -20, 0, -20]}>
            {(() => {
              const a = S('623');
              const th = r(a + 0.4, 0.6);
              return (
                <>
                  <Svg>
                    <Cafe t={t} x={980} y={890} s={1.0} />
                    <Cloud x={1480} y={300} w={520} h={340} o={th} col="rgba(255,190,150,0.7)" />
                    {th > 0 && (
                      <g opacity={th}>
                        <circle cx={1550} cy={220} r={50} fill="#ffcf9a" opacity={0.6} style={{filter: 'blur(8px)'}} />
                        <Pagoda x={1420} y={430} s={0.55} />
                        <Fig t={t} x={1560 - ((t * 20) % 60)} y={430} s={0.5} color={WOMAN} female walk={1} dir={-1} ph={2} />
                      </g>
                    )}
                  </Svg>
                  <Label o={r(S('622'), 0.5) * (1 - r(a - 0.3))} x={960} y={140} text={<>今度は、<span style={{color: '#ffcf9a'}}>楽しかった話</span></>} size={64} />
                  <Say x={720} y={110} p={r(a - 0.05)} lines={['「この前、1人で京都に', '行ってきたんです」']} size={46} tail="r" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 624〜625：多くの男がやりがちな返し。金の糸が切れ、吹き出しが散る ===== */}
          <Shot t={t} w={g.K2} enter="whipL" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const a = S('624');
              const broken = r(subAt('625', 1) + 0.5, 1.0);
              return (
                <>
                  <Label o={r(a - 0.1)} x={1090} y={110} text={<>多くの男が<span style={{color: NG12}}>やりがち</span>なのは…</>} size={58} />
                  <Svg><g opacity={0.55}><Cafe t={t} x={980} y={1010} s={0.6} manBig={r(S('625'), 0.6)} /></g></Svg>
                  <ChatChain t={t} items={kyotoBad} x={CB.x} y={CB.y + 70} w={CB.w} size={36} broken={broken} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 626〜627：武勇伝とアドバイスの合わせ技 → 彼女の旅の話が「京都自慢」に乗っ取られる ===== */}
          <Shot t={t} w={g.K3} enter="punch" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('626');
              const fuse = r(a + 0.7, 0.6);
              const boom = t > a + 1.3 ? Math.exp(-(t - a - 1.3) * 4) : 0;
              const take = r(S('627') + 0.4, 1.0);
              return (
                <>
                  <Svg>
                    <g opacity={1 - r(S('627') - 0.2, 0.4)}>
                      <Mine t={t} x={960 - 330 * (1 - fuse)} y={520} s={2.2} shake={fuse} />
                      <Mine t={t} x={960 + 330 * (1 - fuse)} y={520} s={2.2} shake={fuse} />
                      <circle cx={960} cy={520} r={60 + 260 * (1 - boom)} fill="none" stroke={NG12} strokeWidth={8} opacity={boom} />
                    </g>
                  </Svg>
                  <Chip o={r(a) * (1 - fuse)} x={630} y={360} text={MINES[1]} col={NG12} size={46} />
                  <Chip o={r(a + 0.2) * (1 - fuse)} x={1290} y={360} text={MINES[3]} col={NG12} size={46} />
                  <Label o={fuse * (1 - r(S('627') - 0.2, 0.4))} x={960} y={700} text={<>{MINES[1]}<span style={{color: C.dim}}>＋</span>{MINES[3]}の<span style={{color: NG12}}>合わせ技</span></>} size={58} font={SERIFB} />
                  {/* 彼女の旅の写真カードの上に、男の京都自慢のカードがかぶさる */}
                  {t > S('627') - 0.3 && (
                    <>
                      <div style={{position: 'absolute', left: 560, top: 230, width: 520, height: 400, borderRadius: 18, overflow: 'hidden', opacity: r(S('627') - 0.3) * (1 - 0.5 * take),
                        background: 'linear-gradient(170deg,#ffcf9a,#c46a5a 70%,#5a4a7a)', border: '4px solid #fff1e0', transform: `rotate(-4deg) scale(${1 - 0.15 * take})`, filter: `grayscale(${take})`}}>
                        <svg width={520} height={400}><Pagoda x={240} y={360} s={0.62} col="#3a2a3a" /><Fig t={t} x={380} y={360} s={0.62} color="#3a2a3a" female ph={2} /></svg>
                        <div style={{position: 'absolute', left: 20, top: 16, fontFamily: SANS, fontSize: 30, color: '#3a2a3a'}}>彼女の旅の話</div>
                      </div>
                      <div style={{position: 'absolute', left: 760 + 500 * (1 - take), top: 300, width: 620, height: 420, borderRadius: 18, overflow: 'hidden', opacity: take,
                        background: 'linear-gradient(170deg,#4a3a2a,#1a1410)', border: `5px solid ${NG12}`, transform: `rotate(${3 - 3 * take}deg)`, boxShadow: `0 0 40px ${NG12}66`}}>
                        <svg width={620} height={420}><Pagoda x={180} y={390} s={0.7} col="#7a6a5a" /><Fig t={t} x={420} y={400} s={1.0} color={MAN} reach={0.9} ph={1} /></svg>
                        <div style={{position: 'absolute', left: 20, top: 16, fontFamily: SERIFB, fontSize: 40, color: '#fff'}}>あなたの<span style={{color: NG12}}>京都自慢</span></div>
                      </div>
                    </>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 628〜631：巻き戻して、同じ場面を3段返しで。糸がつながり、段バッジが付く ===== */}
          <Shot t={t} w={g.K4} enter="blur" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const rew = fadeWin(t, REW - 0.3, REW + 1.3, 0.3);
              return (
                <>
                  <ChatChain t={t} items={kyotoGood} x={CB.x} y={CB.y} w={CB.w} size={CB.size} o={r(REW + 0.9)} />
                  <Badges items={kyotoGood} />
                  <Label o={r(REW + 0.9) * (1 - r(S('629') - 0.2))} x={1090} y={120} text={<>「共感・僕・問い」の<span style={{color: HOT2}}>3段返し</span>なら</>} size={58} />
                  {rew > 0 && (
                    <AbsoluteFill style={{opacity: rew, alignItems: 'center', justifyContent: 'center'}}>
                      <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 3px, transparent 3px, transparent 9px)', transform: `translateY(${(t * 400) % 9}px)`}} />
                      <svg width={300} height={200} viewBox="-150 -100 300 200" style={{marginTop: -120}}>
                        {[0, 1].map((i) => <path key={i} d={`M${20 - i * 110},-70 L${-90 - i * 110 + 20},0 L${20 - i * 110},70 Z`} transform="translate(90,0)" fill="#fff" opacity={0.6 + 0.4 * Math.sin(t * 10 - i)} />)}
                      </svg>
                    </AbsoluteFill>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 632〜633：盛らない・認める・本音を言う（3つの所作） ===== */}
          <Shot t={t} w={g.K5} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const at = [subAt('632', 0), subAt('632', 1), subAt('632', 2)];
              const P = at.map((a) => r(a - 0.1, 0.5));
              return (
                <>
                  <Svg>
                    {/* 1：盛らない（台座が沈む） */}
                    <g opacity={0.3 + 0.7 * P[0]}>
                      <rect x={360} y={800 - 160 * (1 - P[0])} width={200} height={160 * (1 - P[0]) + 10} fill="#3a3044" stroke="rgba(217,179,106,0.5)" strokeWidth={2} />
                      <Fig t={t} x={460} y={800 - 160 * (1 - P[0])} s={1.7} color={MAN} ph={1} />
                    </g>
                    {/* 2：内面を認める（彼女の胸にやわらかい光） */}
                    <g opacity={0.3 + 0.7 * P[1]}>
                      <path d={`M960,240 L860,800 L1060,800 Z`} fill="#ffe2b0" opacity={0.12 * P[1]} />
                      <Fig t={t} x={960} y={800} s={1.7} color={WOMAN} female ph={2} />
                      <circle cx={963} cy={600} r={18 + 4 * Math.sin(t * 4)} fill={HOT2} opacity={0.8 * P[1]} style={{filter: `drop-shadow(0 0 16px ${HOT})`}} />
                    </g>
                    {/* 3：本音を言う（胸のハート） */}
                    <g opacity={0.3 + 0.7 * P[2]}>
                      <Fig t={t} x={1460} y={800} s={1.7} color={mix12(MAN, '#ffe2b8', P[2])} dir={-1} ph={3} />
                      <Heart x={1460} y={590} s={0.8 * P[2]} color={HOT} o={P[2]} />
                    </g>
                  </Svg>
                  <Label o={P[0]} x={460} y={880} text="すごさを盛らない" size={40} font={SERIFB} />
                  <Label o={P[1]} x={960} y={880} text={<>内面を<span style={{color: HOT2}}>さらっと認める</span></>} size={40} font={SERIFB} />
                  <Label o={P[2]} x={1460} y={880} text="カッコつけずに本音" size={40} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 634〜635：主役は女性のまま。話す時間の棒は、あなたのほうが短い ===== */}
          <Shot t={t} w={g.K6} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('634'), b = S('635');
              const bars = r(b + 0.2, 1.2);
              const spot = r(a, 0.6) * (1 - 0.6 * r(b - 0.2));
              return (
                <>
                  <Svg>
                    <path d={`M1000,140 L840,820 L1160,820 Z`} fill="#ffe8c0" opacity={0.16 * spot} />
                    <ellipse cx={1000} cy={830} rx={180} ry={30} fill="#ffe8c0" opacity={0.25 * spot} />
                    <Fig t={t} x={1000} y={820} s={1.9} color={WOMAN} female ph={2} o={0.4 + 0.6 * spot} />
                    <Fig t={t} x={1470} y={820} s={1.4} color="#7b8299" dir={-1} ph={1} o={0.4 + 0.6 * spot} />
                  </Svg>
                  <Label o={r(a, 0.5) * (1 - r(b - 0.3, 0.4))} x={1000} y={120} text={<>話の主役は、最後まで<span style={{color: HOT2}}>女性</span></>} size={56} />
                  {bars > 0 && (
                    <div style={{position: 'absolute', left: 500, top: 200, width: 1000, opacity: r(b, 0.4)}}>
                      {[['女性', 0.95, HOT], ['あなた', 0.42, C.goldHi]].map(([nm, k, col], i) => (
                        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 46}}>
                          <div style={{width: 150, fontFamily: SERIFB, fontSize: 48, color: col as string, textAlign: 'right'}}>{nm}</div>
                          <div style={{height: 70, width: 760 * (k as number) * out3(cl((bars - i * 0.15) / 0.85)), borderRadius: 35, background: `linear-gradient(90deg, ${col}88, ${col})`, boxShadow: `0 0 26px ${col}66`}} />
                        </div>
                      ))}
                      <div style={{fontFamily: SANS, fontSize: 34, color: C.dim, letterSpacing: 6, marginLeft: 176}}>話す時間</div>
                    </div>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 636：共感も、僕の一言も、問い返しも、すべて「一言」 ===== */}
          <Shot t={t} w={g.K7} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('636');
              const items = ['共感', '僕の一言', '問い返し'];
              // 「問い返しも、」で3枚目、「すべて一言で」でスタンプ（2つ目の字幕の頭から約0.7秒）
              const appear = [a, a + 0.8, subAt('636', 1) - 0.1];
              const st = r(subAt('636', 1) + 0.7, 0.4);
              return (
                <>
                  {items.map((s, i) => {
                    const p = r(appear[i], 0.4);
                    const col = i === 0 ? HOT : i === 1 ? C.goldHi : '#ffb070';
                    return (
                      <div key={i} style={{position: 'absolute', left: 300 + i * 460, top: 380, width: 400, height: 240, borderRadius: 26, opacity: p, transform: `translateY(${(1 - out3(p)) * 40 + Math.sin(t * 1.4 + i) * 5}px)`,
                        border: `3px solid ${col}`, background: 'rgba(10,12,24,0.8)', boxShadow: `0 0 30px ${col}44`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                        <div style={{fontFamily: SERIFB, fontSize: 58, color: '#fff', letterSpacing: 3, whiteSpace: 'nowrap'}}>{s}</div>
                      </div>
                    );
                  })}
                  {items.map((_, i) => <Stamp key={i} x={500 + i * 460} y={660} p={r(subAt('636', 1) + 0.7 + i * 0.25, 0.3)} text="一言で" color={C.key} size={50} rot={-8} />)}
                  <Label o={st} x={960} y={160} text={<>すべて<span style={{color: C.key}}>一言</span>で終わらせる</>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 637：夜のバー。3段返しを続けたあと、女性のほうから「実はね…」 ===== */}
          <Shot t={t} w={g.K8} enter="iris" exit="fade" cam={[1.0, 1.1, 0, -30, 0, -30]}>
            {(() => {
              const a = S('637');
              const jit = r(JITSU - 0.2, 0.6);
              const ans = r(subAt('637', 3) - 0.1, 0.5);
              return (
                <>
                  <Svg>
                    <Bar t={t} x={960} y={780} s={0.92} glow={jit} lean={jit} />
                    {jit > 0 && Array.from({length: 8}, (_, i) => {
                      const q = ((t - JITSU) * 0.35 + i / 8) % 1;
                      return <Heart key={i} x={1170 + Math.sin(i * 2.3 + t) * 90} y={520 - q * 380} s={0.5 + 0.2 * (i % 3)} color={i % 2 ? HOT : C.goldHi} o={jit * Math.sin(Math.PI * q)} />;
                    })}
                  </Svg>
                  <Label o={r(a) * (1 - jit)} x={960} y={130} text="3段返しを続けると…" size={56} />
                  <Say x={1180} y={150} p={jit} lines={['「実はね…」']} size={78} gold tail="r" />
                  <Stamp x={470} y={470} p={ans} text="心を開いた証拠" color={C.goldHi} size={60} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 638：「ただのいい人」の枠が割れ、男が外へ踏み出して「恋愛対象」のフォルダへ入る ===== */}
          <Shot t={t} w={g.K9} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('638');
              const brk = r(a + 0.5, 0.6);
              const step = r(a + 0.8, 1.2);
              const fold = r(a + 0.9, 0.6);
              const inF = r(a + 1.9, 0.5);
              return (
                <>
                  <Svg>
                    <g opacity={1 - 0.7 * brk}>
                      <rect x={420} y={250} width={520} height={620} rx={10} fill="rgba(80,86,104,0.25)" stroke="#8a92aa" strokeWidth={8} />
                      {brk > 0 && <path d="M680,250 L640,420 L730,520 L660,700 L700,870" fill="none" stroke="#fff" strokeWidth={5} opacity={brk} />}
                    </g>
                    {/* 恋愛対象フォルダ（右）。男が入ると温かく光る */}
                    <g opacity={fold} transform={`translate(1420,560) scale(${0.9 + 0.1 * out3(fold)})`}>
                      <ellipse cx={0} cy={40} rx={330} ry={260} fill={HOT} opacity={0.10 + 0.14 * inF} style={{filter: 'blur(40px)'}} />
                      <path d="M-280,-230 L-110,-230 L-80,-190 L280,-190 L280,300 L-280,300 Z" fill={mix12('rgba(60,40,52,0.85)', 'rgba(120,50,70,0.85)', inF)} stroke={HOT2} strokeWidth={6}
                        style={{filter: `drop-shadow(0 0 ${12 + 18 * inF}px ${HOT})`}} />
                    </g>
                    <Fig t={t} x={680 + 740 * step} y={850} s={2.0} color={mix12('#8a92aa', '#ffe2b8', step)} walk={step > 0.02 && step < 0.98 ? 1 : 0} ph={1} />
                  </Svg>
                  <Label o={r(a - 0.2) * (1 - brk)} x={680} y={180} text={<span style={{color: '#aab2c8'}}>「ただのいい人」</span>} size={60} font={SERIFB} />
                  <Label o={fold} x={1420} y={290} text={<span style={{color: HOT2}}>恋愛対象</span>} size={58} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 901〜902：浅い穴をたくさん掘る（話題集め）より、1つの話を深く掘る ===== */}
          <Shot t={t} w={g.Z1} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -20, 0, -20]}>
            {(() => {
              const a = S('901'), b = S('902');
              const deep = r(b, 1.6);
              return (
                <>
                  <Svg>
                    <rect x={200} y={420} width={1520} height={460} fill="#1e1a24" />
                    <line x1={200} y1={420} x2={1720} y2={420} stroke="rgba(243,236,224,0.4)" strokeWidth={3} />
                    {/* 浅い穴（話題）がたくさん */}
                    {Array.from({length: 7}, (_, i) => {
                      const p = r(a + 0.2 + i * 0.18, 0.3);
                      return <ellipse key={i} cx={300 + i * 115} cy={430} rx={44} ry={18 * p} fill="#0a0810" opacity={(0.4 + 0.6 * p) * (1 - 0.5 * deep)} />;
                    })}
                    {/* 1本の深い縦坑 */}
                    <rect x={1330} y={420} width={120} height={420 * deep} fill="#0a0810" />
                    <ellipse cx={1390} cy={420 + 420 * deep} rx={110} ry={40} fill={C.goldHi} opacity={0.55 * deep + 0.1 * Math.sin(t * 4)} style={{filter: 'blur(14px)'}} />
                    <circle cx={1390} cy={415 + 420 * deep} r={14 * deep} fill="#fff1d0" />
                  </Svg>
                  <Chip o={r(a + 0.3)} x={680} y={300} text="話題が足りない" col="#8a92aa" size={46} strike={r(subAt('901', 1) + 0.4, 0.4)} />
                  <Label o={r(b - 0.1)} x={1390} y={300} text={<>1つの話を、<span style={{color: C.goldHi}}>深く掘る</span></>} size={52} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 903：良かれと思った言葉が、あなたを「男」の枠から押し出していた ===== */}
          <Shot t={t} w={g.Z2} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('903');
              const push = r(subAt('903', 2) - 0.1, 1.2);
              return (
                <>
                  <Svg>
                    <rect x={700} y={260} width={520} height={600} rx={12} fill="rgba(255,122,154,0.06)" stroke={mix12(HOT, '#5a6078', push)} strokeWidth={8} style={{filter: `drop-shadow(0 0 ${20 * (1 - push)}px ${HOT})`}} />
                    <text x={960} y={330} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={mix12(HOT2, '#5a6078', push)}>男</text>
                    <Fig t={t} x={960 - 560 * push} y={840} s={1.9} color={mix12(MAN, '#7b8299', push)} lean={push > 0 && push < 1 ? 0.4 : 0} ph={1} />
                  </Svg>
                  {['うなずくだけ', MINES[1], MINES[2], MINES[3]].map((s, i) => {
                    const p = r(a + 0.3 + i * 0.35, 0.4);
                    const x = 1640 - 360 * push + Math.sin(t * 2 + i) * 6;
                    return <Chip key={i} o={p} x={x} y={420 + i * 110} text={`「${s}」`} col="#8a92aa" size={38} bg="rgba(30,34,48,0.9)" />;
                  })}
                  <Label o={r(a - 0.1)} x={960} y={150} text={<>良かれと思って<span style={{color: C.dim}}>返していた言葉</span></>} size={54} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 904〜907：地雷のまとめ。1つずつ語られるたびに解除済み（金）になる ===== */}
          <Shot t={t} w={g.Z3} enter="rise" exit="fade" cam={[1.0, 1.03, 0, -10]}>
            {(() => {
              const rows: [string, string][] = [[MINES[1], '自信のなさの裏返し'], [MINES[2], '味方になるはずの男からの裏切り'], [MINES[3], '上から目線のダメ出し'], ['うなずくだけと共感だけ', '女友達止まり']];
              const ids = ['904', '905', '906', '907'];
              return (
                <>
                  {rows.map(([nm, v], i) => {
                    const p = r(S(ids[i]) - 0.15, 0.4);
                    const done = r(E(ids[i]) - 0.6, 0.4);
                    const on = t >= S(ids[i]) - 0.15 && t < E(ids[i]) + 0.3;
                    return (
                      <div key={i} style={{position: 'absolute', left: 260, top: 250 + i * 150, width: 1400, height: 120, display: 'flex', alignItems: 'center', gap: 30, opacity: 0.25 + 0.75 * p,
                        transform: `translateX(${(1 - out3(p)) * 40}px)`, borderRadius: 18, padding: '0 30px', boxSizing: 'border-box',
                        background: on ? 'rgba(255,77,77,0.12)' : 'rgba(8,10,20,0.55)', border: `2px solid ${done > 0.5 ? C.gold : on ? NG12 : 'rgba(243,236,224,0.2)'}`}}>
                        <svg width={100} height={100} viewBox="-50 -50 100 100" style={{flex: 'none', overflow: 'visible'}}><Mine t={t} x={0} y={0} s={0.9} done={done} shake={on && done < 0.5 ? 0.3 : 0} /></svg>
                        <span style={{fontFamily: SERIFB, fontSize: 44, color: done > 0.5 ? C.goldHi : '#fff', whiteSpace: 'nowrap', letterSpacing: 2}}>{nm}</span>
                        <span style={{fontFamily: SANS, fontSize: 40, color: C.dim}}>→</span>
                        <span style={{fontFamily: SERIFB, fontSize: 44, color: on ? '#fff' : C.ink, whiteSpace: 'nowrap', letterSpacing: 2, opacity: p}}>{v}</span>
                      </div>
                    );
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 908〜910：次に2人きりになったら（3つの行動に順にチェック） ===== */}
          <Shot t={t} w={g.Z4} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const items: [string, React.ReactNode][] = [
                ['908', <>女性の言葉を1つ拾って、<span style={{color: C.goldHi}}>連想ゲーム</span></>],
                ['909', <>正しい答えを<span style={{color: ICE}}>飲み込む</span></>],
                ['910', <><span style={{color: HOT2}}>「共感・僕・問い」</span>＋印象深い人の話</>],
              ];
              return (
                <>
                  <Label o={r(S('908') - 0.2)} x={960} y={120} text={<>次に女性と<span style={{color: HOT2}}>2人きり</span>になったら</>} size={56} />
                  {items.map(([id, txt], i) => {
                    const p = r(S(id) - 0.1, 0.45), ck = r(E(id) - 0.8, 0.5);
                    const on = t >= S(id) - 0.1 && t < E(id) + 0.3;
                    return (
                      <div key={i} style={{position: 'absolute', left: 330, top: 280 + i * 170, width: 1260, height: 130, display: 'flex', alignItems: 'center', gap: 34, opacity: 0.25 + 0.75 * p,
                        borderRadius: 20, padding: '0 36px', boxSizing: 'border-box', background: on ? 'rgba(255,190,120,0.12)' : 'rgba(8,10,20,0.6)', border: `2px solid ${on ? C.goldHi : 'rgba(217,179,106,0.35)'}`}}>
                        <svg width={70} height={70}>
                          <rect x={4} y={4} width={62} height={62} rx={10} fill="none" stroke="rgba(255,245,230,0.7)" strokeWidth={4} />
                          <path d="M16,36 L30,50 L56,16" fill="none" stroke={C.key} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - ck)} />
                        </svg>
                        <span style={{fontFamily: SANS, fontSize: 40, color: C.gold}}>{'①②③'[i]}</span>
                        <span style={{fontFamily: SERIFB, fontSize: 50, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 2}}>{txt}</span>
                      </div>
                    );
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 911：女性の感情が動いたとき、その隣にいる男が「特別な男」になる ===== */}
          <Shot t={t} w={g.Z5} enter="fade" exit="fade" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const a = S('911');
              const move = r(a + 0.2, 1.0), sp = r(subAt('911', 1) - 0.1, 0.8);
              return (
                <>
                  <Svg>
                    <circle cx={1160} cy={560} r={120 + 120 * move} fill={HOT} opacity={0.14 * move} style={{filter: 'blur(30px)'}} />
                    {/* 隣の男に上から金の光（特別な男） */}
                    <path d="M860,120 L720,850 L1000,850 Z" fill="#ffe2b0" opacity={0.16 * sp} />
                    <ellipse cx={860} cy={860} rx={170} ry={28} fill="#ffe2b0" opacity={0.28 * sp} />
                    <Fig t={t} x={1160} y={850} s={2.0} color={WOMAN} female dir={-1} ph={2} />
                    <Heart x={1166} y={600} s={0.6 + 0.3 * move + 0.05 * Math.sin(t * 6)} color={HOT} o={0.4 + 0.6 * move} />
                    <path d={`M1130,600 Q1010,${540 + Math.sin(t * 3) * 10} 900,600`} fill="none" stroke={C.goldHi} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sp} style={{filter: `drop-shadow(0 0 10px ${C.goldHi})`}} />
                    <circle cx={860} cy={560} r={100 + 60 * sp} fill={C.goldHi} opacity={0.12 * sp} style={{filter: 'blur(26px)'}} />
                    <Fig t={t} x={860} y={850} s={2.0} color={mix12(MAN, '#ffe2b8', sp)} ph={1} />
                  </Svg>
                  <Label o={move} x={1160} y={170} text={<>女性の<span style={{color: HOT2}}>感情が動く</span></>} size={48} font={SERIFB} />
                  <Chip o={sp} x={720} y={260} text={<>その隣が<span style={{color: C.goldHi}}>特別な男</span></>} col={C.goldHi} size={50} glow={0.4 + 0.2 * Math.sin(t * 3)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 912〜913：答えをくれる男ではなく（線が引かれる）、気持ちを動かしてくれる男 ===== */}
          <Shot t={t} w={g.Z6} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('912');
              const st = r(subAt('912', 1) + 0.6, 0.5);
              return (
                <>
                  <Svg>
                    <Fig t={t} x={700} y={850} s={1.8} color={mix12(MAN, '#7b8299', st)} reach={0.8} ph={1} />
                    <g transform={`translate(850,560) rotate(${Math.sin(t * 2) * 3})`} opacity={1 - 0.5 * st}>
                      <rect x={-60} y={-50} width={120} height={100} rx={10} fill="#3a3a4a" stroke="#aab2c8" strokeWidth={4} />
                      <text x={0} y={16} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill="#fff">答え</text>
                    </g>
                    <Fig t={t} x={1280} y={850} s={1.8} color={WOMAN} female dir={-1} ph={2} />
                  </Svg>
                  <Chip o={r(subAt('912', 1) - 0.1)} x={960} y={250} text="答えをくれる男" col="#8a92aa" size={56} strike={st} />
                  <Label o={r(a - 0.1)} x={960} y={110} text="女性が本気で惚れるのは" size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 914：恋にも欲にも、理屈があります ===== */}
          <Shot t={t} w={g.Z7} enter="fade" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('914');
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

          {/* エンドカード（チャンネル登録の案内の声と同時にボタン） */}
          <EndCard t={t} from={gEnd[0]} endAt={subHas('チャンネル登録', S('915') + 2.3)} duration={duration} />

          {/* 012 の工夫：女性の気持ちメーター（左端） */}
          <HeartMeter t={t} o={meterO} v={heat} />
          {/* 012 の工夫：地雷トラッカー（結びのまとめで4つとも解除済み） */}
          <MineHUD t={t} o={fadeWin(t, S('904') - 0.2, E('907') + 0.6, 0.4)} cur={0} shown={4} all={t >= ALLMINE ? 1 : 0} />
        </AbsoluteFill>

        {/* 右上の3段（チャイムと同時に1段ずつ光る） */}
        {hudO > 0 && (
          <Svg>
            <Stairs t={t} x={1560} y={190} s={0.4} compact lit={hudLit} bump={hudBump} o={hudO} />
          </Svg>
        )}

        {/* 山場の光 */}
        <AbsoluteFill style={{background: 'rgba(255,226,200,1)', opacity: 0.16 * flash, pointerEvents: 'none'}} />

        {/* 強調テロップ */}
        {TT.map((x) => <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />)}
        {SL.map((x) => <Slam key={x.id} t={t} a={x.a} b={x.b} rows={x.rows} size={x.size} mode={x.mode} y={x.y} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} quoteColor={C.goldHi} />
      {/* パートの頭は黒から、最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu12D: React.FC<Body12DProps> = (p) => {
  useFonts();
  return <Body12D {...p} />;
};
void H;
void Tag;
