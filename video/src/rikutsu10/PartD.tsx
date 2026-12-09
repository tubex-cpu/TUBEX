// 恋と欲の化学 rikutsu-010 パートD（作成中の仮置き。サブエージェントが中身を書く）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts, Line, Sub} from './Kit10';
export type Body10DProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu10D: React.FC<Body10DProps> = () => {
  useFonts();
  return <AbsoluteFill style={{background: '#000'}} />;
};
