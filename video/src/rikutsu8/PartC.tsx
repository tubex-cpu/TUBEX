// 仮置き（rikutsu-008 パートC）。制作担当が置き換える。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Line, Sub} from '../rikutsu/Intro';
export type Body8CProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu8C: React.FC<Body8CProps> = () => <AbsoluteFill style={{background: '#000'}} />;
