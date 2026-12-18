// rikutsu-026 全編の各区間（序章の残り P・第1〜6章・終章 E）。時間割は narration.py、場面は film/ch*.py が書き出す JSON。
import React from 'react';
import {Body26Props} from './Open26';
import {Film26, FilmDef} from './Film26';
import tlP from '../../../episodes/rikutsu-026-beyond-cute/video/partP_timeline.json';
import fdP from '../../../episodes/rikutsu-026-beyond-cute/video/film/chP.json';
import tl1 from '../../../episodes/rikutsu-026-beyond-cute/video/part1_timeline.json';
import fd1 from '../../../episodes/rikutsu-026-beyond-cute/video/film/ch1.json';
import tl2 from '../../../episodes/rikutsu-026-beyond-cute/video/part2_timeline.json';
import fd2 from '../../../episodes/rikutsu-026-beyond-cute/video/film/ch2.json';
import tl3 from '../../../episodes/rikutsu-026-beyond-cute/video/part3_timeline.json';
import fd3 from '../../../episodes/rikutsu-026-beyond-cute/video/film/ch3.json';
import tl4 from '../../../episodes/rikutsu-026-beyond-cute/video/part4_timeline.json';
import fd4 from '../../../episodes/rikutsu-026-beyond-cute/video/film/ch4.json';
import tl5 from '../../../episodes/rikutsu-026-beyond-cute/video/part5_timeline.json';
import fd5 from '../../../episodes/rikutsu-026-beyond-cute/video/film/ch5.json';
import tl6 from '../../../episodes/rikutsu-026-beyond-cute/video/part6_timeline.json';
import fd6 from '../../../episodes/rikutsu-026-beyond-cute/video/film/ch6.json';
import tlE from '../../../episodes/rikutsu-026-beyond-cute/video/partE_timeline.json';
import fdE from '../../../episodes/rikutsu-026-beyond-cute/video/film/chE.json';

const mk = (fd: unknown) => (p: Body26Props) => <Film26 {...p} def={fd as FilmDef} />;
export const PARTS26: {id: string; tl: Body26Props; C: React.FC<Body26Props>}[] = [
  {id: 'Rikutsu26P', tl: tlP as Body26Props, C: mk(fdP)},
  {id: 'Rikutsu26C1', tl: tl1 as Body26Props, C: mk(fd1)},
  {id: 'Rikutsu26C2', tl: tl2 as Body26Props, C: mk(fd2)},
  {id: 'Rikutsu26C3', tl: tl3 as Body26Props, C: mk(fd3)},
  {id: 'Rikutsu26C4', tl: tl4 as Body26Props, C: mk(fd4)},
  {id: 'Rikutsu26C5', tl: tl5 as Body26Props, C: mk(fd5)},
  {id: 'Rikutsu26C6', tl: tl6 as Body26Props, C: mk(fd6)},
  {id: 'Rikutsu26E', tl: tlE as Body26Props, C: mk(fdE)},
];
