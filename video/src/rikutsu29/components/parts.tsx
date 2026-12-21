// このチャンネル用の決まった部品（指示書の9種）。毎回使い回す。
import React from 'react';
import {C, F, HORMONE} from '../theme';
import {Icon, lin, useIn, useSec} from './core';

// 1. HormoneBadge：物質ごとに色と形を固定したバッジ
export const HormoneBadge: React.FC<{name: keyof typeof HORMONE | string; at?: number; x?: number; y?: number}> = ({name, at = 0, x = 0, y = 0}) => {
  const k = useIn(at);
  const h = HORMONE[name] ?? {color: C.gray, shape: 'circle', role: ''};
  const shape = {
    circle: <circle cx={40} cy={40} r={30} />,
    hex: <polygon points="40,8 68,24 68,56 40,72 12,56 12,24" />,
    diamond: <polygon points="40,6 74,40 40,74 6,40" />,
    pill: <rect x={6} y={22} width={68} height={36} rx={18} />,
  }[h.shape];
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 18, opacity: k, transform: `translateX(${(1 - k) * -20}px)`}}>
      <svg width={80} height={80} style={{filter: `drop-shadow(0 0 10px ${h.color})`}}>
        <g fill="none" stroke={h.color} strokeWidth={4}>{shape}</g>
      </svg>
      <div>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: h.color}}>{name}</div>
        <div style={{fontFamily: F.sans, fontSize: 26, color: C.gray}}>{h.role}</div>
      </div>
    </div>
  );
};

