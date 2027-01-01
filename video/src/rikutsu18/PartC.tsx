// 恋と欲の化学 rikutsu-018「両想いなのに始まらない大人の男女」パートC（第4章〈4つの段階と損切りライン〉）。
// 台本 v5（社長確認済み・410 を追加した版）。文ごとの時間は episodes/rikutsu-018-mutual-feelings/video/partC_timeline.json。
// 軸：右の 4つの段階の階段（StageStairs）。402 で下から1段ずつ現れ（名前は「？」）、404・406・408・411（チャイム）で段の名前が灯る。
// 段の名前を語る行では階段が大きく寄り、左に2人の心拍ライン（PulsePair）が大きく出て、段階が進むたびに sync が上がる。
// 410「この雰囲気があるなら、実はもう両想い」で sync を大きく上げる（金色に揃うのはパートDの結びまで取っておく：0.92 未満で止める）。
// 各段階の場面：①向こうから小さなこと（好きな食べ物・趣味）を話題に出す ②代案の日程（来週の水曜）が返ってくる
// ③会計・駅までの歩くペースが落ち、沈黙でも解散しない ④日を改めて2回以上会う。
// 損切りラインの3つ：①2回連続で代案なし（チャット）②目を合わせない・連絡が遅い（職場）③「みんなで」のあと話しかけてこない（複数人の席）。
// 絵はすべて SVG/HTML の自作。人影は顔なし。数字は台本にあるものだけ（2人・4つ・1回・2回・3回・3つ・半年・1年）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SANS, SERIFB, cl, ramp, fadeWin, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  MAN, WOMAN, OTHER, out3, Shot, Fig, Bust, Heart, Tag, Say, Bubble, Phone, ChapterCard, useBokeh,
} from '../rikutsu10/Kit10';
import {PulsePair, StageStairs, Telop18, T18, t18win, keyv, win, mix12, HIM, HER, GOLD18, KEYC18, COLD18} from './Kit18';

export type Body18CProps = {duration: number; lines: Line[]; subs: Sub[]};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const RED = '#ff4d4d';
const GROUND = '#070b16';

