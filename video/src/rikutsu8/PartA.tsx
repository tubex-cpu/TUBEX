// 仮置き（rikutsu-008 パートA）。制作担当が置き換える。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Line, Sub} from '../rikutsu/Intro';
export type Body8AProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu8A: React.FC<Body8AProps> = () => <AbsoluteFill style={{background: '#000'}} />;
