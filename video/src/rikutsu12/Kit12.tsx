// 恋と欲の化学 rikutsu-012「女が本気で惚れる男の会話」の共通部品（4パートで同じものを使う）。
// 012 の新しい工夫（015 になかったもの）：
//  1) 彼女の気持ちメーター（HeartMeter）：画面の左端に立つ縦長のメーター。会話の例のたびに、良い返しで温かい色へ上がり、地雷で冷たい青へ下がる。
//     数字・目盛りの値は出さない（作った数字を出さないため）。上に心臓のアイコン、冷えると霜、温まると脈打つ光。
//  2) 地雷トラッカー（MineHUD）：画面右上に4つの地雷。いま話している地雷だけが赤く点滅し、話し終えた地雷は「解除済み」の金色に変わる。
//     まだ話していない地雷の名前は「？」のまま（冒頭で答えを出さない）。結びで4つぜんぶが解除済みになる。
//  3) 連想の糸（ChatChain）：会話の吹き出しが縦に積み上がり、前の吹き出しで拾った言葉（金色）から次の吹き出しへ金の糸がつながる。
//     話題が飛ぶ悪い例は糸が切れて、吹き出しがバラバラに散る（broken）。
import React from 'react';
import {C, SERIFB, SANS, cl, ramp, out3} from '../rikutsu10/Kit10';

export const MINES = ['共感だけ', '武勇伝', '説教', 'アドバイス'] as const;
export const HOT = '#ff7a9a', HOT2 = '#ffb3c1', ICE = '#7fd8ff', ICE2 = '#3a6d8f', NG12 = '#ff4d4d';

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix12 = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl(k)).toString(16).padStart(2, '0')).join('');
};

/** 時刻つきのキーフレームから値を補間する（例：[[10,0.5],[12,0.9],[20,0.2]]）。メーターの値を語りに合わせて動かすのに使う */
export const keyv = (t: number, ks: [number, number][], ease = 0.6) => {
  if (!ks.length) return 0;
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    const [t1, v1] = ks[i];
    if (t < t1 + ease) {
      const v0 = ks[i - 1][1];
      if (t < t1) return v0;
      const q = out3((t - t1) / ease);
      return v0 + (v1 - v0) * q;
    }
  }
  return ks[ks.length - 1][1];
};

