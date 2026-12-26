// パートごとの Composition（9 パート）。場面は音声の行の開始秒ちょうどに始まる。長い章は 2〜4 パートに分けて作り、共有のときにつなぐ
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {ChapterLabel, LabBackground} from '../rikutsu29/components/core';
import {P, Subtitles33, TLS, useT} from './core';
import {Grade} from './props';
import * as S0 from './scenes/S00';
import * as S1 from './scenes/S01';
import * as S2 from './scenes/S02';
import * as S3 from './scenes/S03';
import * as S4 from './scenes/S04';
import * as S5 from './scenes/S05';
import * as S6 from './scenes/S06';
import * as S7 from './scenes/S07';
import * as S8 from './scenes/S08';

import {FIXED} from './scenes/Fixed';

export type Scene = {from: string; comp: React.FC<P>; in?: 'fade' | 'slide' | 'up' | 'wipe' | 'cut'; fixed?: boolean};
const LB = ['プロローグ', '第1章　優しさは借金に変わる', '第1章　優しさは借金に変わる', '第2章　何もしていないのに座られる男', '第3章　自分で選んだ席', '第4章　3つの判定基準', '第5章　見えない気配り 4つの技術', '第5章　見えない気配り 4つの技術', '優しい男はモテない'];
const FPS = 30, T = 14;
const SC: Scene[][] = [[...S0.SCENES, {from: 'title', comp: FIXED.Title, fixed: true}], ...[S1, S2, S3, S4, S5, S6, S7].map((x) => x.SCENES), [...S8.SCENES, {from: 'end0', comp: FIXED.End, fixed: true}]];
export const frames33w = (k: number) => Math.ceil(TLS[k].duration * FPS);
export const KEYS33w = SC.map((_, i) => i);
const Over: React.FC = () => <Grade t={useT(0)} />;
export const Chapter33w: React.FC<{k: number}> = ({k}) => {
  const tl = TLS[k], sc = SC[k], total = frames33w(k);
  const fr = sc.map((s, i) => { if (i === 0) return 0; const l = tl.lines.find((x) => x.id === s.from); if (!l) throw new Error(`033w part${k}: no line ${s.from}`); return Math.round(l.start * FPS); });
  const fi = sc.findIndex((s) => s.fixed);
  return (
    <AbsoluteFill style={{background: '#03050b'}}>
      <LabBackground />
      <TransitionSeries>
        {sc.map((s, i) => {
          const last = i === sc.length - 1, nx = sc[i + 1]?.in ?? 'fade', d = nx === 'cut' ? 1 : T, len = (last ? total : fr[i + 1]) - fr[i];
          return <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={len + (last ? 0 : d)}><s.comp o={fr[i] / FPS} /></TransitionSeries.Sequence>
            {!last && <TransitionSeries.Transition presentation={(nx === 'slide' ? slide({direction: 'from-right'}) : nx === 'up' ? slide({direction: 'from-bottom'}) : nx === 'wipe' ? wipe({direction: 'from-left'}) : fade()) as never} timing={linearTiming({durationInFrames: d})} />}
          </React.Fragment>;
        })}
      </TransitionSeries>
      <Over />
      <ChapterLabel label={LB[k]} hide={fi >= 0 ? [fr[fi] / FPS, tl.duration] : undefined} />
      <Subtitles33 subs={tl.subs} lines={tl.lines} />
      <Audio src={staticFile(`episodes/rikutsu-033w/part${k}.m4a`)} />
    </AbsoluteFill>
  );
};
