// 第7章 C7-00〜C7-24：完全統合プロトコル＆継続の燃料（最終章）
// 動きのきっかけは台本の行（L・E）と、行の中の言葉の位置（K）から取る。秒は直接書かない。
// 「1日のタイムスケジュール」（朝・昼・夕方〜夜・就寝）は、左に時間帯の見出しと進み具合、右に項目を並べる
// スクリーンショットで保存できる形にし、項目は読み上げに合わせて1つずつ出す。
// 台本で「。」で2行に分かれた項目（7006/7007 など）は、画面では1つの項目として扱う。
// 最後の固定の締め（7901〜7903）は Fixed.tsx の EndFixed が出す（data/chapter07.ts の最後の場面）。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import tl7 from '../../../../episodes/rikutsu-029-body-science/video/part7_timeline.json';
import {C, F} from '../theme';
import {Icon, lin, useSec} from '../components/core';
import {ChapterTitle, CountUp, Silhouette} from '../components/parts';
import {FemaleSil} from '../components/face';
import {Label} from './Prologue';

type P = {o: number};
const LINES: Record<string, {start: number; end: number; text: string}> = Object.fromEntries((tl7 as {lines: {id: string; start: number; end: number; text: string}[]}).lines.map((l) => [l.id, l]));
const ln = (n: number) => LINES[String(7000 + n)];
const L = (n: number) => ln(n).start;
const E = (n: number) => ln(n).end;
// 行 n の中で言葉 w が読まれるおおよその時刻
const K = (n: number, w: string) => {
  const l = ln(n);
  const i = l.text.indexOf(w);
  return l.start + (i < 0 ? 0 : i / l.text.length) * (l.end - l.start);
};
const useT = (o: number) => useSec() + o;

// 数字（と単位）だけオレンジにする
const NUM = /([0-9][0-9.,〜]*(?:℃|時間|分|回|杯|割|時|日|週間|代|人|年|倍|％|品|種目)?)/g;
const hl = (s: string, col: string = C.key) => s.split(NUM).map((p, i) => (i % 2 === 1 ? <span key={i} style={{color: col, fontWeight: 900}}>{p}</span> : <React.Fragment key={i}>{p}</React.Fragment>));

// ゆっくり寄るカメラ（どの場面も止まって見えないように）
const Cam: React.FC<{t: number; o: number; dur?: number; amt?: number; children: React.ReactNode; ox?: string}> = ({t, o, dur = 30, amt = 0.03, children, ox = '50% 45%'}) => (
  <AbsoluteFill style={{transform: `scale(${1 + amt * lin(t, o, o + dur)})`, transformOrigin: ox}}>{children}</AbsoluteFill>
);

