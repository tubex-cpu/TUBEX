import '@fontsource/noto-sans-jp/500.css';
import '@fontsource/noto-sans-jp/900.css';
import '@fontsource/dela-gothic-one/400.css';
import React from 'react';
import {Composition, Still} from 'remotion';
import {Episode} from './Episode';
import {Thumbnail} from './Thumbnail';
import {EpisodeScript} from './types';
import {Illus, IllusProps} from './v6/Illus';
import {Telop, TelopProps} from './v6/telop';
import {CalcIntro, CalcProps} from './v6/calcIntro';
import calcTimeline from '../../pilots/moshimo-bisekibun/video/intro_timeline.json';
import {RikutsuIntro, IntroProps} from './rikutsu/Intro';
import rikutsuIntro from '../../episodes/rikutsu-003-jealousy-body-heart/video/intro_timeline.json';
import rikutsuPart1 from '../../episodes/rikutsu-003-jealousy-body-heart/video/part1_timeline.json';
import {RikutsuPart1, Part1Props, BodyProps} from './rikutsu/Part1';
import rikutsuPart2 from '../../episodes/rikutsu-003-jealousy-body-heart/video/part2_timeline.json';
import {RikutsuPart2, Body2Props} from './rikutsu/Part2';
import {RikutsuPart3, Body3Props} from './rikutsu/Part3';
import rikutsuPart3 from '../../episodes/rikutsu-003-jealousy-body-heart/video/part3_timeline.json';
import {RikutsuFull, FullProps, fullFrames} from './rikutsu/Full';
import {Rikutsu5A, BodyAProps} from './rikutsu5/PartA';
import rikutsu5A from '../../episodes/rikutsu-005-nice-guy-chemistry/video/partA_timeline.json';
import {Rikutsu5B, BodyBProps} from './rikutsu5/PartB';
import rikutsu5B from '../../episodes/rikutsu-005-nice-guy-chemistry/video/partB_timeline.json';
import {Rikutsu6A, Body6AProps} from './rikutsu6/PartA';
import rikutsu6A from '../../episodes/rikutsu-006-misread-signals/video/partA_timeline.json';
import {Rikutsu6B, Body6BProps} from './rikutsu6/PartB';
import rikutsu6B from '../../episodes/rikutsu-006-misread-signals/video/partB_timeline.json';
import {Rikutsu7A, Body7AProps} from './rikutsu7/PartA';
import rikutsu7A from '../../episodes/rikutsu-007-vague-interest/video/partA_timeline.json';
import {Rikutsu7B, Body7BProps} from './rikutsu7/PartB';
import rikutsu7B from '../../episodes/rikutsu-007-vague-interest/video/partB_timeline.json';
import {Rikutsu7C, Body7CProps} from './rikutsu7/PartC';
import rikutsu7C from '../../episodes/rikutsu-007-vague-interest/video/partC_timeline.json';
import {Rikutsu12A, Body12AProps} from './rikutsu12/PartA';
import rikutsu12A from '../../episodes/rikutsu-012-conversation/video/partA_timeline.json';
import {Rikutsu12B, Body12BProps} from './rikutsu12/PartB';
import rikutsu12B from '../../episodes/rikutsu-012-conversation/video/partB_timeline.json';
import {Rikutsu12C, Body12CProps} from './rikutsu12/PartC';
import rikutsu12C from '../../episodes/rikutsu-012-conversation/video/partC_timeline.json';
import {Rikutsu12D, Body12DProps} from './rikutsu12/PartD';
import rikutsu12D from '../../episodes/rikutsu-012-conversation/video/partD_timeline.json';
import {Rikutsu18A, Body18AProps} from './rikutsu18/PartA';
import {Rikutsu19A, Body19AProps} from './rikutsu19/PartA';
import {Rikutsu19Chara} from './rikutsu19/CharaSheet';
import rikutsu19A from '../../episodes/rikutsu-019-brain-likes/video/partA_timeline.json';
import {Rikutsu19B, Rikutsu19C, Rikutsu19D, Rikutsu19E, Rikutsu19F, Body19Props} from './rikutsu19/PartsBF';
import rikutsu19B from '../../episodes/rikutsu-019-brain-likes/video/partB_timeline.json';
import rikutsu19C from '../../episodes/rikutsu-019-brain-likes/video/partC_timeline.json';
import rikutsu19D from '../../episodes/rikutsu-019-brain-likes/video/partD_timeline.json';
import rikutsu19E from '../../episodes/rikutsu-019-brain-likes/video/partE_timeline.json';
import rikutsu19F from '../../episodes/rikutsu-019-brain-likes/video/partF_timeline.json';
import {Rikutsu21A, Rikutsu21B, Rikutsu21C, Rikutsu21D, Rikutsu21E, Rikutsu21F, Rikutsu21G, Body21Props} from './rikutsu21/Parts21';
import {Rikutsu22A, Rikutsu22B, Rikutsu22C, Rikutsu22D, Rikutsu22E, Rikutsu22F, Rikutsu22G, Body22Props} from './rikutsu22/Parts22';
import {Rikutsu22A3, Rikutsu22B3} from './rikutsu22/Open3D';
import {Rikutsu22AT, Rikutsu22BT} from './rikutsu22/Parts22';
import rikutsu22A from '../../episodes/rikutsu-022-stop-chasing/video/partA_timeline.json';
import rikutsu26O from '../../episodes/rikutsu-026-beyond-cute/video/partO_timeline.json';
import {Rikutsu26O, Body26Props} from './rikutsu26/Open26';
import {Chapter29, RIKUTSU29_KEYS, rikutsu29Frames} from './rikutsu29/Chapter29';
import {Chapter32, KEYS32, frames32} from './rikutsu32/Chapter32';
import {Chapter33w, KEYS33w, frames33w} from './rikutsu33w/Chapter33w';
import {Chapter33, KEYS33, frames33} from './rikutsu33/Chapter33';
import {Chapter28, KEYS28, frames28} from './rikutsu28/Chapter28';
import {PARTS26} from './rikutsu26/Parts26';
import {PARTS37} from './rikutsu37/Parts37';
import {PARTS38} from './rikutsu38/Parts38';
import {PARTS40} from './rikutsu40/Parts40';
import {PARTS24} from './rikutsu24/Parts24';
import {PARTS27} from './rikutsu27/Parts27';
import {PARTS39} from './rikutsu39/Parts39';
import {PARTS41} from './rikutsu41/Parts41';
import {PARTS20} from './rikutsu26/Parts20';
import {PARTS20F} from './rikutsu20/Parts20F';
import rikutsu22B from '../../episodes/rikutsu-022-stop-chasing/video/partB_timeline.json';
import rikutsu22C from '../../episodes/rikutsu-022-stop-chasing/video/partC_timeline.json';
import rikutsu22D from '../../episodes/rikutsu-022-stop-chasing/video/partD_timeline.json';
import rikutsu22E from '../../episodes/rikutsu-022-stop-chasing/video/partE_timeline.json';
import rikutsu22F from '../../episodes/rikutsu-022-stop-chasing/video/partF_timeline.json';
import rikutsu22G from '../../episodes/rikutsu-022-stop-chasing/video/partG_timeline.json';
import rikutsu21A from '../../episodes/rikutsu-021-invitation/video/partA_timeline.json';
import rikutsu21B from '../../episodes/rikutsu-021-invitation/video/partB_timeline.json';
import rikutsu21C from '../../episodes/rikutsu-021-invitation/video/partC_timeline.json';
import rikutsu21D from '../../episodes/rikutsu-021-invitation/video/partD_timeline.json';
import rikutsu21E from '../../episodes/rikutsu-021-invitation/video/partE_timeline.json';
import rikutsu21F from '../../episodes/rikutsu-021-invitation/video/partF_timeline.json';
import rikutsu21G from '../../episodes/rikutsu-021-invitation/video/partG_timeline.json';
import rikutsu18A from '../../episodes/rikutsu-018-mutual-feelings/video/partA_timeline.json';
import {Rikutsu18B, Body18BProps} from './rikutsu18/PartB';
import rikutsu18B from '../../episodes/rikutsu-018-mutual-feelings/video/partB_timeline.json';
import {Rikutsu18C, Body18CProps} from './rikutsu18/PartC';
import rikutsu18C from '../../episodes/rikutsu-018-mutual-feelings/video/partC_timeline.json';
import {Rikutsu18D, Body18DProps} from './rikutsu18/PartD';
import rikutsu18D from '../../episodes/rikutsu-018-mutual-feelings/video/partD_timeline.json';
import {Rikutsu15A, Body15AProps} from './rikutsu15/PartA';
import rikutsu15A from '../../episodes/rikutsu-015-ikeoji/video/partA_timeline.json';
import {Rikutsu15B, Body15BProps} from './rikutsu15/PartB';
import rikutsu15B from '../../episodes/rikutsu-015-ikeoji/video/partB_timeline.json';
import {Rikutsu15C, Body15CProps} from './rikutsu15/PartC';
import rikutsu15C from '../../episodes/rikutsu-015-ikeoji/video/partC_timeline.json';
import {Rikutsu15D, Body15DProps} from './rikutsu15/PartD';
import rikutsu15D from '../../episodes/rikutsu-015-ikeoji/video/partD_timeline.json';
import {Rikutsu11A, Body11AProps} from './rikutsu11/PartA';
import rikutsu11A from '../../episodes/rikutsu-011-sex-appeal/video/partA_timeline.json';
import {Rikutsu11B, Body11BProps} from './rikutsu11/PartB';
import rikutsu11B from '../../episodes/rikutsu-011-sex-appeal/video/partB_timeline.json';
import {Rikutsu11C, Body11CProps} from './rikutsu11/PartC';
import rikutsu11C from '../../episodes/rikutsu-011-sex-appeal/video/partC_timeline.json';
import {Rikutsu11D, Body11DProps} from './rikutsu11/PartD';
import rikutsu11D from '../../episodes/rikutsu-011-sex-appeal/video/partD_timeline.json';
import {Rikutsu10A, Body10AProps} from './rikutsu10/PartA';
import rikutsu10A from '../../episodes/rikutsu-010-app-long-message/video/partA_timeline.json';
import {Rikutsu10B, Body10BProps} from './rikutsu10/PartB';
import rikutsu10B from '../../episodes/rikutsu-010-app-long-message/video/partB_timeline.json';
import {Rikutsu10C, Body10CProps} from './rikutsu10/PartC';
import rikutsu10C from '../../episodes/rikutsu-010-app-long-message/video/partC_timeline.json';
import {Rikutsu10D, Body10DProps} from './rikutsu10/PartD';
import rikutsu10D from '../../episodes/rikutsu-010-app-long-message/video/partD_timeline.json';
import {Rikutsu8A, Body8AProps} from './rikutsu8/PartA';
import rikutsu8A from '../../episodes/rikutsu-008-favor-asking/video/partA_timeline.json';
import {Rikutsu8B, Body8BProps} from './rikutsu8/PartB';
import rikutsu8B from '../../episodes/rikutsu-008-favor-asking/video/partB_timeline.json';
import {Rikutsu8C, Body8CProps} from './rikutsu8/PartC';
import rikutsu8C from '../../episodes/rikutsu-008-favor-asking/video/partC_timeline.json';
import {Rikutsu8D, Body8DProps} from './rikutsu8/PartD';
import rikutsu8D from '../../episodes/rikutsu-008-favor-asking/video/partD_timeline.json';
import defaultScript from '../../episodes/001-sleep-without-brain/script.json';

