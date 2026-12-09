// 恋と欲の化学 rikutsu-010「40代が勝てるアプリは2つだけ」パートA（冒頭・タイトル・通説の否定・第1章・第2章）。
// 社長 2026-12-09「この台本で動画制作して」（台本 v1.3）。文ごとの時間は episodes/rikutsu-010-app-long-message/video/partA_timeline.json。
// 010 の新しい工夫：スマホのアプリ画面そのものを主役にする（「44歳」のカードが読まれる前にスワイプで消える、「おじさん」ラベルで一括削除、
// 恋愛対象外フォルダに吸い込まれる、2つの罠を大きな札→右上の罠トラッカーで常に見せる、減点のドミノ倒し）。
// 効果音（narration.py の FX：「スワイプ」「一括削除」「ゴミ箱」「一発アウト」「恋愛対象外フォルダ」）の位置で画面も同じ動きをさせる。
// 絵はすべて SVG/HTML の自作。アプリ名は出さない。数字は台本にあるものだけ（グラフは傾向の線と 18歳・50歳 のみ）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, useFonts, LabBackground, Telop, Subs, Line, Sub, TelopWin,
  Shot, Fig, Bust, Heart, Tag, Stamp, Say, Slam, SW, slamLands, FactTelop, ChapterCard, FaceDown, Candle, Glass,
  BigPhone, AppBar, ProfileCard, SwipeFinger, NGFolder, CountUp, TrapHUD, PopChart, useBokeh,
  APP, APP2, NG, OK, MAN, WOMAN, GRAY, OTHER, out3,
} from './Kit10';

export type Body10AProps = {duration: number; lines: Line[]; subs: Sub[]};

const PEER = '#e9b9cf', OLD = '#7d8499', COLD2 = '#7fd8ff';

// ---------- このパートの小物 ----------
/** 2つの罠の札（大きい札。罠① は漏斗で人をふるい分ける絵、罠② は拳の前に鍵のかかった柵） */
const TrapCard: React.FC<{t: number; x: number; y: number; p: number; n: string; title: string[]; kind: 1 | 2; w?: number; h?: number; ph?: number; glow?: number}> = ({t, x, y, p, n, title, kind, w = 520, h = 640, ph = 0, glow = 0}) => {
  if (p <= 0) return null;
  const sw = Math.sin(t * 1.3 + ph);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: cl(p * 1.6), borderRadius: 26,
      transform: `perspective(1600px) rotateY(${(1 - out3(p)) * 88 + sw * 3}deg) translateY(${Math.sin(t * 1.5 + ph) * 7}px)`,
      background: 'linear-gradient(165deg, #3a0c18 0%, #170711 100%)', border: `3px solid ${NG}`, boxShadow: `0 0 ${40 + 40 * glow}px rgba(255,77,77,${0.35 + 0.3 * glow}), inset 0 0 50px rgba(255,77,77,0.15)`}}>
      <div style={{position: 'absolute', inset: 16, borderRadius: 18, border: '1.5px solid rgba(255,180,180,0.35)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: SANS, fontSize: 44, letterSpacing: 10, color: NG}}>{n}</div>
      <svg width={w} height={300} style={{position: 'absolute', left: 0, top: 110}}>
        {kind === 1 ? (
          <g transform={`translate(${w / 2},150)`}>
            <path d="M-150,-110 L150,-110 L40,20 L40,110 L-40,110 L-40,20 Z" fill="rgba(255,77,77,0.12)" stroke="rgba(255,235,225,0.8)" strokeWidth={4} />
            {[-110, -60, -10, 40, 90].map((xx, i) => {
              const yy = -150 + ((t * 40 + i * 30) % 60);
              return <circle key={i} cx={xx + Math.sin(t + i) * 4} cy={yy} r={13} fill={i === 3 ? OLD : PEER} opacity={0.9} />;
            })}
            <circle cx={0} cy={95 - ((t * 50) % 60)} r={12} fill={PEER} />
            <g transform="translate(118,-70)"><circle r={26} fill="none" stroke={NG} strokeWidth={5} /><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke={NG} strokeWidth={6} /></g>
          </g>
        ) : (
          <g transform={`translate(${w / 2},150)`}>
            <g transform={`translate(${-80 + Math.sin(t * 5 + ph) * 8},0)`}>
              <rect x={-70} y={-55} width={110} height={110} rx={34} fill={C.gold} stroke={C.goldHi} strokeWidth={3} />
              {[0, 1, 2].map((i) => <line key={i} x1={14} y1={-34 + i * 30} x2={40} y2={-34 + i * 30} stroke="#3a2a18" strokeWidth={4} />)}
              <rect x={-130} y={-24} width={64} height={48} rx={12} fill={C.gold} />
            </g>
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={50 + i * 22} y={-110} width={10} height={220} rx={4} fill="rgba(255,235,225,0.8)" />)}
            <g transform="translate(96,30)">
              <rect x={-30} y={-10} width={60} height={50} rx={8} fill={NG} />
              <path d="M-18,-10 L-18,-28 Q0,-50 18,-28 L18,-10" fill="none" stroke={NG} strokeWidth={8} />
            </g>
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center'}}>
        {title.map((s, i) => <div key={i} style={{fontFamily: SERIF, fontSize: 56, color: '#fff', letterSpacing: 4, lineHeight: 1.35, whiteSpace: 'nowrap', textShadow: '0 0 24px rgba(255,90,90,0.5)'}}>{s}</div>)}
      </div>
    </div>
  );
};

/** ドミノの札（地面 y に立ち、fall で右へ倒れる） */
const Domino: React.FC<{x: number; y: number; w: number; h: number; lines: string[]; fall: number; size?: number; hot?: number; o?: number}> = ({x, y, w, h, lines, fall, size = 64, hot = 0, o = 1}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h, width: w, height: h, opacity: o, transformOrigin: '100% 100%', transform: `rotate(${out3(fall) * 76}deg)`,
      borderRadius: 18, background: 'linear-gradient(170deg, #1f2744 0%, #0d1122 100%)', border: `3px solid ${hot > 0.05 ? NG : 'rgba(255,245,230,0.7)'}`,
      boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 ${30 * hot}px rgba(255,77,77,${0.7 * hot})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', left: 20, right: 20, top: h / 2, height: 2, background: 'rgba(255,245,230,0.25)'}} />
      {lines.map((s, i) => <div key={i} style={{fontFamily: SERIFB, fontSize: size, color: hot > 0.5 ? '#ffd0d0' : '#fff', whiteSpace: 'nowrap', lineHeight: 1.35, letterSpacing: 2}}>{s}</div>)}
    </div>
  );

