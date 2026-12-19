// 恋と欲の化学 rikutsu-018「両想いなのに始まらない大人の男女」の共通部品（4パートで同じものを使う）。
// 018 の新しい工夫（012・015 になかったもの）：
//  1) 2人の心拍ライン（PulsePair）：画面の上か下を横切る2本の心電図の線（男＝青白、女性＝ピンク）。ずれて打っていた2本が、
//     sync（0〜1）に合わせて少しずつ重なり、1本に揃うと金色に光る。ライデン大学の「心拍と手の汗の同期」を、数字を使わずに目で見せる。
//     数値・目盛りは出さない（作った数字を出さないため）。
//  2) 4つの段階の階段（StageStairs）：第4章で、画面の右に4段の階段。いま話している段だけが光り、話し終えた段は金色で残る。
//     まだ話していない段の名前は「？」のまま。冒頭・第1〜3章では使わない（答えを先に出さない）。
//  3) 強調テロップ Telop18：社長 2026-12-13「拡大の強調テロップが毎動画で被った演出になっている。動画ごとに変えてほしい。
//     一つの動画内でも被らせないように」。012 の Telop12 の出方16種（type・wipe・rise・focus・split・vert・spot・flip・glitch・neon・scan・scatter・
//     stack・echo・curtain・bar）と、それ以前の「枠が縮んで現れる（stamp・額縁）」「叩きつける（slam）」を使わない。
//     018 の出方 12種 × 要の語の強調 5種。1本の中で同じ組み合わせを2回使わず、続くテロップで同じ出方にしない（パートの担当が守る）。
//     暗い帯・黒枠なし。要の語は赤〜オレンジ（演出ルール②）。
import React from 'react';
import {C, SERIFB, SANS, cl, ramp, out3} from '../rikutsu10/Kit10';
export {keyv, win, mix12} from '../rikutsu12/Kit12';

export const HIM = '#9fd4ff', HER = '#ff8fb1', GOLD18 = '#ffd27a', KEYC18 = '#ff6a2a', COLD18 = '#6f8fb3';

