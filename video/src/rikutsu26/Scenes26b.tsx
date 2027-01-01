// rikutsu-026 の追加の図解（社長 2026-12-19 の確認）
// ・chat  ：LINE の画面。返信を半日遅らせる（時計が回る）／デートの日と翌日のそっけない返信を並べる
// ・games ：画面の明るさ MAX で重いゲームを裏で何個も起動し、バッテリーが真っ赤になるスマホ
// ・dopa  ：ドーパミンの化学式（構造式と分子式 C8H11NO2）
import React from 'react';
import * as THREE from 'three';
import {cl, ramp, out3} from '../rikutsu10/Kit10';
import {V, mix, SANS_C, SERIF_C, canvasTex, TextBoard, Halo, Floor, Dust} from './Open26';

type C = {t: number; at: (spec: string) => number; a: number; b: number; u: number};
const SANS = '"Noto Sans CJK JP", sans-serif';

// ---------------------------------------------------------------- LINE
export type ChatMsg = {s: string; side: 'L' | 'R'; time?: string; at?: string; read?: boolean};
export type ChatPanel = {title?: string; x?: number; name?: string; msgs: ChatMsg[]; clock?: {from: number; to: number; at: string; dur?: number; label?: string}; tag?: string; tagCol?: string};

const bubbleTex = (m: ChatMsg) => canvasTex(`bb2|${m.side}|${m.s}|${m.time}|${m.read ? 1 : 0}`, 900, 170, (g) => {
  g.font = `700 64px ${SANS}`;
  const tw = Math.min(640, g.measureText(m.s).width);
  const bw = tw + 60, bh = 128, y = 21;
  const x = m.side === 'R' ? 900 - 24 - bw : 24 + 100;
  if (m.side === 'L') { // 相手のアイコン
    g.fillStyle = '#c9d3e6'; g.beginPath(); g.arc(66, y + 64, 42, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#8796b4'; g.beginPath(); g.arc(66, y + 50, 16, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(66, y + 96, 27, Math.PI, 0); g.fill();
  }
  g.fillStyle = m.side === 'R' ? '#8de055' : '#ffffff';
  g.beginPath(); g.roundRect(x, y, bw, bh, 44); g.fill();
  g.fillStyle = '#1a1a1a'; g.textBaseline = 'middle';
  g.fillText(m.s, x + 30, y + bh / 2 + 3, 640);
  g.font = `700 32px ${SANS}`; g.fillStyle = '#ffffff';
  const meta = [m.side === 'R' && m.read ? '既読' : '', m.time ?? ''].filter(Boolean);
  meta.forEach((s, k) => {
    const mx = m.side === 'R' ? x - 14 : x + bw + 14;
    g.textAlign = m.side === 'R' ? 'right' : 'left';
    g.fillText(s, mx, y + bh - 14 - (meta.length - 1 - k) * 34);
  });
  g.textAlign = 'left';
});

const screenTex = (name: string) => canvasTex(`chatscr2|${name}`, 600, 834, (g) => {
  g.fillStyle = '#8cabd8'; g.fillRect(0, 0, 600, 834);
  g.fillStyle = '#273246'; g.fillRect(0, 0, 600, 150);
  g.fillStyle = '#ffffff'; g.font = `700 44px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(name, 300, 96);
  g.font = `700 40px ${SANS}`; g.textAlign = 'left'; g.fillText('‹', 30, 96);
  g.fillStyle = '#f4f6fa'; g.fillRect(0, 744, 600, 90);
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(90, 758, 420, 60, 30); g.fill();
});

const ClockFace: React.FC<{p: THREE.Vector3; hour: number; s?: number; label?: string; o?: number}> = ({p, hour, s = 1, label, o = 1}) => {
  const face = canvasTex('clockface', 512, 512, (g) => {
    g.fillStyle = '#f6f1e6'; g.beginPath(); g.arc(256, 256, 240, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#2a2a2a'; g.lineWidth = 14; g.stroke();
    g.fillStyle = '#2a2a2a'; g.font = `800 60px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let k = 1; k <= 12; k++) { const an = (k / 12) * Math.PI * 2; g.fillText(String(k), 256 + Math.sin(an) * 182, 256 - Math.cos(an) * 182); }
  });
  const hA = -(hour / 12) * Math.PI * 2, mA = -((hour % 1) * Math.PI * 2);
  return (
    <group position={p} scale={s}>
      <mesh><circleGeometry args={[1, 64]} /><meshBasicMaterial map={face} transparent opacity={o} toneMapped={false} /></mesh>
      <mesh position={[Math.sin(-hA) * 0.25, Math.cos(-hA) * 0.25, 0.02]} rotation={[0, 0, hA]}><planeGeometry args={[0.07, 0.5]} /><meshBasicMaterial color="#1a1a1a" transparent opacity={o} /></mesh>
      <mesh position={[Math.sin(-mA) * 0.36, Math.cos(-mA) * 0.36, 0.03]} rotation={[0, 0, mA]}><planeGeometry args={[0.04, 0.72]} /><meshBasicMaterial color="#d83a2a" transparent opacity={o} /></mesh>
      {label && <TextBoard s={label} o={{size: 100, font: SANS_C, col: '#ffffff', glow: '#3a9aff'}} p={V(0, -1.4, 0)} hgt={0.6} op={o} />}
    </group>
  );
};

