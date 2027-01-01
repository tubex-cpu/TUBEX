import type {ChapterSpec, Timeline} from './types';
import {chapter00} from './chapter00';
import {chapter01} from './chapter01';
import {chapter02} from './chapter02';
import {chapter03} from './chapter03';
import {chapter04} from './chapter04';
import {chapter05} from './chapter05';
import {chapter06} from './chapter06';
import {chapter07} from './chapter07';
import tl0 from '../../../../episodes/rikutsu-029-body-science/video/part0_timeline.json';
import tl1 from '../../../../episodes/rikutsu-029-body-science/video/part1_timeline.json';
import tl2 from '../../../../episodes/rikutsu-029-body-science/video/part2_timeline.json';
import tl3 from '../../../../episodes/rikutsu-029-body-science/video/part3_timeline.json';
import tl4 from '../../../../episodes/rikutsu-029-body-science/video/part4_timeline.json';
import tl5 from '../../../../episodes/rikutsu-029-body-science/video/part5_timeline.json';
import tl6 from '../../../../episodes/rikutsu-029-body-science/video/part6_timeline.json';
import tl7 from '../../../../episodes/rikutsu-029-body-science/video/part7_timeline.json';
export const CHAPTERS: {spec: ChapterSpec; tl: Timeline}[] = [
  {spec: chapter00, tl: tl0 as unknown as Timeline},
  {spec: chapter01, tl: tl1 as unknown as Timeline},
  {spec: chapter02, tl: tl2 as unknown as Timeline},
  {spec: chapter03, tl: tl3 as unknown as Timeline},
  {spec: chapter04, tl: tl4 as unknown as Timeline},
  {spec: chapter05, tl: tl5 as unknown as Timeline},
  {spec: chapter06, tl: tl6 as unknown as Timeline},
  {spec: chapter07, tl: tl7 as unknown as Timeline},
];
export * from './types';
