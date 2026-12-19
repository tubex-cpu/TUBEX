// rikutsu-020 全編を 022 の編集スタイル（2D）で組んだ版（2026-12-19 社長「この映像は過去の映像スタイルに一回戻して」）。場面は flat/ch*.py が書き出す JSON。
import React from 'react';
import {Flat20, FlatDef, Body20Props} from './Flat20';
import tlO from '../../../episodes/rikutsu-020-compatibility/video/partO_timeline.json';
import fdO from '../../../episodes/rikutsu-020-compatibility/video/flat/chO.json';
import tl1 from '../../../episodes/rikutsu-020-compatibility/video/part1_timeline.json';
import fd1 from '../../../episodes/rikutsu-020-compatibility/video/flat/ch1.json';
import tl2 from '../../../episodes/rikutsu-020-compatibility/video/part2_timeline.json';
import fd2 from '../../../episodes/rikutsu-020-compatibility/video/flat/ch2.json';
import tl3 from '../../../episodes/rikutsu-020-compatibility/video/part3_timeline.json';
import fd3 from '../../../episodes/rikutsu-020-compatibility/video/flat/ch3.json';
import tl4 from '../../../episodes/rikutsu-020-compatibility/video/part4_timeline.json';
import fd4 from '../../../episodes/rikutsu-020-compatibility/video/flat/ch4.json';
import tlE from '../../../episodes/rikutsu-020-compatibility/video/partE_timeline.json';
import fdE from '../../../episodes/rikutsu-020-compatibility/video/flat/chE.json';

// 強調テロップ（Tel20）の通し番号：冒頭から順に、各章の「大きな言葉の場面」と「重ねるテロップ」の数を足していく
const ORDER = [fdO, fd1, fd2, fd3, fd4, fdE] as unknown as FlatDef[];
const cnt = (d: FlatDef) => d.beats.filter((b) => b.k === 'word').length + d.tels.length;
const no0 = (fd: unknown) => ORDER.slice(0, ORDER.indexOf(fd as FlatDef)).reduce((s, d) => s + cnt(d), 0);
const mk = (fd: unknown) => (p: Body20Props) => <Flat20 {...p} def={fd as FlatDef} no0={no0(fd)} />;
export const PARTS20F: {id: string; tl: Body20Props; C: React.FC<Body20Props>}[] = [
  {id: 'Rikutsu20FO', tl: tlO as Body20Props, C: mk(fdO)},
  {id: 'Rikutsu20F1', tl: tl1 as Body20Props, C: mk(fd1)},
  {id: 'Rikutsu20F2', tl: tl2 as Body20Props, C: mk(fd2)},
  {id: 'Rikutsu20F3', tl: tl3 as Body20Props, C: mk(fd3)},
  {id: 'Rikutsu20F4', tl: tl4 as Body20Props, C: mk(fd4)},
  {id: 'Rikutsu20FE', tl: tlE as Body20Props, C: mk(fdE)},
];