// 強調テロップ：出し方を場面ごとに変える
type Mode = 'wipe' | 'stamp' | 'type' | 'box' | 'flip' | 'drop' | 'slide' | 'spread' | 'rise';
const Telop: React.FC<{t: number; at: number; until?: number; mode: Mode; text: string; size?: number; color?: string; y: number; x?: number; w?: number; dur?: number; serif?: boolean}> = ({t, at, until, mode, text, size = 72, color = C.white, y, x = 0, w = 1920, dur = 1, serif = true}) => {
  const k = lin(t, at, at + (mode === 'type' || mode === 'drop' ? dur : 0.6));
  const out = until ? 1 - lin(t, until, until + 0.5) : 1;
  const chars = Array.from(text);
  const base: React.CSSProperties = {position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: serif ? F.serif : F.sans, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: 'nowrap', textShadow: '0 0 28px rgba(255,214,150,0.3)', opacity: out};
  if (mode === 'type') return <div style={base}>{chars.slice(0, Math.ceil(chars.length * k)).join('')}<span style={{opacity: k > 0 && k < 1 ? 0.8 : 0, color: C.key}}>|</span></div>;
  if (mode === 'drop')
    return (
      <div style={base}>
        {chars.map((c, i) => {
          const kk = lin(t, at + (i / chars.length) * dur, at + (i / chars.length) * dur + 0.35);
          return <span key={i} style={{display: 'inline-block', opacity: kk, transform: `translateY(${(1 - kk) * -36}px)`}}>{c}</span>;
        })}
      </div>
    );
  if (mode === 'wipe') return <div style={{...base, clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>{text}</div>;
  if (mode === 'stamp') return <div style={{...base, opacity: Math.min(1, k * 2) * out, transform: `scale(${1.7 - 0.7 * k}) rotate(${-6 * k}deg)`}}>{text}</div>;
  if (mode === 'flip') return <div style={{...base, transform: `perspective(900px) rotateX(${(1 - k) * 88}deg)`, opacity: (k > 0 ? 1 : 0) * out}}>{text}</div>;
  if (mode === 'slide') return <div style={{...base, opacity: k * out, transform: `translateX(${(1 - k) * 260}px)`}}>{text}</div>;
  if (mode === 'spread') return <div style={{...base, opacity: k * out, letterSpacing: 4 + (1 - k) * 40, filter: `blur(${(1 - k) * 8}px)`}}>{text}</div>;
  if (mode === 'rise') return <div style={{...base, opacity: k * out, transform: `translateY(${(1 - k) * 60}px)`}}>{text}</div>;
  // box：文字が出たあと、線が周りをなぞる
  const b = lin(t, at + 0.4, at + 1.4);
  return (
    <div style={{...base, opacity: k * out}}>
      <span style={{position: 'relative', display: 'inline-block', padding: '10px 40px'}}>
        {text}
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <rect x={0} y={0} width={100} height={100} rx={6} fill="none" stroke={C.key} strokeWidth={3} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - b} />
        </svg>
      </span>
    </div>
  );
};

const Bubble: React.FC<{t: number; at: number; until?: number; x: number; y: number; text: string; color?: string; size?: number}> = ({t, at, until, x, y, text, color = C.rose, size = 38}) => {
  const k = lin(t, at, at + 0.5) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  return (
    <div style={{position: 'absolute', left: x, top: y, padding: '16px 30px', borderRadius: 30, border: `2px solid ${color}`, background: 'rgba(14,12,20,0.85)', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: C.white, opacity: k, transform: `scale(${0.9 + 0.1 * k})`, whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};

// 取り消し線（左から引かれる）
const Strike: React.FC<{t: number; at: number; color?: string}> = ({t, at, color = C.rose}) => {
  const k = lin(t, at, at + 0.4);
  return <div style={{position: 'absolute', left: -8, top: '52%', height: 5, opacity: k > 0 ? 1 : 0, width: `calc(${k * 100}% + ${16 * k}px)`, background: color, boxShadow: `0 0 10px ${color}`, borderRadius: 3}} />;
};

// 女性の顔（線）：smile 0＝無表情、1＝笑顔。glow で顔が輝く
const SheFace: React.FC<{x: number; y: number; s?: number; smile?: number; glow?: number; draw?: number; col?: string}> = ({x, y, s = 1, smile = 0, glow = 0, draw = 1, col = C.rose}) => {
  const st = {fill: 'none', stroke: col, strokeWidth: 3.5 / s, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  const m = 14 * smile;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {glow > 0 && <circle cx={0} cy={10} r={190} fill={`rgba(255,217,138,${0.16 * glow})`} style={{filter: 'blur(20px)'}} />}
      <path d="M0 -150c-80 0-120 60-120 140 0 70 20 150 10 210M0 -150c80 0 120 60 120 140 0 70-20 150-10 210" {...st} opacity={0.8} />
      <path d="M0 -110c-60 0-90 50-90 110s40 130 90 130 90-70 90-130-30-110-90-110z" {...st} style={{filter: `drop-shadow(0 0 ${6 + 14 * glow}px ${col})`}} />
      <path d={`M-52 -6c10 ${-8 - 4 * smile} 30 ${-8 - 4 * smile} 40 0M12 -6c10 ${-8 - 4 * smile} 30 ${-8 - 4 * smile} 40 0`} {...st} />
      <path d={`M-30 70c20 ${m} 40 ${m} 60 0`} {...st} strokeWidth={4.5 / s} />
    </g>
  );
};

// ───────────────── 1日のタイムスケジュール用の部品 ─────────────────
const BANDS = ['朝', '昼', '夕方〜夜', '就寝'];
// 左の列：今どの時間帯か（上の4つの帯）＋時間帯の名前＋ねらい
const SchedHead: React.FC<{t: number; o: number; band: number; name: string; aim: string; at: number; cont?: boolean}> = ({t, o, band, name, aim, at, cont}) => {
  const k = lin(t, at, at + 0.7);
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 112, display: 'flex', gap: 10}}>
        {BANDS.map((b, i) => {
          const kk = lin(t, o + 0.1 + i * 0.12, o + 0.5 + i * 0.12);
          const cur = i === band;
          const done = i < band;
          return (
            <div key={b} style={{padding: '6px 16px', borderRadius: 22, border: `2px solid ${cur ? C.key : done ? C.cyan : C.line}`, background: cur ? 'rgba(255,122,46,0.18)' : 'transparent', fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: cur ? C.white : done ? C.cyan : C.gray, opacity: kk, whiteSpace: 'nowrap'}}>
              {done ? '✓ ' : ''}{b}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 90, top: 176, fontFamily: F.sans, fontSize: 24, letterSpacing: 4, color: C.cyan, opacity: k}}>1日のタイムスケジュール{cont ? '（つづき）' : ''}</div>
      <div style={{position: 'absolute', left: 84, top: 206, fontFamily: F.serif, fontWeight: 900, fontSize: name.length > 2 ? 92 : 120, color: C.white, opacity: k, transform: `translateX(${(1 - k) * -30}px)`, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,214,150,0.35)'}}>{name}</div>
      <div style={{position: 'absolute', left: 90, top: 350, width: 470, fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.key, opacity: lin(t, at + 0.4, at + 1), whiteSpace: 'nowrap'}}>{aim}</div>
      <div style={{position: 'absolute', left: 600, top: 130, width: 2, height: 690 * lin(t, o, o + 1.2), background: `linear-gradient(180deg, ${C.cyan}, transparent)`, opacity: 0.5}} />
    </>
  );
};

// 右の列：1項目（番号の丸・本文・かっこの中の補足）
const Row: React.FC<{t: number; at: number; subAt?: number; no?: number; main: React.ReactNode; sub?: React.ReactNode; extra?: React.ReactNode; active?: boolean; size?: number; subSize?: number}> = ({t, at, subAt, main, sub, extra, active, size = 46, subSize = 31}) => {
  const k = lin(t, at, at + 0.6);
  const ks = subAt !== undefined ? lin(t, subAt, subAt + 0.6) : k;
  const chk = lin(t, at + 0.2, at + 0.8);
  return (
    <div style={{display: 'flex', gap: 26, alignItems: 'flex-start', opacity: k * (active === false ? 0.55 : 1), transform: `translateX(${(1 - k) * 40}px)`}}>
      <svg width={60} height={60} style={{flexShrink: 0, marginTop: 2}}>
        <rect x={3} y={3} width={54} height={54} rx={12} fill={active ? 'rgba(255,122,46,0.15)' : 'none'} stroke={active ? C.key : C.cyan} strokeWidth={3} />
        <path d="M15 31l10 10 20-22" fill="none" stroke={active ? C.key : C.cyan} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - chk} />
      </svg>
      <div style={{flex: 1}}>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: C.white, lineHeight: 1.35}}>{main}</div>
        {sub && <div style={{fontFamily: F.sans, fontSize: subSize, color: C.gray, marginTop: 8, lineHeight: 1.45, opacity: ks}}>{sub}</div>}
        {extra}
      </div>
    </div>
  );
};
const Rows: React.FC<{children: React.ReactNode; top?: number; gap?: number}> = ({children, top = 150, gap = 48}) => (
  <div style={{position: 'absolute', left: 650, top, width: 1180, display: 'flex', flexDirection: 'column', gap}}>{children}</div>
);
// 今読まれている項目か
const act = (t: number, a: number, b: number) => t >= a && t < b;

// ───────────────── C7-00 章の見出し ─────────────────
export const C7Title: React.FC<P> = () => (
  <AbsoluteFill>
    <ChapterTitle no="CHAPTER 07" title={'完全統合プロトコル＆継続の燃料'} at={0.4} />
  </AbsoluteFill>
);

// C7-01 ここまでのまとめ（炎症を止め、2つの出口を書き換える）→ 1日の流れに落とし込んだ設計図を渡す
export const C7Recap: React.FC<P> = ({o}) => {
  const t = useT(o);
  const fire = 1 - lin(t, K(1, '止め'), K(1, '止め') + 1.2);
  const ex = (w: string) => lin(t, K(1, w), K(1, w) + 0.6);
  const rewrite = lin(t, K(1, '書き換える'), K(1, '書き換える') + 0.8);
  const p2 = lin(t, L(2) - 0.3, L(2) + 0.4);
  const roll = lin(t, K(2, '1日の流れ'), K(2, '1日の流れ') + 1.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Silhouette x={960} y={240} h={520} color={C.cyan} glow={0.4} draw={lin(t, o, o + 1.2)} />
          {[[960, 520], [925, 590], [995, 600], [960, 680]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={(14 + (i % 2) * 6) * (0.8 + 0.2 * Math.sin(t * 7 + i))} fill={C.rose} opacity={0.85 * fire * lin(t, o + 0.4, o + 1)} style={{filter: `drop-shadow(0 0 14px ${C.rose})`}} />
          ))}
          <path d="M1030 330C1180 300 1260 300 1360 330" fill="none" stroke={C.cyan} strokeWidth={3} opacity={ex('視覚')} strokeDasharray="10 8" />
          <path d="M1030 380C1180 430 1260 470 1360 500" fill="none" stroke={C.cyan} strokeWidth={3} opacity={ex('嗅覚')} strokeDasharray="10 8" />
        </svg>
        <Label t={t} at={K(1, '慢性炎症')} x={240} w={480} y={430} size={42} color={fire > 0.5 ? C.rose : C.cyan}>{fire > 0.5 ? '慢性炎症' : '炎症を止めた'}</Label>
        {[['eye', '視覚の出口', '視覚', 230], ['nose', '嗅覚の出口', '嗅覚', 420]].map(([ic, lb, w, y]) => (
          <div key={lb as string} style={{position: 'absolute', left: 1380, top: y as number, display: 'flex', alignItems: 'center', gap: 20, opacity: ex(w as string)}}>
            <Icon name={ic as string} size={110} color={rewrite > 0.5 ? C.cyan : C.gray} draw={ex(w as string)} />
            <div>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>{lb}</div>
              <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.key, opacity: rewrite}}>書き換え完了</div>
            </div>
          </div>
        ))}
        <Label t={t} at={K(1, '同時に')} y={790} size={40} color={C.gray}>ここまでで、すべてを解き明かした</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <Telop t={t} at={K(2, '完全統合')} mode="wipe" text="完全統合プロトコル" y={130} size={80} color={C.white} />
        <div style={{position: 'absolute', left: 360, top: 300, width: 1200, height: 420 * roll, overflow: 'hidden', border: `2px solid ${C.cyan}`, borderRadius: 14, background: 'rgba(255,217,138,0.05)', backgroundImage: 'linear-gradient(rgba(255,217,138,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,217,138,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
          {BANDS.map((b, i) => (
            <div key={b} style={{position: 'absolute', left: 40 + i * 290, top: 50, width: 250, height: 300, borderRadius: 10, border: `2px dashed ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: C.white, opacity: lin(t, K(2, '1日の流れ') + 0.8 + i * 0.35, K(2, '1日の流れ') + 1.2 + i * 0.35)}}>{b}</div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 1330, top: 640, padding: '10px 30px', border: `4px solid ${C.rose}`, borderRadius: 10, fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.rose, opacity: lin(t, K(3, '保存版'), K(3, '保存版') + 0.3), transform: `rotate(-8deg) scale(${1.5 - 0.5 * lin(t, K(3, '保存版'), K(3, '保存版') + 0.4)})`, background: 'rgba(14,12,20,0.85)'}}>保存版</div>
        <Label t={t} at={K(3, '生活の設計図')} y={760} size={44} color={C.cyan}>このまま、生活の設計図に</Label>
      </div>
    </AbsoluteFill>
  );
};

// C7-02 【完全保存版】選ばれる体を作る1日のタイムスケジュール（4つの時間帯の地図）
export const C7SchedMap: React.FC<P> = ({o}) => {
  const t = useT(o);
  const ring = lin(t, L(4) + 0.4, E(4));
  const R = 210, cx = 960, cy = 540;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [cx + R * Math.sin(a * Math.PI * 2), cy - R * Math.cos(a * Math.PI * 2)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0} ${y0}A${R} ${R} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${x1} ${y1}`;
  };
  const pos: [number, number][] = [[cx + 330, cy - 150], [cx + 330, cy + 150], [cx - 330, cy + 150], [cx - 330, cy - 150]];
  return (
    <AbsoluteFill>
      <Telop t={t} at={L(4)} mode="stamp" text="【完全保存版】" y={110} size={54} color={C.rose} serif={false} />
      <Label t={t} at={L(4) + 0.5} y={190} size={50} serif>選ばれる体を作る1日のタイムスケジュール</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {BANDS.map((b, i) => (
          <path key={b} d={arc(i / 4 + 0.01, i / 4 + 0.24 * Math.min(1, Math.max(0, ring * 4 - i)))} fill="none" stroke={i === 3 ? C.cyan : C.key} strokeWidth={18} strokeLinecap="round" opacity={0.85} style={{filter: `drop-shadow(0 0 10px ${i === 3 ? C.cyan : C.key})`}} />
        ))}
        <line x1={cx} y1={cy} x2={cx + 150 * Math.sin(ring * Math.PI * 2)} y2={cy - 150 * Math.cos(ring * Math.PI * 2)} stroke={C.white} strokeWidth={5} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={10} fill={C.white} />
      </svg>
      {BANDS.map((b, i) => {
        const k = lin(t, L(4) + 0.4 + i * 0.8, L(4) + 0.9 + i * 0.8);
        return <div key={b} style={{position: 'absolute', left: pos[i][0] - 160, top: pos[i][1] - 40, width: 320, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 56, color: C.white, opacity: k, transform: `scale(${0.8 + 0.2 * k})`}}>{b}</div>;
      })}
    </AbsoluteFill>
  );
};

// C7-03 朝：リセットとスイッチオン
export const C7Morning: React.FC<P> = ({o}) => {
  const t = useT(o);
  const sun = lin(t, L(5), E(10));
  const sy = 720 - 200 * sun;
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} amt={0.02} ox="70% 40%">
        <SchedHead t={t} o={o} band={0} name="朝" aim="リセットとスイッチオン" at={L(5)} />
        <svg width={600} height={460} style={{position: 'absolute', left: 0, top: 400}}>
          <defs><clipPath id="c7hz"><rect x={0} y={0} width={600} height={340} /></clipPath></defs>
          <g clipPath="url(#c7hz)">
            <circle cx={300} cy={sy - 400} r={70} fill={C.key} opacity={0.9} style={{filter: `drop-shadow(0 0 30px ${C.key})`}} />
            {Array.from({length: 10}, (_, i) => {
              const a = (i / 10) * Math.PI * 2 + t * 0.2;
              return <line key={i} x1={300 + 92 * Math.cos(a)} y1={sy - 400 + 92 * Math.sin(a)} x2={300 + 122 * Math.cos(a)} y2={sy - 400 + 122 * Math.sin(a)} stroke={C.key} strokeWidth={4} strokeLinecap="round" opacity={0.7 * sun} />;
            })}
          </g>
          <line x1={80} y1={340} x2={540} y2={340} stroke={C.cyan} strokeWidth={3} opacity={0.7} />
        </svg>
        <Rows>
          <Row t={t} at={L(6)} subAt={K(6, '休日')} no={1} active={act(t, L(6), L(8))} main={hl('毎日同じ時間に起きて朝日を浴びる')} sub={<>休日もズレは<b style={{color: C.key}}>1時間以内</b>。<span style={{opacity: lin(t, L(7), L(7) + 0.5)}}>規則正しさが老化を止める</span></>} />
          <Row t={t} at={L(8)} subAt={K(8, '（')} no={2} active={act(t, L(8), L(9))} main={hl('起きてすぐ舌ブラシ＆コップ1杯の水')} sub="口内細菌を落とし、胃腸を起動" />
          <Row t={t} at={L(9)} subAt={K(9, '（')} no={3} active={act(t, L(9), L(10))} main={hl('夕食から12〜16時間空けて最初の食事')} sub="空腹中は 水・ブラックコーヒー・緑茶 のみ" />
          <Row t={t} at={L(10)} subAt={K(10, '（')} no={4} active={act(t, L(10), E(10) + 5)} main={<>可能なら朝に {hl('週2回・4分のHIIT')}</>} sub={<>脳の冴えと気分の良さが <b style={{color: C.key}}>最大8時間</b> 続く</>} />
        </Rows>
      </Cam>
    </AbsoluteFill>
  );
};

// C7-04 昼：血糖値と乾燥のコントロール
export const C7Noon: React.FC<P> = ({o}) => {
  const t = useT(o);
  const seq: [string, string][] = [['味噌汁・野菜', '味噌汁'], ['肉や魚', '肉や魚'], ['最後にご飯', '最後にご飯']];
  const clock = lin(t, K(15, '15時以降'), K(15, '15時以降') + 0.8);
  const plateOut = lin(t, L(14) - 0.3, L(14) + 0.3);
  const cut = lin(t, K(15, '完全カット'), K(15, '完全カット') + 1);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} amt={0.02} ox="70% 40%">
        <SchedHead t={t} o={o} band={1} name="昼" aim="血糖値と乾燥のコントロール" at={L(11)} />
        <svg width={600} height={460} style={{position: 'absolute', left: 0, top: 410}}>
          <g opacity={1 - plateOut}>
            <circle cx={300} cy={200} r={170} fill="none" stroke={C.cyan} strokeWidth={4} opacity={lin(t, o, o + 0.8)} />
            {seq.map(([, w], i) => {
              const k = lin(t, K(12, w), K(12, w) + 0.6);
              const a0 = (i / 3) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / 3) * Math.PI * 2 - Math.PI / 2;
              const r = 140;
              return (
                <g key={w} opacity={k}>
                  <path d={`M300 200L${300 + r * Math.cos(a0)} ${200 + r * Math.sin(a0)}A${r} ${r} 0 0 1 ${300 + r * Math.cos(a1)} ${200 + r * Math.sin(a1)}Z`} fill={i === 2 ? 'rgba(255,217,138,0.25)' : 'rgba(255,122,46,0.25)'} stroke={C.key} strokeWidth={2} />
                  <text x={300 + 80 * Math.cos((a0 + a1) / 2)} y={214 + 80 * Math.sin((a0 + a1) / 2)} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={44}>{i + 1}</text>
                </g>
              );
            })}
          </g>
          <g opacity={clock}>
            <circle cx={300} cy={200} r={160} fill="none" stroke={C.cyan} strokeWidth={4} />
            <path d={`M300 200L460 200A160 160 0 1 1 300 40Z`} fill="rgba(255,59,85,0.18)" opacity={cut} />
            {Array.from({length: 12}, (_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return <line key={i} x1={300 + 140 * Math.sin(a)} y1={200 - 140 * Math.cos(a)} x2={300 + 154 * Math.sin(a)} y2={200 - 154 * Math.cos(a)} stroke={C.gray} strokeWidth={3} />;
            })}
            <line x1={300} y1={200} x2={300} y2={90} stroke={C.white} strokeWidth={5} strokeLinecap="round" />
            <line x1={300} y1={200} x2={300 + 80 * lin(t, K(15, '15時以降'), K(15, '15時以降') + 0.8)} y2={200} stroke={C.rose} strokeWidth={7} strokeLinecap="round" />
            <text x={300} y={420} textAnchor="middle" fill={C.rose} fontFamily={F.sans} fontWeight={900} fontSize={36} opacity={cut}>15時以降 カフェインOFF</text>
          </g>
        </svg>
        <Rows gap={56}>
          <Row t={t} at={L(12)} subAt={K(12, 'コンビニ')} no={1} active={act(t, L(12), L(13))}
            main={<span style={{display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap'}}>{seq.map(([lb, w], i) => (
              <React.Fragment key={lb}>
                {i > 0 && <span style={{color: C.key, opacity: lin(t, K(12, w) - 0.2, K(12, w) + 0.2)}}>→</span>}
                <span style={{padding: '4px 18px', borderRadius: 12, border: `2px solid ${i === 2 ? C.cyan : C.key}`, opacity: lin(t, K(12, w), K(12, w) + 0.4), whiteSpace: 'nowrap'}}>{lb}</span>
              </React.Fragment>
            ))}<span style={{opacity: lin(t, K(12, 'の順'), K(12, 'の順') + 0.4)}}>の順で食べる</span></span>}
            sub="コンビニなら サバ・ゆで卵・もずく 等" />
          <Row t={t} at={L(13)} subAt={K(13, '発酵')} no={2} active={act(t, L(13), L(14))} main={<>抗酸化食材 <span style={{color: C.gray, fontSize: 32}}>か</span> 発酵食品 を{hl('1品')}足す</>} sub="鮭・サバ・ブロッコリー 等 ／ 納豆・キムチ 等" />
          <Row t={t} at={L(14)} subAt={K(15, '眠い日')} no={3} active={act(t, L(14), E(15) + 5)}
            main={<>飲み物は緑茶か水<br /><span style={{position: 'relative', opacity: lin(t, L(15), L(15) + 0.5)}}>{hl('15時以降', C.rose)}のカフェインは<span style={{color: C.rose}}>完全カット</span></span></>}
            sub={<>眠い日は {hl('15時前に15分')}のコーヒーナップ<span style={{opacity: lin(t, K(15, '間食'), K(15, '間食') + 0.5)}}>、間食は素焼きナッツ</span></>} />
        </Rows>
      </Cam>
    </AbsoluteFill>
  );
};