// 2. BrainMap：脳を横から見た図。話に出てくる部位だけが光る
const REGION: Record<string, [number, number, number]> = {
  前頭前野: [250, 230, 70], 前頭葉: [270, 240, 90], 扁桃体: [470, 400, 26], 海馬: [520, 410, 34], 視床下部: [440, 370, 22],
};
export const BrainMap: React.FC<{lit: {name: string; at: number}[]; x?: number; y?: number; scale?: number}> = ({lit, x = 0, y = 0, scale = 1}) => {
  const t = useSec();
  const draw = lin(t, 0, 1.6);
  return (
    <svg width={900 * scale} height={620 * scale} viewBox="0 0 900 620" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <path d="M180 360c-30-120 60-240 220-260 120-16 260 20 330 110 60 76 50 180-20 230-40 30-90 30-120 60-30 30-70 60-130 50-40-7-60-40-100-44-80-8-160-40-180-146z" fill="none" stroke={C.cyan} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={0.85} />
      <path d="M560 470c10 40 0 80-20 110M300 200c40 30 90 30 130 10M420 140c10 50 50 80 110 80M600 250c-40 20-60 60-50 100" fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.35 * draw} />
      {lit.map((r) => {
        const p = REGION[r.name];
        if (!p) return null;
        const k = lin(t, r.at, r.at + 0.8);
        const pulse = 0.8 + 0.2 * Math.sin(t * 3);
        return (
          <g key={r.name} opacity={k}>
            <circle cx={p[0]} cy={p[1]} r={p[2] * pulse} fill={C.roseSoft} stroke={C.rose} strokeWidth={3} style={{filter: `drop-shadow(0 0 14px ${C.rose})`}} />
            <line x1={p[0]} y1={p[1]} x2={p[0] + 120} y2={p[1] + 140} stroke={C.rose} strokeWidth={2} />
            <text x={p[0] + 128} y={p[1] + 154} fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>{r.name}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 3. StudyCard：誰が・何人を対象に・何がわかったかを3行で
export const StudyCard: React.FC<{who: string; target: string; found: string; at?: number; x?: number; y?: number; w?: number; rowAt?: number[]; size?: number}> = ({who, target, found, at = 0, x = 160, y = 260, w = 1600, rowAt, size = 42}) => {
  const rows: [string, string][] = [['誰が', who], ['対象', target], ['わかったこと', found]];
  const k0 = useIn(at);
  const t = useSec();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: '40px 56px', border: `2px solid ${C.cyan}`, borderRadius: 18, background: 'rgba(14,12,20,0.72)', opacity: k0, boxShadow: `0 0 40px rgba(255,217,138,0.15)`}}>
      {rows.map(([h, v], i) => {
        const r0 = rowAt?.[i] ?? at + 0.5 + i * 0.9;
        const k = lin(t, r0, r0 + 0.7);
        return (
          <div key={h} style={{display: 'flex', gap: 40, alignItems: 'baseline', margin: '14px 0', opacity: k, transform: `translateX(${(1 - k) * 16}px)`}}>
            <div style={{width: 240, fontFamily: F.sans, fontSize: 30, color: C.cyan, letterSpacing: 2}}>{h}</div>
            <div style={{flex: 1, fontFamily: F.sans, fontWeight: 700, fontSize: size, color: C.white, lineHeight: 1.4}}>{v}</div>
          </div>
        );
      })}
    </div>
  );
};

// 4. DataChart：ナレーションに合わせて伸びる棒グラフと、カウントアップする数字
export const CountUp: React.FC<{to: number; at: number; dur?: number; decimals?: number; prefix?: string; suffix?: string; size?: number; color?: string}> = ({to, at, dur = 1.4, decimals = 0, prefix = '', suffix = '', size = 200, color = C.white}) => {
  const t = useSec();
  const u = lin(t, at, at + dur);
  const e = 1 - Math.pow(1 - u, 3);
  const v = (to * e).toFixed(decimals);
  return (
    <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: size, color, fontVariantNumeric: 'tabular-nums', letterSpacing: -2}}>
      {prefix}{v}<span style={{fontSize: size * 0.42, marginLeft: 8, fontWeight: 700}}>{suffix}</span>
    </span>
  );
};
export const DataChart: React.FC<{bars: {label: string; value: number; display: string; color?: string; at: number}[]; max: number; x?: number; y?: number; w?: number; h?: number}> = ({bars, max, x = 360, y = 220, w = 1200, h = 560}) => {
  const t = useSec();
  const bw = Math.min(220, (w - 80) / bars.length - 60);
  return (
    <svg width={w} height={h + 120} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <line x1={0} y1={h} x2={w} y2={h} stroke={C.gray} strokeWidth={2} opacity={0.6} />
      {bars.map((b, i) => {
        const u = lin(t, b.at, b.at + 1.4);
        const e = 1 - Math.pow(1 - u, 3);
        const bh = (b.value / max) * (h - 60) * e;
        const cx = 60 + i * ((w - 120) / Math.max(bars.length - 1, 1)) - (bars.length === 1 ? -w / 2 + 60 : 0);
        const col = b.color ?? C.cyan;
        return (
          <g key={b.label} opacity={lin(t, b.at - 0.2, b.at + 0.2)}>
            <rect x={cx - bw / 2} y={h - bh} width={bw} height={bh} fill={col} opacity={0.85} rx={6} style={{filter: `drop-shadow(0 0 12px ${col})`}} />
            <text x={cx} y={h - bh - 24} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={56}>{e > 0.05 ? b.display : ''}</text>
            <text x={cx} y={h + 56} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={34}>{b.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 5. MythVsFact：思い込みに×が付き、事実・正解に切り替わる
export const MythVsFact: React.FC<{myths: string[]; fact?: React.ReactNode; at: number; crossAt: number[]; factAt?: number; icons?: string[]; appearAt?: number[]}> = ({myths, fact, at, crossAt, factAt, icons, appearAt}) => {
  const t = useSec();
  const n = myths.length;
  const factK = factAt !== undefined ? lin(t, factAt, factAt + 0.9) : 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 46}}>
      <div style={{display: 'flex', gap: 48, opacity: 1 - factK * 0.55, transform: `translateY(${-factK * 30}px) scale(${1 - factK * 0.12})`}}>
        {myths.map((m, i) => {
          const a0 = appearAt?.[i] ?? at + i * 0.5;
          const k = lin(t, a0, a0 + 0.7);
          const x = lin(t, crossAt[i] ?? 999, (crossAt[i] ?? 999) + 0.5);
          return (
            <div key={m} style={{position: 'relative', width: n >= 3 ? 480 : 560, height: icons ? 300 : 180, border: `2px solid ${x > 0 ? C.rose : C.line}`, borderRadius: 16, background: 'rgba(14,12,20,0.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
              {icons && <Icon name={icons[i]} size={120} color={x > 0 ? C.rose : C.gray} draw={k} />}
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: n >= 3 ? 36 : 40, color: x > 0 ? C.gray : C.white, textAlign: 'center', padding: '0 16px', whiteSpace: 'nowrap'}}>{m}</div>
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
                <path d="M12 12L88 88M88 12L12 88" stroke={C.rose} strokeWidth={2.2} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} vectorEffect="non-scaling-stroke" style={{filter: `drop-shadow(0 0 6px ${C.rose})`}} />
              </svg>
            </div>
          );
        })}
      </div>
      {fact && (
        <div style={{opacity: factK, transform: `translateY(${(1 - factK) * 24}px)`, padding: '30px 64px', border: `2px solid ${C.cyan}`, borderRadius: 18, background: 'rgba(255,217,138,0.08)', boxShadow: `0 0 40px rgba(255,217,138,${0.25 * factK})`}}>
          {fact}
        </div>
      )}
    </div>
  );
};

// 6. ChapterTitle：章の始まりの、問いを立てる見出し
export const ChapterTitle: React.FC<{no: string; title: string; at?: number}> = ({no, title, at = 0}) => {
  const t = useSec();
  const k = useIn(at);
  const ln = lin(t, at + 0.3, at + 1.5);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26}}>
      <div style={{fontFamily: F.sans, fontSize: 32, letterSpacing: 10, color: C.cyan, opacity: k}}>{no}</div>
      <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 76, color: C.white, letterSpacing: 4, opacity: k, transform: `translateY(${(1 - k) * 16}px)`, textAlign: 'center', lineHeight: 1.4}}>{title}</div>
      <div style={{width: 680 * ln, height: 2, background: `linear-gradient(90deg, transparent, ${C.cyan}, transparent)`}} />
    </div>
  );
};