const fallback = defaultScript as EpisodeScript;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Episode"
      component={Episode}
      width={1920}
      height={1080}
      fps={fallback.fps}
      durationInFrames={1}
      defaultProps={fallback}
      calculateMetadata={({props}) => ({
        fps: props.fps,
        durationInFrames: props.scenes.reduce((s, sc) => s + Math.round(sc.seconds * props.fps), 0),
      })}
    />
    {/* v6（動画の演出ルール、社長指示 2026-11-30）：自作イラストと強調テロップ。scripts/render_v6_assets.mjs が書き出す */}
    <Composition
      id="V6Illus"
      component={Illus}
      width={1920}
      height={1080}
      fps={24}
      durationInFrames={132}
      defaultProps={{id: 'n01', frames: 132} as IllusProps}
      calculateMetadata={({props}) => ({durationInFrames: props.frames})}
    />
    <Composition
      id="V6Telop"
      component={Telop}
      width={1920}
      height={700}
      fps={24}
      durationInFrames={72}
      defaultProps={{tpl: 'title', text: '巨大地震\n警戒', keyw: '警戒', num: null, icon: null, frames: 72} as TelopProps}
      calculateMetadata={({props}) => ({durationInFrames: props.frames})}
    />
    {/* 微分積分回の冒頭60秒（社長指示 2026-12-01） */}
    <Composition
      id="CalcIntro"
      component={CalcIntro}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((calcTimeline as CalcProps).duration * 30)}
      defaultProps={calcTimeline as CalcProps}
      calculateMetadata={({props}) => ({durationInFrames: Math.ceil(props.duration * 30)})}
    />
    {/* 恋と欲の化学 rikutsu-003 冒頭の試作（社長指示 2026-12-02） */}
    <Composition
      id="RikutsuIntro"
      component={RikutsuIntro}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsuIntro as IntroProps).duration * 30)}
      defaultProps={rikutsuIntro as IntroProps}
      calculateMetadata={({props}) => ({durationInFrames: Math.ceil(props.duration * 30)})}
    />
    {/* 恋と欲の化学 rikutsu-003 全編・前半約5分（冒頭〜第2章。社長指示 2026-12-02） */}
    <Composition
      id="RikutsuPart1"
      component={RikutsuPart1}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.round((rikutsuIntro as IntroProps).duration * 30) + Math.ceil((rikutsuPart1 as BodyProps).duration * 30)}
      defaultProps={{intro: rikutsuIntro as IntroProps, body: rikutsuPart1 as BodyProps} as Part1Props}
    />
    {/* 恋と欲の化学 rikutsu-003 全編・中盤（第3章〜第5章。社長指示 2026-12-02「動画を全て完成させてください」） */}
    <Composition
      id="RikutsuPart2"
      component={RikutsuPart2}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsuPart2 as Body2Props).duration * 30)}
      defaultProps={rikutsuPart2 as Body2Props}
    />
    <Composition
      id="RikutsuPart3"
      component={RikutsuPart3}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsuPart3 as Body3Props).duration * 30)}
      defaultProps={rikutsuPart3 as Body3Props}
    />
    {/* 恋と欲の化学 rikutsu-003 全編（冒頭〜第9章）。社長 2026-12-02「動画を全て完成させてください」 */}
    <Composition
      id="RikutsuFull"
      component={RikutsuFull}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={fullFrames({intro: rikutsuIntro, p1: rikutsuPart1, p2: rikutsuPart2, p3: rikutsuPart3} as unknown as FullProps).total}
      defaultProps={{intro: rikutsuIntro, p1: rikutsuPart1, p2: rikutsuPart2, p3: rikutsuPart3} as unknown as FullProps}
    />
    {/* 恋と欲の化学 rikutsu-005 前半（冒頭・タイトル・第1章〜第3章。社長 2026-12-04「これで動画制作に進んで」） */}
    <Composition
      id="Rikutsu5A"
      component={Rikutsu5A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu5A as BodyAProps).duration * 30)}
      defaultProps={rikutsu5A as BodyAProps}
    />
    {/* 恋と欲の化学 rikutsu-005 後半（第4章〜結び・エンドカード）。社長 2026-12-04「これで動画制作に進んで」（台本 v3） */}
    <Composition
      id="Rikutsu5B"
      component={Rikutsu5B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu5B as BodyBProps).duration * 30)}
      defaultProps={rikutsu5B as BodyBProps}
    />
    {/* 恋と欲の化学 rikutsu-006 前半（冒頭・タイトル・第1章〜第2章）。社長 2026-12-06「動画制作をお願いします」（台本 v4） */}
    <Composition
      id="Rikutsu6A"
      component={Rikutsu6A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu6A as Body6AProps).duration * 30)}
      defaultProps={rikutsu6A as Body6AProps}
    />
    {/* 恋と欲の化学 rikutsu-006 後半（第3章・第4章・結び・エンドカード）。社長 2026-12-06「動画制作をお願いします」（台本 v4） */}
    <Composition
      id="Rikutsu6B"
      component={Rikutsu6B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu6B as Body6BProps).duration * 30)}
      defaultProps={rikutsu6B as Body6BProps}
    />
    {/* 恋と欲の化学 rikutsu-007 パートA（冒頭・タイトル・通説の否定・第1章）。社長 2026-12-07「動画制作して」（台本 v3.1） */}
    <Composition
      id="Rikutsu7A"
      component={Rikutsu7A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu7A as Body7AProps).duration * 30)}
      defaultProps={rikutsu7A as Body7AProps}
    />
    {/* 恋と欲の化学 rikutsu-007 中盤（第2章・第3章）。社長「動画制作して」（台本 v3.1） */}
    <Composition
      id="Rikutsu7B"
      component={Rikutsu7B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu7B as Body7BProps).duration * 30)}
      defaultProps={rikutsu7B as Body7BProps}
    />
    {/* 恋と欲の化学 rikutsu-007 パートC（第4章〜第6章・結び・エンドカード）。社長 2026-12-07「動画制作して」（台本 v3.1） */}
    <Composition
      id="Rikutsu7C"
      component={Rikutsu7C}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu7C as Body7CProps).duration * 30)}
      defaultProps={rikutsu7C as Body7CProps}
    />
    {/* 恋と欲の化学 rikutsu-012 パートA。社長 2026-12-13「動画制作をスタートして」（台本 v4） */}
    <Composition
      id="Rikutsu12A"
      component={Rikutsu12A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu12A as Body12AProps).duration * 30)}
      defaultProps={rikutsu12A as Body12AProps}
    />
    {/* 恋と欲の化学 rikutsu-012 パートB。社長 2026-12-13「動画制作をスタートして」（台本 v4） */}
    <Composition
      id="Rikutsu12B"
      component={Rikutsu12B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu12B as Body12BProps).duration * 30)}
      defaultProps={rikutsu12B as Body12BProps}
    />
    {/* 恋と欲の化学 rikutsu-012 パートC。社長 2026-12-13「動画制作をスタートして」（台本 v4） */}
    <Composition
      id="Rikutsu12C"
      component={Rikutsu12C}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu12C as Body12CProps).duration * 30)}
      defaultProps={rikutsu12C as Body12CProps}
    />
    {/* 恋と欲の化学 rikutsu-012 パートD。社長 2026-12-13「動画制作をスタートして」（台本 v4） */}
    <Composition
      id="Rikutsu12D"
      component={Rikutsu12D}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu12D as Body12DProps).duration * 30)}
      defaultProps={rikutsu12D as Body12DProps}
    />
    {/* 恋と欲の化学 rikutsu-018 パートA。社長 2026-12-14「最新版の台本で動画制作を始めてください」（台本 v5） */}
    <Composition id="Rikutsu19B" component={Rikutsu19B} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu19B as Body19Props).duration * 30)} defaultProps={rikutsu19B as Body19Props} />
    <Composition id="Rikutsu19C" component={Rikutsu19C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu19C as Body19Props).duration * 30)} defaultProps={rikutsu19C as Body19Props} />
    <Composition id="Rikutsu19D" component={Rikutsu19D} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu19D as Body19Props).duration * 30)} defaultProps={rikutsu19D as Body19Props} />
    <Composition id="Rikutsu19E" component={Rikutsu19E} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu19E as Body19Props).duration * 30)} defaultProps={rikutsu19E as Body19Props} />
    <Composition id="Rikutsu19F" component={Rikutsu19F} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu19F as Body19Props).duration * 30)} defaultProps={rikutsu19F as Body19Props} />
    <Composition id="Rikutsu21A" component={Rikutsu21A} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu21A as Body21Props).duration * 30)} defaultProps={rikutsu21A as Body21Props} />
    <Composition id="Rikutsu21B" component={Rikutsu21B} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu21B as Body21Props).duration * 30)} defaultProps={rikutsu21B as Body21Props} />
    <Composition id="Rikutsu21C" component={Rikutsu21C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu21C as Body21Props).duration * 30)} defaultProps={rikutsu21C as Body21Props} />
    <Composition id="Rikutsu21D" component={Rikutsu21D} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu21D as Body21Props).duration * 30)} defaultProps={rikutsu21D as Body21Props} />
    <Composition id="Rikutsu21E" component={Rikutsu21E} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu21E as Body21Props).duration * 30)} defaultProps={rikutsu21E as Body21Props} />
    <Composition id="Rikutsu21F" component={Rikutsu21F} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu21F as Body21Props).duration * 30)} defaultProps={rikutsu21F as Body21Props} />
    <Composition id="Rikutsu21G" component={Rikutsu21G} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu21G as Body21Props).duration * 30)} defaultProps={rikutsu21G as Body21Props} />
    <Composition id="Rikutsu22A" component={Rikutsu22A} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22A as Body22Props).duration * 30)} defaultProps={rikutsu22A as Body22Props} />
    <Composition id="Rikutsu22B" component={Rikutsu22B} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22B as Body22Props).duration * 30)} defaultProps={rikutsu22B as Body22Props} />
    <Composition id="Rikutsu22C" component={Rikutsu22C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22C as Body22Props).duration * 30)} defaultProps={rikutsu22C as Body22Props} />
    <Composition id="Rikutsu22D" component={Rikutsu22D} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22D as Body22Props).duration * 30)} defaultProps={rikutsu22D as Body22Props} />
    <Composition id="Rikutsu22E" component={Rikutsu22E} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22E as Body22Props).duration * 30)} defaultProps={rikutsu22E as Body22Props} />
    <Composition id="Rikutsu22F" component={Rikutsu22F} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22F as Body22Props).duration * 30)} defaultProps={rikutsu22F as Body22Props} />
    <Composition id="Rikutsu22G" component={Rikutsu22G} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22G as Body22Props).duration * 30)} defaultProps={rikutsu22G as Body22Props} />
    {PARTS37.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS38.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS40.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS24.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS27.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS39.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS41.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS26.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS20.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    {PARTS20F.map((x) => <Composition key={x.id} id={x.id} component={x.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(x.tl.duration * 30)} defaultProps={x.tl} />)}
    <Composition id="Rikutsu26O" component={Rikutsu26O} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu26O as Body26Props).duration * 30)} defaultProps={rikutsu26O as Body26Props} />
    <Composition id="Rikutsu22A3" component={Rikutsu22A3} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22A as Body22Props).duration * 30)} defaultProps={rikutsu22A as Body22Props} />
    <Composition id="Rikutsu22B3" component={Rikutsu22B3} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22B as Body22Props).duration * 30)} defaultProps={rikutsu22B as Body22Props} />
    <Composition id="Rikutsu22AT" component={Rikutsu22AT} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22A as Body22Props).duration * 30)} defaultProps={rikutsu22A as Body22Props} />
    <Composition id="Rikutsu22BT" component={Rikutsu22BT} width={1920} height={1080} fps={30} durationInFrames={Math.ceil((rikutsu22B as Body22Props).duration * 30)} defaultProps={rikutsu22B as Body22Props} />
    <Composition id="Rikutsu19Chara" component={Rikutsu19Chara} width={1920} height={1080} fps={30} durationInFrames={120} />
    <Composition
      id="Rikutsu19A"
      component={Rikutsu19A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu19A as Body19AProps).duration * 30)}
      defaultProps={rikutsu19A as Body19AProps}
    />
    <Composition
      id="Rikutsu18A"
      component={Rikutsu18A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu18A as Body18AProps).duration * 30)}
      defaultProps={rikutsu18A as Body18AProps}
    />
    {/* 恋と欲の化学 rikutsu-018 パートB。社長 2026-12-14「最新版の台本で動画制作を始めてください」（台本 v5） */}
    <Composition
      id="Rikutsu18B"
      component={Rikutsu18B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu18B as Body18BProps).duration * 30)}
      defaultProps={rikutsu18B as Body18BProps}
    />
    {/* 恋と欲の化学 rikutsu-018 パートC。社長 2026-12-14「最新版の台本で動画制作を始めてください」（台本 v5） */}
    <Composition
      id="Rikutsu18C"
      component={Rikutsu18C}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu18C as Body18CProps).duration * 30)}
      defaultProps={rikutsu18C as Body18CProps}
    />
    {/* 恋と欲の化学 rikutsu-018 パートD。社長 2026-12-14「最新版の台本で動画制作を始めてください」（台本 v5） */}
    <Composition
      id="Rikutsu18D"
      component={Rikutsu18D}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu18D as Body18DProps).duration * 30)}
      defaultProps={rikutsu18D as Body18DProps}
    />
    {/* 恋と欲の化学 rikutsu-015 パートA。社長 2026-12-10「これで動画制作をスタートして」（台本 v3.7） */}
    <Composition
      id="Rikutsu15A"
      component={Rikutsu15A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu15A as Body15AProps).duration * 30)}
      defaultProps={rikutsu15A as Body15AProps}
    />
    {/* 恋と欲の化学 rikutsu-015 パートB。社長 2026-12-10「これで動画制作をスタートして」（台本 v3.7） */}
    <Composition
      id="Rikutsu15B"
      component={Rikutsu15B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu15B as Body15BProps).duration * 30)}
      defaultProps={rikutsu15B as Body15BProps}
    />
    {/* 恋と欲の化学 rikutsu-015 パートC。社長 2026-12-10「これで動画制作をスタートして」（台本 v3.7） */}
    <Composition
      id="Rikutsu15C"
      component={Rikutsu15C}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu15C as Body15CProps).duration * 30)}
      defaultProps={rikutsu15C as Body15CProps}
    />
    {/* 恋と欲の化学 rikutsu-015 パートD。社長 2026-12-10「これで動画制作をスタートして」（台本 v3.7） */}
    <Composition
      id="Rikutsu15D"
      component={Rikutsu15D}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu15D as Body15DProps).duration * 30)}
      defaultProps={rikutsu15D as Body15DProps}
    />
    {/* 恋と欲の化学 rikutsu-011 パートA。社長 2026-12-10「011を動画化」（台本 v1.3） */}
    <Composition
      id="Rikutsu11A"
      component={Rikutsu11A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu11A as Body11AProps).duration * 30)}
      defaultProps={rikutsu11A as Body11AProps}
    />
    {/* 恋と欲の化学 rikutsu-011 パートB。社長 2026-12-10「011を動画化」（台本 v1.3） */}
    <Composition
      id="Rikutsu11B"
      component={Rikutsu11B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu11B as Body11BProps).duration * 30)}
      defaultProps={rikutsu11B as Body11BProps}
    />
    {/* 恋と欲の化学 rikutsu-011 パートC。社長 2026-12-10「011を動画化」（台本 v1.3） */}
    <Composition
      id="Rikutsu11C"
      component={Rikutsu11C}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu11C as Body11CProps).duration * 30)}
      defaultProps={rikutsu11C as Body11CProps}
    />
    {/* 恋と欲の化学 rikutsu-011 パートD。社長 2026-12-10「011を動画化」（台本 v1.3） */}
    <Composition
      id="Rikutsu11D"
      component={Rikutsu11D}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu11D as Body11DProps).duration * 30)}
      defaultProps={rikutsu11D as Body11DProps}
    />
    {/* 恋と欲の化学 rikutsu-010 パートA（冒頭・タイトル・通説の否定・第1〜2章）。社長 2026-12-09「この台本で動画制作して」（台本 v1.3） */}
    <Composition
      id="Rikutsu10A"
      component={Rikutsu10A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu10A as Body10AProps).duration * 30)}
      defaultProps={rikutsu10A as Body10AProps}
    />
    {/* 恋と欲の化学 rikutsu-010 パートB（第3〜4章）。社長 2026-12-09「この台本で動画制作して」（台本 v1.3） */}
    <Composition
      id="Rikutsu10B"
      component={Rikutsu10B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu10B as Body10BProps).duration * 30)}
      defaultProps={rikutsu10B as Body10BProps}
    />
    {/* 恋と欲の化学 rikutsu-010 パートC（第5〜6章）。社長 2026-12-09「この台本で動画制作して」（台本 v1.3） */}
    <Composition
      id="Rikutsu10C"
      component={Rikutsu10C}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu10C as Body10CProps).duration * 30)}
      defaultProps={rikutsu10C as Body10CProps}
    />
    {/* 恋と欲の化学 rikutsu-010 パートD（第7章・結び・エンドカード）。社長 2026-12-09「この台本で動画制作して」（台本 v1.3） */}
    <Composition
      id="Rikutsu10D"
      component={Rikutsu10D}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu10D as Body10DProps).duration * 30)}
      defaultProps={rikutsu10D as Body10DProps}
    />
    {/* 恋と欲の化学 rikutsu-008 パートA（冒頭・タイトル・通説の否定・第1章）。社長 2026-12-08「台本OK、動画制作に進んで」（台本 v2.3） */}
    <Composition
      id="Rikutsu8A"
      component={Rikutsu8A}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu8A as Body8AProps).duration * 30)}
      defaultProps={rikutsu8A as Body8AProps}
    />
    {/* 恋と欲の化学 rikutsu-008 パートB（第2章・第3章）。社長 2026-12-08「台本OK、動画制作に進んで」（台本 v2.3） */}
    <Composition
      id="Rikutsu8B"
      component={Rikutsu8B}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu8B as Body8BProps).duration * 30)}
      defaultProps={rikutsu8B as Body8BProps}
    />
    {/* 恋と欲の化学 rikutsu-008 パートC（第4章・第5章）。社長 2026-12-08「台本OK、動画制作に進んで」（台本 v2.3） */}
    <Composition
      id="Rikutsu8C"
      component={Rikutsu8C}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu8C as Body8CProps).duration * 30)}
      defaultProps={rikutsu8C as Body8CProps}
    />
    {/* 恋と欲の化学 rikutsu-008 パートD（第6章・結び・エンドカード）。社長 2026-12-08「台本OK、動画制作に進んで」（台本 v2.3） */}
    {/* 恋と欲の化学 rikutsu-028（2人きりの食事）。社長 2026-12-23「動画編集をお願い」 */}
    {KEYS28.map((k) => <Composition key={k} id={`Rikutsu28Ch${k}`} component={Chapter28} defaultProps={{k}} width={1920} height={1080} fps={30} durationInFrames={frames28(k)} />)}
    {KEYS32.map((k) => <Composition key={k} id={`Rikutsu32Ch${k}`} component={Chapter32} defaultProps={{k}} width={1920} height={1080} fps={30} durationInFrames={frames32(k)} />)}
    {KEYS33w.map((k) => <Composition key={k} id={`Rikutsu33wCh${k}`} component={Chapter33w} defaultProps={{k}} width={1920} height={1080} fps={30} durationInFrames={frames33w(k)} />)}
    {KEYS33.map((k) => <Composition key={k} id={`Rikutsu33Ch${k}`} component={Chapter33} defaultProps={{k}} width={1920} height={1080} fps={30} durationInFrames={frames33(k)} />)}
    {RIKUTSU29_KEYS.map((k) => <Composition key={k} id={`Rikutsu29Ch${k}`} component={Chapter29} defaultProps={{k}} width={1920} height={1080} fps={30} durationInFrames={rikutsu29Frames(k)} />)}
    <Composition
      id="Rikutsu8D"
      component={Rikutsu8D}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.ceil((rikutsu8D as Body8DProps).duration * 30)}
      defaultProps={rikutsu8D as Body8DProps}
    />
    <Still id="Thumbnail" component={Thumbnail} width={1280} height={720} defaultProps={fallback} />
  </>
);
