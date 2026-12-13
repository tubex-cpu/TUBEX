// 恋と欲の化学 rikutsu-012 パートC（仮置き。担当が書き換える）
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {useFonts, LabBackground, Subs, Line, Sub} from '../rikutsu10/Kit10';

export type Body12CProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu12C: React.FC<Body12CProps> = ({subs}) => {
  useFonts();
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <AbsoluteFill style={{background: '#03050b'}}>
      <LabBackground t={t} warm={0} />
      <Subs t={t} subs={subs} />
    </AbsoluteFill>
  );
};
