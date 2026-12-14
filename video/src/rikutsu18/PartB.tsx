// 恋と欲の化学 rikutsu-018「両想いなのに始まらない大人の男女」パートB
// 第2章（「確信」は待つものではない。低リスクなテストで確かめるもの）＋第3章（脈ありか社交辞令かを白黒つける「答え合わせ」の誘い方）。
// 文ごとの時間は episodes/rikutsu-018-mutual-feelings/video/partB_timeline.json。台本は 03_script_narration.txt（v5）。
// 時刻は文の中の文字の位置から取る（kw）。字幕の切れ目の時刻は、文の途中に「。」がある行でずれるため使わない（音声の間で確かめた）。
// このパートの絵（すべて SVG/HTML の自作。人影は顔なし。研究の場面は概念図）：
//   ① 男の足のブレーキ（202〜203）：「関係を壊したくない」「年の差」の重りがペダルを踏み込む。50代の女性の回（320）で、女性側も同じペダルを踏む
//   ② 確信メーター（205〜206）：頭の中では100%まで上がるのに、待っている現実の針は届かない
//   ③ あぶり出し（304）：白い紙をロウソクで炙ると、隠れていたハートが浮かぶ＝「相手の本心を炙り出すテスト」
//   ④ スマホの誘いの文面（309・316・318・320）を1文ずつ打ち込み、条件（以前の会話・場所・2人きり・日時）の札が横に付く
//   ⑤ 返事の判定ボード（322〜324）：3つの返事が上から順に判定され、来週の水曜の丸・恋愛対象外・もう一度の矢印で見せる
//   ⑥ 年代のタブ（315〜320）：上に3つのタブ、いま話している年代だけ光る
//   ⑦ 2人の心拍ライン（PulsePair）：207 はずれたまま（0.12）、322 の代案で近づき（0.7）、334 の帰り道で 0.85 まで（完全に揃うのはパートD）
// 画面の数字は台本にあるもの（100パーセント・1回・2つ・1つ目・2つ目・1時間・3つ・1つだけ・1時間半から2時間・年代）だけ。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Bust, Fig, Tag, Say, ChapterCard, CountUp, Phone, Dinner, Candle, Cal, useBokeh, MAN, WOMAN,
} from '../rikutsu10/Kit10';
import {PulsePair, Telop18, T18, t18win, GOLD18, KEYC18, COLD18, HIM, keyv, mix12} from './Kit18';

export type Body18BProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 44, color = C.ink, font = SERIFB}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );
const K: React.FC<{c?: string; children: React.ReactNode}> = ({c = KEYC18, children}) => <span style={{color: c}}>{children}</span>;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const MANC = MAN, HERC = WOMAN, OKG = '#7dffb0';

// =====================================================================
// 小物（すべて自作）
// =====================================================================
/** 夜の職場（窓の外の街の灯り・床）。warm：朝の光 0〜1 */
const OfficeBG: React.FC<{t: number; morning?: number}> = ({t, morning = 0}) => (
  <g>
    <rect x={150} y={90} width={1620} height={520} rx={8} fill={mix12('#0b1430', '#5a6f96', morning)} stroke="rgba(243,236,224,0.25)" strokeWidth={4} />
    {morning > 0 && <circle cx={1500} cy={560} r={120} fill="#ffd9a0" opacity={0.5 * morning} style={{filter: 'blur(20px)'}} />}
    {Array.from({length: 14}, (_, i) => {
      const bx = 170 + i * 115, bh = 140 + ((i * 53) % 190);
      return (
        <g key={i}>
          <rect x={bx} y={610 - bh} width={96} height={bh} fill={mix12('#141c36', '#3a4766', morning)} />
          {Array.from({length: Math.floor(bh / 34)}, (_, j) => [0, 1, 2].map((c) => (
            <rect key={`${j}-${c}`} x={bx + 12 + c * 28} y={610 - bh + 14 + j * 34} width={14} height={14} fill="#ffd98a" opacity={(1 - morning) * (((i * 7 + j * 3 + c) % 5) < 2 ? 0.55 + 0.2 * Math.sin(t * 0.7 + i + j) : 0.06)} />
          )))}
        </g>
      );
    })}
    {[1, 2, 3, 4].map((i) => <line key={i} x1={150 + i * 324} y1={90} x2={150 + i * 324} y2={610} stroke="rgba(243,236,224,0.22)" strokeWidth={5} />)}
    <rect x={0} y={860} width={W} height={260} fill="#111523" />
    <line x1={0} y1={860} x2={W} y2={860} stroke="rgba(217,179,106,0.25)" strokeWidth={2} />
  </g>
);
/** 机とモニター */
const Desk: React.FC<{t: number; x: number; y: number; s?: number; glow?: number}> = ({t, x, y, s = 1, glow = 0.6}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={100} rx={8} fill="#1d2338" stroke="rgba(243,236,224,0.4)" strokeWidth={3} />
    <rect x={-70} y={-140} width={140} height={80} rx={4} fill={HIM} opacity={0.18 + 0.12 * glow + 0.03 * Math.sin(t * 3)} />
    <rect x={-8} y={-50} width={16} height={30} fill="#2a2f44" />
    <rect x={-170} y={-20} width={340} height={22} rx={6} fill="#5a4636" />
    <rect x={-150} y={2} width={14} height={120} fill="#2a2f44" /><rect x={136} y={2} width={14} height={120} fill="#2a2f44" />
  </g>
);
/** 喫茶店の吊りランプ */
const Lamp: React.FC<{t: number; x: number; y: number; h?: number; w?: number; k?: number}> = ({t, x, y, h = 520, w = 560, k = 1}) => (
  <g>
    <line x1={x} y1={-20} x2={x} y2={y - 20} stroke="rgba(243,236,224,0.25)" strokeWidth={2} />
    <path d={`M${x - 44},${y} Q${x},${y - 50} ${x + 44},${y} Z`} fill="#3a2a20" stroke="rgba(243,236,224,0.4)" strokeWidth={2} />
    <path d={`M${x - 36},${y} L${x - w / 2},${y + h} L${x + w / 2},${y + h} L${x + 36},${y} Z`} fill="#ffd9a0" opacity={(0.08 + 0.015 * Math.sin(t * 2.3)) * k} style={{filter: 'blur(10px)'}} />
    <ellipse cx={x} cy={y + 4} rx={18} ry={7} fill="#ffd9a0" opacity={0.9 * k} style={{filter: 'drop-shadow(0 0 14px #ffd9a0)'}} />
  </g>
);
/** 喫茶店の丸テーブル（コーヒー2つ） */
const CafeTable: React.FC<{t: number; x: number; y: number; s?: number; cups?: number}> = ({t, x, y, s = 1, cups = 2}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={240} ry={30} fill="#5a3d2c" />
    <ellipse cx={0} cy={-4} rx={240} ry={26} fill="#7a5640" />
    <rect x={-10} y={10} width={20} height={190} fill="#3a2a20" />
    <ellipse cx={0} cy={204} rx={90} ry={14} fill="#3a2a20" />
    {[-120, 110].slice(0, cups).map((cx, i) => (
      <g key={i} transform={`translate(${cx},-24)`}>
        <path d="M-24,-30 L24,-30 L19,6 Q0,14 -19,6 Z" fill="#efe6d6" />
        <path d="M24,-22 Q42,-18 38,-4 Q34,6 22,2" fill="none" stroke="#efe6d6" strokeWidth={6} />
        {[0, 1].map((k) => <path key={k} d={`M${-8 + k * 14},-38 q6,-14 0,-26 q-6,-12 2,-24`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={3} opacity={0.4 + 0.4 * Math.sin(t * 2 + k + i)} transform={`translate(0,${-((t * 10 + k * 7) % 10)})`} />)}
      </g>
    ))}
  </g>
);
/** 喫茶店の背景（板張りの壁・窓） */
const CafeBG: React.FC<{t: number; k?: number}> = ({t, k = 1}) => (
  <g opacity={k}>
    <rect x={0} y={0} width={W} height={1080} fill="#20140f" opacity={0.55} />
    {Array.from({length: 16}, (_, i) => <line key={i} x1={i * 128} y1={0} x2={i * 128} y2={880} stroke="rgba(255,214,150,0.06)" strokeWidth={6} />)}
    <rect x={230} y={150} width={420} height={330} rx={10} fill="rgba(255,214,150,0.06)" stroke="rgba(217,179,106,0.3)" strokeWidth={4} />
    <line x1={440} y1={150} x2={440} y2={480} stroke="rgba(217,179,106,0.3)" strokeWidth={4} />
    <rect x={0} y={880} width={W} height={200} fill="#140c08" />
    <Lamp t={t} x={980} y={250} h={560} w={680} />
  </g>
);
/** 夕方〜夜の通り（ビルの影・街灯） */
const StreetBG: React.FC<{t: number; dusk?: number}> = ({t, dusk = 0.5}) => (
  <g>
    <rect x={-100} y={0} width={2120} height={900} fill={mix12('#3a2a48', '#0c1226', 1 - dusk)} opacity={0.6} />
    {Array.from({length: 11}, (_, i) => {
      const bx = -40 + i * 190, bh = 260 + ((i * 71) % 260);
      return <rect key={i} x={bx} y={860 - bh} width={160} height={bh} fill="#151a2c" opacity={0.85} />;
    })}
    {Array.from({length: 40}, (_, i) => <rect key={i} x={10 + ((i * 97) % 1880)} y={430 + ((i * 53) % 380)} width={12} height={12} fill="#ffd98a" opacity={0.25 + 0.2 * Math.sin(t + i)} />)}
    <circle cx={1660} cy={440} r={160} fill="#ffd9a0" opacity={0.1 + 0.02 * Math.sin(t * 2)} style={{filter: 'blur(30px)'}} />
    <rect x={1653} y={440} width={14} height={440} fill="#1f1f28" />
    <rect x={1634} y={410} width={52} height={36} rx={8} fill="#ffe2ad" style={{filter: 'drop-shadow(0 0 18px #ffd9a0)'}} />
    <rect x={-100} y={880} width={2120} height={200} fill="#0e111c" />
    <line x1={-100} y1={880} x2={2020} y2={880} stroke="rgba(217,179,106,0.25)" strokeWidth={2} />
  </g>
);
/** ブレーキペダル（横から。上の軸から下がるペダルを、左から来た靴が奥へ踏み込む。press：0〜1） */
const Pedal: React.FC<{x: number; y: number; s?: number; press: number; leg?: string}> = ({x, y, s = 1, press, leg = MANC}) => {
  const ang = -26 * press;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-420} y={60} width={760} height={26} rx={10} fill="#22283c" />
      <rect x={-40} y={-470} width={260} height={40} rx={10} fill="#22283c" />
      <circle cx={0} cy={-440} r={18} fill="#5d6273" stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
      <g transform={`rotate(${ang},0,-440)`}>
        <rect x={-11} y={-440} width={22} height={420} rx={9} fill="#8a8fa3" />
        <rect x={-34} y={-90} width={46} height={170} rx={14} fill="#c9ccd6" stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-30} y={-72 + i * 38} width={8} height={24} rx={3} fill="#3a3e4c" />)}
        {/* 靴と足（左から） */}
        <path d="M-40,-70 L-40,70 L-230,70 Q-280,66 -282,30 L-270,-40 Q-250,-70 -200,-74 Z" fill="#2a2433" stroke={leg} strokeWidth={4} />
        <path d="M-262,-34 L-206,-72 L-520,-580 L-610,-520 Z" fill={leg} opacity={0.92} />
      </g>
      <text x={130} y={-500} fontFamily={SERIFB} fontSize={44} fill="#ff6a7a" letterSpacing={6} opacity={0.5 + 0.5 * press}>ブレーキ</text>
    </g>
  );
};
/** 重り（気持ちのブレーキ） */
const Weight: React.FC<{x: number; y: number; p: number; text: string; w?: number}> = ({x, y, p, text, w = 300}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: cl(p * 2), transform: `translateY(${(1 - out3(p)) * -260}px)`}}>
      <div style={{margin: '0 auto', width: 40, height: 26, borderRadius: '20px 20px 0 0', border: '6px solid #8a8fa3', borderBottom: 'none'}} />
      <div style={{background: 'linear-gradient(180deg,#5d6273,#3a3e4c)', borderRadius: 18, padding: '14px 10px', textAlign: 'center', fontFamily: SERIFB, fontSize: 36, color: C.ink, letterSpacing: 2, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}>{text}</div>
    </div>
  );
