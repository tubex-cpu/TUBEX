import type React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {subtitleFamily} from '../theme';
import {useBeatLength} from './Cinema';

// 強調テロップ（演出ルール2）：画面の中央に大きく、ポンと出て約3秒で消える。
// text の [ ] で囲んだ語は赤〜オレンジ、ほかは白。\n で2行まで。画像や図解が落ち着いてから出す（delay）。
// 毎回同じ見え方にならないよう、出方を4種類から選ぶ（gen_scenes が順に割り当てる）：
//   stamp：枠ごと上から叩きつけて揺れる（衝撃の事実）
//   type ：帯が左右に開き、1文字ずつ打ち出す（問いかけ）
//   slide：斜めの帯が左から走り込み、要の語が大きく跳ねる（矛盾・ひっくり返し）
//   band ：全幅の帯ごとポンと出る（結論・まとめ）
export type EmphasisStyle = 'stamp' | 'type' | 'slide' | 'band';
const HOT = '#ff5a1e';
const HOLD = 90;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Seg = {text: string; hot: boolean};
const parse = (line: string): Seg[] =>
	line
		.split(/(\[[^\]]+\])/)
		.filter(Boolean)
		.map((s) => (s.startsWith('[') ? {text: s.slice(1, -1), hot: true} : {text: s, hot: false}));

const textStyle = (size: number): React.CSSProperties => ({
	fontFamily: subtitleFamily,
	fontWeight: 900,
	fontSize: size,
	lineHeight: 1.22,
	color: '#ffffff',
	textAlign: 'center',
	whiteSpace: 'nowrap',
	WebkitTextStroke: `${Math.round(size / 10)}px rgba(0,0,0,0.95)`,
	paintOrder: 'stroke fill',
	textShadow: '0 6px 24px rgba(0,0,0,0.8)',
});

export const Emphasis: React.FC<{readonly text: string; readonly delay?: number; readonly variant?: EmphasisStyle}> = ({text, delay = 18, variant = 'band'}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const length = useBeatLength();
	const f = frame - delay;
	const dur = Math.max(45, Math.min(HOLD, length - delay - 8));
	if (f < 0 || f > dur) return null;
	const out = interpolate(f, [dur - 8, dur], [1, 0], clamp);
	const lines = text.split('\n').slice(0, 2).map(parse);
	const plain = Math.max(...lines.map((l) => l.reduce((n, s) => n + s.text.length, 0)));
	const size = Math.min(124, Math.floor(1680 / Math.max(6, plain)));
	const pop = spring({frame: f, fps, config: {damping: 11, stiffness: 220, mass: 0.6}});

	const wrap = (children: React.ReactNode, extra: React.CSSProperties = {}) => (
		<div style={{position: 'absolute', left: 0, right: 0, top: '45%', translate: '0 -50%', display: 'flex', justifyContent: 'center', opacity: out, ...extra}}>
			{children}
		</div>
	);

	if (variant === 'stamp') {
		// 上から叩きつける：大きく→等倍、着地で小さく揺れる。枠はオレンジの線
		const drop = interpolate(f, [0, 7], [1.9, 1], {...clamp, easing: (t) => t * t});
		const shake = f >= 7 && f < 17 ? Math.sin((f - 7) * 2.4) * (17 - f) * 1.4 : 0;
		return wrap(
			<div
				style={{
					position: 'relative',
					padding: '26px 64px',
					background: 'rgba(8,6,6,0.84)',
					border: `6px solid ${HOT}`,
					boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
					scale: String(drop),
					rotate: '-2deg',
					translate: `${shake}px ${shake * 0.4}px`,
					opacity: interpolate(f, [0, 3], [0, 1], clamp),
				}}
			>
				<div style={textStyle(size * 0.92)}>
					{lines.map((l, i) => (
						<div key={i}>
							{l.map((s, j) => (
								<span key={j} style={s.hot ? {color: HOT} : undefined}>
									{s.text}
								</span>
							))}
						</div>
					))}
				</div>
			</div>,
		);
	}

	if (variant === 'type') {
		// 帯が中央から左右に開き、1文字ずつ打ち出す。要の語は打たれた瞬間に跳ねる
		const open = interpolate(f, [0, 8], [0, 1], {...clamp, easing: (t) => 1 - (1 - t) ** 3});
		let k = 0;
		return wrap(
			<>
				<div style={{position: 'absolute', inset: 0, top: -34, bottom: -34, background: 'rgba(0,0,0,0.8)', scale: `${open} 1`}} />
				<div style={{position: 'absolute', left: 0, right: 0, top: -34, height: 4, background: HOT, scale: `${open} 1`}} />
				<div style={{position: 'absolute', left: 0, right: 0, bottom: -34, height: 4, background: HOT, scale: `${open} 1`}} />
				<div style={{position: 'relative', ...textStyle(size)}}>
					{lines.map((l, i) => (
						<div key={i}>
							{l.map((s, j) =>
								[...s.text].map((ch, c) => {
									const at = 8 + k++ * 2;
									const shown = f >= at;
									const bounce = s.hot ? interpolate(f, [at, at + 4, at + 9], [1.5, 0.92, 1], clamp) : 1;
									return (
										<span key={`${j}-${c}`} style={{display: 'inline-block', opacity: shown ? 1 : 0, scale: String(bounce), color: s.hot ? HOT : undefined}}>
											{ch}
										</span>
									);
								}),
							)}
						</div>
					))}
				</div>
			</>,
		);
	}

	if (variant === 'slide') {
		// 斜めの帯が左から走り込み、文字は右から。要の語はひと回り大きく、遅れて跳ねる
		const sx = interpolate(f, [0, 9], [-2200, 0], {...clamp, easing: (t) => 1 - (1 - t) ** 3});
		const tx = interpolate(f, [4, 13], [500, 0], {...clamp, easing: (t) => 1 - (1 - t) ** 3});
		const ta = interpolate(f, [4, 10], [0, 1], clamp);
		const hotPop = spring({frame: f - 12, fps, config: {damping: 8, stiffness: 260, mass: 0.5}});
		return wrap(
			<>
				<div style={{position: 'absolute', left: '6%', right: '6%', top: -40, bottom: -40, background: 'rgba(0,0,0,0.82)', transform: `translateX(${sx}px) skewX(-14deg)`, borderLeft: `22px solid ${HOT}`}} />
				<div style={{position: 'relative', ...textStyle(size), translate: `${tx}px 0`, opacity: ta}}>
					{lines.map((l, i) => (
						<div key={i}>
							{l.map((s, j) =>
								s.hot ? (
									<span key={j} style={{display: 'inline-block', color: HOT, fontSize: size * 1.22, scale: String(interpolate(hotPop, [0, 1], [0.6, 1])), verticalAlign: 'baseline'}}>
										{s.text}
									</span>
								) : (
									<span key={j}>{s.text}</span>
								),
							)}
						</div>
					))}
				</div>
			</>,
		);
	}

	// band：全幅の帯ごとポンと出る
	return wrap(
		<>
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
			<div style={{position: 'relative', scale: String(interpolate(pop, [0, 1], [0.55, 1])), opacity: Math.min(1, pop * 1.4), ...textStyle(size)}}>
				{lines.map((l, i) => (
					<div key={i}>
						{l.map((s, j) => (
							<span key={j} style={s.hot ? {color: HOT} : undefined}>
								{s.text}
							</span>
						))}
					</div>
				))}
			</div>
		</>,
	);
};