// =====================================================================
// 1) 2人の心拍ライン
// =====================================================================
/** 心電図の1拍の形（0〜1 の位相 → 高さ -1〜1） */
const beatShape = (p: number) => {
  const q = p - Math.floor(p);
  if (q < 0.08) return Math.sin((q / 0.08) * Math.PI) * 0.12; // P波
  if (q < 0.12) return 0;
  if (q < 0.14) return -0.25 * ((q - 0.12) / 0.02);
  if (q < 0.17) return -0.25 + 1.25 * ((q - 0.14) / 0.03); // R
  if (q < 0.2) return 1 - 1.45 * ((q - 0.17) / 0.03);
  if (q < 0.23) return -0.45 + 0.45 * ((q - 0.2) / 0.03);
  if (q < 0.32) return 0;
  if (q < 0.44) return Math.sin(((q - 0.32) / 0.12) * Math.PI) * 0.22; // T波
  return 0;
};
/** 2人の心拍ライン。t：秒、sync：0（ずれている）〜1（揃っている）、y：線の中心の高さ、w：幅、amp：振れ幅 */
export const PulsePair: React.FC<{t: number; o: number; sync: number; x?: number; y?: number; w?: number; amp?: number; bpm?: number; labels?: boolean}> = ({t, o, sync, x = 160, y = 140, w = 1600, amp = 46, bpm = 66, labels = true}) => {
  const uid = React.useId().replace(/:/g, '');
  if (o <= 0) return null;
  const s = cl(sync), N = 220, speed = bpm / 60, beatsOnScreen = 3.2;
  const offHer = 0.37 * (1 - s); // 女性の線の位相のずれ（揃うと0）
  const ampHer = amp * (0.82 + 0.18 * s);
  const path = (off: number, a: number, dy: number) => {
    let d = '';
    for (let i = 0; i <= N; i++) {
      const k = i / N, ph = t * speed - (1 - k) * beatsOnScreen + off;
      const yy = y + dy - beatShape(ph) * a;
      d += `${i ? 'L' : 'M'}${(x + k * w).toFixed(1)},${yy.toFixed(1)}`;
    }
    return d;
  };
  const dy = 22 * (1 - s); // 揃うまでは上下に少し離して描く
  const glow = s > 0.92 ? (s - 0.92) / 0.08 : 0;
  const colHim = s > 0.92 ? GOLD18 : HIM, colHer = s > 0.92 ? GOLD18 : HER;
  const headK = 1; // 右端に光る点
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o, pointerEvents: 'none'}}>
      <defs>
        <linearGradient id={`pp18fade${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0} />
          <stop offset="0.25" stopColor="#fff" stopOpacity={1} />
          <stop offset="1" stopColor="#fff" stopOpacity={1} />
        </linearGradient>
        <mask id={`pp18mask${uid}`}><rect x={x} y={y - amp * 2} width={w} height={amp * 4} fill={`url(#pp18fade${uid})`} /></mask>
      </defs>
      <g mask={`url(#pp18mask${uid})`}>
        <path d={path(0, amp, -dy)} fill="none" stroke={colHim} strokeWidth={4} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 ${8 + 14 * glow}px ${colHim})`}} />
        <path d={path(offHer, ampHer, dy)} fill="none" stroke={colHer} strokeWidth={4} strokeLinejoin="round" opacity={0.95} style={{filter: `drop-shadow(0 0 ${8 + 14 * glow}px ${colHer})`}} />
      </g>
      <circle cx={x + w * headK} cy={y - dy - beatShape(t * speed) * amp} r={7} fill={colHim} style={{filter: `drop-shadow(0 0 10px ${colHim})`}} />
      <circle cx={x + w * headK} cy={y + dy - beatShape(t * speed + offHer) * ampHer} r={7} fill={colHer} style={{filter: `drop-shadow(0 0 10px ${colHer})`}} />
      {labels && (
        <g fontFamily={SANS} fontSize={26} letterSpacing={3}>
          <text x={x - 16} y={y - Math.max(dy, 26) + 9} textAnchor="end" fill={colHim}>男</text>
          <text x={x - 16} y={y + Math.max(dy, 26) + 9} textAnchor="end" fill={colHer}>女性</text>
        </g>
      )}
    </svg>
  );
};

// =====================================================================
// 2) 4つの段階の階段（第4章だけで使う）
// =====================================================================
export const STAGES18 = ['覚えている', '乗ってくる', '名残惜しむ', 'また会う'] as const;
/** cur：いま話している段（1〜4、0＝なし）、shown：名前を出してよい段の数、done：金色にする段の数 */
export const StageStairs: React.FC<{t: number; o: number; cur: number; shown: number; done?: number; x?: number; y?: number; s?: number}> = ({t, o, cur, shown, done = 0, x = 1500, y = 860, s = 1}) => {
  if (o <= 0) return null;
  const stepW = 300 * s, stepH = 120 * s;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, pointerEvents: 'none'}}>
      {STAGES18.map((name, i) => {
        const n = i + 1, on = n === cur, fin = n <= done, vis = n <= shown;
        const pulse = on ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
        const left = x - (3 - i) * 46 * s, top = y - i * stepH;
        const col = fin ? GOLD18 : on ? KEYC18 : 'rgba(255,255,255,0.28)';
        return (
          <div key={i} style={{position: 'absolute', left, top, width: stepW, height: stepH - 14 * s, borderRadius: 14 * s,
            border: `3px solid ${col}`, background: on ? `rgba(255,106,42,${0.16 + 0.12 * pulse})` : fin ? 'rgba(255,210,122,0.12)' : 'rgba(255,255,255,0.04)',
            boxShadow: on ? `0 0 ${22 + 20 * pulse}px rgba(255,106,42,0.7)` : fin ? '0 0 16px rgba(255,210,122,0.45)' : 'none',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 2 * s, padding: `0 ${20 * s}px`, boxSizing: 'border-box', transform: on ? `translateX(${-8 * s}px)` : 'none'}}>
            <div style={{fontFamily: SANS, fontSize: 22 * s, color: col, letterSpacing: 2, whiteSpace: 'nowrap', lineHeight: 1.1}}>第{n}段階</div>
            <div style={{fontFamily: SERIFB, fontSize: 36 * s, lineHeight: 1.15, color: vis ? (fin || on ? C.ink : 'rgba(255,255,255,0.7)') : 'rgba(255,255,255,0.35)', letterSpacing: 3, whiteSpace: 'nowrap'}}>{vis ? name : '？'}</div>
          </div>
        );
      })}
    </div>
  );
};

// =====================================================================
// 3) 強調テロップ Telop18
// =====================================================================
// 出方（fx）：
//  sync    … 行が左右2つに割れた状態で上下にずれて出て、心拍のように2回脈打ちながら1つに重なる（018 の主題「揃う」）
//  ecg     … 心電図の線が左から走り、線が通ったところから文字が現れる
//  thread  … 赤い糸が上から垂れて結び目を作り、そこから文字が左右へほどけるように広がる
//  pulse   … 文字全体が「ドクン、ドクン」と2回だけ脈打って大きさが落ち着く（拡大の型ではなく、等倍のまま一瞬ふくらむ）
//  ink     … 墨がにじむように、ぼかした濃い影から文字の輪郭が浮かび上がる
//  tilt    … 文字が1字ずつ奥に倒れた状態から起き上がる（ドミノを逆に起こす）
//  door    … 中央の縦の光の線が左右に開き、扉の奥から文字が見える
//  orbit   … 文字が画面中央を小さく回る円の上から、それぞれの位置へ降りてくる
//  bloom   … 真ん中の字から外側へ順に咲くように出る
//  shadow  … まず文字の影だけが床に落ち、影から本体が立ち上がる
//  dust    … 細かい光の粒が集まって文字の形になる
//  breath  … 字間が大きく広がった状態から、息を吐くようにゆっくり詰まる（ぼかしは使わない）
export type FX18 = 'sync' | 'ecg' | 'thread' | 'pulse' | 'ink' | 'tilt' | 'door' | 'orbit' | 'bloom' | 'shadow' | 'dust' | 'breath';
// 要の語の強調（key）：
//  fill   … 要の語が白からオレンジへ、左から右に塗られていく
//  beat   … 要の語だけが心拍のリズムで小さく脈打ち続ける
//  line   … 要の語の下に、心電図の形の線が走る
//  dots   … 要の語の上に傍点（・）が1つずつ打たれる
//  halo   … 要の語の後ろに、ぼんやりした丸い光が灯る
export type KEY18 = 'fill' | 'beat' | 'line' | 'dots' | 'halo';
export type Row18 = [string, boolean][];
export type T18 = {a: number; b: number; rows: Row18[]; fx: FX18; key: KEY18; size?: number; text?: string};
const hash18 = (n: number) => {
  const v = Math.sin(n * 91.7 + 17.3) * 43758.5453;
  return v - Math.floor(v);
};
export const t18win = (x: T18) => ({a: x.a, b: x.b, text: x.text ?? x.rows.flat().map((p) => p[0]).join('')});

export const Telop18: React.FC<{t: number; x: T18}> = ({t, x}) => {
  const o = cl(Math.min((t - x.a) / 0.25, (x.b - t) / 0.3));
  if (t < x.a || t > x.b || o <= 0) return null;
  const u = t - x.a;
  const size = x.size ?? 100;
  const all = x.rows.flat().reduce((s, [w]) => s + Array.from(w).length, 0);
  const CH = Math.min(0.05, 0.85 / Math.max(1, all));
  const keyIn = 0.6;
  const kp = ramp(u, keyIn, keyIn + 0.5);
  const font = x.fx === 'ecg' || x.fx === 'dust' ? SANS : SERIFB;
  let g = 0;
  const keyWrap = (chars: React.ReactNode, k: number, len: number) => {
    const base: React.CSSProperties = {position: 'relative', display: 'inline-block'};
    if (x.key === 'fill') {
      return (
        <span key={k} style={base}>
          <span style={{color: C.ink}}>{chars}</span>
          <span style={{position: 'absolute', left: 0, top: 0, color: KEYC18, clipPath: `inset(-20% ${100 - kp * 100}% -20% 0)`, textShadow: '0 0 22px rgba(255,106,42,0.6)'}}>{chars}</span>
        </span>
      );
    }
    if (x.key === 'beat') {
      const ph = (u * 66) / 60, q = ph - Math.floor(ph), b = q < 0.12 ? Math.sin((q / 0.12) * Math.PI) : 0;
      return <span key={k} style={{...base, color: KEYC18, transform: `scale(${1 + 0.07 * b * kp})`, textShadow: `0 0 ${16 + 18 * b}px rgba(255,106,42,0.6)`}}>{chars}</span>;
    }
    if (x.key === 'line') {
      const pts = Array.from({length: 41}, (_, i) => `${(i / 40) * 100},${(60 - beatShape(i / 40 * 2 + 0.05) * 38).toFixed(1)}`).join(' ');
      return (
        <span key={k} style={{...base, color: KEYC18}}>
          {chars}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: -size * 0.28, width: '100%', height: size * 0.32, overflow: 'visible'}}>
            <polyline points={pts} fill="none" stroke={KEYC18} strokeWidth={2.6} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kp}
              style={{filter: 'drop-shadow(0 0 6px rgba(255,106,42,0.9))'}} strokeLinejoin="round" />
          </svg>
        </span>
      );
    }
    if (x.key === 'dots') {
      return (
        <span key={k} style={{...base, color: KEYC18}}>
          <span style={{position: 'absolute', left: 0, right: 0, top: -size * 0.32, display: 'flex', justifyContent: 'space-around'}}>
            {Array.from({length: len}).map((_, i) => (
              <span key={i} style={{width: size * 0.13, height: size * 0.13, borderRadius: '50%', background: KEYC18, opacity: kp * len > i ? 1 : 0, boxShadow: '0 0 10px rgba(255,106,42,0.9)'}} />
            ))}
          </span>
          {chars}
        </span>
      );
    }
    // halo
    return (
      <span key={k} style={{...base, color: KEYC18}}>
        <span style={{position: 'absolute', left: '-25%', top: '-35%', width: '150%', height: '170%', borderRadius: '50%', opacity: kp,
          background: 'radial-gradient(closest-side, rgba(255,140,60,0.42), rgba(255,140,60,0.12) 60%, rgba(255,140,60,0))'}} />
        <span style={{position: 'relative'}}>{chars}</span>
      </span>
    );
  };
  const charStyle = (i: number): React.CSSProperties => {
    const s0 = i * CH;
    const p = ramp(u, s0, s0 + 0.4);
    const e = out3(p);
    switch (x.fx) {
      case 'tilt': return {opacity: cl(p * 3), transform: `perspective(700px) rotateX(${(1 - e) * 80}deg)`, transformOrigin: '50% 100%'};
      case 'orbit': {
        const ang = (hash18(i) * 2 - 1) * Math.PI + u * 3, r = 260 * (1 - e);
        return {opacity: cl(p * 2.5), transform: `translate(${Math.cos(ang) * r}px, ${Math.sin(ang) * r * 0.5}px)`};
      }
      case 'bloom': {
        const mid = (all - 1) / 2, d = Math.abs(i - mid) * CH * 1.4, q = out3(ramp(u, d, d + 0.38));
        return {opacity: q, transform: `scale(${0.6 + 0.4 * q})`};
      }
      case 'dust': {
        const q = out3(ramp(u, i * CH * 0.6, i * CH * 0.6 + 0.7));
        return {opacity: q, filter: `drop-shadow(0 0 ${(1 - q) * 18}px ${GOLD18})`, transform: `translateY(${(1 - q) * -18}px)`};
      }
      default: return {};
    }
  };
  const renderRow = (r: Row18) =>
    r.map(([w, k], j) => {
      const arr = Array.from(w);
      const chars = arr.map((c) => {
        const i = g++;
        return <span key={i} style={{display: 'inline-block', ...charStyle(i)}}>{c}</span>;
      });
      return k ? keyWrap(chars, j, arr.length) : <span key={j} style={{color: C.ink}}>{chars}</span>;
    });
  const rowStyle = (ri: number): React.CSSProperties => {
    const d = ri * 0.2;
    const p = ramp(u, d, d + 0.6), e = out3(p);
    switch (x.fx) {
      case 'ecg': return {clipPath: `inset(-25% ${100 - ramp(u, d, d + 0.7) * 100}% -25% 0)`};
      case 'pulse': {
        const ph = ramp(u, d, d + 0.9), b = Math.max(0, Math.sin(ph * Math.PI * 4)) * (1 - ph);
        return {opacity: cl(p * 3), transform: `scale(${1 + 0.06 * b})`};
      }
      case 'ink': {
        const q = ramp(u, d, d + 0.8);
        return {opacity: cl(q * 1.6), textShadow: `0 0 ${(1 - q) * 40 + 24}px rgba(${q < 0.5 ? '20,10,30' : '255,190,120'},${q < 0.5 ? 0.9 : 0.35})`, color: undefined, filter: `contrast(${0.6 + 0.4 * q})`};
      }
      case 'breath': return {opacity: cl(p * 2), letterSpacing: 6 + (1 - e) * 70};
      case 'thread': {
        const q = ramp(u, 0.25 + d, 0.85 + d);
        return {clipPath: `inset(-25% ${50 - q * 52}% -25% ${50 - q * 52}%)`};
      }
      default: return {};
    }
  };
  const shadowTxt = '0 0 30px rgba(255,190,120,0.35)';
  const rowsEl = x.rows.map((r, ri) => {
    const base: React.CSSProperties = {fontFamily: font, fontSize: ri === 0 && x.rows.length > 1 ? size * 0.8 : size, letterSpacing: 6, lineHeight: 1.34, whiteSpace: 'nowrap', textShadow: shadowTxt, ...rowStyle(ri),
      // 2026-12-14 社長「オレンジの文字の上にある・が他の文字と被らないように」：傍点のある行は上の行との間を空ける
      ...(x.key === 'dots' && ri > 0 && r.some((q) => q[1]) ? {marginTop: size * 0.34} : {})};
    if (x.fx === 'sync') {
      // 行を左右2つに割って、上下にずらした所から2回脈打ちながら重ねる
      const q = ramp(u, ri * 0.2, ri * 0.2 + 0.9), qe = out3(q), beatK = Math.max(0, Math.sin(q * Math.PI * 4)) * (1 - q);
      const off = (1 - qe) * 46 + beatK * 10;
      return (
        <div key={ri} style={{...base, position: 'relative'}}>
          <div style={{clipPath: 'inset(-25% 50% -25% 0)', transform: `translate(${-(1 - qe) * 40}px, ${-off}px)`, opacity: cl(q * 3)}}>{renderRow(r)}</div>
          <div style={{position: 'absolute', inset: 0, clipPath: 'inset(-25% 0 -25% 50%)', transform: `translate(${(1 - qe) * 40}px, ${off}px)`, opacity: cl(q * 3)}}>{(g -= Array.from(r.map((p) => p[0]).join('')).length, renderRow(r))}</div>
        </div>
      );
    }
    return <div key={ri} style={base}>{renderRow(r)}</div>;
  });
  let block: React.ReactNode = <div style={{textAlign: 'center'}}>{rowsEl}</div>;
  if (x.fx === 'ecg') {
    const q = ramp(u, 0, 0.9);
    const pts = Array.from({length: 120}, (_, i) => `${i * 16},${(60 - beatShape(i / 120 * 4 + 0.1) * 50).toFixed(1)}`).join(' ');
    block = (
      <div style={{position: 'relative', textAlign: 'center'}}>
        <svg width={1920} height={120} style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', overflow: 'visible', opacity: 1 - ramp(u, 1.0, 1.5)}}>
          <polyline points={pts} fill="none" stroke={KEYC18} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} style={{filter: 'drop-shadow(0 0 10px rgba(255,106,42,0.9))'}} />
        </svg>
        <div style={{position: 'relative'}}>{rowsEl}</div>
      </div>
    );
  }
  if (x.fx === 'thread') {
    const q = ramp(u, 0, 0.35), knot = ramp(u, 0.3, 0.5);
    block = (
      <div style={{position: 'relative', textAlign: 'center'}}>
        <div style={{position: 'absolute', left: '50%', top: -700, width: 4, height: 700 * q, background: '#ff4f5e', boxShadow: '0 0 12px rgba(255,79,94,0.9)', transform: 'translateX(-50%)', opacity: 1 - ramp(u, 1.2, 1.6)}} />
        <div style={{position: 'absolute', left: '50%', top: -18, width: 34 * knot, height: 34 * knot, borderRadius: '50%', border: '4px solid #ff4f5e', transform: 'translate(-50%,-50%)', opacity: 1 - ramp(u, 1.2, 1.6)}} />
        <div style={{position: 'relative'}}>{rowsEl}</div>
      </div>
    );
  }
  if (x.fx === 'door') {
    const q = out3(ramp(u, 0.15, 0.85)), line = ramp(u, 0, 0.18);
    block = (
      <div style={{position: 'relative', textAlign: 'center'}}>
        <div style={{clipPath: `inset(-25% ${50 - q * 52}% -25% ${50 - q * 52}%)`}}>{rowsEl}</div>
        {[-1, 1].map((sg) => (
          <div key={sg} style={{position: 'absolute', top: '-12%', bottom: '-12%', left: `calc(50% + ${sg * q * 52}%)`, width: 4, background: GOLD18, opacity: line * (1 - ramp(u, 0.9, 1.3)), boxShadow: `0 0 18px ${GOLD18}`}} />
        ))}
      </div>
    );
  }
  if (x.fx === 'shadow') {
    const q = out3(ramp(u, 0.25, 0.9)), sh = ramp(u, 0, 0.3);
    block = (
      <div style={{position: 'relative', textAlign: 'center'}}>
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${size * 0.55}px) scaleY(${-0.35})`, opacity: sh * 0.45 * (1 - 0.6 * q), filter: 'blur(3px)', color: '#000'}}>{x.rows.map((r, ri) => <div key={ri} style={{fontFamily: font, fontSize: size, letterSpacing: 6, lineHeight: 1.34, color: '#05040a'}}>{r.map((p) => p[0]).join('')}</div>)}</div>
        <div style={{position: 'relative', clipPath: `inset(${100 - q * 100}% -10% -25% -10%)`, transform: `translateY(${(1 - q) * 20}px)`}}>{rowsEl}</div>
      </div>
    );
  }
  if (x.fx === 'dust') {
    const q = ramp(u, 0, 0.9);
    block = (
      <div style={{position: 'relative', textAlign: 'center'}}>
        {Array.from({length: 46}).map((_, i) => {
          const sx = (hash18(i) - 0.5) * 1500, sy = (hash18(i + 99) - 0.5) * 700, k = out3(q);
          return <div key={i} style={{position: 'absolute', left: `calc(50% + ${sx * (1 - k)}px)`, top: `calc(50% + ${sy * (1 - k)}px)`, width: 6, height: 6, borderRadius: '50%', background: GOLD18, opacity: (1 - k) * 0.9, boxShadow: `0 0 10px ${GOLD18}`}} />;
        })}
        <div style={{position: 'relative'}}>{rowsEl}</div>
      </div>
    );
  }
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 110, boxSizing: 'border-box', opacity: o, pointerEvents: 'none'}}>{block}</div>
  );
};
