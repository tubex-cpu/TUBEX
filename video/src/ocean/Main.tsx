import '@fontsource/noto-sans-jp/500.css';
import '@fontsource/noto-sans-jp/700.css';
import '@fontsource/noto-sans-jp/900.css';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, CaptionBar, Placeholder, Plate, ShotProvider, Tag, Timeline} from './kit';
import {views} from './registry';

/** 実写（権利確認済み・data/assets.csv）を場面の頭に置く。区間は [from, until) のローカルフレーム。切り替えはカット。 */
const PHOTOS: Record<string, {src: string; from: number; until: number; name: string; note: string; tag: string}> = {
  s03: {src: 'photo_pillow_noaa.jpg', from: 0, until: 96, name: '枕状溶岩', note: '参考写真（別の海域の海底）', tag: '写真：NOAA Ocean Exploration'},
  s14: {src: 'photo_smoker_noaa.jpg', from: 0, until: 314, name: 'ブラックスモーカー', note: '参考写真（2016年・マリアナ海域の噴出孔）', tag: '写真：NOAA Ocean Exploration'},
  s28: {src: 'photo_jezero_nasa.jpg', from: 39, until: 258, name: 'ジェゼロ・クレーター西側の扇状の地形', note: '周回機の画像（色は鉱物の違いを示す合成）', tag: '画像：NASA/JPL-Caltech/MSSS/JHU-APL'},
};

const ShotView: React.FC<{timeline: Timeline; index: number}> = ({timeline, index}) => {
  const frame = useCurrentFrame(); // local to the Sequence
  const shot = timeline.shots[index];
  const View = views[shot.view] ?? Placeholder;
  const ph = PHOTOS[shot.id];
  return (
    <ShotProvider shot={shot} frame={frame}>
      {/* 完全な静止を避ける、一方向だけのごく遅い寄り（最大4%・反復なし） */}
      <AbsoluteFill style={{transform: `scale(${1 + Math.min(0.04, frame * 0.00003)})`, transformOrigin: '50% 50%'}}>
        <View />
        {ph && frame >= ph.from && frame < ph.until ? (
          <AbsoluteFill style={{background: '#030912'}}>
            <Backdrop src={ph.src} p={(frame - ph.from) / (ph.until - ph.from)} zoom={0.04} />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(to top, rgba(3,9,18,0.82), rgba(3,9,18,0))'}} />
            <Plate name={ph.name} note={ph.note} />
            <Tag text={ph.tag} />
          </AbsoluteFill>
        ) : null}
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
