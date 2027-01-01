// 案内役の棒人間のデザイン確認用（社長に見せる3つのポーズ：立ち・話す・説明する）
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts, LabBackground, SANS, C} from '../rikutsu10/Kit10';
import {Flasky} from './Kit19';

export const Rikutsu19Chara: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / 30;
  const amp = Math.max(0, Math.sin(t * 9)) * 0.8;
  return (
    <AbsoluteFill style={{background: '#070a14'}}>
      <LabBackground t={t} warm={0.25} />
      <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <Flasky t={t} x={420} y={860} s={1.6} id="a" />
        <Flasky t={t + 1} x={960} y={860} s={1.6} id="b" amp={amp} />
        <Flasky t={t + 2} x={1500} y={860} s={1.6} id="c" amp={amp * 0.6} gesture={1} wave={1} />
      </svg>
      {['立ち', '話す（声で頭が光る）', '説明する'].map((s, i) => (
        <div key={s} style={{position: 'absolute', left: 420 + i * 540, top: 930, transform: 'translateX(-50%)', fontFamily: SANS, fontSize: 36, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap'}}>{s}</div>
      ))}
    </AbsoluteFill>
  );
};
