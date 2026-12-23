import React from 'react';
import type {Scene} from '../Chapter32';
import {P, useT} from '../core';
import {Svg, Town} from '../set';
const A: React.FC<P> = ({o}) => { const t = useT(o); return <Svg><Town t={t} /></Svg>; };
export const SCENES: Scene[] = [{from: '0001', comp: A}];
