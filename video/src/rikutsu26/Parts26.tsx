// rikutsu-026 全編の各区間（序章の残り P・第1〜6章・終章 E）。時間割は narration.py、場面は film/ch*.py が書き出す JSON。
import React from 'react';
import {Body26Props} from './Open26';
import {Film26, FilmDef} from './Film26';
import tlP from '../../../episodes/rikutsu-026-beyond-cute/video/partP_timeline.json';
import fdP from '../../../episodes/rikutsu-026-beyond-cute/video/film/chP.json';
import tl1 from '../../../episodes/rikutsu-026-beyond-cute/video/part1_timeline.json';
import fd1 from '../../../episodes/rikutsu-026-beyond-cute/video/film/ch1.json';

const mk = (fd: unknown) => (p: Body26Props) => <Film26 {...p} def={fd as FilmDef} />;
export const PARTS26: {id: string; tl: Body26Props; C: React.FC<Body26Props>}[] = [
  {id: 'Rikutsu26P', tl: tlP as Body26Props, C: mk(fdP)},
  {id: 'Rikutsu26C1', tl: tl1 as Body26Props, C: mk(fd1)},
];