export const ChatScene: React.FC<{c: C; panels: ChatPanel[]; word?: {s: string; at: string}}> = ({c, panels, word}) => {
  const {t} = c;
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 2, 6]} intensity={30} distance={16} color="#cfe4ff" />
      <Floor c={V(0, -2.7, 0)} pool={0.6} />
      <Dust t={t} c={V(0, 0, -3)} n={260} spread={[16, 8, 6]} col="#8fd0ff" size={0.04} o={0.5} seed={11} />
      {panels.map((P, pi) => {
        const x0 = P.x ?? 0;
        const inA = c.a + pi * 0.5;
        const up = out3(ramp(t, inA, inA + 0.6));
        let slot = 0;
        return (
          <group key={pi} position={[x0, 0.2 - (1 - up) * 1.5, 0]} rotation={[0.02, (x0 === 0 ? -0.08 : -x0 * 0.04), 0]}>
            <mesh position={[0, 0, -0.08]}><boxGeometry args={[2.5, 3.4, 0.14]} /><meshStandardMaterial color="#0b0c10" roughness={0.2} metalness={0.8} transparent opacity={up} /></mesh>
            <mesh><planeGeometry args={[2.3, 3.2]} /><meshBasicMaterial map={screenTex(P.name ?? '彼女')} transparent opacity={up} toneMapped={false} /></mesh>
            {P.msgs.map((m, k) => {
              const at = m.at ? c.at(m.at) : inA + 0.3 + k * 0.25;
              const q = out3(ramp(t, at, at + 0.3));
              if (q <= 0.01) return null;
              const y = 0.95 - slot++ * 0.52;
              return <mesh key={k} position={[0, y - (1 - q) * 0.15, 0.01]} scale={[1, 1, 1]}><planeGeometry args={[2.3, 0.434]} /><meshBasicMaterial map={bubbleTex(m)} transparent opacity={q * up} toneMapped={false} depthWrite={false} /></mesh>;
            })}
            {P.title && <TextBoard s={P.title} o={{size: 100, font: SANS_C, col: '#ffffff', glow: P.tagCol ?? '#3a9aff'}} p={V(0, 2.12, 0)} hgt={0.6} op={up} />}
          </group>
        );
      })}
      {panels.map((P, pi) => {
        if (!P.clock) return null;
        const K = P.clock;
        const a = c.at(K.at), d = K.dur ?? 1.4;
        const u = ramp(t, a, a + d);
        const hr = mix(K.from, K.to < K.from ? K.to + 12 : K.to, out3(u));
        const o = ramp(t, a - 0.3, a);
        const hours = Math.round((K.to < K.from ? K.to + 12 : K.to) - K.from) * (K.to < K.from ? 1 : 1);
        return (
          <group key={`k${pi}`}>
            <ClockFace p={V((P.x ?? 0) + 2.3, 0.75, 0.6)} hour={hr % 12} s={0.85} o={o} label={`${hr >= 24 ? '翌朝 ' : ''}${Math.floor(hr % 24)}:${String(Math.floor((hr % 1) * 60)).padStart(2, '0')}`} />
            <TextBoard s={u >= 1 ? (K.label ?? `${hours}時間後に返信`) : `${Math.round(hr - K.from)}時間経過…`} o={{size: 90, font: SANS_C, col: '#ffd28a', glow: '#ff8a3a'}} p={V((P.x ?? 0) + 2.3, 1.95, 0.6)} hgt={0.4} op={o} />
            <Halo p={V((P.x ?? 0) + 2.3, 0.6, 0.5)} col="#8fd0ff" r={1.0} o={0.25 * o} />
          </group>
        );
      })}
      {panels.length > 1 && (() => {
        const o = ramp(t, c.a + 0.4, c.a + 0.9);
        return <TextBoard s="→" o={{size: 120, font: SANS_C, col: '#ff6a4a', glow: '#ff3a2a'}} p={V((panels[0].x! + panels[1].x!) / 2, 0.3, 0.3)} hgt={1.2} op={o} />;
      })()}
      {word && (() => {
        const a = c.at(word.at);
        return <TextBoard s={word.s} o={{size: 110, font: SERIF_C, grad: ['#eaf6ff', '#8fd0ff'], glow: '#3a9aff'}} p={V(0, 2.62, 0.2)} hgt={0.6} op={ramp(t, a - 0.1, a + 0.4)} maxW={8.5} />;
      })()}
    </>
  );
};