/** 確信メーター（半円）。v：0〜1。goalGlow：100% の目盛りの光 */
const Gauge: React.FC<{t: number; x: number; y: number; r?: number; v: number; goalGlow?: number; o?: number; label?: string}> = ({t, x, y, r = 220, v, goalGlow = 0, o = 1, label = '確信'}) => {
  const ang = (k: number) => Math.PI + cl(k) * Math.PI;
  const pt = (k: number, rr = r) => [x + Math.cos(ang(k)) * rr, y + Math.sin(ang(k)) * rr];
  const [ex, ey] = pt(v);
  const [nx, ny] = pt(v, r - 40);
  const gx = x + r + 10, gy = y + 60;
  return (
    <g opacity={o}>
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`} fill="none" stroke="rgba(243,236,224,0.16)" strokeWidth={34} strokeLinecap="round" />
      {v > 0.005 && <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${ex},${ey}`} fill="none" stroke={GOLD18} strokeWidth={34} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${GOLD18})`}} />}
      {Array.from({length: 11}, (_, i) => {
        const [a1, b1] = pt(i / 10, r + 26), [a2, b2] = pt(i / 10, r + 40);
        return <line key={i} x1={a1} y1={b1} x2={a2} y2={b2} stroke="rgba(243,236,224,0.5)" strokeWidth={4} />;
      })}
      <line x1={x} y1={y} x2={nx} y2={ny} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      <circle cx={x} cy={y} r={18} fill="#fff" />
      <circle cx={gx} cy={gy} r={34 + 6 * Math.sin(t * 4)} fill={KEYC18} opacity={0.25 * goalGlow} style={{filter: 'blur(8px)'}} />
      <text x={gx + 6} y={gy + 12} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={goalGlow > 0 ? KEYC18 : C.dim}>100%</text>
      <text x={x} y={y + 70} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.ink} letterSpacing={6}>{label}</text>
    </g>
  );
};
/** 時計（arc0〜arc1：文字盤の上の色付きの弧、時間の割合 0〜1＝12時間ではなく2時間で1周の扱いはしない：spin で針だけ回す） */
const Clock: React.FC<{t: number; x: number; y: number; r?: number; spin?: number; arc?: [number, number]; arcCol?: string; hand?: number}> = ({t, x, y, r = 120, spin = 0, arc, arcCol = GOLD18, hand}) => {
  const m = hand !== undefined ? hand : (t * spin) % 1;
  const ma = m * Math.PI * 2 - Math.PI / 2, ha = (m / 12) * Math.PI * 2 - Math.PI / 2 + (spin ? t * spin * 0.5 : 0);
  const ap = (k: number) => [x + Math.cos(k * Math.PI * 2 - Math.PI / 2) * (r - 18), y + Math.sin(k * Math.PI * 2 - Math.PI / 2) * (r - 18)];
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="rgba(14,18,34,0.92)" stroke="rgba(243,236,224,0.7)" strokeWidth={6} />
      {arc && arc[1] - arc[0] > 0.002 && (() => {
        const [a0x, a0y] = ap(arc[0]), [a1x, a1y] = ap(arc[1]);
        return <path d={`M${a0x},${a0y} A${r - 18},${r - 18} 0 ${arc[1] - arc[0] > 0.5 ? 1 : 0} 1 ${a1x},${a1y}`} fill="none" stroke={arcCol} strokeWidth={22} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${arcCol})`}} />;
      })()}
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + Math.cos(a) * (r - 8)} y1={y + Math.sin(a) * (r - 8)} x2={x + Math.cos(a) * (r - 26)} y2={y + Math.sin(a) * (r - 26)} stroke="rgba(243,236,224,0.6)" strokeWidth={4} />;
      })}
      <line x1={x} y1={y} x2={x + Math.cos(ha) * r * 0.45} y2={y + Math.sin(ha) * r * 0.45} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.cos(ma) * r * 0.72} y2={y + Math.sin(ma) * r * 0.72} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={10} fill="#fff" />
    </g>
  );
};
/** 光る玉（誘い＝テストを投げる）。p：0→1 で a から b へ放物線 */
const Ball: React.FC<{p: number; ax: number; ay: number; bx: number; by: number; h?: number; col?: string; r?: number}> = ({p, ax, ay, bx, by, h = 260, col = GOLD18, r = 22}) => {
  if (p <= 0 || p >= 1.02) return null;
  const q = cl(p);
  const x = lerp(ax, bx, q), y = lerp(ay, by, q) - Math.sin(q * Math.PI) * h;
  return (
    <g>
      {[0.06, 0.12, 0.18].map((d, i) => {
        const qq = cl(q - d), xx = lerp(ax, bx, qq), yy = lerp(ay, by, qq) - Math.sin(qq * Math.PI) * h;
        return <circle key={i} cx={xx} cy={yy} r={r * (0.7 - i * 0.18)} fill={col} opacity={0.35 - i * 0.1} />;
      })}
      <circle cx={x} cy={y} r={r} fill={col} style={{filter: `drop-shadow(0 0 16px ${col})`}} />
    </g>
  );
};
/** 判定ランプ */
const Lamp2: React.FC<{x: number; y: number; text: string; on: number; col: string; w?: number}> = ({x, y, text, on, col, w = 300}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, padding: '18px 0', textAlign: 'center', borderRadius: 18, border: `3px solid ${on > 0.05 ? col : 'rgba(243,236,224,0.25)'}`,
    background: `rgba(${col === OKG ? '125,255,176' : col === COLD18 ? '111,143,179' : '255,210,122'},${0.05 + 0.25 * on})`, boxShadow: on > 0.05 ? `0 0 ${30 * on}px ${col}` : 'none',
    fontFamily: SERIFB, fontSize: 44, letterSpacing: 4, color: on > 0.05 ? C.ink : 'rgba(243,236,224,0.45)'}}>{text}</div>
);
/** ハート */
const HeartP: React.FC<{x: number; y: number; s?: number; col?: string; o?: number; glow?: number}> = ({x, y, s = 1, col = '#ff5a7a', o = 1, glow = 0.6}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={col} style={{filter: `drop-shadow(0 0 ${10 + 14 * glow}px ${col})`}} />
);
/** 盾（警戒） */
const Shield: React.FC<{x: number; y: number; s?: number; o?: number; t: number}> = ({x, y, s = 1, o = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,-130 L110,-90 Q110,40 0,130 Q-110,40 -110,-90 Z" fill="rgba(111,143,179,0.18)" stroke={COLD18} strokeWidth={6} style={{filter: `drop-shadow(0 0 ${12 + 6 * Math.sin(t * 3)}px ${COLD18})`}} />
    <path d="M0,-96 L76,-66 Q76,26 0,94" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={6} />
  </g>
);
/** 週のカレンダー（2週）。marks：[週, 曜日, 種類] */
const WEEK = ['月', '火', '水', '木', '金', '土', '日'];
const WeekCal: React.FC<{x: number; y: number; marks: [number, number, 'x' | 'o', number][]; o?: number; rows?: string[]}> = ({x, y, marks, o = 1, rows = ['今週', '来週']}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, background: 'rgba(14,18,34,0.9)', border: '2px solid rgba(243,236,224,0.45)', borderRadius: 18, padding: '18px 22px'}}>
    <div style={{display: 'flex', gap: 10, marginLeft: 110}}>
      {WEEK.map((d) => <div key={d} style={{width: 74, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.dim}}>{d}</div>)}
    </div>
    {rows.map((rw, wi) => (
      <div key={wi} style={{display: 'flex', gap: 10, marginTop: 12, alignItems: 'center'}}>
        <div style={{width: 100, fontFamily: SANS, fontSize: 28, color: C.ink}}>{rw}</div>
        {WEEK.map((d, di) => {
          const m = marks.find((mm) => mm[0] === wi && mm[1] === di);
          const p = m ? cl(m[3]) : 0;
          return (
            <div key={d} style={{position: 'relative', width: 74, height: 74, borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(243,236,224,0.15)'}}>
              {m && m[2] === 'o' && p > 0 && <svg width={74} height={74} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><circle cx={37} cy={37} r={32} fill="none" stroke={GOLD18} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{filter: `drop-shadow(0 0 8px ${GOLD18})`}} /></svg>}
              {m && m[2] === 'x' && p > 0 && <svg width={74} height={74} style={{position: 'absolute', left: 0, top: 0}}><path d="M16,16 L58,58 M58,16 L16,58" stroke={COLD18} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /></svg>}
            </div>
          );
        })}
      </div>
    ))}
  </div>
);
/** スマホの会話。type：その秒数で1字ずつ打ち込む。hl：強調する語 */
type CI = {me?: boolean; text: string; at: number; type?: number; hl?: string[]; tone?: 'fog' | 'cold' | 'gold' | 'gray'; strike?: number};
const hlText = (s: string, hl: string[] = [], col: string) => {
  if (!hl.length) return s;
  const out: React.ReactNode[] = [];
  let i = 0, k = 0;
  while (i < s.length) {
    let best = -1, bw = '';
    for (const w of hl) {
      const j = s.indexOf(w, i);
      if (j >= 0 && (best < 0 || j < best)) { best = j; bw = w; }
    }
    if (best < 0) { out.push(s.slice(i)); break; }
    if (best > i) out.push(s.slice(i, best));
    out.push(<span key={k++} style={{color: col, borderBottom: `3px solid ${col}`}}>{bw}</span>);
    i = best + bw.length;
  }
  return out;
};
const PhoneChat: React.FC<{t: number; x: number; y: number; w?: number; h?: number; items: CI[]; name?: string; o?: number; size?: number; tilt?: number}> = ({t, x, y, w = 520, h = 860, items, name = '〇〇さん', o = 1, size = 40, tilt = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, transform: `rotate(${tilt}deg)`, transformOrigin: `${x}px ${y + h / 2}px`}}>
    <Phone x={x} y={y} w={w} h={h} o={o}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 44, height: 70, borderBottom: '1px solid rgba(255,245,230,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 28, color: C.ink, letterSpacing: 2}}>{name}</div>
      <div style={{position: 'absolute', left: 22, right: 22, top: 140, display: 'flex', flexDirection: 'column', gap: 20}}>
        {items.map((it, i) => {
          const p = ramp(t, it.at, it.at + 0.35);
          if (p <= 0) return null;
          const chars = Array.from(it.text);
          const n = it.type ? Math.floor(chars.length * cl((t - it.at) / it.type)) : chars.length;
          const shown = chars.slice(0, Math.max(1, n)).join('');
          const toneB = it.tone === 'gold' ? `2px solid ${GOLD18}` : it.tone === 'cold' ? `2px solid ${COLD18}` : '2px solid transparent';
          const toneS = it.tone === 'gold' ? `0 0 26px ${GOLD18}88` : it.tone === 'cold' ? `0 0 26px ${COLD18}88` : '0 8px 22px rgba(0,0,0,0.35)';
          return (
            <div key={i} style={{position: 'relative', alignSelf: it.me ? 'flex-end' : 'flex-start', maxWidth: '88%', opacity: cl(p * 1.5) * (it.tone === 'gray' ? 0.55 : 1), transform: `translateY(${(1 - p) * 20}px)`,
              fontFamily: SANS, fontSize: size, lineHeight: 1.45, padding: '14px 22px', borderRadius: 24, background: it.me ? '#e9dcc0' : '#2c3458', color: it.me ? '#2a2016' : C.ink,
              border: toneB, boxShadow: toneS, filter: it.tone === 'fog' ? `blur(${1.6 + 0.8 * Math.sin(t * 2.2)}px)` : undefined}}>
              {hlText(shown, it.hl, it.me ? '#b4501a' : GOLD18)}
              {it.strike !== undefined && it.strike > 0 && <span style={{position: 'absolute', left: 10, top: '50%', height: 5, width: `calc(${it.strike * 100}% - 20px)`, background: '#ff4d4d', boxShadow: '0 0 10px #ff4d4d'}} />}
            </div>
          );
        })}
      </div>
    </Phone>
  </div>
);
/** 送信中の吹き出し（…） */
const Dots: React.FC<{t: number; x: number; y: number; o?: number}> = ({t, x, y, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', gap: 12, padding: '18px 26px', borderRadius: 26, background: '#2c3458'}}>
    {[0, 1, 2].map((i) => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: C.ink, opacity: 0.3 + 0.7 * Math.max(0, Math.sin(t * 6 - i * 0.8))}} />)}
  </div>
);
/** 年代のタブ（315〜320） */
const AGES = ['20代後半から30代前半', '30代後半から40代', '50代'];
const AgeTabs: React.FC<{t: number; o: number; cur: number}> = ({t, o, cur}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: 0, right: 0, top: 34, display: 'flex', justifyContent: 'center', gap: 22, opacity: o}}>
      {AGES.map((a, i) => {
        const on = i === cur, done = i < cur;
        return (
          <div key={i} style={{fontFamily: SANS, fontSize: 30, letterSpacing: 2, padding: '10px 28px', borderRadius: 40, whiteSpace: 'nowrap',
            border: `2px solid ${on ? HERC : done ? 'rgba(243,201,194,0.45)' : 'rgba(243,236,224,0.2)'}`, color: on ? C.ink : done ? 'rgba(243,236,224,0.6)' : 'rgba(243,236,224,0.35)',
            background: on ? `rgba(243,201,194,${0.16 + 0.05 * Math.sin(t * 3)})` : 'transparent', boxShadow: on ? '0 0 22px rgba(243,201,194,0.45)' : 'none'}}>{a}</div>
        );
      })}
    </div>
  );
/** 判定ボード（322〜324）。cur：いまの返事 0〜2、shown：見せる行の数 */
const VERD: [string, string, string][] = [['代案が返ってきた', '脈あり', GOLD18], ['「金曜はちょっと」だけ', '恋愛対象外', COLD18], ['「みんなで行こう」', 'もう一度', OKG]];
const VerdictBoard: React.FC<{t: number; x: number; y: number; cur: number; shown: number; res: number[]}> = ({t, x, y, cur, shown, res}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 760}}>
    {VERD.map(([q, a, col], i) => {
      const vis = i < shown, on = i === cur, rp = cl(res[i] ?? 0);
      return (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22, opacity: vis ? (on ? 1 : 0.5) : 0.18, transform: on ? 'translateX(-10px)' : 'none'}}>
          <div style={{flex: 1, padding: '16px 22px', borderRadius: 16, border: `2px solid ${on ? 'rgba(243,236,224,0.7)' : 'rgba(243,236,224,0.25)'}`, background: 'rgba(14,18,34,0.85)', fontFamily: SANS, fontSize: 30, color: C.ink, whiteSpace: 'nowrap'}}>{vis ? q : '？'}</div>
          <svg width={60} height={30}><path d="M4,15 L50,15 M38,4 L52,15 L38,26" fill="none" stroke="rgba(243,236,224,0.6)" strokeWidth={4} /></svg>
          <div style={{width: 230, textAlign: 'center', padding: '16px 0', borderRadius: 16, border: `3px solid ${rp > 0 ? col : 'rgba(243,236,224,0.2)'}`, fontFamily: SERIFB, fontSize: 38, color: rp > 0 ? col : 'rgba(243,236,224,0.3)',
            boxShadow: rp > 0 && on ? `0 0 ${20 + 8 * Math.sin(t * 4)}px ${col}` : 'none', opacity: 0.3 + 0.7 * rp, transform: `scale(${0.85 + 0.15 * out3(rp)})`}}>{rp > 0 ? a : '…'}</div>
        </div>
      );
    })}
  </div>
);
/** あぶり出しの紙。reveal：ハートが浮かぶ 0〜1 */
const Paper: React.FC<{t: number; x: number; y: number; reveal: number}> = ({t, x, y, reveal}) => (
  <g transform={`translate(${x},${y}) rotate(${Math.sin(t * 0.8) * 1.5})`}>
    <rect x={-260} y={-180} width={520} height={360} rx={6} fill="#efe6d2" stroke="rgba(255,255,255,0.6)" strokeWidth={2} />
    <rect x={-260} y={-180} width={520} height={360} rx={6} fill="url(#pb18burn)" opacity={reveal * 0.8} />
    <path transform="translate(0,-45) scale(4.0)" d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill="#8a4a1e" opacity={reveal * 0.9} />
    <text x={0} y={168} textAnchor="middle" fontFamily={SERIFB} fontSize={34} fill="#6a3010" opacity={ramp(reveal, 0.6, 1)} letterSpacing={8}>本心</text>
  </g>
);

