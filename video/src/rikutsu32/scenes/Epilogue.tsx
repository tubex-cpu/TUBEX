import React from 'react';
import type {Scene} from '../Chapter32';
import {P, useT} from '../core';
import {Svg, Town} from '../set';
const A: React.FC<P> = ({o}) => { const t = useT(o); return <Svg><Town t={t} /></Svg>; };
import {FIXED} from './Fixed';
export const SCENES: Scene[] = [{from: 'chap', comp: A}, {from: '5012', comp: FIXED.End, fixed: true}];