// ---------------------------------------------------------------- ゲームを裏で何個も起動したスマホ
const GAMES = ['RPG', 'レース', 'パズル', 'シューティング', 'アクション', 'カード'];
const GCOL = ['#7a4cff', '#ff5a3a', '#2ac0a0', '#ffb020', '#ff3a8a', '#3a8aff'];
const gameTex = (k: number) => canvasTex(`game|${k}`, 420, 640, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, GCOL[k]); gr.addColorStop(1, '#101018');
  g.fillStyle = gr; g.beginPath(); g.roundRect(0, 0, 420, 640, 40); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.92)'; g.font = `800 54px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(GAMES[k], 210, 90, 380);
  // コントローラー
  g.fillStyle = '#f4f4f8'; g.beginPath(); g.roundRect(90, 250, 240, 120, 60); g.fill();
  g.fillStyle = '#20222a'; g.fillRect(130, 300, 50, 16); g.fillRect(147, 283, 16, 50);
  g.beginPath(); g.arc(262, 292, 12, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(290, 320, 12, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = `700 40px ${SANS}`; g.fillText('起動中', 210, 500);
});
const batteryTex = (lv: number) => canvasTex(`gbat|${Math.round(lv * 20)}`, 400, 200, (g) => {
  const col = lv > 0.5 ? '#7dffb0' : lv > 0.2 ? '#ffc861' : '#ff3a4a';
  g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.beginPath(); g.roundRect(20, 40, 300, 120, 24); g.stroke();
  g.fillStyle = '#ffffff'; g.fillRect(326, 80, 28, 40);
  g.fillStyle = col; g.beginPath(); g.roundRect(36, 56, Math.max(10, 268 * lv), 88, 12); g.fill();
});

