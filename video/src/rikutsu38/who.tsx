// 038 の人の色：女性はピンク、地雷女は紫（社長 2026-12-28）。台帳では w＝女性、r＝地雷女 と書き、ここで色に置き換える。037 の見た目は変えない
import React from 'react';
import {FP, Fig as Fig0} from '../rikutsu37/kit';
export const PINK = '#ff5cae', VIOLET = '#8a3cf0';
export const Fig: React.FC<FP> = (a) => { const w = a.who ?? 'w'; return <Fig0 {...a} who={w === 'w' ? 'pk' : w === 'r' ? 'vi' : w} />; };
