// 033 の人物・吹き出し・スマホ（028 の棒人間と同じ形。社長 2026-12-23「以前の棒人間に戻してほしい」）。足もとの影だけ足した
import React from 'react';
import {C, F, lin, out3} from './core';

// 2026-12-23 社長「人のデザインが不気味です。以前の棒人間に戻してほしい」：人物は 020〜022 と同じ棒人間（rikutsu10/Kit10 の Fig と同じ形・色）
export const MAN28 = '#cfd8ea', WOMAN28 = '#f3c9c2', INK28 = '#1a1426';
export type Face = {smile?: number; blush?: number; lid?: number; look?: number; talk?: number; brow?: number; nod?: number; lean?: number; dim?: number; surprise?: number; arm?: number; walk?: number; droop?: number};
/** 棒人間。who＝'m' 男（青みの白）/'w' 女（桃色・スカート・後ろ髪）。(x,y)＝首の付け根、s=1 で頭の直径約 130px・足もとは y+440。
 *  表情は口や鼻を描かず、体の動きで見せる：look の符号で向き（＋＝右）、talk 0〜1（話すと頭が小さく揺れる）、nod（うなずき px）、lid 1＝目を閉じる、
 *  smile が負か droop 0〜1 でうつむく、blush＝頬の赤み、surprise＝体が跳ねる、arm 0〜1＝前へ手を上げる、walk 1＝歩く、dim＝暗く。col で色を変えられる（灰＝対象外、金＝選ばれる男） */