// C7-05 夕方〜夜（前半）：夕食は寝る3時間前まで／背中トレ3種目
export const C7EveningA: React.FC<P> = ({o}) => {
  const t = useT(o);
  const gap = lin(t, K(17, '3時間'), K(17, '3時間') + 1.4);
  const ban = (w: string) => lin(t, K(18, w), K(18, w) + 0.5);
  const moves: [string, string][] = [['タオルプルダウン', 'タオル'], ['壁ピタ', '壁ピタ'], ['スロースクワット', 'スロー']];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} amt={0.02} ox="70% 40%">
        <SchedHead t={t} o={o} band={2} name="夕方〜夜" aim="炎症と臭いを断つ" at={L(16)} />
        <svg width={600} height={440} style={{position: 'absolute', left: 0, top: 420}}>
          <g opacity={lin(t, L(17), L(17) + 0.5)}>
            <line x1={90} y1={120} x2={90 + 420 * gap} y2={120} stroke={C.key} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${C.key})`}} />
            <circle cx={90} cy={120} r={14} fill={C.key} />
            <circle cx={510} cy={120} r={14} fill={C.cyan} opacity={gap} />
            <text x={90} y={190} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>夕食</text>
            <text x={510} y={190} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32} opacity={gap}>就寝</text>
            <text x={300} y={90} textAnchor="middle" fill={C.key} fontFamily={F.sans} fontWeight={900} fontSize={44} opacity={gap}>3時間</text>
          </g>
          {[['晩酌', 150], ['ニコチン', 380]].map(([w, x]) => (
            <g key={w as string} opacity={ban(w as string)}>
              <circle cx={x as number} cy={320} r={72} fill="none" stroke={C.rose} strokeWidth={5} />
              <line x1={(x as number) - 45} y1={275} x2={(x as number) + 45} y2={365} stroke={C.rose} strokeWidth={5} />
              <text x={x as number} y={332} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={w === '晩酌' ? 32 : 24}>{w}</text>
            </g>
          ))}
        </svg>
        <Rows top={170} gap={70}>
          <Row t={t} at={L(17)} subAt={K(18, '飲む日')} no={1} active={act(t, L(17), L(19))} size={50}
            main={<>{hl('夕食は寝る3時間前まで')}<br /><span style={{opacity: lin(t, L(18), L(18) + 0.5)}}>平日の<span style={{color: C.rose}}>晩酌</span>と就寝前の<span style={{color: C.rose}}>ニコチン</span>を断つ</span></>}
            sub="飲む日は 蒸留酒 ＋ 同量の水" />
          <Row t={t} at={L(19)} subAt={K(19, 'HIIT')} no={2} active={act(t, L(19), E(20) + 5)} size={50}
            main={hl('風呂前に自宅5分の背中トレ3種目')} sub="HIITをしない日に"
            extra={<div style={{display: 'flex', gap: 18, marginTop: 18}}>{moves.map(([m, w], i) => (
              <div key={m} style={{padding: '10px 22px', borderRadius: 12, border: `2px solid ${C.cyan}`, fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white, whiteSpace: 'nowrap', opacity: lin(t, K(20, w), K(20, w) + 0.4), transform: `translateY(${(1 - lin(t, K(20, w), K(20, w) + 0.4)) * 16}px)`}}><span style={{color: C.cyan, marginRight: 8}}>{i + 1}</span>{m}</div>
            ))}</div>} />
        </Rows>
      </Cam>
    </AbsoluteFill>
  );
};

// C7-06 夕方〜夜（後半）：40℃・10分入浴の流れ／デンタルフロス／枕のタオル
export const C7EveningB: React.FC<P> = ({o}) => {
  const t = useT(o);
  const steps: [string, string][] = [['後頭部と首の後ろを1分半予洗い', '後頭部'], ['泡と手のひら洗い', '泡と'], ['5分以内ドライヤー', 'ドライヤー'], ['保湿', '保湿'], ['必要ならAGAケア', 'AGA']];
  const tub = lin(t, L(21), L(21) + 0.8);
  const p2 = lin(t, L(22) - 0.3, L(22) + 0.3);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} amt={0.02} ox="70% 40%">
        <SchedHead t={t} o={o} band={2} name="夕方〜夜" aim="炎症と臭いを断つ" at={o + 0.2} cont />
        <svg width={600} height={440} style={{position: 'absolute', left: 0, top: 420}}>
          <g opacity={tub * (1 - p2)}>
            <path d="M110 150h380v80c0 60-40 100-100 100H210c-60 0-100-40-100-100z" fill="rgba(255,217,138,0.08)" stroke={C.cyan} strokeWidth={4} />
            <path d="M130 190c40-10 80 10 120 0s80-10 120 0 60 10 100 0" fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.7} />
            {[0, 1, 2].map((i) => {
              const u = ((t * 0.5 + i / 3) % 1);
              return <path key={i} d={`M${220 + i * 80} ${130 - u * 80}c-14-16 14-26 0-42`} fill="none" stroke={C.gray} strokeWidth={3} opacity={(1 - u) * 0.8} />;
            })}
          </g>
          <g opacity={p2}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} opacity={lin(t, K(23, '毎日') + i * 0.15, K(23, '毎日') + i * 0.15 + 0.3)}>
                <rect x={60 + i * 80} y={150} width={64} height={110} rx={10} fill="none" stroke={i === 5 ? C.key : C.cyan} strokeWidth={3} />
                <path d="M74 205l12 12 22-26" transform={`translate(${i * 80},0)`} fill="none" stroke={i === 5 ? C.key : C.cyan} strokeWidth={4} />
              </g>
            ))}
            <text x={300} y={320} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32} opacity={lin(t, K(23, '毎日'), K(23, '毎日') + 0.4)}>枕のタオルは毎日交換</text>
          </g>
        </svg>
        <div style={{position: 'absolute', left: 180, top: 460, width: 240, textAlign: 'center', opacity: tub * (1 - p2)}}>
          <CountUp to={40} at={K(21, '40℃') - o} dur={1.2} suffix="℃" size={64} color={C.key} />
        </div>
        <Rows top={150} gap={30}>
          <Row t={t} at={L(21)} subAt={K(21, '後頭部')} no={1} active={act(t, L(21), L(22))} size={42}
            main={hl('寝る1〜2時間前に40℃・10分入浴')}
            extra={<div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 14}}>{steps.map(([s, w], i) => {
              const k = lin(t, K(21, w), K(21, w) + 0.4);
              return (
                <React.Fragment key={s}>
                  {i > 0 && <span style={{fontFamily: F.sans, fontSize: 28, color: C.key, opacity: k}}>→</span>}
                  <span style={{padding: '6px 16px', borderRadius: 10, border: `2px solid ${C.cyan}`, fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: C.white, opacity: k, whiteSpace: 'nowrap', background: act(t, K(21, w), (steps[i + 1] ? K(21, steps[i + 1][1]) : E(21))) ? 'rgba(255,217,138,0.14)' : 'transparent'}}>{hl(s)}</span>
                </React.Fragment>
              );
            })}<span style={{fontFamily: F.sans, fontSize: 26, color: C.gray, opacity: lin(t, K(21, 'ここで'), K(21, 'ここで') + 0.4)}}>をここで習慣化</span></div>} />
          <Row t={t} at={L(22)} subAt={K(22, '（')} no={2} active={act(t, L(22), L(23))} size={42} main={hl('毎晩1分のデンタルフロス')} sub={<>歯ブラシで落ちない <b style={{color: C.key}}>残り4割</b> の汚れを除去</>} />
          <Row t={t} at={L(23)} subAt={K(23, 'シャツ')} no={3} active={act(t, L(23), E(23) + 5)} size={42} main="枕に清潔なタオルを巻いて毎日交換"
            sub={<>シャツの襟元は{hl('月1回')}、{hl('40〜50℃')}のお湯＋酸素系漂白剤でリセット<br /><span style={{opacity: lin(t, K(23, '靴'), K(23, '靴') + 0.4)}}>靴は連日履かない</span></>} />
        </Rows>
      </Cam>
    </AbsoluteFill>
  );
};

// C7-07 就寝：最高の回復を作る（スマホはリビングへ・暗く18〜20℃・睡眠を予定の最初に）
export const C7Sleep: React.FC<P> = ({o}) => {
  const t = useT(o);
  const move = lin(t, K(25, 'リビング'), K(25, 'リビング') + 1.4);
  const dark = lin(t, L(26), L(26) + 1.2);
  const cal = lin(t, L(27), L(27) + 0.6);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} amt={0.02} ox="70% 40%">
        <SchedHead t={t} o={o} band={3} name="就寝" aim="最高の回復を作る" at={L(24)} />
        <svg width={600} height={440} style={{position: 'absolute', left: 0, top: 420}}>
          <g opacity={1 - cal}>
            <rect x={70} y={60} width={220} height={260} rx={10} fill="none" stroke={C.gray} strokeWidth={3} />
            <text x={180} y={350} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontSize={26}>リビング</text>
            <rect x={310} y={60} width={220} height={260} rx={10} fill={`rgba(3,5,11,${0.7 * dark})`} stroke={C.cyan} strokeWidth={3} />
            <text x={420} y={350} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontSize={26}>寝室</text>
            <path d="M330 250h180v40H330zM340 230h50v20h-50z" fill="none" stroke={C.cyan} strokeWidth={3} />
            <g transform={`translate(${420 - 240 * move},${150})`}>
              <rect x={-24} y={-44} width={48} height={88} rx={8} fill="none" stroke={C.key} strokeWidth={3} />
              <path d="M0 44v30" stroke={C.key} strokeWidth={3} />
            </g>
            <text x={405} y={130} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={30} opacity={dark}>18〜20℃</text>
            <path d="M498 78a20 20 0 1 0 12 30 16 16 0 1 1-12-30z" fill={C.cyan} opacity={dark} />
          </g>
          <g opacity={cal}>
            {['睡眠', '仕事', '食事', '運動'].map((s, i) => {
              const k = lin(t, K(27, '逆算') + i * 0.25, K(27, '逆算') + i * 0.25 + 0.3);
              return (
                <g key={s} opacity={i === 0 ? 1 : k}>
                  <rect x={110} y={40 + i * 74} width={380} height={60} rx={10} fill={i === 0 ? 'rgba(255,217,138,0.2)' : 'none'} stroke={i === 0 ? C.cyan : C.line} strokeWidth={3} />
                  <text x={300} y={80 + i * 74} textAnchor="middle" fill={i === 0 ? C.cyan : C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>{i === 0 ? '① 睡眠時間' : `${s}の予定`}</text>
                </g>
              );
            })}
          </g>
        </svg>
        <Rows top={180} gap={70}>
          <Row t={t} at={L(25)} subAt={K(25, '夜中')} no={1} active={act(t, L(25), L(27))} size={52} main="スマホの充電器はリビングに置く"
            sub={<>夜中に目が覚めても時計を見ない。<span style={{opacity: lin(t, L(26), L(26) + 0.5)}}>寝室は暗く <b style={{color: C.key}}>18〜20℃</b> 目安</span></>} />
          <Row t={t} at={L(27)} no={2} active={act(t, L(27), E(27) + 5)} size={52} main={<>睡眠時間を<span style={{color: C.cyan}}>「予定の最初」</span>に入れて<br />逆算して寝る</>} />
        </Rows>
      </Cam>
    </AbsoluteFill>
  );
};

// C7-08 帳消しリカバリー術：一番多い失敗＝「1回崩れただけで全部やめる完璧主義」
export const C7Perfect: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(31) - 0.3, L(31) + 0.3);
  const bad = K(30, 'もういいや');
  const fall = lin(t, K(30, '全部やめて'), K(30, '全部やめて') + 1.2);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Telop t={t} at={L(28)} until={L(29) + 1} mode="spread" text="帳消しリカバリー術" y={360} size={92} />
        <Label t={t} at={L(28) + 0.6} until={L(29) + 1} y={500} size={40} color={C.gray}>飲み会や残業で崩れた翌日に</Label>
        <Label t={t} at={K(29, '一番多い')} y={110} size={40} color={C.gray}>40代・50代の習慣化で一番多い失敗パターン</Label>
        <div style={{position: 'absolute', left: 360, top: 250, width: 1200, display: 'flex', justifyContent: 'space-between', opacity: lin(t, L(29) + 1.2, L(29) + 1.8)}}>
          {Array.from({length: 7}, (_, i) => {
            const isBad = i === 3;
            const k = lin(t, L(29) + 1.2 + i * 0.2, L(29) + 1.6 + i * 0.2);
            const after = i > 3 ? fall : 0;
            const xk = isBad ? lin(t, bad, bad + 0.4) : 0;
            return (
              <div key={i} style={{width: 140, height: 150, borderRadius: 14, border: `2px solid ${isBad && xk > 0 ? C.rose : C.cyan}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: k * (1 - after * 0.8), transform: `translateY(${after * 120}px) rotate(${after * (i % 2 ? 14 : -12)}deg)`, background: 'rgba(14,12,20,0.7)'}}>
                <div style={{fontFamily: F.sans, fontSize: 24, color: C.gray}}>{i + 1}日目</div>
                <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: isBad && xk > 0 ? C.rose : C.cyan}}>{isBad && xk > 0 ? '×' : i > 3 ? '？' : '✓'}</div>
              </div>
            );
          })}
        </div>
        <Bubble t={t} at={bad} x={760} y={460} text="もういいや" color={C.rose} size={44} />
        <Telop t={t} at={K(30, '完璧主義')} mode="type" dur={0.8} text="＝ 完璧主義" y={620} size={84} color={C.rose} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <Label t={t} at={L(31)} y={110} size={40} color={C.gray}>仕事柄、どうしても崩れる日は必ずある</Label>
        {[['clock', '残業で帰宅が深夜', '残業'], ['bottle', '付き合いでお酒を飲みすぎ', 'お酒'], ['plate', 'ラーメンで締め', 'ラーメン']].map(([ic, lb, w], i) => {
          const k = lin(t, K(31, w), K(31, w) + 0.6);
          return (
            <div key={lb} style={{position: 'absolute', left: 250 + i * 500, top: 220, width: 420, height: 300, borderRadius: 18, border: `2px solid ${C.key}`, background: 'rgba(14,12,20,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: k, transform: `translateY(${(1 - k) * -30}px)`}}>
              <Icon name={ic} size={120} color={C.key} draw={k} />
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, whiteSpace: 'nowrap'}}>{lb}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, width: 1920, top: 600, textAlign: 'center', opacity: lin(t, K(32, '台無し'), K(32, '台無し') + 0.4)}}>
          <span style={{position: 'relative', display: 'inline-block', fontFamily: F.serif, fontWeight: 900, fontSize: 60, color: C.gray}}>「ああ、台無しだ」<Strike t={t} at={K(32, '必要は')} /></span>
        </div>
        <Label t={t} at={K(32, '一切')} y={720} size={52} color={C.cyan} serif>投げ出す必要は一切ない</Label>
      </div>
    </AbsoluteFill>
  );
};

