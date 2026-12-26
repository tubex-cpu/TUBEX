// 恋と欲の化学 rikutsu-019 本編（パートB〜F）で使う自作の絵。すべて SVG/HTML の自作で、人影は顔なし。
// 社長 2026-12-14「画面下段字幕とイラストは被せないように注意してください」：絵と文字は y≦880 に収める（字幕は y≒950〜1010）。
// 数字は台本にあるものだけ（1960年代・750人・18歳・3分の2・7割・2割・20個・10個・3週間前・167組・1ヶ月・9ヶ月・100パーセント・48歳・半年・2時間・5分・3分）。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3, LabBackground, Fig, MAN, WOMAN, Glass} from '../rikutsu10/Kit10';
import {AMBER, TEAL, KEY19, KEY19B, SILVER, LIQ, win, Flasky, Molecule, Bokeh} from './Kit19';

export const FLOOR = 860; // 人の足もと（字幕の帯より上）
export type Ctx = {t: number; S: (id: string) => number; E: (id: string) => number; kw: (id: string, w: string) => number; amp: (t: number) => number};
const gradKey: React.CSSProperties = {background: `linear-gradient(180deg, ${KEY19B} 0%, ${KEY19} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'};
export const fmtN = (n: number) => Math.round(n).toLocaleString('en-US');

/** 研究室の背景（暗め）＋光の粒 */
export const Lab19: React.FC<{t: number; warm?: number; dark?: number; seed?: number}> = ({t, warm = 0.15, dark = 0.4, seed = 7}) => (
  <>
    <LabBackground t={t} warm={warm} />
    <AbsoluteFill style={{background: `rgba(3,5,12,${dark})`}} />
    <Bokeh t={t} seed={seed} o={0.45} y1={700} />
  </>
);

/** 文字（HTML）。x,y は中心。 */
export const Txt: React.FC<{x: number; y: number; o?: number; size?: number; col?: string; font?: string; hot?: boolean; ls?: number; children: React.ReactNode; anchor?: 'c' | 'l'}> = ({x, y, o = 1, size = 48, col = C.ink, font = SERIFB, hot, ls = 4, children, anchor = 'c'}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: anchor === 'c' ? 'translate(-50%,-50%)' : 'translateY(-50%)', opacity: o, fontFamily: font, fontSize: size, color: col, letterSpacing: ls, whiteSpace: 'nowrap', lineHeight: 1.25, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.7))', ...(hot ? gradKey : {})}}>{children}</div>
  );

/** 数字のカウントアップ */
export const Count: React.FC<{t: number; a: number; d?: number; to: number; x: number; y: number; size?: number; pre?: string; suf?: string; col?: string; o?: number; hot?: boolean}> = ({t, a, d = 1.2, to, x, y, size = 120, pre = '', suf = '', col = C.goldHi, o = 1, hot}) => {
  const p = out3(cl((t - a) / d));
  return <Txt x={x} y={y} size={size} col={col} font={SERIF} o={o * cl((t - a) / 0.25)} hot={hot} ls={2}>{pre}{fmtN(to * p)}<span style={{fontSize: size * 0.45}}>{suf}</span></Txt>;
};

// ---------- 章の札：ガラスのフラスコに液体が満ちて、章の名前が浮かぶ ----------
export const ChapterCard: React.FC<{t: number; a: number; label: string; title: string[]; sub?: string}> = ({t, a, label, title, sub}) => {
  const fill = out3(cl((t - a - 0.2) / 1.6));
  const lvl = 300 - 250 * fill;
  const bub = Array.from({length: 9}, (_, i) => {
    const q = (t * (0.4 + i * 0.05) + i * 0.31) % 1;
    return {x: 470 + ((i * 41) % 180), y: 760 - q * (760 - (lvl + 470)), r: 4 + (i % 3) * 3, o: Math.sin(Math.PI * q) * fill};
  });
  return (
    <AbsoluteFill>
      <Lab19 t={t} warm={0.3} dark={0.55} seed={11} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="ccFlask"><path d="M500,300 L500,470 L380,760 Q370,800 410,800 L770,800 Q810,800 800,760 L680,470 L680,300 Z" /></clipPath>
          <linearGradient id="ccLiq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={LIQ[1]} /><stop offset="0.45" stopColor={LIQ[2]} /><stop offset="0.75" stopColor={LIQ[3]} /><stop offset="1" stopColor={LIQ[4]} /></linearGradient>
        </defs>
        <ellipse cx={590} cy={640} rx={330} ry={260} fill={LIQ[3]} opacity={0.22 * fill} style={{filter: 'blur(50px)'}} />
        <g clipPath="url(#ccFlask)">
          <path d={`M360,${lvl + 470 + Math.sin(t * 2) * 6} Q450,${lvl + 455} 590,${lvl + 470 + Math.sin(t * 2.4) * 8} T820,${lvl + 470} L820,820 L360,820 Z`} fill="url(#ccLiq)" opacity={0.92} />
          {bub.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="rgba(255,236,190,0.9)" strokeWidth={2} opacity={b.o} />)}
        </g>
        <path d="M500,300 L500,470 L380,760 Q370,800 410,800 L770,800 Q810,800 800,760 L680,470 L680,300" fill="none" stroke="rgba(255,245,230,0.65)" strokeWidth={5} />
        <rect x={486} y={286} width={208} height={22} rx={8} fill="none" stroke="rgba(255,245,230,0.65)" strokeWidth={5} />
        <path d="M420,700 L470,580" stroke="rgba(255,255,255,0.5)" strokeWidth={8} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: 900, top: 300, opacity: ramp(t, a + 0.3, a + 0.8)}}>
        <div style={{fontFamily: SANS, fontSize: 44, color: C.goldHi, letterSpacing: 16, marginBottom: 24}}>{label}</div>
        {title.map((s, i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: Math.min(76, Math.floor(900 / Math.max(...title.map((x) => x.length)) / 1.08)), lineHeight: 1.3, color: C.ink, letterSpacing: 6, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(cl((t - a - 0.5 - i * 0.25) / 0.8))) * 100}% 0 0)`, filter: 'drop-shadow(0 6px 20px rgba(0,0,0,0.8))'}}>{s}</div>
        ))}
        {sub && <div style={{marginTop: 26, fontFamily: SANS, fontSize: 34, color: 'rgba(243,236,224,0.7)', letterSpacing: 6, opacity: ramp(t, a + 1.2, a + 1.8)}}>{sub}</div>}
        <div style={{marginTop: 30, height: 3, width: 760 * out3(cl((t - a - 0.4) / 1)), background: `linear-gradient(90deg, ${C.goldHi}, rgba(0,0,0,0))`}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 場面の札：章の札（フラスコ）とは別の絵。シャーレの中で2つの人影が近づき、場面の番号が光る ----------
export const SceneCard: React.FC<{t: number; a: number; n: number; label: string; title: string[]}> = ({t, a, n, label, title}) => {
  const p = out3(cl((t - a - 0.2) / 1.4));
  const gap = 150 - 95 * p;
  return (
    <AbsoluteFill>
      <Lab19 t={t} warm={0.45} dark={0.55} seed={23 + n} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id={`scDish${n}`} cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor={LIQ[4]} stopOpacity={0.35} /><stop offset="0.7" stopColor={LIQ[2]} stopOpacity={0.12} /><stop offset="1" stopColor={LIQ[0]} stopOpacity={0} /></radialGradient>
        </defs>
        <ellipse cx={560} cy={560} rx={330 * (0.8 + 0.2 * p)} ry={300 * (0.8 + 0.2 * p)} fill={LIQ[3]} opacity={0.18 * p} style={{filter: 'blur(40px)'}} />
        <ellipse cx={560} cy={560} rx={270} ry={150} fill={`url(#scDish${n})`} stroke="rgba(255,245,230,0.55)" strokeWidth={5} opacity={p} />
        <ellipse cx={560} cy={540} rx={270} ry={150} fill="none" stroke="rgba(255,245,230,0.3)" strokeWidth={3} opacity={p} />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${560 + d * gap},${580}) scale(${-d},1)`} opacity={p}>
            <circle cx={0} cy={-150} r={34} fill={d < 0 ? '#e9d3a8' : LIQ[3]} />
            <path d="M-38,-104 Q0,-120 38,-104 L46,20 L-46,20 Z" fill={d < 0 ? '#e9d3a8' : LIQ[3]} opacity={0.92} />
          </g>
        ))}
        <circle cx={560} cy={450} r={10 + 30 * cl((t - a - 1.2) / 0.6)} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={cl((t - a - 1.2) / 0.3) * (1 - cl((t - a - 1.8) / 0.8))} />
        <text x={560} y={330} textAnchor="middle" fontFamily="RSerif, serif" fontSize={150} fill={C.goldHi} opacity={ramp(t, a + 0.4, a + 1.0)} style={{filter: `drop-shadow(0 0 24px ${LIQ[3]})`}}>{n}</text>
      </svg>
      <div style={{position: 'absolute', left: 960, top: 330, opacity: ramp(t, a + 0.3, a + 0.8)}}>
        <div style={{fontFamily: SANS, fontSize: 40, color: C.goldHi, letterSpacing: 14, marginBottom: 22}}>{label}</div>
        {title.map((s, i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: Math.min(72, Math.floor(880 / Math.max(...title.map((x) => x.length)) / 1.08)), lineHeight: 1.3, color: C.ink, letterSpacing: 5, whiteSpace: 'nowrap', opacity: ramp(t, a + 0.5 + i * 0.25, a + 1.0 + i * 0.25), transform: `translateY(${(1 - out3(cl((t - a - 0.5 - i * 0.25) / 0.6))) * 18}px)`, filter: 'drop-shadow(0 6px 20px rgba(0,0,0,0.8))'}}>{s}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 案内役＋黒板：チャンネルの見立てを語る場面 ----------
export type Item = {at: number; text: string; hot?: boolean; strike?: number; sub?: string};
export const HostBoard: React.FC<{t: number; amp: number; title?: string; items: Item[]; gesture?: number; size?: number; o?: number}> = ({t, amp, title, items, gesture = 0, size = 56, o = 1}) => (
  <AbsoluteFill style={{opacity: o}}>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Flasky t={t} x={380} y={FLOOR} s={1.3} id="hb" amp={amp} gesture={gesture} wave={gesture} />
      <rect x={720} y={150} width={1080} height={690} rx={26} fill="rgba(14,18,32,0.78)" stroke="rgba(255,236,200,0.22)" strokeWidth={3} />
      <rect x={720} y={150} width={1080} height={8} rx={4} fill={AMBER} opacity={0.6} />
    </svg>
    {title && <Txt x={1260} y={230} size={46} col={C.goldHi} font={SANS} ls={8}>{title}</Txt>}
    <div style={{position: 'absolute', left: 790, top: title ? 300 : 230, width: 960}}>
      {items.map((it, i) => {
        const q = out3(cl((t - it.at) / 0.5));
        if (q <= 0) return null;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 34, opacity: q, transform: `translateX(${(1 - q) * 40}px)`}}>
            <div style={{width: 22, height: 22, borderRadius: 22, flex: 'none', background: `radial-gradient(circle at 35% 35%, ${LIQ[4]}, ${LIQ[2]} 60%, ${LIQ[0]})`, boxShadow: `0 0 16px ${LIQ[3]}`}} />
            <div style={{position: 'relative'}}>
              <div style={{fontFamily: SERIFB, fontSize: Math.min(size, Math.floor(900 / (it.text.length * 1.08))), color: C.ink, letterSpacing: 3, whiteSpace: 'nowrap', lineHeight: 1.25, ...(it.hot ? gradKey : {})}}>{it.text}</div>
              {it.sub && <div style={{fontFamily: SANS, fontSize: 30, color: 'rgba(243,236,224,0.7)', letterSpacing: 3, marginTop: 6}}>{it.sub}</div>}
              {it.strike !== undefined && <div style={{position: 'absolute', left: -6, top: '50%', height: 6, borderRadius: 4, background: KEY19, width: `${out3(cl((t - it.strike) / 0.4)) * 104}%`, boxShadow: `0 0 12px ${KEY19}`}} />}
            </div>
          </div>
        );
      })}
    </div>
  </AbsoluteFill>
);

// ---------- 研究の札：国と年、研究の要点 ----------
export const StudyTag: React.FC<{t: number; a: number; place: string; title: string; y?: number}> = ({t, a, place, title, y = 150}) => {
  const q = out3(cl((t - a) / 0.6));
  return (
    <div style={{position: 'absolute', left: 960, top: y, transform: `translate(-50%,0) translateY(${(1 - q) * -20}px)`, opacity: q, display: 'flex', alignItems: 'center', gap: 24, whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: SANS, fontSize: 32, color: '#1a1006', background: C.goldHi, padding: '8px 22px', borderRadius: 30, letterSpacing: 4}}>{place}</div>
      <div style={{fontFamily: SERIFB, fontSize: 46, color: C.ink, letterSpacing: 4, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.7))'}}>{title}</div>
    </div>
  );
};

// ---------- 脳（横から見た図）：見張り番の目（扁桃体）・ご褒美の回路・おでこの奥 ----------
export const Brain: React.FC<{t: number; x: number; y: number; s?: number; amy?: number; alarm?: number; sleep?: number; rew?: number; pfc?: number; pfcLow?: number; o?: number; labels?: boolean}> = ({t, x, y, s = 1, amy = 0, alarm = 0, sleep = 0, rew = 0, pfc = 0, pfcLow = 0, o = 1, labels = true}) => {
  const lid = cl(sleep);
  const blink = Math.max(0, 1 - Math.abs(((t * 0.37) % 1) - 0.5) * 40);
  const open = (1 - lid) * (1 - blink * 0.9);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d="M-300,40 C-330,-120 -200,-250 -40,-250 C120,-262 280,-190 300,-50 C318,60 250,130 150,140 C110,200 40,215 -20,180 C-120,190 -230,160 -300,40 Z" fill="rgba(255,190,190,0.08)" stroke="rgba(255,220,210,0.55)" strokeWidth={4} />
      {[
        'M-230,-60 C-180,-120 -120,-90 -80,-150',
        'M-150,20 C-90,-40 -20,10 40,-60',
        'M60,-180 C100,-120 160,-150 210,-100',
        'M100,60 C150,20 200,60 250,0',
        'M-60,-210 C-20,-160 20,-190 60,-140',
      ].map((d, i) => <path key={i} d={d} stroke="rgba(255,220,210,0.25)" strokeWidth={4} fill="none" />)}
      {/* おでこの奥（前頭前野）：理性・疑う回路 */}
      <ellipse cx={210} cy={-70} rx={88} ry={70} fill={TEAL} opacity={0.12 + 0.5 * pfc * (1 - pfcLow * 0.85)} style={{filter: 'blur(4px)'}} />
      {labels && pfc > 0 && <text x={210} y={-160} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={TEAL} opacity={pfc}>前頭前野</text>}
      {/* ご褒美の回路（中心部） */}
      {rew > 0 && (
        <g opacity={rew}>
          <path d="M-40,40 C0,-40 80,-60 160,-60" stroke={AMBER} strokeWidth={10} fill="none" strokeDasharray="18 14" strokeDashoffset={-t * 60} style={{filter: `drop-shadow(0 0 10px ${AMBER})`}} />
          <circle cx={-40} cy={40} r={26 + Math.sin(t * 6) * 4} fill={AMBER} opacity={0.8} style={{filter: `drop-shadow(0 0 18px ${AMBER})`}} />
          {labels && <text x={-40} y={110} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={AMBER}>ご褒美の回路</text>}
        </g>
      )}
      {/* 扁桃体＝見張り番の目 */}
      {amy > 0 && (
        <g transform="translate(40,40)" opacity={amy}>
          <circle cx={0} cy={0} r={70} fill={KEY19} opacity={0.35 * alarm * (0.6 + 0.4 * Math.sin(t * 12))} style={{filter: 'blur(18px)'}} />
          <path d="M-46,0 Q0,-36 46,0 Q0,36 -46,0 Z" fill="#fff6ea" stroke={alarm > 0.5 ? KEY19 : SILVER} strokeWidth={4} />
          <g style={{transform: `scaleY(${Math.max(0.06, open)})`, transformOrigin: '0px 0px'}}>
            <circle cx={Math.sin(t * 1.3) * 10 * (1 - lid)} cy={0} r={15} fill={alarm > 0.5 ? KEY19 : '#2a3550'} />
          </g>
          {lid > 0.6 && <path d="M-46,0 Q0,22 46,0" stroke={SILVER} strokeWidth={4} fill="none" />}
          {labels && <text x={0} y={-56} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={alarm > 0.5 ? KEY19 : SILVER}>扁桃体</text>}
          {lid > 0.6 && <text x={70} y={-30} fontFamily="RSerif, serif" fontSize={40} fill={SILVER} opacity={0.8}>z z</text>}
        </g>
      )}
    </g>
  );
};

/** 警戒アラーム（回るランプ） */
export const Alarm: React.FC<{t: number; x: number; y: number; on: number; s?: number; label?: string}> = ({t, x, y, on, s = 1, label}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={-40} rx={120} ry={120} fill={KEY19} opacity={on * 0.35 * (0.5 + 0.5 * Math.sin(t * 10))} style={{filter: 'blur(26px)'}} />
    <path d="M-50,0 L-50,-50 A50,50 0 0 1 50,-50 L50,0 Z" fill={on > 0.3 ? KEY19 : '#4a2a2a'} opacity={0.6 + 0.4 * on} />
    <rect x={-70} y={0} width={140} height={26} rx={6} fill="#2a2f40" />
    {label && <text x={0} y={70} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={on > 0.3 ? KEY19 : SILVER} letterSpacing={4}>{label}</text>}
  </g>
);

// ---------- 吹き出し（HTML） ----------
export const Bub: React.FC<{t: number; at: number; x: number; y: number; text: string; to?: number; gold?: boolean; think?: boolean; size?: number; tail?: 'l' | 'r' | 'n'}> = ({t, at, x, y, text, to = 1e9, gold, think, size = 40, tail = 'n'}) => {
  const q = Math.min(out3(cl((t - at) / 0.35)), 1 - ramp(t, to - 0.3, to));
  if (q <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * q})`, opacity: q}}>
      <div style={{padding: '18px 30px', borderRadius: think ? 60 : 26, background: gold ? 'rgba(255,214,150,0.16)' : 'rgba(26,32,58,0.92)', border: `2px ${think ? 'dashed' : 'solid'} ${gold ? C.goldHi : 'rgba(255,245,230,0.7)'}`, fontFamily: SERIFB, fontSize: size, color: gold ? C.goldHi : C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{text}</div>
      {tail !== 'n' && <div style={{position: 'absolute', bottom: -12, [tail === 'l' ? 'left' : 'right']: 40, width: 24, height: 24, transform: 'rotate(45deg)', background: gold ? '#3a2e1c' : 'rgba(26,32,58,0.92)', borderRight: `2px solid ${gold ? C.goldHi : 'rgba(255,245,230,0.7)'}`, borderBottom: `2px solid ${gold ? C.goldHi : 'rgba(255,245,230,0.7)'}`}} />}
    </div>
  );
};