// =====================================================================
// 本体
// =====================================================================
export const Body18B: React.FC<Body18BProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;
  /** 文の中の語の位置の時刻（文字数で比例。endOf＝語の終わり） */
  const kw = (id: string, k: string, endOf = false) => {
    const l = L(id), j = Math.max(0, l.text.indexOf(k));
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const wnd = (a: string, b: string, pre = 0.35, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const seg = (a: number, b: number) => [a, b] as const;
  /** 画面のカード・吹き出しに同じ言葉が出ている字幕を隠す（needle を含む、その文の字幕） */
  const hideSub = (id: string, needle: string): TelopWin[] =>
    subs.filter((s) => s.start >= S(id) - 0.01 && s.start < E(id) - 0.01 && s.text.includes(needle)).map((s) => ({a: s.start + 0.02, b: s.end - 0.02, text: ''}));

  // ---- 強調テロップ（約5分10秒で11個。key は line と dots だけ、出方は11種すべて別。続けて同じ出方にしない） ----
  const TEL: T18[] = [
    {a: kw('204', '壁を') - 0.05, b: E('204') + 0.3, fx: 'ink', key: 'dots', size: 96, rows: [[['壁を作っているのは', false]], [['あなた自身のその', false], ['引け目', true]]]},
    {a: S('210') - 0.05, b: E('210') + 0.35, fx: 'sync', key: 'dots', size: 88, rows: [[['確信は', false]], [['相手の反応', true], ['を引き出して確認するもの', false]]]},
    {a: kw('304', '「興味のない') - 0.05, b: kw('304', 'これが') - 0.05, fx: 'door', key: 'line', size: 100, rows: [[['興味のない相手には', false]], [['OKしづらい', true], ['条件', false]]]},
    {a: kw('312', '明らかに') - 0.05, b: E('312') + 0.3, fx: 'pulse', key: 'dots', size: 100, rows: [[['明らかに', false]], [['あなた個人', true], ['に好意がある', false]]]},
    {a: kw('314', '誘い方を') - 0.05, b: E('314') + 0.35, fx: 'dust', key: 'line', size: 96, rows: [[['誘い方を少し変えると', false]], [['テストの精度が', false], ['一気に', true], ['上がります', false]]]},
    {a: kw('318', 'この年代で') - 0.05, b: E('318') + 0.3, fx: 'shadow', key: 'line', size: 92, rows: [[['2人きりの誘いに乗ってくるなら', false]], [['脈あり度は', false], ['かなり高い', true]]]},
    {a: S('321') - 0.05, b: E('321') + 0.3, fx: 'ecg', key: 'line', size: 100, rows: [[['このテストを投げれば', false]], [['一発で', false], ['白黒', true], ['がつきます', false]]]},
    {a: kw('323', '友人や同僚') - 0.05, b: E('323') + 0.3, fx: 'tilt', key: 'dots', size: 96, rows: [[['友人や同僚としての関係は', false]], [['1ミリも', true], ['壊れません', false]]]},
    {a: kw('327', 'その場で') - 0.05, b: E('327') + 0.3, fx: 'thread', key: 'dots', size: 92, rows: [[['「ずっと好きでした」と', false]], [['気持ちを', false], ['全部さらけ出さない', true]]]},
    {a: kw('332', 'ダラダラ') - 0.05, b: E('332') + 0.33, fx: 'orbit', key: 'dots', size: 92, rows: [[['「もっと話したかったのに」', false]], [['少しの', false], ['物足りなさ', true], ['を残します', false]]]},
    {a: S('334') - 0.05, b: Math.min(duration - 0.7, E('334') + 0.6), fx: 'bloom', key: 'line', size: 90, rows: [[['このギャップが', false]], [['彼女の頭からあなたが', false], ['離れなくなる', true]]]},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const telops: TelopWin[] = TEL.map(t18win);
  // テロップと同じ文の字幕、画面の吹き出し・カードに同じ言葉が出ている字幕は出さない（社長 2026-12-13）
  const HIDE: TelopWin[] = [
    ...hideSub('204', '壁を'), ...hideSub('204', 'あなた自身'),
    ...hideSub('202', '勇気がない'), ...hideSub('203', '仲良い関係'), ...hideSub('203', '年の差があるから'),
    ...hideSub('204', '勘違いした痛い人'), ...hideSub('204', 'この年で申し訳ない'), ...hideSub('207', 'どうせ自分は'),
    ...hideSub('302', '今度ご飯でも'), ...hideSub('309', ''), ...hideSub('315', '20代後半'), ...hideSub('316', '変な下心'), ...hideSub('316', '別日の提案'),
    ...hideSub('317', '30代後半'), ...hideSub('318', '視点が面白くて'), ...hideSub('318', 'ゆっくり話したい'), ...hideSub('318', 'この年代で'), ...hideSub('319', '50代'),
    ...hideSub('320', '今さら恋愛'), ...hideSub('320', '良い関係を'), ...hideSub('320', '前に話していたお店'), ...hideSub('320', '男1人だと'), ...hideSub('320', '仕方ないから'),
    ...hideSub('322', 'その日は難しい'), ...hideSub('323', '金曜はちょっと'), ...hideSub('323', 'そうですか'), ...hideSub('323', '翌日も'), ...hideSub('324', 'みんなで行こう'),
    ...hideSub('326', 'プライベートの相談'), ...hideSub('326', '面倒な人'), ...hideSub('328', 'あなたのことが大好き'), ...hideSub('330', 'タイプです'),
    ...hideSub('332', 'そろそろ出ましょうか'), ...hideSub('333', 'あなたと行きたい'), ...hideSub('333', '少し読めない距離感'),
  ];

  // ---- 揺れと光（玉砕の瞬間・NG の判子） ----
  const crash = kw('211', '玉砕') + 0.25;
  const BEATS = [crash, kw('326', 'NG') + 0.1];
  const shake = BEATS.reduce((s, b) => s + (t >= b ? 0.7 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 10 * shake, shy = Math.cos(t * 77) * 7 * shake;
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 8) : 0)));
  const bokeh = useBokeh(1802, 22);

  // ---- 色の温度：ためらい（冷たい青）と、答え合わせが進む温かさ ----
  const coldK = keyv(t, [[0, 0.5], [S('205'), 0.35], [S('209'), 0.15], [S('c3'), 0.2], [S('305'), 0.05], [S('323'), 0.45], [S('324'), 0.1], [S('326'), 0.55], [S('327'), 0.1]], 0.8);
  const warmK = keyv(t, [[0, 0.1], [S('209'), 0.35], [S('211'), 0.3], [S('309'), 0.55], [S('313'), 0.4], [S('322'), 0.7], [S('323'), 0.2], [S('327'), 0.55], [S('334'), 0.75]], 0.8);

  // ---- 年代のタブ ----
  const ageO = fadeWin(t, S('315') - 0.3, E('320') + 0.3, 0.4) * (1 - dim);
  const ageCur = t < S('317') - 0.2 ? 0 : t < S('319') - 0.2 ? 1 : 2;

  const g = {
    A1: wnd('201', '201', 0.1, 0.3),
    A2: seg(S('202') - 0.35, E('203') + 0.35),
    C1: seg(S('204') - 0.35, kw('204', '年の差に') + 0.25),
    C2: seg(kw('204', '年の差に') - 0.3, kw('204', '壁を') + 0.3),
    C3: seg(kw('204', '壁を') - 0.3, E('204') + 0.35),
    D1: wnd('205', '205'),
    D2: wnd('206', '206'),
    D3: wnd('207', '207'),
    E1: wnd('208', '208'),
    E2: wnd('209', '209'),
    E3: wnd('210', '210'),
    F1: seg(S('211') - 0.35, S('c3') + 0.3),
    G1: wnd('301', '301', 0.1, 0.3),
    G2: seg(S('302') - 0.35, E('303') + 0.35),
    H1: wnd('304', '304'),
    H2: wnd('305', '305'),
    H3: wnd('306', '306'),
    H4: wnd('307', '307'),
    I1: wnd('308', '308'),
    I2: wnd('309', '309'),
    I3: wnd('310', '310'),
    J0: wnd('311', '311'),
    J1: wnd('312', '312'),
    J2: wnd('313', '313'),
    J3: wnd('314', '314'),
    K1: wnd('315', '315'),
    K2: seg(S('316') - 0.35, kw('316', 'いきなり夜') + 0.25),
    K3: seg(kw('316', 'いきなり夜') - 0.3, kw('316', 'また、年下') + 0.25),
    K4: seg(kw('316', 'また、年下') - 0.3, E('316') + 0.35),
    L1: wnd('317', '317'),
    L2: seg(S('318') - 0.35, kw('318', '「〇〇さん') + 0.25),
    L3: seg(kw('318', '「〇〇さん') - 0.3, kw('318', 'この年代で') + 0.3),
    L4: seg(kw('318', 'この年代で') - 0.3, E('318') + 0.35),
    M1: wnd('319', '319'),
    M2: seg(S('320') - 0.35, kw('320', 'デート感') + 0.25),
    M3: seg(kw('320', 'デート感') - 0.3, kw('320', '女性が「仕方ない') + 0.25),
    M4: seg(kw('320', '女性が「仕方ない') - 0.3, E('320') + 0.35),
    N1: wnd('321', '321'),
    N2: seg(S('322') - 0.35, E('324') + 0.35),
    P1: wnd('325', '325'),
    P2: seg(S('326') - 0.35, kw('326', '実際に') + 0.25),
    P3: seg(kw('326', '実際に') - 0.3, kw('326', '愚痴を聞かせた') + 0.25),
    P4: seg(kw('326', '愚痴を聞かせた') - 0.3, E('326') + 0.35),
    Q1: wnd('327', '327'),
    Q2: wnd('328', '328'),
    R1: wnd('329', '329'),
    R2: wnd('330', '330'),
    R3: wnd('331', '331'),
    R4: wnd('332', '332'),
    S1: wnd('333', '333'),
    S2: [S('334') - 0.35, duration + 1] as const,
  };

  // 判定ボード（322〜324）の進み
  const vCur = t < S('323') - 0.1 ? 0 : t < S('324') - 0.1 ? 1 : 2;
  const vRes = [r(kw('322', '脈ありの'), 0.5), r(kw('323', '今は恋愛対象外'), 0.5), r(kw('324', 'まだ2人きり'), 0.5)];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 600} warm={0.25 + 0.55 * warmK} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at ${45 + 12 * Math.sin(t * 0.07)}% 42%, #ffb46a${Math.round(0x2a * warmK).toString(16).padStart(2, '0')} 0%, transparent 72%)`}} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 55% 45%, #3a6d8f${Math.round(0x50 * coldK).toString(16).padStart(2, '0')} 0%, transparent 80%)`}} />
          <Svg>
            <defs>
              <radialGradient id="pb18burn"><stop offset="0" stopColor="#c98a4a" stopOpacity={0.5} /><stop offset="1" stopColor="#c98a4a" stopOpacity={0} /></radialGradient>
            </defs>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={mix12('#7fd8ff', '#ffb46a', cl(0.5 + warmK - coldK))} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          {/* ===== 章カード：第2章 ===== */}
          <ChapterCard t={t} a={0} b={E('c2') + 0.25} no="第2章" num="02" title={['「確信」は待つものではない', '低リスクなテストで確かめるもの']} size={74} color={GOLD18} />

          {/* ===== 201：夜の職場。スマホを握ったまま、男の体がすくんで動けない ===== */}
          <Shot t={t} w={g.A1} enter="blur" exit="whipL" cam={[1.0, 1.07, 0, -30]}>
            {(() => {
              const a = S('201');
              const shiver = Math.sin(t * 38) * 3;
              return (
                <Svg>
                  <OfficeBG t={t} />
                  <Desk t={t} x={1420} y={870} s={1.3} />
                  <Fig t={t} x={1420} y={880} s={2.3} color={HERC} female ph={3} dir={-1} />
                  <g transform={`translate(${shiver},0)`}><Fig t={t} x={560} y={880} s={2.7} color={MANC} ph={1} reach={0.55} droop={0.3} /></g>
                  <rect x={600 + shiver} y={520} width={34} height={58} rx={6} fill="#0f1426" stroke={HIM} strokeWidth={3} style={{filter: `drop-shadow(0 0 10px ${HIM})`}} />
                  {[0, 1, 2].map((i) => <path key={i} d={`M${470 - i * 22},${560 + i * 70} q-18,12 0,24 q18,12 0,24`} fill="none" stroke={COLD18} strokeWidth={4} opacity={0.4 + 0.4 * Math.sin(t * 9 + i)} />)}
                  {/* 足もとの影が床に貼りつく */}
                  <ellipse cx={560} cy={884} rx={150 + 8 * Math.sin(t * 3)} ry={18} fill={COLD18} opacity={0.35 * r(a + 0.4, 0.8)} />
                </Svg>
              );
            })()}
          </Shot>

          {/* ===== 202〜203：男の足のブレーキ。勇気・自信の札のあと、「関係を壊したくない」「年の差」の重りがペダルを踏み込む ===== */}
          <Shot t={t} w={g.A2} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const w1 = kw('203', '「今の'), w2 = kw('203', '「年の差'), w3 = kw('203', '大人ならでは');
              const press = keyv(t, [[S('202'), 0.25], [kw('202', 'でも'), 0.45], [w1 + 0.6, 0.7], [w2 + 0.6, 0.92]], 0.5);
              const butQ = r(kw('202', 'でも'), 0.4);
              return (
                <>
                  <Svg>
                    <rect x={0} y={900} width={W} height={180} fill="#0e111c" />
                    <Pedal x={1400} y={820} s={1.0} press={press} />
                    {/* ペダルの奥の赤いブレーキランプ */}
                    <circle cx={1640} cy={300} r={40 + 30 * press} fill="#ff3b55" opacity={0.12 + 0.45 * press} style={{filter: 'blur(14px)'}} />
                  </Svg>
                  <Tag x={420} y={250} o={r(at('202', 0.02), 0.4) * (1 - 0.5 * butQ)} text="勇気がない" size={46} w={420} color={COLD18} />
                  <Tag x={420} y={380} o={r(at('202', 0.16), 0.4) * (1 - 0.5 * butQ)} text="自信が持てない" size={46} w={460} color={COLD18} />
                  <Label o={butQ * (1 - r(w1 - 0.3, 0.3))} x={420} y={540} text={<>それだけでは<K>ない</K></>} size={56} />
                  <Weight x={830} y={300} p={r(w1, 0.6)} text="今の仲良い関係を壊したくない" w={380} />
                  <Weight x={1090} y={480} p={r(w2, 0.6)} text="年の差があるから迷惑かもしれない" w={400} />
                  <Label o={r(w3, 0.4)} x={420} y={560} text={<>大人ならではの<br /><K>事情や引け目</K></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 204a：職場で断られたら「勘違いした痛い人」。同僚のひそひそ話と、明日の気まずさ ===== */}
          <Shot t={t} w={g.C1} enter="fade" exit="whipR" cam={[1.02, 1.08, 20, -20]}>
            {(() => {
              const k1 = kw('204', '断られて'), k2 = kw('204', '「勘違い'), k3 = kw('204', '明日から');
              const shrink = r(k3, 1.2);
              return (
                <>
                  <Svg>
                    <OfficeBG t={t} />
                    <Fig t={t} x={1150} y={880} s={2.4} color={HERC} female ph={3} dir={-1} />
                    {/* 断る：女性の前で小さな × */}
                    <g opacity={r(k1, 0.3) * (1 - r(k2 + 0.6, 0.4))}>
                      <path d="M1040,420 l40,40 m0,-40 l-40,40" stroke={COLD18} strokeWidth={8} strokeLinecap="round" />
                    </g>
                    <g transform={`translate(${720},${880}) scale(${1 - 0.18 * shrink}) translate(${-720},${-880})`}><Fig t={t} x={720} y={880} s={2.6} color={mix12(MANC, COLD18, shrink)} ph={1} droop={0.5 * shrink} /></g>
                    {/* 奥の同僚たち */}
                    {[260, 360, 1600, 1710].map((x, i) => <Fig key={i} t={t} x={x} y={860} s={1.5} color="#7d8399" female={i % 2 === 1} ph={i * 1.3} dir={i < 2 ? 1 : -1} o={0.75} lean={0.25} />)}
                  </Svg>
                  <Say x={330} y={330} p={r(k2, 0.4)} lines={['「勘違いした痛い人」']} size={38} tail="l" />
                  <Say x={1650} y={330} p={r(k2 + 0.3, 0.4)} lines={['ひそひそ…']} size={34} tail="r" />
                  {/* 明日のカレンダーがめくれる */}
                  <div style={{position: 'absolute', left: 900, top: 130, transform: `translateX(-50%) perspective(900px) rotateX(${(1 - r(k3, 0.5)) * 80}deg)`, transformOrigin: '50% 0%', opacity: r(k3, 0.3)}}>
                    <div style={{width: 230, background: '#efe6d6', borderRadius: 12, overflow: 'hidden', textAlign: 'center'}}>
                      <div style={{background: COLD18, padding: '6px 0', fontFamily: SANS, fontSize: 26, color: '#fff'}}>明日</div>
                      <div style={{padding: '16px 0', fontFamily: SERIFB, fontSize: 40, color: '#2a2433'}}>気まずい</div>
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 204b：「この年で申し訳ない」と頭を下げた瞬間、女性の頭の中に「年齢」が灯る ===== */}
          <Shot t={t} w={g.C2} enter="whipR" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const k1 = kw('204', '年の差に'), k2 = kw('204', '女性は一気に');
              const bow = r(kw('204', '「この年で') + 0.4, 0.8);
              const age = r(k2 + 0.2, 0.8);
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <Fig t={t} x={660} y={880} s={2.8} color={MANC} ph={1} lean={0.9 * bow} droop={0.8 * bow} />
                    <Fig t={t} x={1320} y={880} s={2.8} color={HERC} female ph={3} dir={-1} lean={-0.15 * age} />
                    {/* 2人のあいだの距離が開く線 */}
                    <line x1={820} y1={900} x2={lerp(1180, 1260, age)} y2={900} stroke={COLD18} strokeWidth={4} strokeDasharray="12 10" opacity={age} />
                    {/* 女性の頭の上の砂時計（年齢を意識する） */}
                    <g transform={`translate(1340,${260 - 10 * age}) rotate(${age * 180})`} opacity={age}>
                      <path d="M-46,-70 L46,-70 L6,0 L46,70 L-46,70 L-6,0 Z" fill="rgba(255,210,122,0.15)" stroke={GOLD18} strokeWidth={5} />
                      <path d={`M-30,${-60 + 50 * age} L30,${-60 + 50 * age} L4,-4 L-4,-4 Z`} fill={GOLD18} opacity={0.8} />
                    </g>
                  </Svg>
                  <Say x={660} y={150} p={r(kw('204', '「この年で'), 0.4)} lines={['「この年で申し訳ない」']} size={44} />
                  <Label o={r(k1, 0.4) * (1 - r(kw('204', '「この年で') - 0.2, 0.3))} x={660} y={190} text={<>年の差に<K c={COLD18}>引け目</K></>} size={56} />
                  <Label o={age} x={1340} y={380} text={<K>年齢</K>} size={64} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 204c：2人のあいだの壁を、男が自分で積み上げている（強調テロップの背景） ===== */}
          <Shot t={t} w={g.C3} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = kw('204', '壁を') - 0.4;
              const n = Math.floor(cl((t - a) / 2.6) * 24);
              return (
                <Svg>
                  <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                  <Fig t={t} x={560} y={880} s={2.6} color={MANC} ph={1} reach={0.6 + 0.3 * Math.sin(t * 4)} />
                  <Fig t={t} x={1460} y={880} s={2.6} color={HERC} female ph={3} dir={-1} o={0.7} />
                  {Array.from({length: 24}, (_, i) => {
                    const row = Math.floor(i / 4), col = i % 4;
                    const vis = i < n;
                    return vis ? <rect key={i} x={860 + col * 70 + (row % 2) * 35 - 35} y={850 - row * 62} width={66} height={56} rx={4} fill="#6b4e3a" stroke="#3a2a20" strokeWidth={3} /> : null;
                  })}
                </Svg>
              );
            })()}
          </Shot>

          {/* ===== 205：頭の中の確信メーターは 100% まで上がる（慎重な男の理想） ===== */}
          <Shot t={t} w={g.D1} enter="fade" exit="zoom" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const a = kw('205', '「100'), v = out3(cl((t - a) / 1.6));
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <Fig t={t} x={430} y={880} s={2.6} color={MANC} ph={1} />
                    {/* 考えの雲 */}
                    <ellipse cx={1150} cy={470} rx={560} ry={330} fill="rgba(26,32,58,0.75)" stroke="rgba(243,236,224,0.5)" strokeWidth={3} strokeDasharray="14 12" opacity={r(S('205'), 0.5)} />
                    {[0, 1].map((i) => <circle key={i} cx={560 + i * 60} cy={720 - i * 70} r={18 + i * 10} fill="rgba(26,32,58,0.75)" stroke="rgba(243,236,224,0.5)" strokeWidth={3} strokeDasharray="8 6" opacity={r(S('205'), 0.5)} />)}
                    <Gauge t={t} x={1150} y={600} r={240} v={v} goalGlow={r(a + 1.5, 0.4)} o={r(S('205') + 0.2, 0.5)} />
                  </Svg>
                  <div style={{position: 'absolute', left: 1150, top: 380, transform: 'translateX(-50%)', opacity: r(a, 0.3)}}>
                    <CountUp t={t} a={a} to={100} unit="%" size={120} dur={1.6} color={GOLD18} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 206：待っていても、針は 100% に届かない。時計とカレンダーだけが進む ===== */}
          <Shot t={t} w={g.D2} enter="zoom" exit="fade" cam={[1.04, 1.0, 0, 0]}>
            {(() => {
              const a = S('206');
              const v = 0.42 + 0.1 * Math.sin(t * 2.3) + 0.05 * Math.sin(t * 5.1);
              return (
                <Svg>
                  <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                  <Fig t={t} x={430} y={880} s={2.6} color={mix12(MANC, COLD18, 0.4)} ph={1} droop={0.35} />
                  <Clock t={t} x={430} y={250} r={110} spin={1.6} />
                  <Gauge t={t} x={1180} y={640} r={240} v={v} goalGlow={0.6 + 0.4 * Math.sin(t * 4)} />
                  {/* 日めくりが飛んでいく（数字なし） */}
                  {Array.from({length: 6}, (_, i) => {
                    const q = ((t - a) * 0.9 + i / 6) % 1;
                    return <rect key={i} x={760 + q * 900} y={180 - Math.sin(q * Math.PI) * 90} width={70} height={84} rx={6} fill="#efe6d6" opacity={0.6 * (1 - q) * r(a, 0.5)} transform={`rotate(${q * 140},${795 + q * 900},${222 - Math.sin(q * Math.PI) * 90})`} />;
                  })}
                </Svg>
              );
            })()}
          </Shot>

          {/* ===== 207：相手も同じ。2人とも好意を隠したまま、心拍はずれて打つ ===== */}
          <Shot t={t} w={g.D3} enter="fade" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('207'), q = kw('207', '「どうせ');
              const hide = r(kw('207', '気持ちを隠して'), 0.6);
              return (
                <>
                  <PulsePair t={t} o={r(a, 0.6)} sync={0.12} y={210} x={260} w={1400} amp={40} />
                  <Svg>
                    <Bust t={t} x={540} y={780} s={2.1} color={MANC} ph={1} />
                    <Bust t={t} x={1380} y={780} s={2.1} color={HERC} female ph={3} />
                    {/* 胸のハートの上に、手のひらの影（隠す） */}
                    {[540, 1380].map((x, i) => (
                      <g key={i}>
                        <HeartP x={x} y={900} s={1.6} col={i ? '#ff8fb1' : HIM} glow={0.5 + 0.3 * Math.sin(t * 6 + i)} />
                        <rect x={x - 80} y={lerp(800, 880, hide)} width={160} height={90} rx={40} fill={i ? HERC : MANC} opacity={0.3 + 0.7 * hide} />
                      </g>
                    ))}
                  </Svg>
                  <Say x={540} y={300} p={r(a + 0.2, 0.4)} lines={['「どうせ自分は', '好かれていない」']} size={36} think />
                  <Say x={1380} y={300} p={r(q, 0.4)} lines={['「どうせ自分は', '好かれていない」']} size={36} think />
                  <Label o={r(a + 0.1, 0.4)} x={960} y={420} text={<>同じ</>} size={56} color={GOLD18} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 208：では、どうなったら確信を持てるのか ===== */}
          <Shot t={t} w={g.E1} enter="fade" exit="zoom" cam={[1.0, 1.1]}>
            {(() => {
              const a = S('208');
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <Fig t={t} x={700} y={880} s={2.4} color={MANC} ph={1} lean={-0.2} />
                    <circle cx={1140} cy={420} r={200 + 10 * Math.sin(t * 3)} fill={GOLD18} opacity={0.08} style={{filter: 'blur(30px)'}} />
                  </Svg>
                  <Label o={r(a, 0.4)} x={1140} y={250} text={<>確信<K>？</K></>} size={150} font={SERIF} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 209：答えは、1回で判別できるテストを投げること。玉が飛び、2つのランプが反応を待つ ===== */}
          <Shot t={t} w={g.E2} enter="zoom" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const throwAt = kw('209', 'を投げて') - 0.3, back = kw('209', '相手の反応で');
              const bp = cl((t - throwAt) / 0.9);
              const scan = t > back && t < back + 1.6 ? Math.floor((t - back) * 6) % 2 : -1;
              const done = r(back + 1.7, 0.4);
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <Fig t={t} x={430} y={880} s={2.5} color={MANC} ph={1} reach={t > throwAt - 0.3 && t < throwAt + 0.4 ? 1 : 0.2} />
                    <Fig t={t} x={1490} y={880} s={2.5} color={HERC} female ph={3} dir={-1} reach={bp >= 1 ? 0.5 : 0} />
                    <Ball p={bp} ax={480} ay={600} bx={1440} by={620} h={300} />
                    {bp >= 1 && t < back && <circle cx={1440} cy={620} r={22} fill={GOLD18} style={{filter: `drop-shadow(0 0 14px ${GOLD18})`}} />}
                    <Ball p={cl((t - back) / 0.8)} ax={1440} ay={620} bx={960} by={340} h={120} col="#ff8fb1" />
                  </Svg>
                  <div style={{position: 'absolute', left: 960, top: 120, transform: 'translateX(-50%)', opacity: r(S('209') + 0.3, 0.4), display: 'flex', alignItems: 'center', gap: 30}}>
                    <div style={{fontFamily: SANS, fontSize: 34, color: C.ink, padding: '8px 22px', border: `2px solid ${GOLD18}`, borderRadius: 30}}>
                      <span style={{fontFamily: SERIF, fontSize: 56, color: GOLD18}}>{t > throwAt ? 1 : 0}</span> 回
                    </div>
                  </div>
                  <Lamp2 x={720} y={250} text="脈あり" on={(scan === 0 ? 1 : 0.1) * r(S('209') + 0.4, 0.4)} col={GOLD18} />
                  <Lamp2 x={1200} y={250} text="社交辞令" on={(scan === 1 ? 1 : 0.1) * r(S('209') + 0.4, 0.4)} col={COLD18} />
                  <Label o={done} x={960} y={420} text={<><K c={GOLD18}>答え合わせ</K></>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 210：頭の中で悩むより、相手の反応を引き出す（強調テロップの背景） ===== */}
          <Shot t={t} w={g.E3} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            <Svg>
              <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
              <Bust t={t} x={560} y={820} s={2.0} color={MANC} ph={1} />
              {Array.from({length: 5}, (_, i) => <ellipse key={i} cx={560 + Math.sin(t * 2 + i) * 40} cy={520 - i * 10} rx={60 + i * 18} ry={30 + i * 8} fill="none" stroke="rgba(243,236,224,0.35)" strokeWidth={3} transform={`rotate(${t * 40 + i * 30},560,520)`} />)}
              <path d="M760,560 L1180,560" stroke={GOLD18} strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-t * 60} />
              <path d="M1160,536 L1196,560 L1160,584" fill="none" stroke={GOLD18} strokeWidth={6} />
              <Bust t={t} x={1400} y={820} s={2.0} color={HERC} female ph={3} />
              <HeartP x={1400} y={500} s={1.4} col="#ff8fb1" o={0.6 + 0.4 * Math.sin(t * 5)} />
            </Svg>
          </Shot>

          {/* ===== 211：いきなり告白して玉砕 vs テストで安全に確かめる ===== */}
          <Shot t={t} w={g.F1} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('211'), safe = kw('211', '今の関係を');
              const sh = r(crash, 0.6);
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <line x1={960} y1={140} x2={960} y2={860} stroke="rgba(243,236,224,0.2)" strokeWidth={3} />
                    {/* 左：いきなり告白 → 砕ける */}
                    <Fig t={t} x={300} y={880} s={2.1} color={MANC} ph={1} reach={0.9} lean={0.2} />
                    <Fig t={t} x={720} y={880} s={2.1} color={HERC} female ph={3} dir={-1} lean={-0.3 * sh} />
                    {sh <= 0 && <HeartP x={480} y={500} s={2.6} col="#ff5a7a" glow={0.8} o={r(a, 0.4)} />}
                    {sh > 0 && Array.from({length: 9}, (_, i) => {
                      const ang = (i / 9) * Math.PI * 2;
                      return <path key={i} d="M0,-14 L12,8 L-10,10 Z" transform={`translate(${480 + Math.cos(ang) * 200 * sh},${500 + Math.sin(ang) * 120 * sh + 300 * sh * sh}) rotate(${i * 50 + sh * 300}) scale(${2.2})`} fill="#ff5a7a" opacity={1 - sh * 0.7} />;
                    })}
                    {/* 右：テスト。2人をつなぐ糸は切れずに光る */}
                    <Fig t={t} x={1200} y={880} s={2.1} color={MANC} ph={1.5} reach={0.4} />
                    <Fig t={t} x={1660} y={880} s={2.1} color={HERC} female ph={2} dir={-1} />
                    <path d={`M1225,620 Q1430,${560 + 14 * Math.sin(t * 2)} 1635,620`} fill="none" stroke={GOLD18} strokeWidth={4} opacity={0.4 + 0.5 * r(safe, 0.6)} style={{filter: `drop-shadow(0 0 ${6 + 10 * r(safe, 0.6)}px ${GOLD18})`}} />
                    <Ball p={((t - a - 0.8) % 2.4) / 1.4} ax={1240} ay={600} bx={1620} by={600} h={140} r={16} />
                  </Svg>
                  <Tag x={480} y={170} o={r(a, 0.4)} text="いきなり告白" size={40} w={420} color={KEYC18} />
                  <Tag x={1430} y={170} o={r(a + 0.3, 0.4)} text="テスト" size={40} w={300} color={GOLD18} />
                  <Label o={r(crash, 0.3)} x={480} y={300} text={<K c="#ff4d4d">玉砕</K>} size={72} font={SERIF} />
                  <Label o={r(safe, 0.5)} x={1430} y={300} text={<>リスクを<K c={GOLD18}>最小限</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 章カード：第3章 ===== */}
          <ChapterCard t={t} a={S('c3') - 0.2} b={E('c3') + 0.25} no="第3章" num="03" title={['脈ありか社交辞令かを白黒つける', '「答え合わせ」の誘い方']} size={72} color={HERC} />

          {/* ===== 301：なぜ今まで確信が持てなかったのか（？の霧） ===== */}
          <Shot t={t} w={g.G1} enter="fade" exit="fade" cam={[1.0, 1.08]}>
            <Svg>
              <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
              <Fig t={t} x={960} y={880} s={2.6} color={MANC} ph={1} droop={0.3} />
              {Array.from({length: 14}, (_, i) => (
                <text key={i} x={360 + ((i * 137) % 1200) + Math.sin(t + i) * 20} y={200 + ((i * 89) % 520) + Math.cos(t * 0.8 + i) * 14} fontFamily={SERIF} fontSize={50 + (i % 3) * 26} fill="rgba(243,236,224,0.25)" textAnchor="middle">？</text>
              ))}
            </Svg>
          </Shot>

          {/* ===== 302〜303：「今度ご飯でも行きましょう」は曖昧。社交辞令でも「ぜひ！」と返せるので、判別がつかない ===== */}
          <Shot t={t} w={g.G2} enter="fade" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const m = kw('302', '「今度'), rep = kw('303', '「ぜひ'), judge = kw('303', '脈ありか脈なしか');
              const fl = t > judge ? Math.floor((t - judge) * 7) % 2 : -1;
              return (
                <>
                  <PhoneChat t={t} x={640} y={90} items={[
                    {me: true, text: '今度ご飯でも行きましょう', at: m, tone: 'fog'},
                    {text: 'ぜひ！', at: rep},
                  ]} />
                  <Svg>
                    {/* 曖昧の霧 */}
                    {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={640 + Math.sin(t * 0.6 + i) * 120} cy={330 + i * 40} rx={260} ry={60} fill="rgba(200,210,230,0.06)" style={{filter: 'blur(14px)'}} opacity={r(m + 0.5, 0.8)} />)}
                  </Svg>
                  <Label o={r(m + 0.6, 0.4)} x={1400} y={200} text={<K c={COLD18}>曖昧</K>} size={80} font={SERIF} />
                  <Lamp2 x={1250} y={420} text="脈あり" on={(fl === 0 ? 0.9 : 0.1) * r(judge, 0.3)} col={GOLD18} w={260} />
                  <Lamp2 x={1560} y={420} text="脈なし" on={(fl === 1 ? 0.9 : 0.1) * r(judge, 0.3)} col={COLD18} w={260} />
                  <Label o={r(judge + 0.8, 0.4)} x={1405} y={570} text={<K c={COLD18}>？</K>} size={120} font={SERIF} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 304：興味のない相手にはOKしづらい条件を混ぜる → あぶり出し（紙を炙ると本心のハートが浮かぶ） ===== */}
          <Shot t={t} w={g.H1} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const a = S('304'), heat = kw('304', 'これが'), rev = r(heat + 0.2, 1.6);
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <Paper t={t} x={960} y={430} reveal={rev} />
                    <Candle x={960} y={760} t={t} s={2.4} />
                    {rev > 0 && Array.from({length: 5}, (_, i) => <path key={i} d={`M${880 + i * 40},${700 - ((t * 60 + i * 30) % 120)} q8,-20 0,-40`} fill="none" stroke="rgba(255,214,150,0.4)" strokeWidth={3} />)}
                  </Svg>
                  <Label o={r(a, 0.4) * (1 - r(kw('304', '「興味') - 0.3, 0.3))} x={960} y={130} text={<>両想いかどうかを<K c={GOLD18}>正確に</K></>} size={52} />
                  <Label o={r(kw('304', '本心'), 0.4)} x={960} y={130} text={<>相手の本心を<K>炙り出す</K></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 305：条件は2つだけ ===== */}
          <Shot t={t} w={g.H2} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('305');
              return (
                <>
                  <div style={{position: 'absolute', left: 960, top: 180, transform: 'translateX(-50%)'}}>
                    <CountUp t={t} a={a} to={2} unit="つだけ" size={190} dur={0.8} label="条件" color={GOLD18} />
                  </div>
                  {[0, 1].map((i) => {
                    const p = r(a + 0.3 + i * 0.25, 0.4);
                    return <div key={i} style={{position: 'absolute', left: 640 + i * 420, top: 600, width: 220, height: 150, transform: `translate(-50%,${(1 - p) * 40}px) rotate(${(i ? 5 : -5)}deg)`, opacity: p, borderRadius: 16, border: `3px solid ${GOLD18}`, background: 'rgba(255,210,122,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIFB, fontSize: 48, color: C.ink}}>{i ? '2つ目' : '1つ目'}</div>;
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 306：1つ目は「日時・場所・2人きり」を明確に（3つのアイコン） ===== */}
          <Shot t={t} w={g.H3} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const ks = [kw('306', '日時'), kw('306', '場所'), kw('306', '2人きり')];
              const sx = [560, 960, 1360];
              return (
                <>
                  <Label o={r(S('306'), 0.4)} x={960} y={110} text={<><K c={GOLD18}>1つ目</K>　明確にする</>} size={60} />
                  <Svg>
                    {sx.map((x, i) => {
                      const p = r(ks[i] - 0.1, 0.45);
                      return (
                        <g key={i} opacity={cl(p * 1.5)} transform={`translate(${x},${560 - (1 - out3(p)) * 40})`}>
                          <circle r={150} fill="rgba(255,210,122,0.08)" stroke={GOLD18} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${10 * p}px ${GOLD18})`}} />
                          {i === 0 && <Cal x={0} y={0} s={2.2} color={GOLD18} />}
                          {i === 1 && <path d="M0,70 C-50,10 -60,-20 -60,-40 A60,60 0 1 1 60,-40 C60,-20 50,10 0,70 Z M0,-62 A22,22 0 1 0 0.1,-62 Z" fill={GOLD18} fillRule="evenodd" />}
                          {i === 2 && <><Fig t={t} x={-40} y={90} s={0.75} color={MANC} ph={1} /><Fig t={t} x={40} y={90} s={0.75} color={HERC} female ph={3} dir={-1} /></>}
                        </g>
                      );
                    })}
                  </Svg>
                  {['日時', '場所', '2人きり'].map((s, i) => <Label key={i} o={r(ks[i], 0.4)} x={sx[i]} y={740} text={s} size={52} />)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 307：2つ目は「以前の会話で彼女が話した小さなこと」を理由にする（記憶の吹き出しを拾う） ===== */}
          <Shot t={t} w={g.H4} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('307'), mem = kw('307', '「以前'), why = kw('307', 'を理由に');
              const fly = r(why - 0.4, 0.9);
              return (
                <>
                  <Label o={r(a, 0.4)} x={960} y={110} text={<><K c={GOLD18}>2つ目</K>　理由にする</>} size={60} />
                  <Svg>
                    {/* 記憶の円（以前の会話） */}
                    <circle cx={620} cy={540} r={250} fill="rgba(255,214,150,0.06)" stroke="rgba(255,214,150,0.4)" strokeWidth={3} strokeDasharray="10 10" opacity={r(mem - 0.2, 0.5)} />
                    <g opacity={r(mem - 0.2, 0.5)}>
                      <Bust t={t} x={540} y={690} s={1.3} color={HERC} female ph={3} />
                      <rect x={560} y={380} width={240} height={110} rx={30} fill="rgba(26,32,58,0.92)" stroke="rgba(255,245,230,0.6)" strokeWidth={2} />
                      {[0, 1].map((i) => <rect key={i} x={590} y={410 + i * 36} width={i ? 120 : 180} height={14} rx={7} fill="rgba(243,236,224,0.7)" />)}
                    </g>
                    {/* 小さな星（小さなこと）が拾われて、男のメモへ */}
                    <g transform={`translate(${lerp(760, 1300, fly)},${lerp(440, 560, fly) - Math.sin(fly * Math.PI) * 120})`} opacity={r(mem + 0.6, 0.3)}>
                      <path d="M0,-26 L7,-8 L26,-8 L11,4 L17,24 L0,12 L-17,24 L-11,4 L-26,-8 L-7,-8 Z" fill={GOLD18} style={{filter: `drop-shadow(0 0 12px ${GOLD18})`}} />
                    </g>
                    <Bust t={t} x={1400} y={800} s={1.6} color={MANC} ph={1} />
                    <rect x={1240} y={420} width={300} height={220} rx={14} fill="#efe6d6" opacity={r(why - 0.6, 0.4)} />
                    {[0, 1, 2].map((i) => <rect key={i} x={1270} y={470 + i * 44} width={i === 2 ? 140 : 230} height={12} rx={6} fill="#8a8272" opacity={r(why - 0.6, 0.4)} />)}
                  </Svg>
                  <Label o={r(mem, 0.4)} x={620} y={820} text="以前の会話の小さなこと" size={40} color={C.dim} />
                  <Label o={r(why, 0.4)} x={1390} y={330} text={<K c={GOLD18}>理由</K>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 308：たとえば、こう投げてみます（帰り道でスマホを取り出す） ===== */}
          <Shot t={t} w={g.I1} enter="fade" exit="zoom" cam={[1.0, 1.1, 0, 0, 0, -20]}>
            <Svg>
              <StreetBG t={t} dusk={0.7} />
              <Fig t={t} x={900} y={880} s={2.7} color={MANC} ph={1} reach={0.6} />
              <rect x={940} y={510} width={36} height={60} rx={6} fill="#0f1426" stroke={GOLD18} strokeWidth={3} style={{filter: `drop-shadow(0 0 ${12 + 6 * Math.sin(t * 5)}px ${GOLD18})`}} />
            </Svg>
          </Shot>

          {/* ===== 309：誘いの文面を1文ずつ打つ。条件の札（以前の会話・場所・2人きり・日時）が横に付く ===== */}
          <Shot t={t} w={g.I2} enter="zoom" exit="fade" cam={[1.0, 1.03]}>
            {(() => {
              const b1 = S('309') + 0.05, b2 = kw('309', '駅前に'), b3 = kw('309', '金曜の');
              const tags: [string, number, number][] = [['以前の会話', b1 + 1.4, 270], ['場所', b2 + 0.5, 470], ['2人きり', b2 + 1.6, 570], ['日時', b3 + 0.5, 760]];
              return (
                <>
                  <PhoneChat t={t} x={760} y={60} w={660} h={920} size={42} items={[
                    {me: true, text: 'この前、古い喫茶店が好きって言ってましたよね。', at: b1, type: 1.5, hl: ['古い喫茶店が好き']},
                    {me: true, text: '駅前に1軒見つけて、〇〇さんと行けたら楽しそうだなと思って。', at: b2, type: 2.2, hl: ['駅前に1軒', '〇〇さんと']},
                    {me: true, text: '金曜の帰り、どうですか？', at: b3, type: 0.9, hl: ['金曜の帰り']},
                  ]} />
                  {tags.map(([s, k, y], i) => {
                    const p = r(k, 0.4);
                    return (
                      <div key={i} style={{position: 'absolute', left: 1110, top: y, opacity: p, transform: `translateX(${(1 - p) * 40}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
                        <svg width={70} height={20}><line x1={0} y1={10} x2={64} y2={10} stroke={GOLD18} strokeWidth={4} strokeDasharray="8 6" /></svg>
                        <div style={{fontFamily: SERIFB, fontSize: 44, color: C.ink, padding: '10px 26px', border: `2px solid ${GOLD18}`, borderRadius: 40, background: 'rgba(255,210,122,0.1)', boxShadow: `0 0 18px ${GOLD18}55`, whiteSpace: 'nowrap'}}>{s}</div>
                      </div>
                    );
                  })}
                  <Svg>
                    <Fig t={t} x={250} y={900} s={2.0} color={MANC} ph={1} reach={0.5} />
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 310：職場の相手なら、人前を避けて帰り道や個別の連絡で（同僚の目から離れて2人で歩く） ===== */}
          <Shot t={t} w={g.I3} enter="fade" exit="whipR" cam={[1.0, 1.06, -20, 20]}>
            {(() => {
              const a = S('310'), go = cl((t - a) / 5), fade = r(kw('310', '噂のリスク'), 0.8);
              return (
                <>
                  <Svg>
                    <StreetBG t={t} dusk={0.6} />
                    {/* 職場のビルの入口と、残っている同僚 */}
                    <rect x={60} y={430} width={420} height={450} fill="#1a2036" stroke="rgba(243,236,224,0.25)" strokeWidth={3} />
                    <rect x={200} y={640} width={140} height={240} fill="#ffd98a" opacity={0.3} />
                    {[150, 260, 380].map((x, i) => <Fig key={i} t={t} x={x} y={880} s={1.5} color="#7d8399" ph={i} o={0.8 - 0.4 * fade} female={i === 1} />)}
                    {[0, 1, 2].map((i) => <text key={i} x={180 + i * 110} y={560 - ((t * 30 + i * 20) % 40)} fontFamily={SANS} fontSize={34} fill="rgba(243,236,224,0.5)" opacity={1 - fade}>…</text>)}
                    {/* 2人は右へ歩いていく */}
                    <Fig t={t} x={lerp(760, 1180, go)} y={880} s={2.3} color={MANC} walk={1} ph={1} />
                    <Fig t={t} x={lerp(900, 1320, go)} y={880} s={2.3} color={HERC} female walk={1} ph={2.5} />
                  </Svg>
                  <Label o={r(a + 0.6, 0.4)} x={1060} y={180} text={<>人前を<K c={GOLD18}>避けて</K></>} size={56} />
                  <Label o={fade} x={270} y={300} text={<>噂のリスク <K c={COLD18}>ほぼ消える</K></>} size={40} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 311：なぜこれが両想いの判定テストになるのか（虫めがねで文面を見る） ===== */}
          <Shot t={t} w={g.J0} enter="whipR" exit="fade" cam={[1.0, 1.08]}>
            <>
              <PhoneChat t={t} x={960} y={140} w={460} h={720} size={28} items={[
                {me: true, text: 'この前、古い喫茶店が好きって言ってましたよね。駅前に1軒見つけて、〇〇さんと行けたら楽しそうだなと思って。金曜の帰り、どうですか？', at: S('311') - 1},
              ]} />
              <Svg>
                <g transform={`translate(${960 + Math.sin(t * 1.6) * 120},${420 + Math.cos(t * 1.3) * 60})`}>
                  <circle r={110} fill="rgba(255,210,122,0.1)" stroke={GOLD18} strokeWidth={10} />
                  <line x1={78} y1={78} x2={170} y2={170} stroke={GOLD18} strokeWidth={22} strokeLinecap="round" />
                </g>
              </Svg>
              <Label o={r(S('311'), 0.4)} x={960} y={60} text={<>判定テストになる<K>？</K></>} size={56} />
            </>
          </Shot>

          {/* ===== 312：ただの食事の誘いは誰にでも成立する。「前の会話・2人きり・日時」は、あなた個人への好意のサイン ===== */}
          <Shot t={t} w={g.J1} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('312'), sp = kw('312', '「前の会話'), k2 = kw('312', '2人きりで'), k3 = kw('312', '日時まで');
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <line x1={960} y1={160} x2={960} y2={860} stroke="rgba(243,236,224,0.2)" strokeWidth={3} />
                    {/* 左：ただの食事の誘いが、同僚にも友達にも同じように届く */}
                    {[220, 380, 540, 700].map((x, i) => <Fig key={i} t={t} x={x} y={860} s={1.5} color="#8a90a6" female={i % 2 === 0} ph={i * 1.1} />)}
                    {[220, 380, 540, 700].map((x, i) => <path key={i} d={`M460,330 Q${(460 + x) / 2},${400} ${x},${560}`} fill="none" stroke="rgba(243,236,224,0.5)" strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 40} opacity={r(a + 0.3 + i * 0.15, 0.4)} />)}
                    <rect x={370} y={270} width={180} height={110} rx={10} fill="#efe6d6" opacity={r(a, 0.4)} />
                    <path d="M370,270 L460,330 L550,270" fill="none" stroke="#8a8272" strokeWidth={4} opacity={r(a, 0.4)} />
                    {/* 右：前の会話・2人きり・日時がそろった誘いは、1人へまっすぐ */}
                    <Fig t={t} x={1500} y={880} s={2.3} color={HERC} female ph={3} dir={-1} />
                    <HeartP x={1500} y={430} s={2.2} col="#ff5a7a" o={r(k3 + 0.6, 0.5)} glow={0.6 + 0.4 * Math.sin(t * 5)} />
                    <path d="M1150,520 L1440,520" stroke={GOLD18} strokeWidth={6} opacity={r(k3 + 0.3, 0.4)} style={{filter: `drop-shadow(0 0 8px ${GOLD18})`}} />
                  </Svg>
                  <Label o={r(a, 0.4)} x={460} y={150} text="ただの食事の誘い" size={44} color={C.dim} />
                  <Label o={r(kw('312', '同僚や友達'), 0.4)} x={460} y={900} text="同僚や友達としても成立" size={36} color={C.dim} />
                  {[['前の会話を覚えていて', sp], ['2人きりで', k2], ['日時まで指定', k3]].map(([s, k], i) => (
                    <Tag key={i} x={1150} y={250 + i * 100} o={r(k as number, 0.4)} text={s as string} size={36} w={520} color={GOLD18} />
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 313：スピードデート研究（概念図）。誰にでも好意を向ける人には好意が返らず、「あなただけ」には返ってくる ===== */}
          <Shot t={t} w={g.J2} enter="fade" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('313'), k1 = kw('313', '誰にでも'), k2 = kw('313', '「あなただけ」'), k3 = kw('313', '相手からも');
              const ret = r(k3, 1.0);
              return (
                <>
                  <Label o={r(a, 0.4)} x={960} y={70} text={<>アメリカ　<K c={GOLD18}>ノースウェスタン大学</K>など｜スピードデート研究</>} size={40} />
                  <Svg>
                    <line x1={960} y1={180} x2={960} y2={880} stroke="rgba(243,236,224,0.2)" strokeWidth={3} />
                    {/* 左：誰にでも */}
                    <circle cx={480} cy={560} r={46} fill={MANC} opacity={r(k1 - 0.2, 0.4)} />
                    {Array.from({length: 5}, (_, i) => {
                      const ang = -Math.PI * 0.9 + (i / 4) * Math.PI * 0.8;
                      const tx = 480 + Math.cos(ang) * 290, ty = 560 + Math.sin(ang) * 290 + 200;
                      const q = r(k1 + i * 0.12, 0.7);
                      return (
                        <g key={i} opacity={r(k1 - 0.2, 0.4)}>
                          <circle cx={tx} cy={ty} r={36} fill="#8a90a6" />
                          <HeartP x={lerp(480, tx, q)} y={lerp(560, ty, q) - 10} s={0.7} col="#ff8fb1" o={0.55 * (1 - 0.6 * q)} glow={0.1} />
                        </g>
                      );
                    })}
                    {/* 右：あなただけ → 好意が返る */}
                    <circle cx={1230} cy={560} r={46} fill={MANC} opacity={r(k2 - 0.2, 0.4)} />
                    <circle cx={1690} cy={560} r={46} fill={HERC} opacity={r(k2 - 0.2, 0.4)} />
                    <HeartP x={lerp(1270, 1640, r(k2, 0.8))} y={500} s={1.4} col="#ff5a7a" o={r(k2, 0.3)} />
                    <HeartP x={lerp(1650, 1280, ret)} y={640} s={1.4} col={GOLD18} o={ret > 0 ? 1 : 0} />
                  </Svg>
                  <Label o={r(k1, 0.4)} x={480} y={180} text="誰にでも好意" size={44} />
                  <Label o={r(k1 + 1.4, 0.4)} x={480} y={790} text={<K c={COLD18}>好かれにくい</K>} size={44} />
                  <Label o={r(k2, 0.4)} x={1460} y={180} text={<>「<K c="#ff8fb1">あなただけ</K>」に好意</>} size={44} />
                  <Label o={ret} x={1460} y={790} text={<K c={GOLD18}>好意が返ってくる</K>} size={44} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 314：相手の年代に合わせると、テストの精度が上がる（照準が合う） ===== */}
          <Shot t={t} w={g.J3} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('314'), foc = r(a + 0.6, 1.4);
              return (
                <Svg>
                  <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                  {[560, 960, 1360].map((x, i) => <Fig key={i} t={t} x={x} y={880} s={2.2} color={HERC} female ph={i * 1.4} o={0.85} />)}
                  {[560, 960, 1360].map((x, i) => (
                    <g key={i} transform={`translate(${x},${560})`} opacity={r(a + 0.3 + i * 0.2, 0.4)}>
                      <circle r={lerp(200, 120, foc)} fill="none" stroke={GOLD18} strokeWidth={4} opacity={0.4 + 0.6 * foc} strokeDasharray={foc < 0.95 ? '16 10' : undefined} />
                      {[0, 90, 180, 270].map((d) => <line key={d} x1={0} y1={-lerp(230, 140, foc)} x2={0} y2={-lerp(190, 100, foc)} stroke={GOLD18} strokeWidth={4} transform={`rotate(${d})`} />)}
                    </g>
                  ))}
                </Svg>
              );
            })()}
          </Shot>

          {/* ===== 315：20代後半から30代前半の年下女性 ===== */}
          <Shot t={t} w={g.K1} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            <>
              <Svg>
                <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                <Fig t={t} x={lerp(1500, 1380, r(S('315'), 1.2))} y={880} s={2.6} color={HERC} female ph={3} walk={1 - r(S('315') + 1, 0.4)} dir={-1} />
              </Svg>
              <Label o={r(S('315'), 0.4)} x={760} y={330} text={<>相手が<K c={HERC}>20代後半から30代前半</K></>} size={60} />
              <Label o={r(S('315') + 0.6, 0.4)} x={760} y={440} text="年下女性の場合" size={60} />
            </>
          </Shot>

          {/* ===== 316a：年上男性からの誘いに、まず警戒する（盾と2つの心配） ===== */}
          <Shot t={t} w={g.K2} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const k1 = kw('316', '「変な'), k2 = kw('316', '「自慢話');
              return (
                <>
                  <Svg>
                    <Bust t={t} x={520} y={880} s={2.0} color={MANC} ph={1} />
                    <Bust t={t} x={1380} y={880} s={2.0} color={HERC} female ph={3} />
                    <Shield x={1080} y={620} s={1.2} t={t} o={r(S('316') + 0.4, 0.5)} />
                  </Svg>
                  <Say x={1380} y={230} p={r(k1, 0.4)} lines={['「変な下心がないか」']} size={40} think />
                  <Say x={1380} y={420} p={r(k2, 0.4)} lines={['「自慢話や説教をされないか」']} size={40} think />
                  <Label o={r(S('316'), 0.4)} x={520} y={300} text="年上男性からの誘い" size={44} color={C.dim} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 316b：夜の居酒屋ではなく、昼のランチや夕方前のカフェで「1時間だけ」 ===== */}
          <Shot t={t} w={g.K3} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = kw('316', 'いきなり夜'), b = kw('316', '昼のランチ'), c = kw('316', '「1時間');
              const x1 = r(a + 0.9, 0.4);
              return (
                <>
                  <Svg>
                    {/* 左：夜の居酒屋（提灯） */}
                    <rect x={120} y={200} width={760} height={660} rx={20} fill="#0a0d1c" stroke="rgba(243,236,224,0.2)" strokeWidth={3} opacity={r(a - 0.2, 0.4)} />
                    <g opacity={r(a - 0.2, 0.4) * (1 - 0.5 * x1)}>
                      <ellipse cx={500} cy={470} rx={110} ry={150} fill="#c4162e" style={{filter: 'drop-shadow(0 0 30px #ff3b55)'}} />
                      {[0, 1, 2, 3].map((i) => <line key={i} x1={400} y1={390 + i * 50} x2={600} y2={390 + i * 50} stroke="rgba(0,0,0,0.25)" strokeWidth={4} />)}
                      <rect x={460} y={300} width={80} height={24} fill="#2a1a10" /><rect x={460} y={618} width={80} height={24} fill="#2a1a10" />
                      <text x={500} y={500} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill="#fff1d8" writingMode="vertical-rl">居酒屋</text>
                    </g>
                    <path d={`M220,300 L780,800 M780,300 L220,800`} stroke="#ff4d4d" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x1} opacity={x1 > 0 ? 0.9 : 0} />
                    {/* 右：昼のカフェ（日の光と時計） */}
                    <rect x={1040} y={200} width={760} height={660} rx={20} fill="rgba(255,226,170,0.12)" stroke="rgba(255,214,150,0.4)" strokeWidth={3} opacity={r(b - 0.2, 0.4)} />
                    <g opacity={r(b - 0.2, 0.4)}>
                      <circle cx={1730} cy={270} r={50} fill="#ffe2ad" style={{filter: 'drop-shadow(0 0 30px #ffd9a0)'}} />
                      <CafeTable t={t} x={1300} y={700} s={0.8} />
                      <Clock t={t} x={1260} y={420} r={110} hand={0} arc={[0, (1 / 12) * r(c, 1.2)]} />
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={500} y={130} text="夜の居酒屋" size={44} color={C.dim} />
                  <Label o={r(b, 0.4)} x={1420} y={130} text={<>昼のランチ・<K c={GOLD18}>夕方前のカフェ</K></>} size={44} />
                  <div style={{position: 'absolute', left: 1590, top: 360, transform: 'translateX(-50%)', opacity: r(c, 0.3), whiteSpace: 'nowrap'}}>
                    <CountUp t={t} a={c} to={1} unit="時間だけ" size={100} dur={0.6} color={GOLD18} />
                  </div>
                  <Label o={r(kw('316', '逃げ道'), 0.4)} x={1420} y={790} text={<>逃げ道を<K c={GOLD18}>作る</K></>} size={40} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 316c：年下女性は愛想で「ぜひ！」と返しやすい。「別日の提案があるか」で判定 ===== */}
          <Shot t={t} w={g.K4} enter="fade" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = kw('316', 'また、年下'), j = kw('316', '必ず「別日');
              return (
                <>
                  <PhoneChat t={t} x={560} y={170} w={500} h={760} items={[
                    {me: true, text: '…どうですか？', at: a - 0.3, tone: 'gray'},
                    {text: 'ぜひ！', at: a + 0.6},
                  ]} />
                  <Label o={r(a + 1.2, 0.4)} x={1240} y={160} text={<>愛想<K c={COLD18}>？</K></>} size={64} font={SERIF} />
                  <div style={{position: 'absolute', left: 1000, top: 300, opacity: r(j, 0.4), transform: `translateX(${(1 - r(j, 0.4)) * 40}px)`}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 40}}>
                      <div style={{fontFamily: SANS, fontSize: 38, padding: '16px 26px', borderRadius: 16, background: '#2c3458', color: C.ink}}>「ぜひ！」だけ</div>
                      <div style={{fontFamily: SERIFB, fontSize: 56, color: COLD18}}>？</div>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: r(j + 0.8, 0.4)}}>
                      <div style={{fontFamily: SANS, fontSize: 38, padding: '16px 26px', borderRadius: 16, background: '#2c3458', color: C.ink, border: `2px solid ${GOLD18}`, boxShadow: `0 0 20px ${GOLD18}66`}}>「別日の提案」がある</div>
                      <svg width={70} height={70}><path d="M10,36 L28,54 L60,14" fill="none" stroke={GOLD18} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r(j + 1.1, 0.4)} /></svg>
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 317：30代後半から40代の女性 ===== */}
          <Shot t={t} w={g.L1} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            <>
              <Svg>
                <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                <Fig t={t} x={lerp(1500, 1380, r(S('317'), 1.2))} y={880} s={2.6} color={HERC} female ph={1.7} walk={1 - r(S('317') + 1, 0.4)} dir={-1} />
              </Svg>
              <Label o={r(S('317'), 0.4)} x={760} y={330} text={<>相手が<K c={HERC}>30代後半から40代</K></>} size={60} />
              <Label o={r(S('317') + 0.5, 0.4)} x={760} y={440} text="の女性の場合" size={60} />
            </>
          </Shot>

          {/* ===== 318a：仕事も生活も自立。無駄な時間や曖昧な駆け引きを嫌う ===== */}
          <Shot t={t} w={g.L2} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = S('318'), k = kw('318', '無駄な時間');
              return (
                <>
                  <Svg>
                    <OfficeBG t={t} />
                    <Desk t={t} x={1260} y={870} s={1.4} glow={1} />
                    <Fig t={t} x={1100} y={880} s={2.4} color={HERC} female ph={3} reach={0.3 + 0.1 * Math.sin(t * 6)} />
                    <Clock t={t} x={620} y={330} r={90} spin={0.2} />
                  </Svg>
                  <Label o={r(a, 0.4)} x={1150} y={140} text={<>仕事も生活も<K c={GOLD18}>自立</K></>} size={56} />
                  <Tag x={560} y={500} o={r(k, 0.4)} text="無駄な時間" size={40} w={380} color={COLD18} strike={r(k + 0.6, 0.4)} />
                  <Tag x={560} y={620} o={r(k + 0.5, 0.4)} text="曖昧な駆け引き" size={40} w={420} color={COLD18} strike={r(k + 1.0, 0.4)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 318b：人としてのリスペクトと「2人きり」の明確さをセットで渡す ===== */}
          <Shot t={t} w={g.L3} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = kw('318', '「〇〇さん'), k1 = kw('318', 'リスペクト'), k2 = kw('318', '「2人きり」'), set = kw('318', 'セットで');
              const join = r(set, 0.7);
              return (
                <>
                  <PhoneChat t={t} x={560} y={160} w={560} h={800} items={[
                    {me: true, text: '〇〇さんと話していると視点が面白くて、ゆっくり話したい', at: a, type: 1.8, hl: ['視点が面白くて', 'ゆっくり話したい']},
                  ]} />
                  <div style={{position: 'absolute', left: lerp(1060, 1180, join), top: 380, opacity: r(k1, 0.4), fontFamily: SERIFB, fontSize: 50, color: C.ink, padding: '16px 32px', borderRadius: '40px 0 0 40px', border: `3px solid ${GOLD18}`, background: 'rgba(255,210,122,0.1)', whiteSpace: 'nowrap'}}>リスペクト</div>
                  <div style={{position: 'absolute', left: lerp(1560, 1452, join), top: 380, opacity: r(k2, 0.4), fontFamily: SERIFB, fontSize: 50, color: C.ink, padding: '16px 32px', borderRadius: '0 40px 40px 0', border: `3px solid #ff8fb1`, background: 'rgba(255,143,177,0.1)', whiteSpace: 'nowrap'}}>2人きり</div>
                  <Label o={join} x={1440} y={540} text={<><K c={GOLD18}>セット</K>で渡す</>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 318c：2人きりの誘いに乗ってくる（強調テロップの背景：喫茶店の2つの席が埋まる） ===== */}
          <Shot t={t} w={g.L4} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <Svg>
              <CafeBG t={t} />
              <Bust t={t} x={720} y={760} s={1.8} color={MANC} ph={1} />
              <Bust t={t} x={1260} y={760} s={1.8} color={HERC} female ph={3} />
              <CafeTable t={t} x={990} y={820} s={1.0} />
            </Svg>
          </Shot>

          {/* ===== 319：50代の女性 ===== */}
          <Shot t={t} w={g.M1} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            <>
              <Svg>
                <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                <Fig t={t} x={lerp(1500, 1380, r(S('319'), 1.2))} y={880} s={2.6} color={HERC} female ph={0.6} walk={1 - r(S('319') + 1, 0.4)} dir={-1} />
              </Svg>
              <Label o={r(S('319'), 0.4)} x={760} y={380} text={<>相手が<K c={HERC}>50代</K>の女性の場合</>} size={66} />
            </>
          </Shot>

          {/* ===== 320a：女性側もブレーキを踏む（202 の男と同じペダル） ===== */}
          <Shot t={t} w={g.M2} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const k1 = kw('320', '「今さら'), k2 = kw('320', '「良い関係'), k3 = kw('320', '女性側も');
              const press = keyv(t, [[S('320'), 0.2], [k1 + 0.5, 0.55], [k2 + 0.5, 0.75], [k3 + 0.4, 0.95]], 0.5);
              return (
                <>
                  <Svg>
                    <rect x={0} y={900} width={W} height={180} fill="#0e111c" />
                    <Pedal x={1440} y={820} press={press} leg={HERC} />
                    <circle cx={1680} cy={300} r={40 + 30 * press} fill="#ff3b55" opacity={0.12 + 0.4 * press} style={{filter: 'blur(14px)'}} />
                  </Svg>
                  <Say x={560} y={250} p={r(k1, 0.4)} lines={['「今さら恋愛なんて', '恥ずかしい」']} size={42} think />
                  <Say x={560} y={500} p={r(k2, 0.4)} lines={['「良い関係を', '壊したくない」']} size={42} think />
                  <Label o={r(k3, 0.4)} x={1300} y={120} text={<>女性側も<K>ブレーキ</K></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 320b：デート感は控えて、「男1人だと入りにくい」お店に付き合ってもらう ===== */}
          <Shot t={t} w={g.M3} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = kw('320', 'デート感'), m = kw('320', '「前に話して');
              const away = r(a + 0.8, 1.0);
              return (
                <>
                  <Svg>
                    <Bust t={t} x={1460} y={880} s={1.9} color={HERC} female ph={3} />
                    {/* デート感（ハートの飾り）が多すぎると身構える */}
                    {Array.from({length: 7}, (_, i) => <HeartP key={i} x={1180 + ((i * 97) % 520) + Math.sin(t + i) * 10} y={240 + ((i * 61) % 280)} s={0.8} col="#ff8fb1" o={r(a - 0.2, 0.3) * (1 - away) * 0.8} glow={0.2} />)}
                    <Shield x={1180} y={620} s={0.9} t={t} o={r(a + 0.5, 0.4) * (1 - r(m + 1.5, 0.6))} />
                  </Svg>
                  <PhoneChat t={t} x={600} y={160} w={580} h={800} items={[
                    {me: true, text: '前に話していたお店、男1人だと入りにくいから付き合ってくれませんか', at: m, type: 2.0, hl: ['男1人だと入りにくい']},
                  ]} />
                  <Label o={r(a, 0.4) * (1 - r(m - 0.3, 0.3))} x={1380} y={140} text={<>デート感を<K c={COLD18}>出しすぎない</K></>} size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 320c：「仕方ないから付き合ってあげる」と乗れる言い訳 → 2人でのれんをくぐる ===== */}
          <Shot t={t} w={g.M4} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = kw('320', '女性が「仕方ない'), go = r(kw('320', 'プライドを') - 0.2, 4);
              return (
                <>
                  <Svg>
                    <StreetBG t={t} dusk={0.3} />
                    {/* のれんのお店 */}
                    <rect x={1240} y={420} width={520} height={460} fill="#2a1d16" stroke="rgba(243,236,224,0.3)" strokeWidth={3} />
                    <rect x={1290} y={600} width={420} height={280} fill="#ffd98a" opacity={0.35} />
                    {[0, 1, 2, 3].map((i) => <rect key={i} x={1300 + i * 104} y={470} width={96} height={170} fill="#3a4a7a" transform={`skewX(${Math.sin(t * 1.5 + i) * 3})`} />)}
                    <Fig t={t} x={lerp(560, 1160, go)} y={880} s={2.3} color={MANC} walk={go > 0 && go < 1 ? 1 : 0} ph={1} />
                    <Fig t={t} x={lerp(700, 1300, go)} y={880} s={2.3} color={HERC} female walk={go > 0 && go < 1 ? 1 : 0} ph={2.5} />
                  </Svg>
                  <Say x={720} y={200} p={r(a, 0.4) * (1 - r(a + 3.6, 0.4))} lines={['「仕方ないから', '付き合ってあげる」']} size={44} gold think />
                  <Label o={r(kw('320', 'プライドを'), 0.4)} x={760} y={230} text={<>プライドを<K c={GOLD18}>傷つけない</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 321：このテストを投げれば、一発で白黒（送信して返事を待つ画面。強調テロップの背景） ===== */}
          <Shot t={t} w={g.N1} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <>
              <PhoneChat t={t} x={960} y={120} w={500} h={820} items={[{me: true, text: '金曜の帰り、どうですか？', at: S('321') - 1}]} />
              <Dots t={t} x={740} y={420} />
            </>
          </Shot>

          {/* ===== 322〜324：返事の判定ボード。代案 → 脈あり、「金曜はちょっと」 → 恋愛対象外、「みんなで行こう」 → もう一度 ===== */}
          <Shot t={t} w={g.N2} enter="fade" exit="whipL" cam={[1.0, 1.03]}>
            {(() => {
              const a = S('322'), w2 = kw('322', '来週の水曜'), eff = kw('322', 'わざわざ');
              const b = S('323'), back = kw('323', 'その場合は'), next = kw('323', '翌日も');
              const c = S('324'), loop = kw('324', '一度みんなで'), again = kw('324', '改めて');
              const syncV = keyv(t, [[a, 0.3], [kw('322', '脈ありの'), 0.7], [b, 0.25], [c, 0.4]], 0.9);
              const pulseO = fadeWin(t, a - 0.3, E('322') + 0.3, 0.5);
              // 左のスマホは返事ごとに入れ替わる
              const ph1 = fadeWin(t, a - 0.3, b - 0.05, 0.3), ph2 = fadeWin(t, b - 0.2, back + 3.2, 0.3), ph3 = fadeWin(t, c - 0.2, E('324') + 1, 0.3);
              const office = fadeWin(t, back + 3.0, c - 0.05, 0.4);
              return (
                <>
                  <PulsePair t={t} o={pulseO} sync={syncV} y={120} x={320} w={1300} amp={34} labels={false} />
                  {ph1 > 0 && <PhoneChat t={t} x={420} y={200} w={460} h={740} o={ph1} items={[
                    {me: true, text: '金曜の帰り、どうですか？', at: a - 1},
                    {text: 'その日は難しいけど、来週の水曜なら', at: a + 0.2, tone: 'gold'},
                  ]} />}
                  {ph2 > 0 && <PhoneChat t={t} x={420} y={200} w={460} h={740} o={ph2} items={[
                    {me: true, text: '金曜の帰り、どうですか？', at: b - 1},
                    {text: '金曜はちょっと', at: b + 0.2, tone: 'cold'},
                    {me: true, text: 'そうですか。じゃあ、また明日', at: back + 0.3},
                  ]} />}
                  {ph3 > 0 && <PhoneChat t={t} x={420} y={200} w={460} h={740} o={ph3} items={[
                    {me: true, text: '金曜の帰り、どうですか？', at: c - 1},
                    {text: 'みんなで行こう', at: c + 0.2},
                  ]} />}
                  {/* 翌朝の職場（関係は壊れない） */}
                  {office > 0 && (
                    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, opacity: office}}>
                      <Svg>
                        <OfficeBG t={t} morning={0.8} />
                        <Desk t={t} x={640} y={870} s={1.2} />
                        <Desk t={t} x={1340} y={870} s={1.2} />
                        <Fig t={t} x={760} y={880} s={2.3} color={MANC} ph={1} reach={0.5 + 0.4 * Math.max(0, Math.sin((t - next) * 6))} />
                        <Fig t={t} x={1220} y={880} s={2.3} color={HERC} female ph={3} dir={-1} />
                      </Svg>
                      <Label o={r(next, 0.4)} x={990} y={120} text={<>翌日も<K c={GOLD18}>普段どおり</K></>} size={52} />
                    </div>
                  )}
                  {/* 判定ボード（右） */}
                  <div style={{opacity: 1 - office}}>
                    <VerdictBoard t={t} x={1000} y={210} cur={vCur} shown={vCur + 1} res={vRes} />
                    {/* 322：カレンダー（金曜×・来週の水曜○） */}
                    <div style={{opacity: fadeWin(t, w2 - 0.2, b - 0.05, 0.3)}}>
                      <WeekCal x={1000} y={560} marks={[[0, 4, 'x', r(w2 - 0.6, 0.4)], [1, 2, 'o', r(w2 + 0.3, 0.6)]]} />
                      <Label o={r(eff, 0.4)} x={1380} y={860} text={<>わざわざ<K c={GOLD18}>別の日程</K>を出してまで</>} size={40} />
                    </div>
                    {/* 323：さらっと引く */}
                    <Label o={fadeWin(t, back, back + 3.2, 0.3)} x={1380} y={620} text={<>さらっと<K c={COLD18}>引く</K></>} size={56} />
                    {/* 324：みんなで会って距離を縮めてから、改めて同じテスト */}
                    <div style={{opacity: fadeWin(t, loop - 0.2, E('324') + 1, 0.3)}}>
                      <Svg>
                        {[0, 1, 2, 3].map((i) => <circle key={i} cx={1180 + i * 90} cy={720} r={30} fill={i === 0 ? MANC : i === 2 ? HERC : '#8a90a6'} opacity={0.9} />)}
                        <path d={`M1220,${780} Q1360,${880} 1500,780`} fill="none" stroke={OKG} strokeWidth={5} strokeDasharray="12 8" strokeDashoffset={-t * 40} opacity={r(again, 0.4)} />
                        <path d="M1490,770 L1504,782 L1488,794" fill="none" stroke={OKG} strokeWidth={5} opacity={r(again, 0.4)} />
                      </Svg>
                      <Label o={r(again, 0.4)} x={1650} y={680} text={<>改めて<br /><K c={OKG}>同じテスト</K></>} size={40} />
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 325：注意点が1つだけ ===== */}
          <Shot t={t} w={g.P1} enter="whipL" exit="fade" cam={[1.0, 1.08]}>
            {(() => {
              const a = S('325');
              return (
                <>
                  <Svg>
                    <g transform={`translate(760,${470}) scale(${0.9 + 0.1 * out3(r(a, 0.5))})`} opacity={r(a - 0.1, 0.4)}>
                      <path d="M0,-170 L190,150 L-190,150 Z" fill="rgba(255,190,60,0.12)" stroke="#ffbe3c" strokeWidth={10} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 ${14 + 8 * Math.sin(t * 5)}px #ffbe3c)`}} />
                      <rect x={-12} y={-80} width={24} height={140} rx={10} fill="#ffbe3c" />
                      <circle cx={0} cy={100} r={16} fill="#ffbe3c" />
                    </g>
                  </Svg>
                  <div style={{position: 'absolute', left: 1240, top: 320, transform: 'translateX(-50%)', opacity: r(kw('325', '1つだけ') - 0.3, 0.3)}}>
                    <CountUp t={t} a={kw('325', '1つだけ') - 0.3} to={1} unit="つだけ" size={170} dur={0.5} label="注意点" color="#ffbe3c" />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 326a：「あなただけ」を伝えようと、悩みや愚痴で呼び出すのは NG ===== */}
          <Shot t={t} w={g.P2} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = S('326'), g1 = kw('326', '自分のプライベート'), ng = kw('326', 'NG');
              const st = r(ng, 0.3);
              return (
                <>
                  <PhoneChat t={t} x={760} y={110} w={540} h={830} items={[
                    {me: true, text: '…………………………', at: g1, tone: 'gray'},
                    {me: true, text: '………………', at: g1 + 0.4, tone: 'gray'},
                  ]} />
                  <Svg>
                    {/* 雨雲（悩み・愚痴） */}
                    <g transform={`translate(${1420 + Math.sin(t) * 10},${700})`} opacity={r(g1, 0.4)}>
                      <ellipse cx={-60} cy={0} rx={90} ry={56} fill="#5d6273" /><ellipse cx={50} cy={-20} rx={100} ry={70} fill="#6d7387" /><ellipse cx={120} cy={10} rx={70} ry={46} fill="#5d6273" />
                      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-80 + i * 50} y1={60 + ((t * 120 + i * 30) % 60)} x2={-90 + i * 50} y2={84 + ((t * 120 + i * 30) % 60)} stroke={COLD18} strokeWidth={4} />)}
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={1450} y={300} text={<>「あなただけ」を<br />伝えようとして</>} size={48} />
                  <Label o={r(g1, 0.4)} x={1450} y={480} text={<><K c={COLD18}>悩みや愚痴</K>で呼び出す</>} size={44} />
                  {st > 0 && (
                    <div style={{position: 'absolute', left: 760, top: 520, transform: `translate(-50%,-50%) rotate(-10deg) scale(${1 + 1.2 * (1 - st)})`, opacity: cl(st * 1.6), fontFamily: SERIF, fontSize: 150, color: '#ff4d4d', letterSpacing: 10, textShadow: '0 0 30px rgba(255,77,77,0.7)'}}>NG</div>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 326b：「プライベートの相談をしてこないで」と一蹴される ===== */}
          <Shot t={t} w={g.P3} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = kw('326', '「プライベートの');
              const crack = r(a + 1.0, 0.5);
              return (
                <>
                  <PhoneChat t={t} x={760} y={110} w={560} h={830} items={[
                    {me: true, text: '………………', at: a - 2, tone: 'gray'},
                    {text: 'プライベートの相談をしてこないで', at: a, tone: 'cold'},
                  ]} />
                  <Svg>
                    <path d="M560,560 L640,610 L610,680 L700,740 L680,820" fill="none" stroke="rgba(220,235,255,0.9)" strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />
                    <path d="M980,300 L920,380 L960,430 L900,520" fill="none" stroke="rgba(220,235,255,0.9)" strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />
                  </Svg>
                  <Label o={r(a + 0.8, 0.4)} x={1450} y={420} text={<><K c={COLD18}>一蹴</K>されて終わる</>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 326c：愚痴を聞かせた瞬間、「面倒な人」に格下げ（男の札が下の段へ落ちる） ===== */}
          <Shot t={t} w={g.P4} enter="fade" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = kw('326', '愚痴を聞かせた'), drop = r(kw('326', '格下げ') - 0.5, 0.8);
              return (
                <>
                  <Svg>
                    {[0, 1, 2].map((i) => <rect key={i} x={780} y={220 + i * 220} width={560} height={150} rx={18} fill="rgba(14,18,34,0.8)" stroke={i === 2 ? COLD18 : 'rgba(243,236,224,0.25)'} strokeWidth={3} />)}
                    <g transform={`translate(0,${lerp(0, 440, out3(drop))})`}>
                      <Bust t={t} x={1060} y={340} s={0.9} color={mix12(MANC, COLD18, drop)} ph={1} />
                    </g>
                    <path d="M1420,300 L1420,700" stroke={COLD18} strokeWidth={8} opacity={drop} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drop} />
                    <path d="M1390,670 L1420,710 L1450,670" fill="none" stroke={COLD18} strokeWidth={8} opacity={drop} />
                    <Bust t={t} x={460} y={820} s={1.6} color={HERC} female ph={3} />
                  </Svg>
                  <Label o={r(a, 0.4)} x={460} y={350} text="愚痴を聞かせた瞬間" size={44} />
                  <Label o={drop} x={1060} y={860} text={<>「<K c={COLD18}>面倒な人</K>」</>} size={58} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 327：2人きりの席が実現しても、気持ちを全部さらけ出さない（胸のハートが溢れそうになる） ===== */}
          <Shot t={t} w={g.Q1} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const a = S('327');
              const swell = 0.5 + 0.5 * Math.sin(t * 4);
              return (
                <>
                  <Svg>
                    <CafeBG t={t} />
                    <Bust t={t} x={720} y={760} s={1.8} color={MANC} ph={1} />
                    <Bust t={t} x={1260} y={760} s={1.8} color={HERC} female ph={3} />
                    <CafeTable t={t} x={990} y={820} s={1.0} />
                    <HeartP x={700} y={810} s={1.1 + 0.25 * swell * r(a + 0.6, 1)} col="#ff5a7a" glow={0.4 + 0.6 * swell} o={r(a + 0.3, 0.4)} />
                  </Svg>
                  <Label o={r(a, 0.4)} x={990} y={150} text={<><K c={GOLD18}>2人きりの席</K>が実現したら</>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 328：研究（概念図）。全部さらけ出した相手より、「少し分からない」相手を長く考え続けた ===== */}
          <Shot t={t} w={g.Q2} enter="fade" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('328'), k1 = kw('328', '「あなたのこと'), k2 = kw('328', '「好かれている'), k3 = kw('328', '一番長く');
              const bar = r(k3 - 0.3, 1.6);
              return (
                <>
                  <Label o={r(a, 0.4)} x={960} y={70} text={<>アメリカ　<K c={GOLD18}>バージニア大学</K>などの研究</>} size={42} />
                  {/* 左のカード：大好きです */}
                  <div style={{position: 'absolute', left: 260, top: 180, width: 560, height: 360, opacity: r(k1, 0.4), borderRadius: 22, border: '2px solid rgba(243,236,224,0.4)', background: 'rgba(14,18,34,0.85)', textAlign: 'center'}}>
                    <svg width={560} height={220}><HeartP x={280} y={100} s={3} col="#ff5a7a" glow={0.4} /></svg>
                    <div style={{fontFamily: SERIFB, fontSize: 36, color: C.ink}}>「あなたのことが大好きです」</div>
                  </div>
                  {/* 右のカード：少し分からない */}
                  <div style={{position: 'absolute', left: 1100, top: 180, width: 560, height: 360, opacity: r(k2, 0.4), borderRadius: 22, border: `2px solid ${GOLD18}`, background: 'rgba(14,18,34,0.85)', textAlign: 'center', boxShadow: `0 0 ${20 * bar}px ${GOLD18}66`}}>
                    <svg width={560} height={220}>
                      <HeartP x={280} y={100} s={3} col="#ff5a7a" glow={0.3} o={0.35 + 0.35 * Math.sin(t * 2.4)} />
                      <text x={280} y={150} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill={GOLD18}>？</text>
                    </svg>
                    <div style={{fontFamily: SERIFB, fontSize: 36, color: C.ink}}>「少し分からない」</div>
                  </div>
                  {/* 考え続けた長さ（目盛りなし） */}
                  <div style={{position: 'absolute', left: 260, top: 600, opacity: r(k3 - 0.3, 0.4)}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.dim, marginBottom: 12}}>女性が考え続けた長さ</div>
                    <div style={{width: 560 * 0.35 * bar, height: 34, borderRadius: 17, background: 'rgba(243,236,224,0.4)'}} />
                  </div>
                  <div style={{position: 'absolute', left: 1100, top: 646, width: 560 * bar, height: 34, borderRadius: 17, background: GOLD18, boxShadow: `0 0 18px ${GOLD18}`, opacity: r(k3 - 0.3, 0.4)}} />
                  <Label o={r(k3 + 1.2, 0.4)} x={1380} y={720} text={<K c={GOLD18}>一番長く</K>} size={52} />
                  <Svg>
                    <Fig t={t} x={960} y={900} s={1.6} color={HERC} female ph={3} />
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 329：食事の席で、好意を上手く隠す。やることは3つだけ ===== */}
          <Shot t={t} w={g.R1} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('329'), k = kw('329', 'やることは');
              return (
                <>
                  <Svg>
                    <Dinner t={t} x={640} y={640} s={1.1} />
                  </Svg>
                  <Label o={r(a, 0.4)} x={640} y={150} text={<>好意を<K c={GOLD18}>上手く隠す</K></>} size={56} />
                  <div style={{position: 'absolute', left: 1380, top: 260, transform: 'translateX(-50%)', opacity: r(k, 0.3)}}>
                    <CountUp t={t} a={k} to={3} unit="つだけ" size={180} dur={0.8} color={GOLD18} />
                  </div>
                  <div style={{position: 'absolute', left: 1380, top: 560, transform: 'translateX(-50%)', display: 'flex', gap: 24}}>
                    {[0, 1, 2].map((i) => <div key={i} style={{width: 90, height: 90, borderRadius: 45, border: `3px solid ${GOLD18}`, opacity: r(k + 0.4 + i * 0.15, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 48, color: GOLD18}}>{i + 1}</div>)}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 330：1つ目。「タイプです」「ずっと好きでした」はまだ口にしない（言葉に赤い線） ===== */}
          <Shot t={t} w={g.R2} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = S('330'), k1 = kw('330', '「タイプ'), k2 = kw('330', '「ずっと'), ng = kw('330', 'と直接的な');
              const st = r(ng, 0.5);
              return (
                <>
                  <Svg>
                    <CafeBG t={t} k={0.7} />
                    <Bust t={t} x={560} y={860} s={2.0} color={MANC} ph={1} />
                    {/* 口元を閉じるファスナー（顔は描かない：頭の横に） */}
                    <g opacity={st} transform="translate(660,690)">
                      <rect x={0} y={-6} width={130} height={12} rx={6} fill={GOLD18} />
                      {Array.from({length: 7}, (_, i) => <rect key={i} x={6 + i * 18} y={-14} width={8} height={28} fill={GOLD18} />)}
                      <rect x={130 * st - 10} y={-20} width={26} height={40} rx={6} fill="#fff1c8" />
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={1300} y={140} text={<><K c={GOLD18}>1つ目</K></>} size={56} />
                  {[['「タイプです」', k1, 300], ['「ずっと好きでした」', k2, 460]].map(([s, k, y], i) => (
                    <div key={i} style={{position: 'absolute', left: 1300, top: y as number, transform: 'translateX(-50%)', opacity: r(k as number, 0.4), whiteSpace: 'nowrap'}}>
                      <div style={{position: 'relative', fontFamily: SERIFB, fontSize: 60, color: C.ink, letterSpacing: 3}}>
                        {s as string}
                        <span style={{position: 'absolute', left: -10, top: '52%', height: 7, width: `${st * 104}%`, background: '#ff4d4d', boxShadow: '0 0 12px #ff4d4d'}} />
                      </div>
                    </div>
                  ))}
                  <Label o={r(ng + 0.5, 0.4)} x={1300} y={640} text={<>まだ<K>口にしない</K></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 331：2つ目。喋りすぎず、相手の話を落ち着いて聞く ===== */}
          <Shot t={t} w={g.R3} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('331'), k = kw('331', '相手の話を');
              const calm = r(k, 0.8);
              return (
                <>
                  <Svg>
                    <CafeBG t={t} />
                    <Bust t={t} x={720} y={760} s={1.8} color={MANC} ph={1} bow={0.25 + 0.25 * Math.sin(t * 2.2) * calm} />
                    <Bust t={t} x={1260} y={760} s={1.8} color={HERC} female ph={3} />
                    <CafeTable t={t} x={990} y={820} s={1.0} />
                    {/* 男の吹き出しは小さくなり、彼女の吹き出しが大きくなる */}
                    <g transform={`translate(640,${380}) scale(${lerp(1.2, 0.5, calm)})`} opacity={r(a, 0.4) * (1 - 0.5 * calm)}>
                      <rect x={-150} y={-70} width={300} height={140} rx={40} fill="rgba(26,32,58,0.92)" stroke="rgba(255,245,230,0.5)" strokeWidth={2} />
                      {[0, 1, 2].map((i) => <rect key={i} x={-110} y={-44 + i * 34} width={200 - i * 30} height={12} rx={6} fill="rgba(243,236,224,0.6)" />)}
                    </g>
                    <g transform={`translate(1320,${360}) scale(${lerp(0.4, 1.2, calm)})`} opacity={r(k, 0.4)}>
                      <rect x={-170} y={-80} width={340} height={160} rx={44} fill="rgba(60,30,50,0.92)" stroke="#ff8fb1" strokeWidth={3} />
                      {[0, 1, 2].map((i) => <rect key={i} x={-130} y={-50 + i * 38} width={(220 - i * 40) * (0.6 + 0.4 * Math.abs(Math.sin(t * 1.4 + i)))} height={14} rx={7} fill="rgba(255,179,193,0.85)" />)}
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={990} y={130} text={<><K c={GOLD18}>2つ目</K>　聞く余裕</>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 332：3つ目。盛り上がっている1時間半から2時間で「そろそろ出ましょうか」 ===== */}
          <Shot t={t} w={g.R4} enter="fade" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = S('332'), k = kw('332', '1時間半'), go = kw('332', '「そろそろ');
              const sweep = cl((t - k) / 1.8);
              const arc1 = lerp(0, 1.5 / 12, cl(sweep / 0.6)), arc2 = lerp(1.5 / 12, 2 / 12, cl((sweep - 0.6) / 0.4));
              return (
                <>
                  <Svg>
                    <CafeBG t={t} k={0.8} />
                    <Clock t={t} x={1420} y={420} r={190} hand={sweep > 0.6 ? arc2 * 12 % 1 : arc1 * 12 % 1} arc={[0, sweep > 0.6 ? arc2 : arc1]} />
                    <Bust t={t} x={560} y={800} s={1.8} color={HERC} female ph={3} />
                    <g transform={`translate(0,${-40 * r(go, 0.6)})`}><Bust t={t} x={920} y={800} s={1.8} color={MANC} ph={1} /></g>
                    <CafeTable t={t} x={740} y={860} s={0.9} />
                  </Svg>
                  <Label o={r(a, 0.4)} x={740} y={130} text={<><K c={GOLD18}>3つ目</K>　盛り上がっているうちに</>} size={48} />
                  <Label o={r(k, 0.4)} x={1420} y={650} text={<><K c={GOLD18}>1時間半</K>から<K c={GOLD18}>2時間</K></>} size={50} />
                  <Say x={920} y={300} p={r(go, 0.4)} lines={['「そろそろ出ましょうか」']} size={40} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 333：誘うときは分かりやすくボールを投げ、会えたら少し読めない距離感 ===== */}
          <Shot t={t} w={g.S1} enter="fade" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('333'), k2 = kw('333', 'いざ会えたら');
              const bp = cl((t - a - 0.8) / 1.0);
              const wob = Math.sin(t * 1.8);
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="#0e111c" />
                    <line x1={960} y1={160} x2={960} y2={860} stroke="rgba(243,236,224,0.2)" strokeWidth={3} />
                    {/* 左：まっすぐなボール */}
                    <Fig t={t} x={220} y={880} s={2.0} color={MANC} ph={1} reach={bp > 0 && bp < 0.4 ? 1 : 0.2} />
                    <Fig t={t} x={760} y={880} s={2.0} color={HERC} female ph={3} dir={-1} />
                    <Ball p={bp} ax={260} ay={600} bx={720} by={600} h={140} />
                    {bp >= 1 && <circle cx={720} cy={600} r={22} fill={GOLD18} style={{filter: `drop-shadow(0 0 14px ${GOLD18})`}} />}
                    {/* 右：薄い幕ごしの、読めない距離 */}
                    <g opacity={r(k2 - 0.3, 0.5)}>
                      <Bust t={t} x={1170} y={800} s={1.6} color={MANC} ph={1} />
                      <Bust t={t} x={1700} y={800} s={1.6} color={HERC} female ph={3} />
                      <rect x={1400 + wob * 30} y={300} width={90} height={560} rx={20} fill="rgba(243,236,224,0.08)" stroke="rgba(243,236,224,0.25)" strokeWidth={2} style={{filter: 'blur(2px)'}} />
                      <path d={`M1260,${580} L${1360 + wob * 30},580 M${1530 + wob * 30},580 L1620,580`} stroke={GOLD18} strokeWidth={4} strokeDasharray="10 8" />
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={490} y={200} text={<>「<K c={GOLD18}>あなたと行きたい</K>」</>} size={48} />
                  <Label o={r(k2, 0.4)} x={1440} y={200} text={<><K c={GOLD18}>少し読めない</K>距離感</>} size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 334：解散したあとも、彼女の頭からあなたが離れない（夜道を1人で帰る女性の考えの中に、男の影） ===== */}
          <Shot t={t} w={g.S2} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('334');
              return (
                <Svg>
                  <StreetBG t={t} dusk={0.1} />
                  <Fig t={t} x={lerp(700, 1100, cl((t - a) / 6))} y={880} s={2.4} color={HERC} female walk={1} ph={2.5} />
                  <g opacity={r(a + 0.8, 0.8)}>
                    <ellipse cx={lerp(840, 1240, cl((t - a) / 6))} cy={420} rx={170} ry={120} fill="rgba(26,32,58,0.8)" stroke="rgba(243,236,224,0.5)" strokeWidth={3} strokeDasharray="10 8" />
                    <Bust t={t} x={lerp(840, 1240, cl((t - a) / 6))} y={460} s={0.9} color={MANC} ph={1} />
                  </g>
                </Svg>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 光（玉砕・NG） */}
        <AbsoluteFill style={{background: 'rgba(255,200,200,1)', opacity: 0.12 * flash, pointerEvents: 'none'}} />

        {/* 年代のタブ（315〜320） */}
        <AgeTabs t={t} o={ageO} cur={ageCur} />

        {/* 334 の心拍ライン（テロップの上の帯。テロップで暗くしない） */}
        <PulsePair t={t} o={fadeWin(t, S('334') - 0.2, duration - 0.3, 0.6)} sync={keyv(t, [[S('334'), 0.45], [S('334') + 1.2, 0.85]], 2.0)} y={130} x={320} w={1300} amp={32} labels={false} />

        {/* 強調テロップ */}
        {TEL.map((x, i) => <Telop18 key={i} t={t} x={x} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={[...telops, ...HIDE]} quoteColor={GOLD18} />
      {/* パートの頭は黒から、最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.4), ramp(t, duration - 0.9, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu18B: React.FC<Body18BProps> = (p) => {
  useFonts();
  return <Body18B {...p} />;
};
