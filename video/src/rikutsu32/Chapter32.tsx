// 章ごとの Composition（k＝0 序章、1〜4 パート、5 終章）。場面は音声の行の開始秒ちょうどに始まる
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {Bg32, Chap32, P, Subtitles32, TLS} from './core';
import {FIXED} from './scenes/Fixed';
import * as C0 from './scenes/Prologue';
import * as C1 from './scenes/Part1';
import * as C2 from './scenes/Part2';
import * as C3 from './scenes/Part3';
import * as C4 from './scenes/Part4';
import * as C5 from './scenes/Epilogue';

export type Scene = {from: string; comp: React.FC<P>; in?: 'fade' | 'slide' | 'wipe'; fixed?: boolean};
const LABELS = ['クリスマス当日の誘い方', '第1章　平日のクリスマスが一番のチャンス', '第2章　丁寧すぎる誘い方が重い理由', '第3章　2行の誘い方 3パターン', '第4章　年明けに逆転する', 'エンディング'];
const FPS = 30, T = 14;
const SC: Scene[][] = [
  [...C0.SCENES, {from: 'title', comp: FIXED.Title, fixed: true}],
  C1.SCENES, C2.SCENES, C3.SCENES, C4.SCENES, C5.SCENES,
];
export const frames32 = (k: number) => Math.ceil(TLS[k].duration * FPS);
export const KEYS32 = [0, 1, 2, 3, 4, 5];
export const Chapter32: React.FC<{k: number}> = ({k}) => {
  const tl = TLS[k], sc = SC[k], total = frames32(k);
  const fr = sc.map((s, i) => { if (i === 0) return 0; const l = tl.lines.find((x) => x.id === s.from); if (!l) throw new Error(`032 part${k}: no line ${s.from}`); return Math.round(l.start * FPS); });
  const fi = sc.findIndex((s) => s.fixed);
  return (
    <AbsoluteFill style={{background: '#03130c'}}>
      <Bg32 />
      <TransitionSeries>
        {sc.map((s, i) => {
          const last = i === sc.length - 1, nx = sc[i + 1]?.in ?? 'fade';
          return <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={(last ? total : fr[i + 1]) - fr[i] + (last ? 0 : T)}>
              <s.comp o={fr[i] / FPS} />
            </TransitionSeries.Sequence>
            {!last && <TransitionSeries.Transition presentation={(nx === 'slide' ? slide({direction: 'from-right'}) : nx === 'wipe' ? wipe({direction: 'from-left'}) : fade()) as never} timing={linearTiming({durationInFrames: T})} />}
          </React.Fragment>;
        })}
      </TransitionSeries>
      <Chap32 label={LABELS[k]} hide={fi >= 0 ? [fr[fi] / FPS, tl.duration] : undefined} />
      <Subtitles32 subs={tl.subs} />
      <Audio src={staticFile(`episodes/rikutsu-032/part${k}.m4a`)} />
    </AbsoluteFill>
  );
};