// C7-09 体は1日の乱れでは壊れない。壊れるのは1週間放置したとき → 3点リカバリー
export const C7Week: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(35) - 0.3, L(35) + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(33)} x={0} w={1920} y={120} size={50} serif>体は1日の乱れでは壊れない</Label>
        {[0, 1].map((row) => (
          <div key={row} style={{position: 'absolute', left: 300, top: 290 + row * 230, width: 1320, display: 'flex', alignItems: 'center', gap: 16, opacity: lin(t, row ? L(34) : L(33) + 0.4, (row ? L(34) : L(33) + 0.4) + 0.5)}}>
            <div style={{width: 220, fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: row ? C.rose : C.cyan, whiteSpace: 'nowrap'}}>{row ? 'ズルズル放置' : '1日だけ乱れた'}</div>
            {Array.from({length: 7}, (_, i) => {
              const red = row === 0 ? i === 0 : lin(t, K(34, 'ズルズル') + i * 0.3, K(34, 'ズルズル') + i * 0.3 + 0.3) > 0.5;
              return <div key={i} style={{width: 132, height: 110, borderRadius: 12, border: `2px solid ${red ? C.rose : C.cyan}`, background: red ? 'rgba(255,59,85,0.22)' : 'rgba(255,217,138,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 26, color: C.white}}>{i + 1}日目</div>;
            })}
          </div>
        ))}
        <Label t={t} at={K(33, '壊れません')} x={300} w={1320} y={420} size={34} color={C.cyan}>→ 壊れない</Label>
        <Label t={t} at={K(34, '1週間')} x={300} w={1320} y={650} size={40} color={C.rose}>壊れるのは、1週間放置したとき</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <Label t={t} at={L(35)} y={300} size={44} color={C.gray}>崩れた翌日は、これだけで帳消し</Label>
        <Telop t={t} at={K(35, '3点')} mode="box" text="3点リカバリー" y={420} size={100} color={C.white} />
      </div>
    </AbsoluteFill>
  );
};