// ---------- スマホのトーク画面（アプリのロゴは描かない） ----------
export const Phone: React.FC<{t: number; x: number; y: number; msgs: {at: number; text: string; me?: boolean; read?: boolean}[]; title?: string; s?: number; o?: number}> = ({t, x, y, msgs, title, s = 1, o = 1}) => {
  const shown = msgs.filter((m) => t >= m.at);
  const off = Math.max(0, shown.length - 6) * 86;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 460, height: 700, transform: `translate(-50%,-50%) scale(${s})`, opacity: o, borderRadius: 54, background: '#0c111d', border: '10px solid #2a3042', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
      <div style={{height: 70, background: '#151b2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 28, color: SILVER, letterSpacing: 4}}>{title ?? 'トーク'}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 86, transform: `translateY(${-off}px)`}}>
        {msgs.map((m, i) => {
          const q = out3(cl((t - m.at) / 0.3));
          if (q <= 0) return null;
          return (
            <div key={i} style={{display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start', padding: '0 22px', marginBottom: 22, opacity: q, transform: `translateY(${(1 - q) * 20}px)`}}>
              {m.me && m.read !== undefined && <div style={{alignSelf: 'flex-end', fontFamily: SANS, fontSize: 18, color: 'rgba(216,221,232,0.6)', marginRight: 8}}>{m.read ? '既読' : ''}</div>}
              <div style={{maxWidth: 330, padding: '14px 20px', borderRadius: 22, background: m.me ? '#e8a440' : '#2b3349', color: m.me ? '#1a1006' : C.ink, fontFamily: SANS, fontSize: 26, lineHeight: 1.35}}>{m.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- 2列の比較 ----------
export const Versus: React.FC<{t: number; a: number; left: {title: string; items: Item[]; col?: string}; right: {title: string; items: Item[]; col?: string}; o?: number}> = ({t, a, left, right, o = 1}) => {
  const col = (side: typeof left, x: number, good: boolean) => (
    <div style={{position: 'absolute', left: x, top: 170, width: 760, height: 650, borderRadius: 26, background: good ? 'rgba(60,32,10,0.55)' : 'rgba(18,22,36,0.7)', border: `3px solid ${good ? AMBER : 'rgba(150,160,185,0.45)'}`, opacity: o * ramp(t, a, a + 0.5)}}>
      <div style={{textAlign: 'center', marginTop: 34, fontFamily: SERIF, fontSize: 54, letterSpacing: 6, color: good ? C.goldHi : '#9aa3b8', whiteSpace: 'nowrap'}}>{side.title}</div>
      <div style={{margin: '40px 50px 0'}}>
        {side.items.map((it, i) => {
          const q = out3(cl((t - it.at) / 0.45));
          return q <= 0 ? null : (
            <div key={i} style={{display: 'flex', gap: 20, alignItems: 'center', marginBottom: 30, opacity: q, transform: `translateY(${(1 - q) * 16}px)`}}>
              <div style={{fontFamily: SANS, fontSize: 40, color: good ? AMBER : KEY19, width: 40}}>{good ? '○' : '×'}</div>
              <div style={{fontFamily: SERIFB, fontSize: 44, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2, ...(it.hot ? gradKey : {})}}>{it.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
  return (
    <>
      {col(left, 150, false)}
      {col(right, 1010, true)}
    </>
  );
};

// ---------- 番号つきの3つの行動（章の中の「1つ目・2つ目・3つ目」） ----------
export const Steps: React.FC<{t: number; a: number; title: string; items: string[]; on: number; o?: number}> = ({t, a, title, items, on, o = 1}) => (
  <div style={{position: 'absolute', left: 960, top: 92, transform: 'translateX(-50%)', opacity: o * ramp(t, a, a + 0.5), display: 'flex', alignItems: 'center', gap: 18, whiteSpace: 'nowrap'}}>
    <div style={{fontFamily: SANS, fontSize: 28, color: C.goldHi, letterSpacing: 6, marginRight: 8}}>{title}</div>
    {items.map((s, i) => (
      <div key={i} style={{padding: '8px 22px', borderRadius: 30, fontFamily: SANS, fontSize: 28, letterSpacing: 3, color: i === on ? '#1a1006' : 'rgba(216,221,232,0.55)', background: i === on ? C.goldHi : 'rgba(40,46,66,0.6)', border: `2px solid ${i === on ? C.goldHi : 'rgba(216,221,232,0.25)'}`}}>{i + 1}　{s}</div>
    ))}
  </div>
);

// ---------- バーの人々 ----------
/** 冒頭の彼（48歳）＝金の縁取り、もう1人の常連＝灰色、彼女＝桃色 */
export const HIM = '#e9d3a8', OTHER = '#8d97ad';

// ---------- 小物 ----------
export const Seats: React.FC<{t: number; a: number; p: number; x: number; y: number}> = ({t, a, p, x, y}) => (
  <g transform={`translate(${x},${y})`} opacity={ramp(t, a, a + 0.5)}>
    {Array.from({length: 4}, (_, r) => Array.from({length: 6}, (_, c) => <rect key={`${r}${c}`} x={c * 110} y={r * 90} width={80} height={50} rx={8} fill="rgba(216,221,232,0.12)" stroke="rgba(216,221,232,0.25)" strokeWidth={2} />))}
    <circle cx={2 * 110 + 40} cy={1 * 90 - 4} r={20} fill={WOMAN} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2.2))} />
    <rect x={2 * 110 + 22} y={1 * 90 + 14} width={36} height={30} rx={10} fill={WOMAN} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2.2))} />
    <text x={330} y={420} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER}>一言もしゃべらず座るだけ</text>
    <g transform="translate(720,40)">
      <text x={90} y={-10} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={28} fill={SILVER}>出席回数</text>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 50} y={300 - (i + 1) * 60 * out3(cl(p * 1.4 - i * 0.2))} width={36} height={(i + 1) * 60 * out3(cl(p * 1.4 - i * 0.2))} rx={6} fill={AMBER} />)}
      <text x={90} y={340} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={28} fill={AMBER}>好感度</text>
    </g>
  </g>
);

/** 2本のグラフ線：会うほど好き（金）／会うほど嫌い（赤） */
export const TwoLines: React.FC<{t: number; a: number; good: number; bad: number; x: number; y: number}> = ({t, a, good, bad, x, y}) => (
  <g transform={`translate(${x},${y})`} opacity={ramp(t, a, a + 0.4)}>
    <line x1={0} y1={300} x2={760} y2={300} stroke="rgba(216,221,232,0.4)" strokeWidth={3} />
    <line x1={0} y1={0} x2={0} y2={300} stroke="rgba(216,221,232,0.4)" strokeWidth={3} />
    <text x={380} y={350} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER}>会う回数・連絡の回数</text>
    <text x={-20} y={-20} fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER}>好感度</text>
    <path d="M0,150 C200,130 400,80 740,20" stroke={AMBER} strokeWidth={8} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - good)} />
    <path d="M0,150 C200,170 400,220 740,290" stroke={KEY19} strokeWidth={8} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - bad)} style={{filter: `drop-shadow(0 0 8px ${KEY19})`}} />
    {good > 0.9 && <text x={760} y={20} fontFamily="RSerif, serif" fontSize={34} fill={AMBER}>最初が感じいい</text>}
    {bad > 0.9 && <text x={760} y={296} fontFamily="RSerif, serif" fontSize={34} fill={KEY19}>最初がイヤ</text>}
  </g>
);

