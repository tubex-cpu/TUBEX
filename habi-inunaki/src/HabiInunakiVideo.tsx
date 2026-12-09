import {Audio} from '@remotion/media';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {interpolate, staticFile, useVideoConfig} from 'remotion';
import {sceneDurations as d, TRANSITION_FRAMES as T} from './data/timeline';
import {Closing} from './scenes/Closing';
import {Intro} from './scenes/Intro';
import {Issue1} from './scenes/Issue1';
import {Issue2} from './scenes/Issue2';
import {Issue3} from './scenes/Issue3';
import {Issue4} from './scenes/Issue4';
import {JudgeEntrance} from './scenes/JudgeEntrance';

const BGM_VOLUME = 0.12;

// BGMの区間：前半（導入〜争点1）、中盤（争点2）、後半（争点3〜締め）。scripts/gen_video.py が作る
export const midStart = d.Intro + d.JudgeEntrance + d.Issue1 - 3 * T;
export const lateStart = midStart + d.Issue2 - 1 * T;

// 区間の頭と終わりを2秒でフェード
const fadeVolume = (length: number, fps: number) => (f: number) =>
	BGM_VOLUME * interpolate(f, [0, 2 * fps, length - 2 * fps, length], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ハビ判事：犬鳴村・杉沢村判決（本編）。シーンの長さは scripts/build-voice.py がナレーション音声から計算する
export const HabiInunakiVideo = () => {
	const {fps, durationInFrames} = useVideoConfig();
	return (
		<>
			<TransitionSeries>
				<TransitionSeries.Sequence name="導入" durationInFrames={d.Intro} premountFor={fps}>
					<Intro />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="ハビ判事登場" durationInFrames={d.JudgeEntrance} premountFor={fps}>
					<JudgeEntrance />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="【争点1】二つの村は、本当に存在し、地図から消されたのか？" durationInFrames={d.Issue1} premountFor={fps}>
					<Issue1 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="【争点2】語られる惨劇と事件は、どこまでが本当なのか？" durationInFrames={d.Issue2} premountFor={fps}>
					<Issue2 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="【争点3】伝説は、誰がどうやって育てたのか？" durationInFrames={d.Issue3} premountFor={fps}>
					<Issue3 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="【争点4】本当の物語・残された謎・最終評議" durationInFrames={d.Issue4} premountFor={fps}>
					<Issue4 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="締め" durationInFrames={d.Closing} premountFor={fps}>
					<Closing />
				</TransitionSeries.Sequence>
			</TransitionSeries>
			<Audio name="BGM 前半「峠」" src={staticFile('bgm/bgm1-touge.mp3')} durationInFrames={midStart + fps} volume={fadeVolume(midStart + fps, fps)} premountFor={fps} />
			<Audio name="BGM 中盤「隧道」" src={staticFile('bgm/bgm2-zuido.mp3')} from={midStart - fps} durationInFrames={lateStart - midStart + 2 * fps} volume={fadeVolume(lateStart - midStart + 2 * fps, fps)} premountFor={fps} />
			<Audio name="BGM 後半「湖底」" src={staticFile('bgm/bgm3-kotei.mp3')} from={lateStart - fps} durationInFrames={durationInFrames - lateStart + fps} volume={fadeVolume(durationInFrames - lateStart + fps, fps)} premountFor={fps} />
		</>
	);
};
