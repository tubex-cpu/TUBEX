import React from 'react';
import {Body, Def, Film39} from './film';
import {recut} from './recut'; import {P0} from './P0'; import {P1} from './P1'; import {P2} from './P2'; import {P3} from './P3'; import {P4} from './P4'; import {P5} from './P5'; import {P6} from './P6'; import {P7} from './P7'; import {P8} from './P8'; import {P9} from './P9'; import {P10} from './P10'; import {P11} from './P11'; import {P12} from './P12'; import {P13} from './P13'; import {P14} from './P14'; import {P15} from './P15';
const T = (k: number) => { try { return require(`../../../episodes/rikutsu-039-secret-talk/video/part${k}_timeline.json`) as Body; } catch { return null as unknown as Body; } };   // 音声がまだない回があっても、他の動画の書き出しを止めない
export const PARTS39 = [P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13, P14, P15].map(recut).map((def: Def) => ({id: `R39P${def.k}`, tl: T(def.k), C: ((p: Body) => <Film39 {...p} def={def} />) as React.FC<any>})).filter((x) => x.tl);
