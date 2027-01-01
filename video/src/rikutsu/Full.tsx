// 恋と欲の化学 rikutsu-003「なぜ男は、浮気をしたくなるのか」全編（社長 2026-12-02「動画を全て完成させてください」）。
// 冒頭（Intro）→ 第1〜2章（Part1 の Body）→ 第3〜5章（Body2）→ 第6〜9章と締め（Body3）を順につなぐ。音は scripts で1本にまとめる。
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {RikutsuIntro, IntroProps, useFonts} from './Intro';
import {Body, BodyProps} from './Part1';
import {Body2, Body2Props} from './Part2';
import {Body3, Body3Props} from './Part3';

export type FullProps = {intro: IntroProps; p1: BodyProps; p2: Body2Props; p3: Body3Props};
export const FPS = 30;
export const fullFrames = (p: FullProps) => {
  const f = [Math.round(p.intro.duration * FPS), Math.round(p.p1.duration * FPS), Math.round(p.p2.duration * FPS), Math.ceil(p.p3.duration * FPS)];
  return {f, total: f.reduce((a, b) => a + b, 0)};
};

export const RikutsuFull: React.FC<FullProps> = (p) => {
  useFonts();
  const {f} = fullFrames(p);
  const s1 = f[0], s2 = s1 + f[1], s3 = s2 + f[2];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence durationInFrames={f[0]}>
        <RikutsuIntro {...p.intro} />
      </Sequence>
      <Sequence from={s1} durationInFrames={f[1]}>
        <Body {...p.p1} endFade={false} />
      </Sequence>
      <Sequence from={s2} durationInFrames={f[2]}>
        <Body2 {...p.p2} />
      </Sequence>
      <Sequence from={s3} durationInFrames={f[3]}>
        <Body3 {...p.p3} />
      </Sequence>
    </AbsoluteFill>
  );
};
