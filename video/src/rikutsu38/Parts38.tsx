import React from 'react';
import {Body, Def, Film38} from './film';
import {P0} from './P0'; import {P1} from './P1'; import {P2} from './P2'; import {P3} from './P3'; import {P4} from './P4'; import {P5} from './P5'; import {P6} from './P6'; import {P7} from './P7'; import {P8} from './P8'; import {P9} from './P9'; import {P10} from './P10'; import {P11} from './P11'; import {P12} from './P12'; import {P13} from './P13';
const T = (k: number) => require(`../../../episodes/rikutsu-038-women-to-avoid/video/part${k}_timeline.json`) as Body;
export const PARTS38 = [P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13].map((def: Def) => ({id: `R38P${def.k}`, tl: T(def.k), C: ((p: Body) => <Film38 {...p} def={def} />) as React.FC<any>}));
