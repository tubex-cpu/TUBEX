// 恋と欲の化学 rikutsu-011 パートD（作成中の仮置き。サブエージェントが中身を書く）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts, Line, Sub} from '../rikutsu10/Kit10';

export type Body11DProps = {duration: number; lines: Line[]; subs: Sub[]};

export const Rikutsu11D: React.FC<Body11DProps> = () => {
  useFonts();
  return <AbsoluteFill style={{background: '#000'}} />;
};
