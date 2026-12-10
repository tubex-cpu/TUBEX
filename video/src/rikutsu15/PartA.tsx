// 恋と欲の化学 rikutsu-015 パートA（仮置き）。担当のサブエージェントが作る。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Line, Sub, useFonts} from '../rikutsu10/Kit10';

export type Body15AProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu15A: React.FC<Body15AProps> = () => {
  useFonts();
  return <AbsoluteFill style={{background: '#000'}} />;
};
