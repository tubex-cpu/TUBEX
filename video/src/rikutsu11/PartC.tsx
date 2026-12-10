// 恋と欲の化学 rikutsu-011 パートC（作成中の仮置き。サブエージェントが中身を書く）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts, Line, Sub} from '../rikutsu10/Kit10';

export type Body11CProps = {duration: number; lines: Line[]; subs: Sub[]};

export const Rikutsu11C: React.FC<Body11CProps> = () => {
  useFonts();
  return <AbsoluteFill style={{background: '#000'}} />;
};