/** 曜日のカレンダー：同じ曜日に同じ場所 */
export const Weeks: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => (
  <g transform={`translate(${x},${y})`} opacity={ramp(t, a, a + 0.4)}>
    {['月', '火', '水', '木', '金', '土', '日'].map((d, i) => <text key={d} x={i * 90 + 35} y={-16} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={i === 4 ? C.goldHi : SILVER}>{d}</text>)}
    {Array.from({length: 4}, (_, r) => Array.from({length: 7}, (_, c) => {
      const hit = c === 4 && t > a + 0.4 + r * 0.35;
      return <rect key={`${r}${c}`} x={c * 90} y={r * 80} width={70} height={60} rx={8} fill={hit ? AMBER : 'rgba(216,221,232,0.1)'} stroke="rgba(216,221,232,0.25)" strokeWidth={2} opacity={hit ? 0.9 : 1} />;
    }))}
  </g>
);

/** 時間の棒：2時間ねばる（重い） vs 5分（軽い）×何度も */
export const TimeBlocks: React.FC<{t: number; a: number; b: number; x: number; y: number}> = ({t, a, b, x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <g opacity={ramp(t, a, a + 0.4)}>
      <text x={0} y={-20} fontFamily="RSans, sans-serif" fontSize={32} fill="#9aa3b8">1回で2時間</text>
      <rect x={0} y={0} width={980 * out3(cl((t - a) / 1))} height={70} rx={10} fill="#4a5068" />
      <text x={490} y={48} textAnchor="middle" fontFamily="RSerif, serif" fontSize={34} fill="#c6ccda" opacity={ramp(t, a + 0.8, a + 1.2)}>重たい空気</text>
    </g>
    <g opacity={ramp(t, b, b + 0.4)} transform="translate(0,170)">
      <text x={0} y={-20} fontFamily="RSans, sans-serif" fontSize={32} fill={AMBER}>5分だけ、何度も</text>
      {Array.from({length: 7}, (_, i) => <rect key={i} x={i * 140} y={0} width={60} height={70} rx={10} fill={AMBER} opacity={cl((t - b - i * 0.15) / 0.25)} />)}
    </g>
  </g>
);

/** 誰の前でも同じ顔：3人に同じ温度（線の色が同じ） */
export const SameFace: React.FC<{t: number; a: number; good: boolean; x?: number}> = ({t, a, good, x = 960}) => {
  const targets = [{x: x - 520, c: '#b9a890', l: 'マスター'}, {x: x - 170, c: '#a7b3c9', l: 'バイトの店員'}, {x: x + 520, c: WOMAN, l: '彼女', f: true}];
  return (
    <g opacity={ramp(t, a, a + 0.5)}>
      <Fig t={t} x={x + 170} y={FLOOR} s={2} color={good ? HIM : OTHER} dir={good ? 1 : -1} />
      {targets.map((g, i) => {
        const hot = good ? 0.6 : i === 2 ? 1 : 0;
        const cold = !good && i === 1;
        return (
          <g key={i}>
            <Fig t={t + i} x={g.x} y={FLOOR} s={1.8} color={g.c} female={g.f} dir={g.x < x + 170 ? 1 : -1} />
            <path d={`M${x + 170},500 Q${(x + 170 + g.x) / 2},${400 - i * 20} ${g.x},520`} stroke={cold ? '#5fa0d6' : good ? AMBER : hot ? KEY19B : AMBER} strokeWidth={cold ? 4 : 8} strokeDasharray={cold ? '8 10' : undefined} fill="none" opacity={0.85 * ramp(t, a + 0.4 + i * 0.3, a + 0.8 + i * 0.3)} />
            <text x={g.x} y={FLOOR - 410} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER}>{g.l}</text>
          </g>
        );
      })}
    </g>
  );
};

