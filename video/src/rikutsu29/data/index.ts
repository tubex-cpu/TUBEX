import {chapter00} from './chapter00';
import type {ChapterSpec, Timeline} from './types';
import tl0 from '../../../../episodes/rikutsu-029-body-science/video/part0_timeline.json';

export const CHAPTERS: {spec: ChapterSpec; tl: Timeline}[] = [{spec: chapter00, tl: tl0 as unknown as Timeline}];
export * from './types';
