import type React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {subtitleFamily} from '../theme';
import {useBeatLength} from './Cinema';

// 強調テロップ（演出ルール2）：画面の中央に大きく、ポンと出て約3秒で消える。
// text の [ ] で囲んだ語は赤〜オレンジ、ほかは白。\n で2行まで。
// 画像や図解が落ち着いてから出す（delay：ビートの頭からのフレーム数）。
const HOT = '#ff5a1e';
const HOLD = 90;

const parse = (line: string) =>
	line.split(/(\[[^\]]+\])/).filter(Boolean).map((s, i) =>
		s.startsWith('[') ? (
			<span key={i} style={{color: HOT}}>{s.slice(1, -1)}</span>
		) : (
			<span key={i}>{s}</span>
		),
	);

export const Emphasis: React.FC<{readonly text: string; readonly delay?: number}> = ({text, delay = 18}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const length = useBeatLength();
	const f = frame - delay;
	const dur = Math.max(45, Math.min(HOLD, length - delay - 8));
	if (f < 0 || f > dur) return null;
	const pop = spring({frame: f, fps, config: {damping: 11, stiffness: 220, mass: 0.6}});
	const out = interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const lines = text.split('\n').slice(0, 2);
	const plain = Math.max(...lines.map((l) => l.replace(/[[\]]/g, '').length));
	const size = Math.min(124, Math.floor(1680 / Math.max(6, plain)));
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: '45%',
				translate: '0 -50%',
				display: 'flex',
				justifyContent: 'center',
				opacity: out * Math.min(1, pop * 1.4),
			}}
		>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					top: -34,
					bottom: -34,
					background: 'linear-gradient(90deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.78) 14%, rgba(0,0,0,0.82) 50%, rgba(0,0,0,0.78) 86%, rgba(0,0,0,0.25) 100%)',
					scale: `1 ${interpolate(pop, [0, 1], [0.2, 1])}`,
				}}
			/>
			<div
				style={{
					position: 'relative',
					scale: String(interpolate(pop, [0, 1], [0.55, 1])),
					fontFamily: subtitleFamily,
					fontWeight: 900,
					fontSize: size,
					lineHeight: 1.22,
					color: '#ffffff',
					textAlign: 'center',
					whiteSpace: 'nowrap',
					WebkitTextStroke: '12px rgba(0,0,0,0.95)',
					paintOrder: 'stroke fill',
					textShadow: '0 6px 24px rgba(0,0,0,0.8)',
				}}
			>
				{lines.map((l, i) => (
					<div key={i}>{parse(l)}</div>
				))}
			</div>
		</div>
	);
};