/** 会話の割合バー：女性7、男3 */
export const RatioBar: React.FC<{t: number; a: number; x: number; y: number; w?: number}> = ({t, a, x, y, w = 1100}) => {
  const p = out3(cl((t - a) / 1));
  return (
    <g transform={`translate(${x},${y})`} opacity={ramp(t, a, a + 0.3)}>
      <rect x={0} y={0} width={w * 0.7 * p} height={90} rx={12} fill={WOMAN} />
      <rect x={w * 0.7 * p + 8} y={0} width={w * 0.3 * p} height={90} rx={12} fill={MAN} opacity={0.7} />
      <text x={w * 0.35} y={60} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill="#3a1a14" opacity={p}>女性 7</text>
      <text x={w * 0.85 + 4} y={60} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill="#1a2030" opacity={p}>男 3</text>
    </g>
  );
};

/** 一致の「割合」：20個中10個 vs 10個中10個 */
export const MatchDots: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => (
  <g>
    <g opacity={ramp(t, a, a + 0.4)} transform="translate(300,420)">
      {Array.from({length: 20}, (_, i) => <circle key={i} cx={(i % 5) * 80} cy={Math.floor(i / 5) * 80} r={28} fill={i % 2 === 0 && t > a + 0.3 + i * 0.04 ? AMBER : 'rgba(216,221,232,0.18)'} />)}
      <text x={160} y={-70} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={SILVER}>20個話して10個一致</text>
      <text x={160} y={390} textAnchor="middle" fontFamily="RSerif, serif" fontSize={46} fill="#9aa3b8" opacity={ramp(t, b + 0.6, b + 1)}>50パーセント</text>
    </g>
    <g opacity={ramp(t, b, b + 0.4)} transform="translate(1260,460)">
      {Array.from({length: 10}, (_, i) => <circle key={i} cx={(i % 5) * 80} cy={Math.floor(i / 5) * 80} r={28} fill={t > b + 0.3 + i * 0.05 ? AMBER : 'rgba(216,221,232,0.18)'} style={{filter: t > b + 0.3 + i * 0.05 ? `drop-shadow(0 0 10px ${AMBER})` : undefined}} />)}
      <text x={160} y={-110} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={AMBER}>10個話して10個一致</text>
      <text x={160} y={350} textAnchor="middle" fontFamily="RSerif, serif" fontSize={46} fill={AMBER} opacity={ramp(t, b + 1, b + 1.4)}>100パーセント</text>
    </g>
  </g>
);

