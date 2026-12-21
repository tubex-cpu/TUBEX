import type {ChapterSpec, Timeline} from './types';
import {chapter00} from './chapter00';
import {chapter01} from './chapter01';
import tl0 from '../../../../episodes/rikutsu-029-body-science/video/part0_timeline.json';
import tl1 from '../../../../episodes/rikutsu-029-body-science/video/part1_timeline.json';
export const CHAPTERS: {spec: ChapterSpec; tl: Timeline}[] = [
  {spec: chapter00, tl: tl0 as unknown as Timeline},
  {spec: chapter01, tl: tl1 as unknown as Timeline},
];
export * from './types';