// C7-10 3点リカバリー（31〜33）→「崩れても、翌日に帳消しにすれば勝ち」→ 継続率が跳ね上がる
export const C7Recovery: React.FC<P> = ({o}) => {
  const t = useT(o);
  const items: {no: number; n: number; icon: string; main: string; sub: string}[] = [
    {no: 31, n: 36, icon: 'clock', main: '朝食を抜いて\n14時間の空腹を作る', sub: '疲弊した胃腸と肝臓を強制的に休ませ、\n疲労臭の元を断つ'},
    {no: 32, n: 37, icon: 'bottle', main: '日中はいつもより\n多めの水と緑茶を飲む', sub: 'アルコールと塩分で起きた\nむくみ・炎症を一気に流す'},
    {no: 33, n: 38, icon: 'moon', main: 'その日の夜だけは絶対に\n40℃入浴＋早寝でリセット', sub: ''},
  ];
  const p2 = lin(t, L(39) - 0.2, L(39) + 0.4);
  const up = lin(t, K(41, '跳ね上がり'), K(41, '跳ね上がり') + 1.6);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} dur={20} amt={0.025}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2, transform: `scale(${1 - p2 * 0.08})`}}>
          <Label t={t} at={o + 0.2} y={110} size={36} color={C.cyan}>崩れた翌日の 3点リカバリー</Label>
          {items.map((it, i) => {
            const k = lin(t, L(it.n), L(it.n) + 0.7);
            const ks = lin(t, K(it.n, '（'), K(it.n, '（') + 0.5);
            return (
              <div key={it.no} style={{position: 'absolute', left: 120 + i * 570, top: 190, width: 540, height: 540, borderRadius: 22, border: `2px solid ${act(t, L(it.n), L(it.n + 1)) ? C.key : C.cyan}`, background: 'rgba(14,12,20,0.75)', opacity: k, transform: `perspective(1000px) rotateY(${(1 - k) * -70}deg)`, padding: '30px 22px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
                <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: C.key}}>{it.no}</div>
                <Icon name={it.icon} size={110} color={C.cyan} draw={k} />
                <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 35, color: C.white, textAlign: 'center', lineHeight: 1.4, whiteSpace: 'pre-line'}}>{hl(it.main)}</div>
                {it.sub && <div style={{fontFamily: F.sans, fontSize: 26, color: C.gray, textAlign: 'center', lineHeight: 1.5, opacity: ks, whiteSpace: 'pre-line'}}>{it.sub}</div>}
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Label t={t} at={L(39)} until={L(40)} x={0} w={1920} y={620} size={48} color={C.white}>これだけです。</Label>
          <Telop t={t} at={L(40)} mode="flip" text="崩れても、翌日に帳消しにすれば勝ち" y={560} size={68} color={C.white} />
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(41), L(41) + 0.5)}}>
            <line x1={560} y1={820} x2={1360} y2={820} stroke={C.gray} strokeWidth={2} />
            <path d={`M560 800C760 790 900 ${800 - 40 * up} ${560 + 800 * up} ${800 - 130 * up}`} fill="none" stroke={C.key} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${C.key})`}} />
          </svg>
          <Label t={t} at={K(41, '継続率')} x={1380} w={480} y={700} size={40} color={C.key}>継続率 ↑</Label>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C7-11 この習慣を一生続ける「最強の燃料」：科学的に正しくても「健康のため」では男は続かない
export const C7FuelIntro: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(44) - 0.3, L(44) + 0.3);
  const fl = lin(t, L(42), L(42) + 1.2);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', transform: `scale(${0.9 + 0.1 * Math.sin(t * 4) * 0.3 + 0.1 * fl})`}}>
          <Icon name="fire" size={220} color={C.key} draw={fl} />
        </div>
        <Label t={t} at={L(42)} y={470} size={40} color={C.gray}>この習慣を一生続けるための</Label>
        <Telop t={t} at={K(42, '最強')} mode="rise" text="最強の燃料" y={530} size={110} color={C.key} />
        <Label t={t} at={L(43)} y={740} size={40} color={C.white}>最後に、一番大切な真実</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <div style={{position: 'absolute', left: 260, top: 150, width: 640, textAlign: 'center'}}>
          <div style={{fontFamily: F.sans, fontSize: 36, color: C.gray}}>今日の方法は、科学的に</div>
          <CountUp to={100} at={K(44, '100％') - o} dur={1.2} suffix="％" size={170} color={C.cyan} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>正しい</div>
        </div>
        <Bubble t={t} at={K(45, '健康のため')} x={1060} y={190} text="健康のためにやろう" color={C.gray} size={42} />
        <Bubble t={t} at={K(45, '長生き')} x={1100} y={320} text="長生きのためにやろう" color={C.gray} size={42} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d="M1050 470L1650 470" stroke={C.rose} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K(45, '絶対に'), K(45, '絶対に') + 0.6)} />
        </svg>
        <Label t={t} at={K(45, '絶対に')} x={1000} w={760} y={510} size={56} color={C.rose} serif>男は絶対に続かない</Label>
      </div>
    </AbsoluteFill>
  );
};

// C7-12 疲れて帰った夜の誘惑（冷えたビール・無限のスマホ動画）→ 我慢ではなく「もっと強い欲」で上書き
export const C7Temptation: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(48) - 0.3, L(48) + 0.3);
  const scroll = (t * 90) % 120;
  const reason = lin(t, L(47), L(47) + 3);
  const over = lin(t, K(49, 'もっと強い欲'), K(49, 'もっと強い欲') + 0.8);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(46)} y={110} size={40} color={C.gray}>疲れて帰った夜</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g opacity={lin(t, K(46, 'ビール'), K(46, 'ビール') + 0.5)}>
            <path d="M560 300h140v320c0 20-14 30-30 30h-80c-16 0-30-10-30-30z" fill="rgba(255,217,138,0.18)" stroke={C.cyan} strokeWidth={4} />
            <path d="M700 360h40c20 0 30 14 30 30v120c0 16-10 30-30 30h-40" fill="none" stroke={C.cyan} strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={600 + i * 24} cy={600 - ((t * 60 + i * 50) % 260)} r={5} fill={C.cyan} opacity={0.6} />)}
            <path d="M556 300c10-30 40-30 50-10 10-24 50-24 60 0 10-14 30-10 34 10" fill="none" stroke={C.white} strokeWidth={4} />
          </g>
          <g opacity={lin(t, K(46, 'スマホ'), K(46, 'スマホ') + 0.5)}>
            <rect x={1120} y={260} width={240} height={420} rx={28} fill="rgba(14,12,20,0.9)" stroke={C.key} strokeWidth={4} />
            <clipPath id="c7ph"><rect x={1140} y={300} width={200} height={340} rx={8} /></clipPath>
            <g clipPath="url(#c7ph)">
              {Array.from({length: 5}, (_, i) => <rect key={i} x={1150} y={300 + i * 120 - scroll} width={180} height={100} rx={10} fill="rgba(255,122,46,0.25)" stroke={C.key} strokeWidth={2} />)}
            </g>
            <text x={1240} y={730} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>無限に流れる動画</text>
          </g>
        </svg>
        <div style={{position: 'absolute', left: 560, top: 770, width: 800, opacity: lin(t, L(47), L(47) + 0.5)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 120, fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.cyan}}>理性</div>
            <div style={{flex: 1, height: 26, borderRadius: 13, border: `2px solid ${C.line}`, overflow: 'hidden'}}>
              <div style={{width: `${(0.7 - 0.55 * reason) * 100}%`, height: '100%', background: C.cyan}} />
            </div>
          </div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: C.rose, marginTop: 8, textAlign: 'right', opacity: lin(t, K(47, '絶対に'), K(47, '絶対に') + 0.4)}}>我慢だけでは、絶対に勝てない</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <Label t={t} at={L(48)} y={220} size={48} color={C.gray}>勝つ方法は、たった一つ</Label>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 380, textAlign: 'center', opacity: lin(t, K(49, '我慢'), K(49, '我慢') + 0.4)}}>
          <span style={{position: 'relative', display: 'inline-block', fontFamily: F.serif, fontWeight: 900, fontSize: 90, color: C.gray, transform: `translateY(${-over * 60}px) scale(${1 - over * 0.4})`, opacity: 1 - over * 0.5}}>我慢<Strike t={t} at={K(49, 'ではなく')} /></span>
        </div>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 470, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 104, color: C.key, opacity: over, transform: `scale(${1.3 - 0.3 * over})`, textShadow: `0 0 40px rgba(255,122,46,${0.5 * over})`}}>「もっと強い欲」で上書き</div>
      </div>
    </AbsoluteFill>
  );
};

// チンパンジーの顔（線）
const Chimp: React.FC<{x: number; y: number; s?: number; col: string; draw?: number}> = ({x, y, s = 1, col, draw = 1}) => {
  const st = {fill: 'none', stroke: col, strokeWidth: 4 / s, strokeLinecap: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} style={{filter: `drop-shadow(0 0 8px ${col})`}}>
      <circle cx={-92} cy={-10} r={30} {...st} />
      <circle cx={92} cy={-10} r={30} {...st} />
      <path d="M0 -100c-60 0-80 40-80 80 0 50 30 110 80 110s80-60 80-110c0-40-20-80-80-80z" {...st} />
      <path d="M-56 -30c20-16 40-16 50 0M6 -30c10-16 30-16 50 0" {...st} />
      <circle cx={-30} cy={-22} r={7} fill={col} opacity={draw} />
      <circle cx={30} cy={-22} r={7} fill={col} opacity={draw} />
      <ellipse cx={0} cy={44} rx={50} ry={38} {...st} />
      <path d="M-10 30h4M6 30h4M-22 58c14 8 30 8 44 0" {...st} />
    </g>
  );
};

// C7-13 霊長類学者の研究：オスのチンパンジーは、気があるメスのためなら食べ物を分け与える
export const C7Chimp: React.FC<P> = ({o}) => {
  const t = useT(o);
  const give = lin(t, K(50, '分け与え'), K(50, '分け与え') + 1.6);
  const p2 = lin(t, L(51) - 0.3, L(51) + 0.3);
  const bar = lin(t, K(51, 'はるかに'), K(51, 'はるかに') + 1.4);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(50)} y={110} size={38} color={C.cyan}>霊長類学者の研究</Label>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Chimp x={620} y={430} s={1.15} col={C.cyan} draw={lin(t, K(50, 'オス'), K(50, 'オス') + 1)} />
          <Chimp x={1300} y={430} s={1.0} col={C.rose} draw={lin(t, K(50, 'メス'), K(50, 'メス') + 1)} />
          <g transform={`translate(${760 + 340 * give},${560 - 120 * Math.sin(give * Math.PI)}) rotate(${give * 40})`} opacity={lin(t, K(50, '欲しい'), K(50, '欲しい') + 0.4)}>
            <path d="M-50 0c20 30 80 30 100-10-10 50-90 60-100 10z" fill="rgba(255,217,138,0.3)" stroke={C.cyan} strokeWidth={4} />
          </g>
        </svg>
        <Label t={t} at={K(50, 'オス')} x={420} w={400} y={620} size={40} color={C.cyan}>オス</Label>
        <Label t={t} at={K(50, 'メス')} x={1100} w={400} y={620} size={40} color={C.rose}>気があるメス</Label>
        <div style={{position: 'absolute', left: 270, top: 690, width: 700, textAlign: 'center', whiteSpace: 'nowrap', opacity: lin(t, K(50, '1週間'), K(50, '1週間') + 0.4)}}>
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 64, color: C.key}}>1週間</span>
          <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray}}> 何も食べていなくても平気</span>
        </div>
        <Label t={t} at={K(50, '分け与え')} x={1000} w={600} y={700} size={40} color={C.white}>食べ物を分け与える</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        {[['食欲', 0.45, C.gray, L(51)], ['「メスに選ばれたい」本能', 1, C.key, K(51, 'メスに')]].map(([lb, v, col, at], i) => (
          <div key={lb as string} style={{position: 'absolute', left: 300, top: 290 + i * 180, width: 1320, opacity: lin(t, at as number, (at as number) + 0.5)}}>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white, marginBottom: 12}}>{lb as string}</div>
            <div style={{height: 50, width: `${(v as number) * 100 * (i ? bar : lin(t, at as number, (at as number) + 1))}%`, borderRadius: 10, background: col as string, boxShadow: i ? `0 0 26px ${C.key}` : undefined}} />
          </div>
        ))}
        <Label t={t} at={K(51, 'はるかに')} y={680} size={50} color={C.key} serif>はるかに強いエネルギー</Label>
        <Label t={t} at={L(52)} y={780} size={50} color={C.white} serif>人間も同じ</Label>
      </div>
    </AbsoluteFill>
  );
};

// C7-14 イギリス・男性約8,800人を14年追跡：結婚して安心すると太り、離婚前後で体を絞り始める
export const C7Britain: React.FC<P> = ({o}) => {
  const t = useT(o);
  const g1 = lin(t, K(53, '結婚'), K(53, '太る') + 1.2);
  const g2 = lin(t, K(53, '離婚'), K(53, '絞り始める') + 1);
  const X0 = 560, X1 = 1600, Y0 = 760;
  const mar = (u: number) => `M${X0} 640C${X0 + 300} 630 ${X0 + 600} ${640 - 120 * u} ${X0 + (X1 - X0) * u} ${640 - 200 * u}`;
  const dx = X0 + 520;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 150, width: 380}}>
        <div style={{fontFamily: F.sans, fontSize: 32, color: C.gray, opacity: lin(t, L(53), L(53) + 0.4)}}>イギリス・男性 約</div>
        <div style={{opacity: lin(t, K(53, '8,800'), K(53, '8,800') + 0.3), fontFamily: F.sans, fontWeight: 900, fontSize: 92, color: C.white, fontVariantNumeric: 'tabular-nums'}}>{Math.round(8800 * (1 - Math.pow(1 - lin(t, K(53, '8,800'), K(53, '8,800') + 1.2), 3))).toLocaleString('en-US')}<span style={{fontSize: 40, marginLeft: 8, fontWeight: 700}}>人</span></div>
        <div style={{fontFamily: F.sans, fontSize: 32, color: C.gray, marginTop: 20, opacity: lin(t, K(53, '14年'), K(53, '14年') + 0.4)}}>追跡した期間</div>
        <div style={{opacity: lin(t, K(53, '14年'), K(53, '14年') + 0.3)}}><CountUp to={14} at={K(53, '14年') - o} dur={1} suffix="年" size={92} color={C.cyan} /></div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(53, '結婚') - 0.5, K(53, '結婚'))}}>
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke={C.gray} strokeWidth={2} />
        <line x1={X0} y1={Y0} x2={X0} y2={300} stroke={C.gray} strokeWidth={2} />
        <text x={X0 - 16} y={320} textAnchor="end" fill={C.gray} fontFamily={F.sans} fontSize={28}>体重</text>
        <text x={X1} y={Y0 + 44} textAnchor="end" fill={C.gray} fontFamily={F.sans} fontSize={28}>時間</text>
        <path d={mar(g1)} fill="none" stroke={C.gray} strokeWidth={6} strokeLinecap="round" />
        <path d={`M${X0} 640C${X0 + 300} 630 ${X0 + 450} 560 ${dx} 520`} fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" opacity={g2 > 0 ? 1 : 0} />
        <path d={`M${dx} 520C${dx + 200} 520 ${dx + 300} ${520 + 120 * g2} ${dx + 500 * g2} ${520 + 160 * g2}`} fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
        <line x1={dx} y1={360} x2={dx} y2={Y0} stroke={C.rose} strokeWidth={2} strokeDasharray="8 8" opacity={g2 > 0 ? 1 : 0} />
      </svg>
      <Label t={t} at={K(53, '太る')} x={1240} w={600} y={330} size={36} color={C.gray}>結婚して安心 → 太る</Label>
      <Label t={t} at={K(53, '離婚')} x={dx - 260} w={520} y={300} size={32} color={C.rose}>離婚前後</Label>
      <Bubble t={t} at={K(53, 'もう一度')} x={980} y={180} text="もう一度、女性に選ばれないと" color={C.rose} size={34} />
      <Label t={t} at={K(53, '絞り始める')} x={1180} w={640} y={720} size={42} color={C.cyan}>勝手に体を絞り始める</Label>
    </AbsoluteFill>
  );
};

// C7-15 眠っている膨大なエネルギー → スイッチを入れる最強の燃料＝女性の心からの笑顔
export const C7Switch: React.FC<P> = ({o}) => {
  const t = useT(o);
  const gauge = lin(t, K(54, '膨大な'), K(54, '眠って') + 0.8);
  const p2 = lin(t, L(55) - 0.3, L(55) + 0.3);
  const sw = lin(t, K(55, 'スイッチ'), K(55, 'スイッチ') + 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(54)} y={110} size={40} color={C.gray}>あなたの中にも眠っている</Label>
        {[['ラーメン', 'ラーメン'], ['寝酒', '寝酒'], ['ダラダラスマホ', 'ダラダラ']].map(([lb, w], i) => {
          const k = lin(t, K(54, w), K(54, w) + 0.4);
          const gone = lin(t, K(54, '一瞬で'), K(54, '一瞬で') + 0.6);
          return (
            <div key={lb} style={{position: 'absolute', left: 250 + i * 300, top: 260 + i * 120, padding: '14px 30px', borderRadius: 14, border: `2px solid ${C.gray}`, fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white, opacity: k * (1 - gone), transform: `translateX(${-gone * 200}px)`, filter: `blur(${gone * 6}px)`, whiteSpace: 'nowrap'}}>{lb}</div>
          );
        })}
        <div style={{position: 'absolute', left: 1320, top: 220, width: 200, height: 500, borderRadius: 30, border: `4px solid ${C.key}`, overflow: 'hidden', opacity: lin(t, K(54, '膨大な') - 0.4, K(54, '膨大な'))}}>
          <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${gauge * 100}%`, background: `linear-gradient(0deg, ${C.rose}, ${C.key})`, boxShadow: `0 0 40px ${C.key}`}} />
        </div>
        <Label t={t} at={K(54, '膨大な')} x={1220} w={400} y={740} size={38} color={C.key}>膨大なエネルギー</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <rect x={900} y={170} width={120} height={200} rx={60} fill="none" stroke={C.key} strokeWidth={5} />
          <circle cx={960} cy={sw > 0.5 ? 230 : 310} r={44} fill={sw > 0.5 ? C.key : C.gray} style={{filter: sw > 0.5 ? `drop-shadow(0 0 24px ${C.key})` : undefined}} />
        </svg>
        <Label t={t} at={K(55, '最強の燃料')} y={420} size={40} color={C.gray}>スイッチを入れる最強の燃料</Label>
        <Telop t={t} at={K(55, '魅力的')} mode="drop" dur={2.2} text="魅力的な女性に、心からの笑顔を向けてもらうこと" y={530} size={58} color={C.white} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <SheFace x={960} y={760} s={0.35} smile={lin(t, K(55, '笑顔'), K(55, '笑顔') + 1)} glow={lin(t, K(55, '笑顔'), K(55, '笑顔') + 1)} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// C7-16 0.2秒で避ける → 避けている男に笑顔は向けない → 整えて立てば、顔を輝かせて笑顔を返す