/** 氷山：上は趣味（違っていい）、水面下は価値観（合わせる） */
export const Iceberg: React.FC<{t: number; a: number; b: number; deep: string[]}> = ({t, a, b, deep}) => (
  <g opacity={ramp(t, a, a + 0.5)}>
    <rect x={0} y={420} width={1920} height={460} fill="rgba(20,60,90,0.35)" />
    <line x1={0} y1={420} x2={1920} y2={420} stroke={TEAL} strokeWidth={3} opacity={0.6} />
    <path d="M860,420 L960,250 L1060,420 Z" fill="rgba(230,240,250,0.85)" />
    <path d="M700,420 L1220,420 L1120,840 L800,840 Z" fill="rgba(170,210,230,0.3)" stroke={TEAL} strokeWidth={3} />
    <text x={1260} y={330} fontFamily="RSans, sans-serif" fontSize={34} fill={SILVER}>趣味・食べ物の好み</text>
    <text x={1260} y={380} fontFamily="RSerif, serif" fontSize={40} fill={C.goldHi} opacity={ramp(t, a + 0.6, a + 1)}>違っていい</text>
    {deep.map((s, i) => <text key={s} x={960} y={520 + i * 80} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill={C.ink} opacity={ramp(t, b + i * 0.5, b + 0.4 + i * 0.5)}>{s}</text>)}
    <text x={1260} y={780} fontFamily="RSerif, serif" fontSize={40} fill={AMBER} opacity={ramp(t, b + 1.6, b + 2)}>ここで重なる</text>
  </g>
);

