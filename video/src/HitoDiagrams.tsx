// ヒト図鑑の図解（社長指示 2026-11-30「画面の変化が少なすぎて退屈／アニメーションや図解をかなり増やして」）。
// script.json の scene.diagram で指定する。どれも自作 SVG／CSS（外部素材なし）。
import React from 'react';
import {interpolate, spring} from 'remotion';
import {Diagram} from './types';

const C = {gold: '#ffcf4a', red: '#e0464e', navy: '#4f7fe0', ink: '#ffffff', sub: '#c8d0e6', grey: '#5a6380', green: '#4cc38a'};
const sideColor = (s?: string) => (s === 'left' ? C.red : s === 'right' ? C.navy : s === 'good' ? C.green : s === 'gold' ? C.gold : C.grey);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const shadow = '0 4px 0 rgba(0,0,0,0.5), 0 0 18px rgba(0,0,0,0.6)';

// 横棒の比較。値は伸びるアニメーション、数字はカウントアップ
const Bars: React.FC<{d: Extract<Diagram, {type: 'bars'}>; t: number; fps: number}> = ({d, t, fps}) => {
  const max = d.max ?? Math.max(...d.items.map((i) => i.value)) * 1.1;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 38, width: 760}}>
      {d.title ? <div style={{fontSize: 40, fontWeight: 900, color: C.sub, textShadow: shadow}}>{d.title}</div> : null}
      {d.items.map((it, i) => {
        const p = spring({frame: t - 12 - i * 14, fps, config: {damping: 16, mass: 1.1}});
        const v = it.value * Math.min(1, p);
        const decimals = d.decimals ?? (d.items.some((x) => !Number.isInteger(x.value)) ? 2 : 0);
        return (
          <div key={i} style={{opacity: Math.min(1, p * 2)}}>
            <div style={{fontSize: 38, fontWeight: 900, marginBottom: 10, textShadow: shadow}}>{it.label}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{height: 62, width: `${(v / max) * 560}px`, minWidth: 8, borderRadius: 12, background: `linear-gradient(90deg, ${sideColor(it.side)}, ${sideColor(it.side)}cc)`, boxShadow: `0 0 26px ${sideColor(it.side)}88`}} />
              <div style={{fontSize: 58, fontWeight: 900, color: it.side === 'left' || it.side === 'right' ? C.ink : C.gold, textShadow: shadow, whiteSpace: 'nowrap'}}>
                {v.toFixed(decimals)}
                <span style={{fontSize: 34}}>{d.unit ?? ''}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// 人型アイコンのグリッド（例：10人中7人）
const PersonIcon: React.FC<{color: string; size: number}> = ({color, size}) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 40 64">
    <circle cx="20" cy="12" r="10" fill={color} />
    <path d="M4 62 V34 Q4 24 14 24 H26 Q36 24 36 34 V62 Z" fill={color} />
  </svg>
);
const People: React.FC<{d: Extract<Diagram, {type: 'people'}>; t: number}> = ({d, t}) => {
  const cols = d.total > 10 ? 10 : d.total;
  const size = d.total > 10 ? 52 : 70;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 14}}>
        {Array.from({length: d.total}, (_, i) => {
          const on = i < d.highlight && t > 14 + i * 5;
          const pop = on ? interpolate(t, [14 + i * 5, 22 + i * 5], [1.35, 1], clamp) : 1;
          return (
            <div key={i} style={{transform: `scale(${pop})`, opacity: interpolate(t, [i * 2, i * 2 + 8], [0, 1], clamp)}}>
              <PersonIcon color={on ? sideColor(d.color ?? 'gold') : C.grey} size={size} />
            </div>
          );
        })}
      </div>
      {d.label ? <div style={{fontSize: 44, fontWeight: 900, textShadow: shadow}}>{d.label}</div> : null}
    </div>
  );
};