export const GamesScene: React.FC<{c: C; at: string; dur?: number; word?: {s: string; at: string}}> = ({c, at, dur = 6, word}) => {
  const {t} = c;
  const a = c.at(at);
  const u = ramp(t, a, a + dur);
  const nOpen = Math.min(GAMES.length, Math.floor(ramp(t, c.a + 0.3, a + dur * 0.6) * GAMES.length + 0.999));
  const lv = 1 - 0.95 * u;
  const heat = ramp(u, 0.5, 1);
  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 1, 5]} intensity={40} distance={14} color="#ffffff" />
      <pointLight position={[0, 0.5, 1.5]} intensity={30 * heat} distance={6} color="#ff3a2a" />
      <Floor c={V(0, -2.7, 0)} pool={0.6} />
      {/* 裏で起動しているゲーム（後ろに次々と重なる） */}
      {GAMES.map((_, k) => {
        const on = k < nOpen ? out3(ramp(t, c.a + 0.3 + k * (dur * 0.6 / GAMES.length), c.a + 0.6 + k * (dur * 0.6 / GAMES.length))) : 0;
        if (on <= 0.01) return null;
        const side = k % 2 ? 1 : -1, row = Math.floor(k / 2);
        return (
          <group key={k} position={[side * (1.9 + row * 0.75) * on, 0.4 + (row - 1) * 0.5, -0.6 - row * 0.5]} rotation={[0, -side * 0.35, side * 0.06]}>
            <mesh><planeGeometry args={[1.5, 2.28]} /><meshBasicMaterial map={gameTex(k)} transparent opacity={0.95 * on} toneMapped={false} /></mesh>
          </group>
        );
      })}
      {/* 本体 */}
      <group position={[0, 0.3, 0.4]} rotation={[0.05, Math.sin(t * 0.5) * 0.15, 0]}>
        <mesh position={[0, 0, -0.08]}><boxGeometry args={[2.0, 4.0, 0.14]} /><meshStandardMaterial color="#0b0c10" roughness={0.2} metalness={0.8} emissive="#ff2a1a" emissiveIntensity={0.25 * heat} /></mesh>
        <mesh><planeGeometry args={[1.84, 3.8]} /><meshBasicMaterial color="#fffbe8" toneMapped={false} /></mesh>
        <TextBoard s="☀ 明るさ MAX" o={{size: 80, font: SANS_C, col: '#4a3000'}} p={V(0, 1.45, 0.02)} hgt={0.3} />
        <mesh position={[0, 1.12, 0.02]}><planeGeometry args={[1.5, 0.08]} /><meshBasicMaterial color="#ffb020" toneMapped={false} /></mesh>
        <mesh position={[0, 0.35, 0.03]}><planeGeometry args={[1.1, 0.55]} /><meshBasicMaterial map={batteryTex(lv)} transparent toneMapped={false} /></mesh>
        <TextBoard s={`${Math.max(5, Math.round(lv * 100))}%`} o={{size: 110, font: SANS_C, col: lv > 0.2 ? '#222' : '#e0202a'}} p={V(0, -0.35, 0.03)} hgt={0.5} />
        <TextBoard s={`裏で起動中のゲーム ${nOpen}個`} o={{size: 70, font: SANS_C, col: '#333'}} p={V(0, -1.1, 0.03)} hgt={0.22} />
      </group>
      {/* 熱 */}
      {heat > 0.01 && Array.from({length: 10}, (_, k) => {
        const ph = (t * 0.9 + k / 10) % 1;
        return <mesh key={k} position={[-0.8 + (k % 5) * 0.4, 2.4 + ph * 1.4, 0.4]}><planeGeometry args={[0.05, 0.4]} /><meshBasicMaterial color="#ff6a3a" transparent opacity={0.5 * heat * Math.sin(Math.PI * ph)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>;
      })}
      {word && (() => {
        const wa = c.at(word.at);
        return <TextBoard s={word.s} o={{size: 110, font: SERIF_C, grad: ['#fff0e8', '#ff5a4a'], glow: '#ff2a1a'}} p={V(0, 3.4, 1.0)} hgt={0.55} op={ramp(t, wa - 0.1, wa + 0.4)} maxW={8} />;
      })()}
    </>
  );
};