export const C7Smile: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(59) - 0.3, L(59) + 0.3);
  const fix = (w: string) => lin(t, K(59, w), K(59, w) + 0.6);
  const up = lin(t, K(59, '背中を伸ばして'), K(59, '背中を伸ばして') + 1.2);
  const smile = lin(t, K(59, 'パッと'), K(59, 'パッと') + 1);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(56)} y={110} size={40} color={C.gray}>思い出してください</Label>
        <div style={{position: 'absolute', left: 260, top: 300, width: 560, textAlign: 'center', opacity: lin(t, K(57, '0.2秒'), K(57, '0.2秒') + 0.4)}}>
          <CountUp to={0.2} decimals={1} at={K(57, '0.2秒') - o} dur={0.8} suffix="秒" size={160} color={C.rose} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>炎症の男を避ける</div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <SheFace x={1340} y={460} s={0.95} smile={0} draw={lin(t, L(57), L(57) + 1)} col={C.gray} />
        </svg>
        <Label t={t} at={L(58)} x={1000} w={700} y={740} size={44} color={C.rose}>心からの笑顔は向けない</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <div style={{position: 'absolute', left: 120, top: 140, width: 560, display: 'flex', flexDirection: 'column', gap: 22}}>
          {['睡眠を整え', '炎症と臭いを消し', '背中を伸ばして'].map((w) => (
            <div key={w} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: fix(w), transform: `translateX(${(1 - fix(w)) * -30}px)`}}>
              <div style={{width: 44, height: 44, borderRadius: 22, background: C.cyan, color: C.bg0, fontFamily: F.sans, fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white, whiteSpace: 'nowrap'}}>{w}</div>
            </div>
          ))}
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform={`translate(860,${290 - 10 * up}) rotate(${(1 - up) * 8} 0 300)`}>
            <Silhouette x={0} y={0} h={410 + 20 * up} color={up > 0.5 ? C.cyan : C.gray} glow={0.3 + 0.7 * up} />
          </g>
          <SheFace x={1420} y={460} s={0.95} smile={smile} glow={smile} />
        </svg>
        <Label t={t} at={K(59, 'パッと')} x={1120} w={600} y={720} size={38} color={C.key}>パッと顔を輝かせて笑顔</Label>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 800, textAlign: 'center', opacity: lin(t, K(59, '避けるべき'), K(59, '避けるべき') + 0.4)}}>
          <span style={{position: 'relative', display: 'inline-block', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.gray}}>「避けるべきおじさん」<Strike t={t} at={K(59, '完全に')} color={C.cyan} /></span>
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: C.cyan, marginLeft: 20, opacity: lin(t, K(59, '証'), K(59, '証') + 0.4)}}>から抜け出した証</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C7-17 おごらなくても、若作りしなくても、向こうから距離を縮める → その笑顔で男は変わる → 義務感ゼロで続く
export const C7Change: React.FC<P> = ({o}) => {
  const t = useT(o);
  const close = lin(t, K(60, '向こうから'), K(60, '距離') + 1.5);
  const p2 = lin(t, L(61) - 0.3, L(61) + 0.3);
  const p3 = lin(t, L(62) - 0.3, L(62) + 0.3);
  const duty = lin(t, K(62, '義務感'), K(62, '義務感') + 1.4);
  const habits: [string, string][] = [['早寝', '早寝'], ['食べる順番', '食べる順番'], ['週8分のHIIT', '週8分']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        {[['高い店でおごる', '高い店', 'おごったり'], ['無理に若作り', '若作り', 'しなくても']].map(([lb, w, x], i) => (
          <div key={lb} style={{position: 'absolute', left: 300 + i * 700, top: 130, opacity: lin(t, K(60, w), K(60, w) + 0.4)}}>
            <span style={{position: 'relative', display: 'inline-block', fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.gray, whiteSpace: 'nowrap'}}>{lb}<Strike t={t} at={K(60, x) + 0.2} /></span>
          </div>
        ))}
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Silhouette x={760} y={330} h={440} color={C.cyan} glow={0.6} />
          <FemaleSil x={1360 - 300 * close} y={330} h={440} color={C.rose} glow={0.6} />
        </svg>
        <Bubble t={t} at={K(60, 'この人と')} x={1260} y={420} text="この人と一緒にいると落ち着く" color={C.rose} size={34} />
        <Bubble t={t} at={K(60, 'また会いたい')} x={1260} y={530} text="また会いたい" color={C.rose} size={34} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
        <Label t={t} at={L(61)} y={330} size={44} color={C.gray}>その笑顔を一度でも味わうと</Label>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 420, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 120, color: C.key, opacity: lin(t, K(61, '男は'), K(61, '男は') + 0.3), transform: `scale(${0.4 + 0.6 * lin(t, K(61, '男は'), K(61, '男は') + 0.7)})`}}>男は変わる</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3}}>
        <Label t={t} at={L(62)} y={110} size={38} color={C.gray}>健康のためだと続かなかった習慣も</Label>
        <div style={{position: 'absolute', left: 260, top: 210, width: 700, display: 'flex', flexDirection: 'column', gap: 26}}>
          {habits.map(([lb, w]) => {
            const k = lin(t, K(62, w), K(62, w) + 0.4);
            return (
              <div key={lb} style={{display: 'flex', alignItems: 'center', gap: 20, opacity: k}}>
                <div style={{width: 300, padding: '12px 24px', borderRadius: 12, border: `2px solid ${duty > 0.5 ? C.cyan : C.gray}`, fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, whiteSpace: 'nowrap'}}>{hl(lb)}</div>
                <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: duty > 0.5 ? C.cyan : C.gray}}>{duty > 0.5 ? '勝手に続く' : '続かない'}</div>
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 1080, top: 220, width: 600}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, opacity: lin(t, K(62, '義務感'), K(62, '義務感') + 0.4)}}>義務感</div>
          <div style={{marginTop: 12, height: 40, borderRadius: 20, border: `2px solid ${C.line}`, overflow: 'hidden', opacity: lin(t, K(62, '義務感'), K(62, '義務感') + 0.4)}}>
            <div style={{width: `${(1 - duty) * 100}%`, height: '100%', background: C.gray}} />
          </div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.key, marginTop: 10, opacity: duty}}>ゼロ</div>
        </div>
        <Bubble t={t} at={K(62, '次に会う')} x={300} y={660} text="次に会うとき、一番いい状態の俺でいたい" color={C.key} size={40} />
      </div>
    </AbsoluteFill>
  );
};