// 悪循環・流れ（矢印でつながる輪）。光がぐるぐる回る
const Cycle: React.FC<{d: Extract<Diagram, {type: 'cycle'}>; t: number}> = ({d, t}) => {
  const n = d.steps.length;
  const R = 250;
  const active = Math.floor(t / 22) % n;
  return (
    <div style={{position: 'relative', width: 700, height: 640}}>
      <svg width="700" height="640" style={{position: 'absolute', inset: 0}}>
        <defs>
          <marker id="arr" markerWidth="12" markerHeight="12" refX="6" refY="6" orient="auto">
            <path d="M0,0 L12,6 L0,12 Z" fill={C.gold} />
          </marker>
        </defs>
        {d.steps.map((_, i) => {
          const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + 0.42;
          const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - 0.42;
          const p = interpolate(t, [10 + i * 12, 24 + i * 12], [0, 1], clamp);
          const am = a0 + (a1 - a0) * p;
          const x0 = 350 + R * Math.cos(a0), y0 = 320 + R * Math.sin(a0);
          const x1 = 350 + R * Math.cos(am), y1 = 320 + R * Math.sin(am);
          return p > 0.02 ? <path key={i} d={`M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`} stroke={C.gold} strokeWidth="9" fill="none" markerEnd="url(#arr)" opacity={0.9} /> : null;
        })}
      </svg>
      {d.steps.map((s, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const on = i === active && t > 10 + n * 12;
        const appear = interpolate(t, [i * 12, i * 12 + 10], [0, 1], clamp);
        return (
          <div key={i} style={{position: 'absolute', left: 350 + R * Math.cos(a), top: 320 + R * Math.sin(a), transform: `translate(-50%, -50%) scale(${(on ? 1.12 : 1) * appear})`, background: on ? C.red : 'rgba(10,16,34,0.92)', border: `4px solid ${on ? '#fff' : C.gold}`, borderRadius: 18, padding: '12px 20px', fontSize: 32, fontWeight: 900, whiteSpace: 'nowrap', boxShadow: on ? '0 0 40px rgba(224,70,78,0.8)' : '0 6px 18px rgba(0,0,0,0.5)'}}>
            {s}
          </div>
        );
      })}
      {d.center ? <div style={{position: 'absolute', left: 350, top: 320, transform: 'translate(-50%,-50%)', fontSize: 44, fontWeight: 900, color: C.gold, textShadow: shadow, whiteSpace: 'nowrap'}}>{d.center}</div> : null}
    </div>
  );
};

