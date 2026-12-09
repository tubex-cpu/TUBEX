import type {Caption} from '@remotion/captions';
import React, {useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {BeatLength} from './Cinema';

type Props = {
	readonly name: string;
	readonly captions: Caption[];
	// このビジュアルを出し始める字幕の番号
	readonly from: number;
	// この字幕の終わりまで表示（省略時はシーンの最後まで）
	readonly to?: number;
	// 字幕の番号ではなく、時刻（ミリ秒）で区切るとき（scripts/gen_scenes_shotoku.py が使う）
	readonly startMs?: number;
	readonly endMs?: number;
	readonly children: React.ReactNode;
};

const FADE = 12;

const BeatFade: React.FC<{readonly duration: number; readonly children: React.ReactNode}> = ({duration, children}) => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill
			style={{
				opacity: interpolate(frame, [0, FADE, duration - FADE, duration], [0, 1, 1, 0], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				}),
				scale: interpolate(frame, [0, FADE * 2], [1.015, 1], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
					easing: Easing.bezier(0.16, 1, 0.3, 1),
				}),
			}}
		>
			{children}
		</AbsoluteFill>
	);
};

// ナレーションの字幕番号に合わせて、画面中央のビジュアルを切り替える
export const Beat: React.FC<Props> = ({name, captions, from, to, startMs, endMs, children}) => {
	const {fps, durationInFrames} = useVideoConfig();
	const start = startMs !== undefined ? Math.max(0, Math.round((startMs / 1000) * fps)) : Math.max(0, Math.round((captions[from].startMs / 1000) * fps) - 6);
	const end =
		endMs !== undefined
			? Math.min(durationInFrames, Math.round((endMs / 1000) * fps) + FADE)
			: to === undefined
				? durationInFrames
				: Math.round(((captions[to].endMs + 300) / 1000) * fps);
	const duration = Math.max(1, end - start);

	return (
		<Sequence name={name} from={start} durationInFrames={duration} premountFor={fps}>
			<BeatLength.Provider value={duration}>
				<BeatFade duration={duration}>{children}</BeatFade>
			</BeatLength.Provider>
		</Sequence>
	);
};

// 字幕番号の開始フレーム（Beat内のローカル時間で使う）
export const captionFrame = (captions: Caption[], from: number, index: number, fps: number) =>
	Math.round(((captions[index].startMs - captions[from].startMs) / 1000) * fps) + 6;

// 1つのビートの中で、画を数秒ごとに切り替える（1カット8秒まで。同じ画を10秒以上続けない）
export const Shots: React.FC<{readonly children: React.ReactNode[]}> = ({children}) => {
	const len = useContext(BeatLength) ?? 1;
	const n = children.length;
	const each = len / n;
	return (
		<>
			{children.map((ch, i) => (
				<Sequence key={i} from={Math.round(i * each)} durationInFrames={Math.round(each + (i < n - 1 ? FADE : 0))} layout="none">
					<BeatLength.Provider value={Math.round(each + FADE)}>
						<BeatFade duration={Math.round(each + (i < n - 1 ? FADE : 0))}>{ch}</BeatFade>
					</BeatLength.Provider>
				</Sequence>
			))}
		</>
	);
};