// C7-18 恋愛の話にとどまらない：厚生労働省のデータ（パートナーがいる男性と孤独な男性の差）→ 50代・60代・70代を前に進める
export const C7Life: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(65) - 0.3, L(65) + 0.3);
  const rows: [string, string][] = [['人生の幸福度', '幸福度'], ['心を病んで人生を投げ出すリスク', '心を病んで'], ['健康寿命', '健康寿命']];
  const brace = lin(t, K(64, '何倍'), K(64, '何倍') + 0.8);
  const go = lin(t, L(66), E(66));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(63)} y={110} size={40} color={C.gray}>単なる恋愛の話にとどまらない</Label>
        <div style={{position: 'absolute', left: 260, top: 200, fontFamily: F.sans, fontSize: 30, color: C.cyan, letterSpacing: 3, opacity: lin(t, L(64), L(64) + 0.4)}}>厚生労働省のデータ　40代・50代の男性</div>
        <div style={{position: 'absolute', left: 260, top: 260, width: 1200, opacity: lin(t, K(64, 'パートナー'), K(64, 'パートナー') + 0.4)}}>
          <div style={{display: 'flex', fontFamily: F.sans, fontWeight: 700, fontSize: 34}}>
            <div style={{width: 560}} />
            <div style={{width: 300, textAlign: 'center', color: C.cyan}}>パートナーがいる</div>
            <div style={{width: 300, textAlign: 'center', color: C.gray, opacity: lin(t, K(64, '孤独'), K(64, '孤独') + 0.4)}}>孤独に生きる</div>
          </div>
          {rows.map(([lb, w]) => {
            const k = lin(t, K(64, w), K(64, w) + 0.5);
            return (
              <div key={lb} style={{display: 'flex', alignItems: 'center', height: 110, borderTop: `1px solid ${C.line}`, opacity: k}}>
                <div style={{width: 560, fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, whiteSpace: 'nowrap'}}>{lb}</div>
                <div style={{width: 300, display: 'flex', justifyContent: 'center'}}><div style={{width: 40, height: 40, borderRadius: 20, background: C.cyan, transform: `scale(${0.6 + 0.4 * k})`}} /></div>
                <div style={{width: 300, display: 'flex', justifyContent: 'center'}}><div style={{width: 40, height: 40, borderRadius: 20, border: `3px solid ${C.gray}`}} /></div>
              </div>
            );
          })}
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d="M1480 390h30v330h-30" fill="none" stroke={C.key} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - brace} />
        </svg>
        <div style={{position: 'absolute', left: 1530, top: 500, fontFamily: F.serif, fontWeight: 900, fontSize: 54, color: C.key, opacity: brace, whiteSpace: 'nowrap'}}>何倍もの差</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <div style={{position: 'absolute', top: 200, left: 0, width: 1920, display: 'flex', justifyContent: 'center', gap: 60}}>
          {[['moon', 'しっかり寝て', '寝て'], ['shield', '体を整え', '整え'], ['face', '誰かと笑い合う', '笑い合う']].map(([ic, lb, w]) => {
            const k = lin(t, K(65, w), K(65, w) + 0.5);
            return (
              <div key={lb} style={{width: 380, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
                <Icon name={ic} size={120} color={C.cyan} draw={k} />
                <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 42, color: C.white, marginTop: 10}}>{lb}</div>
              </div>
            );
          })}
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(66), L(66) + 0.5)}}>
          <line x1={360} y1={620} x2={360 + 1200 * go} y2={620} stroke={C.key} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.key})`}} />
          <path d={`M${360 + 1200 * go} 600l30 20-30 20`} fill="none" stroke={C.key} strokeWidth={6} />
        </svg>
        {['50代', '60代', '70代'].map((s, i) => (
          <div key={s} style={{position: 'absolute', left: 460 + i * 440, top: 650, width: 200, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 52, color: C.white, opacity: lin(t, K(66, s), K(66, s) + 0.4)}}>{s}</div>
        ))}
        <Label t={t} at={K(66, '原動力')} y={760} size={44} color={C.key}>前に進める原動力</Label>
      </div>
    </AbsoluteFill>
  );
};

// C7-19 全部一気にやらない（3日で挫折）。習慣の定着には平均66日
export const C7NotAll: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(69) - 0.3, L(69) + 0.3);
  const p3 = lin(t, L(71) - 0.3, L(71) + 0.3);
  const crash = lin(t, K(70, '挫折'), K(70, '挫折') + 0.8);
  const days = lin(t, K(71, '平均66日'), K(71, '平均66日') + 1.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Telop t={t} at={L(67)} mode="slide" text="全部一気にやらない" y={330} size={96} color={C.white} />
        <Label t={t} at={L(68)} y={500} size={60} color={C.key} serif>「今夜からの3つ」だけ始める</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
        <Label t={t} at={L(69)} y={110} size={40} color={C.gray}>いきなりタイムスケジュールを全部やると</Label>
        <div style={{position: 'absolute', left: 460, top: 220, width: 1000, display: 'flex', gap: 20}}>
          {BANDS.map((b, i) => (
            <div key={b} style={{flex: 1, height: 380, borderRadius: 14, border: `2px solid ${crash > 0.3 ? C.rose : C.cyan}`, background: 'rgba(14,12,20,0.7)', padding: 16, boxSizing: 'border-box', opacity: lin(t, L(69) + i * 0.2, L(69) + 0.4 + i * 0.2), transform: `translateY(${crash * (60 + i * 30)}px) rotate(${crash * (i % 2 ? 9 : -7)}deg)`}}>
              <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 40, color: C.white, textAlign: 'center'}}>{b}</div>
              {[0, 1, 2, 3].map((j) => <div key={j} style={{height: 18, borderRadius: 9, background: C.line, margin: '22px 6px 0'}} />)}
            </div>
          ))}
        </div>
        <Label t={t} at={K(70, '3日')} y={700} size={64} color={C.rose} serif>3日で挫折</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3}}>
        <Label t={t} at={L(71)} y={110} size={38} color={C.cyan}>ロンドン大学の研究</Label>
        <div style={{position: 'absolute', left: 300, top: 200, width: 1320, display: 'flex', flexWrap: 'wrap', gap: 10}}>
          {Array.from({length: 66}, (_, i) => (
            <div key={i} style={{width: 30, height: 30, borderRadius: 6, background: i < Math.round(66 * days) ? C.key : 'transparent', border: `2px solid ${i < Math.round(66 * days) ? C.key : C.line}`}} />
          ))}
        </div>
        <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center', opacity: lin(t, K(71, '平均66日'), K(71, '平均66日') + 0.4)}}>
          <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.gray}}>新しい習慣が定着するまで 平均 </span>
          <CountUp to={66} at={K(71, '平均66日') - o} dur={1.6} suffix="日" size={170} color={C.key} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C7-20 まずは今夜から、この3つだけ（34〜36）
export const C7Tonight: React.FC<P> = ({o}) => {
  const t = useT(o);
  const items: {no: number; n: number; icon: string; main: React.ReactNode}[] = [
    {no: 34, n: 73, icon: 'moon', main: <>今夜、いつもより{hl('30分')}早くベッドに入る<span style={{display: 'block', fontSize: 30, color: C.gray, marginTop: 6}}>スマホは寝室の外へ</span></>},
    {no: 35, n: 74, icon: 'clock', main: <>お風呂で後頭部と首の後ろを{hl('1分半')}予洗い<span style={{display: 'block', fontSize: 30, color: C.gray, marginTop: 6}}>枕に清潔なタオルを巻いて寝る</span></>},
    {no: 36, n: 75, icon: 'plate', main: <>明日の昼食から「野菜・おかず → 最後にご飯」<span style={{display: 'block', fontSize: 30, color: C.gray, marginTop: 6}}>の順番で食べる</span></>},
  ];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} dur={22} amt={0.03} ox="50% 30%">
        <Label t={t} at={L(72)} y={110} size={46} serif>まずは今夜から、この3つだけ</Label>
        <div style={{position: 'absolute', left: 260, top: 220, width: 1400, height: 600, borderRadius: 24, border: `2px solid ${C.cyan}`, background: 'rgba(14,12,20,0.75)', opacity: lin(t, L(72) + 0.4, L(72) + 1), boxShadow: '0 0 50px rgba(255,217,138,0.12)'}}>
          <div style={{position: 'absolute', right: 40, top: -24, padding: '6px 24px', borderRadius: 30, background: C.key, fontFamily: F.sans, fontWeight: 900, fontSize: 28, color: C.bg0}}>TONIGHT</div>
          {items.map((it, i) => {
            const k = lin(t, L(it.n), L(it.n) + 0.6);
            const done = lin(t, E(it.n) - 0.8, E(it.n) - 0.2);
            const cur = act(t, L(it.n), it.n < 75 ? L(it.n + 1) : 9999);
            return (
              <div key={it.no} style={{position: 'absolute', left: 50, top: 50 + i * 180, width: 1300, display: 'flex', alignItems: 'center', gap: 30, opacity: k * (cur ? 1 : 0.7), transform: `translateY(${(1 - k) * 30}px)`}}>
                <div style={{width: 110, height: 110, borderRadius: 55, border: `3px solid ${cur ? C.key : C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 46, color: cur ? C.key : C.cyan, flexShrink: 0}}>{it.no}</div>
                <div style={{flex: 1, fontFamily: F.sans, fontWeight: 700, fontSize: 42, color: C.white, lineHeight: 1.3}}>{it.main}</div>
                <svg width={70} height={70} style={{flexShrink: 0}}>
                  <circle cx={35} cy={35} r={30} fill="none" stroke={C.line} strokeWidth={3} />
                  <path d="M20 36l10 10 20-22" fill="none" stroke={C.key} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - done} />
                </svg>
              </div>
            );
          })}
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C7-21 3日 → 3週間 → 足していく → 66日後には顔つきも空気感も別人
export const C7Stairs: React.FC<P> = ({o}) => {
  const t = useT(o);
  const st: {lb: string; at: number; sub?: string}[] = [
    {lb: '今夜', at: o + 0.2},
    {lb: '3日', at: K(76, '3日')},
    {lb: '3週間', at: K(76, '3週間')},
    {lb: '66日後', at: K(78, '66日後')},
  ];
  const adds: [string, string][] = [['週2回・4分のHIIT', 'HIIT'], ['デンタルフロス', 'フロス'], ['自宅5分の背中トレ', '背中トレ']];
  const glow = lin(t, K(78, '別人'), K(78, '別人') + 1);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {st.map((s, i) => {
          const k = lin(t, s.at, s.at + 0.6);
          const x = 200 + i * 400, y = 760 - i * 130;
          return (
            <g key={s.lb} opacity={k}>
              <rect x={x} y={y} width={380 * k} height={14} rx={7} fill={i === 3 ? C.key : C.cyan} style={{filter: `drop-shadow(0 0 ${i === 3 ? 10 + 20 * glow : 6}px ${i === 3 ? C.key : C.cyan})`}} />
              <text x={x + 190} y={y - 24} textAnchor="middle" fill={i === 3 ? C.key : C.white} fontFamily={F.sans} fontWeight={900} fontSize={i === 3 ? 64 : 52}>{s.lb}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 260, top: 160, width: 640}}>
        <div style={{fontFamily: F.sans, fontSize: 32, color: C.gray, opacity: lin(t, L(77), L(77) + 0.4)}}>3週間続いたら、足してみる</div>
        {adds.map(([lb, w]) => {
          const k = lin(t, K(77, w), K(77, w) + 0.4);
          return <div key={lb} style={{marginTop: 14, fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}><span style={{color: C.key, marginRight: 14}}>＋</span>{hl(lb)}</div>;
        })}
      </div>
      <Label t={t} at={K(78, '顔つき')} x={1000} w={880} y={560} size={44} color={C.white} serif>顔つきも空気感も</Label>
      <Label t={t} at={K(78, '別人')} x={1000} w={880} y={630} size={64} color={C.key} serif>別人のように変わる</Label>
    </AbsoluteFill>
  );
};

// C7-22 変えられないもの（顔の造形・実年齢）／今夜から変えられるもの（炎症・0.2秒の臭い・コンディション）
export const C7CanChange: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(82) - 0.3, L(82) + 0.3);
  const lock = (w: string, n: number) => lin(t, K(n, w), K(n, w) + 0.5);
  const cans: [string, string][] = [['体の中の炎症', '炎症'], ['0.2秒の臭い', '0.2秒'], ['明日からのコンディション', 'コンディション']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <div style={{position: 'absolute', left: 140, top: 150, width: 640, fontFamily: F.sans, fontSize: 32, color: C.gray, letterSpacing: 3, opacity: lin(t, o + 0.2, o + 0.6)}}>変えられないもの</div>
        {[['顔の造形', 79, '造形'], ['実年齢', 80, '実年齢']].map(([lb, n, w], i) => {
          const k = lock(w as string, n as number);
          return (
            <div key={lb as string} style={{position: 'absolute', left: 140, top: 220 + i * 200, width: 600, height: 160, borderRadius: 16, border: `2px solid ${C.line}`, background: 'rgba(14,12,20,0.6)', display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px', boxSizing: 'border-box', opacity: k * (1 - lin(t, L(81), L(81) + 1) * 0.5)}}>
              <svg width={70} height={80}><rect x={8} y={34} width={54} height={40} rx={6} fill="none" stroke={C.gray} strokeWidth={4} /><path d="M18 34V22a17 17 0 0 1 34 0v12" fill="none" stroke={C.gray} strokeWidth={4} /></svg>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 46, color: C.gray}}>{lb as string}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 900, top: 150, width: 880, fontFamily: F.sans, fontSize: 32, color: C.key, letterSpacing: 3, opacity: lin(t, L(81), L(81) + 0.5)}}>今夜この瞬間から、変えられるもの</div>
        {cans.map(([lb, w], i) => {
          const k = lin(t, K(81, w), K(81, w) + 0.5);
          return (
            <div key={lb} style={{position: 'absolute', left: 900, top: 220 + i * 160, width: 860, height: 130, borderRadius: 16, border: `2px solid ${C.key}`, background: 'rgba(255,122,46,0.08)', display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', boxSizing: 'border-box', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, boxShadow: `0 0 ${24 * k}px rgba(255,122,46,0.25)`}}>
              <svg width={70} height={80}><rect x={8} y={34} width={54} height={40} rx={6} fill="none" stroke={C.key} strokeWidth={4} /><path d={`M18 34V22a17 17 0 0 1 34 0${k > 0.5 ? 'v-8' : 'v12'}`} fill="none" stroke={C.key} strokeWidth={4} /></svg>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.white, whiteSpace: 'nowrap'}}>{hl(lb)}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <Label t={t} at={L(82)} y={300} size={60} color={C.white} serif>40代からでも、50代からでも</Label>
        <Telop t={t} at={K(82, '遅すぎる')} mode="slide" text="遅すぎることは、絶対にない" y={440} size={96} color={C.key} />
      </div>
    </AbsoluteFill>
  );
};

// C7-23 結び：今夜スマホをリビングへ、30分早くベッドへ → 数週間後、鏡の顔つきと女性の反応が変わる
export const C7Finale: React.FC<P> = ({o}) => {
  const t = useT(o);
  const ph = lin(t, K(83, 'リビング'), K(83, 'リビング') + 1.4);
  const bed = lin(t, K(83, 'ベッド'), K(83, 'ベッド') + 1);
  const p2 = lin(t, L(84) - 0.4, L(84) + 0.4);
  const mir = lin(t, K(84, '鏡'), K(84, '鏡') + 1);
  const she = lin(t, K(84, '女性'), K(84, '女性') + 1.2);
  const fin = lin(t, K(84, 'きっと'), E(84));
  return (
    <AbsoluteFill>
      <Cam t={t} o={o} dur={14} amt={0.06}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(83)} y={110} size={44} serif>まずは、今夜</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <rect x={300} y={260} width={560} height={420} rx={16} fill="none" stroke={C.gray} strokeWidth={3} opacity={lin(t, L(83), L(83) + 0.6)} />
            <rect x={1060} y={260} width={560} height={420} rx={16} fill={`rgba(3,5,11,${0.6 * bed})`} stroke={C.cyan} strokeWidth={3} opacity={lin(t, L(83), L(83) + 0.6)} />
            <text x={580} y={720} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={32}>リビング</text>
            <text x={1340} y={720} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={700} fontSize={32}>寝室</text>
            <g transform={`translate(${1200 - 620 * ph},${430})`} opacity={lin(t, L(83) + 0.3, L(83) + 0.8)}>
              <rect x={-36} y={-64} width={72} height={128} rx={12} fill="rgba(255,122,46,0.15)" stroke={C.key} strokeWidth={4} />
            </g>
            <g opacity={lin(t, K(83, 'ベッド') - 0.4, K(83, 'ベッド'))}>
              <path d="M1130 560h420v60h-420zM1150 520h110v40h-110z" fill="none" stroke={C.cyan} strokeWidth={4} />
              <path d="M1500 340a30 30 0 1 0 18 46 24 24 0 1 1-18-46z" fill={C.cyan} opacity={bed} />
            </g>
          </svg>
          <div style={{position: 'absolute', left: 1060, top: 290, width: 400, opacity: bed}}>
            <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white}}>いつもより </span>
            <CountUp to={30} at={K(83, '30分') - o} dur={1} suffix="分早く" size={80} color={C.key} />
          </div>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Label t={t} at={L(84)} y={100} size={36} color={C.gray}>数週間後</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={mir}>
              <ellipse cx={640} cy={510} rx={220} ry={260} fill="rgba(255,217,138,0.05)" stroke={C.cyan} strokeWidth={5} style={{filter: `drop-shadow(0 0 ${10 + 20 * fin}px ${C.cyan})`}} />
              <path d="M560 320l60-30M590 360l40-20" stroke={C.white} strokeWidth={3} opacity={0.4} />
              <Silhouette x={640} y={350} h={300} color={C.cyan} glow={0.5 + 0.5 * fin} />
            </g>
            <SheFace x={1300} y={500} s={0.9} smile={she} glow={she} draw={lin(t, K(84, '女性') - 0.6, K(84, '女性') + 0.4)} />
          </svg>
          <Label t={t} at={K(84, '鏡')} x={340} w={600} y={790} size={38} color={C.white}>鏡に映る自分の顔つき</Label>
          <Label t={t} at={K(84, '女性')} x={1000} w={600} y={790} size={38} color={C.white}>目の前の女性の反応</Label>
        </div>
      </Cam>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 160, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 60, color: C.key, opacity: fin * p2, letterSpacing: 4 + 26 * (1 - fin), textShadow: '0 0 30px rgba(255,122,46,0.5)', whiteSpace: 'nowrap'}}>変わっていることに、驚く</div>
    </AbsoluteFill>
  );
};

export const CH7_SCENES: Record<string, React.FC<P>> = {
  C7Title, C7Recap, C7SchedMap, C7Morning, C7Noon, C7EveningA, C7EveningB, C7Sleep, C7Perfect, C7Week, C7Recovery,
  C7FuelIntro, C7Temptation, C7Chimp, C7Britain, C7Switch, C7Smile, C7Change, C7Life, C7NotAll, C7Tonight, C7Stairs, C7CanChange, C7Finale,
};