// 脳（横から見た図）。指定した部位が光って脈打つ。smaller/larger で縮む・ふくらむ
const REGIONS: Record<string, {cx: number; cy: number; rx: number; ry: number; name: string}> = {
  prefrontal: {cx: 150, cy: 190, rx: 70, ry: 62, name: '前頭前野'},
  amygdala: {cx: 300, cy: 285, rx: 26, ry: 18, name: '扁桃体'},
  auditory: {cx: 330, cy: 245, rx: 82, ry: 26, name: '聴覚に関わる部分'},
  language: {cx: 240, cy: 250, rx: 46, ry: 30, name: '言葉に関わる部分'},
  whole: {cx: 300, cy: 190, rx: 190, ry: 130, name: '脳全体'},
};
const Brain: React.FC<{d: Extract<Diagram, {type: 'brain'}>; t: number}> = ({d, t}) => {
  const draw = interpolate(t, [0, 30], [0, 1], clamp);
  const pulse = 0.5 + 0.5 * Math.sin(t / 6);
  const change = interpolate(t, [30, 60], [1, d.mode === 'smaller' ? 0.72 : d.mode === 'larger' ? 1.3 : 1], clamp);
  return (
    <div style={{position: 'relative', width: 780, height: 572}}>
      <svg width="780" height="572" viewBox="0 0 600 440">
        <defs>
          <radialGradient id="bg-brain" cx="45%" cy="40%" r="70%">
            <stop offset="0" stopColor="#f2b8c6" />
            <stop offset="1" stopColor="#b9708a" />
          </radialGradient>
        </defs>
        <path
          d="M110 250 C 70 210 80 120 150 90 C 190 40 280 35 330 55 C 390 40 470 70 495 130 C 545 160 545 240 500 270 C 490 320 430 340 390 325 C 360 355 300 350 280 330 C 240 345 200 330 190 305 C 150 310 115 290 110 250 Z"
          fill="url(#bg-brain)" stroke="#fff" strokeWidth="5" opacity={draw} />
        {/* しわ */}
        {['M170 140 Q 210 120 240 150', 'M260 100 Q 300 130 340 110', 'M380 120 Q 420 150 450 130', 'M200 220 Q 250 200 290 230', 'M330 190 Q 380 170 420 200', 'M430 250 Q 460 230 490 250'].map((p, i) => (
          <path key={i} d={p} stroke="#8a4a62" strokeWidth="5" fill="none" strokeLinecap="round" opacity={draw * 0.8} />
        ))}
        {/* 小脳と脳幹 */}
        <ellipse cx="440" cy="330" rx="60" ry="34" fill="#c98aa0" stroke="#fff" strokeWidth="4" opacity={draw} />
        <path d="M360 320 Q 370 380 350 420 L 390 420 Q 400 370 395 325 Z" fill="#c98aa0" stroke="#fff" strokeWidth="4" opacity={draw} />
        {(d.regions ?? []).map((r) => {
          const g = REGIONS[r];
          if (!g) return null;
          const k = change;
          return (
            <g key={r}>
              <ellipse cx={g.cx} cy={g.cy} rx={g.rx * k + 10 * pulse} ry={g.ry * k + 10 * pulse} fill={C.gold} opacity={0.18 * draw} />
              <ellipse cx={g.cx} cy={g.cy} rx={g.rx * k} ry={g.ry * k} fill={d.mode === 'larger' ? '#ff9a3c' : C.gold} opacity={0.85 * draw} stroke="#fff" strokeWidth="3" />
            </g>
          );
        })}
      </svg>
      {(d.regions ?? []).map((r, i) => {
        const g = REGIONS[r];
        if (!g) return null;
        const appear = interpolate(t, [24 + i * 8, 36 + i * 8], [0, 1], clamp);
        return (
          <div key={r} style={{position: 'absolute', left: (g.cx / 600) * 780, top: ((g.cy - g.ry) / 440) * 572 - 64, transform: 'translateX(-50%)', opacity: appear, background: 'rgba(10,16,34,0.9)', border: `3px solid ${C.gold}`, borderRadius: 12, padding: '6px 16px', fontSize: 36, fontWeight: 900, whiteSpace: 'nowrap'}}>
            {g.name}
            {d.mode === 'smaller' ? ' ↓' : d.mode === 'larger' ? ' ↑' : ''}
          </div>
        );
      })}
    </div>
  );
};

