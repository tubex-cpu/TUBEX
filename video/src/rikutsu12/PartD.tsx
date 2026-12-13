// 恋と欲の化学 rikutsu-012 パートD（仮置き。担当が書き換える）
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {useFonts, LabBackground, Subs, Line, Sub} from '../rikutsu10/Kit10';

export type Body12DProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu12D: React.FC<Body12DProps> = ({subs}) => {
  useFonts();
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{background: '#03050b'}}>
      <LabBackground t={t} warm={0} />
      <Subs t={t} subs={subs} />
    </AbsoluteFill>
  );
};