// ---------------------------------------------------------------- ドーパミンの化学式
// 構造式：ベンゼン環の 3・4 位に OH（カテコール）、1 位に CH2-CH2-NH2。分子式 C8H11NO2
export const DopaScene: React.FC<{c: C; word?: {s: string; at: string}; q?: string}> = ({c, word, q}) => {
  const {t} = c;
  const r = 1.0;
  const ring = Array.from({length: 6}, (_, k) => { const an = Math.PI / 2 - k * Math.PI / 3; return V(Math.cos(an) * r, Math.sin(an) * r, 0); });
  // 頂点: 0=上, 1=右上, 2=右下, 3=下, 4=左下, 5=左上
  const ca = ring[1].clone().add(V(0.87, 0.5, 0));
  const cb = ca.clone().add(V(0.87, -0.5, 0));
  const n = cb.clone().add(V(0.87, 0.5, 0));
  const o1 = ring[5].clone().add(V(-0.87, 0.5, 0));
  const o2 = ring[4].clone().add(V(-0.87, -0.5, 0));
  const bonds: [THREE.Vector3, THREE.Vector3, number][] = [];
  for (let k = 0; k < 6; k++) bonds.push([ring[k], ring[(k + 1) % 6], k]);
  bonds.push([ring[1], ca, 6], [ca, cb, 7], [cb, n, 8], [ring[5], o1, 9], [ring[4], o2, 10]);
  const grow = (k: number) => ramp(t, c.a + 0.2 + k * 0.08, c.a + 0.5 + k * 0.08);
  const Bond: React.FC<{p: THREE.Vector3; q2: THREE.Vector3; g: number; inner?: boolean}> = ({p, q2, g, inner}) => {
    let A = p.clone(), B = q2.clone();
    if (inner) { const m = V(0, 0, 0); A = A.lerp(m, 0.18); B = B.lerp(m, 0.18); const d = B.clone().sub(A); A.add(d.clone().multiplyScalar(0.15)); B.sub(d.clone().multiplyScalar(0.15)); }
    const d = B.clone().sub(A); const len = d.length() * g;
    const mid = A.clone().add(d.clone().normalize().multiplyScalar(len / 2));
    const ang = Math.atan2(d.y, d.x);
    if (len < 0.01) return null;
    return <mesh position={mid} rotation={[0, 0, ang - Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, len, 10]} /><meshBasicMaterial color={inner ? '#ffd28a' : '#fff1d6'} toneMapped={false} /></mesh>;
  };
  const lab = (s: string, p: THREE.Vector3, k: number, col = '#ff8a6a') => <TextBoard s={s} o={{size: 100, font: SANS_C, col, glow: col}} p={p} hgt={0.55} op={grow(k)} />;
  const rotY = Math.sin(t * 0.4) * 0.35;
  return (
    <>
      <ambientLight intensity={0.3} />
      <Floor c={V(0, -1.2, 0)} pool={0.5} />
      <Dust t={t} c={V(0, 1, -3)} n={380} spread={[18, 8, 8]} col="#ffb347" size={0.05} o={0.6} seed={21} />
      <group position={[0, 2.45, 0]} rotation={[0.1, rotY, 0]} scale={0.9}>
        {bonds.map(([p, q2, k]) => <Bond key={k} p={p} q2={q2} g={grow(k)} />)}
        {[0, 2, 4].map((k) => <Bond key={`i${k}`} p={ring[k]} q2={ring[(k + 1) % 6]} g={grow(k + 0.5)} inner />)}
        {lab('NH₂', n.clone().add(V(0.5, 0.05, 0)), 8, '#8fd0ff')}
        {lab('HO', o1.clone().add(V(-0.45, 0.05, 0)), 9)}
        {lab('HO', o2.clone().add(V(-0.45, -0.05, 0)), 10)}
        <Halo p={V(0, 0, -0.2)} col="#ffb347" r={1.6} o={0.35} />
      </group>
      <TextBoard s="ドーパミン（C₈H₁₁NO₂）" o={{size: 110, font: SERIF_C, grad: ['#fff3d6', '#ffb347'], glow: '#ff8a3a'}} p={V(0, 0.85, 0.3)} hgt={0.6} op={ramp(t, c.a + 0.6, c.a + 1.1)} maxW={7.5} />
      {q && <TextBoard s={q} o={{size: 90, font: SANS_C, col: '#ffd6c0'}} p={V(0, 3.95, 0)} hgt={0.45} op={ramp(t, c.a + 1.0, c.a + 1.5) * (word ? 1 - ramp(t, c.at(word.at) - 0.3, c.at(word.at)) : 1)} maxW={7.5} />}
      {word && (() => {
        const a = c.at(word.at);
        return <TextBoard s={word.s} o={{size: 110, font: SERIF_C, grad: ['#fff3d6', '#ffb347'], glow: '#ff8a3a'}} p={V(0, 3.95, 0.3)} hgt={0.6} op={ramp(t, a - 0.1, a + 0.4)} maxW={7.5} />;
      })()}
    </>
  );
};

// ---------------------------------------------------------------- バッテリーを削る項目の並び（battery の左に出す）
export const DrainItems: React.FC<{c: C; items: {s: string; at: string}[]; x?: number}> = ({c, items, x = -3.1}) => {
  const {t} = c;
  return (
    <>
      {items.map((it, i) => {
        const a = c.at(it.at);
        const q = out3(ramp(t, a - 0.15, a + 0.35));
        const y = 3.15 - i * 0.68;
        return (
          <group key={i} position={[x - (1 - q) * 1.2, y, 0.2]}>
            <mesh position={[0.1, 0, -0.02]}><planeGeometry args={[4.6, 0.6]} /><meshBasicMaterial color="#1a1d26" transparent opacity={0.8 * q} /></mesh>
            <mesh position={[-2.18, 0, 0]}><planeGeometry args={[0.06, 0.6]} /><meshBasicMaterial color="#ff5a4a" transparent opacity={q} toneMapped={false} /></mesh>
            <TextBoard s={`${i + 1}  ${it.s}`} o={{size: 90, font: SANS_C, col: '#f4f0ea'}} p={V(0.1, 0, 0)} hgt={0.46} op={q} maxW={4.3} />
            <TextBoard s="−" o={{size: 90, font: SANS_C, col: '#ff5a4a'}} p={V(2.75, 0, 0)} hgt={0.5} op={q * (1 - ramp(t, a + 0.6, a + 1.2))} />
          </group>
        );
      })}
    </>
  );
};
void cl;
