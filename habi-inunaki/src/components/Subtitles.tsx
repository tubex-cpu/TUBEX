import type {Caption} from '@remotion/captions';
import type React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, gothicFamily, subtitleFamily} from '../theme';

type Props = {
	readonly captions: Caption[];
	// 字幕1行ごとの話し手（data/speakers.ts の subtitleSpeakers。N=ナレーション、判事、A、B）
	readonly speakers?: readonly string[];
};

// 裁判員の名札（字幕の頭の上に小さく。字幕そのものは枠なし・1行・84pxのまま）
const JUROR_TAG: Record<string, {label: string; color: string}> = {
	A: {label: '裁判員A', color: colors.jurorA},
	B: {label: '裁判員B', color: colors.jurorB},
};

// ナレーション字幕（画面下部・常に1行。長い文は scripts/build-voice.py で19字までに分割済み）
// テレビでも読めるよう、太いゴシック84pxに太いフチ
export const Subtitles: React.FC<Props> = ({captions, speakers}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ms = (frame / fps) * 1000;
	let index = -1;
	captions.forEach((c, i) => {
		if (ms >= c.startMs && ms < c.endMs + 300) index = i;
	});
	const current = captions[index];
	if (!current) {
		return null;
	}
	const tag = speakers ? JUROR_TAG[speakers[index] ?? ''] : undefined;

	const local = frame - (current.startMs / 1000) * fps;
	const size = Math.min(84, Math.floor(1640 / current.text.length));

	return (
		<div
			style={{
				position: 'absolute',
				left: 80,
				right: 80,
				bottom: 50,
				display: 'flex',
				justifyContent: 'center',
				opacity: interpolate(local, [0, 6], [0, 1], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				}),
				translate: interpolate(local, [0, 8], ['0px 12px', '0px 0px'], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				}),
			}}
		>
			<div
				lang="ja"
				style={{
					position: 'relative',
					fontFamily: subtitleFamily,
					fontWeight: 900,
					fontSize: size,
					lineHeight: 1.3,
					whiteSpace: 'nowrap',
					color: colors.text,
					textAlign: 'center',
					padding: '18px 40px',
					// 枠は付けず、黒いフチ取りで写真の上でも読めるようにする
					WebkitTextStroke: '10px rgba(5, 9, 18, 0.96)',
					paintOrder: 'stroke fill',
					textShadow: '0 4px 14px rgba(0,0,0,0.85)',
				}}
			>
				{tag ? (
					<div
						style={{
							position: 'absolute',
							left: 40,
							top: -34,
							padding: '4px 18px 6px',
							borderRadius: 8,
							background: tag.color,
							color: '#fff',
							fontFamily: gothicFamily,
							fontWeight: 900,
							fontSize: 34,
							lineHeight: 1.2,
							letterSpacing: 2,
							WebkitTextStroke: '0px transparent',
							textShadow: 'none',
							boxShadow: '0 4px 14px rgba(0,0,0,0.6)',
						}}
					>
						{tag.label}
					</div>
				) : null}
				{current.text}
			</div>
		</div>
	);
};
