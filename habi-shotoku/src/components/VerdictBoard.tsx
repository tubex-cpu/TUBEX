import type React from 'react';
import {useCurrentFrame} from 'remotion';
import {colors, verdictInfo, type VerdictKind} from '../theme';
import {svgGothic} from './Cinema';
import {Canvas} from './IzumoKit';

// まとめ：19の判決を並べる
export const VerdictBoard: React.FC<{readonly rows: readonly {q: string; v: 'right' | VerdictKind}[]; readonly startAt: readonly number[]; readonly first?: number; readonly title?: string}> = ({rows, startAt, first = 1, title}) => {
	const frame = useCurrentFrame();
	const info = (v: 'right' | VerdictKind) => verdictInfo[v === 'right' ? 'correct' : v];
	const col = (v: 'right' | VerdictKind) => (v === 'half' ? colors.half : info(v).color);
	const word = (v: 'right' | VerdictKind) => info(v).label;
	const fg = (v: 'right' | VerdictKind) => (info(v).dark ? '#0b0f1a' : '#fff');
	const half = Math.ceil(rows.length / 2);
	return (
		<Canvas tone="night">
			{title ? (
				<text x={960} y={170} textAnchor="middle" {...svgGothic(56, colors.goldSoft, 900)}>
					{title}
				</text>
			) : null}
			{rows.map((r, i) => {
				const c = i < half ? 0 : 1;
				const k = i < half ? i : i - half;
				const x = 90 + c * 900;
				const y = (title ? 250 : 110) + k * 84;
				const lit = frame >= startAt[i];
				return (
					<g key={i} opacity={lit ? 1 : 0.35}>
						<text x={x} y={y + 44} {...svgGothic(30, '#9fb0c8', 900)}>
							{i + first}
						</text>
						<text x={x + 56} y={y + 46} {...svgGothic(36, '#f6eedb', 900)}>
							{r.q}
						</text>
						{lit ? (
							<g>
								<rect x={x + 580} y={y + 4} width={210} height={56} rx={10} fill={col(r.v)} />
								<text x={x + 685} y={y + 44} textAnchor="middle" {...svgGothic(word(r.v).length >= 5 ? 27 : 30, fg(r.v), 900)}>
									{word(r.v)}
								</text>
							</g>
						) : null}
					</g>
				);
			})}
		</Canvas>
	);
};