/** スイッチ（2つ）：いい人スイッチと異性スイッチ */
export const Switch2: React.FC<{t: number; a: number; good: number; eros: number; dust?: number}> = ({t, a, good, eros, dust = 0}) => {
  const sw = (x: number, label: string, on: number, col: string, d: number) => (
    <g transform={`translate(${x},470)`}>
      <rect x={-140} y={-200} width={280} height={400} rx={40} fill="#151b2b" stroke="rgba(216,221,232,0.3)" strokeWidth={4} />
      <rect x={-60} y={-130} width={120} height={260} rx={60} fill="#0a0e18" />
      <circle cx={0} cy={on > 0.5 ? -70 : 70} r={52} fill={on > 0.5 ? col : '#3a4256'} style={{filter: on > 0.5 ? `drop-shadow(0 0 26px ${col})` : undefined}} />
      {d > 0 && Array.from({length: 26}, (_, i) => <circle key={i} cx={-120 + ((i * 47) % 240)} cy={-180 + ((i * 83) % 360)} r={3} fill="#a89a80" opacity={0.5 * d} />)}
      <text x={0} y={260} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill={on > 0.5 ? col : SILVER} letterSpacing={4}>{label}</text>
    </g>
  );
  return (
    <g opacity={ramp(t, a, a + 0.4)}>
      {sw(640, 'いい人スイッチ', good, AMBER, 0)}
      {sw(1280, '異性スイッチ', eros, KEY19, dust)}
    </g>
  );
};

