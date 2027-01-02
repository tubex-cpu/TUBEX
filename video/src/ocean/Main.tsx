import '@fontsource/noto-sans-jp/500.css';
import '@fontsource/noto-sans-jp/700.css';
import '@fontsource/noto-sans-jp/900.css';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {CaptionBar, Placeholder, ShotProvider, Timeline} from './kit';
import {views} from './registry';

const ShotView: React.FC<{timeline: Timeline; index: number}> = ({timeline, index}) => {
  const frame = useCurrentFrame(); // local to the Sequence
  const shot = timeline.shots[index];
  const View = views[shot.view] ?? Placeholder;
  return (
    <ShotProvider shot={shot} frame={frame}>
      {/* 完全な静止を避ける、一方向だけのごく遅い寄り（最大4%・反復なし） */}
      <AbsoluteFill style={{transform: `scale(${1 + Math.min(0.04, frame * 0.00003)})`, transformOrigin: '50% 50%'}}>
        <View />
      </AbsoluteFill>
    </ShotProvider>
  );
};

const Captions: React.FC<{timeline: Timeline}> = ({timeline}) => {
  const frame = useCurrentFrame();
  for (const s of timeline.shots) {
    if (frame < s.startFrame || frame >= s.endFrame) continue;
    const c = s.captions.find((x) => frame >= x.startFrame && frame < x.endFrame);
    return c ? <CaptionBar text={c.text} /> : null;
  }
  return null;
};

export const OceanMain: React.FC<{timeline: Timeline; captions: boolean; audio?: boolean}> = ({timeline, captions, audio = true}) => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['500', '700', '900'].map((w) => document.fonts.load(`${w} 40px "Noto Sans JP"`, '海嶺と海溝の水を岩がはこぶ0.07ミリ？'))).then(() => document.fonts.ready).then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
  return (
    <AbsoluteFill style={{background: '#030912'}}>
      {timeline.shots.map((s, i) => (
        <Sequence key={s.id} from={s.startFrame} durationInFrames={s.endFrame - s.startFrame} name={`${s.id} ${s.view}`}>
          <ShotView timeline={timeline} index={i} />
        </Sequence>
      ))}
      {captions ? <Captions timeline={timeline} /> : null}
      {audio ? <Audio src={staticFile(timeline.audio)} /> : null}
    </AbsoluteFill>
  );
};
