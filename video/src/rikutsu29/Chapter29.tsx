// 章ごとの Composition。シーンは TransitionSeries（fade / slide のみ）でつなぎ、
// 各シーンの長さ＝読み上げ区間＋重なり T にして、どのシーンも音声の開始秒ちょうどに始まるようにする。
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {CHAPTERS} from './data';
import {ChapterLabel, LabBackground, SourceTag, Subtitles} from './components/core';
import {PROLOGUE_SCENES} from './scenes/Prologue';
import {CH1_SCENES} from './scenes/Chapter1';
import {FIXED_SCENES} from './scenes/Fixed';
import {CH2_SCENES} from './scenes/Chapter2';
import {CH3_SCENES} from './scenes/Chapter3';
import {CH4_SCENES} from './scenes/Chapter4';
import {CH5_SCENES} from './scenes/Chapter5';
import {CH6_SCENES} from './scenes/Chapter6';
import {CH7_SCENES} from './scenes/Chapter7';

const FPS = 30;
const T = 18; // 場面転換の重なり（0.6秒）
const SCENES: Record<string, React.FC<{o: number}>> = {...PROLOGUE_SCENES, ...CH1_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH4_SCENES, ...CH5_SCENES, ...CH6_SCENES, ...CH7_SCENES, ...FIXED_SCENES};

export const Chapter29: React.FC<{k: number}> = ({k}) => {
  const {spec, tl} = CHAPTERS[k];
  const startOf = (id: string) => (id === '0001' ? 0 : tl.lines.find((l) => l.id === id)!.start);
  const starts = spec.scenes.map((s, i) => (i === 0 ? 0 : startOf(s.from)));
  const total = Math.ceil(tl.duration * FPS);
  const fr = starts.map((s) => Math.round(s * FPS));
  const fixedWin = spec.scenes.map((s, i) => (s.scene === 'P10Title' || s.scene === 'EndFixed' ? [starts[i], tl.duration] as [number, number] : null)).find(Boolean) ?? undefined;
  return (
    <AbsoluteFill style={{background: '#03050b'}}>
      <LabBackground />
      <TransitionSeries>
        {spec.scenes.map((s, i) => {
          const seg = (i + 1 < fr.length ? fr[i + 1] : total) - fr[i];
          const dur = seg + (i + 1 < fr.length ? T : 0);
          const Comp = SCENES[s.scene];
          const next = spec.scenes[i + 1];
          return (
            <React.Fragment key={s.id}>
              <TransitionSeries.Sequence durationInFrames={dur}>
                <Comp o={fr[i] / FPS} />
                <SourceTag text={s.source} />
              </TransitionSeries.Sequence>
              {next && (
                <TransitionSeries.Transition
                  presentation={(next.transition === 'slide' ? slide({direction: 'from-right'}) : fade()) as never}
                  timing={linearTiming({durationInFrames: T})}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
      {/* 固定のオープニング／エンディングの間は章ラベルを出さない */}
      <ChapterLabel label={spec.label} hide={fixedWin} />
      <Subtitles subs={tl.subs} />
      <Audio src={staticFile(`episodes/rikutsu-029/part${spec.key}.m4a`)} />
    </AbsoluteFill>
  );
};

export const RIKUTSU29_KEYS = CHAPTERS.map((_, i) => i);
export const rikutsu29Frames = (k: number) => Math.ceil(CHAPTERS[k].tl.duration * FPS);