/** ブレーキのメーター（セロトニンが下がる） */
export const Gauge: React.FC<{t: number; x: number; y: number; v: number; label: string; o?: number}> = ({t, x, y, v, label, o = 1}) => {
  const ang = -120 + 240 * v;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <path d="M-170,0 A170,170 0 1 1 170,0" stroke="rgba(216,221,232,0.25)" strokeWidth={22} fill="none" />
      <path d="M-170,0 A170,170 0 1 1 170,0" stroke={TEAL} strokeWidth={22} fill="none" strokeDasharray={800} strokeDashoffset={800 * (1 - v)} />
      <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * 140} y2={-Math.cos((ang * Math.PI) / 180) * 140} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={0} r={16} fill={C.ink} />
      <text x={0} y={80} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER}>{label}</text>
      <text x={0} y={-60 + Math.sin(t) * 0} textAnchor="middle" fontFamily="RSerif, serif" fontSize={40} fill={TEAL}>{v < 0.5 ? 'ゆるむ' : 'かかる'}</text>
    </g>
  );
};

/** 週末のカレンダー（スマホ） */
export const CalPhone: React.FC<{t: number; a: number; x: number; y: number; items: {at: number; day: string; text: string}[]}> = ({t, a, x, y, items}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 460, height: 680, transform: 'translate(-50%,-50%)', opacity: ramp(t, a, a + 0.4), borderRadius: 54, background: '#0c111d', border: '10px solid #2a3042', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
    <div style={{height: 70, background: '#151b2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 28, color: SILVER, letterSpacing: 4}}>カレンダー</div>
    {['月', '火', '水', '木', '金', '土', '日'].map((d, i) => {
      const it = items.find((m) => m.day === d);
      const q = it ? out3(cl((t - it.at) / 0.4)) : 0;
      return (
        <div key={d} style={{display: 'flex', alignItems: 'center', height: 80, borderBottom: '1px solid rgba(216,221,232,0.1)', padding: '0 22px', gap: 18}}>
          <div style={{fontFamily: SANS, fontSize: 28, color: d === '土' || d === '日' ? C.goldHi : SILVER, width: 34}}>{d}</div>
          {it && <div style={{flex: 1, padding: '10px 16px', borderRadius: 12, background: LIQ[1], color: '#fff3e0', fontFamily: SANS, fontSize: 24, opacity: q, transform: `scaleX(${0.6 + 0.4 * q})`, transformOrigin: 'left'}}>{it.text}</div>}
        </div>
      );
    })}
  </div>
);

/** 吊り橋（揺れる） */
export const Bridge: React.FC<{t: number; a: number; x: number; y: number; sway: number}> = ({t, a, x, y, sway}) => {
  const k = Math.sin(t * 2.2) * 26 * sway;
  return (
    <g transform={`translate(${x},${y})`} opacity={ramp(t, a, a + 0.5)}>
      <rect x={-40} y={-260} width={30} height={420} fill="#3a2a1c" />
      <rect x={1010} y={-260} width={30} height={420} fill="#3a2a1c" />
      <path d={`M-25,-250 Q500,${-20 + k} 1025,-250`} stroke="#8a7a62" strokeWidth={6} fill="none" />
      <path d={`M-25,40 Q500,${170 + k} 1025,40`} stroke="#c9b48a" strokeWidth={12} fill="none" />
      {Array.from({length: 14}, (_, i) => {
        const u = (i + 1) / 15, bx = -25 + u * 1050;
        const by = 40 + (1 - (2 * u - 1) ** 2) * (130 + k);
        const ty = -250 + (1 - (2 * u - 1) ** 2) * (230 + k);
        return <line key={i} x1={bx} y1={by} x2={bx} y2={ty} stroke="#8a7a62" strokeWidth={3} />;
      })}
      <text x={500} y={330} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER}>高く揺れる吊り橋</text>
    </g>
  );
};

/** 音量のつまみ */
export const Knob: React.FC<{t: number; x: number; y: number; v: number; o?: number; plus?: boolean}> = ({t, x, y, v, o = 1, plus = true}) => {
  const ang = -135 + 270 * v;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {Array.from({length: 11}, (_, i) => {
        const a2 = ((-135 + 27 * i) * Math.PI) / 180;
        return <line key={i} x1={Math.sin(a2) * 150} y1={-Math.cos(a2) * 150} x2={Math.sin(a2) * 175} y2={-Math.cos(a2) * 175} stroke={i / 10 <= v ? (plus ? AMBER : KEY19) : 'rgba(216,221,232,0.3)'} strokeWidth={8} strokeLinecap="round" />;
      })}
      <circle cx={0} cy={0} r={120} fill="#1a2030" stroke="rgba(216,221,232,0.4)" strokeWidth={6} />
      <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * 95} y2={-Math.cos((ang * Math.PI) / 180) * 95} stroke={plus ? AMBER : KEY19} strokeWidth={14} strokeLinecap="round" />
      <text x={0} y={230} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER}>音量のつまみ</text>
    </g>
  );
};

/** 評価の棒：上がる／下がる */
export const Rate: React.FC<{t: number; a: number; x: number; y: number; up: boolean; label: string; o?: number}> = ({t, a, x, y, up, label, o = 1}) => {
  const p = out3(cl((t - a) / 0.9));
  const h0 = 180, h = h0 + (up ? 120 : -110) * p;
  return (
    <g transform={`translate(${x},${y})`} opacity={o * ramp(t, a - 0.6, a - 0.2)}>
      <rect x={-60} y={-h0} width={120} height={h0} rx={10} fill="rgba(216,221,232,0.15)" />
      <rect x={-60} y={-h} width={120} height={h} rx={10} fill={up ? AMBER : '#5d6680'} />
      <text x={0} y={-h - 30} textAnchor="middle" fontFamily="RSerif, serif" fontSize={56} fill={up ? AMBER : KEY19} opacity={p}>{up ? '↑' : '↓'}</text>
      <text x={0} y={50} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER}>{label}</text>
    </g>
  );
};

/** コーヒーカップ（こぼれる） */
export const Cup: React.FC<{t: number; x: number; y: number; spill: number}> = ({t, x, y, spill}) => (
  <g transform={`translate(${x},${y}) rotate(${spill * 70})`}>
    <path d="M-50,-60 L50,-60 L40,40 Q0,56 -40,40 Z" fill="#f0e6d8" />
    <path d="M50,-40 Q90,-30 80,0 Q70,20 45,15" stroke="#f0e6d8" strokeWidth={10} fill="none" />
    {spill > 0.3 && <path d={`M-50,-60 Q${-90 - spill * 40},-10 ${-60 - spill * 60},${60 + spill * 60}`} stroke="#6b3a1c" strokeWidth={22} strokeLinecap="round" fill="none" opacity={spill} />}
  </g>
);