/** 彼女の気持ちメーター。v：0＝冷めきった青〜1＝熱いピンク。x,y：メーターの下端の中心。数字は出さない */
export const HeartMeter: React.FC<{t: number; o: number; v: number; x?: number; y?: number; s?: number; label?: boolean}> = ({t, o, v, x = 110, y = 720, s = 1, label = true}) => {
  if (o <= 0) return null;
  const vv = cl(v), H = 420, W = 54;
  const col = mix12(ICE, HOT, vv), col2 = mix12(ICE2, HOT2, vv);
  const wob = Math.sin(t * 3.1) * 4 * (0.3 + vv);
  const lvl = H * (0.06 + 0.9 * vv) + wob;
  const beat = vv > 0.55 ? Math.pow(Math.max(0, Math.sin(t * (4 + 4 * vv))), 6) : 0;
  const frost = cl((0.32 - vv) / 0.32);
  return (
    <div style={{position: 'absolute', left: x - 80 * s, top: y - (H + 150) * s, width: 160 * s, height: (H + 190) * s, opacity: o, transform: `translateX(${(1 - o) * -60}px)`}}>
      <svg width={160 * s} height={(H + 150) * s} viewBox={`-80 ${-150} 160 ${H + 150}`} style={{overflow: 'visible'}}>
        <defs>
          <linearGradient id="hm12" x1="0" x2="0" y1="1" y2="0">
            <stop offset="0" stopColor={col2} />
            <stop offset="1" stopColor={col} />
          </linearGradient>
          <clipPath id="hm12c"><rect x={-W / 2} y={0} width={W} height={H} rx={W / 2} /></clipPath>
        </defs>
        {/* 背の光 */}
        <ellipse cx={0} cy={H * 0.55} rx={70} ry={H * 0.62} fill={col} opacity={0.08 + 0.12 * vv + 0.12 * beat} />
        {/* 管 */}
        <rect x={-W / 2 - 6} y={-6} width={W + 12} height={H + 12} rx={W / 2 + 6} fill="rgba(6,9,20,0.7)" stroke="rgba(243,236,224,0.45)" strokeWidth={3} />
        <g clipPath="url(#hm12c)">
          <rect x={-W / 2} y={H - lvl} width={W} height={lvl + 10} fill="url(#hm12)" />
          {/* 液面のさざ波 */}
          <path d={`M${-W / 2},${H - lvl} Q${-W / 4},${H - lvl - 6 * Math.sin(t * 4)} 0,${H - lvl} T${W / 2},${H - lvl}`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={2} />
          {/* 立ちのぼる泡（温かいときだけ） */}
          {[0, 1, 2, 3].map((i) => {
            const ph = (t * (0.5 + 0.2 * i) + i * 0.27) % 1;
            return <circle key={i} cx={-14 + i * 9} cy={H - ph * lvl} r={3 + (i % 2)} fill="rgba(255,255,255,0.55)" opacity={vv * (1 - ph)} />;
          })}
        </g>
        {/* 心臓：上に置き、温まると脈打つ。冷えると霜がつく */}
        <g transform={`translate(0,-78) scale(${1.25 + 0.18 * beat})`}>
          <path d="M0,22 C-30,2 -38,-18 -24,-30 C-12,-40 0,-30 0,-20 C0,-30 12,-40 24,-30 C38,-18 30,2 0,22 Z" fill={col}
            style={{filter: `drop-shadow(0 0 ${10 + 20 * vv + 20 * beat}px ${col})`}} />
          {frost > 0 && [0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            return <path key={i} d={`M${Math.cos(a) * 8},${-8 + Math.sin(a) * 8} L${Math.cos(a) * 26},${-8 + Math.sin(a) * 26}`} stroke="#e8f8ff" strokeWidth={2.5} opacity={frost * 0.9} />;
          })}
        </g>
        {/* 目盛りの線だけ（値は書かない） */}
        {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={W / 2 + 8} x2={W / 2 + 20} y1={H - H * k} y2={H - H * k} stroke="rgba(243,236,224,0.35)" strokeWidth={2} />)}
      </svg>
      {label && <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 26 * s, color: mix12('#bfe9ff', HOT2, vv), letterSpacing: 2, marginTop: 8 * s, whiteSpace: 'nowrap'}}>女性の気持ち</div>}
    </div>
  );
};

/** 地雷トラッカー（右上）。cur：いま点滅させる地雷（1〜4、0＝なし）。shown：名前を出してよい数（それより先は「？」）。all：結びで4つとも解除済み */
export const MineHUD: React.FC<{t: number; o: number; cur: number; shown: number; all?: number; x?: number; y?: number; s?: number}> = ({t, o, cur, shown, all = 0, x = 1890, y = 24, s = 1}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', right: 1920 - x, top: y, opacity: o, transform: `translateY(${(1 - o) * -20}px) scale(${s})`, transformOrigin: 'right top', display: 'flex', gap: 10}}>
      {MINES.map((m, i) => {
        const n = i + 1;
        const done = all > 0 || n < cur;
        const on = n === cur && all <= 0;
        const show = n <= shown || all > 0;
        const pulse = on ? 0.5 + 0.5 * Math.sin(t * 6) : 0;
        const bd = on ? NG12 : done ? C.gold : 'rgba(243,236,224,0.25)';
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px 8px 10px', borderRadius: 14, background: on ? 'rgba(255,77,77,0.2)' : done ? 'rgba(217,179,106,0.14)' : 'rgba(8,10,20,0.6)',
            border: `2px solid ${bd}`, boxShadow: on ? `0 0 ${10 + 14 * pulse}px rgba(255,77,77,0.7)` : undefined}}>
            <svg width={34} height={34} viewBox="-17 -17 34 34">
              <circle r={10} fill={on ? NG12 : done ? C.gold : '#5d6273'} />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
                const a = (k / 8) * Math.PI * 2;
                return <line key={k} x1={Math.cos(a) * 9} y1={Math.sin(a) * 9} x2={Math.cos(a) * 15} y2={Math.sin(a) * 15} stroke={on ? NG12 : done ? C.gold : '#5d6273'} strokeWidth={3} strokeLinecap="round" />;
              })}
              {done && <path d="M-6,0 L-2,5 L7,-6" fill="none" stroke="#10131f" strokeWidth={3.5} strokeLinecap="round" />}
              {on && <circle r={3.5} cx={-3} cy={-3} fill="#fff" opacity={0.6 + 0.4 * pulse} />}
            </svg>
            <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: 1, whiteSpace: 'nowrap', color: on ? '#fff' : done ? C.goldHi : show ? C.ink : C.dim}}>
              <span style={{color: on ? NG12 : done ? C.gold : C.dim, marginRight: 6}}>{'①②③④'[i]}</span>{show ? m : '？'}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export type ChatItem = {who: 'her' | 'me'; text: string; at: number; hook?: string; bad?: boolean};
