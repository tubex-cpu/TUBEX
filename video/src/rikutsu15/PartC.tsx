// 恋と欲の化学 rikutsu-015 パートC（仮置き）。担当のサブエージェントが作る。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Line, Sub, useFonts} from '../rikutsu10/Kit10';

export type Body15CProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu15C: React.FC<Body15CProps> = () => {
  useFonts();
  return <AbsoluteFill style={{background: '#000'}} />;
};
