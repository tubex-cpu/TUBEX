import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter32';
import {Dim32, P, TEL32, Telop32, useT} from '../core';
import {Cafe, Cake, Chicken, Mug, Person, Phone, Room, Svg, Town, Tree} from '../set';
const A: React.FC<P> = ({o}) => { const t = useT(o), n = Math.floor(t / 3), fx = TEL32[Math.min(9, n)]; return <AbsoluteFill><Svg>{n % 3 === 0 ? <Town t={t} /> : n % 3 === 1 ? <Room t={t} who={n % 2 ? 'w' : 'm'}><Cake x={700} y={800} /><Chicken x={1250} y={800} /></Room> : <Cafe t={t}><Mug x={900} y={760} t={t} /></Cafe>}<Tree t={t} x={1450} y={820} /><Person t={t} who="m" x={500} y={600} s={0.8} /><Phone x={1550} y={300} s={0.5} /></Svg><Dim32 t={t} a={n * 3 + 1.2} b={n * 3 + 3} k={0.5} /><Telop32 t={t} at={n * 3 + 0.3} until={n * 3 + 3} fx={fx} rows={[[['クリスマスの夜', true]], [['まだ間に合います', false]]]} /></AbsoluteFill>; };
export const SCENES: Scene[] = [{from: 'chap', comp: A}];