/** 連想の糸。items を at の時刻に下から積む（新しいものが下）。hook＝その吹き出しの中で金色にする語。
 *  linked：前の吹き出しの hook から次の吹き出しへ金の糸を引く。broken（0〜1）：糸が切れて吹き出しが散る（話題が飛ぶ悪い例） */
export const ChatChain: React.FC<{t: number; items: ChatItem[]; x?: number; y?: number; w?: number; size?: number; gap?: number; linked?: boolean; broken?: number; o?: number}> = ({t, items, x = 960, y = 150, w = 1180, size = 40, gap = 30, linked = true, broken = 0, o = 1}) => {
  if (o <= 0) return null;
  const vis = items.filter((it) => t >= it.at);
  const rowH = size * 1.35 + 36 + gap;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o}}>
      {linked && (
        <svg width={w} height={rowH * items.length + 40} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {vis.slice(1).map((it, i) => {
            const p = out3((t - it.at) / 0.5);
            const prev = vis[i];
            const x0 = prev.who === 'her' ? 120 : w - 120, x1 = it.who === 'her' ? 120 : w - 120;
            const y0 = i * rowH + size * 1.35 + 30, y1 = (i + 1) * rowH + 8;
            const cut = broken > 0 ? cl(broken) : 0;
            const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
            const len = Math.hypot(x1 - x0, y1 - y0) * 1.3;
            return (
              <path key={i} d={`M${x0},${y0} C${x0},${my} ${x1},${my} ${x1},${y1}`} fill="none" stroke={C.goldHi} strokeWidth={5} strokeLinecap="round"
                strokeDasharray={cut > 0 ? `${len * 0.35} ${len * 0.3}` : `${len}`} strokeDashoffset={cut > 0 ? 0 : len * (1 - p)} opacity={(1 - cut) * 0.9}
                style={{filter: 'drop-shadow(0 0 8px rgba(255,217,138,0.8))'}} transform={cut > 0 ? `translate(${(mx - w / 2) * 0.1 * cut},${0})` : undefined} />
            );
          })}
        </svg>
      )}
      {vis.map((it, i) => {
        const p = out3((t - it.at) / 0.45);
        const r = ((i * 37) % 7) - 3;
        const scatter = cl(broken);
        const parts = it.hook && it.text.includes(it.hook) ? it.text.split(it.hook) : [it.text];
        const me = it.who === 'me';
        return (
          <div key={i} style={{position: 'absolute', top: i * rowH, left: 0, width: w, display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start',
            opacity: cl(p * 1.5) * (1 - 0.25 * scatter), transform: `translate(${scatter * r * 60}px, ${(1 - p) * 30 + scatter * r * 10}px) rotate(${scatter * r * 3}deg) scale(${0.85 + 0.15 * p})`,
            transformOrigin: me ? 'right center' : 'left center'}}>
            <span style={{fontFamily: SANS, fontWeight: 500, fontSize: size, lineHeight: 1.35, padding: '16px 30px', borderRadius: 30, whiteSpace: 'nowrap',
              background: me ? (it.bad ? '#5a3a3a' : '#e9dcc0') : '#2c3458', color: me ? (it.bad ? '#ffd9d9' : '#2a2016') : C.ink,
              border: it.bad ? `3px solid ${NG12}` : 'none', boxShadow: '0 10px 26px rgba(0,0,0,0.4)'}}>
              <span style={{fontFamily: SANS, fontSize: size * 0.6, marginRight: 14, opacity: 0.7}}>{me ? 'あなた' : '女性'}</span>
              {parts.length === 2 ? (
                <>
                  {parts[0]}
                  <span style={{color: me ? '#b5741a' : C.goldHi, fontWeight: 900, textShadow: me ? undefined : '0 0 18px rgba(255,217,138,0.7)', borderBottom: `4px solid ${me ? '#b5741a' : C.goldHi}`}}>{it.hook}</span>
                  {parts[1]}
                </>
              ) : it.text}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/** フェード付きの出し入れ（a〜b の間だけ 1、端は d 秒で） */
export const win = (t: number, a: number, b: number, d = 0.4) => Math.min(ramp(t, a, a + d), 1 - ramp(t, b - d, b));

// =====================================================================
// 強調テロップ Telop12（012 の新しい工夫。社長 2026-12-13「拡大の強調テロップが毎動画で被った演出になっている。
// 動画ごとに変えてほしい。一つの動画内でも被らせないように」）
//  - 012 では、これまでの動画で使った「枠が大きく縮んで現れる型（stamp・額縁）」「文字が叩きつけられる型（slam）」を使わない。
//  - 出方（fx）16種 × 要の語の強調（key）5種。1本の中で同じ組み合わせを2回使わず、続くテロップで同じ出方にしない。
//  - 暗い帯・黒枠なし。要の語は赤〜オレンジ（演出ルール②）。
// =====================================================================
export type FX12 = 'type' | 'wipe' | 'rise' | 'focus' | 'split' | 'vert' | 'spot' | 'flip' | 'glitch' | 'neon' | 'scan' | 'scatter' | 'stack' | 'echo' | 'curtain' | 'bar';
export type KEY12 = 'glow' | 'marker' | 'ring' | 'under' | 'pop';
export type Row12 = [string, boolean][];
export type T12 = {a: number; b: number; rows: Row12[]; fx: FX12; key: KEY12; size?: number; text?: string};
const KEYC = '#ff7a2e';
const hash12 = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const t12win = (x: T12) => ({a: x.a, b: x.b, text: x.text ?? x.rows.flat().map((p) => p[0]).join('')});
export const Telop12: React.FC<{t: number; x: T12}> = ({t, x}) => {
  const o = cl(Math.min((t - x.a) / 0.25, (x.b - t) / 0.3));
  if (t < x.a || t > x.b || o <= 0) return null;
  const u = t - x.a; // 経過秒
  const size = x.size ?? 100;
  const nChars = x.rows.flat().reduce((s, [w]) => s + Array.from(w).length, 0);
  const CH = Math.min(0.045, 0.9 / Math.max(1, nChars)); // 1文字あたりの出る間隔（全体で約0.9秒以内）
  const keyIn = x.fx === 'type' ? nChars * CH + 0.1 : 0.55; // 要の語の強調が始まる時刻
  const kp = ramp(u, keyIn, keyIn + 0.45);
  const font = x.fx === 'glitch' || x.fx === 'neon' || x.fx === 'stack' ? SANS : SERIFB;
  const vert = x.fx === 'vert';
  let g = 0; // 文字の通し番号
  const keyWrap = (node: React.ReactNode, k: number) => {
    const base: React.CSSProperties = {position: 'relative', display: 'inline-block', color: KEYC};
    if (x.key === 'glow') return <span key={k} style={{...base, textShadow: `0 0 ${18 + 26 * kp}px rgba(255,110,40,${0.45 + 0.35 * kp})`}}>{node}</span>;
    if (x.key === 'pop') return <span key={k} style={{...base, transform: `scale(${1 + 0.18 * Math.sin(Math.PI * kp)})`, textShadow: '0 0 26px rgba(255,110,40,0.55)'}}>{node}</span>;
    if (x.key === 'marker')
      return (
        <span key={k} style={base}>
          <span style={{position: 'absolute', left: vert ? '8%' : -6, right: vert ? '8%' : undefined, bottom: vert ? undefined : '6%', top: vert ? -6 : undefined, width: vert ? undefined : `calc(${kp * 100}% + 12px)`, height: vert ? `calc(${kp * 100}% + 12px)` : '38%', background: 'rgba(255,90,30,0.35)', borderRadius: 6}} />
          <span style={{position: 'relative'}}>{node}</span>
        </span>
      );
    if (x.key === 'under')
      return (
        <span key={k} style={base}>
          {node}
          <span style={{position: 'absolute', left: 0, bottom: -10, height: 7, width: `${kp * 100}%`, borderRadius: 4, background: KEYC, boxShadow: '0 0 16px rgba(255,110,40,0.8)'}} />
        </span>
      );
    // ring：手書き風の楕円で囲む（線が描かれていく）
    return (
      <span key={k} style={base}>
        {node}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: '-9%', top: '-18%', width: '118%', height: '136%', overflow: 'visible'}}>
          <path d="M8,52 C10,18 48,8 78,14 C98,20 99,72 70,88 C44,98 4,86 6,50 C7,34 18,22 30,17" fill="none" stroke={KEYC} strokeWidth={2.4} vectorEffect="non-scaling-stroke"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kp} style={{filter: 'drop-shadow(0 0 6px rgba(255,110,40,0.8))'}} strokeLinecap="round" />
        </svg>
      </span>
    );
  };
  const charStyle = (i: number, row: number): React.CSSProperties => {
    const s0 = i * CH;
    const p = ramp(u, s0, s0 + 0.32);
    const e = 1 - Math.pow(1 - p, 3);
    switch (x.fx) {
      case 'type': return {opacity: u >= s0 ? 1 : 0};
      case 'rise': return {opacity: e, transform: `translateY(${(1 - e) * 46}px)`};
      case 'scatter': {
        const hx = (hash12(i) - 0.5) * 900, hy = (hash12(i + 50) - 0.5) * 600, q = ramp(u, i * CH * 0.5, i * CH * 0.5 + 0.6), qe = 1 - Math.pow(1 - q, 3);
        return {opacity: cl(q * 2), transform: `translate(${hx * (1 - qe)}px, ${hy * (1 - qe)}px) rotate(${(hash12(i + 9) - 0.5) * 90 * (1 - qe)}deg)`};
      }
      case 'echo': return {opacity: e};
      case 'neon': {
        const on = u > s0 + 0.05 ? (u < s0 + 0.35 ? (hash12(Math.floor(u * 30) + i) > 0.45 ? 1 : 0.15) : 1) : 0;
        return {opacity: on, textShadow: `0 0 10px ${row % 2 ? '#ff9a5a' : '#ffe2b8'}, 0 0 28px rgba(255,150,80,0.7)`};
      }
      default: return {};
    }
  };
  const renderRow = (r: Row12, ri: number) =>
    r.map(([w, k], j) => {
      const chars = Array.from(w).map((c) => {
        const i = g++;
        return <span key={i} style={{display: 'inline-block', ...charStyle(i, ri)}}>{c}</span>;
      });
      return k ? keyWrap(chars, j) : <span key={j}>{chars}</span>;
    });
  // 行ごとの出方
  const rowStyle = (ri: number): React.CSSProperties => {
    const d = ri * 0.22;
    const p = ramp(u, d, d + 0.5);
    const e = 1 - Math.pow(1 - p, 3);
    switch (x.fx) {
      case 'wipe': return {clipPath: `inset(-20% ${100 - ramp(u, d, d + 0.6) * 100}% -20% 0)`, WebkitMaskImage: undefined};
      case 'focus': return {opacity: e, filter: `blur(${(1 - e) * 14}px)`, letterSpacing: 6 + (1 - e) * 40};
      case 'split': return {opacity: cl(p * 2), transform: `translateX(${(ri % 2 ? 1 : -1) * (1 - e) * 520}px)`};
      case 'flip': return {opacity: cl(p * 2), transform: `perspective(900px) rotateX(${(1 - e) * -92}deg)`, transformOrigin: '50% 100%'};
      case 'glitch': {
        const j = u < d + 0.45 ? 1 : 0;
        const ox = j ? (hash12(Math.floor(u * 24) + ri) - 0.5) * 30 : 0;
        return {opacity: u > d ? 1 : 0, transform: `translateX(${ox}px)`, textShadow: j ? `${-6 - ox / 3}px 0 rgba(255,60,90,0.8), ${6 + ox / 3}px 0 rgba(90,220,255,0.8)` : '0 0 24px rgba(255,190,120,0.35)'};
      }
      case 'scan': return {clipPath: `inset(-20% -5% ${100 - ramp(u, d, d + 0.55) * 120}% -5%)`};
      case 'curtain': {
        const q = ramp(u, d, d + 0.55) * 52;
        return {clipPath: `inset(-20% ${50 - q}% -20% ${50 - q}%)`};
      }
      case 'stack': {
        const q = ramp(u, d, d + 0.28);
        return {opacity: cl(q * 3), transform: `translateY(${(1 - q) * 70}px) scale(${1 - 0.08 * Math.sin(Math.PI * q)})`};
      }
      case 'bar': return {opacity: e, transform: `translateX(${(1 - e) * -80}px)`};
      case 'spot': return {};
      default: return {};
    }
  };
  const shadow = '0 0 30px rgba(255,190,120,0.35)';
  const rowsEl = x.rows.map((r, ri) => (
    <div key={ri} style={{fontFamily: font, fontSize: ri === 0 && x.rows.length > 1 ? size * 0.8 : size, letterSpacing: 6, color: C.ink, lineHeight: 1.32, whiteSpace: 'nowrap', textShadow: x.fx === 'neon' ? undefined : shadow, ...rowStyle(ri),
      ...(vert ? {writingMode: 'vertical-rl', lineHeight: 1.15} : {})}}>
      {renderRow(r, ri)}
    </div>
  ));
  // 包み（ブロック全体）の出方
  let block: React.ReactNode = <div style={{textAlign: 'center', display: vert ? 'flex' : 'block', flexDirection: 'row-reverse', gap: size * 0.4, alignItems: 'flex-start'}}>{rowsEl}</div>;
  if (x.fx === 'vert') {
    const q = ramp(u, 0, 0.7);
    block = <div style={{display: 'flex', flexDirection: 'row-reverse', gap: size * 0.35, alignItems: 'flex-start', clipPath: `inset(-5% -20% ${100 - q * 105}% -20%)`}}>{rowsEl}</div>;
  }
  if (x.fx === 'spot') {
    const q = ramp(u, 0, 0.75), qe = 1 - Math.pow(1 - q, 3);
    block = <div style={{textAlign: 'center', clipPath: `circle(${qe * 75}% at 50% 50%)`}}>{rowsEl}</div>;
  }
  if (x.fx === 'echo') {
    const q = ramp(u, 0, 0.7), qe = 1 - Math.pow(1 - q, 3);
    block = (
      <div style={{position: 'relative', textAlign: 'center'}}>
        {[3, 2, 1].map((n) => (
          <div key={n} style={{position: 'absolute', inset: 0, opacity: (1 - qe) * 0.35, transform: `translateX(${n * 60 * (1 - qe)}px)`, filter: 'blur(2px)'}}>{rowsEl}</div>
        ))}
        <div style={{position: 'relative'}}>{rowsEl}</div>
      </div>
    );
  }
  if (x.fx === 'bar') {
    const q = ramp(u, 0, 0.45);
    block = (
      <div style={{display: 'flex', alignItems: 'stretch', gap: 34}}>
        <div style={{width: 10, borderRadius: 5, background: KEYC, boxShadow: '0 0 18px rgba(255,110,40,0.8)', transform: `scaleY(${q})`, transformOrigin: '50% 0%'}} />
        <div style={{textAlign: 'left'}}>{rowsEl}</div>
      </div>
    );
  }
  if (x.fx === 'type') {
    const blink = Math.floor(u * 3) % 2 === 0 || u < nChars * CH + 0.2;
    block = (
      <div style={{textAlign: 'center'}}>
        {rowsEl}
        <div style={{height: 0}}><span style={{display: 'inline-block', width: 6, height: size * 0.9, background: C.ink, opacity: blink && u < x.b - x.a - 0.4 ? 0.8 : 0, transform: `translate(${size * 0.1}px, ${-size * 1.05}px)`}} /></div>
      </div>
    );
  }
  return (
    <AbsoluteFill12 o={o}>{block}</AbsoluteFill12>
  );
};
const AbsoluteFill12: React.FC<{o: number; children: React.ReactNode}> = ({o, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 110, boxSizing: 'border-box', opacity: o, pointerEvents: 'none'}}>{children}</div>
);