// 言葉が降ってくる（言葉の攻撃・ほめ言葉など）
const Words: React.FC<{d: Extract<Diagram, {type: 'words'}>; t: number}> = ({d, t}) => (
  <div style={{position: 'relative', width: 760, height: 560}}>
    {d.items.map((w, i) => {
      const start = 6 + i * 9;
      const y = interpolate(t, [start, start + 14], [-120, 60 + ((i * 97) % 380)], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
      const x = 40 + ((i * 211) % 560);
      const rot = ((i * 37) % 24) - 12;
      const shake = d.tone === 'attack' && t > start + 14 ? Math.sin((t + i * 7) / 2) * 3 : 0;
      return (
        <div key={i} style={{position: 'absolute', left: x + shake, top: y, transform: `rotate(${rot}deg)`, opacity: interpolate(t, [start, start + 4], [0, 1], clamp), fontSize: 54, fontWeight: 900, color: d.tone === 'attack' ? '#fff' : C.ink, background: d.tone === 'attack' ? C.red : '#2f8f6a', padding: '8px 22px', borderRadius: d.tone === 'attack' ? 6 : 40, boxShadow: '0 8px 24px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>
          {w}
        </div>
      );
    })}
  </div>
);

// 地球と点（60か国など）。点が次々に灯る
const Globe: React.FC<{d: Extract<Diagram, {type: 'globe'}>; t: number}> = ({d, t}) => {
  const rot = t * 0.8;
  const dots = Array.from({length: d.dots ?? 60}, (_, i) => {
    const lat = (((i * 53) % 140) - 70) * (Math.PI / 180);
    const lon = ((i * 137.5 + rot) % 360) * (Math.PI / 180);
    const x = Math.cos(lat) * Math.sin(lon);
    const z = Math.cos(lat) * Math.cos(lon);
    const y = Math.sin(lat);
    return {x, y, z, i};
  });
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
      <svg width="460" height="460" viewBox="-230 -230 460 460">
        <defs>
          <radialGradient id="g-globe" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#3d6fd0" />
            <stop offset="1" stopColor="#0d1b44" />
          </radialGradient>
        </defs>
        <circle r="200" fill="url(#g-globe)" stroke="#9fc0ff" strokeWidth="4" />
        {[-60, -30, 0, 30, 60].map((l) => (
          <ellipse key={l} cx="0" cy={-Math.sin((l * Math.PI) / 180) * 200} rx={Math.cos((l * Math.PI) / 180) * 200} ry={Math.cos((l * Math.PI) / 180) * 30} fill="none" stroke="#9fc0ff" strokeOpacity="0.25" strokeWidth="2" />
        ))}
        {dots.filter((p) => p.z > 0).map((p) => (
          <circle key={p.i} cx={p.x * 200} cy={-p.y * 200} r={7} fill={C.gold} opacity={t > p.i * 0.6 ? 0.95 : 0} />
        ))}
      </svg>
      {d.label ? <div style={{fontSize: 46, fontWeight: 900, textShadow: shadow}}>{d.label}</div> : null}
    </div>
  );
};

// 年齢のものさし（1→20歳）。現在の章の位置へマーカーが進む
export const Timeline: React.FC<{ages: number[]; current: number; t: number}> = ({ages, current, t}) => {
  const idx = Math.max(0, ages.indexOf(current));
  const prev = Math.max(0, idx - 1);
  const pos = interpolate(t, [4, 26], [prev, idx], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const W = 1300;
  const xOf = (k: number) => (k / Math.max(1, ages.length - 1)) * W;
  return (
    <div style={{position: 'relative', width: W, height: 120}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 54, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.25)'}} />
      <div style={{position: 'absolute', left: 0, width: xOf(pos), top: 54, height: 10, borderRadius: 5, background: C.gold, boxShadow: '0 0 20px rgba(255,207,74,0.7)'}} />
      {ages.map((a, k) => (
        <div key={a} style={{position: 'absolute', left: xOf(k), top: 0, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontSize: 34, fontWeight: 900, color: k <= pos + 0.01 ? C.gold : C.sub, textShadow: shadow, whiteSpace: 'nowrap'}}>{a}歳</div>
          <div style={{marginTop: 4, width: 26, height: 26, borderRadius: 13, background: k <= pos + 0.01 ? C.gold : '#39415c', border: '4px solid #fff'}} />
        </div>
      ))}
    </div>
  );
};

export const DiagramView: React.FC<{d: Diagram; t: number; fps: number}> = ({d, t, fps}) => {
  if (d.type === 'bars') return <Bars d={d} t={t} fps={fps} />;
  if (d.type === 'people') return <People d={d} t={t} />;
  if (d.type === 'cycle') return <Cycle d={d} t={t} />;
  if (d.type === 'brain') return <Brain d={d} t={t} />;
  if (d.type === 'words') return <Words d={d} t={t} />;
  if (d.type === 'globe') return <Globe d={d} t={t} />;
  return null;
};