export const Person: React.FC<{t: number; who: 'm' | 'w'; x: number; y: number; s?: number; o?: number; ph?: number; col?: string; body?: boolean} & Face> = ({t, who, x, y, s = 1, o = 1, ph = 0, col, body = true, smile = 0.3, blush = 0, lid = 0, look = 0.5, talk = 0, nod = 0, lean = 0, dim = 0, surprise = 0, arm = 0, walk = 0, droop = 0}) => {
  const c = col ?? (who === 'm' ? MAN28 : WOMAN28), dir = look < 0 ? -1 : 1, a = Math.sin(t * 4.2 + ph) * walk, w = who === 'w';
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4 * walk + Math.sin(t * 1.7 + ph) * 1.6 + surprise * 9;
  const dr = Math.max(droop, Math.max(0, -smile)), hd = Math.sin(t * 0.9 + ph * 2) * 3.5 + dr * 18 + nod * 0.7 + talk * Math.sin(t * 13 + ph) * 4;
  const bl = ((t + ph) % 3.4) < 0.12 ? 0.1 : Math.max(0.1, 1 - lid);
  return (
    <g transform={`translate(${x},${y}) scale(${3 * s * dir},${3 * s}) translate(0,${146 - bob})`} opacity={o} style={dim ? {filter: `brightness(${1 - dim * 0.55})`} : undefined}>
      {body && <><g transform={`rotate(${a * 22},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={c} /></g><g transform={`rotate(${-a * 22},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={c} opacity={0.75} /></g></>}
      <g transform={`rotate(${lean},0,-60)`}>
        {body && (w ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={c} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={c} />)}
        <g transform={`rotate(${hd},0,-150)`}>
          <circle cx={4} cy={-168} r={22} fill={c} />
          {w && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={c} />}
          {blush > 0 && <ellipse cx={13} cy={-161} rx={5} ry={3} fill="#ff5a6a" opacity={0.65 * blush} />}
          <ellipse cx={14} cy={-170} rx={3} ry={4 * bl} fill={INK28} />
        </g>
        {body && <g transform={`rotate(${-a * 18 + Math.sin(t * 1.3 + ph) * 3 - arm * 75 - talk * 8 * (1 + Math.sin(t * 5))},0,-130)`}><rect x={-7} y={-132} width={14} height={62} rx={7} fill={c} stroke="rgba(26,20,38,0.16)" strokeWidth={1.2} /></g>}
      </g>
    </g>
  );
};

export const Wine: React.FC<{x: number; y: number; s?: number; fill?: number; t?: number}> = ({x, y, s = 1, fill = 0.6, t = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <clipPath id={`wg${Math.round(x)}${Math.round(y)}`}><path d="M-26 -120C-34 -66 -18 -48 0 -46C18 -48 34 -66 26 -120z" /></clipPath>
    <rect x={-40} y={-46 - 62 * fill} width={80} height={80} fill="#a3182f" clipPath={`url(#wg${Math.round(x)}${Math.round(y)})`} transform={`rotate(${Math.sin(t * 2) * 1.5})`} />
    <path d="M-26 -120C-34 -66 -18 -48 0 -46C18 -48 34 -66 26 -120M0 -46V-4M-24 0Q0 -10 24 0" fill="none" stroke="rgba(255,240,215,0.8)" strokeWidth={3.5} strokeLinecap="round" />
  </g>
);
export const Candle28: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => {
  const f = 1 + 0.12 * Math.sin(t * 9) + 0.06 * Math.sin(t * 23);
  return <g transform={`translate(${x},${y}) scale(${s})`}><circle cy={-86} r={120 * f} fill="url(#cg28)" /><rect x={-13} y={-60} width={26} height={60} rx={5} fill="#f1e3c8" /><path d={`M0 ${-60 - 44 * f}C16 -84 14 -66 0 -62C-14 -66 -16 -84 0 ${-60 - 44 * f}z`} fill="#ffc45e" /><path d={`M0 ${-60 - 24 * f}C7 -76 6 -66 0 -64C-6 -66 -7 -76 0 ${-60 - 24 * f}z`} fill="#fff3cf" /></g>;
};
export const Dish: React.FC<{x: number; y: number; s?: number; eaten?: number}> = ({x, y, s = 1, eaten = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse rx={92} ry={22} fill="#efe6d8" /><ellipse rx={64} ry={13} fill="#d9cdbb" /><g opacity={1 - eaten}><path d="M-38 -4C-30 -34 28 -36 38 -4z" fill="#9c4a2c" /><path d="M-20 -20q8-14 18-6M8 -24q10-10 18 2" stroke="#6fae5a" strokeWidth={7} fill="none" strokeLinecap="round" /></g></g>
);

/** 夜のレストランの2人席（左＝男、右＝女）。man / woman に表情、kids に追加の絵（SVG）。bg=false で背景なし。
 *  明かり warm 0〜1、cam は親で。人物の頭は y≈330〜560、テーブルの上面は y≈800（字幕の上）。頭の上 y=130〜300 が文字の場所 */
export const DinnerStage: React.FC<{t: number; man?: Face & {o?: number}; woman?: Face & {o?: number}; warm?: number; eaten?: number; wine?: [number, number]; bg?: boolean; gap?: number; s?: number; children?: React.ReactNode}> = ({t, man = {}, woman = {}, warm = 1, eaten = 0, wine = [0.6, 0.6], bg = true, gap = 420, s = 1.15, children}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <defs>
      <radialGradient id="cg28"><stop offset="0" stopColor="#ffb65a" stopOpacity={0.5 * warm} /><stop offset="1" stopColor="#ffb65a" stopOpacity={0} /></radialGradient>
      <linearGradient id="wall28" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120d18" /><stop offset="1" stopColor="#2a1620" /></linearGradient>
      <linearGradient id="tbl28" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0e4d2" /><stop offset="1" stopColor="#8f7a68" /></linearGradient>
      <linearGradient id="fadeB28" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05060c" stopOpacity={0} /><stop offset="1" stopColor="#05060c" stopOpacity={0.96} /></linearGradient>
    </defs>
    {bg && <g>
      <rect width={1920} height={1080} fill="url(#wall28)" />
      <g><rect x={560} y={90} width={800} height={520} rx={12} fill="#0b1226" stroke="#4a2f2c" strokeWidth={14} />
        {Array.from({length: 26}, (_, i) => { const h = 90 + ((i * 53) % 190), x = 574 + i * 30; return <g key={i}><rect x={x} y={603 - h} width={27} height={h} fill="#141c36" />{Array.from({length: Math.floor(h / 34)}, (_, j) => <rect key={j} x={x + 7} y={612 - h + j * 32} width={11} height={14} fill="#ffcf7d" opacity={((i * 7 + j * 5) % 4 === 0 ? 0.1 : 0.55) * (0.8 + 0.2 * Math.sin(t * 0.7 + i + j))} />)}</g>; })}
        <path d="M960 90V610M560 330H1360" stroke="#4a2f2c" strokeWidth={9} /></g>
      {[250, 1670].map((x, i) => <g key={x}><path d={`M${x} 0V${150 + Math.sin(t * 0.6 + i) * 3}`} stroke="#5b4636" strokeWidth={5} /><circle cx={x} cy={210} r={230} fill="url(#cg28)" /><path d={`M${x - 58} 214L${x - 26} 148H${x + 26}L${x + 58} 214z`} fill="#c98a3c" /><ellipse cx={x} cy={215} rx={58} ry={9} fill="#ffe0a0" /></g>)}
    </g>}
    <Person t={t} who="m" x={960 - gap} y={600} s={s} look={0.75} {...man} />
    <Person t={t} who="w" x={960 + gap} y={600} s={s} ph={2} look={-0.75} {...woman} />
    <path d="M130 830Q960 740 1790 830L1920 1080H0z" fill="url(#tbl28)" />
    <Candle28 x={960} y={812} t={t} s={1.1} />
    <Dish x={960 - gap} y={850} s={1.25} eaten={eaten} /><Dish x={960 + gap} y={850} s={1.25} eaten={eaten} />
    <Wine x={960 - gap + 200} y={842} fill={wine[0]} t={t} s={1.1} /><Wine x={960 + gap - 200} y={842} fill={wine[1]} t={t} s={1.1} />
    <rect y={840} width={1920} height={240} fill="url(#fadeB28)" />
    {children}
  </svg>
);

/** 吹き出し（せりふ）／心の声（think）。SVG の外に置く div。文字は自動で折り返さないので rows で行を渡す */
export const Bubble: React.FC<{t: number; at: number; until?: number; x: number; y: number; rows: React.ReactNode[]; size?: number; think?: boolean; side?: 'l' | 'r'; tone?: 'plain' | 'gold' | 'rose'}> = ({t, at, until, x, y, rows, size = 40, think, side = 'l', tone = 'plain'}) => {
  const k = out3(lin(t, at, at + 0.45)), o = k * (until !== undefined ? 1 - lin(t, until - 0.35, until) : 1);
  const bg = tone === 'gold' ? C.cyan : tone === 'rose' ? '#ffd3d8' : '#f3ece0';
  return <div style={{position: 'absolute', left: x, top: y + Math.sin(t * 1.3 + x) * 3, opacity: o, transform: `scale(${0.8 + 0.2 * k})`, transformOrigin: side === 'l' ? '20% 100%' : '80% 100%'}}>
    <div style={{padding: '20px 34px', borderRadius: think ? 60 : 24, background: bg, color: '#1b1420', fontFamily: F.sans, fontWeight: 700, fontSize: size, lineHeight: 1.4, whiteSpace: 'nowrap', boxShadow: '0 12px 34px rgba(0,0,0,0.4)'}}>{rows.map((r, i) => <div key={i}>{r}</div>)}</div>
    {think ? <>{[0, 1].map((i) => <div key={i} style={{position: 'absolute', bottom: -26 - i * 24, [side === 'l' ? 'left' : 'right']: 70 - i * 22, width: 22 - i * 8, height: 22 - i * 8, borderRadius: 20, background: bg}} />)}</>
      : <div style={{position: 'absolute', bottom: -20, [side === 'l' ? 'left' : 'right']: 60, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${bg}`}} />}
  </div>;
};

/** スマホのトーク画面。msgs の at の時刻に1通ずつ出る。me＝自分（右・金）。read で「既読」、time で時刻、stamp でスタンプ風の丸 */
export const Talk: React.FC<{t: number; x: number; y: number; w?: number; h?: number; name?: string; msgs: {at: number; rows: string[]; me?: boolean; read?: number; time?: string}[]; typing?: [number, number]; size?: number; clockText?: string; o?: number; rot?: number}> = ({t, x, y, w = 560, h = 700, name = '彼女', msgs, typing, size = 28, clockText = '21:40', o = 1, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 46, background: '#0c1020', border: '9px solid #2b3147', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', overflow: 'hidden', opacity: o, transform: `rotate(${rot}deg)`, fontFamily: F.sans}}>
    <div style={{display: 'flex', justifyContent: 'space-between', padding: '14px 34px 0', fontSize: 20, fontWeight: 700, color: C.gray}}><span>{clockText}</span><span>●●●</span></div>
    <div style={{padding: '8px 30px 12px', fontSize: 28, fontWeight: 900, color: C.white, borderBottom: '2px solid rgba(255,255,255,0.12)'}}>‹　{name}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 16}}>
      {msgs.filter((m) => t >= m.at).map((m, i) => { const k = out3(lin(t, m.at, m.at + 0.4)); return (
        <div key={i} style={{display: 'flex', flexDirection: m.me ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: 10, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
          <div style={{padding: '13px 20px', borderRadius: 22, background: m.me ? C.cyan : '#f3ece0', color: '#1b1420', fontWeight: 700, fontSize: size, lineHeight: 1.42, whiteSpace: 'nowrap'}}>{m.rows.map((r, j) => <div key={j}>{r}</div>)}</div>
          <div style={{fontSize: 18, color: C.gray, textAlign: m.me ? 'right' : 'left'}}>{m.read !== undefined && <div style={{opacity: lin(t, m.read, m.read + 0.2)}}>既読</div>}{m.time}</div>
        </div>); })}
      {typing && t >= typing[0] && t < typing[1] && <div style={{display: 'flex', gap: 8, padding: '18px 22px', background: '#f3ece0', borderRadius: 22, width: 92}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: '#6a6070', transform: `translateY(${Math.sin(t * 7 - i) * 5}px)`}} />)}</div>}
    </div>
  </div>
);

/** 棒人間の頭の中を見せる図（大きな丸い頭の断面）。中に children（SVG）を描く。頭の中心は (0,-150)、中の広さは半径 150 ほど。女は後ろ髪つき。flip で左向き */
export const HeadView: React.FC<{x: number; y: number; s?: number; who: 'm' | 'w'; flip?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, who, flip, o = 1, children}) => {
  const c = who === 'm' ? MAN28 : WOMAN28;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <g transform={flip ? 'scale(-1,1)' : undefined}>
      {who === 'm' ? <path d="M-120 150V104Q-120 52 -62 46H62Q120 52 120 104V150z" fill={c} /> : <path d="M-104 150L-58 44H58L104 150z" fill={c} />}
      {who === 'w' && <path d="M-150 -230C-210 -190 -214 -60 -176 24C-130 40 -84 34 -50 10L-20 -40z" fill={c} />}
      <circle cy={-150} r={176} fill={c} /><circle cy={-150} r={158} fill="#131a30" />
    </g>
    {children}
  </g>;
};
/** 画面の下を暗く落とす帯。人物や明るい絵が字幕（y 960〜1040）の後ろに来る場面では、絵の最後に必ず置く */
export const Foot: React.FC<{from?: number}> = ({from = 820}) => <div style={{position: 'absolute', left: 0, right: 0, top: from, bottom: 0, background: 'linear-gradient(rgba(3,5,11,0), rgba(3,5,11,0.94) 45%)'}} />;