// 7. SelfCheckCard：セルフチェック（全6回）。項目が1つずつ光り、右上に「10秒チェック」
export const SelfCheckCard: React.FC<{no: number; title: string; items: string[]; at: number; itemAt: number[]; verdict?: string; verdictAt?: number}> = ({no, title, items, at, itemAt, verdict, verdictAt}) => {
  const t = useSec();
  const k = useIn(at);
  return (
    <div style={{position: 'absolute', left: 260, top: 170, width: 1400, padding: '48px 64px', borderRadius: 22, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.8)', opacity: k, boxShadow: '0 0 50px rgba(255,59,85,0.15)'}}>
      <div style={{position: 'absolute', right: 40, top: -22, padding: '6px 22px', background: C.rose, borderRadius: 30, fontFamily: F.sans, fontWeight: 900, fontSize: 26, color: C.white}}>10秒チェック</div>
      <div style={{fontFamily: F.sans, fontSize: 28, color: C.rose, letterSpacing: 4}}>SELF CHECK {String(no).padStart(2, '0')}</div>
      <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 56, color: C.white, margin: '10px 0 30px'}}>{title}</div>
      {items.map((it, i) => {
        const on = lin(t, itemAt[i], itemAt[i] + 0.5);
        return (
          <div key={it} style={{display: 'flex', alignItems: 'center', gap: 26, margin: '18px 0', opacity: 0.35 + 0.65 * on}}>
            <svg width={48} height={48}>
              <rect x={4} y={4} width={40} height={40} rx={8} fill="none" stroke={on > 0.5 ? C.rose : C.gray} strokeWidth={3} />
              <path d="M12 25l8 8 16-18" fill="none" stroke={C.rose} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on} />
            </svg>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 42, color: C.white}}>{it}</div>
          </div>
        );
      })}
      {verdict && <div style={{marginTop: 26, fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.rose, opacity: lin(t, verdictAt ?? 999, (verdictAt ?? 999) + 0.6)}}>{verdict}</div>}
    </div>
  );
};

