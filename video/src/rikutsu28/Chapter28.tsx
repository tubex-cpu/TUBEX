// 章ごとの Composition（k＝0 序章、1〜5 パート、6 終章）。場面は音声の行の開始秒ちょうどに始まる
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {ChapterLabel, LabBackground, SourceTag} from '../rikutsu29/components/core';
import {P, Subtitles28, TLS} from './core';
import {FIXED} from './scenes/Fixed';
import * as C0 from './scenes/Prologue';
import * as C1 from './scenes/Part1';
import * as C2 from './scenes/Part2';
import * as C3 from './scenes/Part3';
import * as C4 from './scenes/Part4';
import * as C5 from './scenes/Part5';
import * as C6 from './scenes/Part6';

export type Scene = {from: string; comp: React.FC<P>; source?: string; in?: 'fade' | 'slide' | 'wipe'; fixed?: boolean};
const LABELS = ['序章', 'パート1　脳内の損益計算', 'パート2　2つのフィルター', 'パート3　5つの見極め基準', 'パート4　善意の落とし穴', 'パート5　4つの逆転設計', '終章　解散後24時間'];
const FPS = 30, T = 14;
const SC: Scene[][] = [
  [...C0.SCENES, {from: 'title', comp: FIXED.Title, fixed: true}],
  C1.SCENES, C2.SCENES, C3.SCENES, C4.SCENES, C5.SCENES, C6.SCENES,
];
export const frames28 = (k: number) => Math.ceil(TLS[k].duration * FPS);
export const KEYS28 = [0, 1, 2, 3, 4, 5, 6];
export const Chapter28: React.FC<{k: number}> = ({k}) => {
  const tl = TLS[k], sc = SC[k], total = frames28(k);
  const fr = sc.map((s, i) => { if (i === 0) return 0; const l = tl.lines.find((x) => x.id === s.from); if (!l) throw new Error(`028 part${k}: no line ${s.from}`); return Math.round(l.start * FPS); });
  const fi = sc.findIndex((s) => s.fixed);
  return (
    <AbsoluteFill style={{background: '#03050b'}}>
      <LabBackground />
      <TransitionSeries>
        {sc.map((s, i) => {
          const last = i === sc.length - 1, nx = sc[i + 1]?.in ?? 'fade';
          return <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={(last ? total : fr[i + 1]) - fr[i] + (last ? 0 : T)}>
              <s.comp o={fr[i] / FPS} /><SourceTag text={s.source} />
            </TransitionSeries.Sequence>
            {!last && <TransitionSeries.Transition presentation={(nx === 'slide' ? slide({direction: 'from-right'}) : nx === 'wipe' ? wipe({direction: 'from-left'}) : fade()) as never} timing={linearTiming({durationInFrames: T})} />}
          </React.Fragment>;
        })}
      </TransitionSeries>
      <ChapterLabel label={LABELS[k]} hide={fi >= 0 ? [fr[fi] / FPS, tl.duration] : undefined} />
      <Subtitles28 subs={tl.subs} />
      <Audio src={staticFile(`episodes/rikutsu-028/part${k}.m4a`)} />
    </AbsoluteFill>
  );
};
