// 恋と欲の化学 rikutsu-010 パートC（作成中の仮置き。サブエージェントが中身を書く）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts, Line, Sub} from './Kit10';
export type Body10CProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu10C: React.FC<Body10CProps> = () => {
  useFonts();
  return <AbsoluteFill style={{background: '#000'}} />;
};