// 8. ProtocolList：手順・ルールを番号付きのステップか、タイムラインで見せる
export const ProtocolList: React.FC<{steps: {label: string; sub?: string; at: number; icon?: string; accent?: boolean}[]; mode?: 'steps' | 'timeline'; y?: number}> = ({steps, mode = 'steps', y = 230}) => {
  const t = useSec();
  if (mode === 'timeline') {
    const w = 1400, x0 = 260;
    const first = steps[0]?.at ?? 0, last = steps[steps.length - 1]?.at ?? 0;
    const ln = lin(t, first - 0.6, last + 0.4);
    return (
      <svg width={1920} height={700} style={{position: 'absolute', left: 0, top: y, overflow: 'visible'}}>
        <line x1={x0} y1={260} x2={x0 + w * ln} y2={260} stroke={C.cyan} strokeWidth={3} style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}} />
        {steps.map((s, i) => {
          const cx = x0 + (w / (steps.length - 1)) * i;
          const k = lin(t, s.at, s.at + 0.6);
          const col = s.accent ? C.rose : C.cyan;
          const up = i % 2 === 0;
          return (
            <g key={s.label} opacity={k}>
              <circle cx={cx} cy={260} r={14 + 4 * k} fill={C.bg0} stroke={col} strokeWidth={4} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
              <line x1={cx} y1={up ? 240 : 280} x2={cx} y2={up ? 150 : 370} stroke={col} strokeWidth={2} opacity={0.7} />
              <text x={cx} y={up ? 120 : 420} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={38}>{s.label}</text>
              {s.sub && <text x={cx} y={up ? 74 : 466} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontSize={28}>{s.sub}</text>}
            </g>
          );
        })}
      </svg>
    );
  }
  return (
    <div style={{position: 'absolute', left: 240, top: y, width: 1440, display: 'flex', flexDirection: 'column', gap: 22}}>
      {steps.map((s, i) => {
        const k = lin(t, s.at, s.at + 0.6);
        return (
          <div key={s.label} style={{display: 'flex', alignItems: 'center', gap: 30, opacity: k, transform: `translateX(${(1 - k) * 20}px)`}}>
            <div style={{width: 72, height: 72, borderRadius: 36, border: `3px solid ${s.accent ? C.rose : C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: C.white}}>{i + 1}</div>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.white}}>{s.label}</div>
            {s.sub && <div style={{fontFamily: F.sans, fontSize: 30, color: C.gray}}>{s.sub}</div>}
          </div>
        );
      })}
    </div>
  );
};

// 9. BodyScanMap：線と光の人体シルエット。注目する部位だけを光らせる
export const Silhouette: React.FC<{x: number; y: number; h?: number; color?: string; glow?: number; dim?: number; draw?: number}> = ({x, y, h = 560, color = C.cyan, glow = 0.6, dim = 0, draw = 1}) => {
  const s = h / 560;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={1 - dim * 0.65}>
      <path d="M0 0c-38 0-62 30-62 70s26 76 62 76 62-36 62-76S38 0 0 0zM-30 150c-6 14-8 24-8 34-70 14-122 48-138 120l-20 256M30 150c6 14 8 24 8 34 70 14 122 48 138 120l20 256M-38 184c18 14 58 14 76 0" fill="none" stroke={color} strokeWidth={4 / s} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 ${14 * glow}px ${color})`}} />
    </g>
  );
};
export const BodyScanMap: React.FC<{points: {x: number; y: number; label?: string; at: number; color?: string}[]; children?: React.ReactNode}> = ({points, children}) => {
  const t = useSec();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {children}
      {points.map((p, i) => {
        const k = lin(t, p.at, p.at + 0.7);
        const col = p.color ?? C.rose;
        const pulse = 1 + 0.15 * Math.sin(t * 3 + i);
        return (
          <g key={i} opacity={k}>
            <circle cx={p.x} cy={p.y} r={18 * pulse} fill="none" stroke={col} strokeWidth={3} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
            <circle cx={p.x} cy={p.y} r={5} fill={col} />
            {p.label && (
              <>
                <line x1={p.x + 20} y1={p.y} x2={p.x + 120 * k} y2={p.y} stroke={col} strokeWidth={2} />
                <text x={p.x + 132} y={p.y + 12} fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>{p.label}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};
