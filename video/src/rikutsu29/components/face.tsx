// 線と光で描く顔（正面）と、女性のシルエット。第1章以降で顔のサインを示すときに使う
import React from 'react';
import {C, F} from '../theme';
import {lin} from './core';

// 顔の中の部位の位置（顔の座標：幅400×高さ540）
export const FACE_PT: Record<string, [number, number]> = {
  まぶた: [145, 206], 白目: [255, 222], クマ: [145, 250], 口角: [238, 352], 顔色: [292, 290],
  あごと首: [200, 470], 唇: [200, 352], 額: [200, 112], 目元: [262, 236], 口元: [168, 372], 首: [200, 520],
};

// droop：0＝健康、1＝炎症（まぶたが下がり、口角が下がり、顔色がくすむ）
export const LineFace: React.FC<{x: number; y: number; scale?: number; droop?: number; draw?: number; color?: string; marks?: {part: string; at: number; label?: string; side?: 'l' | 'r'}[]; t: number; dim?: number}> = ({x, y, scale = 1, droop = 0, draw = 1, color = C.cyan, marks = [], t, dim = 0}) => {
  const lid = 4 + droop * 12; // 上まぶたの下がり
  const corner = droop * 12; // 口角の下がり
  const col = color;
  const st = {fill: 'none', stroke: col, strokeWidth: 3.5 / scale, strokeLinecap: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  const eye = (cx: number) => (
    <g>
      <path d={`M${cx - 36} 222c16-22 56-22 72 0c-16 18-56 18-72 0z`} {...st} />
      <circle cx={cx} cy={222} r={11} fill={col} opacity={0.8 * draw} />
      <path d={`M${cx - 38} ${222 - 6 + lid}c18-${20 - lid} 58-${20 - lid} 76 0`} {...st} strokeWidth={5 / scale} />
      <path d={`M${cx - 30} 182c18-8 42-8 60 0`} {...st} opacity={0.7} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={1 - dim * 0.6}>
      <path d="M200 40c-90 0-150 70-150 180 0 120 70 230 150 230s150-110 150-230C350 110 290 40 200 40z" {...st} style={{filter: `drop-shadow(0 0 ${10 * (1 - droop * 0.6)}px ${col})`}} />
      <path d="M130 432c10 40 20 70 22 108M270 432c-10 40-20 70-22 108" {...st} opacity={0.8} />
      {eye(145)}
      {eye(255)}
      <path d="M200 236c-6 40-18 64-18 76 0 10 10 14 18 14s18-4 18-14" {...st} opacity={0.8} />
      <path d={`M160 ${344 + corner}c20 ${8 - corner} 60 ${8 - corner} 80 0`} {...st} strokeWidth={4.5 / scale} />
      {droop > 0 && <ellipse cx={200} cy={260} rx={128} ry={150} fill={`rgba(148,120,90,${0.12 * droop})`} />}
      {marks.map((m, i) => {
        const p = FACE_PT[m.part];
        if (!p) return null;
        const k = lin(t, m.at, m.at + 0.6);
        const side = m.side ?? (p[0] < 200 ? 'l' : 'r');
        const lx = side === 'l' ? -40 : 440;
        const pulse = 1 + 0.15 * Math.sin(t * 3 + i);
        return (
          <g key={m.part + i} opacity={k}>
            <circle cx={p[0]} cy={p[1]} r={22 * pulse} fill={C.roseSoft} stroke={C.rose} strokeWidth={3 / scale} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
            {m.label && (
              <>
                <line x1={p[0]} y1={p[1]} x2={p[0] + (lx - p[0]) * k} y2={p[1]} stroke={C.rose} strokeWidth={2 / scale} />
                <text x={lx + (side === 'l' ? -12 : 12)} y={p[1] + 12} textAnchor={side === 'l' ? 'end' : 'start'} fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34 / scale}>{m.label}</text>
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

// 女性のシルエット（肩までの髪の線で男性と見分ける）
export const FemaleSil: React.FC<{x: number; y: number; h?: number; color?: string; glow?: number; draw?: number}> = ({x, y, h = 520, color = C.rose, glow = 0.6, draw = 1}) => {
  const s = h / 560;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0 6c-36 0-58 28-58 66 0 30 14 58 36 70M0 6c36 0 58 28 58 66 0 30-14 58-36 70M-58 72c-8 50-4 90 12 108M58 72c8 50 4 90-12 108M-26 150c-4 12-6 22-6 32-62 16-108 50-122 116l-20 258M26 150c4 12 6 22 6 32 62 16 108 50 122 116l20 258M-34 182c16 14 52 14 68 0" fill="none" stroke={color} strokeWidth={4 / s} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 ${14 * glow}px ${color})`}} />
    </g>
  );
};
