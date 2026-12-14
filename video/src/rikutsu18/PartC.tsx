// 恋と欲の化学 rikutsu-018 パートC（仮の土台。担当が作り込む）
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {useFonts, LabBackground, Subs, Line, Sub} from '../rikutsu10/Kit10';

export type Body18CProps = {duration: number; lines: Line[]; subs: Sub[]};

export const Rikutsu18C: React.FC<Body18CProps> = ({subs}) => {
  useFonts();
  const f = useCurrentFrame(), {fps} = useVideoConfig(), t = f / fps;
  return (
    <AbsoluteFill>
      <LabBackground t={t} warm={0.4} />
      <Subs t={t} subs={subs} />
    </AbsoluteFill>
  );
};