const Envelope: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-95} width={300} height={190} rx={10} fill="#f3ece0" stroke={C.gold} strokeWidth={3} />
    <path d="M-150,-95 L0,20 L150,-95" fill="none" stroke="#c9b48a" strokeWidth={4} />
    <Heart x={0} y={8} s={0.8} color={C.crimsonHi} />
  </g>
);
const Trash: React.FC<{x: number; y: number; s?: number; lid?: number; glow?: number}> = ({x, y, s = 1, lid = 0, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={170} ry={24} fill="rgba(0,0,0,0.4)" />
    <path d="M-120,-200 L120,-200 L96,0 L-96,0 Z" fill="#2a2f44" stroke={glow > 0.05 ? NG : 'rgba(255,245,230,0.7)'} strokeWidth={4} style={glow > 0.05 ? {filter: `drop-shadow(0 0 ${20 * glow}px ${NG})`} : undefined} />
    {[-60, 0, 60].map((xx) => <line key={xx} x1={xx} y1={-170} x2={xx * 0.85} y2={-30} stroke="rgba(255,245,230,0.3)" strokeWidth={6} strokeLinecap="round" />)}
    <g transform={`translate(-130,-206) rotate(${-lid * 40})`}>
      <rect x={0} y={-22} width={260} height={24} rx={8} fill="#3a4060" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
      <rect x={100} y={-44} width={60} height={22} rx={8} fill="none" stroke="rgba(255,245,230,0.7)" strokeWidth={4} />
    </g>
  </g>
);
const gearD = (r: number, n: number) => {
  const pts: string[] = [];
  for (let i = 0; i < n * 4; i++) {
    const a = (i / (n * 4)) * Math.PI * 2, rr = i % 4 < 2 ? r : r * 0.8;
    pts.push(`${i ? 'L' : 'M'}${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ') + 'Z';
};
const Gear: React.FC<{x: number; y: number; r: number; n?: number; rot: number; color?: string; o?: number}> = ({x, y, r, n = 10, rot, color = C.gold, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <path d={gearD(r, n)} fill="rgba(217,179,106,0.12)" stroke={color} strokeWidth={4} />
    <circle r={r * 0.32} fill="none" stroke={color} strokeWidth={4} />
  </g>
);
/** 地球（点の球と経線。回転） */
const Globe: React.FC<{t: number; x: number; y: number; r: number; o?: number; dots: {la: number; lo: number}[]; lit: number}> = ({t, x, y, r, o = 1, dots, lit}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle r={r} fill="rgba(20,30,60,0.6)" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const ph = t * 0.4 + (i * Math.PI) / 6;
      return <ellipse key={i} rx={Math.abs(Math.cos(ph)) * r} ry={r} fill="none" stroke="rgba(255,245,230,0.18)" strokeWidth={2} />;
    })}
    {[-0.5, 0, 0.5].map((k) => <ellipse key={k} cy={k * r} rx={Math.sqrt(1 - k * k) * r} ry={Math.sqrt(1 - k * k) * r * 0.18} fill="none" stroke="rgba(255,245,230,0.18)" strokeWidth={2} />)}
    {dots.map((d, i) => {
      const lo = d.lo + t * 0.4, z = Math.cos(d.la) * Math.cos(lo);
      if (z < 0) return null;
      const px = Math.cos(d.la) * Math.sin(lo) * r, py = Math.sin(d.la) * r;
      const on = i / dots.length < lit;
      return <circle key={i} cx={px} cy={py} r={on ? 7 : 4} fill={on ? C.goldHi : 'rgba(255,245,230,0.35)'} opacity={0.4 + 0.6 * z} />;
    })}
  </g>
);

// ---------- 本体 ----------
export const Body10A: React.FC<Body10AProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.3, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const W = (id: string, off: number, end: number) => fadeWin(t, S(id) + off, end, 0.35);
  // 語の位置（narration.py の FX と同じ計算：文字数の比で語の終わりの時刻）
  const kw = (id: string, k: string, endOf = true) => {
    const l = L(id), j = l.text.indexOf(k);
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };

  // ---- 強調テロップ（15個） ----
  const SL0: SW[][] = [[['秒で', true]], [['スワイプされて', false]], [['消えています', true]]];
  const SL1: SW[][] = [[['いちばんの武器を', false]], [['丸ごと', true], ['奪い取る場所', false]]];
  const SL2: SW[][] = [[['文章をいくら磨いても、', false]], [['40代は', false], ['一生勝てません', true]]];
  const SL3: SW[][] = [[['間違った戦場で、', true]], [['間違った努力', true]]];
  const SL4: SW[][] = [[['男の価値は、', false]], [['50歳まで', true], ['上がり続ける', false]]];
  const SL5: SW[][] = [[['本人にも', false], ['止められない、', false]], [['脳の', false], ['自動処理', true]]];
  const SL6: SW[][] = [[['人柄も、余裕も、優しさも、', false]], [['審査台にすら', false], ['乗っていない', true]]];
  type TW = {a: number; b: number; text: string; kind: 'slam' | 'fact' | 'serif' | 'side'; rows?: SW[][]; mode?: 'drop' | 'zoom'; parts?: [string, boolean][]; label?: string; accent?: string; size?: number};
  const swipeAt = kw('o05', 'スワイプ');
  const TEL: TW[] = [
    {a: S('o05') + 0.3, b: E('o05') + 0.35, kind: 'side', rows: SL0, mode: 'drop', text: '秒でスワイプされて消えています'},
    {a: S('o08') + 2.5, b: E('o08') + 0.3, kind: 'fact', label: 'データが証明している事実', parts: [['男の人気は、', false], ['50歳前後', true], ['まで上がり続ける', false]], text: '男の人気は、50歳前後まで上がり続ける', size: 84},
    {a: S('o13') + 1.3, b: E('o13') + 0.35, kind: 'slam', rows: SL1, mode: 'zoom', text: 'いちばんの武器を丸ごと奪い取る場所'},
    {a: S('o23') + 2.3, b: E('o23') + 0.35, kind: 'slam', rows: SL2, mode: 'drop', text: '文章をいくら磨いても、40代は一生勝てません'},
    {a: S('009') + 0.15, b: E('009') + 0.35, kind: 'serif', size: 104, parts: [['どちらも、完全に', false], ['方向違い', true]], text: 'どちらも、完全に方向を間違えています'},
    {a: S('014') + 0.1, b: E('014') + 0.35, kind: 'slam', rows: SL3, mode: 'zoom', text: '間違った戦場で、間違った努力'},
    {a: S('109') + 0.1, b: E('109') + 0.35, kind: 'slam', rows: SL4, mode: 'drop', text: '男の価値は、50歳まで上がり続ける'},
    {a: S('112') + 0.1, b: E('113') + 0.35, kind: 'serif', size: 110, parts: [['答えは、年齢の', false], ['「見せ方」', true]], text: '答えは年齢そのものではなく、年齢の見せ方'},
    {a: S('209') + 2.4, b: E('209') + 0.35, kind: 'fact', label: '複数の研究をまとめた分析', parts: [['同じ年代の顔ほど、', false], ['正確に見分ける', true]], text: '同じ年代の顔ほど正確に見分け、記憶します', size: 88},
    {a: S('211') + 3.4, b: E('211') + 0.35, kind: 'serif', size: 104, parts: [['「若い子の気持ちは分かる」は、', false]], text: '若い女の子の気持ちは分かる、は完全な勘違い'},
    {a: S('218') + 2.0, b: E('218') + 0.35, kind: 'fact', label: '頼んでも', accent: C.crimsonHi, parts: [['このクセは、', false], ['直らなかった', true]], text: 'このクセは直りませんでした'},
    {a: S('220') + 0.1, b: E('220') + 0.35, kind: 'slam', rows: SL5, mode: 'drop', text: '本人にも止められない、脳の自動処理'},
    {a: S('224') + 0.5, b: E('224') + 0.35, kind: 'fact', label: '心理学の実験', parts: [['文字の情報が増えるほど、', false], ['好意は下がる', true]], text: '会わずに文字の情報だけが増えるほど、人は相手への好意を下げていく', size: 86},
    {a: S('230') + 1.6, b: E('230') + 0.35, kind: 'serif', size: 104, parts: [['誠実さの1行1行が、', false], ['「ナシ枠」の証拠', true]], text: '誠実さのつもりの1行1行が、ナシ枠の証拠として積み上がる'},
    {a: S('237') + 0.6, b: E('237') + 0.6, kind: 'slam', rows: SL6, mode: 'zoom', text: 'あなたの人柄も、余裕も、優しさも、審査台にすら乗っていない'},
  ];
  // 「若い子の気持ちは分かる」は、完全な勘違い（2行で出す）
  const dim = Math.max(0, ...TEL.filter((x) => x.kind !== 'side').map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // ---- 叩きつける文字の着地で揺れる＋見せ場の光（スワイプ・一括削除・一発アウト・ゴミ箱・フォルダ） ----
  const LANDS = TEL.filter((x) => x.kind === 'slam' || x.kind === 'side').flatMap((x) => slamLands(x.a, x.rows!));
  const delAt = kw('o16', '一括削除'), outAt = kw('o21', '一発アウト'), trashAt = kw('012', 'ゴミ箱'), fold1 = kw('013', '恋愛対象外フォルダ'), fold2 = kw('233', '恋愛対象外フォルダ');
  const HITS = [swipeAt, delAt, outAt, trashAt, fold1, fold2];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.7 : 0), 0) + HITS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 8) : 0), 0);
  const shx = Math.sin(t * 90) * 9 * shake, shy = Math.cos(t * 77) * 7 * shake;
  const BEATS = [S('o07') + 0.3, S('o20') + 1.8, S('105') + 3.6, S('115') + 1.2];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 7) : 0)));
  const redFlash = Math.max(0, ...HITS.map((b) => (t >= b ? Math.exp(-(t - b) * 6) : 0)));
  const endFade = 1 - ramp(t, duration - 0.9, duration - 0.05);

  const bokeh = useBokeh(1010, 26);
  const globeDots = useMemo(() => {
    const r = rng(45);
    return Array.from({length: 90}, () => ({la: (r() - 0.5) * 2.6, lo: r() * Math.PI * 2}));
  }, []);
  const crowd = useMemo(() => {
    const r = rng(2026);
    return Array.from({length: 34}, () => ({x: 120 + r() * 1680, y: 520 + r() * 380, s: 0.8 + r() * 0.5, ph: r() * 6, f: r() < 0.55}));
  }, []);

  const tA = S('title') - 0.2, tB = E('title');
  const hudCur: 1 | 3 = t < S('c2') ? 3 : 1;
  const hudO = ramp(t, E('115') - 0.6, E('115') + 0.2) * (1 - fadeWin(t, S('c2') - 0.2, E('c2') + 0.1, 0.35));
  const intro = ['はじめまして。', '誠実な人と、', 'お付き合いしたいです。'];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 1000} warm={0.45 + 0.25 * Math.sin(t * 0.05)} />

          {/* ===== o01〜o05：彼女のスマホ。60代・50代のカードが飛び、「44歳」のカードが読まれる前にスワイプで消える ===== */}
          <Shot t={t} w={[0, E('o05') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.03]}>
            {(() => {
              const zin = ramp(t, S('o05') - 0.2, S('o05') + 0.8);
              const s1 = ramp(t, 0.9, 1.35), s2 = ramp(t, 2.3, 2.75);
              const glow = ramp(t, S('o05') + 0.2, swipeAt - 0.4);
              const sw = -out3(ramp(t, swipeAt - 0.35, swipeAt + 0.15));
              const unread = P('o03', 0.2, 0.5);
              const px = 1250 + 120 * zin;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - zin}}>
                    {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.4 + b.ph) * 14} cy={b.y} r={b.s} fill={b.c} opacity={0.06 + 0.04 * Math.sin(t * 1.1 + b.ph)} style={{filter: 'blur(8px)'}} />)}
                    <Bust t={t} x={330} y={820} s={2.3} color={MAN} bow={0.25 + 0.1 * P('o03')} />
                    {/* 送った「いいね」は届くが、返ってこない */}
                    {[0, 1, 2, 3].map((i) => {
                      const q = ((t - 0.4 - i * 1.1) % 4.4) / 1.6;
                      if (t < 0.4 + i * 1.1 || q > 1 || t > S('o03')) return null;
                      return <Heart key={i} x={460 + 560 * q} y={560 - Math.sin(q * Math.PI) * 140} s={0.9} color={APP} o={Math.sin(q * Math.PI)} />;
                    })}
                  </svg>
                  {/* 年代の札 */}
                  {['40代', '50代', '60代'].map((s, i) => <Tag key={s} x={210 + i * 200} y={150} o={P('o01', 0.5 + i * 0.5, 0.3) * (1 - P('o02', 0, 0.4))} text={s} color={APP} size={46} w={200} />)}
                  {/* o03〜o04：読まれない自己紹介と1通目 */}
                  <div style={{position: 'absolute', left: 120, top: 110, width: 720, opacity: W('o03', -0.2, E('o04') + 0.2)}}>
                    <div style={{padding: '26px 34px', borderRadius: 18, background: 'rgba(20,26,48,0.9)', border: '1.5px solid rgba(255,245,230,0.4)'}}>
                      <div style={{fontFamily: SANS, fontSize: 26, color: APP2, letterSpacing: 4}}>自己紹介</div>
                      {['はじめまして。プロフィールを', 'ご覧いただきありがとうございます。', '仕事は誠実に、休日は…'].map((s, i) => (
                        <div key={i} style={{fontFamily: SANS, fontSize: 32, color: '#fff', marginTop: 10, whiteSpace: 'nowrap', opacity: 1 - 0.65 * unread}}>{s}</div>
                      ))}
                    </div>
                    <div style={{marginTop: 26, marginLeft: 120, padding: '22px 30px', borderRadius: 26, background: '#e9dcc0', color: '#2a2016', fontFamily: SANS, fontSize: 30, lineHeight: 1.45,
                      opacity: P('o04', 1.6, 0.4) * (1 - 0.5 * P('o04', 3.6, 0.5)), transform: `translateY(${(1 - P('o04', 1.6, 0.4)) * 30}px)`}}>
                      <div style={{fontSize: 22, color: '#8a6a3a', letterSpacing: 4}}>1通目</div>
                      はじめまして。プロフィールを拝見し、<br />山登りがお好きと知り、私も…
                    </div>
                    <Stamp x={560} y={150} p={unread} text="未読" color={NG} size={70} />
                    <Stamp x={540} y={440} p={P('o04', 3.6, 0.4)} text="0文字も届かない" color={NG} size={48} rot={-8} />
                  </div>
                  {/* スマホ（女性の画面） */}
                  <BigPhone x={px} y={470 + 60 * zin} s={1 + 0.14 * zin} glow={0.4 + 0.6 * glow}>
                    <AppBar />
                    <ProfileCard t={t} age="44歳" name="Kさん" lines={intro} mood="plain" ageGlow={glow} swipe={sw} stamp="NOPE" stampP={ramp(t, swipeAt - 0.3, swipeAt)} />
                    <ProfileCard t={t} age="50代" name="Mさん" lines={intro} mood="selfie" swipe={-out3(s2)} o={t < 3 ? 1 : 0} ph={1} />
                    <ProfileCard t={t} age="60代" name="Hさん" lines={intro} mood="dark" swipe={-out3(s1)} o={t < 1.6 ? 1 : 0} ph={2} />
                    {sw < -0.6 && (
                      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: 'rgba(255,255,255,0.5)', opacity: ramp(t, swipeAt + 0.1, swipeAt + 0.5)}}>次のお相手を表示中…</div>
                    )}
                    {/* 下のボタン（✕ と ♡） */}
                    <svg width={390} height={780} style={{position: 'absolute', left: 0, top: 0}}>
                      <g transform={`translate(120,735) scale(${1 + 0.25 * (Math.exp(-Math.abs(t - swipeAt) * 8) + Math.exp(-Math.abs(t - 1.1) * 8) + Math.exp(-Math.abs(t - 2.5) * 8))})`}>
                        <circle r={34} fill="#1a2036" stroke={NG} strokeWidth={3} /><path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke={NG} strokeWidth={5} strokeLinecap="round" />
                      </g>
                      <g transform="translate(270,735)"><circle r={34} fill="#1a2036" stroke={OK} strokeWidth={3} /><path transform="scale(0.6) translate(0,-14)" d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={OK} /></g>
                    </svg>
                    <SwipeFinger p={ramp(t, swipeAt - 0.5, swipeAt + 0.15)} y={380} />
                    <SwipeFinger p={ramp(t, 0.7, 1.4)} y={380} />
                    <SwipeFinger p={ramp(t, 2.1, 2.8)} y={380} />
                  </BigPhone>
                </>
              );
            })()}
          </Shot>

          {/* ===== o06〜o07：「やっぱり、おじさんはダメか」→「大間違い」 ===== */}
          <Shot t={t} w={win('o06', 'o07', 0.3, 0.4)} enter="whipL" exit="blur" cam={[1.05, 1.0]}>
            {(() => {
              const no = P('o07', 0.2, 0.35);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={900} rx={420} ry={40} fill="rgba(0,0,0,0.45)" />
                    <Fig t={t} x={960} y={900} s={2.6} color={MAN} droop={1 - 0.8 * no} lean={-0.15 + 0.15 * no} />
                  </svg>
                  <div style={{transform: `translateX(${no > 0 && no < 1 ? Math.sin(t * 80) * 10 : 0}px)`, position: 'absolute', inset: 0}}>
                    <Say x={960} y={110} p={P('o06', 0, 0.4)} lines={['やっぱり、おじさんはダメか']} size={60} think />
                  </div>
                  <Stamp x={960} y={360} p={no} text="大間違い" color={NG} size={120} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o08〜o09：男の人気は 50歳前後まで上がり続ける（傾向の線） ===== */}
          <Shot t={t} w={win('o08', 'o09', 0.3, 0.4)} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, -30]}>
            {(() => {
              const pm = ramp(t, S('o08') + 0.2, S('o08') + 2.4);
              const hq = P('o09', 0.4, 1.4);
              return (
                <>
                  <PopChart p={0} pm={pm} />
                  <Tag x={1238} y={120} o={ramp(t, S('o08') + 2.0, S('o08') + 2.4)} text="50歳前後で頂点" color={C.goldHi} size={40} w={500} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={P('o09', 0, 0.4)}>
                      <Fig t={t} x={1720} y={880} s={1.5} color={WOMAN} female dir={-1} />
                      <Heart x={1680 - 430 * out3(hq)} y={600 - 280 * out3(hq) - Math.sin(hq * Math.PI) * 80} s={1.2} color={APP} o={hq > 0 ? 1 : 0} />
                      {hq >= 1 && <circle cx={1238} cy={340} r={30 + 40 * ((t * 1.2) % 1)} fill="none" stroke={APP} strokeWidth={4} opacity={1 - ((t * 1.2) % 1)} />}
                    </g>
                  </svg>
                  <Tag x={1700} y={940} o={P('o09', 1.0, 0.4)} text="嫌っていない" color={APP} size={40} w={380} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o10〜o11：40代のカードだけが、中身を見られる前に次々消される。アプリの残酷な仕組み ===== */}
          <Shot t={t} w={win('o10', 'o11', 0.3, 0.35)} enter="whipL" exit="zoomOut" cam={[1.0, 1.06]}>
            {(() => {
              const cards = [0, 1, 2, 3];
              const tilt = P('o11', 0.2, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 仕組み：歯車が回る */}
                    <g opacity={tilt}>
                      <Gear x={560} y={300} r={130} rot={t * 30} />
                      <Gear x={430} y={520} r={90} n={8} rot={-t * 44} color={NG} />
                      <Gear x={1380} y={320} r={110} rot={-t * 36} color={NG} />
                      <Gear x={1500} y={560} r={80} n={8} rot={t * 50} />
                    </g>
                    {/* 消されたカードの山（左） */}
                    {cards.map((i) => {
                      const q = P('o10', 0.6 + i * 0.85, 0.5);
                      return q > 0 ? <rect key={i} x={260 - i * 6} y={680 - i * 18} width={260} height={150} rx={14} fill="#1d243d" stroke="rgba(255,77,77,0.6)" strokeWidth={3} transform={`rotate(${-8 + i * 5},390,760)`} opacity={q * (1 - tilt)} /> : null;
                    })}
                  </svg>
                  <Tag x={390} y={880} o={P('o10', 0.8, 0.4) * (1 - tilt)} text="中身は未読のまま" color={NG} size={38} w={420} />
                  <BigPhone x={960} y={450} s={1 - 0.2 * tilt} tilt={-6 * tilt} glow={0.3 + 0.7 * tilt}>
                    <AppBar />
                    {cards.slice().reverse().map((i) => {
                      const sw = -out3(P('o10', 0.4 + i * 0.85, 0.4));
                      return <ProfileCard key={i} t={t} age="40代" name={['Kさん', 'Yさん', 'Sさん', 'Tさん'][i]} lines={['…', '…']} mood={(['plain', 'selfie', 'blank', 'dark'] as const)[i]} swipe={sw} ph={i} ageGlow={0.6} o={sw > -0.99 ? 1 : 0} />;
                    })}
                    <div style={{position: 'absolute', inset: 0, background: `rgba(255,40,60,${0.18 * tilt})`}} />
                  </BigPhone>
                  <Tag x={960} y={60} o={tilt} text="マッチングアプリという場所の" color={NG} size={40} w={800} />
                  <div style={{position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: SERIF, fontSize: 84, color: NG, letterSpacing: 10, opacity: P('o11', 1.0, 0.4), textShadow: `0 0 30px ${NG}`}}>残酷な仕組み</div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o12〜o13：ただの出会いの場ではない。年上の男の「いちばんの武器」を奪い取る ===== */}
          <Shot t={t} w={win('o12', 'o13', 0.3, 0.35)} enter="zoom" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const suck = P('o13', 0.2, 1.0);
              const ox = 640 + (1400 - 640) * out3(suck), oy = 640 - 140 * out3(suck) - Math.sin(suck * Math.PI) * 160;
              return (
                <>
                  <Tag x={700} y={70} o={P('o12', 0, 0.35)} text="ただの出会いの場" color={APP} size={56} w={800} strike={P('o12', 1.0, 0.5)} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={520} y={900} s={2.4} color={MAN} reach={0.5 * (1 - suck)} lean={0.2 * suck} />
                    {suck < 1 && (
                      <g transform={`translate(${ox},${oy}) scale(${1 - 0.8 * suck})`}>
                        <circle r={90 + 6 * Math.sin(t * 5)} fill={C.goldHi} opacity={0.25} style={{filter: 'blur(14px)'}} />
                        <circle r={54} fill={C.goldHi} style={{filter: `drop-shadow(0 0 24px ${C.gold})`}} />
                        <path d="M-22,10 L0,-28 L22,10 Z" fill="#3a2a18" opacity={0.7} />
                      </g>
                    )}
                    {suck > 0 && suck < 1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={ox - 60 * i * (1 - suck)} cy={oy + Math.sin(i) * 20} r={10 - i * 1.5} fill={C.goldHi} opacity={0.5 - i * 0.08} />)}
                  </svg>
                  <Tag x={640} y={400} o={P('o13', 0, 0.3) * (1 - suck)} text="いちばんの武器" color={C.goldHi} size={44} w={460} />
                  <BigPhone x={1400} y={500} s={0.82} glow={0.5 + 0.5 * suck} tilt={Math.sin(t * 2) * 2}>
                    <AppBar />
                    <svg width={390} height={780} style={{position: 'absolute'}}>
                      {[0, 1, 2, 3, 4].map((i) => <Heart key={i} x={60 + i * 68} y={720 - ((t * 60 + i * 70) % 560)} s={0.7} color={APP} o={(1 - suck) * 0.7} />)}
                      <circle cx={195} cy={390} r={140 * suck} fill="none" stroke={C.goldHi} strokeWidth={6} opacity={suck * (1 - suck) * 3} />
                    </svg>
                  </BigPhone>
                </>
              );
            })()}
          </Shot>

          {/* ===== o14〜o16：同世代の群れ（身内）と「別の生き物」。「おじさん」ラベルを貼られて一括削除 ===== */}
          <Shot t={t} w={win('o14', 'o16', 0.3, 0.4)} enter="whipR" exit="whipL" cam={[1.02, 1.0]}>
            {(() => {
              const ring = P('o14', 0.3, 0.8);
              const other = P('o15', 0.2, 0.6);
              const lab = P('o16', 2.0, 0.35);
              const sel = ramp(t, delAt - 1.2, delAt - 0.8);
              const del = ramp(t, delAt - 0.1, delAt + 0.4);
              const women = [[360, 0], [470, 1], [580, 0], [690, 1], [800, 0], [420, 1], [640, 0]];
              const men = [1200, 1330, 1460, 1590, 1720];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={580} cy={800} rx={330 * ring} ry={110 * ring} fill="rgba(255,90,122,0.12)" stroke={APP} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 30} opacity={ring} />
                    {women.map(([x, fm], i) => <Fig key={i} t={t} x={x} y={i > 4 ? 760 : 840} s={i > 4 ? 1.0 : 1.2} color={fm ? WOMAN : PEER} female={!!fm} ph={i * 0.9} o={P('o14', i * 0.08, 0.4)} dir={x > 580 ? -1 : 1} />)}
                    {/* 間の見えない壁 */}
                    <line x1={1030} y1={260} x2={1030} y2={900} stroke="rgba(255,245,230,0.4)" strokeWidth={4} strokeDasharray="16 14" opacity={other} />
                    <g opacity={other * (1 - del)} transform={`translate(${1460 * del},${560 * del}) scale(${1 - 0.9 * del})`}>
                      {sel > 0 && <rect x={1110} y={470} width={700} height={400} rx={14} fill={`rgba(255,77,77,${0.12 * sel})`} stroke={NG} strokeWidth={5} strokeDasharray="20 12" strokeDashoffset={-t * 60} opacity={sel} />}
                      {men.map((x, i) => <Fig key={i} t={t} x={x} y={840} s={1.25} color={lab > 0.5 ? OLD : OTHER} ph={i * 1.3} dir={-1} />)}
                    </g>
                    {del > 0 && del < 1 && Array.from({length: 18}, (_, i) => {
                      const an = (i / 18) * Math.PI * 2;
                      return <rect key={i} x={1460 + Math.cos(an) * 400 * del} y={670 + Math.sin(an) * 260 * del} width={18} height={18} fill={NG} opacity={1 - del} transform={`rotate(${i * 30 + t * 200},${1460 + Math.cos(an) * 400 * del},${670 + Math.sin(an) * 260 * del})`} />;
                    })}
                  </svg>
                  <Tag x={580} y={300} o={P('o14', 1.0, 0.4)} text="同じ世代＝身内" color={APP} size={46} w={520} />
                  <Tag x={1460} y={300} o={other * (1 - cl(lab * 4))} text="別の生き物" color={OTHER} size={46} w={460} />
                  {/* 「おじさん」ラベル（付箋が貼られる） */}
                  {lab > 0 && del < 1 && (
                    <div style={{position: 'absolute', left: 1460 - 230, top: 330, width: 460, textAlign: 'center', opacity: cl(lab * 2) * (1 - del), transform: `scale(${1.8 - 0.8 * out3(lab)}) rotate(-5deg)`}}>
                      <span style={{display: 'inline-block', fontFamily: SERIF, fontSize: 84, color: '#2a1a10', background: '#ffd98a', padding: '8px 40px', borderRadius: 8, letterSpacing: 8, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>おじさん</span>
                    </div>
                  )}
                  {/* 削除の確認ボタン */}
                  <div style={{position: 'absolute', left: 1260, top: 930, width: 400, textAlign: 'center', opacity: sel * (1 - del), fontFamily: SANS, fontSize: 34, color: '#fff'}}>
                    <span style={{padding: '12px 36px', borderRadius: 40, background: NG, transform: `scale(${1 - 0.1 * ramp(t, delAt - 0.4, delAt - 0.1)})`, display: 'inline-block'}}>まとめて削除</span>
                  </div>
                  <Stamp x={1460} y={600} p={ramp(t, delAt + 0.05, delAt + 0.35)} text="一括削除" color={NG} size={110} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o17：もう1つ、致命的な罠 ===== */}
          <Shot t={t} w={win('o17', 'o17', 0.3, 0.3)} enter="whipR" exit="fade" cam={[1.06, 1.0]}>
            <FaceDown t={t} x={720} y={170} w={340} h={480} p={P('o17', 0, 0.5)} mark="罠" />
            <FaceDown t={t} x={1200} y={170} w={340} h={480} p={P('o17', 0.6, 0.5)} mark="罠" ph={1} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: SERIF, fontSize: 90, color: '#fff', letterSpacing: 8, opacity: P('o17', 0.9, 0.4)}}>
              もう<span style={{color: NG, textShadow: `0 0 30px ${NG}`}}>1つ</span>
            </div>
          </Shot>

          {/* ===== o18〜o21：リアル（雰囲気で先制パンチ）とアプリ（年齢の数字で一発アウト）の対比 ===== */}
          <Shot t={t} w={win('o18', 'o21', 0.3, 0.4)} enter="fade" exit="whipL" cam={[1.0, 1.03]}>
            {(() => {
              const app = ramp(t, S('o20') - 0.3, S('o20') + 0.3);
              const lo = 1 - 0.65 * app, ro = 0.35 + 0.65 * app;
              const punch = P('o19', 3.0, 0.6);
              const boom = ramp(t, kw('o20', 'ドカン') - 0.35, kw('o20', 'ドカン'));
              const out = ramp(t, outAt - 0.3, outAt);
              const sw = -out3(ramp(t, outAt + 0.4, outAt + 0.9));
              const traits = ['落ち着き', '余裕', '清潔感'];
              return (
                <>
                  {/* 左：リアル */}
                  <div style={{position: 'absolute', left: 70, top: 110, width: 870, height: 820, borderRadius: 18, overflow: 'hidden', border: `1.5px solid ${C.gold}`, background: 'rgba(30,22,20,0.55)', opacity: lo}}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: SANS, fontSize: 40, color: C.goldHi, letterSpacing: 12}}>リアル</div>
                    <svg width={870} height={820} style={{position: 'absolute'}}>
                      <ellipse cx={300} cy={420} rx={220 + 20 * Math.sin(t * 2)} ry={300} fill={C.goldHi} opacity={0.12 + 0.12 * P('o19', 0, 1)} style={{filter: 'blur(30px)'}} />
                      <Candle x={440} y={690} t={t} s={0.8} />
                      <Glass x={380} y={700} s={0.8} />
                      <rect x={0} y={700} width={870} height={120} fill="#1a1218" />
                      <Fig t={t} x={280} y={720} s={1.9} color={MAN} reach={0.3 * punch} />
                      <Fig t={t} x={640} y={720} s={1.8} color={WOMAN} female dir={-1} ph={2} lean={-0.1 * punch} />
                      {punch > 0 && <path d={`M360,420 Q450,${360 - 40 * punch} ${360 + 200 * punch},420`} fill="none" stroke={C.goldHi} strokeWidth={8} strokeLinecap="round" opacity={1 - P('o19', 4.6, 0.6)} />}
                      {punch >= 1 && <Heart x={640} y={300 - 20 * Math.sin(t * 3)} s={1.1} color={APP} o={P('o19', 3.6, 0.4)} />}
                      {/* 年齢は知らせる前（「？歳」） */}
                      <g opacity={P('o18', 1.0, 0.4) * (1 - P('o19', 2.8, 0.3))}><rect x={210} y={250} width={140} height={60} rx={10} fill="rgba(8,10,20,0.75)" stroke="rgba(255,245,230,0.4)" /><text x={280} y={292} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.dim}>？歳</text></g>
                    </svg>
                    {traits.map((s, i) => <Tag key={s} x={170 + i * 260} y={110} o={P('o19', 0.1 + i * 0.45, 0.3)} text={s} color={C.goldHi} size={40} w={260} />)}
                    <Tag x={435} y={190} o={P('o19', 3.0, 0.3)} text="先制パンチ" color={C.key} size={44} w={400} />
                  </div>
                  {/* 右：アプリ */}
                  <div style={{position: 'absolute', left: 980, top: 110, width: 870, height: 820, borderRadius: 18, overflow: 'hidden', border: `1.5px solid ${APP}`, background: 'rgba(30,14,26,0.55)', opacity: ro}}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: SANS, fontSize: 40, color: APP, letterSpacing: 12}}>アプリ</div>
                  </div>
                  <div style={{opacity: ro}}>
                    <BigPhone x={1415} y={540} s={0.78} glow={boom}>
                      <AppBar />
                      <ProfileCard t={t} age="44歳" name="Kさん" lines={intro} mood="plain" ageGlow={boom} swipe={sw} stamp="アウト" stampP={out} />
                      <SwipeFinger p={ramp(t, outAt + 0.3, outAt + 1.0)} y={380} />
                    </BigPhone>
                    {/* 名前の横にドカンと出る数字 */}
                    {boom > 0 && (
                      <div style={{position: 'absolute', left: 1000, right: 90, top: 190, textAlign: 'center', fontFamily: SERIF, fontSize: 230, color: C.key, opacity: cl(boom * 2) * (1 - out * 0.7),
                        transform: `scale(${2.2 - 1.2 * out3(boom)})`, textShadow: '0 0 50px rgba(255,90,30,0.85)', letterSpacing: 6}}>44歳</div>
                    )}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o22〜o24：2つの罠の札。重なる場所で戦う限り勝てない → 外に出れば勝てる ===== */}
          <Shot t={t} w={win('o22', 'o24', 0.3, 0.4)} enter="zoom" exit="blur" cam={[1.0, 1.03]}>
            {(() => {
              const mv = ramp(t, S('o23') - 0.2, S('o23') + 0.8);
              const outq = P('o24', 1.0, 2.2);
              const k = 1 - 0.55 * out3(mv);
              const cx1 = 560 + (330 - 560) * out3(mv), cx2 = 1360 + (1590 - 1360) * out3(mv);
              const zone = mv;
              const mx = 960 + 560 * out3(outq);
              return (
                <>
                  <div style={{position: 'absolute', left: cx1 - 260, top: 150 - 40 * mv, width: 520, height: 640, transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
                    <TrapCard t={t} x={260} y={0} p={P('o22', 0.1, 0.7)} n="罠①" title={['同世代', 'フィルター']} kind={1} glow={1 - P('o22', 2.2, 0.4)} />
                  </div>
                  <div style={{position: 'absolute', left: cx2 - 260, top: 150 - 40 * mv, width: 520, height: 640, transform: `scale(${k})`, transformOrigin: '50% 0%'}}>
                    <TrapCard t={t} x={260} y={0} p={P('o22', 2.2, 0.7)} n="罠②" title={['先制パンチの', '封鎖']} kind={2} ph={1.4} />
                  </div>
                  {zone > 0 && (
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <circle cx={840} cy={600} r={290 * zone} fill="rgba(255,77,77,0.13)" stroke={NG} strokeWidth={4} />
                      <circle cx={1080} cy={600} r={290 * zone} fill="rgba(255,77,77,0.13)" stroke={NG} strokeWidth={4} />
                      <text x={960} y={380} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={NG} opacity={zone * (1 - outq)} letterSpacing={6}>2つの罠が重なる場所</text>
                      {/* 外の明るい場所 */}
                      <ellipse cx={1600} cy={860} rx={260} ry={60} fill={OK} opacity={0.08 + 0.25 * P('o24', 0.2, 0.8)} style={{filter: 'blur(10px)'}} />
                      <Fig t={t} x={mx} y={860} s={1.6} color={MAN} walk={outq > 0 && outq < 1 ? 1 : 0} reach={outq > 0 ? 0 : 0.6} />
                      {outq === 0 && [0, 1, 2].map((i) => <text key={i} x={1010 + i * 26} y={560 - ((t * 60 + i * 30) % 90)} fontFamily={SANS} fontSize={28} fill="rgba(255,245,230,0.7)">あ</text>)}
                      {outq >= 1 && [0, 1, 2].map((i) => <Heart key={i} x={1460 + i * 90} y={620 - ((t * 50 + i * 40) % 120)} s={0.8} color={APP} o={P('o24', 3.2, 0.4)} />)}
                    </svg>
                  )}
                  <Tag x={1600} y={940} o={P('o24', 3.0, 0.4)} text="40代は普通に勝てる" color={OK} size={42} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o25〜o27：今日の予告（2つの仕組み・たった2つのアプリ〈名前は伏せる〉・写真／趣味欄／年収） ===== */}
          <Shot t={t} w={[S('o25') - 0.3, E('o27') + 0.45]} enter="whipR" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const c1 = P('o25', 0, 0.5), c2 = P('o26', 0, 0.5), c3 = P('o27', 0.3, 0.5);
              const items: [string, number][] = [['写真', kw('o27', '写真', false)], ['趣味欄', kw('o27', '趣味欄', false)], ['年収', kw('o27', '年収', false)]];
              const col = (x: number, o: number, n: string, label: string, child: React.ReactNode) => (
                <div style={{position: 'absolute', left: x - 280, top: 120, width: 560, height: 800, opacity: o, transform: `translateY(${(1 - out3(o)) * 60}px)`}}>
                  <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 34, color: C.gold, letterSpacing: 10}}>{n}</div>
                  <div style={{textAlign: 'center', fontFamily: SERIF, fontSize: 58, color: '#fff', marginTop: 10, whiteSpace: 'nowrap'}}>{label}</div>
                  <div style={{position: 'absolute', left: 0, top: 200, width: 560, height: 560}}>{child}</div>
                </div>
              );
              return (
                <>
                  {col(380, c1, '1', '2つの仕組み', (
                    <>
                      <div style={{position: 'absolute', left: 40, top: 20, width: 220, height: 300, borderRadius: 16, border: `3px solid ${NG}`, background: 'rgba(58,12,24,0.8)', transform: `rotate(-6deg) translateY(${Math.sin(t * 1.4) * 6}px)`, textAlign: 'center', fontFamily: SERIF, fontSize: 40, color: '#fff', paddingTop: 70, lineHeight: 1.4}}>罠①<br />同世代</div>
                      <div style={{position: 'absolute', left: 300, top: 40, width: 220, height: 300, borderRadius: 16, border: `3px solid ${NG}`, background: 'rgba(58,12,24,0.8)', transform: `rotate(6deg) translateY(${Math.sin(t * 1.4 + 1) * 6}px)`, textAlign: 'center', fontFamily: SERIF, fontSize: 40, color: '#fff', paddingTop: 70, lineHeight: 1.4}}>罠②<br />先制パンチ</div>
                    </>
                  ))}
                  {col(960, c2, '2', 'たった2つのアプリ', (
                    <>
                      {[0, 1].map((i) => (
                        <div key={i} style={{position: 'absolute', left: 60 + i * 230, top: 0, width: 200, height: 380, borderRadius: 34, border: '3px solid rgba(255,245,230,0.75)', background: 'linear-gradient(170deg, #22183a, #0c0a18)',
                          transform: `rotate(${i ? 5 : -5}deg) translateY(${Math.sin(t * 1.6 + i) * 8}px)`, boxShadow: `0 0 40px rgba(255,90,122,0.4)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                          <svg width={90} height={90} viewBox="-45 -45 90 90"><path transform={`scale(${1.3 + 0.08 * Math.sin(t * 5 + i)})`} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={APP} /></svg>
                          <div style={{marginTop: 20, fontFamily: SERIF, fontSize: 64, color: '#fff', letterSpacing: 4}}>？？</div>
                        </div>
                      ))}
                    </>
                  ))}
                  {col(1540, c3, '3', '女性が先に見ている所', (
                    <div style={{position: 'absolute', left: 90, top: 0, width: 380, height: 520, borderRadius: 24, background: '#161c33', border: '2px solid rgba(255,245,230,0.5)', overflow: 'hidden'}}>
                      {items.map(([s, at2], i) => {
                        const on = ramp(t, at2 - 0.1, at2 + 0.3);
                        const box = i === 0 ? {left: 20, top: 20, width: 340, height: 250} : {left: 20, top: 290 + (i - 1) * 110, width: 340, height: 90};
                        return (
                          <div key={s} style={{position: 'absolute', ...box, borderRadius: 14, background: i === 0 ? 'linear-gradient(160deg,#39425e,#1a2036)' : 'rgba(255,255,255,0.06)', border: `3px solid ${on > 0.05 ? C.key : 'rgba(255,255,255,0.15)'}`,
                            boxShadow: on > 0.05 ? `0 0 ${30 * on}px rgba(255,122,46,0.7)` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 44, color: on > 0.05 ? '#fff' : 'rgba(255,255,255,0.35)', letterSpacing: 6}}>{s}</div>
                        );
                      })}
                    </div>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== タイトル：スマホとハート。「40代が勝てる」「アプリは2つだけ」 ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.05, 1.0]}>
            {(() => {
              const p1 = ramp(t, tA + 0.2, tA + 1.0), p2 = ramp(t, tA + 0.8, tA + 1.6), p3 = ramp(t, tA + 1.5, tA + 2.3), p4 = ramp(t, tA + 2.2, tA + 3.2);
              const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 6)) * p4;
              return (
                <AbsoluteFill>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform={`translate(960,470) rotate(${t * 5})`} opacity={0.3 * p1}>
                      {Array.from({length: 14}, (_, i) => { const an = (i * Math.PI * 2) / 14; return <Heart key={i} x={Math.cos(an) * 520} y={Math.sin(an) * 520} s={0.7} color={i % 2 ? APP : C.goldHi} outline />; })}
                      <circle r={520} fill="none" stroke={C.gold} strokeWidth={1.5} strokeDasharray="6 14" />
                    </g>
                  </svg>
                  {[0, 1].map((i) => (
                    <div key={i} style={{position: 'absolute', left: i ? 1660 : 30, top: 300, width: 220, height: 420, borderRadius: 40, border: '4px solid rgba(255,245,230,0.75)', background: 'linear-gradient(170deg, #22183a, #0c0a18)',
                      opacity: p4, transform: `rotate(${i ? 9 : -9}deg) translateY(${(1 - out3(p4)) * 80 + Math.sin(t * 1.5 + i) * 8}px)`, boxShadow: `0 0 ${50 + 20 * Math.sin(t * 6)}px rgba(255,90,122,0.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      <svg width={140} height={140} viewBox="-50 -50 100 100"><path transform={`scale(${1.4 * beat})`} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={APP} style={{filter: `drop-shadow(0 0 14px ${APP})`}} /></svg>
                      <div style={{position: 'absolute', top: 18, left: 75, width: 80, height: 10, borderRadius: 5, background: 'rgba(255,245,230,0.4)'}} />
                    </div>
                  ))}
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{textAlign: 'center', marginTop: -130}}>
                      <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, marginBottom: 36, opacity: p1}}>恋と欲の化学</div>
                      <div style={{fontFamily: SERIF, fontSize: 120, color: C.ink, letterSpacing: 10, opacity: p2, transform: `translateX(${(1 - p2) * -40}px)`, whiteSpace: 'nowrap'}}>
                        <span style={{color: C.goldHi}}>40代</span>が勝てる
                      </div>
                      <div style={{fontFamily: SERIF, fontSize: 140, letterSpacing: 10, marginTop: 14, opacity: p3, transform: `scale(${1.25 - 0.25 * out3(p3)})`, whiteSpace: 'nowrap',
                        background: `linear-gradient(100deg, ${APP2} 0%, ${APP} 40%, ${C.key} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,90,122,0.55))'}}>アプリは2つだけ</div>
                    </div>
                  </AbsoluteFill>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c0')} b={E('c0') + 0.2} no="通説の否定" num="00" title={['「40代は無理」「文章を磨けばいい」、', 'どちらも間違い']} size={66} color={APP} />

          {/* ===== 001：2つの道に分かれる ===== */}
          <Shot t={t} w={win('001', '001', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const wk = P('001', 0, 2.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M860,1000 L1060,1000 L1010,620 L910,620 Z" fill="#232a44" />
                    <path d="M910,620 L520,300 L420,330 L860,640 Z" fill="#232a44" opacity={P('001', 1.0, 0.6)} />
                    <path d="M1010,620 L1400,300 L1500,330 L1060,640 Z" fill="#232a44" opacity={P('001', 1.0, 0.6)} />
                    <path d="M960,1000 L960,640" stroke="rgba(255,245,230,0.3)" strokeWidth={6} strokeDasharray="30 24" />
                    <Fig t={t} x={960} y={960 - 260 * wk} s={1.7 - 0.6 * wk} color={MAN} walk={wk < 1 ? 1 : 0} />
                  </svg>
                  <Tag x={470} y={200} o={P('001', 1.4, 0.4)} text="道 1" color={COLD2} size={46} w={300} />
                  <Tag x={1450} y={200} o={P('001', 1.8, 0.4)} text="道 2" color={C.key} size={46} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 002〜004：心が折れてあきらめる道。そっとアプリを消す ===== */}
          <Shot t={t} w={win('002', '004', 0.3, 0.35)} enter="whipL" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const del = P('004', 1.0, 0.5);
              const dlg = P('004', 0.2, 0.3) * (1 - del);
              return (
                <>
                  <Tag x={560} y={60} o={P('002', 0, 0.4)} text="1つ目：あきらめる道" color={COLD2} size={48} w={700} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={520} y={920} s={2.3} color={MAN} droop={0.9} reach={0.4 * P('004', 0, 0.4)} />
                  </svg>
                  <Say x={560} y={200} p={P('003', 0, 0.35)} lines={['どうせ若いイケメンには', '勝てない']} size={44} think />
                  <Say x={560} y={460} p={P('003', 1.3, 0.35) * (1 - P('004', 0, 0.3))} lines={['この年でアプリは無理だ']} size={44} think />
                  <BigPhone x={1340} y={470} s={0.85} glow={0.2}>
                    <div style={{position: 'absolute', left: 30, top: 80, display: 'grid', gridTemplateColumns: 'repeat(4, 72px)', gap: 18}}>
                      {Array.from({length: 16}, (_, i) => {
                        const me = i === 5;
                        const jig = me ? Math.sin(t * 22) * 4 * P('004', 0, 0.2) : 0;
                        return (
                          <div key={i} style={{width: 72, height: 72, borderRadius: 18, background: me ? `linear-gradient(160deg, ${APP2}, ${APP})` : `rgba(255,255,255,${0.07 + (i % 3) * 0.03})`,
                            transform: `rotate(${jig}deg) scale(${me ? 1 - del : 1})`, opacity: me ? 1 - del : 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                            {me && <svg width={44} height={44} viewBox="-22 -22 44 44"><path transform="scale(0.55) translate(0,-14)" d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill="#fff" /></svg>}
                          </div>
                        );
                      })}
                    </div>
                    {dlg > 0 && (
                      <div style={{position: 'absolute', left: 40, right: 40, top: 360, padding: '26px 20px', borderRadius: 22, background: 'rgba(40,44,66,0.97)', textAlign: 'center', fontFamily: SANS, color: '#fff', opacity: dlg}}>
                        <div style={{fontSize: 28}}>アプリを削除しますか？</div>
                        <div style={{marginTop: 18, display: 'inline-block', padding: '8px 30px', borderRadius: 20, background: NG, fontSize: 26}}>削除</div>
                      </div>
                    )}
                  </BigPhone>
                </>
              );
            })()}
          </Shot>

          {/* ===== 005〜008：見当違いの努力。1通目を長く、共通点を3つ、自己紹介を書き足す ===== */}
          <Shot t={t} w={win('005', '008', 0.3, 0.35)} enter="whipL" exit="zoomOut" cam={[1.0, 1.04]}>
            {(() => {
              const grow = ramp(t, S('006'), E('006') + 0.2);
              const msg = ['はじめまして！プロフィールを', '拝見しました。山登りがお好き', 'なのですね。私も学生時代に…', '休日はゴルフや映画鑑賞を…', 'もしよろしければ、まずは…'];
              const nShow = Math.ceil(grow * msg.length);
              const pts = ['山登り', 'カフェ巡り', '映画'];
              const adds = ['自己紹介', '学歴', '仕事', '誠実さ'];
              return (
                <>
                  <Tag x={1340} y={60} o={P('005', 0, 0.4)} text="2つ目：見当違いの努力" color={C.key} size={48} w={760} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={1500} y={920} s={2.0} color={MAN} reach={0.55 + 0.05 * Math.sin(t * 9)} dir={-1} lean={0.2} />
                  </svg>
                  <BigPhone x={620} y={480} s={0.95} glow={0.3}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 26, color: APP2, borderBottom: '1px solid rgba(255,255,255,0.08)'}}>メッセージを作成</div>
                    {/* 007：相手のプロフィールの共通点に印 */}
                    <div style={{position: 'absolute', left: 20, right: 20, top: 92, padding: '14px 18px', borderRadius: 16, background: 'rgba(255,255,255,0.06)', opacity: P('007', 0, 0.4) * (1 - P('008', 0, 0.4))}}>
                      <div style={{fontFamily: SANS, fontSize: 20, color: APP2}}>お相手のプロフィール</div>
                      {pts.map((s, i) => {
                        const on = P('007', 1.0 + i * 0.6, 0.3);
                        return <div key={s} style={{marginTop: 8, fontFamily: SANS, fontSize: 28, color: '#fff', display: 'flex', alignItems: 'center', gap: 12}}>
                          <span style={{width: 34, height: 34, borderRadius: 17, border: `3px solid ${C.key}`, color: C.key, fontSize: 22, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', opacity: on}}>{i + 1}</span>{s}</div>;
                      })}
                    </div>
                    {/* 006：どんどん長くなる1通目 */}
                    <div style={{position: 'absolute', left: 20, right: 20, top: P('007', 0, 0.4) * (1 - P('008', 0, 0.4)) > 0.5 ? 330 : 100, padding: '16px 18px', borderRadius: 20, background: '#e9dcc0', color: '#2a2016', fontFamily: SANS, fontSize: 23, lineHeight: 1.6, opacity: P('006', 0, 0.3) * (1 - P('008', 0, 0.4))}}>
                      {msg.slice(0, Math.max(1, nShow)).map((s, i) => <div key={i} style={{whiteSpace: 'nowrap', overflow: 'hidden'}}>{s}</div>)}
                      <span style={{opacity: Math.sin(t * 8) > 0 ? 1 : 0}}>｜</span>
                    </div>
                    {/* 008：書き足されて積み上がる自己紹介 */}
                    {adds.map((s, i) => {
                      const q = P('008', 0.2 + i * 0.9, 0.4);
                      return q > 0 ? <div key={s} style={{position: 'absolute', left: 30, right: 30, top: 640 - (i + 1) * 120 + (1 - q) * -200, height: 100, borderRadius: 16, background: 'rgba(36,44,74,0.95)', border: `2px solid ${C.gold}`, opacity: q,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIFB, fontSize: 36, color: '#fff', letterSpacing: 4}}>{s}</div> : null;
                    })}
                  </BigPhone>
                  <Tag x={1100} y={250} o={P('006', 0.4, 0.4) * (1 - P('007', 0, 0.3))} text="長く、丁寧に" color={C.key} size={40} w={360} />
                  <Tag x={1100} y={250} o={P('007', 1.0, 0.4) * (1 - P('008', 0, 0.3))} text="共通点を3つ" color={C.key} size={40} w={360} />
                  <Tag x={1100} y={250} o={P('008', 0.4, 0.4)} text="必死に書き足す" color={C.key} size={40} w={380} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 009〜011：どちらも方向違い。価値を知らない男／どこで切られているかを知らない男 ===== */}
          <Shot t={t} w={win('009', '011', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const l = P('010', 0, 0.4) * (1 - P('011', 0, 0.4)), r = P('011', 0, 0.4);
              const cut = P('011', 2.0, 0.5);
              const steps = ['年齢', '写真', '趣味', '自己紹介', '1通目'];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - 0.6 * r}>
                      {/* 隠れたままの本当の価値 */}
                      <circle cx={480} cy={520} r={200 + 10 * Math.sin(t * 2)} fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="10 12" opacity={0.2 + 0.6 * l} />
                      <Fig t={t} x={480} y={880} s={2.1} color={MAN} droop={0.9} />
                    </g>
                    <g opacity={1 - 0.6 * l}>
                      <Fig t={t} x={1440} y={880} s={2.1} color={MAN} reach={0.6} lean={0.2} dir={-1} />
                    </g>
                  </svg>
                  <Tag x={480} y={200} o={0.4 + 0.6 * l} text="本当の価値を知らない" color={C.goldHi} size={42} w={560} />
                  <Tag x={1440} y={200} o={0.4 + 0.6 * r} text="どこで切られているかを知らない" color={C.key} size={42} w={720} />
                  {/* 011：女性が見る順番。年齢で切られ、文章までたどり着かない */}
                  <div style={{position: 'absolute', left: 1040, top: 320, width: 800, opacity: r}}>
                    <div style={{display: 'flex', gap: 10}}>
                      {steps.map((s, i) => {
                        const after = i >= 1 && cut > 0.5;
                        return <div key={s} style={{flex: 1, padding: '14px 0', textAlign: 'center', borderRadius: 10, fontFamily: SANS, fontSize: 28, color: after ? 'rgba(255,255,255,0.3)' : '#fff',
                          background: i === 0 ? 'rgba(255,77,77,0.3)' : i >= 3 ? 'rgba(255,122,46,0.18)' : 'rgba(255,255,255,0.08)', border: `2px solid ${i === 0 ? NG : 'rgba(255,255,255,0.2)'}`, whiteSpace: 'nowrap'}}>{s}</div>;
                      })}
                    </div>
                    <svg width={800} height={120} style={{position: 'absolute', left: 0, top: -30}}>
                      <line x1={158} y1={0} x2={158} y2={120 * cut} stroke={NG} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${NG})`}} />
                    </svg>
                    <div style={{marginTop: 20, marginLeft: 420, fontFamily: SANS, fontSize: 26, color: C.key, opacity: P('011', 1.0, 0.4)}}>↑ 必死に磨いている所</div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 012〜013：渾身のラブレターは開封されずにゴミ箱行き。恋愛対象外フォルダにぶち込まれる ===== */}
          <Shot t={t} w={win('012', '013', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const th = ramp(t, trashAt - 0.9, trashAt);
              const sw2 = P('013', 0, 0.3);
              const fq = ramp(t, fold1 - 0.8, fold1);
              const lid = ramp(t, fold1 + 0.1, fold1 + 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - sw2}>
                      <Trash x={1250} y={880} s={1.3} lid={th < 1 ? th : 1 - ramp(t, trashAt, trashAt + 0.3)} glow={ramp(t, trashAt, trashAt + 0.1) * (1 - ramp(t, trashAt + 0.6, trashAt + 1.2))} />
                      {th < 1 && <Envelope x={520 + (1250 - 520) * th} y={420 - Math.sin(th * Math.PI) * 260 + th * 200} s={1.2 - 0.6 * th} rot={th * 260} />}
                      {th < 0.05 && <Fig t={t} x={330} y={900} s={2.0} color={MAN} reach={0.7} />}
                    </g>
                    <g opacity={sw2}>
                      <NGFolder x={1150} y={560} s={1.5} fill={fq} lid={lid} />
                      {fq < 1 && (
                        <g transform={`translate(${520 + (1150 - 520) * fq},${400 + 150 * fq - Math.sin(fq * Math.PI) * 120}) scale(${1 - 0.5 * fq}) rotate(${-10 + 20 * fq})`}>
                          <rect x={-120} y={-170} width={240} height={340} rx={18} fill="#161c33" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                          <rect x={-120} y={-170} width={240} height={220} rx={18} fill="#2a3150" />
                          <text x={-96} y={30} fontFamily={SANS} fontSize={44} fill={C.key}>44歳</text>
                        </g>
                      )}
                    </g>
                  </svg>
                  <Tag x={520} y={150} o={P('012', 0.2, 0.4) * (1 - sw2)} text="渾身のラブレター" color={APP} size={44} w={480} />
                  <Stamp x={1250} y={420} p={ramp(t, trashAt, trashAt + 0.3) * (1 - sw2)} text="未開封" color={NG} size={70} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 014〜015：間違った戦場で、間違った努力 ===== */}
          <Shot t={t} w={win('014', '015', 0.3, 0.5)} enter="zoom" exit="iris" cam={[1.02, 1.08, 0, -20]}>
            {(() => {
              const z = P('015', 0, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={160} y={600} width={760} height={320} rx={20} fill="rgba(255,122,46,0.08)" stroke={C.key} strokeWidth={3} strokeDasharray="14 10" />
                    <Fig t={t} x={540} y={860} s={1.9} color={MAN} reach={0.6 + 0.08 * Math.sin(t * 10)} />
                    {Array.from({length: 10}, (_, i) => {
                      const q = ((t * 0.9 + i * 0.13) % 1);
                      return <text key={i} x={600 + q * 300} y={600 - q * 200 + Math.sin(i * 3) * 40} fontFamily={SANS} fontSize={34} fill="rgba(255,245,230,0.8)" opacity={1 - q}>{'文章誠実丁寧共通点'[i % 9]}</text>;
                    })}
                    {/* 本当に切られている場所（遠く） */}
                    <rect x={1180} y={360} width={560} height={300} rx={20} fill="rgba(255,77,77,0.10)" stroke={NG} strokeWidth={4} />
                    <text x={1460} y={540} textAnchor="middle" fontFamily={SERIF} fontSize={120} fill={NG} opacity={0.7 + 0.3 * Math.sin(t * 3)}>？</text>
                  </svg>
                  <Tag x={540} y={300} o={1} text="あなたが戦っている場所" color={C.key} size={36} w={520} />
                  <Tag x={1460} y={290} o={1} text="女性が切っている場所" color={NG} size={36} w={480} />
                  <Tag x={960} y={120} o={z} text="アプリで負け続ける40代の正体" color={C.goldHi} size={50} w={900} />
                </>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" num="01" title={['男の人気は、', '50歳まで上がり続ける']} size={80} color={C.goldHi} />

          {/* ===== 101：「年を取るとモテない」という思い込みをぶち壊す ===== */}
          <Shot t={t} w={win('101', '101', 0.3, 0.3)} enter="zoom" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const br = P('101', 1.4, 1.2);
              const s = '年を取るとモテない';
              return (
                <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', whiteSpace: 'nowrap'}}>
                  {s.split('').map((ch, i) => {
                    const r = rng(i + 3);
                    const dx = (r() - 0.5) * 900 * br, dy = (r() * 500 - 420) * br, rot = (r() - 0.5) * 220 * br;
                    return <span key={i} style={{display: 'inline-block', fontFamily: SERIF, fontSize: 130, color: br > 0 ? '#ffd0d0' : '#fff', opacity: 1 - br * 0.9, transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)`,
                      textShadow: '0 0 26px rgba(255,214,150,0.35)', letterSpacing: 6}}>{ch}</span>;
                  })}
                  <svg width={1920} height={300} style={{position: 'absolute', left: 0, top: -60, opacity: P('101', 1.2, 0.2) * (1 - br)}}>
                    <path d="M560,40 L700,140 L640,170 L820,260 M1100,30 L1020,150 L1160,180 L1080,280" stroke="#fff" strokeWidth={5} fill="none" />
                  </svg>
                  <div style={{marginTop: 30, fontFamily: SANS, fontSize: 40, color: C.dim, letterSpacing: 10, opacity: 1 - br}}>という思い込み</div>
                </div>
              );
            })()}
          </Shot>

          {/* ===== 102：アメリカの研究。4都市の出会い系サイトで「誰が誰にメッセージを送っているか」 ===== */}
          <Shot t={t} w={win('102', '102', 0.3, 0.3)} enter="whipL" exit="blur" cam={[1.0, 1.05]}>
            {(() => {
              const nodes: [number, number, string][] = [[420, 420, 'ニューヨーク'], [900, 300, 'シカゴ'], [1400, 440, ''], [1000, 700, '']];
              return (
                <>
                  <Tag x={960} y={60} o={P('102', 0, 0.4)} text="アメリカの研究チーム／4都市の出会い系サイト" color={C.gold} size={40} w={1100} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {nodes.map(([x, y], i) => nodes.slice(i + 1).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="rgba(255,245,230,0.15)" strokeWidth={2} />))}
                    {nodes.map(([x, y, n], i) => {
                      const o = P('102', 0.4 + i * 0.35, 0.4);
                      return (
                        <g key={i} opacity={o}>
                          <circle cx={x} cy={y} r={110 + 6 * Math.sin(t * 2 + i)} fill="rgba(217,179,106,0.08)" stroke={C.gold} strokeWidth={3} />
                          {Array.from({length: 8}, (_, k) => {
                            const an = (k / 8) * Math.PI * 2 + i;
                            return <circle key={k} cx={x + Math.cos(an) * 62} cy={y + Math.sin(an) * 62} r={13} fill={k % 2 ? WOMAN : MAN} />;
                          })}
                          {n && <text x={x} y={y + 160} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>{n}</text>}
                        </g>
                      );
                    })}
                    {/* 飛び交うメッセージ */}
                    {Array.from({length: 10}, (_, k) => {
                      const a = nodes[k % 4], b = nodes[(k + 1 + (k % 3)) % 4];
                      const q = (t * 0.55 + k * 0.17) % 1;
                      if (t < S('102') + 2.0) return null;
                      const x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q - Math.sin(q * Math.PI) * 60;
                      return <g key={k} transform={`translate(${x},${y}) scale(0.18)`} opacity={Math.sin(q * Math.PI)}><Envelope x={0} y={0} /></g>;
                    })}
                  </svg>
                  <Tag x={960} y={900} o={P('102', 3.6, 0.4)} text="誰が、誰にメッセージを送っているか" color={C.goldHi} size={42} w={900} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 103〜105：人気の推移。女性は18歳が頂点で下がり、男性は50歳前後で頂点 ===== */}
          <Shot t={t} w={win('103', '105', 0.3, 0.35)} enter="fade" exit="whipL" cam={[1.0, 1.04, 0, -20]}>
            {(() => {
              const pw = ramp(t, S('104') + 0.2, E('104') - 0.4), pm = ramp(t, S('105') + 0.8, E('105') - 0.6);
              return (
                <>
                  <PopChart p={pw} pm={pm} o={P('103', 0, 0.5)} />
                  <Tag x={470} y={225} o={ramp(t, S('104') + 0.6, S('104') + 1.0)} text="18歳がピーク" color={WOMAN} size={38} w={340} />
                  <Tag x={1238} y={190} o={ramp(t, E('105') - 0.8, E('105') - 0.4)} text="50歳前後で頂点" color={C.goldHi} size={42} w={460} />
                  <Tag x={960} y={60} o={P('103', 0.3, 0.4) * (1 - P('104', 0, 0.3))} text="残酷なほど、はっきりした差" color={NG} size={46} w={760} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 106：世界45か国・1万4,000人以上。女性は「年上の相手」を好む ===== */}
          <Shot t={t} w={win('106', '106', 0.3, 0.35)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const pref = P('106', 4.4, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Globe t={t} x={500} y={480} r={300} dots={globeDots} lit={ramp(t, S('106') + 0.6, S('106') + 2.0)} o={P('106', 0, 0.4)} />
                  </svg>
                  <div style={{position: 'absolute', left: 900, top: 110, width: 900, opacity: P('106', 0.4, 0.3)}}>
                    <CountUp t={t} a={S('106') + 0.6} to={45} unit="か国" label="世界" size={150} />
                  </div>
                  <div style={{position: 'absolute', left: 900, top: 380, width: 900, opacity: P('106', 1.6, 0.3)}}>
                    <CountUp t={t} a={S('106') + 1.8} to={14000} unit="人以上" style="man" size={150} dur={1.6} color={C.key} />
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: pref}}>
                    <Fig t={t} x={1150} y={900} s={1.3} color={WOMAN} female />
                    <Fig t={t} x={1600} y={900} s={1.45} color={MAN} dir={-1} ph={1} />
                    <path d={`M1210,700 Q1380,${620 - 10 * Math.sin(t * 3)} ${1210 + 330 * pref},700`} fill="none" stroke={APP} strokeWidth={6} strokeDasharray="14 10" />
                    <Heart x={1380} y={640} s={0.9} color={APP} o={pref} />
                  </svg>
                  <Tag x={1375} y={940} o={pref} text="どの国でも「年上の相手」" color={APP} size={38} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 107〜109：「40代・50代は不利」はただの思い込み。女性は年上の男を嫌っていない。男の価値は 50歳まで上がる ===== */}
          <Shot t={t} w={win('107', '109', 0.3, 0.35)} enter="zoom" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const b108 = P('108', 0, 0.4);
              return (
                <>
                  <Tag x={960} y={200} o={P('107', 0.2, 0.4) * (1 - b108)} text="「40代・50代は恋愛市場で不利」" color={OTHER} size={64} w={1300} strike={P('107', 2.4, 0.5)} />
                  <Stamp x={960} y={480} p={P('107', 2.6, 0.35) * (1 - b108)} text="ただの思い込み" color={NG} size={110} />
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: b108}}>
                    <Fig t={t} x={760} y={880} s={2.1} color={WOMAN} female />
                    <Fig t={t} x={1160} y={880} s={2.3} color={MAN} dir={-1} ph={1.5} />
                    <Heart x={960} y={420 - 10 * Math.sin(t * 3)} s={1.6} color={APP} o={P('108', 0.6, 0.4)} />
                  </svg>
                  <PopChart p={0} pm={1} o={0.35 * P('109', 0, 0.5)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 110〜111：上がり続けるなら、なぜアプリでボロ負けするのか ===== */}
          <Shot t={t} w={win('110', '111', 0.3, 0.35)} enter="whipR" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const q = P('110', 0.4, 1.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d={`M160,820 Q420,700 ${160 + 560 * q},${820 - 520 * q}`} fill="none" stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                    {q > 0.9 && <path d="M690,300 L730,290 L716,330" fill="none" stroke={C.goldHi} strokeWidth={12} strokeLinejoin="round" />}
                    <text x={960} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={260} fill={NG} opacity={P('110', 0.8, 0.4) * (0.75 + 0.25 * Math.sin(t * 4))} style={{filter: `drop-shadow(0 0 30px ${NG})`}}>？</text>
                  </svg>
                  <Tag x={440} y={200} o={P('110', 0.6, 0.4)} text="人気は50歳まで上がる" color={C.goldHi} size={40} w={560} />
                  <BigPhone x={1480} y={470} s={0.8} glow={0.6}>
                    <AppBar />
                    {[0, 1, 2, 3, 4].reverse().map((i) => {
                      const sw = -out3(P('111', 0.3 + i * 0.7, 0.35));
                      return <ProfileCard key={i} t={t} age="40代" name={['Kさん', 'Yさん', 'Sさん', 'Tさん', 'Nさん'][i]} lines={['…']} mood={(['plain', 'selfie', 'blank', 'dark', 'plain'] as const)[i]} swipe={sw} ageGlow={0.5} ph={i} o={sw > -0.99 ? 1 : 0} />;
                    })}
                  </BigPhone>
                  <Tag x={1480} y={70} o={P('111', 1.0, 0.4)} text="アプリでは、ボロ負け" color={NG} size={44} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 112〜113：答えは年齢そのものではなく、年齢の「見せ方」（背景：44歳が光るカード） ===== */}
          <Shot t={t} w={win('112', '113', 0.3, 0.35)} enter="fade" exit="fade" cam={[1.1, 1.0]}>
            <BigPhone x={960} y={470} glow={0.8}>
              <AppBar />
              <ProfileCard t={t} age="44歳" name="Kさん" lines={intro} ageGlow={0.6 + 0.4 * Math.sin(t * 3)} />
            </BigPhone>
          </Shot>

          {/* ===== 114：年上の魅力（金の輪）を、スマホの枠が発揮させる前に切り落とす ===== */}
          <Shot t={t} w={win('114', '114', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const fall = P('114', 2.2, 1.2);
              const fy = -900 + 1020 * out3(fall);
              const cut = fall >= 0.7;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {[0, 1, 2, 3].map((i) => (
                      <circle key={i} cx={960} cy={520} r={170 + i * 90 + 10 * Math.sin(t * 2 + i)} fill="none" stroke={C.goldHi} strokeWidth={6 - i} opacity={(0.7 - i * 0.12) * P('114', 0.2 + i * 0.3, 0.4) * (cut ? 1 - ramp(t, S('114') + 2.9, S('114') + 3.3) : 1)} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                    ))}
                    <Fig t={t} x={960} y={880} s={2.3} color={MAN} />
                    {/* 上から落ちてくるスマホの枠 */}
                    <g transform={`translate(960,${fy})`}>
                      <rect x={-260} y={-10} width={520} height={900} rx={60} fill="rgba(15,20,38,0.25)" stroke={APP} strokeWidth={10} style={{filter: `drop-shadow(0 0 20px ${APP})`}} />
                    </g>
                    {cut && [0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={700 - i * 30} y1={300 + i * 70} x2={620 - i * 50} y2={300 + i * 70} stroke={C.goldHi} strokeWidth={4} opacity={1 - ramp(t, S('114') + 3.2, S('114') + 4.0)} />)}
                  </svg>
                  <Tag x={420} y={180} o={P('114', 0.6, 0.4)} text="リアルなら武器" color={C.goldHi} size={44} w={460} />
                  <Tag x={1500} y={180} o={P('114', 2.6, 0.4)} text="アプリは切り落とす" color={APP} size={44} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 115：元凶は2つの罠 → 札が右上の罠トラッカーに収まる ===== */}
          <Shot t={t} w={win('115', '115', 0.3, 0.6)} enter="fade" exit="fade" cam={[1.0, 1.02]}>
            {(() => {
              const fly = ramp(t, E('115') - 1.0, E('115') - 0.2);
              const sc = 1 - 0.85 * out3(fly);
              const st = (x0: number, idx: number): React.CSSProperties => ({position: 'absolute', left: x0 + (1650 + idx * 220 - x0) * out3(fly) - 260, top: 200 - 230 * out3(fly), width: 520, height: 640, transform: `scale(${sc})`, transformOrigin: '50% 0%', opacity: 1 - ramp(t, E('115') - 0.4, E('115') - 0.1)});
              return (
                <>
                  <div style={st(620, 0)}><TrapCard t={t} x={260} y={0} p={P('115', 1.0, 0.6)} n="罠①" title={['同世代', 'フィルター']} kind={1} /></div>
                  <div style={st(1300, 1)}><TrapCard t={t} x={260} y={0} p={P('115', 2.0, 0.6)} n="罠②" title={['先制パンチの', '封鎖']} kind={2} ph={1.4} /></div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: SERIF, fontSize: 70, color: '#fff', letterSpacing: 8, opacity: P('115', 0, 0.4) * (1 - fly)}}>
                    元凶は、<span style={{color: NG, textShadow: `0 0 30px ${NG}`}}>2つの罠</span>
                  </div>
                </>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c2')} b={E('c2') + 0.2} no="第2章" num="02" title={['同世代フィルター。あなたは', '「人間」ではなく「ラベル」で処理されている']} size={60} color={NG} />

          {/* ===== 201：女性の頭の中の「同世代フィルター」。同世代は通り、年上は弾かれる ===== */}
          <Shot t={t} w={win('201', '201', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const items = [0, 1, 2, 3, 4, 5];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={420} y={700} s={3.0} color={WOMAN} female />
                    {/* フィルターの網 */}
                    <g transform="translate(900,0)">
                      <rect x={-20} y={180} width={40} height={720} rx={12} fill="rgba(255,90,122,0.12)" stroke={APP} strokeWidth={4} />
                      {Array.from({length: 14}, (_, i) => <line key={i} x1={-20} y1={200 + i * 50} x2={20} y2={225 + i * 50} stroke={APP} strokeWidth={2} opacity={0.7} />)}
                    </g>
                    {items.map((i) => {
                      const old = i % 3 === 2;
                      const q = ((t - S('201') + i * 0.55) % 3.3) / 3.3;
                      const x = 1800 - q * 1200;
                      const xx = old ? Math.max(x, 960 + Math.abs(Math.sin(t * 6 + i)) * 10) : x;
                      if (t < S('201') + 0.2) return null;
                      return <Fig key={i} t={t} x={xx} y={480 + (i % 3) * 180} s={0.85} color={old ? OLD : PEER} female={i % 2 === 0 && !old} walk={1} dir={-1} ph={i} o={old ? 1 : cl((x - 520) / 200)} />;
                    })}
                  </svg>
                  <Tag x={420} y={130} o={P('201', 0.4, 0.4)} text="罠① 同世代フィルター" color={NG} size={50} w={640} />
                  <Tag x={1400} y={130} o={P('201', 1.2, 0.4)} text="同世代は通る／年上は弾かれる" color={APP} size={38} w={680} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 202〜203：同じ時代に育った相手だけが「同じ側」。曲・言葉・笑いのツボ → 身内びいき ===== */}
          <Shot t={t} w={win('202', '203', 0.3, 0.35)} enter="whipL" exit="whipL" cam={[1.0, 1.05, 0, -30]}>
            {(() => {
              const ring = P('202', 0.4, 1.0);
              const icons: [string, number][] = [['♪ 流行っていた曲', kw('203', '流行っていた曲', false)], ['使っていた言葉', kw('203', '使っていた言葉', false)], ['笑いのツボ', kw('203', '笑いのツボ', false)]];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={820} cy={800} rx={420 * ring} ry={130 * ring} fill="rgba(255,90,122,0.12)" stroke={APP} strokeWidth={5} strokeDasharray="16 10" strokeDashoffset={-t * 40} />
                    {Array.from({length: 7}, (_, i) => {
                      const an = (i / 7) * Math.PI * 2 + t * 0.15;
                      return <Fig key={i} t={t} x={820 + Math.cos(an) * 330} y={800 + Math.sin(an) * 90} s={1.15} color={i % 2 ? WOMAN : PEER} female={i % 2 === 1} ph={i} dir={Math.cos(an) > 0 ? -1 : 1} />;
                    })}
                    <Fig t={t} x={1620} y={860} s={1.3} color={OLD} dir={-1} droop={0.4} o={P('202', 1.6, 0.5)} />
                  </svg>
                  {icons.map(([s, at2], i) => <Tag key={s} x={420 + i * 400} y={180} o={ramp(t, at2 - 0.1, at2 + 0.3)} text={s} color={C.goldHi} size={42} w={400} />)}
                  <Tag x={820} y={400} o={P('202', 1.2, 0.4) * (1 - ramp(t, kw('203', '身内びいき', false) - 0.3, kw('203', '身内びいき', false)))} text="同じ側の人間" color={APP} size={44} w={420} />
                  <Stamp x={820} y={440} p={ramp(t, kw('203', '身内びいき', false), kw('203', '身内びいき', false) + 0.3)} text="身内びいき" color={APP} size={90} rot={-6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 204〜207：20代、30代の女性の毎日（同期・友人・SNS）。隙間は最初からない ===== */}
          <Shot t={t} w={win('204', '207', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.06, 1.0]}>
            {(() => {
              const fillQ = P('206', 0, 2.2);
              const push = P('207', 1.0, 1.6);
              const mx = 1960 - 340 * Math.sin(Math.min(1, push) * Math.PI);
              const grp: [string, string, number, number][] = [['職場の同期', '205', 360, 0], ['学生時代の友人', '205', 960, 1.4], ['SNSの同世代', '205', 1560, 2.8]];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {crowd.map((c, i) => {
                      const o = cl(fillQ * 1.4 - i / crowd.length);
                      return o > 0 ? <Fig key={i} t={t} x={c.x} y={c.y} s={c.s * 0.8} color={c.f ? WOMAN : PEER} female={c.f} ph={c.ph} o={o * 0.85} /> : null;
                    })}
                    {grp.map(([, id, x, off], i) => {
                      const o = P(id, off, 0.4);
                      return (
                        <g key={i} opacity={o}>
                          {i === 2 ? (
                            <g transform={`translate(${x},540)`}>
                              <rect x={-110} y={-200} width={220} height={380} rx={30} fill="#141a30" stroke="rgba(255,245,230,0.7)" strokeWidth={4} />
                              {[0, 1, 2].map((k) => <g key={k} transform={`translate(0,${-130 + k * 110 - ((t * 30) % 110)})`}><rect x={-90} y={-40} width={180} height={90} rx={12} fill="rgba(255,90,122,0.18)" /><circle cx={-55} cy={5} r={22} fill={PEER} /></g>)}
                            </g>
                          ) : (
                            [-90, 0, 90].map((dx, k) => <Fig key={k} t={t} x={x + dx} y={640} s={1.0} color={k === 1 ? WOMAN : PEER} female={k === 1} ph={k + i} />)
                          )}
                        </g>
                      );
                    })}
                    <Fig t={t} x={960} y={900} s={1.6} color={WOMAN} female o={P('204', 0, 0.4)} />
                    <Fig t={t} x={mx} y={900} s={1.5} color={OLD} dir={-1} walk={push > 0 && push < 0.5 ? 1 : 0} o={P('207', 0.6, 0.3)} />
                  </svg>
                  {grp.map(([s, id, x, off]) => <Tag key={s} x={x} y={260} o={P(id, off, 0.4) * (1 - fillQ * 0.6)} text={s} color={APP} size={40} w={440} />)}
                  <Tag x={960} y={100} o={P('204', 0.3, 0.4)} text="20代、30代の女性の毎日" color={C.goldHi} size={46} w={700} />
                  <Tag x={1600} y={420} o={P('207', 1.6, 0.4)} text="入る隙間がない" color={NG} size={42} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 208〜210：普段誰と接しているかで、顔の見分けが変わる ===== */}
          <Shot t={t} w={win('208', '210', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const sharp = P('209', 0.6, 1.0);
              const bars = P('210', 0.3, 1.2);
              const faces = Array.from({length: 10}, (_, i) => ({x: 290 + (i % 5) * 330, y: 360 + Math.floor(i / 5) * 330, peer: [0, 2, 3, 6, 8].includes(i)}));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - 0.85 * bars}}>
                    {faces.map((fc, i) => (
                      <g key={i} style={{filter: !fc.peer && sharp > 0 ? `blur(${7 * sharp}px)` : undefined}}>
                        <rect x={fc.x - 120} y={fc.y - 140} width={240} height={260} rx={18} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.2)" strokeWidth={2} />
                        <Bust t={t} x={fc.x} y={fc.y + 30} s={1.0} color={fc.peer ? WOMAN : OLD} female={fc.peer && i % 2 === 0} ph={i} />
                        {fc.peer && sharp > 0 && <path d={`M${fc.x - 110},${fc.y - 90} L${fc.x - 110},${fc.y - 130} L${fc.x - 70},${fc.y - 130} M${fc.x + 70},${fc.y - 130} L${fc.x + 110},${fc.y - 130} L${fc.x + 110},${fc.y - 90} M${fc.x - 110},${fc.y + 70} L${fc.x - 110},${fc.y + 110} L${fc.x - 70},${fc.y + 110} M${fc.x + 70},${fc.y + 110} L${fc.x + 110},${fc.y + 110} L${fc.x + 110},${fc.y + 70}`}
                          fill="none" stroke={OK} strokeWidth={5} opacity={sharp} />}
                      </g>
                    ))}
                  </svg>
                  <Tag x={960} y={60} o={P('208', 0.4, 0.4) * (1 - bars)} text="「普段誰と接しているか」が、脳の認識を変える" color={C.goldHi} size={40} w={1100} />
                  {/* 210：いま多く接している年代 */}
                  <div style={{position: 'absolute', left: 360, top: 300, width: 1200, opacity: bars}}>
                    <div style={{fontFamily: SANS, fontSize: 40, color: C.gold, letterSpacing: 8, textAlign: 'center', marginBottom: 50}}>いま、どの年代と多く接しているか</div>
                    {[['同年代', 1, APP], ['40代・50代', 0.14, OLD]].map(([s, v, col], i) => (
                      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 40}}>
                        <div style={{width: 260, textAlign: 'right', fontFamily: SERIFB, fontSize: 48, color: '#fff', whiteSpace: 'nowrap'}}>{s as string}</div>
                        <div style={{flex: 1, height: 70, borderRadius: 12, background: 'rgba(255,255,255,0.06)'}}>
                          <div style={{width: `${(v as number) * 100 * out3(bars)}%`, height: '100%', borderRadius: 12, background: col as string, boxShadow: `0 0 20px ${col}`}} />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 211〜213：「自分にも20代の頃があった」は勘違い。大事なのは、彼女がいま誰と過ごしているか ===== */}
          <Shot t={t} w={win('211', '213', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const fade = P('212', 0, 0.8);
              const now = P('213', 0, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - 0.7 * now}>
                      <Fig t={t} x={480} y={900} s={2.2} color={MAN} />
                      {/* 思い出の雲（若い頃の自分） */}
                      <g opacity={P('211', 0.3, 0.5) * (1 - 0.8 * fade)} style={{filter: `sepia(1) blur(${fade * 6}px)`}}>
                        <ellipse cx={560} cy={330} rx={260} ry={170} fill="rgba(217,179,106,0.18)" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" />
                        <circle cx={420} cy={530} r={18} fill="none" stroke={C.gold} strokeWidth={3} />
                        <circle cx={445} cy={480} r={26} fill="none" stroke={C.gold} strokeWidth={3} />
                        <Fig t={t} x={540} y={450} s={1.0} color={C.gold} walk={0.6} />
                        <Fig t={t} x={640} y={450} s={0.95} color={C.goldHi} female ph={1} />
                      </g>
                      {fade > 0 && <line x1={330} y1={190} x2={790} y2={470} stroke={NG} strokeWidth={10} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - fade)} />}
                    </g>
                    <g opacity={now}>
                      <ellipse cx={1360} cy={820} rx={360} ry={110} fill="rgba(255,90,122,0.12)" stroke={APP} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 30} />
                      {[-260, -150, 150, 260].map((dx, i) => <Fig key={i} t={t} x={1360 + dx} y={850} s={1.15} color={PEER} female={i % 2 === 0} ph={i} dir={dx > 0 ? -1 : 1} />)}
                      <Fig t={t} x={1360} y={880} s={1.5} color={WOMAN} female />
                    </g>
                  </svg>
                  <Tag x={560} y={110} o={P('211', 0.3, 0.4) * (1 - fade)} text="自分にも20代の頃があった" color={C.gold} size={40} w={600} />
                  <Tag x={480} y={110} o={fade * (1 - now)} text="昔の話ではない" color={NG} size={44} w={460} />
                  <Tag x={1360} y={300} o={now} text="彼女が、いま誰と毎日を過ごしているか" color={APP} size={42} w={860} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 214〜218：知らない顔を見た瞬間のグループ分け。同じグループは一人一人、違うグループは「その他大勢」 ===== */}
          <Shot t={t} w={win('214', '218', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const sortQ = P('215', 1.6, 1.4);
              const indiv = P('216', 0.2, 0.6), blob = P('217', 0.4, 1.4);
              const ask = P('218', 0.2, 0.4);
              return (
                <>
                  <Tag x={960} y={60} o={P('214', 0, 0.4)} text="さらに追い打ちをかける研究" color={C.gold} size={40} w={700} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 中央に知らない顔、左右の箱へ振り分け */}
                    <g opacity={1 - sortQ}>
                      <rect x={830} y={250} width={260} height={280} rx={20} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                      <Bust t={t} x={960} y={420} s={1.1} color={OTHER} />
                      <text x={960} y={590} textAnchor="middle" fontFamily={SANS} fontSize={38} fill={C.ink}>知らない顔</text>
                    </g>
                    <path d="M900,560 Q700,640 560,700" stroke={APP} strokeWidth={5} fill="none" strokeDasharray="12 10" opacity={P('215', 1.0, 0.4)} />
                    <path d="M1020,560 Q1220,640 1360,700" stroke={OLD} strokeWidth={5} fill="none" strokeDasharray="12 10" opacity={P('215', 1.0, 0.4)} />
                    {/* 左：同じグループ＝一人一人 */}
                    <rect x={160} y={640} width={720} height={330} rx={22} fill="rgba(255,90,122,0.08)" stroke={APP} strokeWidth={3} />
                    {[0, 1, 2].map((i) => (
                      <g key={i} opacity={indiv}>
                        <rect x={200 + i * 225} y={680} width={200} height={240} rx={14} fill="rgba(255,255,255,0.05)" stroke={OK} strokeWidth={3} />
                        <Bust t={t} x={300 + i * 225} y={830} s={0.95} color={[WOMAN, PEER, '#f6d3a8'][i]} female={i !== 1} ph={i} />
                      </g>
                    ))}
                    {/* 右：違うグループ＝灰色の塊 */}
                    <rect x={1040} y={640} width={720} height={330} rx={22} fill="rgba(125,132,153,0.08)" stroke={OLD} strokeWidth={3} />
                    {[0, 1, 2, 3, 4].map((i) => {
                      const x0 = 1120 + i * 140, x1 = 1400 + (i - 2) * 40;
                      return <Bust key={i} t={t} x={x0 + (x1 - x0) * out3(blob)} y={850} s={0.9} color={OLD} ph={i} o={P('215', 1.8 + i * 0.1, 0.3)} />;
                    })}
                    {blob > 0.6 && <ellipse cx={1400} cy={820} rx={230} ry={110} fill={OLD} opacity={0.55 * (blob - 0.6) / 0.4} style={{filter: 'blur(14px)'}} />}
                  </svg>
                  <Tag x={520} y={560} o={P('216', 0, 0.4)} text="同じグループ：一人の個人" color={APP} size={36} w={520} />
                  <Tag x={1400} y={560} o={P('217', 0, 0.4)} text="違うグループ：その他大勢" color={OTHER} size={36} w={540} />
                  <Say x={960} y={140} p={ask * (1 - P('218', 2.0, 0.3))} lines={['一人ひとりを、個人として見てください']} size={44} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 219〜221：「おじさん」とひとまとめ。性格の問題ではなく、止められない脳の自動処理 ===== */}
          <Shot t={t} w={win('219', '221', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const lab = P('219', 1.2, 0.35);
              const bow = Math.max(0, Math.sin((t - S('221')) * 3)) * P('221', 0, 0.3);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={420} y={900} s={2.1} color={WOMAN} female />
                    {[0, 1, 2, 3].map((i) => <Fig key={i} t={t} x={1150 + i * 170} y={900} s={1.55} color={OLD} dir={-1} ph={i} lean={i === 1 ? -0.4 * bow : 0} />)}
                    {/* 脳の自動処理（歯車が回り続ける） */}
                    <g opacity={P('219', 2.6, 0.5)}>
                      <Gear x={420} y={330} r={90} rot={t * 60} color={APP} />
                      <Gear x={545} y={260} r={60} n={8} rot={-t * 90} color={APP} />
                    </g>
                    {/* 221：誠実な挨拶が弾かれる */}
                    {P('221', 0.8, 0.2) > 0 && [0, 1, 2].map((i) => {
                      const q = ((t - S('221') - 0.8 + i * 0.6) % 1.8) / 1.8;
                      return <text key={i} x={1320 - 600 * Math.min(q, 0.6) + (q > 0.6 ? (q - 0.6) * 900 : 0)} y={560 - (q > 0.6 ? (q - 0.6) * 500 : 0)} fontFamily={SANS} fontSize={40} fill={C.goldHi} opacity={1 - q}>誠実</text>;
                    })}
                  </svg>
                  {lab > 0 && (
                    <div style={{position: 'absolute', left: 1405 - 260, top: 420, width: 520, textAlign: 'center', opacity: cl(lab * 2), transform: `scale(${1.8 - 0.8 * out3(lab)}) rotate(-4deg)`}}>
                      <span style={{display: 'inline-block', fontFamily: SERIF, fontSize: 80, color: '#2a1a10', background: '#ffd98a', padding: '6px 40px', borderRadius: 8, letterSpacing: 8, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>おじさん</span>
                    </div>
                  )}
                  <Tag x={420} y={120} o={P('219', 2.6, 0.4)} text="性格が悪いからではない" color={APP} size={38} w={520} />
                  <Tag x={1405} y={160} o={P('221', 0.4, 0.4)} text="誠実にしても止まらない" color={NG} size={40} w={540} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 222〜225：減点のドミノ倒し。文字の情報が増えるほど好意は下がる。最初の「違い」がアラ探しの材料に ===== */}
          <Shot t={t} w={win('222', '225', 0.3, 0.35)} enter="whipL" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const row = P('222', 0.2, 0.6);
              const exp = P('223', 0, 0.5) * (1 - P('225', 0, 0.4));
              const pages = ramp(t, S('223') + 2.0, E('224'));
              const love = 1 - 0.85 * ramp(t, S('224') + 0.4, E('224') - 0.2);
              const mag = P('225', 0.3, 0.5);
              const reds = ramp(t, S('225') + 2.6, E('225') - 0.6);
              const notes = ['仕事', '休日', '趣味', '好きな食べ物', '理想の関係'];
              return (
                <>
                  {/* 222：ドミノの列 */}
                  <div style={{opacity: row * (1 - exp) * (1 - P('225', 0, 0.3))}}>
                    {Array.from({length: 7}, (_, i) => <Domino key={i} x={300 + i * 220} y={760} w={120} h={260} lines={['']} fall={ramp(t, S('222') + 1.4 + i * 0.18, S('222') + 1.7 + i * 0.18)} hot={0.4} />)}
                    <Tag x={960} y={200} o={1} text="減点のドミノ倒し" color={NG} size={64} w={800} />
                  </div>
                  {/* 223〜224：会わずに文字の情報だけ増える → 好意が下がる */}
                  <div style={{opacity: exp}}>
                    <Tag x={960} y={60} o={1} text="会わずに、文字の情報だけが増えると" color={C.gold} size={40} w={900} />
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      {Array.from({length: 8}, (_, i) => {
                        const o = cl(pages * 8 - i);
                        return o > 0 ? <g key={i} opacity={o} transform={`translate(560,${800 - i * 60}) rotate(${(i % 2 ? 3 : -3)})`}>
                          <rect x={-200} y={-40} width={400} height={80} rx={8} fill="#e9e1d0" stroke={C.gold} strokeWidth={2} />
                          {[0, 1, 2].map((k) => <line key={k} x1={-170} y1={-20 + k * 20} x2={150 - k * 40} y2={-20 + k * 20} stroke="#8a7a60" strokeWidth={4} />)}
                        </g> : null;
                      })}
                      {/* 好意のメーター（数字なし） */}
                      <rect x={1260} y={260} width={120} height={600} rx={20} fill="rgba(255,255,255,0.06)" stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                      <rect x={1270} y={270 + 580 * (1 - love)} width={100} height={580 * love} rx={14} fill={APP} style={{filter: `drop-shadow(0 0 14px ${APP})`}} />
                      <Heart x={1320} y={200} s={1.3} color={APP} o={0.4 + 0.6 * love} />
                      <text x={560} y={900} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.ink}>文字の情報</text>
                      <text x={1320} y={920} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.ink}>好意</text>
                    </svg>
                  </div>
                  {/* 225：最初の「違い」→ 以後すべてアラ探し */}
                  <div style={{opacity: P('225', 0, 0.4)}}>
                    <div style={{position: 'absolute', left: 560, top: 160, width: 800, padding: '30px 40px', borderRadius: 20, background: 'rgba(20,26,48,0.92)', border: '2px solid rgba(255,245,230,0.4)'}}>
                      <div style={{fontFamily: SANS, fontSize: 40, color: C.key}}>44歳 <span style={{fontSize: 30, color: NG, opacity: mag}}>← 自分との違い</span></div>
                      {notes.map((s, i) => {
                        const r = cl(reds * notes.length - i);
                        return <div key={s} style={{marginTop: 16, fontFamily: SANS, fontSize: 38, color: r > 0.5 ? '#ffb0b0' : '#fff', display: 'flex', justifyContent: 'space-between'}}>
                          <span>{s}：……</span><span style={{color: NG, opacity: r, fontSize: 40}}>✕ やっぱり合わない</span></div>;
                      })}
                    </div>
                    <svg width={1920} height={1080} style={{position: 'absolute', opacity: mag}}>
                      <g transform={`translate(${700 + 20 * Math.sin(t * 2)},250)`}>
                        <circle r={70} fill="rgba(127,216,255,0.12)" stroke="#fff" strokeWidth={6} />
                        <line x1={50} y1={50} x2={120} y2={120} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
                      </g>
                    </svg>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 226〜230：「44歳」→「ゴルフ」→「お疲れ様です。はじめまして。」のドミノが倒れて「ナシ枠」 ===== */}
          <Shot t={t} w={win('226', '230', 0.3, 0.35)} enter="zoom" exit="blur" cam={[1.0, 1.04, 0, -20]}>
            {(() => {
              const f1 = P('227', 2.3, 0.6), f2 = P('228', 1.6, 0.6), f3 = P('229', 2.6, 0.6);
              const chain = Array.from({length: 9}, (_, i) => P('230', 0.6 + i * 0.22, 0.35));
              const nashi = P('230', 3.0, 0.35);
              const app0 = P('226', 0, 0.5);
              return (
                <>
                  <div style={{opacity: app0}}>
                    <Domino x={330} y={720} w={300} h={380} lines={['44歳']} size={90} fall={f1} hot={P('227', 0.4, 0.4)} />
                    <Domino x={760} y={720} w={300} h={380} lines={['ゴルフ']} size={80} fall={f2} hot={P('228', 0.2, 0.4)} o={P('228', 0, 0.4) + (t < S('228') ? 0.35 : 0)} />
                    <Domino x={1230} y={720} w={380} h={380} lines={['お疲れ様です。', 'はじめまして。']} size={52} fall={f3} hot={P('229', 0.2, 0.4)} o={P('229', 0, 0.4) + (t < S('229') ? 0.35 : 0)} />
                    {chain.map((q, i) => <Domino key={i} x={1560 + (i % 3) * 110} y={720 + Math.floor(i / 3) * 0} w={80} h={170} lines={['1行']} size={26} fall={q} hot={q} o={P('230', 0.3, 0.3) * (i < 3 ? 1 : 0)} />)}
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={0} y={720} width={1920} height={8} fill="rgba(255,245,230,0.25)" />
                  </svg>
                  <Tag x={960} y={60} o={P('226', 0.2, 0.4) * (1 - P('227', 0, 0.3))} text="アプリに当てはめると" color={C.gold} size={44} w={600} />
                  <Say x={560} y={60} p={P('227', 0.6, 0.35) * (1 - P('228', 0, 0.3))} lines={['最初の違和感']} size={46} think />
                  <Say x={980} y={60} p={P('228', 1.0, 0.35) * (1 - P('229', 0, 0.3))} lines={['ほら、やっぱりおじさんじゃん']} size={46} think />
                  <Say x={1200} y={60} p={P('229', 3.2, 0.35) * (1 - P('230', 0, 0.3))} lines={['うわ、職場の上司みたい']} size={46} think />
                  <Stamp x={960} y={860} p={nashi} text="ナシ枠" color={NG} size={110} rot={-6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 231〜233：このチャンネルの見立て。色眼鏡 → ドミノ → 恋愛対象外フォルダから二度と出られない ===== */}
          <Shot t={t} w={win('231', '233', 0.3, 0.35)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const glass = P('232', 0, 0.6);
              const wave = (i: number) => ramp(t, S('232') + 1.8 + i * 0.16, S('232') + 2.1 + i * 0.16);
              const toF = P('233', 0, 0.3);
              const fq = ramp(t, fold2 - 0.8, fold2);
              const lid = ramp(t, fold2 + 0.1, fold2 + 0.6);
              const lock = P('233', 2.6, 0.4);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', opacity: P('231', 0, 0.4)}}>
                    <span style={{fontFamily: SANS, fontSize: 40, color: C.goldHi, letterSpacing: 10, padding: '10px 40px', borderTop: `2px solid ${C.gold}`, borderBottom: `2px solid ${C.gold}`}}>このチャンネルの見立て</span>
                  </div>
                  <div style={{opacity: 1 - toF}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      {/* 色眼鏡 */}
                      <g transform={`translate(330,${400 - 30 * (1 - glass)})`} opacity={glass}>
                        <circle cx={-80} cy={0} r={70} fill="rgba(255,77,77,0.35)" stroke="#fff" strokeWidth={6} />
                        <circle cx={80} cy={0} r={70} fill="rgba(255,77,77,0.35)" stroke="#fff" strokeWidth={6} />
                        <path d="M-10,0 Q0,-14 10,0" stroke="#fff" strokeWidth={6} fill="none" />
                        <text x={0} y={18} textAnchor="middle" fontFamily={SANS} fontSize={44} fill={C.key}>44歳</text>
                      </g>
                    </svg>
                    {Array.from({length: 8}, (_, i) => <Domino key={i} x={640 + i * 150} y={760} w={96} h={220} lines={['1行']} size={30} fall={wave(i)} hot={wave(i)} o={P('232', 1.0, 0.4)} />)}
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: toF}}>
                    <NGFolder x={960} y={600} s={1.7} fill={fq} lid={lid} />
                    {fq < 1 && fq > 0 && <g transform={`translate(${420 + 540 * fq},${360 + 180 * fq - Math.sin(fq * Math.PI) * 100}) scale(${1 - 0.6 * fq}) rotate(${-14 + 30 * fq})`}>
                      <rect x={-110} y={-150} width={220} height={300} rx={16} fill="#161c33" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                      <text x={-80} y={40} fontFamily={SANS} fontSize={42} fill={C.key}>44歳</text>
                    </g>}
                    <g transform={`translate(1220,${440 + 30 * (1 - lock)})`} opacity={lock}>
                      <rect x={-50} y={-10} width={100} height={84} rx={12} fill={NG} />
                      <path d="M-30,-10 L-30,-40 Q0,-80 30,-40 L30,-10" fill="none" stroke={NG} strokeWidth={12} />
                    </g>
                  </svg>
                  <Tag x={960} y={920} o={lock} text="二度と出られない" color={NG} size={46} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 234〜237：嫌われたのではない。一瞬の予感で指を動かしただけ。人柄は審査台にすら乗っていない ===== */}
          <Shot t={t} w={[S('234') - 0.3, duration]} enter="zoom" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const ph2 = P('236', 0, 0.4);
              const stage = P('237', 0, 0.6);
              const sw = -out3(P('236', 1.0, 0.45));
              return (
                <>
                  <div style={{opacity: 1 - stage}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <Fig t={t} x={560} y={900} s={2.3} color={WOMAN} female reach={0.6 * ph2} />
                      <Heart x={560} y={330} s={1.4} color={APP} outline o={P('234', 0.4, 0.4) * (1 - ph2)} />
                    </svg>
                    <Tag x={560} y={150} o={P('234', 0.4, 0.4) * (1 - P('235', 0, 0.3))} text="嫌いになったわけではない" color={APP} size={40} w={560} />
                    <Say x={600} y={120} p={P('235', 0, 0.35) * (1 - ph2)} lines={['この人、話が噛み合わなそう']} size={46} think />
                    <div style={{opacity: P('235', 0.6, 0.4)}}>
                      <BigPhone x={1340} y={470} s={0.85} glow={0.4}>
                        <AppBar />
                        <ProfileCard t={t} age="44歳" name="Kさん" lines={intro} swipe={sw} ageGlow={0.4} />
                        <SwipeFinger p={P('236', 0.8, 0.8)} y={380} />
                      </BigPhone>
                    </div>
                  </div>
                  {/* 237：審査台（誰も乗っていない） */}
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: stage}}>
                    <path d={`M960,40 L${760},700 L1160,700 Z`} fill={C.goldHi} opacity={0.08 + 0.03 * Math.sin(t * 3)} />
                    <rect x={720} y={640} width={480} height={90} rx={10} fill="#2a2234" stroke={C.gold} strokeWidth={4} />
                    <rect x={760} y={730} width={400} height={150} fill="#1d1826" stroke={C.gold} strokeWidth={3} />
                    <text x={960} y={830} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill={C.gold}>審査台</text>
                  </svg>
                  {['人柄', '余裕', '優しさ'].map((s, i) => (
                    <div key={s} style={{position: 'absolute', left: [180, 1420, 1580][i], top: 820 - i * 40, opacity: stage * 0.55, transform: `rotate(${[-10, 8, -6][i]}deg)`, fontFamily: SERIFB, fontSize: 52, color: C.dim,
                      padding: '10px 30px', border: '2px dashed rgba(243,236,224,0.4)', borderRadius: 10, whiteSpace: 'nowrap'}}>{s}</div>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* 右上の罠トラッカー（115 で初登場。第2章のあいだは罠① を光らせる） */}
          <TrapHUD t={t} o={hudO} cur={hudCur} />
        </AbsoluteFill>

        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.35, mixBlendMode: 'screen'}} />}
        {redFlash > 0.01 && <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(255,40,60,${0.45 * redFlash}) 100%)`}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) =>
          x.kind === 'side' ? (
            <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 980, height: 1080}}><Slam t={t} a={x.a} b={x.b} rows={x.rows!} mode={x.mode} size={120} y={200} /></div>
          ) : x.kind === 'slam' ? <Slam key={i} t={t} a={x.a} b={x.b} rows={x.rows!} mode={x.mode} size={x.rows === SL6 ? 96 : 110} y={x.rows === SL6 ? 340 : 330} />
          : x.kind === 'fact' ? <FactTelop key={i} t={t} a={x.a} b={x.b} label={x.label!} parts={x.parts!} accent={x.accent} size={x.size} />
          : x.text.startsWith('若い') ? (
            <React.Fragment key={i}>
              <Telop t={t} a={x.a} b={x.b} parts={x.parts!} size={88} y={330} />
              <Telop t={t} a={x.a} b={x.b} parts={[['完全な', false], ['勘違い', true]]} size={120} y={470} />
            </React.Fragment>
          ) : <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size ?? 100} y={420} />,
        )}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};


export const Rikutsu10A: React.FC<Body10AProps> = (p) => {
  useFonts();
  return <Body10A {...p} />;
};
