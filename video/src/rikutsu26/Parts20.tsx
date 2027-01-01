// rikutsu-020 全編の各区間（冒頭 O・第1〜4章・結び E）。時間割は narration.py、場面は film/ch*.py が書き出す JSON。
import React from 'react';
import {Body26Props} from './Open26';
import {Film26, FilmDef} from './Film26';
import tlO from '../../../episodes/rikutsu-020-compatibility/video/partO_timeline.json';
import fdO from '../../../episodes/rikutsu-020-compatibility/video/film/chO.json';
import tl1 from '../../../episodes/rikutsu-020-compatibility/video/part1_timeline.json';
import fd1 from '../../../episodes/rikutsu-020-compatibility/video/film/ch1.json';
import tl2 from '../../../episodes/rikutsu-020-compatibility/video/part2_timeline.json';
import fd2 from '../../../episodes/rikutsu-020-compatibility/video/film/ch2.json';
import tl3 from '../../../episodes/rikutsu-020-compatibility/video/part3_timeline.json';
import fd3 from '../../../episodes/rikutsu-020-compatibility/video/film/ch3.json';
import tl4 from '../../../episodes/rikutsu-020-compatibility/video/part4_timeline.json';
import fd4 from '../../../episodes/rikutsu-020-compatibility/video/film/ch4.json';
import tlE from '../../../episodes/rikutsu-020-compatibility/video/partE_timeline.json';
import fdE from '../../../episodes/rikutsu-020-compatibility/video/film/chE.json';

const mk = (fd: unknown) => (p: Body26Props) => <Film26 {...p} def={fd as FilmDef} />;
export const PARTS20: {id: string; tl: Body26Props; C: React.FC<Body26Props>}[] = [
  {id: 'Rikutsu20O', tl: tlO as Body26Props, C: mk(fdO)},
  {id: 'Rikutsu20C1', tl: tl1 as Body26Props, C: mk(fd1)},
  {id: 'Rikutsu20C2', tl: tl2 as Body26Props, C: mk(fd2)},
  {id: 'Rikutsu20C3', tl: tl3 as Body26Props, C: mk(fd3)},
  {id: 'Rikutsu20C4', tl: tl4 as Body26Props, C: mk(fd4)},
  {id: 'Rikutsu20E', tl: tlE as Body26Props, C: mk(fdE)},
];
