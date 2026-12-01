import type React from 'react';
import {Easing, interpolate, Interactive, useCurrentFrame, type InteractivitySchema} from 'remotion';
import {colors, gothicFamily, minchoFamily, verdictInfo, type VerdictKind} from '../theme';

type Verdict = VerdictKind;

type Props = {
	readonly verdict: Verdict;
	readonly size?: number;
	readonly style?: React.CSSProperties;
};

// 判決のハンコ：上から叩きつけるように押される
const VerdictStampInner: React.FC<Props> = ({verdict, size = 380, style}) => {
	const frame = useCurrentFrame();
	const info = verdictInfo[verdict];
	// 新しい4つの判決は、夜の法廷になじむ濃い地に色文字（金の縁どり）
	const bg = info.dark ? 'linear-gradient(180deg, rgba(16,20,34,0.97), rgba(8,10,18,0.97))' : 'rgba(244, 236, 220, 0.96)';
	const head = info.dark ? colors.goldSoft : colors.ink;
	const fit = info.label.length >= 5 ? 0.25 : 0.3;

	return (
		<Interactive.Div
			style={{
				position: 'absolute',
				left: '50%',
				top: '46%',
				translate: '-50% -50%',
				...style,
			}}
		>
			<div
				style={{
					padding: `${size * 0.08}px ${size * 0.18}px`,
					border: `${size * 0.035}px solid ${info.color}`,
					borderRadius: size * 0.05,
					background: bg,
					outline: info.dark ? `${size * 0.008}px solid ${info.color}` : undefined,
					outlineOffset: info.dark ? -size * 0.06 : undefined,
					rotate: '-6deg',
					boxShadow: info.dark ? `0 20px 60px rgba(0,0,0,0.6), 0 0 ${size * 0.15}px ${info.color}55` : '0 20px 60px rgba(0,0,0,0.5)',
					textAlign: 'center',
					whiteSpace: 'nowrap',
					scale: interpolate(frame, [0, 10, 16], [2.4, 0.92, 1], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
						easing: Easing.bezier(0.3, 0, 0.2, 1),
					}),
					opacity: interpolate(frame, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
				}}
			>
				<div style={{fontFamily: gothicFamily, fontWeight: 900, fontSize: size * 0.14, color: head, letterSpacing: 8}}>判決</div>
				<div style={{fontFamily: minchoFamily, fontWeight: 800, fontSize: size * fit, lineHeight: 1.15, color: info.color, textShadow: info.dark ? `0 0 ${size * 0.06}px ${info.color}66` : undefined}}>{info.label}</div>
			</div>
		</Interactive.Div>
	);
};

const verdictStampSchema = {
	verdict: {
		type: 'enum',
		default: 'half',
		description: '判決',
		variants: {proven: {}, insufficient: {}, refuted: {}, pending: {}, correct: {}, half: {}, wrong: {}},
	},
	size: {type: 'number', default: 380, min: 100, step: 10, description: 'ハンコの大きさ', hiddenFromList: false},
} as const satisfies InteractivitySchema;

export const VerdictStamp = Interactive.withSchema({
	Component: VerdictStampInner,
	componentName: '<VerdictStamp>',
	schema: verdictStampSchema,
	wrapInSequence: true,
});