/** 写真の札：点数の棒が書き換わる */
export const PhotoCard: React.FC<{t: number; a: number; b: number; x: number; y: number; good: boolean}> = ({t, a, b, x, y, good}) => {
  const p = out3(cl((t - b) / 1));
  const v = 0.45 + (good ? 0.35 : -0.2) * p;
  return (
    <g transform={`translate(${x},${y})`} opacity={ramp(t, a, a + 0.4)}>
      <rect x={-150} y={-200} width={300} height={360} rx={14} fill="#f1ece4" />
      <rect x={-125} y={-175} width={250} height={250} fill="#2c3346" />
      <circle cx={0} cy={-90} r={58} fill="#7a8399" />
      <path d="M-90,75 Q-90,-10 0,-10 Q90,-10 90,75 Z" fill="#7a8399" />
      <rect x={-125} y={100} width={250} height={26} rx={8} fill="#d6cfc2" />
      <rect x={-125} y={100} width={250 * v} height={26} rx={8} fill={good ? AMBER : '#8a93a8'} />
      <text x={0} y={210} textAnchor="middle" fontFamily="RSerif, serif" fontSize={36} fill={good ? AMBER : '#9aa3b8'} opacity={ramp(t, b - 0.6, b - 0.2)}>{good ? '正直で親切' : '失礼'}</text>
    </g>
  );
};

/** 天秤：見た目の釣り合い */
export const Scale: React.FC<{t: number; x: number; y: number; tilt: number; label: string; o?: number; col?: string}> = ({t, x, y, tilt, label, o = 1, col = AMBER}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-8} y={-200} width={16} height={260} fill={SILVER} opacity={0.6} />
    <g transform={`rotate(${tilt + Math.sin(t * 1.5) * 1.5},0,-200)`}>
      <line x1={-200} y1={-200} x2={200} y2={-200} stroke={SILVER} strokeWidth={8} />
      <path d="M-200,-200 L-250,-110 L-150,-110 Z" fill="none" stroke={SILVER} strokeWidth={3} />
      <path d="M200,-200 L150,-110 L250,-110 Z" fill="none" stroke={SILVER} strokeWidth={3} />
      <circle cx={-200} cy={-140} r={26} fill={MAN} />
      <circle cx={200} cy={-140} r={26} fill={WOMAN} />
    </g>
    <text x={0} y={120} textAnchor="middle" fontFamily="RSerif, serif" fontSize={42} fill={col}>{label}</text>
  </g>
);

/** 階段：一段ずつ降りる／一気に戻される */
export const Stairs19: React.FC<{t: number; x: number; y: number; step: number; reset?: number}> = ({t, x, y, step, reset = 0}) => {
  const n = 5, w = 150, h = 70;
  const s = step * (1 - out3(reset));
  const px = x + w * 0.5 + s * w, py = y + h * s;
  return (
    <g>
      {Array.from({length: n}, (_, i) => <rect key={i} x={x + i * w} y={y + i * h} width={w} height={h * (n - i)} fill={`rgba(216,221,232,${0.08 + i * 0.03})`} stroke="rgba(216,221,232,0.3)" strokeWidth={2} />)}
      <Fig t={t} x={px} y={py} s={1.2} color={WOMAN} female />
    </g>
  );
};

/** オキシトシン（9つのアミノ酸がつながったペプチド。1と6のシステインが硫黄の橋 S−S でつながり、輪になる） */
export const Oxytocin: React.FC<{t: number; x: number; y: number; p: number; s?: number; o?: number}> = ({t, x, y, p, s = 1, o = 1}) => {
  const AA = ['Cys', 'Tyr', 'Ile', 'Gln', 'Asn', 'Cys', 'Pro', 'Leu', 'Gly'];
  const ring = AA.slice(0, 6).map((_, i) => {
    const a = (-90 + i * 60) * (Math.PI / 180);
    return [Math.cos(a) * 150, Math.sin(a) * 150] as const;
  });
  const tail = [[ring[5][0] - 150, ring[5][1] + 70], [ring[5][0] - 290, ring[5][1] + 150], [ring[5][0] - 430, ring[5][1] + 220]] as const;
  const pts = [...ring, ...tail];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {pts.slice(0, -1).map(([x1, y1], i) => {
        if (i === 5) return null;
        const [x2, y2] = pts[i + 1];
        const q = cl(p * 10 - i);
        return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * q} y2={y1 + (y2 - y1) * q} stroke={AMBER} strokeWidth={6} />;
      })}
      {(() => {
        const q = cl(p * 10 - 5);
        const [x1, y1] = pts[5], [x2, y2] = pts[6];
        return <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * q} y2={y1 + (y2 - y1) * q} stroke={AMBER} strokeWidth={6} />;
      })()}
      {/* 硫黄の橋 */}
      <path d={`M${ring[0][0]},${ring[0][1]} Q0,0 ${ring[5][0]},${ring[5][1]}`} stroke={C.goldHi} strokeWidth={5} strokeDasharray="10 8" fill="none" opacity={cl(p * 4 - 2.6)} />
      <text x={-30} y={-6} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={C.goldHi} opacity={cl(p * 4 - 2.8)}>S−S</text>
      {pts.map(([px, py], i) => (
        <g key={i} opacity={cl(p * 10 - i + 0.5)}>
          <circle cx={px} cy={py} r={42} fill="#1d2234" stroke={i === 0 || i === 5 ? C.goldHi : AMBER} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${8 + Math.sin(t * 2 + i) * 3}px ${AMBER})`}} />
          <text x={px} y={py + 10} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={26} fill="#f3ece0">{AA[i]}</text>
        </g>
      ))}
      <text x={0} y={300} textAnchor="middle" fontFamily="RSerif, serif" fontSize={54} fill={AMBER} letterSpacing={6} opacity={cl(p * 2.5 - 1.2)}>オキシトシン</text>
    </g>
  );
};

export {Flasky, Molecule, Glass, win};
