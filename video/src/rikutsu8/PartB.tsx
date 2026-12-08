// 仮置き（rikutsu-008 パートB）。制作担当が置き換える。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Line, Sub} from '../rikutsu/Intro';
export type Body8BProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu8B: React.FC<Body8BProps> = () => <AbsoluteFill style={{background: '#000'}} />;
