// 仮置き（rikutsu-008 パートD）。制作担当が置き換える。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Line, Sub} from '../rikutsu/Intro';
export type Body8DProps = {duration: number; lines: Line[]; subs: Sub[]};
export const Rikutsu8D: React.FC<Body8DProps> = () => <AbsoluteFill style={{background: '#000'}} />;