// ---------- 小さな部品 ----------
/** ラーメンの丼（好きな食べ物） */
const Ramen: React.FC<{x: number; y: number; s?: number; t: number; o?: number}> = ({x, y, s = 1, t, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-18 + i * 18},-30 q${6 * Math.sin(t * 3 + i)},-12 0,-24 q${-6 * Math.sin(t * 3 + i)},-12 0,-24`} fill="none" stroke={C.ink} strokeWidth={3} opacity={0.5} />
    ))}
    <path d="M-54,-18 L54,-18 Q50,32 0,36 Q-50,32 -54,-18 Z" fill="#b8402c" stroke={C.goldHi} strokeWidth={3} />
    <path d="M-40,-18 Q-20,-32 0,-20 Q20,-32 40,-18" fill="none" stroke="#ffe3a0" strokeWidth={4} />
    <line x1={16} y1={-62} x2={46} y2={-22} stroke="#e9dcc0" strokeWidth={4} strokeLinecap="round" />
    <line x1={28} y1={-64} x2={56} y2={-26} stroke="#e9dcc0" strokeWidth={4} strokeLinecap="round" />
  </g>
);
/** カメラ（趣味） */
const Camera: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-20} y={-42} width={32} height={16} rx={4} fill="#2a3150" stroke={C.ink} strokeWidth={3} />
    <rect x={-48} y={-30} width={96} height={64} rx={10} fill="#2a3150" stroke={C.ink} strokeWidth={3} />
    <circle cy={2} r={20} fill="#0d1226" stroke={HIM} strokeWidth={4} />
    <circle cx={32} cy={-18} r={4} fill={C.goldHi} />
  </g>
);
/** めくれていく日めくりカレンダー（何週間もあと）。p：0〜1 */
const FlipCal: React.FC<{x: number; y: number; p: number; s?: number; o?: number}> = ({x, y, p, s = 1, o = 1}) => {
  const n = 5, k = cl(p) * n, i = Math.min(n - 1, Math.floor(k)), f = k - i;
  const page = (key: number, sy: number, op: number) => (
    <g key={key} transform={`translate(0,-60) scale(1,${sy}) translate(0,60)`} opacity={op}>
      <rect x={-90} y={-60} width={180} height={150} rx={10} fill="#e9e1cf" stroke="rgba(0,0,0,0.3)" strokeWidth={2} />
      <rect x={-90} y={-60} width={180} height={32} rx={10} fill={KEYC18} />
      {Array.from({length: 12}).map((_, j) => <rect key={j} x={-74 + (j % 4) * 40} y={-16 + Math.floor(j / 4) * 32} width={28} height={22} rx={3} fill="#6d6555" opacity={0.35} />)}
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {page(0, 1, 1)}
      {p < 1 && page(1, 1 - f, 1 - f * 0.6)}
    </g>
  );
};
/** 砂時計（確信を待つ時間）。p：上の砂が落ちた割合 */
const Hourglass: React.FC<{x: number; y: number; s?: number; p: number; o?: number; rot?: number}> = ({x, y, s = 1, p, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-48} y={-72} width={96} height={10} rx={4} fill={C.gold} />
    <rect x={-48} y={62} width={96} height={10} rx={4} fill={C.gold} />
    <path d="M-38,-62 L38,-62 L6,0 L38,62 L-38,62 L-6,0 Z" fill="rgba(255,255,255,0.06)" stroke={C.goldHi} strokeWidth={3} />
    <path d={`M${-30 * (1 - p)},${-50 + 46 * p} L${30 * (1 - p)},${-50 + 46 * p} L0,-4 Z`} fill={GOLD18} opacity={0.9} />
    <path d={`M${-34 * p},62 L${34 * p},62 L0,${62 - 40 * p} Z`} fill={GOLD18} opacity={0.9} />
    <line x1={0} y1={-4} x2={0} y2={60} stroke={GOLD18} strokeWidth={2} opacity={p < 1 ? 0.8 : 0} />
  </g>
);
/** 時計（針が速く回る＝待たされる時間） */
const Clock: React.FC<{x: number; y: number; s?: number; t: number; o?: number; spin?: number}> = ({x, y, s = 1, t, o = 1, spin = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <circle r={56} fill="rgba(10,14,28,0.85)" stroke={COLD18} strokeWidth={5} />
    {[0, 1, 2, 3].map((k) => <line key={k} x1={0} y1={-48} x2={0} y2={-38} stroke={COLD18} strokeWidth={4} transform={`rotate(${k * 90})`} />)}
    <line x1={0} y1={0} x2={0} y2={-26} stroke={C.ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 60 * spin})`} />
    <line x1={0} y1={0} x2={0} y2={-42} stroke={C.ink} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t * 720 * spin})`} />
    <circle r={5} fill={C.ink} />
  </g>
);
/** 夜の通り：会計を済ませる店（左）・街灯（中央）・駅（右）。lamp：街灯の暖かさ 0〜1 */
const Street: React.FC<{t: number; lamp: number; shopX?: number; lampX?: number; stX?: number}> = ({t, lamp, shopX = 60, lampX = 720, stX = 1020}) => {
  const lc = mix12('#9fb7d6', '#ffc98a', lamp);
  return (
    <g>
      {[[shopX + 300, 600, 140], [stX - 220, 560, 160], [stX + 430, 520, 200]].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height={880 - y} fill="#0b1122" opacity={0.9} />
      ))}
      <circle cx={560} cy={250} r={40} fill="#f3ece0" opacity={0.7} style={{filter: 'drop-shadow(0 0 26px rgba(243,236,224,0.6))'}} />
      <rect x={-400} y={880} width={2720} height={500} fill={GROUND} />
      <line x1={-400} y1={880} x2={2320} y2={880} stroke="rgba(243,236,224,0.22)" strokeWidth={2} />
      {/* 店 */}
      <rect x={shopX} y={560} width={280} height={320} fill="#151a2c" stroke="rgba(243,236,224,0.3)" strokeWidth={2} />
      <rect x={shopX - 16} y={540} width={312} height={30} rx={4} fill="#3a2a22" />
      <rect x={shopX + 80} y={660} width={120} height={220} fill="#ffcf8a" opacity={0.3 + 0.04 * Math.sin(t * 2)} />
      <ellipse cx={shopX + 140} cy={884} rx={120} ry={14} fill="#ffcf8a" opacity={0.18} />
      {/* 街灯 */}
      <path d={`M${lampX - 40},330 L${lampX - 300},880 L${lampX + 300},880 L${lampX + 40},330 Z`} fill={lc} opacity={0.08 + 0.08 * lamp + 0.02 * Math.sin(t * 2.1)} style={{filter: 'blur(14px)'}} />
      <ellipse cx={lampX} cy={884} rx={300} ry={34} fill={lc} opacity={0.12 + 0.12 * lamp} />
      <rect x={lampX - 6} y={330} width={12} height={550} fill="#1d2338" />
      <path d={`M${lampX - 40},330 L${lampX + 40},330 L${lampX + 20},300 L${lampX - 20},300 Z`} fill="#2a3150" />
      <circle cx={lampX} cy={334} r={15} fill={lc} style={{filter: `drop-shadow(0 0 26px ${lc})`}} />
      {/* 駅 */}
      <rect x={stX} y={540} width={400} height={340} fill="#121830" stroke="rgba(243,236,224,0.3)" strokeWidth={2} />
      <rect x={stX + 40} y={640} width={320} height={240} fill="#9fd4ff" opacity={0.1} />
      <rect x={stX + 120} y={566} width={160} height={58} rx={8} fill="#1d2a50" stroke={HIM} strokeWidth={3} />
      <text x={stX + 200} y={609} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink} letterSpacing={6}>駅</text>
    </g>
  );
};
/** 足あと（歩幅の間隔 gap で、歩くペースが見える） */
const Steps: React.FC<{x0: number; x1: number; y: number; gap: number; col: string; o?: number}> = ({x0, x1, y, gap, col, o = 1}) => {
  const n = Math.max(0, Math.floor((x1 - x0) / gap));
  return (
    <g opacity={o}>
      {Array.from({length: n}).map((_, i) => <ellipse key={i} cx={x0 + i * gap} cy={y + (i % 2 ? 8 : -8)} rx={12} ry={6} fill={col} opacity={0.35 + 0.5 * (i / Math.max(1, n))} />)}
    </g>
  );
};
/** 3つの損切りラインのカード（上に並べる） */
const LOSS = ['2回連続で代案が出なかった', 'はっきり距離を置かれた', '向こうから一切話しかけてこなかった'];
const LossCard: React.FC<{x: number; y: number; n: number; p: number; label: number; on: number; t: number}> = ({x, y, n, p, label, on, t}) => {
  if (p <= 0) return null;
  const col = mix12('#7d859c', RED, on);
  return (
    <div style={{position: 'absolute', left: x - 290, top: y, width: 580, height: 128, borderRadius: 16, border: `3px solid ${col}`, background: on > 0.5 ? 'rgba(80,16,24,0.85)' : 'rgba(14,18,34,0.88)',
      boxShadow: on > 0.05 ? `0 0 ${18 + 10 * Math.sin(t * 5)}px rgba(255,77,77,${0.5 * on})` : 'none', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box',
      opacity: cl(p * 1.6), transform: `translateY(${(1 - out3(p)) * -40}px)`}}>
      <div style={{flex: '0 0 auto', width: 66, height: 66, borderRadius: 33, background: col, color: '#10131f', fontFamily: SANS, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      <div style={{fontFamily: SERIFB, fontSize: Math.min(31, 430 / LOSS[n - 1].length), color: C.ink, letterSpacing: 1, whiteSpace: 'nowrap', opacity: label, lineHeight: 1.3}}>{label > 0 ? LOSS[n - 1] : ''}</div>
      {label <= 0 && <div style={{fontFamily: SERIFB, fontSize: 40, color: 'rgba(255,255,255,0.4)'}}>？</div>}
    </div>
  );
};
/** 日を改めて会った回のカード（第4段階） */
const DateCard: React.FC<{t: number; x: number; y: number; p: number; n: string; gold: number; gray: number; ph: number; tag?: string; tagO?: number}> = ({t, x, y, p, n, gold, gray, ph, tag, tagO = 0}) => {
  if (p <= 0) return null;
  const col = gold > 0.01 ? mix12('#8b93ab', GOLD18, gold) : '#8b93ab';
  return (
    <div style={{position: 'absolute', left: x - 150, top: y, width: 300, height: 380, borderRadius: 18, border: `3px solid ${col}`, background: `rgba(14,18,34,${0.9})`,
      boxShadow: gold > 0.05 ? `0 0 ${24 * gold}px rgba(255,210,122,0.55)` : 'none', opacity: cl(p * 1.6) * (1 - 0.45 * gray), transform: `translateY(${(1 - out3(p)) * 50}px) scale(${1 + 0.04 * gold})`, overflow: 'hidden'}}>
      <svg width={300} height={250} style={{position: 'absolute', left: 0, top: 10}}>
        <ellipse cx={150} cy={90} rx={110} ry={70} fill={col} opacity={0.12} style={{filter: 'blur(14px)'}} />
        <Bust t={t} x={82} y={150} s={0.62} color={mix12(MAN, '#7d859c', gray)} ph={ph} />
        <Bust t={t} x={218} y={150} s={0.62} color={mix12(WOMAN, '#7d859c', gray)} female ph={ph + 1.3} />
        <rect x={30} y={196} width={240} height={14} rx={4} fill="#3a2a22" />
        {gold > 0.3 && <Heart x={150} y={66 - 6 * Math.sin(t * 3 + ph)} s={0.8 * gold} color={HER} o={gold} />}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: SERIFB, fontSize: 64, color: col, letterSpacing: 4}}>{n}</div>
      {tag && tagO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: '#c9cfdd', opacity: tagO, letterSpacing: 2}}>{tag}</div>}
    </div>
  );
};

// ---------- 本体 ----------
const Body18C: React.FC<Body18CProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const kw = (id: string, k: string, endOf = false) => {
    const l = L(id), j = Math.max(0, l.text.indexOf(k));
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };
  /** 字幕の区切りの頭の時刻（文中の語ではなく、字幕の切れ目に合わせたいとき） */
  const subAt = (head: string) => (subs.find((s) => s.text.startsWith(head)) ?? subs[0]).start;
  const K = (id: string, k: string, pre = 0.2, d = 0.45) => ramp(t, kw(id, k) - pre, kw(id, k) - pre + d);
  const bokeh = useBokeh(1803, 20);

  // ===== 強調テロップ（key は halo だけ。fx は pulse・sync・door・ecg・thread を各1回） =====
  const TEL: T18[] = [
    {a: subAt('これは「あなたと会いたい」') + 0.02, b: E('407') + 0.35, fx: 'pulse', key: 'halo', size: 100, rows: [[['これは「あなたと会いたい」という', false]], [['明確な行動', true], ['です', false]]]},
    {a: S('410') - 0.03, b: E('410') + 0.35, fx: 'sync', key: 'halo', size: 100, rows: [[['帰り際にこの雰囲気があるなら', false]], [['2人は実はもう', false], ['両想い', true], ['です', false]]]},
    {a: S('414') - 0.05, b: E('414') + 0.35, fx: 'door', key: 'halo', size: 100, rows: [[['第4段階まで来ているなら', false]], [['あなたの', false], ['読みすぎ', true], ['ではありません', false]]]},
    {a: S('417') - 0.05, b: E('417') + 0.35, fx: 'ecg', key: 'halo', size: 88, rows: [[['一方で「ここを超えたら潔く撤退する」', false]], [['という', false], ['損切りライン', true], ['も決めておきます', false]]]},
    {a: subAt('その潔さが') + 0.02, b: E('423') + 0.4, fx: 'thread', key: 'halo', size: 100, rows: [[['その', false], ['潔さ', true], ['が', false]], [['次の良い出会いを引き寄せます', false]]]},
  ];
  // 画面の吹き出しに同じ言葉だけが出ている字幕は出さない（社長 2026-12-13）
  const HIDE: TelopWin[] = [
    {a: subAt('「来週の水曜なら') + 0.02, b: subAt('と向こうから代案') - 0.02, text: ''},
    {a: subAt('「一緒にいると') + 0.02, b: subAt('はっきり言葉にして') - 0.02, text: ''},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const endFade = 1 - ramp(t, duration - 0.5, duration);

  // ===== 2人の心拍の揃い方（段階が進むたびに上がる。金色＝0.92 以上はパートDの結びに取っておく） =====
  const sync = keyv(t, [
    [0, 0.12], [S('404') + 0.15, 0.25], [S('406') + 0.15, 0.4], [S('408') + 0.15, 0.52], [kw('409', '歩くペース'), 0.6],
    [kw('410', '実はもう'), 0.86], [S('411') + 0.15, 0.9], [S('416') + 0.2, 0.45], [subAt('次の段階に進めば'), 0.6],
  ]);

  // ===== 階段：段の名前を語る行と判定の行では大きく、場面の間は右に小さく =====
  const bigWins: [number, number][] = [[S('402') - 0.3, S('405') + 0.15], [S('406') - 0.3, S('407') + 0.15], [S('408') - 0.3, S('409') + 0.15], [S('411') - 0.3, S('412') + 0.15], [S('413') - 0.3, S('415') + 0.2], [S('416') - 0.3, E('416') + 0.35]];
  const bigK = Math.max(0, ...bigWins.map(([a, b]) => win(t, a, b, 0.45)));
  const SX = lerp(1530, 1150, bigK), SY = lerp(740, 760, bigK), SS = lerp(0.82, 1.2, bigK);
  const stepL = (i: number) => SX - (3 - i) * 46 * SS, stepT = (i: number) => SY - i * 120 * SS, stepH = 106 * SS;
  const stairO = Math.max(win(t, S('402') - 0.1, S('415') + 0.2), win(t, S('416') - 0.3, E('416') + 0.35)) * (1 - dim * 0.5);
  const third = kw('416', '第3段階');
  const cur = t < S('404') ? 0 : t < S('406') ? 1 : t < S('408') ? 2 : t < S('411') ? 3 : t < S('413') ? 4 : t < S('416') ? 0 : t < third ? 2 : 3;
  const shown = t < S('404') ? 0 : t < S('406') ? 1 : t < S('408') ? 2 : t < S('411') ? 3 : 4;
  const done = t < S('406') ? 0 : t < S('408') ? 1 : t < S('411') ? 2 : t < S('413') ? 3 : t < S('416') ? 4 : cur - 1;
  const rev = ramp(t, S('402') + 0.3, S('402') + 2.4);
  const stairBottom = SY + stepH + 12, stairTop = stepT(3) - 16;
  const clipTop = lerp(stairBottom, stairTop, rev);

  // ===== 心拍ライン：段の名前の行は左に大きく、場面の間は上に細く =====
  const pWins: [number, number][] = [[S('402') - 0.3, S('405') + 0.15], [S('406') - 0.3, S('407') + 0.15], [S('408') - 0.3, S('409') + 0.15], [S('411') - 0.3, S('412') + 0.15], [S('413') - 0.3, S('415') + 0.2]];
  const pk = Math.max(0, ...pWins.map(([a, b]) => win(t, a, b, 0.45)));
  const in410 = win(t, S('410') - 0.3, E('410') + 0.4);
  const pulseO = win(t, S('402') - 0.2, E('416') + 0.3) * Math.max(1 - dim, in410);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 4200} warm={0.25 + 0.5 * sync} />
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.5}}>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.3 + b.ph) * 30} cy={b.y + Math.cos(t * 0.25 + b.ph) * 20} r={b.s} fill={i % 3 ? mix12(COLD18, HER, sync) : C.goldHi} opacity={0.05 + 0.04 * Math.sin(t + b.ph)} style={{filter: 'blur(8px)'}} />)}
          </svg>

          {/* ===== c4：第4章の扉 ===== */}
          <ChapterCard t={t} a={0.05} b={E('c4') + 0.3} no="第4章" num="04" title={['両想いになる2人が必ず通る', '4つの段階と、損切りライン']} size={72} color={GOLD18} />

          {/* ===== 401：どこまで来たら告白していいのか（霧の向こうの「告白」の門。「答えを出します」で霧が晴れる） ===== */}
          <Shot t={t} w={[S('401') - 0.15, S('402') + 0.1]} enter="blur" exit="fade" cam={[1.02, 1.1, 0, -30, 0, -20]}>
            {(() => {
              const walk = ramp(t, S('401'), S('401') + 4);
              const clear = ramp(t, kw('401', 'の答えを出します'), E('401'));
              const mx = 360 + 220 * walk;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M200,900 L1720,900 L1120,560 L980,560 Z" fill="#0d1428" />
                    <path d="M600,900 L1050,560 L1060,560 L760,900 Z" fill="rgba(243,236,224,0.08)" />
                    {/* 告白の門 */}
                    <g transform="translate(1050,560)" opacity={0.35 + 0.65 * clear}>
                      <ellipse cx={0} cy={-120} rx={170} ry={150} fill={GOLD18} opacity={0.12 + 0.2 * clear} style={{filter: 'blur(26px)'}} />
                      <rect x={-90} y={-240} width={20} height={240} fill={C.gold} />
                      <rect x={70} y={-240} width={20} height={240} fill={C.gold} />
                      <rect x={-120} y={-262} width={240} height={26} rx={6} fill={C.goldHi} />
                    </g>
                    {/* 霧 */}
                    {[0, 1, 2, 3, 4].map((i) => (
                      <ellipse key={i} cx={760 + i * 150 + Math.sin(t * 0.5 + i) * 40 + clear * (i % 2 ? 500 : -500)} cy={520 + (i % 3) * 50} rx={260} ry={70} fill="#c8d4ea" opacity={0.16 * (1 - clear)} style={{filter: 'blur(18px)'}} />
                    ))}
                    <Fig t={t} x={mx} y={900} s={1.8} color={MAN} walk={walk < 1 ? 1 : 0} ph={0.4} droop={0.4 * (1 - clear)} />
                    {[0, 1, 2].map((i) => {
                      const ph = (t * 0.5 + i / 3) % 1;
                      return <text key={i} x={mx + 60 + i * 50} y={520 - ph * 120} fontFamily={SERIFB} fontSize={54} fill={C.ink} opacity={(1 - ph) * 0.7 * (1 - clear)}>？</text>;
                    })}
                  </svg>
                  <Tag x={1050} y={210} o={P('401', 0.6)} text="告白" color={C.goldHi} size={52} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 402〜404：4つの段階の階段が下から現れる。2人が階段のふもとへ歩いてくる。403 は「今どこ？」の印が段をたどる ===== */}
          <Shot t={t} w={[S('402') - 0.25, S('405') + 0.05]} enter="rise" exit="whipL" cam={[1, 1.03]}>
            {(() => {
              const w = ramp(t, S('402'), S('402') + 3.2);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <line x1={0} y1={1008} x2={1280} y2={1008} stroke="rgba(243,236,224,0.2)" strokeWidth={2} />
                  <Fig t={t} x={140 + 360 * w} y={1008} s={1.25} color={MAN} walk={w < 1 ? 1 : 0} ph={0.2} />
                  <Fig t={t} x={40 + 360 * w} y={1008} s={1.18} color={WOMAN} female walk={w < 1 ? 1 : 0} ph={1.1} />
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 405a：第1段階「覚えている」。前に話した小さなこと（好きな食べ物・趣味）→ 何週間もあと → 向こうから話題に出す ===== */}
          <Shot t={t} w={[S('405') - 0.1, subAt('出してくるなら') + 0.1]} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, -20, 0, -10]}>
            {(() => {
              const past = P('405', 0.1, 0.5);
              const old = ramp(t, subAt('何週間も') - 0.5, subAt('何週間も'));
              const cal = ramp(t, subAt('何週間も'), subAt('何週間も') + 1.8);
              const her = ramp(t, subAt('何週間も') + 1.4, subAt('何週間も') + 1.9);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={640} cy={640} rx={560} ry={260} fill="#ffcf8a" opacity={0.06} style={{filter: 'blur(30px)'}} />
                    <Bust t={t} x={340} y={700} s={1.5} color={MAN} ph={0.3} />
                    <Bust t={t} x={940} y={700} s={1.5} color={WOMAN} female ph={1.4} bow={-0.1 * her} />
                    <rect x={160} y={800} width={960} height={26} rx={8} fill="#3a2a22" stroke="rgba(217,179,106,0.3)" strokeWidth={2} />
                    <rect x={560} y={760} width={70} height={40} rx={6} fill="#e9dcc0" opacity={0.8} />
                    {/* あなたが前に話した小さなこと（色あせて過去になる） */}
                    <g opacity={past * (1 - 0.55 * old)} style={{filter: old > 0 ? `grayscale(${old}) sepia(${0.6 * old})` : undefined}}>
                      <ellipse cx={340} cy={380} rx={190} ry={110} fill="rgba(26,32,58,0.92)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} strokeDasharray={old > 0.5 ? '10 8' : undefined} />
                      <path d="M320,486 L346,520 L362,484 Z" fill="rgba(26,32,58,0.92)" />
                      <Ramen x={270} y={400} s={0.9} t={t} />
                      <Camera x={420} y={392} s={0.85} o={ramp(t, subAt('一度こぼした'), subAt('一度こぼした') + 0.4)} />
                    </g>
                    {/* 何週間もあと */}
                    <FlipCal x={640} y={360} p={cal} o={ramp(t, subAt('何週間も') - 0.2, subAt('何週間も') + 0.2) * (1 - 0.6 * her)} s={0.9} />
                    {/* 向こうから話題に出してくる */}
                    <g opacity={her} transform={`translate(940,${380 - 14 * her})`}>
                      <ellipse cx={0} cy={0} rx={180} ry={110} fill="rgba(60,40,20,0.9)" stroke={GOLD18} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${14 + 6 * Math.sin(t * 5)}px ${GOLD18})`}} />
                      <path d="M-20,106 L0,140 L20,104 Z" fill="rgba(60,40,20,0.9)" />
                      <Ramen x={-50} y={20} s={0.9} t={t} />
                      <text x={70} y={36} textAnchor="middle" fontFamily={SERIFB} fontSize={90} fill={GOLD18}>！</text>
                    </g>
                  </svg>
                  <Tag x={340} y={212} o={past * (1 - old)} text="あなたが前に話した小さなこと" color={HIM} size={34} w={620} />
                  <Tag x={940} y={212} o={her} text="向こうから" color={GOLD18} size={38} w={340} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 405b：会っていない時間にも、あなたのことを思い出している（夜、ひとりの部屋で） ===== */}
          <Shot t={t} w={[subAt('出してくるなら') - 0.1, S('406') + 0.05]} enter="fade" exit="zoomOut" cam={[1.04, 1.12, 0, -40, 0, -30]}>
            {(() => {
              const th = ramp(t, subAt('ことを思い出して') - 0.6, subAt('ことを思い出して'));
              const hp = K('405', '証拠', 0.3, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 窓と月 */}
                    <rect x={160} y={260} width={300} height={360} rx={8} fill="#0d1636" stroke="rgba(243,236,224,0.35)" strokeWidth={4} />
                    <line x1={310} y1={260} x2={310} y2={620} stroke="rgba(243,236,224,0.35)" strokeWidth={4} />
                    <circle cx={390} cy={340} r={34} fill="#f3ece0" opacity={0.8} style={{filter: 'drop-shadow(0 0 20px rgba(243,236,224,0.6))'}} />
                    <rect x={-200} y={900} width={2320} height={500} fill={GROUND} />
                    {/* ソファと女性 */}
                    <Bust t={t} x={720} y={720} s={1.55} color={WOMAN} female ph={0.6} bow={0.25} />
                    <rect x={480} y={780} width={480} height={120} rx={30} fill="#4a2f3a" />
                    <rect x={440} y={740} width={60} height={160} rx={24} fill="#5a3846" />
                    <rect x={940} y={740} width={60} height={160} rx={24} fill="#5a3846" />
                    <rect x={760} y={770} width={50} height={84} rx={8} fill="#1a2140" stroke={C.ink} strokeWidth={3} />
                    <ellipse cx={785} cy={760} rx={110} ry={60} fill={HIM} opacity={0.12 + 0.04 * Math.sin(t * 3)} style={{filter: 'blur(16px)'}} />
                    {/* 思い浮かべている：あなたの影と、あの話 */}
                    <g opacity={th}>
                      {[0, 1].map((i) => <circle key={i} cx={860 + i * 50} cy={560 - i * 50} r={10 + i * 6} fill="none" stroke="rgba(255,245,230,0.7)" strokeWidth={3} strokeDasharray="6 5" />)}
                      <ellipse cx={1120} cy={380} rx={230} ry={140} fill="rgba(26,32,58,0.92)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} strokeDasharray="10 8" />
                      <Bust t={t} x={1050} y={410} s={0.8} color={MAN} ph={0.2} />
                      <Ramen x={1200} y={400} s={0.75} t={t} />
                    </g>
                    {hp > 0 && <Heart x={720} y={500 - 30 * hp} s={1.6 * out3(hp)} color={HER} o={hp} />}
                  </svg>
                  <Tag x={720} y={212} o={P('405', 0, 0.01) * ramp(t, subAt('出してくるなら') + 0.4, subAt('出してくるなら') + 0.9)} text="会っていない時間にも" color={HER} size={38} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 407：第2段階「乗ってくる」。2人きりの誘い →「その日はちょっと」→「来週の水曜なら空いてます」 ===== */}
          <Shot t={t} w={[S('407') - 0.1, E('407') + 0.3]} enter="flip" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const inv = P('407', 0.1, 0.4), inv2 = P('407', 0.7, 0.4);
              const no = ramp(t, subAt('都合が悪い'), subAt('都合が悪い') + 0.35);
              const alt = ramp(t, subAt('「来週の水曜なら'), subAt('「来週の水曜なら') + 0.4);
              const circ = ramp(t, subAt('と向こうから代案'), subAt('と向こうから代案') + 0.7);
              const days = ['月', '火', '水', '木', '金', '土', '日'];
              return (
                <>
                  <Phone x={560} y={170} w={520} h={820}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.dim, letterSpacing: 3}}>彼女</div>
                    <Bubble x={500} y={130} p={inv} text="この前話してた店" me size={32} w={460} read={inv} />
                    <Bubble x={500} y={210} p={inv2} text="今度2人で行きませんか？" me size={32} w={460} read={inv2} />
                    <Bubble x={20} y={330} p={no} text="その日はちょっと…" size={32} w={440} />
                    {alt > 0 && (
                      <div style={{position: 'absolute', left: 20, top: 420, opacity: cl(alt * 1.5), transform: `translateY(${(1 - alt) * 26}px) scale(${0.85 + 0.15 * alt})`, transformOrigin: 'left bottom'}}>
                        <span style={{display: 'inline-block', fontFamily: SANS, fontSize: 34, lineHeight: 1.35, padding: '16px 24px', borderRadius: 26, whiteSpace: 'nowrap', background: '#3a2c1a', color: C.ink,
                          border: `3px solid ${GOLD18}`, boxShadow: `0 0 ${20 + 8 * Math.sin(t * 5)}px rgba(255,210,122,0.6)`}}>来週の水曜なら空いてます</span>
                      </div>
                    )}
                  </Phone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={ramp(t, subAt('「来週の水曜なら') + 0.3, subAt('「来週の水曜なら') + 0.8)} transform="translate(1000,470)">
                      <rect x={-20} y={-80} width={420} height={190} rx={14} fill="rgba(14,18,34,0.9)" stroke="rgba(243,236,224,0.4)" strokeWidth={2} />
                      <text x={190} y={-38} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.dim} letterSpacing={4}>来週</text>
                      {days.map((d, i) => (
                        <g key={i} transform={`translate(${14 + i * 56},20)`}>
                          <rect x={0} y={0} width={46} height={56} rx={6} fill={i === 2 ? `rgba(255,210,122,${0.25 * circ})` : 'rgba(255,255,255,0.05)'} />
                          <text x={23} y={40} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={i === 2 ? mix12('#f3ece0', GOLD18, circ) : C.dim}>{d}</text>
                        </g>
                      ))}
                      <circle cx={14 + 2 * 56 + 23} cy={48} r={44} fill="none" stroke={GOLD18} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circ} style={{filter: `drop-shadow(0 0 8px ${GOLD18})`}} transform={`rotate(-90,${14 + 2 * 56 + 23},48)`} />
                    </g>
                  </svg>
                  <Tag x={1190} y={300} o={circ} text="代案の日程" color={GOLD18} size={36} w={340} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 409a：第3段階「名残惜しむ」。会話中の笑顔は愛想で作れる →「そろそろ出ようか」で本音が出る ===== */}
          <Shot t={t} w={[S('409') - 0.1, subAt('ただの付き合い') + 0.1]} enter="whipR" exit="fade" cam={[1.02, 1.08, 0, -20]}>
            {(() => {
              const mask = P('409', 0.1, 0.5);
              const say = ramp(t, subAt('本音が出るのは'), subAt('本音が出るのは') + 0.35);
              const drop = ramp(t, subAt('と切り出した瞬間'), subAt('と切り出した瞬間') + 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={640} cy={640} rx={560} ry={260} fill="#ffcf8a" opacity={0.06} style={{filter: 'blur(30px)'}} />
                    <Bust t={t} x={360} y={700} s={1.5} color={MAN} ph={0.3} />
                    <Bust t={t} x={920} y={700} s={1.5} color={WOMAN} female ph={1.4} />
                    <rect x={160} y={800} width={960} height={26} rx={8} fill="#3a2a22" stroke="rgba(217,179,106,0.3)" strokeWidth={2} />
                    {/* 愛想の笑顔（棒つきの笑顔の面）。切り出した瞬間に落ちる */}
                    <g opacity={mask * (1 - drop)} transform={`translate(${920 + 90},${560 + drop * 260}) rotate(${drop * 50})`}>
                      <rect x={-5} y={10} width={10} height={140} fill="#8a6a44" />
                      <circle r={62} fill="#f3e6c8" stroke={C.goldHi} strokeWidth={3} />
                      <path d="M-30,10 Q0,40 30,10" fill="none" stroke="#3a2a22" strokeWidth={6} strokeLinecap="round" />
                      <path d="M-28,-14 Q-18,-24 -8,-14 M8,-14 Q18,-24 28,-14" fill="none" stroke="#3a2a22" strokeWidth={5} strokeLinecap="round" />
                    </g>
                    {/* 本音（胸のあたりの光） */}
                    <circle cx={920} cy={740} r={40 + 20 * drop} fill={HER} opacity={0.3 * drop + 0.1 * drop * Math.sin(t * 5)} style={{filter: 'blur(18px)'}} />
                  </svg>
                  <Tag x={1010} y={300} o={mask * (1 - drop)} text="愛想" color={C.dim} size={36} w={220} />
                  <Say x={430} y={300} p={say} lines={['そろそろ出ようか']} size={42} />
                  <Tag x={920} y={260} o={drop} text="本音が出る" color={HER} size={40} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 409b〜410：夜の通り。ただの付き合いなら秒で帰る（影）／両想いは会計や駅までの歩くペースが落ち、沈黙でも解散しない ===== */}
          <Shot t={t} w={[subAt('ただの付き合い') - 0.1, S('411') + 0.05]} enter="fade" exit="whipL" cam={[1.0, 1.08, 0, -30, 0, -20]}>
            {(() => {
              const g0 = subAt('ただの付き合い'), g1 = subAt('両想いの相手は');
              const ghost = win(t, g0 - 0.1, g1 + 0.2, 0.25);
              const gx = 420 + 1000 * ramp(t, g0 + 0.2, g1);
              const wk = ramp(t, g1, subAt('会話が途切れて') + 0.2);
              const mx = 300 + 360 * out3(wk);
              const still = t > subAt('会話が途切れて') + 0.2;
              const lamp = cl(0.3 + 0.7 * ramp(t, subAt('会話が途切れて'), E('410')));
              const dots = ramp(t, subAt('会話が途切れて') + 0.4, subAt('会話が途切れて') + 0.9);
              const face = ramp(t, subAt('急いで解散'), subAt('急いで解散') + 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Street t={t} lamp={lamp} />
                    {/* 影：ただの付き合い（さっと駅へ） */}
                    <g opacity={ghost * 0.55}>
                      <Fig t={t} x={360} y={880} s={1.45} color="#7d859c" ph={0.3} />
                      <Fig t={t} x={gx} y={880} s={1.38} color="#7d859c" female walk={1} ph={1.2} />
                      <Steps x0={440} x1={gx - 40} y={900} gap={130} col="#7d859c" />
                    </g>
                    {/* 本物：歩くペースが落ちる 2人 */}
                    <g opacity={ramp(t, g1 - 0.2, g1 + 0.3)}>
                      <Steps x0={300} x1={mx - 30} y={902} gap={46} col={HER} />
                      <Fig t={t} x={mx} y={880} s={1.5} color={MAN} walk={still ? 0 : 0.6} ph={0.4} dir={still && face > 0.5 ? 1 : 1} />
                      <Fig t={t} x={mx + 110} y={880} s={1.42} color={WOMAN} female walk={still ? 0 : 0.6} ph={1.5} dir={face > 0.5 ? -1 : 1} />
                      {still && <Heart x={mx + 55} y={560 - 10 * Math.sin(t * 2.4)} s={1.2 * ramp(t, kw('410', '実はもう') - 0.2, kw('410', '実はもう') + 0.4)} color={HER} o={ramp(t, kw('410', '実はもう') - 0.2, kw('410', '実はもう') + 0.4)} />}
                    </g>
                  </svg>
                  <Tag x={200} y={470} o={ramp(t, g1, g1 + 0.4)} text="会計" color={C.goldHi} size={34} w={200} />
                  <Tag x={1100} y={300} o={ghost} text="ただの付き合い" color="#9aa2b8" size={34} w={360} />
                  <Say x={mx + 55} y={330} p={dots * (1 - ramp(t, S('410') - 0.3, S('410')))} lines={['……']} size={44} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 412：第4段階「また会う」。日を改めて会った回のカード（1回は社交辞令でも来る／2回・3回は割かない） ===== */}
          <Shot t={t} w={[S('412') - 0.1, E('412') + 0.3]} enter="drop" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const c1 = P('412', 0.1, 0.45), c2 = P('412', 0.7, 0.45);
              const cnt = ramp(t, S('412') + 0.4, S('412') + 1.5);
              const once = ramp(t, subAt('1回は付き合い'), subAt('1回は付き合い') + 0.4);
              const g2 = ramp(t, subAt('でも、興味のない'), subAt('でも、興味のない') + 0.5);
              const c3 = ramp(t, subAt('3回と'), subAt('3回と') + 0.45);
              const n = Math.round(cnt * 2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={160} y1={860} x2={1300} y2={860} stroke="rgba(243,236,224,0.25)" strokeWidth={3} />
                    {[300, 680, 1060].map((x, i) => <circle key={i} cx={x} cy={860} r={10} fill={i === 0 ? '#8b93ab' : GOLD18} opacity={[c1, c2, c3][i]} />)}
                    <path d={`M300,860 L${300 + 760 * ramp(t, S('412') + 0.4, subAt('3回と') + 0.4)},860`} stroke={GOLD18} strokeWidth={4} opacity={0.7} />
                  </svg>
                  <DateCard t={t} x={300} y={420} p={c1} n="1回" gold={0} gray={once} ph={0.2} tag="付き合いや社交辞令" tagO={once} />
                  <DateCard t={t} x={680} y={420} p={c2} n="2回" gold={g2} gray={0} ph={0.9} />
                  <DateCard t={t} x={1060} y={420} p={c3} n="3回" gold={c3} gray={0} ph={1.6} />
                  {cnt > 0 && (
                    <div style={{position: 'absolute', left: 280, width: 800, top: 236, textAlign: 'center', opacity: cnt * (1 - ramp(t, subAt('1回は付き合い') - 0.3, subAt('1回は付き合い'))), fontFamily: SERIFB, color: C.ink, fontSize: 52, letterSpacing: 4}}>
                      日を改めて<span style={{color: GOLD18, fontSize: 104, margin: '0 10px'}}>{n}</span>回以上
                    </div>
                  )}
                  <Tag x={870} y={250} o={g2 * (1 - c3 * 0)} text="プライベートな時間" color={GOLD18} size={38} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 415：次に2人で会った帰り際。待つのは終わり、駆け引きは捨てて、はっきり言葉にする ===== */}
          <Shot t={t} w={[S('415') - 0.1, E('415') + 0.3]} enter="iris" exit="fade" cam={[1.0, 1.07, 0, -30]}>
            {(() => {
              const sand = ramp(t, S('415'), subAt('もう終わりに') + 0.2);
              const hgOut = ramp(t, subAt('もう終わりに'), subAt('もう終わりに') + 0.6);
              const kake = ramp(t, subAt('余計な駆け引き'), subAt('余計な駆け引き') + 0.3);
              const toss = ramp(t, subAt('余計な駆け引き') + 0.5, subAt('余計な駆け引き') + 1.3);
              const s1 = ramp(t, subAt('「一緒にいると'), subAt('「一緒にいると') + 0.35);
              const s2 = t >= subAt('「ちゃんと付き合って') - 0.05;
              const step = ramp(t, subAt('はっきり言葉にして'), subAt('はっきり言葉にして') + 1.2);
              const mx = 760 + 90 * out3(step);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Street t={t} lamp={0.6 + 0.4 * step} shopX={-400} lampX={980} stX={1300} />
                    <Fig t={t} x={mx} y={880} s={1.6} color={MAN} ph={0.4} walk={step > 0 && step < 1 ? 0.5 : 0} />
                    <Fig t={t} x={1080} y={880} s={1.5} color={WOMAN} female dir={-1} ph={1.3} />
                    <Hourglass x={560} y={640} s={1.1} p={sand} o={P('415', 0, 0.4) * (1 - hgOut)} rot={hgOut * 70} />
                    {/* 駆け引きのカードを捨てる */}
                    <g opacity={kake * (1 - toss)} transform={`translate(${mx + 40 - 520 * toss},${650 - 200 * toss + 260 * toss * toss}) rotate(${-200 * toss})`}>
                      <rect x={-56} y={-80} width={112} height={160} rx={10} fill="#2a1c34" stroke={C.dim} strokeWidth={3} />
                      <text x={0} y={-12} textAnchor="middle" fontFamily={SERIFB} fontSize={30} fill={C.ink}>駆け</text>
                      <text x={0} y={30} textAnchor="middle" fontFamily={SERIFB} fontSize={30} fill={C.ink}>引き</text>
                    </g>
                    {step > 0.6 && <Heart x={(mx + 1080) / 2} y={590 - 10 * Math.sin(t * 2.4)} s={1.1} color={HER} o={ramp(t, subAt('はっきり言葉にして') + 0.8, subAt('はっきり言葉にして') + 1.4)} />}
                  </svg>
                  <Tag x={560} y={420} o={P('415', 0, 0.4) * (1 - hgOut)} text="両想いの確信を待つ" color={C.dim} size={34} w={440} />
                  <Tag x={960} y={210} o={ramp(t, subAt('次に2人で会った'), subAt('次に2人で会った') + 0.4)} text="帰り際" color={C.goldHi} size={40} w={260} />
                  <Say x={mx - 10} y={300} p={s1} lines={s2 ? ['一緒にいると一番落ち着く', 'ちゃんと付き合ってほしい'] : ['一緒にいると一番落ち着く']} size={42} gold />
                </>
              );
            })()}
          </Shot>

          {/* ===== 416：まだ第2段階や第3段階なら、答え合わせの誘いを続けて次の段階へ（階段は大きく。左にスマホで誘う男） ===== */}
          <Shot t={t} w={[S('416') - 0.1, E('416') + 0.35]} enter="fade" exit="fade" cam={[1, 1.04]}>
            {(() => {
              const send = ramp(t, subAt('焦らず答え合わせ'), subAt('焦らず答え合わせ') + 0.4);
              const fly = ramp(t, subAt('焦らず答え合わせ') + 0.4, subAt('焦らず答え合わせ') + 1.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={0} y1={1008} x2={1000} y2={1008} stroke="rgba(243,236,224,0.2)" strokeWidth={2} />
                    <Fig t={t} x={330} y={1008} s={1.6} color={MAN} ph={0.4} reach={0.5 * send} />
                    <rect x={372} y={700} width={36} height={60} rx={6} fill="#1a2140" stroke={C.ink} strokeWidth={3} opacity={send} />
                    {/* 誘いの封筒が階段へ飛ぶ */}
                    <g opacity={fly * (1 - ramp(t, subAt('焦らず答え合わせ') + 1.4, subAt('焦らず答え合わせ') + 1.8))} transform={`translate(${400 + 560 * fly},${700 - 120 * Math.sin(fly * Math.PI) - 60 * fly})`}>
                      <rect x={-34} y={-22} width={68} height={44} rx={5} fill="#f3ece0" stroke={GOLD18} strokeWidth={3} />
                      <path d="M-34,-22 L0,6 L34,-22" fill="none" stroke={GOLD18} strokeWidth={3} />
                    </g>
                  </svg>
                  <Tag x={420} y={380} o={send} text="答え合わせの誘い" color={GOLD18} size={38} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 417：損切りライン（道に引かれた赤い線。強調テロップの下で） ===== */}
          <Shot t={t} w={[S('417') - 0.2, S('418') + 0.1]} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            <svg width={1920} height={1080} style={{position: 'absolute'}}>
              <path d="M200,900 L1720,900 L1120,560 L980,560 Z" fill="#0d1428" />
              <path d="M520,780 L1400,780" stroke={RED} strokeWidth={8} strokeDasharray="30 18" style={{filter: `drop-shadow(0 0 12px ${RED})`}} />
              <Fig t={t} x={760} y={900} s={1.6} color={MAN} ph={0.2} />
            </svg>
          </Shot>

          {/* ===== 418〜421：3つの損切りライン（上にカード、下にそれぞれの場面） ===== */}
          <Shot t={t} w={[S('418') - 0.1, E('421') + 0.3]} enter="fade" exit="whipL" cam={[1.0, 1.03]}>
            {(() => {
              const cards = [0, 1, 2].map((i) => P('418', 0.15 + i * 0.4, 0.4));
              const ids = ['419', '420', '421'];
              const lab = ids.map((id) => P(id, 0, 0.4));
              const on = ids.map((id, i) => win(t, S(id) - 0.1, i < 2 ? S(ids[i + 1]) + 0.1 : E('421') + 0.4, 0.3));
              // 418：1つでも当てはまったら見切り（ハートに切れ目が入る）
              const heartO = win(t, S('418') - 0.1, S('419') + 0.1, 0.3);
              const one = ramp(t, kw('418', '1つでも'), kw('418', '1つでも') + 0.4);
              const cut = ramp(t, subAt('いったん恋愛対象'), subAt('いったん恋愛対象') + 0.5);
              const split = ramp(t, subAt('いったん恋愛対象') + 0.5, subAt('いったん恋愛対象') + 1.4);
              // 419：誘いに「忙しい」「また今度」だけ
              const o419 = win(t, S('419') - 0.1, S('420') + 0.1, 0.3);
              const b1 = P('419', 0.1, 0.35), b2 = ramp(t, subAt('「忙しい」'), subAt('「忙しい」') + 0.3);
              const b3 = ramp(t, subAt('「忙しい」') + 0.5, subAt('「忙しい」') + 0.8), b4 = ramp(t, subAt('「忙しい」') + 1.0, subAt('「忙しい」') + 1.3);
              const x2 = ramp(t, subAt('2回連続で代案'), subAt('2回連続で代案') + 0.4);
              // 420：目を合わせなくなる・連絡が遅い・距離を置かれた
              const o420 = win(t, S('420') - 0.1, S('421') + 0.1, 0.3);
              const away = ramp(t, kw('420', '目を合わせなく') - 0.2, kw('420', '目を合わせなく') + 0.3);
              const clk = ramp(t, subAt('連絡が極端に'), subAt('連絡が極端に') + 0.4);
              const dist = ramp(t, subAt('相手からはっきり'), subAt('相手からはっきり') + 1.2);
              // 421：「みんなで行こう」→ 複数人でも話しかけてこない
              const o421 = win(t, S('421') - 0.1, E('421') + 0.4, 0.3);
              const minna = P('421', 0.1, 0.35) * (1 - ramp(t, subAt('複数人で会っても') - 0.2, subAt('複数人で会っても') + 0.1));
              const grp = ramp(t, subAt('複数人で会っても') - 0.1, subAt('複数人で会っても') + 0.4);
              const lone = ramp(t, subAt('向こうから一切'), subAt('向こうから一切') + 0.5);
              return (
                <>
                  {[0, 1, 2].map((i) => <LossCard key={i} t={t} x={[340, 960, 1580][i]} y={200} n={i + 1} p={cards[i]} label={lab[i]} on={Math.max(on[i], i === 0 ? one * heartO : 0)} />)}

                  {/* 418 */}
                  {heartO > 0 && (
                    <svg width={1920} height={1080} style={{position: 'absolute', opacity: heartO}}>
                      <g transform={`translate(${-60 * split},${30 * split}) rotate(${-12 * split},960,650)`} style={{filter: `grayscale(${split})`}}>
                        <clipPath id="c18L"><rect x={0} y={0} width={960} height={1080} /></clipPath>
                        <g clipPath="url(#c18L)"><Heart x={960} y={600} s={6} color={mix12(HER, '#6d7387', split)} /></g>
                      </g>
                      <g transform={`translate(${60 * split},${30 * split}) rotate(${12 * split},960,650)`} style={{filter: `grayscale(${split})`}}>
                        <clipPath id="c18R"><rect x={960} y={0} width={960} height={1080} /></clipPath>
                        <g clipPath="url(#c18R)"><Heart x={960} y={600} s={6} color={mix12(HER, '#6d7387', split)} /></g>
                      </g>
                      <line x1={960} y1={520} x2={960} y2={520 + 340 * cut} stroke={C.ink} strokeWidth={6} strokeDasharray="18 12" opacity={cut * (1 - split)} />
                    </svg>
                  )}

                  {/* 419 */}
                  {o419 > 0 && (
                    <div style={{position: 'absolute', left: 520, top: 400, width: 880, height: 580, borderRadius: 30, background: 'rgba(14,18,38,0.92)', border: '3px solid rgba(255,245,230,0.5)', opacity: o419}}>
                      <Bubble x={850} y={40} p={b1} text="土曜の夜 駅前のお店はどう？" me size={34} w={700} read={b1} />
                      <Bubble x={30} y={150} p={b2} text="忙しい" size={34} w={300} />
                      <Bubble x={850} y={260} p={b3} text="来週の金曜の夜は？" me size={34} w={600} read={b3} />
                      <Bubble x={30} y={370} p={b4} text="また今度" size={34} w={300} />
                      <svg width={880} height={580} style={{position: 'absolute', left: 0, top: 0}}>
                        {[[260, 186, b2], [300, 406, b4]].map(([x, y, p], i) => p > 0 && (
                          <g key={i} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * out3(p)})`} opacity={p} stroke={RED} strokeWidth={8} strokeLinecap="round"><line x1={-18} y1={-18} x2={18} y2={18} /><line x1={18} y1={-18} x2={-18} y2={18} /></g>
                        ))}
                      </svg>
                      <div style={{position: 'absolute', right: 40, bottom: 34, opacity: x2, fontFamily: SERIFB, fontSize: 44, color: RED, letterSpacing: 3}}>
                        <span style={{fontSize: 80}}>{x2 > 0.5 ? 2 : 1}</span>回連続
                      </div>
                    </div>
                  )}

                  {/* 420 */}
                  {o420 > 0 && (
                    <svg width={1920} height={1080} style={{position: 'absolute', opacity: o420}}>
                      <rect x={380} y={740} width={340} height={16} rx={4} fill="#2a2f45" />
                      <rect x={430} y={680} width={90} height={60} rx={4} fill="#151a2c" stroke="rgba(243,236,224,0.3)" strokeWidth={2} />
                      <line x1={200} y1={900} x2={1500} y2={900} stroke="rgba(243,236,224,0.2)" strokeWidth={2} />
                      <Fig t={t} x={560} y={900} s={1.6} color={MAN} ph={0.3} />
                      <Fig t={t} x={900 + 260 * out3(dist)} y={900} s={1.5} color={mix12(WOMAN, COLD18, away)} female dir={away > 0.5 ? 1 : -1} ph={1.1} walk={dist > 0 && dist < 1 ? 1 : 0} droop={0.4 * away} />
                      {/* 視線の線が切れる */}
                      <line x1={600} y1={630} x2={860} y2={630} stroke={HER} strokeWidth={4} strokeDasharray="12 10" opacity={0.8 * (1 - away)} />
                      <g opacity={away * (1 - clk)}><line x1={700} y1={610} x2={760} y2={650} stroke={RED} strokeWidth={6} /><line x1={760} y1={610} x2={700} y2={650} stroke={RED} strokeWidth={6} /></g>
                      <Clock x={1340} y={560} s={1.1} t={t} o={clk} spin={2} />
                      {dist > 0 && <path d={`M640,960 L${880 + 260 * dist},960`} stroke={COLD18} strokeWidth={4} markerEnd="" opacity={dist} />}
                    </svg>
                  )}
                  {o420 > 0 && <Tag x={1340} y={420} o={clk * o420} text="連絡が極端に遅くなる" color={COLD18} size={30} w={420} />}

                  {/* 421 */}
                  {o421 > 0 && (
                    <svg width={1920} height={1080} style={{position: 'absolute', opacity: o421 * grp}}>
                      <rect x={400} y={800} width={1120} height={24} rx={8} fill="#3a2a22" stroke="rgba(217,179,106,0.3)" strokeWidth={2} />
                      <Bust t={t} x={500} y={720} s={1.05} color={mix12(MAN, '#7d859c', lone)} ph={0.2} bow={0.3 * lone} />
                      <Bust t={t} x={760} y={720} s={1.0} color={OTHER} ph={0.9} />
                      <Bust t={t} x={980} y={720} s={1.0} color={OTHER} female ph={1.7} />
                      <Bust t={t} x={1200} y={720} s={1.0} color={OTHER} ph={2.5} />
                      <Bust t={t} x={1420} y={720} s={1.05} color={WOMAN} female ph={3.1} />
                      {/* ほかの人どうしは話がはずむ */}
                      {[[870, 560], [1090, 540], [1310, 560]].map(([x, y], i) => (
                        <g key={i} opacity={0.5 + 0.5 * Math.sin(t * 3 + i * 2)}>
                          <ellipse cx={x} cy={y} rx={44} ry={28} fill="rgba(26,32,58,0.92)" stroke="rgba(255,245,230,0.6)" strokeWidth={2} />
                          {[0, 1, 2].map((k) => <circle key={k} cx={x - 16 + k * 16} cy={y} r={4} fill={C.ink} />)}
                        </g>
                      ))}
                      <line x1={560} y1={640} x2={1360} y2={640} stroke={COLD18} strokeWidth={3} strokeDasharray="10 12" opacity={lone * 0.7} />
                    </svg>
                  )}
                  {o421 > 0 && <Say x={1420} y={420} p={minna * o421} lines={['みんなで行こう']} size={40} />}
                  {o421 > 0 && <Say x={500} y={450} p={lone * o421} lines={['……']} size={38} />}
                </>
              );
            })()}
          </Shot>

          {/* ===== 422：「好き避けかもしれない」と追いかけ続ける ＝ 絶対にやってはいけない ===== */}
          <Shot t={t} w={[S('422') - 0.1, E('422') + 0.3]} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const run = ramp(t, S('422'), E('422'));
              const cloud = ramp(t, subAt('「好き避け'), subAt('「好き避け') + 0.4);
              const ng = ramp(t, kw('422', '追いかけ続ける') - 0.1, kw('422', '追いかけ続ける') + 0.3);
              const mx = 420 + 300 * run, wx = 1000 + 300 * run;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={-300} y={880} width={2520} height={400} fill={GROUND} />
                    <line x1={-300} y1={880} x2={2220} y2={880} stroke="rgba(243,236,224,0.22)" strokeWidth={2} />
                    <Fig t={t} x={wx} y={880} s={1.45} color={mix12(WOMAN, COLD18, 0.4)} female walk={1} ph={1.2} />
                    <Fig t={t} x={mx} y={880} s={1.55} color={MAN} walk={1} ph={0.3} reach={0.7} lean={0.2} />
                    <g opacity={cloud}>
                      {[0, 1].map((i) => <circle key={i} cx={mx + 40 + i * 34} cy={560 - i * 40} r={9 + i * 5} fill="none" stroke="rgba(255,245,230,0.7)" strokeWidth={3} strokeDasharray="6 5" />)}
                      <ellipse cx={mx + 160} cy={400} rx={150} ry={90} fill="rgba(26,32,58,0.92)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} strokeDasharray="10 8" />
                      <Heart x={mx + 130} y={390} s={1.5} color={HER} outline />
                      <text x={mx + 210} y={420} fontFamily={SERIFB} fontSize={60} fill={C.ink}>？</text>
                    </g>
                    {ng > 0 && (
                      <g transform={`translate(${mx},700) scale(${0.6 + 0.4 * out3(ng)})`} opacity={ng} stroke={RED} strokeWidth={22} strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${RED})`}}>
                        <line x1={-130} y1={-130} x2={130} y2={130} /><line x1={130} y1={-130} x2={-130} y2={130} />
                      </g>
                    )}
                  </svg>
                  <Tag x={mx + 160} y={240} o={ramp(t, kw('422', '都合よく') - 0.1, kw('422', '都合よく') + 0.3)} text="都合よく解釈" color={RED} size={36} w={320} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 423：一番の資産は時間と余裕。半年も1年も足踏みせず、距離を尊重してさっと引く → 次の良い出会い ===== */}
          <Shot t={t} w={[S('423') - 0.1, duration + 1]} enter="fade" exit="fade" cam={[1.0, 1.08, 0, -20, 0, -20]}>
            {(() => {
              const orbs = P('423', 0.2, 0.5) * (1 - ramp(t, subAt('見込みのない') + 0.2, subAt('見込みのない') + 0.7));
              const yo = ramp(t, subAt('時間と余裕'), subAt('時間と余裕') + 0.4);
              const pages = ramp(t, subAt('見込みのない'), subAt('見込みのない') + 2.0);
              const back = ramp(t, subAt('相手が示した距離'), subAt('相手が示した距離') + 0.6);
              const go = ramp(t, subAt('相手が示した距離') + 1.2, E('423'));
              const dawn = ramp(t, subAt('その潔さが') - 0.6, E('423'));
              const mx = 760 - 420 * go;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={100} cy={880} rx={700} ry={260} fill={GOLD18} opacity={0.18 * dawn} style={{filter: 'blur(40px)'}} />
                    <rect x={-300} y={880} width={2520} height={400} fill={GROUND} />
                    <line x1={-300} y1={880} x2={2220} y2={880} stroke="rgba(243,236,224,0.22)" strokeWidth={2} />
                    {/* 時間と余裕（手の中の2つの光） */}
                    <g opacity={orbs}>
                      <circle cx={mx - 170} cy={560} r={56} fill={GOLD18} opacity={0.3} style={{filter: 'blur(14px)'}} />
                      <circle cx={mx - 170} cy={560} r={34} fill={GOLD18} />
                      <g opacity={yo}><circle cx={mx + 170} cy={560} r={56} fill={HIM} opacity={0.3} style={{filter: 'blur(14px)'}} /><circle cx={mx + 170} cy={560} r={34} fill={HIM} /></g>
                    </g>
                    {/* 半年・1年の日めくりが飛んでいく */}
                    {['半年', '1年'].map((w, i) => {
                      const q = ramp(t, subAt('見込みのない') + i * 0.4, subAt('見込みのない') + i * 0.4 + 1.6);
                      return q > 0 && q < 1 && (
                        <g key={i} transform={`translate(${mx + 80 + 900 * q},${460 - 200 * q + i * 60}) rotate(${q * 40})`} opacity={1 - q}>
                          <rect x={-80} y={-60} width={160} height={120} rx={10} fill="#e9e1cf" />
                          <rect x={-80} y={-60} width={160} height={28} rx={10} fill={KEYC18} />
                          <text x={0} y={36} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill="#2a2016">{w}</text>
                        </g>
                      );
                    })}
                    {/* 相手が示した距離（光の線）と、さっと引く男 */}
                    <g opacity={back}>
                      <Fig t={t} x={1320} y={880} s={1.45} color={mix12(WOMAN, COLD18, 0.3)} female dir={-1} ph={1.4} />
                      <line x1={1120} y1={520} x2={1120} y2={880} stroke={COLD18} strokeWidth={4} strokeDasharray="14 12" opacity={0.8} />
                    </g>
                    <Fig t={t} x={mx} y={880} s={1.6} color={MAN} ph={0.3} walk={go > 0 && go < 1 ? 0.7 : 0} dir={back > 0.5 ? -1 : 1} reach={0.35 * orbs} />
                    <Steps x0={mx + 60} x1={760} y={902} gap={70} col={C.goldHi} o={go} />
                  </svg>
                  <Tag x={mx - 170 + 0} y={440} o={orbs} text="時間" color={GOLD18} size={34} w={180} />
                  <Tag x={mx + 170} y={440} o={orbs * yo} text="余裕" color={HIM} size={34} w={180} />
                  <Tag x={1120} y={420} o={back * (1 - dawn)} text="相手が示した距離" color={COLD18} size={32} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 4つの段階の階段（402〜416） ===== */}
          {stairO > 0 && (
            <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: rev < 1 ? `inset(${clipTop}px 0 0 0)` : undefined}}>
              <StageStairs t={t} o={stairO} cur={cur} shown={shown} done={done} x={SX} y={SY} s={SS} />
            </div>
          )}
          {/* 402：段が増えるのに合わせて「4つ」を数える */}
          {(() => {
            const o = win(t, S('402') + 0.2, S('403') + 0.2, 0.3);
            if (o <= 0) return null;
            const n = Math.max(1, Math.ceil(rev * 4));
            return (
              <div style={{position: 'absolute', left: SX - 40, width: 500, top: stepT(3) - 120 * SS, textAlign: 'center', opacity: o, fontFamily: SERIFB, color: C.ink, fontSize: 50, letterSpacing: 4}}>
                <span style={{color: GOLD18, fontSize: 96, marginRight: 6}}>{n}</span>つの段階
              </div>
            );
          })()}
          {/* 403：「今どこ？」の印が段をたどる */}
          {(() => {
            const o = win(t, S('403') - 0.1, E('403') + 0.3, 0.3);
            if (o <= 0) return null;
            const q = (t - S('403')) * 1.3, i = Math.floor(Math.max(0, q)) % 4, hop = Math.abs(Math.sin(q * Math.PI));
            return (
              <div style={{position: 'absolute', left: stepL(i) - 150, top: stepT(i) + stepH / 2 - 40 - hop * 14, width: 130, height: 80, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: SERIFB, fontSize: 40, color: '#10131f', background: GOLD18, borderRadius: 16, boxShadow: `0 0 20px ${GOLD18}`}}>
                あなた
                <div style={{position: 'absolute', right: -20, top: 24, width: 0, height: 0, borderTop: '16px solid transparent', borderBottom: '16px solid transparent', borderLeft: `22px solid ${GOLD18}`}} />
              </div>
            );
          })()}
          {/* 413：判定基準は明確（第4段階に印） */}
          {(() => {
            const o = win(t, S('413') - 0.1, S('415') + 0.1, 0.3) * (1 - dim);
            if (o <= 0) return null;
            const p = ramp(t, S('413') + 0.1, S('413') + 0.5);
            return (
              <div style={{position: 'absolute', left: stepL(3) + 300 * SS + 20, top: stepT(3) + stepH / 2 - 40, width: 80, height: 80, borderRadius: 40, background: GOLD18, opacity: o,
                transform: `scale(${0.5 + 0.5 * out3(p)})`, boxShadow: `0 0 26px ${GOLD18}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width={48} height={48} viewBox="-24 -24 48 48"><path d="M-14,0 L-4,12 L16,-12" fill="none" stroke="#10131f" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            );
          })()}
          {/* 416：「今ここ」と、次の段への矢印 */}
          {(() => {
            const o = win(t, S('416') - 0.1, E('416') + 0.35, 0.3);
            if (o <= 0 || cur < 1) return null;
            const i = cur - 1, nx = ramp(t, subAt('次の段階に進めば'), subAt('次の段階に進めば') + 0.8);
            return (
              <>
                <div style={{position: 'absolute', left: stepL(i) - 170, top: stepT(i) + stepH / 2 - 36, width: 150, height: 72, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: SERIFB, fontSize: 36, color: '#10131f', background: GOLD18, borderRadius: 14, boxShadow: `0 0 18px ${GOLD18}`}}>今ここ</div>
                <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o * nx}}>
                  <path d={`M${stepL(i) + 300 * SS + 24},${stepT(i) + stepH / 2} q60,-40 ${20 + 46 * SS},-${120 * SS}`} fill="none" stroke={GOLD18} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - nx} />
                  <circle cx={stepL(i) + 300 * SS + 44 + 46 * SS} cy={stepT(i) + stepH / 2 - 120 * SS} r={10} fill={GOLD18} opacity={nx > 0.9 ? 1 : 0} />
                </svg>
              </>
            );
          })()}
        </AbsoluteFill>

        {/* ===== 2人の心拍ライン（強調テロップの間は消す。410 だけは上に残して揃っていく様子を見せる） ===== */}
        <PulsePair t={t} o={pulseO} sync={sync} x={lerp(220, 200, pk)} y={lerp(118, 470, pk)} w={lerp(1000, 640, pk)} amp={lerp(30, 62, pk)} />

        {/* 強調テロップ */}
        {TEL.map((x, i) => <Telop18 key={i} t={t} x={x} />)}

        <Subs t={t} subs={subs} telops={[...TEL.map(t18win), ...HIDE]} quoteColor={GOLD18} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu18C: React.FC<Body18CProps> = (p) => {
  useFonts();
  return <Body18C {...p} />;
};
