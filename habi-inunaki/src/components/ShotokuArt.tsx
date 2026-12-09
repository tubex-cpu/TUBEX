import type React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {gothicFamily, minchoFamily} from '../theme';
import {useBeatLength} from './Cinema';

// 聖徳太子判決：ナレーションの出来事をそのまま描くアニメーション（外部の素材は使わない。SVGで描く）
// ・画面いっぱい（1920×1080）。夜・金・朱・墨の落ち着いた色
// ・どれも止まらずに動く。動きはビートの長さ（useBeatLength）に合わせて配分する
// ・文字は最小限で大きく。画面下の字幕（y>880）には文字を置かない

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = (q: number) => 1 - (1 - q) ** 3;
export const easeIO = (q: number) => (q < 0.5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2);
export const INK = '#05070c';
export const GOLD = '#e2bb63';
export const GOLD_SOFT = '#f6dea0';
export const SHU = '#d9442e'; // 朱
export const SHU_SOFT = '#ff8f74';
export const SUMI = '#1d1812';

// ---------- 共通 ----------

// ビートの長さに合わせた進み具合。ph(0.2, 0.6) は、ビートの20%〜60%の間に0→1
export const useBeat = () => {
	const t = useCurrentFrame();
	const len = Math.max(90, useBeatLength());
	const ph = (a: number, b: number, fn: (q: number) => number = ease) => interpolate(t, [a * len, b * len], [0, 1], {...clamp, easing: fn});
	return {t, len, ph};
};

export const BGS = {
	night: 'radial-gradient(ellipse at 50% 42%, #18243c 0%, #070b16 60%, #020308 100%)',
	hall: 'radial-gradient(ellipse at 50% 46%, #2b2014 0%, #0d0905 62%, #030202 100%)',
	ember: 'radial-gradient(ellipse at 50% 60%, #3a1a0c 0%, #120805 60%, #040201 100%)',
	ink: 'radial-gradient(ellipse at 50% 45%, #22201c 0%, #0b0a08 64%, #030302 100%)',
	moon: 'linear-gradient(180deg, #050a18 0%, #0f1c36 55%, #24365a 100%)',
	shu: 'radial-gradient(ellipse at 50% 45%, #2e1412 0%, #0d0605 62%, #030101 100%)',
	none: 'transparent',
} as const;
export type Bg = keyof typeof BGS;

// 全画面のSVG。カメラがビートの長さをかけて、ゆっくり寄る（push）か横へ流れる（pan）
export const Frame: React.FC<{readonly bg?: Bg; readonly push?: number; readonly pan?: number; readonly origin?: readonly [number, number]; readonly children: React.ReactNode; readonly over?: React.ReactNode}> = ({
	bg = 'night',
	push = 0.06,
	pan = 0,
	origin = [960, 540],
	children,
	over,
}) => {
	const {ph} = useBeat();
	const q = ph(0, 1, easeIO);
	const s = 1 + push * q;
	const dx = pan * (q - 0.5);
	return (
		<AbsoluteFill style={{background: BGS[bg], overflow: 'hidden'}}>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
				<Defs />
				<g transform={`translate(${dx} 0)`}>
					<g style={{transformOrigin: `${origin[0]}px ${origin[1]}px`, scale: String(s)}}>{children}</g>
				</g>
				{over}
			</svg>
		</AbsoluteFill>
	);
};

export const Defs: React.FC = () => (
	<defs>
		<filter id="sa-glow" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="8" />
		</filter>
		<filter id="sa-soft" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="24" />
		</filter>
		<filter id="sa-blur3" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="3" />
		</filter>
		<linearGradient id="sa-gold" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#fff0bd" />
			<stop offset="0.35" stopColor="#e7bd5c" />
			<stop offset="0.7" stopColor="#a87522" />
			<stop offset="1" stopColor="#5c3d10" />
		</linearGradient>
		<linearGradient id="sa-goldV" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#ffe9a6" />
			<stop offset="0.5" stopColor="#d6a347" />
			<stop offset="1" stopColor="#7a5516" />
		</linearGradient>
		<linearGradient id="sa-paper" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#f3e9cf" />
			<stop offset="1" stopColor="#dccba2" />
		</linearGradient>
		<linearGradient id="sa-wood" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0" stopColor="#2a1a0e" />
			<stop offset="0.5" stopColor="#4a2f1a" />
			<stop offset="1" stopColor="#24160b" />
		</linearGradient>
		<radialGradient id="sa-flame" cx="50%" cy="70%" r="60%">
			<stop offset="0" stopColor="#fff6d0" />
			<stop offset="0.45" stopColor="#ffc458" />
			<stop offset="1" stopColor="#e2561e" stopOpacity="0" />
		</radialGradient>
	</defs>
);

// 逆光のシルエット（後ろに光のにじみ）
export const Sil: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly rim?: string; readonly flip?: boolean; readonly rotate?: number; readonly opacity?: number; readonly fill?: string; readonly children: React.ReactNode}> = ({
	x,
	y,
	s,
	rim = '#ffd9a0',
	flip,
	rotate = 0,
	opacity = 1,
	fill = INK,
	children,
}) => (
	<g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
		<g fill={rim} filter="url(#sa-glow)" opacity={0.85}>
			{children}
		</g>
		<g fill={fill}>{children}</g>
	</g>
);

// 文字（黒いフチで、どの背景でも読める）
export const Txt: React.FC<{
	readonly x: number;
	readonly y: number;
	readonly size: number;
	readonly color?: string;
	readonly anchor?: 'start' | 'middle' | 'end';
	readonly opacity?: number;
	readonly gothic?: boolean;
	readonly glow?: boolean;
	readonly spacing?: number;
	readonly children: React.ReactNode;
}> = ({x, y, size, color = '#fbf3df', anchor = 'middle', opacity = 1, gothic = false, glow = false, spacing = 0, children}) => (
	<g opacity={opacity}>
		{glow ? (
			<text x={x} y={y} textAnchor={anchor} fontFamily={gothic ? gothicFamily : minchoFamily} fontWeight={gothic ? 900 : 800} fontSize={size} fill={color} filter="url(#sa-glow)" opacity={0.6} letterSpacing={`${spacing}em`}>
				{children}
			</text>
		) : null}
		<text
			x={x}
			y={y}
			textAnchor={anchor}
			fontFamily={gothic ? gothicFamily : minchoFamily}
			fontWeight={gothic ? 900 : 800}
			fontSize={size}
			fill={color}
			stroke="rgba(0,0,0,0.88)"
			strokeWidth={size / 9}
			paintOrder="stroke fill"
			strokeLinejoin="round"
			letterSpacing={`${spacing}em`}
		>
			{children}
		</text>
	</g>
);

// 縦書き（1字ずつ積む）
export const VText: React.FC<{readonly x: number; readonly y: number; readonly text: string; readonly size: number; readonly gap?: number; readonly color?: string; readonly shown?: number; readonly stroke?: boolean}> = ({
	x,
	y,
	text,
	size,
	gap,
	color = SUMI,
	shown = 1,
	stroke = false,
}) => {
	const chars = [...text];
	const g = gap ?? size * 1.1;
	return (
		<g>
			{chars.map((c, i) => {
				const o = interpolate(shown * chars.length - i, [0, 1], [0, 1], clamp);
				return (
					<text
						key={i}
						x={x}
						y={y + i * g}
						textAnchor="middle"
						dominantBaseline="central"
						fontFamily={minchoFamily}
						fontWeight={800}
						fontSize={size}
						fill={color}
						opacity={o}
						stroke={stroke ? 'rgba(0,0,0,0.85)' : undefined}
						strokeWidth={stroke ? size / 10 : undefined}
						paintOrder="stroke fill"
					>
						{c}
					</text>
				);
			})}
		</g>
	);
};

export const Stars: React.FC<{readonly t: number; readonly n?: number; readonly h?: number}> = ({t, n = 110, h = 600}) => (
	<g fill="#eaf1ff">
		{new Array(n).fill(0).map((_, i) => (
			<circle key={i} cx={random(`s-x${i}`) * 1920} cy={random(`s-y${i}`) * h} r={0.8 + random(`s-r${i}`) * 1.8} opacity={0.25 + 0.5 * Math.abs(Math.sin(t / (14 + random(`s-t${i}`) * 30) + i))} />
		))}
	</g>
);

export const Embers: React.FC<{readonly t: number; readonly n?: number; readonly x0?: number; readonly x1?: number; readonly y0?: number; readonly color?: string; readonly amount?: number}> = ({
	t,
	n = 50,
	x0 = 0,
	x1 = 1920,
	y0 = 1000,
	color = '#ffb35a',
	amount = 1,
}) => (
	<g>
		{new Array(n).fill(0).map((_, i) => {
			const sp = 1 + random(`e-v${i}`) * 2.2;
			const q = ((t * sp + random(`e-o${i}`) * 700) % 700) / 700;
			const x = x0 + random(`e-x${i}`) * (x1 - x0) + Math.sin(t / 20 + i) * 26;
			return <circle key={i} cx={x} cy={y0 - q * 760} r={1.5 + random(`e-r${i}`) * 3} fill={color} opacity={amount * (1 - q) * 0.9} />;
		})}
	</g>
);

export const Dust: React.FC<{readonly t: number; readonly n?: number; readonly color?: string}> = ({t, n = 40, color = '#ffe8b8'}) => (
	<g>
		{new Array(n).fill(0).map((_, i) => {
			const x = (random(`d-x${i}`) * 1920 + t * (0.2 + random(`d-v${i}`) * 0.5)) % 1920;
			const y = random(`d-y${i}`) * 900 + Math.sin(t / 40 + i) * 20;
			return <circle key={i} cx={x} cy={y} r={1 + random(`d-r${i}`) * 2} fill={color} opacity={0.12 + random(`d-o${i}`) * 0.25} />;
		})}
	</g>
);

// 炎（ゆらぐ）
export const Flame: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly seed?: number; readonly opacity?: number}> = ({x, y, s, t, seed = 0, opacity = 1}) => {
	const w = Math.sin(t / 3 + seed) * 6;
	const h = 1 + Math.sin(t / 4.3 + seed * 2) * 0.08;
	return (
		<g transform={`translate(${x} ${y}) scale(${s} ${s * h})`} opacity={opacity}>
			<path d={`M0,0 C-40,-10 -46,-60 -18,-100 C-10,-118 ${-4 + w},-140 ${w},-170 C${12 + w},-130 30,-110 34,-80 C46,-40 36,-6 0,0 Z`} fill="url(#sa-flame)" />
			<path d={`M0,-4 C-18,-10 -20,-40 -6,-62 C${w * 0.6},-80 ${w * 0.6},-96 ${w * 0.6},-104 C10,-80 18,-60 16,-36 C14,-14 8,-6 0,-4 Z`} fill="#fff4cc" opacity={0.85} />
		</g>
	);
};

// ---------- 人物（足もとが原点、上がマイナス。高さ約600） ----------

// 僧侶：剃った頭、衣と袈裟。fear で体をのけぞらせ、両手を上げる
export const Monk: React.FC<{readonly t: number; readonly fear?: number; readonly pray?: boolean}> = ({t, fear = 0, pray = false}) => {
	const shake = fear * Math.sin(t / 1.6) * 3;
	const lean = -fear * 10;
	return (
		<g transform={`rotate(${lean} 0 -200) translate(${shake} 0)`}>
			<circle cx={0} cy={-548} r={40} />
			<path d="M-70,-500 C-120,-470 -140,-380 -136,-260 L-150,0 L150,0 L136,-260 C140,-380 120,-470 70,-500 Z" />
			{pray ? (
				<path d="M-20,-430 L0,-470 L20,-430 L14,-380 L-14,-380 Z" />
			) : (
				<g>
					<path d={`M-110,-450 C-150,-${470 + fear * 60} -170,-${520 + fear * 70} -150,-${560 + fear * 80} L-128,-${555 + fear * 80} C-130,-${510 + fear * 60} -110,-${470 + fear * 40} -80,-440 Z`} />
					<path d={`M110,-450 C150,-${470 + fear * 60} 170,-${520 + fear * 70} 150,-${560 + fear * 80} L128,-${555 + fear * 80} C130,-${510 + fear * 60} 110,-${470 + fear * 40} 80,-440 Z`} />
				</g>
			)}
		</g>
	);
};

// 洋装の男（フロックコート・長身）。point で前へ腕を伸ばす
export const Westerner: React.FC<{readonly t: number; readonly point?: number}> = ({t, point = 0}) => {
	const b = Math.sin(t / 26) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<ellipse cx={0} cy={-640} rx={34} ry={40} />
				<path d="M-30,-620 C-40,-590 -24,-570 0,-566 C24,-570 40,-590 30,-620 Z" />
			</g>
			<path d="M-70,-590 L-82,-330 L-110,-180 L-50,-190 L-40,0 L-8,0 L-4,-200 L4,-200 L8,0 L40,0 L50,-190 L110,-180 L82,-330 L70,-590 C40,-606 -40,-606 -70,-590 Z" />
			<path d={`M60,-570 C${90 + point * 50},-${540 + point * 10} ${120 + point * 80},-${500 + point * 40} ${140 + point * 110},-${440 + point * 80} L${122 + point * 110},-${428 + point * 80} C${100 + point * 80},-${480 + point * 40} ${76 + point * 50},-${510 + point * 10} 54,-520 Z`} />
			<path d="M-60,-570 C-90,-500 -96,-420 -92,-350 L-74,-350 C-76,-420 -70,-490 -50,-540 Z" />
		</g>
	);
};

// 若い日本人（短い髪、着物と袴）
export const Youth: React.FC<{readonly t: number}> = ({t}) => {
	const b = Math.sin(t / 22 + 1) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-560} r={36} />
				<path d="M-36,-570 C-34,-610 34,-610 36,-570 C20,-590 -20,-590 -36,-570 Z" />
			</g>
			<path d="M-60,-510 C-100,-480 -110,-400 -104,-300 L-140,0 L140,0 L104,-300 C110,-400 100,-480 60,-510 Z" />
		</g>
	);
};

// 皇子（冠と袍、笏を持つ）
export const Prince: React.FC<{readonly t: number; readonly arm?: number}> = ({t, arm = 0}) => {
	const b = Math.sin(t / 24) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-560} r={36} />
				<path d="M-30,-584 C-30,-640 30,-640 30,-584 Z" />
				<path d="M18,-626 C40,-660 70,-650 80,-620 L74,-612 C64,-636 46,-640 26,-614 Z" />
			</g>
			<path d="M-16,-528 L16,-528 C66,-520 100,-498 110,-456 L156,-300 C166,-266 150,-244 118,-246 L136,0 L-136,0 L-118,-246 C-150,-244 -166,-266 -156,-300 L-110,-456 C-100,-498 -66,-520 -16,-528 Z" />
			<path d={`M-10,-440 L${16 + arm * 60},-${560 + arm * 40} L${26 + arm * 60},-${556 + arm * 40} L4,-436 Z`} />
		</g>
	);
};

// 女帝（宝冠と長い衣。座る）
export const Empress: React.FC<{readonly t: number}> = ({t}) => {
	const b = Math.sin(t / 28) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-470} r={36} />
				<path d="M-40,-490 L-46,-560 L-26,-530 L-14,-580 L0,-536 L14,-580 L26,-530 L46,-560 L40,-490 Z" />
				<path d="M-36,-470 C-60,-400 -66,-340 -58,-300 L-40,-300 C-44,-360 -40,-410 -30,-450 Z M36,-470 C60,-400 66,-340 58,-300 L40,-300 C44,-360 40,-410 30,-450 Z" />
			</g>
			<path d="M-70,-430 C-130,-380 -150,-280 -150,-180 C-210,-120 -240,-60 -250,0 L250,0 C240,-60 210,-120 150,-180 C150,-280 130,-380 70,-430 Z" />
		</g>
	);
};

// 王（男）：頭巾風の冠、長い衣、立つ
export const King: React.FC<{readonly t: number}> = ({t}) => {
	const b = Math.sin(t / 25 + 2) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-570} r={38} />
				<path d="M-40,-590 L-30,-650 L30,-650 L40,-590 Z" />
				<rect x={-70} y={-662} width={140} height={14} rx={6} />
				<path d="M-24,-542 C-26,-500 0,-480 0,-480 C0,-480 26,-500 24,-542 Z" />
			</g>
			<path d="M-84,-520 C-140,-470 -158,-360 -150,-250 L-186,0 L186,0 L150,-250 C158,-360 140,-470 84,-520 Z" />
			<path d="M-10,-470 L40,-330 L52,-334 L4,-474 Z" />
		</g>
	);
};

// 兵（兜と槍）
export const Soldier: React.FC<{readonly t: number; readonly step?: number}> = ({t, step = 0}) => {
	const g = Math.sin(t / 5 + step) * 14;
	return (
		<g>
			<circle cx={0} cy={-520} r={32} />
			<path d="M-40,-524 C-40,-580 40,-580 40,-524 L52,-516 L-52,-516 Z" />
			<path d={`M-60,-480 C-90,-420 -96,-320 -84,-250 L${-70 + g},0 L${-30 + g},0 L-10,-220 L10,-220 L${30 - g},0 L${70 - g},0 L84,-250 C96,-320 90,-420 60,-480 Z`} />
			<path d="M70,-760 L78,-760 L86,-60 L78,-60 Z M74,-800 L90,-760 L62,-760 Z" />
		</g>
	);
};

// 人（素朴な人影）
export const Person: React.FC<{readonly t: number; readonly k?: number}> = ({t, k = 0}) => (
	<g>
		<circle cx={0} cy={-512 + Math.sin(t / 20 + k) * 2} r={36} />
		<path d="M-14,-480 L14,-480 L16,-462 C58,-456 84,-440 92,-406 L110,-240 L94,-236 L82,-340 L78,-180 L98,0 L-98,0 L-78,-180 L-82,-340 L-94,-236 L-110,-240 L-92,-406 C-84,-440 -58,-456 -16,-462 Z" />
	</g>
);

// 手を合わせる人（ひざまずく、横向き）
export const Prayer: React.FC<{readonly t: number; readonly k?: number}> = ({t, k = 0}) => {
	const bow = Math.sin(t / 30 + k) * 3;
	return (
		<g transform={`rotate(${bow} 0 -100)`}>
			<circle cx={14} cy={-262} r={30} />
			<path d="M-50,-228 C-80,-200 -96,-130 -100,-60 L-120,0 L80,0 L60,-60 C50,-140 40,-200 20,-230 Z" />
			<path d="M30,-200 L74,-252 L84,-244 L46,-190 Z" />
		</g>
	);
};

// 赤子（くるまれた姿）
export const Baby: React.FC = () => (
	<g>
		<circle cx={-34} cy={-12} r={18} />
		<path d="M-20,-28 C20,-36 56,-26 60,-8 C62,10 30,18 -14,8 Z" />
	</g>
);

// 馬（右向き）。gallop で四肢を前後に伸ばす（空を駆ける）。white で脚の先を白くする
export const HorseShape: React.FC<{readonly t: number; readonly gallop?: boolean}> = ({t, gallop = false}) => {
	const g = Math.sin(t / 4) * (gallop ? 10 : 6);
	return (
		<g>
			<path d="M-160,-240 C-120,-292 80,-296 130,-262 L198,-332 C212,-352 244,-352 256,-326 L264,-300 L232,-290 L202,-242 C182,-206 150,-196 120,-200 L-130,-200 C-166,-206 -182,-226 -160,-240 Z" />
			<path d="M196,-340 L206,-372 L216,-342 Z" />
			<path d={`M-164,-236 Q${-230},${-250 + g} ${-268},${-214 + g} L-258,-206 Q-226,-226 -160,-222 Z`} />
			<path d="M120,-262 C150,-300 176,-326 196,-336 L188,-316 C170,-300 150,-280 132,-252 Z" />
			{gallop ? (
				<g>
					<path d={`M96,-210 L${206 + g},-${156 + g} L${270 + g},-${128 + g} L${264 + g},-${112 + g} L${196 + g},-${136 + g} L80,-196 Z`} />
					<path d={`M70,-206 L${170 - g},-${130 - g} L${230 - g},-${94 - g} L${222 - g},-${80 - g} L${160 - g},-${112 - g} L58,-192 Z`} />
					<path d={`M-110,-206 L${-210 - g},-${168 - g} L${-290 - g},-${168 - g} L${-290 - g},-${152 - g} L${-206 - g},-${150 - g} L-122,-190 Z`} />
					<path d={`M-140,-210 L${-230 + g},-${140 + g} L${-300 + g},-${120 + g} L${-300 + g},-${104 + g} L${-226 + g},-${122 + g} L-150,-192 Z`} />
				</g>
			) : (
				<path d={`M-130,-205 L${-150 + g},0 L${-128 + g},0 L-100,-200 Z M-70,-205 L${-60 - g},0 L${-40 - g},0 L-45,-200 Z M70,-205 L${60 + g},0 L${82 + g},0 L95,-200 Z M120,-205 L${140 - g},0 L${160 - g},0 L145,-200 Z`} />
			)}
		</g>
	);
};
export const HorseSocks: React.FC<{readonly t: number}> = ({t}) => {
	const g = Math.sin(t / 4) * 10;
	return (
		<g fill="#f4f1ea">
			<path d={`M${226 + g},-${148 + g} L${270 + g},-${128 + g} L${264 + g},-${112 + g} L${222 + g},-${130 + g} Z`} />
			<path d={`M${190 - g},-${118 - g} L${230 - g},-${94 - g} L${222 - g},-${80 - g} L${182 - g},-${104 - g} Z`} />
			<path d={`M${-250 - g},-${168 - g} L${-290 - g},-${168 - g} L${-290 - g},-${152 - g} L${-250 - g},-${152 - g} Z`} />
			<path d={`M${-262 + g},-${131 + g} L${-300 + g},-${120 + g} L${-300 + g},-${104 + g} L${-262 + g},-${114 + g} Z`} />
		</g>
	);
};

// 救世観音のような立像（写実ではなく、穏やかな仏像のシルエット）。足もとが原点、高さ約800
export const KannonFigure: React.FC<{readonly glow: number}> = ({glow}) => (
	<g>
		{/* 光背（炎の形） */}
		<path d="M0,-810 C70,-760 170,-700 168,-600 C166,-520 100,-470 0,-462 C-100,-470 -166,-520 -168,-600 C-170,-700 -70,-760 0,-810 Z" fill="url(#sa-gold)" opacity={0.92} />
		<path d="M0,-780 C60,-736 146,-686 144,-600 C142,-532 86,-492 0,-486 C-86,-492 -142,-532 -144,-600 C-146,-686 -60,-736 0,-780 Z" fill="none" stroke="#fff1c0" strokeWidth={3} opacity={0.5} />
		{[...Array(9)].map((_, i) => {
			const a = (-150 + i * 37.5) * (Math.PI / 180);
			return <path key={i} d={`M${Math.cos(a) * 70},${-600 + Math.sin(a) * 70} Q${Math.cos(a + 0.2) * 110},${-600 + Math.sin(a + 0.2) * 110} ${Math.cos(a) * 140},${-600 + Math.sin(a) * 140}`} stroke="#fff3cf" strokeWidth={4} fill="none" opacity={0.35} />;
		})}
		{/* 両わきに広がる天衣（ひれ） */}
		<path d="M-96,-470 C-130,-360 -150,-220 -200,-60 L-170,-40 C-140,-160 -120,-300 -84,-420 Z" fill="url(#sa-goldV)" />
		<path d="M96,-470 C130,-360 150,-220 200,-60 L170,-40 C140,-160 120,-300 84,-420 Z" fill="url(#sa-goldV)" />
		{/* 体と衣 */}
		<path d="M-60,-520 C-100,-500 -112,-440 -110,-360 L-130,-40 L130,-40 L110,-360 C112,-440 100,-500 60,-520 Z" fill="url(#sa-gold)" />
		{[...Array(7)].map((_, i) => (
			<path key={i} d={`M${-100 + i * 6},${-300 + i * 34} Q0,${-260 + i * 34} ${100 - i * 6},${-300 + i * 34}`} stroke="#7a5214" strokeWidth={3} fill="none" opacity={0.5} />
		))}
		{/* 胸の前で宝珠を包む両手 */}
		<path d="M-50,-430 C-60,-390 -30,-360 0,-360 C30,-360 60,-390 50,-430 C30,-400 -30,-400 -50,-430 Z" fill="#f7d987" />
		<circle cx={0} cy={-410} r={22} fill="#fff6d6" />
		{/* 頭と宝冠 */}
		<path d="M-26,-540 L26,-540 L22,-512 L-22,-512 Z" fill="#d9aa4c" />
		<ellipse cx={0} cy={-596} rx={46} ry={56} fill="url(#sa-goldV)" />
		<path d="M-56,-640 L-50,-700 L-28,-668 L-14,-730 L0,-680 L14,-730 L28,-668 L50,-700 L56,-640 Z" fill="#f0c968" stroke="#8a5d18" strokeWidth={2} />
		{/* 穏やかな顔（閉じた目、ほほえみ） */}
		<path d="M-26,-604 Q-16,-596 -6,-604" stroke="#6b4510" strokeWidth={3} fill="none" />
		<path d="M6,-604 Q16,-596 26,-604" stroke="#6b4510" strokeWidth={3} fill="none" />
		<path d="M0,-600 L-4,-578 L4,-578" stroke="#8a5d18" strokeWidth={2} fill="none" />
		<path d="M-12,-562 Q0,-554 12,-562" stroke="#6b4510" strokeWidth={3} fill="none" />
		<ellipse cx={0} cy={-610} rx={30} ry={34} fill="#fff4cc" opacity={0.25 + glow * 0.3} />
		{/* 台座（蓮） */}
		<path d="M-150,-40 C-140,-10 -80,6 0,6 C80,6 140,-10 150,-40 Z" fill="#b88a34" />
		{[...Array(7)].map((_, i) => (
			<path key={i} d={`M${-150 + i * 50},-40 Q${-125 + i * 50},-80 ${-100 + i * 50},-40`} fill="#d6a74a" stroke="#7a5214" strokeWidth={2} />
		))}
	</g>
);

// 布にくるまれた像（繭の形）
export const COCOON = 'M-180,-10 C-210,-300 -200,-600 -160,-740 Q0,-860 160,-740 C200,-600 210,-300 180,-10 Z';

// ============================================================
// 1. ClothUnwrap：布でぐるぐる巻かれた像。布がほどけ、金色の顔が現れる
// ============================================================
export const ClothUnwrap: React.FC<{readonly reveal?: boolean}> = ({reveal = true}) => {
	const {t, ph} = useBeat();
	const u = reveal ? ph(0.12, 0.82, (q) => q) : 0;
	const cut = -860 + u * 880; // 布が残っている上端（像の座標）
	const glow = reveal ? ph(0.3, 0.95) : 0;
	const fear = reveal ? ph(0.2, 0.5) : 0.25 + Math.sin(t / 30) * 0.05;
	const flick = 0.85 + Math.sin(t / 3.1) * 0.06 + Math.sin(t / 5.7) * 0.05;
	const S = 0.88;
	const X = 960;
	const Y = 860;
	return (
		<Frame bg="hall" push={reveal ? 0.12 : 0.08} origin={[960, 360]}>
			{/* 堂の内部：柱と格子の影 */}
			{[...Array(8)].map((_, i) => (
				<rect key={i} x={120 + i * 240} y={0} width={34} height={1080} fill="#0a0704" opacity={0.7} />
			))}
			<rect x={0} y={860} width={1920} height={220} fill="#0d0905" />
			<ellipse cx={X} cy={Y + 10} rx={520} ry={60} fill="#3a2810" opacity={0.6} />
			{/* 灯明の光 */}
			<circle cx={380} cy={560} r={260} fill="#ffb860" opacity={0.18 * flick} filter="url(#sa-soft)" />
			<circle cx={1540} cy={560} r={260} fill="#ffb860" opacity={0.18 * flick} filter="url(#sa-soft)" />
			<circle cx={X} cy={380} r={420} fill="#ffe2a0" opacity={0.08 + glow * 0.4} filter="url(#sa-soft)" />
			{/* 光の筋 */}
			<g opacity={glow * 0.5}>
				{[...Array(12)].map((_, i) => {
					const a = (i / 12) * Math.PI * 2 + t / 300;
					return <path key={i} d={`M${X},${Y - 600 * S} L${X + Math.cos(a) * 1100},${Y - 600 * S + Math.sin(a) * 1100} L${X + Math.cos(a + 0.05) * 1100},${Y - 600 * S + Math.sin(a + 0.05) * 1100} Z`} fill="#fff1c4" opacity={0.18} />;
				})}
			</g>
			<g transform={`translate(${X} ${Y}) scale(${S})`}>
				<defs>
					<clipPath id="cu-cloth">
						<rect x={-400} y={cut} width={800} height={1000} />
					</clipPath>
					<clipPath id="cu-shape">
						<path d={COCOON} />
					</clipPath>
				</defs>
				<KannonFigure glow={glow} />
				{/* 巻かれた布 */}
				<g clipPath="url(#cu-cloth)">
					<path d={COCOON} fill="#e9e3d3" />
					<g clipPath="url(#cu-shape)">
						{[...Array(30)].map((_, i) => {
							const y = -880 + i * 32 + ((t * 0.15) % 32) * (reveal ? 0 : 1) * 0;
							return <path key={i} d={`M-260,${y} L260,${y + 70}`} stroke="#b9b09a" strokeWidth={5} opacity={0.55} />;
						})}
						<path d={COCOON} fill="none" stroke="#9e957f" strokeWidth={10} />
						<rect x={-260} y={-880} width={150} height={900} fill="#000" opacity={0.18} />
						<rect x={120} y={-880} width={150} height={900} fill="#000" opacity={0.22} />
					</g>
				</g>
				{/* ほどけていく布の帯 */}
				{reveal && u > 0 && u < 0.99 ? (
					<path
						d={`M${170 - u * 20},${cut + 10} C${300 + Math.sin(t / 9) * 40},${cut + 80} ${360},${cut + 260 + Math.sin(t / 7) * 30} ${260 + Math.sin(t / 11) * 40},${-20} L${300 + Math.sin(t / 11) * 40},${-10} C${400},${cut + 260} ${340 + Math.sin(t / 9) * 40},${cut + 60} ${180 - u * 20},${cut - 20} Z`}
						fill="#e9e3d3"
						stroke="#a79d86"
						strokeWidth={3}
					/>
				) : null}
				{/* 足もとにたまる布 */}
				{reveal ? <ellipse cx={240} cy={-10} rx={40 + u * 150} ry={14 + u * 40} fill="#ddd6c4" stroke="#a79d86" strokeWidth={3} /> : null}
			</g>
			{/* 恐れて見守る僧侶たち */}
			{[
				[300, 1000, 0.62, false],
				[520, 1030, 0.52, false],
				[1620, 1000, 0.62, true],
				[1400, 1030, 0.52, true],
			].map(([x, y, s, f], i) => (
				<Sil key={i} x={x as number} y={y as number} s={s as number} flip={f as boolean} rim="#ffc777">
					<Monk t={t + i * 11} fear={fear * (0.7 + i * 0.1)} pray={!reveal && i % 2 === 1} />
				</Sil>
			))}
			<Dust t={t} color="#ffe6b0" />
		</Frame>
	);
};

// ============================================================
// 2. MonksFear：夢殿の扉の前。顔色を変える僧侶たちと、扉を開けさせる洋装の男と若い日本人
// ============================================================
export const Doors: React.FC<{readonly open: number; readonly x: number; readonly y: number; readonly w: number; readonly h: number}> = ({open, x, y, w, h}) => {
	const half = w / 2;
	const leaf = (side: -1 | 1) => {
		const k = 1 - open * 0.85;
		const x0 = side < 0 ? x - half : x + half;
		const wd = half * k;
		const lx = side < 0 ? x0 : x0 - wd;
		return (
			<g>
				<rect x={lx} y={y} width={wd} height={h} fill="url(#sa-wood)" stroke="#120a04" strokeWidth={4} />
				{[...Array(6)].map((_, r) =>
					[...Array(3)].map((__, c) => <circle key={`${r}-${c}`} cx={lx + wd * (0.22 + c * 0.28)} cy={y + h * (0.1 + r * 0.16)} r={6 * k + 1} fill="#c9a256" opacity={0.85} />),
				)}
				<rect x={lx} y={y + h * 0.46} width={wd} height={10} fill="#1a0f06" />
			</g>
		);
	};
	return (
		<g>
			<rect x={x - half} y={y} width={w} height={h} fill="#1a1208" />
			<ellipse cx={x} cy={y + h * 0.55} rx={w * 0.45} ry={h * 0.5} fill="#ffe1a0" opacity={open * 0.55} filter="url(#sa-soft)" />
			<g transform={`translate(${x} ${y + h}) scale(${(h * 0.9) / 860})`} opacity={open * 0.9}>
				<defs>
					<clipPath id="sa-door-cocoon">
						<path d={COCOON} />
					</clipPath>
				</defs>
				<path d={COCOON} fill="#d9d2c0" />
				<g clipPath="url(#sa-door-cocoon)">
					{[...Array(26)].map((_, i) => (
						<path key={i} d={`M-200,${-860 + i * 33} L200,${-800 + i * 33}`} stroke="#9e957f" strokeWidth={6} opacity={0.6} />
					))}
				</g>
			</g>
			{leaf(-1)}
			{leaf(1)}
		</g>
	);
};

export const MonksFear: React.FC = () => {
	const {t, ph} = useBeat();
	const open = ph(0.45, 0.95);
	const fear = ph(0.15, 0.45);
	const point = ph(0.05, 0.3);
	return (
		<Frame bg="night" push={0.08} origin={[960, 520]}>
			<Stars t={t} n={70} h={260} />
			<circle cx={1650} cy={140} r={46} fill="#f6ecd2" opacity={0.85} />
			<circle cx={1650} cy={140} r={120} fill="#f6ecd2" opacity={0.12} filter="url(#sa-soft)" />
			{/* 八角の堂：屋根と壁 */}
			<path d="M460,330 L960,170 L1460,330 L1400,350 L520,350 Z" fill="#0b0f18" stroke="#2a3346" strokeWidth={3} />
			<path d="M940,170 L960,100 L980,170 Z" fill={GOLD} opacity={0.6} />
			<rect x={560} y={350} width={800} height={520} fill="#120f0c" />
			<rect x={560} y={350} width={30} height={520} fill="#241a10" />
			<rect x={1330} y={350} width={30} height={520} fill="#241a10" />
			<Doors open={open} x={960} y={420} w={420} h={450} />
			{/* 扉からこぼれる光 */}
			<path d={`M${960 - 210 * open},870 L${960 + 210 * open},870 L${960 + 700 * open},1080 L${960 - 700 * open},1080 Z`} fill="#ffe2a0" opacity={0.35 * open} />
			<rect x={0} y={870} width={1920} height={210} fill="#07080b" />
			{/* 僧侶たち（左）：後ずさり */}
			{[0, 1, 2].map((i) => (
				<Sil key={i} x={260 + i * 150 - fear * 60} y={1000 + i * 8} s={0.62 - i * 0.04} rim="#9fb4e0">
					<Monk t={t + i * 13} fear={fear * (1 - i * 0.15)} />
				</Sil>
			))}
			{/* 洋装の男と若い日本人（右）：扉を開けさせる */}
			<Sil x={1420} y={1010} s={0.74} rim="#ffd9a0" flip>
				<Westerner t={t} point={point} />
			</Sil>
			<Sil x={1640} y={1010} s={0.64} rim="#ffd9a0" flip>
				<Youth t={t} />
			</Sil>
			<Dust t={t} n={26} color="#dfe8ff" />
		</Frame>
	);
};

// ============================================================
// 3. HeightCompare：179cmの像と、飛鳥時代の人の人影。目盛りが179までカウントアップ
// ============================================================
export const HeightCompare: React.FC = () => {
	const {t, ph} = useBeat();
	const k = 3.9; // 1cmあたりの高さ（px）
	const ground = 860;
	const grow = ph(0.08, 0.55);
	const cm = Math.round(179 * grow);
	const person = ph(0.35, 0.6);
	return (
		<Frame bg="hall" push={0.05} origin={[960, 500]}>
			<rect x={0} y={ground} width={1920} height={220} fill="#0d0905" />
			<line x1={200} y1={ground} x2={1720} y2={ground} stroke="#5a4426" strokeWidth={3} />
			{/* 目盛り */}
			<line x1={420} y1={ground} x2={420} y2={ground - 200 * k} stroke="#8e7a58" strokeWidth={4} />
			{[...Array(21)].map((_, i) => {
				const y = ground - i * 10 * k;
				const big = i % 5 === 0;
				return (
					<g key={i}>
						<line x1={big ? 380 : 398} y1={y} x2={420} y2={y} stroke="#8e7a58" strokeWidth={big ? 4 : 2} />
						{big && i > 0 ? (
							<text x={366} y={y + 12} textAnchor="end" fontFamily={gothicFamily} fontWeight={700} fontSize={34} fill="#a8946c">
								{i * 10}
							</text>
						) : null}
					</g>
				);
			})}
			{/* 高さの線（上がっていく） */}
			<line x1={420} y1={ground - cm * k} x2={1560} y2={ground - cm * k} stroke={GOLD} strokeWidth={4} strokeDasharray="18 12" opacity={0.9} />
			<rect x={420} y={ground - cm * k} width={18} height={cm * k} fill={GOLD} opacity={0.5} />
			{/* 像（179cm） */}
			<circle cx={900} cy={ground - 100 * k} r={360} fill="#ffdca0" opacity={0.12 + grow * 0.15} filter="url(#sa-soft)" />
			<g transform={`translate(900 ${ground}) scale(${(179 * k) / 810})`} opacity={interpolate(grow, [0, 0.15], [0.3, 1], clamp)}>
				<KannonFigure glow={grow} />
			</g>
			{/* 比べる人影：古墳〜奈良時代の男性の平均（人骨からの推定、およそ163cm） */}
			<g opacity={person}>
				<Sil x={1340} y={ground} s={(163 * k) / 548} rim="#ffd9a0">
					<Person t={t} />
				</Sil>
				<line x1={1200} y1={ground - 163 * k} x2={1480} y2={ground - 163 * k} stroke="#efe2c4" strokeWidth={3} strokeDasharray="10 8" />
				<Txt x={1200} y={ground - 163 * k + 56} size={56} color="#efe2c4" anchor="end">
					163
				</Txt>
				<Txt x={1340} y={ground - 163 * k - 24} size={38} color="#cbb98f">
					当時の男性の平均
				</Txt>
			</g>
			<Txt x={1580} y={ground - 179 * k + 20} size={120} color={GOLD_SOFT} anchor="start" glow>
				{cm}
			</Txt>
			<Txt x={1580} y={ground - 179 * k + 100} size={60} color="#efe2c4" anchor="start">
				センチ
			</Txt>
			<Dust t={t} n={24} />
		</Frame>
	);
};

// ============================================================
// 4. YearsHidden：1227年→1884年。扉の奥の秘仏の上を年が流れ、「650年以上」
// ============================================================
export const YearsHidden: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.06, 0.72, easeIO);
	const year = Math.round(1227 + (1884 - 1227) * q);
	const end = ph(0.75, 0.88);
	const x0 = 260;
	const x1 = 1660;
	const bx = x0 + (x1 - x0) * q;
	return (
		<Frame bg="night" push={0.07} origin={[960, 480]}>
			{/* 扉の奥：布に包まれた秘仏が、細い光の中に */}
			<rect x={700} y={250} width={520} height={480} fill="#0d0b08" stroke="#3d2b17" strokeWidth={10} />
			<rect x={715} y={265} width={490} height={450} fill="#1b140b" />
			<g transform="translate(960 715) scale(0.5)" opacity={0.85}>
				<path d={COCOON} fill="#8c8576" />
				{[...Array(28)].map((_, i) => (
					<path key={i} d={`M-180,${-860 + i * 32} L180,${-800 + i * 32}`} stroke="#5d574a" strokeWidth={6} opacity={0.6} />
				))}
			</g>
			<rect x={715} y={265} width={490} height={450} fill="#000" opacity={0.35 + Math.sin(t / 40) * 0.05} />
			{/* 格子（扉） */}
			{[...Array(9)].map((_, i) => (
				<rect key={i} x={715 + i * 61} y={265} width={8} height={450} fill="#2a1d10" />
			))}
			{[...Array(5)].map((_, i) => (
				<rect key={i} x={715} y={265 + i * 112} width={490} height={8} fill="#2a1d10" />
			))}
			{/* 流れていく年 */}
			{[...Array(14)].map((_, i) => {
				const yr = 1240 + i * 47;
				const show = interpolate(year, [yr - 30, yr, yr + 60], [0, 1, 0], clamp);
				const x = 1500 - ((t * 2.2 + i * 160) % 1300);
				return (
					<text key={i} x={x} y={330 + (i % 5) * 90} fontFamily={minchoFamily} fontWeight={800} fontSize={54} fill={GOLD_SOFT} opacity={show * 0.35}>
						{yr}
					</text>
				);
			})}
			{/* 大きな年号 */}
			<Txt x={960} y={190} size={136} color={GOLD_SOFT} glow>
				{`${year}年`}
			</Txt>
			{/* 時間の帯 */}
			<line x1={x0} y1={800} x2={x1} y2={800} stroke="#2f3a52" strokeWidth={10} strokeLinecap="round" />
			<line x1={x0} y1={800} x2={bx} y2={800} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
			{[1300, 1400, 1500, 1600, 1700, 1800].map((y) => {
				const x = x0 + ((y - 1227) / (1884 - 1227)) * (x1 - x0);
				return <line key={y} x1={x} y1={786} x2={x} y2={814} stroke="#4c5a78" strokeWidth={4} />;
			})}
			<circle cx={bx} cy={800} r={16} fill={GOLD_SOFT} />
			<circle cx={bx} cy={800} r={34} fill={GOLD} opacity={0.3} filter="url(#sa-glow)" />
			<Txt x={x0} y={862} size={44} color="#d7c9a8">
				1227
			</Txt>
			<Txt x={x1} y={862} size={44} color="#d7c9a8" opacity={ph(0.6, 0.72)}>
				1884
			</Txt>
			{/* 650年以上 */}
			<g opacity={end}>
				<rect x={0} y={420} width={1920} height={200} fill="#03050b" opacity={0.78} />
				<line x1={360} y1={420} x2={1560} y2={420} stroke={GOLD} strokeWidth={2} opacity={0.6} />
				<line x1={360} y1={620} x2={1560} y2={620} stroke={GOLD} strokeWidth={2} opacity={0.6} />
				<Txt x={960} y={572} size={150} color={GOLD_SOFT} glow>
					{`${Math.round(650 * end)}年以上`}
				</Txt>
			</g>
		</Frame>
	);
};

// ============================================================
// 5. NameTimeline：574誕生→622死去→720日本書紀（厩戸豊聡耳皇子）→751懐風藻（聖徳太子）
// ============================================================
export const NameTimeline: React.FC = () => {
	const {t, ph} = useBeat();
	const yx = (y: number) => 200 + ((y - 560) / (770 - 560)) * 1520;
	const Y = 560;
	const stops = [
		{y: 574, ev: '誕生', at: 0.04},
		{y: 622, ev: '死去', at: 0.2},
		{y: 720, ev: '日本書紀', name: '厩戸豊聡耳皇子', at: 0.38},
		{y: 751, ev: '懐風藻', at: 0.6},
	];
	const line = ph(0.02, 0.65, easeIO);
	const gold = ph(0.66, 0.82);
	return (
		<Frame bg="ink" push={0.05} pan={-60} origin={[1300, 520]}>
			<Dust t={t} n={30} />
			<line x1={150} y1={Y} x2={1770} y2={Y} stroke="#38332a" strokeWidth={8} strokeLinecap="round" />
			<line x1={150} y1={Y} x2={150 + 1620 * line} y2={Y} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
			{stops.map((s, i) => {
				const o = ph(s.at, s.at + 0.08);
				const x = yx(s.y);
				const shown = Math.round(interpolate(o, [0, 1], [s.y - 40, s.y]));
				return (
					<g key={i} opacity={o} transform={`translate(0 ${(1 - o) * 20})`}>
						<circle cx={x} cy={Y} r={18} fill={i === 3 ? GOLD_SOFT : GOLD} />
						<circle cx={x} cy={Y} r={36} fill={GOLD} opacity={0.25} filter="url(#sa-glow)" />
						<Txt x={x} y={Y - 50} size={62} color={GOLD_SOFT}>
							{`${shown}`}
						</Txt>
						<Txt x={x} y={Y + 76} size={44} color="#efe4cc" gothic>
							{s.ev}
						</Txt>
						{s.name ? (
							<Txt x={x} y={Y + 156} size={52} color="#fbf3df">
								{s.name}
							</Txt>
						) : null}
					</g>
				);
			})}
			{/* 約100年 */}
			<g opacity={ph(0.42, 0.5)}>
				<path d={`M${yx(622)},${Y + 196} L${yx(622)},${Y + 216} L${yx(720)},${Y + 216} L${yx(720)},${Y + 196}`} fill="none" stroke={SHU_SOFT} strokeWidth={4} />
				<Txt x={(yx(622) + yx(720)) / 2} y={Y + 270} size={44} color={SHU_SOFT} gothic>
					約100年
				</Txt>
			</g>
			{/* 聖徳太子（金色で現れる） */}
			<g opacity={gold}>
				<line x1={yx(751)} y1={Y - 120} x2={yx(751)} y2={Y - 190} stroke={GOLD} strokeWidth={4} />
				<circle cx={yx(751) - 60} cy={300} r={240 * gold} fill="#ffd98a" opacity={0.18} filter="url(#sa-soft)" />
				<g transform={`translate(${yx(751) - 60} 330) scale(${0.9 + gold * 0.1})`}>
					<Txt x={0} y={0} size={110} color={GOLD_SOFT} glow spacing={0.06}>
						聖徳太子
					</Txt>
				</g>
			</g>
		</Frame>
	);
};

// ============================================================
// 6. StableBirth：厩の戸の前で生まれる赤子。右に「飼い葉おけの赤子」を重ねて比べる
// ============================================================
const StableScene: React.FC<{readonly t: number; readonly kind: 'umaya' | 'manger'}> = ({t, kind}) => (
	<g>
		{/* 小屋 */}
		<path d="M-360,-520 L0,-700 L360,-520 Z" fill="#120d08" stroke="#2b2014" strokeWidth={4} />
		<rect x={-320} y={-520} width={640} height={520} fill="#0e0a06" />
		{[...Array(9)].map((_, i) => (
			<line key={i} x1={-320 + i * 80} y1={-520} x2={-320 + i * 80} y2={0} stroke="#1c140b" strokeWidth={6} />
		))}
		{kind === 'umaya' ? (
			<g>
				{/* 戸と、のぞく馬 */}
				<rect x={-120} y={-420} width={240} height={420} fill="#2a1c0f" stroke="#4a3320" strokeWidth={6} />
				<rect x={-120} y={-420} width={240} height={30} fill="#3a2716" />
				<g transform="translate(-260 -240) scale(0.55)" fill={INK}>
					<HorseShape t={t} />
				</g>
				{/* 赤子を抱く母 */}
				<circle cx={180} cy={-180} r={160} fill="#ffdca0" opacity={0.25} filter="url(#sa-soft)" />
				<Sil x={170} y={0} s={0.5} rim="#ffdca0">
					<Person t={t} />
				</Sil>
				<g transform="translate(200 -185) scale(1.1)">
					<circle cx={0} cy={-10} r={40} fill="#fff1c4" opacity={0.6} filter="url(#sa-glow)" />
					<g fill="#fff3d0">
						<Baby />
					</g>
				</g>
			</g>
		) : (
			<g>
				{/* 飼い葉おけと赤子、牛、上の星 */}
				<path d="M-150,-120 L150,-120 L110,-30 L-110,-30 Z" fill="#2a1c0f" stroke="#4a3320" strokeWidth={6} />
				<path d="M-110,-30 L-140,0 M110,-30 L140,0" stroke="#4a3320" strokeWidth={10} />
				<circle cx={0} cy={-150} r={150} fill="#ffdca0" opacity={0.25} filter="url(#sa-soft)" />
				<g transform="translate(0 -128) scale(1.3)">
					<circle cx={0} cy={-10} r={40} fill="#fff1c4" opacity={0.6} filter="url(#sa-glow)" />
					<g fill="#fff3d0">
						<Baby />
					</g>
				</g>
				<g transform="translate(-230 0) scale(0.55)" fill={INK}>
					<HorseShape t={t} />
				</g>
				<path d={`M0,-760 L10,-730 L42,-730 L16,-712 L26,-682 L0,-700 L-26,-682 L-16,-712 L-42,-730 L-10,-730 Z`} fill="#fff1c4" opacity={0.8 + Math.sin(t / 9) * 0.15} />
			</g>
		)}
	</g>
);

export const StableBirth: React.FC = () => {
	const {t, ph} = useBeat();
	const split = ph(0.42, 0.6, easeIO);
	const lx = interpolate(split, [0, 1], [960, 500]);
	const ls = interpolate(split, [0, 1], [1.05, 0.86]);
	const right = ph(0.5, 0.68);
	return (
		<Frame bg="night" push={0.04} origin={[960, 540]}>
			<Stars t={t} n={80} h={300} />
			<rect x={0} y={860} width={1920} height={220} fill="#06070a" />
			<g transform={`translate(${lx} 860) scale(${ls})`}>
				<StableScene t={t} kind="umaya" />
			</g>
			<g opacity={right}>
				<rect x={960} y={0} width={960} height={1080} fill="#0a0d16" opacity={0.6} />
				<line x1={960} y1={60} x2={960} y2={860} stroke={GOLD} strokeWidth={3} opacity={0.6} />
				<g transform={`translate(${1420 + (1 - right) * 120} 860) scale(0.86)`}>
					<StableScene t={t} kind="manger" />
				</g>
			</g>
			<Txt x={lx} y={130} size={64} color={GOLD_SOFT} opacity={ph(0.1, 0.2)}>
				厩の戸の前
			</Txt>
			<Txt x={1420} y={130} size={64} color={GOLD_SOFT} opacity={right}>
				飼い葉おけ
			</Txt>
		</Frame>
	);
};

// ============================================================
// 7. TenVoices：10人が一度に話しかけ、中央の皇子が聞き分ける。「10人」→「8人」
// ============================================================
export const TenVoices: React.FC = () => {
	const {t, ph} = useBeat();
	const swap = ph(0.58, 0.68);
	const count = Math.round(10 * ph(0.05, 0.35));
	const people = [...Array(10)].map((_, i) => {
		const side = i < 5 ? -1 : 1;
		const k = i % 5;
		return {x: 960 + side * (260 + k * 150), y: 900 - k * 8 + (k % 2) * 30, s: 0.56 - k * 0.025, side, out: k === 4};
	});
	const head: [number, number] = [960, 900 - 590 * 0.8];
	return (
		<Frame bg="shu" push={0.05} origin={[960, 520]}>
			<circle cx={960} cy={480} r={360} fill="#ffcf8a" opacity={0.12} filter="url(#sa-soft)" />
			<rect x={0} y={880} width={1920} height={200} fill="#080506" />
			{/* 声の筋 */}
			{people.map((p, i) => {
				const on = ph(0.05 + i * 0.025, 0.1 + i * 0.025) * (p.out ? 1 - swap : 1);
				const hy = p.y - 520 * p.s;
				return (
					<path
						key={`v${i}`}
						d={`M${p.x},${hy - 60} Q${(p.x + head[0]) / 2},${hy - 200} ${head[0] + p.side * 40},${head[1]}`}
						stroke={GOLD}
						strokeWidth={3}
						fill="none"
						strokeDasharray="10 14"
						strokeDashoffset={-t * 2}
						opacity={on * 0.55}
					/>
				);
			})}
			{people.map((p, i) => {
				const o = p.out ? 1 - swap : 1;
				const on = ph(0.05 + i * 0.025, 0.1 + i * 0.025);
				const hy = p.y - 520 * p.s;
				return (
					<g key={i} opacity={o}>
						<Sil x={p.x} y={p.y} s={p.s} flip={p.side > 0} rim="#ffb88a">
							<Person t={t} k={i} />
						</Sil>
						<g opacity={on} transform={`translate(${p.x} ${hy - 80})`}>
							<rect x={-52} y={-30} width={104} height={56} rx={26} fill="#f6ecd6" opacity={0.92} />
							<path d={`M${-p.side * 8},24 L${-p.side * 24},44 L${-p.side * 28},22 Z`} fill="#f6ecd6" opacity={0.92} />
							{[0, 1, 2].map((d) => (
								<circle key={d} cx={-26 + d * 26} cy={-2} r={7} fill={SUMI} opacity={0.4 + 0.6 * Math.abs(Math.sin(t / 6 + d + i))} />
							))}
						</g>
					</g>
				);
			})}
			<Sil x={960} y={900} s={0.8} rim="#ffe2a8">
				<Prince t={t} />
			</Sil>
			{/* 聞き分ける：耳もとの光の輪 */}
			{[0, 1, 2].map((r) => {
				const q = ((t / 40 + r / 3) % 1);
				return <circle key={r} cx={head[0]} cy={head[1]} r={40 + q * 120} fill="none" stroke={GOLD_SOFT} strokeWidth={3} opacity={(1 - q) * 0.6 * ph(0.2, 0.3)} />;
			})}
			{/* 人数（書物によって違う） */}
			<g opacity={1 - swap}>
				<Txt x={150} y={200} size={140} color={GOLD_SOFT} anchor="start" glow>
					{`${count}人`}
				</Txt>
				<Txt x={156} y={270} size={44} color="#efe2c4" anchor="start" gothic>
					日本書紀
				</Txt>
			</g>
			<g opacity={swap}>
				<Txt x={150} y={200} size={140} color={SHU_SOFT} anchor="start" glow>
					8人
				</Txt>
				<Txt x={156} y={270} size={44} color="#efe2c4" anchor="start" gothic>
					上宮聖徳法王帝説・伝暦
				</Txt>
			</g>
		</Frame>
	);
};

// ============================================================
// 8. BlackHorseFuji：脚の白い黒い馬に乗った人物が、月夜の富士山の上を東へ飛ぶ
// ============================================================
export const BlackHorseFuji: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0, 1, (v) => v);
	const hx = interpolate(q, [0, 1], [180, 1760]);
	const hy = 720 - Math.sin(q * Math.PI) * 140 + Math.sin(t / 8) * 8;
	return (
		<Frame bg="moon" push={0.04} origin={[960, 600]}>
			<Stars t={t} n={140} h={520} />
			<circle cx={420} cy={170} r={70} fill="#f8f1dc" />
			<circle cx={420} cy={170} r={200} fill="#f8f1dc" opacity={0.15} filter="url(#sa-soft)" />
			{/* 富士山 */}
			<path d="M80,1080 L640,720 C760,640 860,560 920,520 L1080,520 C1140,560 1240,640 1360,720 L1920,1080 Z" fill="#101a2e" />
			<path d="M920,520 L1080,520 C1110,540 1150,570 1190,604 L1150,596 L1120,628 L1080,594 L1040,640 L1000,596 L960,630 L930,592 L880,610 L860,600 C880,570 900,540 920,520 Z" fill="#dfe6f2" />
			<path d="M80,1080 L640,720 C760,640 860,560 920,520 L960,540 C880,600 760,700 600,800 L300,1080 Z" fill="#0b1322" opacity={0.6} />
			{/* 雲 */}
			{[...Array(7)].map((_, i) => {
				const x = ((random(`c${i}`) * 2400 - t * (0.6 + i * 0.12)) % 2400 + 2400) % 2400 - 240;
				const y = 560 + random(`cy${i}`) * 300;
				return <ellipse key={i} cx={x} cy={y} rx={260 + random(`cw${i}`) * 200} ry={40 + random(`ch${i}`) * 26} fill="#9fb0cc" opacity={0.18} filter="url(#sa-glow)" />;
			})}
			{/* 駆ける跡 */}
			{[...Array(18)].map((_, i) => (
				<line key={i} x1={hx - 220 - i * 40} y1={hy - 140 + (i % 4) * 30} x2={hx - 280 - i * 40} y2={hy - 140 + (i % 4) * 30} stroke="#dfe8ff" strokeWidth={3} opacity={0.25 * (1 - i / 18)} />
			))}
			{/* 馬と人物 */}
			<g transform={`translate(${hx} ${hy}) rotate(-6) scale(0.8)`}>
				<g fill="#9fc0ff" filter="url(#sa-glow)" opacity={0.75}>
					<HorseShape t={t} gallop />
				</g>
				<g fill="#040507">
					<HorseShape t={t} gallop />
				</g>
				<HorseSocks t={t} />
				<g transform="translate(-20 -230) scale(0.36)">
					<g fill="#9fc0ff" filter="url(#sa-glow)" opacity={0.75}>
						<Prince t={t} />
					</g>
					<g fill="#040507">
						<Prince t={t} />
					</g>
					<path d={`M-60,-480 C-180,${-500 + Math.sin(t / 6) * 30} -300,${-460 + Math.sin(t / 5) * 40} -420,${-480 + Math.sin(t / 7) * 30} L-410,${-450 + Math.sin(t / 7) * 30} C-300,${-430 + Math.sin(t / 5) * 40} -180,${-470 + Math.sin(t / 6) * 30} -60,-440 Z`} fill="#c9d6f0" opacity={0.5} />
				</g>
			</g>
			{/* 東へ */}
			<g opacity={ph(0.15, 0.3)}>
				<Txt x={1760} y={150} size={64} color={GOLD_SOFT} anchor="end">
					東へ
				</Txt>
				<path d="M1500,190 L1780,190" stroke={GOLD} strokeWidth={4} />
				<path d="M1780,190 L1756,178 L1756,202 Z" fill={GOLD} />
			</g>
		</Frame>
	);
};

// ============================================================
// 9. EmptyTomb：片岡の道ばた（倒れた男に衣をかける）／墓を開けると棺の上にたたまれた衣だけ
// ============================================================
export const EmptyTomb: React.FC<{readonly phase: 'roadside' | 'tomb'}> = ({phase}) => {
	const {t, ph} = useBeat();
	if (phase === 'roadside') {
		const drop = ph(0.25, 0.6, easeIO);
		return (
			<Frame bg="moon" push={0.06} origin={[960, 700]}>
				<Stars t={t} n={60} h={300} />
				<path d="M0,620 C300,560 600,600 960,580 C1300,560 1600,600 1920,560 L1920,1080 L0,1080 Z" fill="#0c1424" />
				<path d="M0,860 C500,820 1300,840 1920,800 L1920,1080 L0,1080 Z" fill="#141a22" />
				{[...Array(6)].map((_, i) => (
					<g key={i} transform={`translate(${120 + i * 340} ${640 + (i % 2) * 20})`} fill="#070b14">
						<rect x={-8} y={-80} width={16} height={80} />
						<ellipse cx={0} cy={-140} rx={70} ry={90} />
					</g>
				))}
				{/* 倒れた男 */}
				<g transform="translate(1100 860)">
					<g fill="#c9b694" filter="url(#sa-glow)" opacity={0.5}>
						<ellipse cx={-150} cy={-30} rx={34} ry={30} />
						<path d="M-120,-50 C-40,-60 120,-60 190,-40 L190,0 L-120,0 Z" />
					</g>
					<g fill={INK}>
						<ellipse cx={-150} cy={-30} rx={34} ry={30} />
						<path d="M-120,-50 C-40,-60 120,-60 190,-40 L190,0 L-120,0 Z" />
					</g>
					{/* かけられる衣（紫） */}
					<path
						d={`M${-110 + (1 - drop) * 60},${-60 - (1 - drop) * 220} C${-20},${-90 - (1 - drop) * 240 + Math.sin(t / 8) * 10 * (1 - drop)} ${120},${-80 - (1 - drop) * 230} ${180 - (1 - drop) * 60},${-56 - (1 - drop) * 220} L${190 - (1 - drop) * 40},${-10 - (1 - drop) * 150} C${80},${-24 - (1 - drop) * 160} ${-20},${-24 - (1 - drop) * 160} ${-100 + (1 - drop) * 40},${-10 - (1 - drop) * 150} Z`}
						fill="#6a3f8a"
						stroke="#a982c4"
						strokeWidth={3}
						opacity={0.95}
					/>
				</g>
				{/* 衣をかける皇子 */}
				<Sil x={860} y={880} s={0.6} rim="#cfe0ff" rotate={drop * 6}>
					<Prince t={t} arm={1 - drop} />
				</Sil>
				<Dust t={t} n={20} color="#dfe8ff" />
			</Frame>
		);
	}
	const open = ph(0.08, 0.4, easeIO);
	const lid = ph(0.42, 0.7, easeIO);
	const shine = ph(0.6, 0.9);
	return (
		<Frame bg="ink" push={0.1} origin={[1000, 560]}>
			{/* 石室の入口から差し込む光 */}
			<rect x={0} y={0} width={1920} height={1080} fill="#0a0907" />
			<path d={`M200,300 L520,300 L1700,1080 L200,1080 Z`} fill="#ffe2a8" opacity={0.08 * open} />
			<rect x={200} y={260} width={320} height={420} fill="#ffe8b8" opacity={0.08 + open * 0.4} />
			<rect x={200 + open * 320} y={260} width={320 * (1 - open)} height={420} fill="#2b2722" stroke="#14110d" strokeWidth={6} />
			{[...Array(8)].map((_, i) => (
				<rect key={i} x={i * 260 - 40} y={180 + (i % 2) * 20} width={250} height={80} fill="#1a1713" stroke="#0c0a08" strokeWidth={4} />
			))}
			{/* 墓をのぞく使い */}
			<Sil x={360} y={680} s={0.5} rim="#ffe2a8" opacity={open}>
				<Person t={t} />
			</Sil>
			{/* 棺：ふたが少しずれて、中は空。ふたの上にたたまれた衣 */}
			<g transform="translate(1160 800)">
				<ellipse cx={40} cy={100} rx={560} ry={60} fill="#000" opacity={0.5} />
				<rect x={-380} y={0} width={760} height={110} fill="#2e251d" stroke="#14100c" strokeWidth={3} />
				<path d="M380,0 L460,-120 L460,-10 L380,110 Z" fill="#221b15" />
				<path d={`M-300,-120 L${-300 + 180 * lid},-120 L${-380 + 180 * lid},0 L-380,0 Z`} fill="#030202" />
				<g transform={`translate(${180 * lid} 0)`}>
					<path d="M-300,-120 L460,-120 L380,0 L-380,0 Z" fill="#4a3d31" stroke="#6a5845" strokeWidth={3} />
					<path d="M-380,0 L380,0 L380,16 L-380,16 Z" fill="#3a2f25" />
					<ellipse cx={20} cy={-60} rx={300} ry={90} fill="#ffe2a8" opacity={0.25 * shine} filter="url(#sa-soft)" />
					{/* たたまれた衣 */}
					<g transform="translate(20 -50)">
						<path d="M-130,10 L120,10 L150,-40 L-100,-40 Z" fill="#6a3f8a" stroke="#c7a4e0" strokeWidth={3} />
						<path d="M-130,10 L120,10 L120,30 L-130,30 Z" fill="#4f2e68" />
						<path d="M-112,-6 L132,-6 M-104,-24 L140,-24" stroke="#c7a4e0" strokeWidth={2} opacity={0.6} />
					</g>
				</g>
			</g>
			<Dust t={t} n={40} />
		</Frame>
	);
};

// ============================================================
// 10. TripleTorii：三本の柱を三角形に組んだ鳥居（三柱鳥居）の立体がゆっくり回る
// ============================================================
export const TripleTorii: React.FC = () => {
	const {t, len} = useBeat();
	const th = (t / len) * Math.PI * 0.9 + 0.3;
	const cx = 960;
	const gy = 760;
	const R = 300;
	const tilt = 0.32;
	const H = 520;
	const pts = [0, 1, 2].map((i) => {
		const a = th + (i * Math.PI * 2) / 3;
		const x = cx + Math.cos(a) * R;
		const z = Math.sin(a);
		const y = gy + z * R * tilt;
		const s = 1 + z * 0.12;
		return {x, y, z, s};
	});
	const beam = (a: (typeof pts)[0], b: (typeof pts)[0], dy: number, w: number, color: string, over = 0) => {
		const ax = a.x + (a.x - b.x) * over;
		const bx = b.x + (b.x - a.x) * over;
		const ay = a.y - H * a.s - dy + (a.y - b.y) * over;
		const by = b.y - H * b.s - dy + (b.y - a.y) * over;
		return <path d={`M${ax},${ay} L${bx},${by} L${bx},${by + w} L${ax},${ay + w} Z`} fill={color} stroke="#1a0503" strokeWidth={2} />;
	};
	const edges: [number, number][] = [
		[0, 1],
		[1, 2],
		[2, 0],
	];
	const sortedEdges = edges.map(([i, j]) => ({i, j, z: (pts[i].z + pts[j].z) / 2})).sort((a, b) => a.z - b.z);
	const sortedPts = pts.map((p, i) => ({...p, i})).sort((a, b) => a.z - b.z);
	const scene = (
		<g>
			{/* 奥の部材から順に描く */}
			{sortedEdges.filter((e) => e.z < 0).map((e) => <g key={`b${e.i}`}>{beam(pts[e.i], pts[e.j], -150, 22, '#6e2016')}</g>)}
			{sortedPts.map((p) => (
				<g key={`p${p.i}`}>
					<rect x={p.x - 20 * p.s} y={p.y - H * p.s} width={40 * p.s} height={H * p.s} fill={p.z < 0 ? '#7a2418' : '#a8331f'} stroke="#1a0503" strokeWidth={2} />
					<rect x={p.x - 20 * p.s} y={p.y - H * p.s} width={14 * p.s} height={H * p.s} fill="#000" opacity={0.25} />
					<rect x={p.x - 28 * p.s} y={p.y - 30 * p.s} width={56 * p.s} height={30 * p.s} fill="#1a1612" />
				</g>
			))}
			{sortedEdges.map((e) => (
				<g key={`k${e.i}`}>
					{e.z >= 0 ? beam(pts[e.i], pts[e.j], -150, 22, '#b0361f') : null}
					{beam(pts[e.i], pts[e.j], 0, 34, e.z < 0 ? '#2a1a12' : '#3a2418', 0.12)}
				</g>
			))}
		</g>
	);
	return (
		<Frame bg="night" push={0.05} origin={[960, 520]}>
			<Stars t={t} n={50} h={240} />
			<circle cx={960} cy={420} r={420} fill="#ffd9a0" opacity={0.1} filter="url(#sa-soft)" />
			{/* 池 */}
			<ellipse cx={960} cy={780} rx={820} ry={170} fill="#0a1526" stroke="#1d2c46" strokeWidth={4} />
			<g transform={`translate(0 ${780 * 2 + 20}) scale(1 -1)`} opacity={0.22}>
				{scene}
			</g>
			{[...Array(6)].map((_, i) => (
				<ellipse key={i} cx={960} cy={780} rx={200 + ((t * 1.2 + i * 110) % 660)} ry={(200 + ((t * 1.2 + i * 110) % 660)) * 0.2} fill="none" stroke="#9fb4d8" strokeWidth={2} opacity={0.12 * (1 - ((t * 1.2 + i * 110) % 660) / 660)} />
			))}
			{/* 中央の組石 */}
			<ellipse cx={960} cy={gy} rx={70} ry={22} fill="#2a2a2e" />
			<path d="M920,760 L940,720 L980,716 L1000,760 Z" fill="#3a3a40" />
			{scene}
		</Frame>
	);
};

// ============================================================
// 11. DavidCharacters：「大闢」（経典）と「大辟」（神社）。門がまえの有無の違い
// ============================================================
export const DavidCharacters: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.04, 0.2);
	const b = ph(0.18, 0.34);
	const ring = ph(0.45, 0.62);
	const ne = ph(0.66, 0.78);
	const pulse = 1 + Math.sin(t / 10) * 0.02;
	const C = 290;
	const ringC = (x: number, y: number) => (
		<circle cx={x} cy={y} r={190 * pulse} fill="none" stroke={SHU} strokeWidth={12} strokeDasharray={`${ring * 1200} 1200`} transform={`rotate(-90 ${x} ${y})`} strokeLinecap="round" />
	);
	return (
		<Frame bg="ink" push={0.05} origin={[960, 520]}>
			<rect x={120} y={230} width={760} height={560} fill="#f0e6cc" opacity={0.06} />
			<rect x={1040} y={230} width={760} height={560} fill="#f0e6cc" opacity={0.06} />
			<g opacity={a}>
				<Txt x={500} y={180} size={60} color={GOLD_SOFT}>
					景教の経典
				</Txt>
				<text x={500} y={650} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={C} fill="#f6ecd6" letterSpacing="0.04em">
					大闢
				</text>
				<Txt x={500} y={850} size={52} color="#efe2c4" gothic opacity={ring}>
					門がまえ あり
				</Txt>
			</g>
			<g opacity={b}>
				<Txt x={1420} y={180} size={60} color={GOLD_SOFT}>
					太秦の神社
				</Txt>
				<text x={1420} y={650} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={C} fill="#f6ecd6" letterSpacing="0.04em">
					大辟
				</text>
				<Txt x={1420} y={850} size={52} color="#efe2c4" gothic opacity={ring}>
					門がまえ なし
				</Txt>
			</g>
			{ringC(651, 545)}
			{ringC(1571, 545)}
			<g opacity={ne} transform={`translate(960 560) scale(${0.8 + ne * 0.2})`}>
				<g stroke={SHU_SOFT} strokeWidth={16} strokeLinecap="round">
					<line x1={-60} y1={-24} x2={60} y2={-24} />
					<line x1={-60} y1={24} x2={60} y2={24} />
					<line x1={30} y1={-70} x2={-30} y2={70} />
				</g>
			</g>
		</Frame>
	);
};

// ============================================================
// 12. SeventeenArticles：巻物が開き、第一条〜第三条が順に現れる
// ============================================================
export const SeventeenArticles: React.FC = () => {
	const {t, ph} = useBeat();
	const unroll = ph(0.02, 0.4, easeIO);
	const R = 1700;
	const L = interpolate(unroll, [0, 1], [R - 60, 220]);
	const arts = [
		{h: '第一条', b: '和を以て貴しと為す', at: 0.2},
		{h: '第二条', b: '篤く三宝を敬え', at: 0.42},
		{h: '第三条', b: '詔を承りては必ず謹め', at: 0.64},
	];
	return (
		<Frame bg="hall" push={0.05} origin={[1100, 500]}>
			<Dust t={t} n={30} />
			{/* 紙 */}
			<rect x={L} y={110} width={R - L} height={770} fill="url(#sa-paper)" />
			<rect x={L} y={110} width={R - L} height={770} fill="none" stroke="#a88d5c" strokeWidth={3} />
			<rect x={L} y={130} width={R - L} height={4} fill="#b89a5a" opacity={0.6} />
			<rect x={L} y={856} width={R - L} height={4} fill="#b89a5a" opacity={0.6} />
			<defs>
				<clipPath id="sa-17clip">
					<rect x={L} y={100} width={R - L} height={800} />
				</clipPath>
			</defs>
			<g clipPath="url(#sa-17clip)">
				<VText x={1610} y={190} text="憲法十七条" size={52} color={SHU} shown={ph(0.08, 0.2)} />
				{arts.map((a, i) => {
					const x = 1440 - i * 400;
					return (
						<g key={i}>
							<VText x={x} y={190} text={a.h} size={46} color={SHU} shown={ph(a.at, a.at + 0.05)} />
							<VText x={x - 130} y={190} text={a.b} size={62} gap={70} color={SUMI} shown={ph(a.at + 0.04, a.at + 0.2, (q) => q)} />
						</g>
					);
				})}
			</g>
			{/* 軸 */}
			<rect x={R} y={90} width={36} height={810} fill="#3a2410" />
			<rect x={R - 4} y={70} width={44} height={26} rx={6} fill="url(#sa-gold)" />
			<rect x={R - 4} y={894} width={44} height={26} rx={6} fill="url(#sa-gold)" />
			<g>
				<rect x={L - 50} y={96} width={50} height={798} rx={10} fill="#d9c9a2" />
				<rect x={L - 50} y={96} width={50} height={798} rx={10} fill="#000" opacity={0.25} />
				<rect x={L - 48} y={76} width={46} height={26} rx={6} fill="url(#sa-gold)" />
				<rect x={L - 48} y={888} width={46} height={26} rx={6} fill="url(#sa-gold)" />
			</g>
		</Frame>
	);
};

// ============================================================
// 13. SuiLetter：「日出處天子致書日沒處天子無恙」。東の太陽と西の太陽。最後に「天子」に朱の丸
// ============================================================
export const SuiLetter: React.FC = () => {
	const {t, ph} = useBeat();
	const write = ph(0.12, 0.6, (q) => q);
	const ring = ph(0.7, 0.85);
	const sunUp = ph(0.02, 0.5);
	const col1 = '日出處天子致書';
	const col2 = '日沒處天子無恙';
	const g = 92;
	const y0 = 200;
	const ringAt = (x: number) => (
		<ellipse cx={x} cy={y0 + 3.5 * g} rx={66} ry={118} fill="none" stroke={SHU} strokeWidth={9} strokeDasharray={`${ring * 700} 700`} strokeLinecap="round" opacity={0.95} />
	);
	return (
		<Frame bg="night" push={0.05} origin={[960, 480]}>
			{/* 東（右）：昇る太陽と海 */}
			<rect x={1290} y={0} width={630} height={1080} fill="#2a1a10" opacity={0.25} />
			<circle cx={1640} cy={620 - sunUp * 220} r={110} fill="#ffcf6a" />
			<circle cx={1640} cy={620 - sunUp * 220} r={260} fill="#ffb84a" opacity={0.25} filter="url(#sa-soft)" />
			{[...Array(10)].map((_, i) => {
				const a = (i / 10) * Math.PI * 2 + t / 200;
				const cy = 620 - sunUp * 220;
				return <line key={i} x1={1640 + Math.cos(a) * 140} y1={cy + Math.sin(a) * 140} x2={1640 + Math.cos(a) * 210} y2={cy + Math.sin(a) * 210} stroke="#ffd98a" strokeWidth={6} opacity={0.5} />;
			})}
			{/* 西（左）：沈む太陽 */}
			<circle cx={280} cy={420 + sunUp * 220} r={100} fill="#d9603a" />
			<circle cx={280} cy={420 + sunUp * 220} r={240} fill="#c8492c" opacity={0.25} filter="url(#sa-soft)" />
			<rect x={0} y={640} width={1920} height={440} fill="#081120" />
			{[...Array(12)].map((_, i) => (
				<line key={i} x1={(i * 173 + t * 0.8) % 1920} y1={680 + (i % 4) * 40} x2={((i * 173 + t * 0.8) % 1920) + 120} y2={680 + (i % 4) * 40} stroke="#3c5a86" strokeWidth={3} opacity={0.4} />
			))}
			<Txt x={1640} y={210} size={64} color={GOLD_SOFT}>
				東・倭
			</Txt>
			<Txt x={280} y={210} size={64} color="#f2b59c">
				西・隋
			</Txt>
			{/* 手紙 */}
			<rect x={700} y={110} width={520} height={760} fill="url(#sa-paper)" stroke="#a88d5c" strokeWidth={3} />
			<VText x={1040} y={y0} text={col1} size={84} gap={g} shown={interpolate(write, [0, 0.5], [0, 1], clamp)} />
			<VText x={880} y={y0} text={col2} size={84} gap={g} shown={interpolate(write, [0.5, 1], [0, 1], clamp)} />
			{ringAt(1040)}
			{ringAt(880)}
		</Frame>
	);
};

// ============================================================
// 14. TwoRulers：左に女帝（推古天皇）、右に隋書が書く男の王・妻・後宮。中央に「？」
// ============================================================
export const TwoRulers: React.FC = () => {
	const {t, ph} = useBeat();
	const l = ph(0.03, 0.18);
	const r = ph(0.18, 0.34);
	const wife = ph(0.36, 0.46);
	const harem = ph(0.48, 0.74, (q) => q);
	const q = ph(0.78, 0.9);
	const n = Math.round(600 * harem);
	const icons = 60;
	return (
		<Frame bg="night" push={0.04} origin={[960, 520]}>
			<rect x={0} y={840} width={1920} height={240} fill="#06070b" />
			<line x1={960} y1={90} x2={960} y2={840} stroke="#3a3f52" strokeWidth={2} />
			{/* 左：推古天皇 */}
			<g opacity={l}>
				<circle cx={520} cy={560} r={300} fill="#ffd9a0" opacity={0.12} filter="url(#sa-soft)" />
				<rect x={300} y={790} width={440} height={50} fill="#2a1c10" />
				<Sil x={520} y={790} s={0.95} rim="#ffd9a0">
					<Empress t={t} />
				</Sil>
				<Txt x={520} y={130} size={44} color="#d7c9a8" gothic>
					日本書紀
				</Txt>
				<Txt x={520} y={225} size={84} color={GOLD_SOFT}>
					推古天皇
				</Txt>
			</g>
			{/* 右：隋書の王 */}
			<g opacity={r}>
				<circle cx={1210} cy={560} r={280} fill="#a9c0ff" opacity={0.1} filter="url(#sa-soft)" />
				<Sil x={1210} y={840} s={0.82} rim="#bcd0ff">
					<King t={t} />
				</Sil>
				<Txt x={1400} y={130} size={44} color="#d7c9a8" gothic>
					隋書
				</Txt>
				<Txt x={1400} y={225} size={84} color="#dfe8ff">
					多利思北孤
				</Txt>
			</g>
			<g opacity={wife}>
				<Txt x={1640} y={340} size={56} color="#efe4cc">
					妻 雞彌
				</Txt>
			</g>
			<g opacity={ph(0.46, 0.52)}>
				<Txt x={1640} y={440} size={44} color="#d7c9a8" gothic>
					後宮
				</Txt>
				<Txt x={1640} y={520} size={70} color={GOLD_SOFT}>
					{harem < 1 ? `${n}人` : '600〜700人'}
				</Txt>
				{[...Array(icons)].map((_, i) => {
					const on = i < Math.round(icons * harem);
					const x = 1470 + (i % 10) * 36;
					const y = 590 + Math.floor(i / 10) * 42;
					return (
						<g key={i} transform={`translate(${x} ${y}) scale(0.06)`} opacity={on ? 0.9 : 0.1} fill="#e6d3ad">
							<Person t={t} k={i} />
						</g>
					);
				})}
			</g>
			{/* 中央の「？」 */}
			<g opacity={q} transform={`translate(960 560) scale(${0.85 + q * 0.15 + Math.sin(t / 14) * 0.02})`}>
				<circle cx={0} cy={-70} r={150} fill="#05070c" opacity={0.75} />
				<Txt x={0} y={20} size={240} color={SHU_SOFT} glow>
					？
				</Txt>
			</g>
		</Frame>
	);
};

// ============================================================
// 15. BurningRecords：屋敷が燃え、天皇記・国記が火に包まれ、一巻だけ人の手が引き出す
// ============================================================
export const BurningRecords: React.FC = () => {
	const {t, ph} = useBeat();
	const fire = ph(0.02, 0.4);
	const pull = ph(0.55, 0.85, easeIO);
	const scrolls = [
		{x: 700, y: 760, label: '天皇記'},
		{x: 960, y: 790, label: '国記', pulled: true},
		{x: 1200, y: 760, label: ''},
	];
	return (
		<Frame bg="ember" push={0.07} origin={[960, 600]}>
			<rect x={0} y={0} width={1920} height={1080} fill="#ff6a2a" opacity={0.06 + fire * 0.08 + Math.sin(t / 3) * 0.02} />
			{/* 屋敷 */}
			<g fill="#0a0504">
				<path d="M240,520 L960,300 L1680,520 L1600,540 L320,540 Z" />
				<rect x={360} y={540} width={1200} height={300} />
				{[...Array(7)].map((_, i) => (
					<rect key={i} x={400 + i * 170} y={600} width={90} height={160} fill="#3a1608" opacity={0.4 + fire * 0.5} />
				))}
			</g>
			{/* 炎 */}
			{[...Array(14)].map((_, i) => (
				<Flame key={i} x={300 + i * 100 + Math.sin(i) * 30} y={520 - Math.abs(7 - i) * 18 + (i % 3) * 14} s={(0.5 + random(`f${i}`) * 0.9) * fire} t={t} seed={i} opacity={0.85} />
			))}
			{[...Array(7)].map((_, i) => (
				<Flame key={`b${i}`} x={445 + i * 170} y={760} s={(0.35 + random(`g${i}`) * 0.4) * fire} t={t + 7} seed={i + 20} opacity={0.8} />
			))}
			{/* 煙（控えめ） */}
			{[...Array(6)].map((_, i) => (
				<circle key={i} cx={500 + i * 180 + Math.sin(t / 30 + i) * 40} cy={240 - ((t * 0.6 + i * 60) % 200)} r={90 + i * 10} fill="#1a1210" opacity={0.25 * fire} filter="url(#sa-soft)" />
			))}
			{/* 巻物 */}
			{scrolls.map((s, i) => {
				const dx = s.pulled ? pull * 640 : 0;
				const dy = s.pulled ? -pull * 60 : 0;
				return (
					<g key={i} transform={`translate(${s.x + dx} ${s.y + dy}) rotate(${s.pulled ? -pull * 8 : (i - 1) * 6})`}>
						<rect x={-130} y={-34} width={260} height={68} rx={34} fill="#c9b48a" />
						<rect x={-130} y={-34} width={260} height={68} rx={34} fill="#3a1a08" opacity={s.pulled ? 0.25 * (1 - pull) : 0.25 + fire * 0.4} />
						<ellipse cx={-130} cy={0} rx={14} ry={34} fill="#8a6a3a" />
						<rect x={110} y={-40} width={30} height={80} rx={6} fill="url(#sa-gold)" />
						{s.label ? (
							<g>
								<rect x={-70} y={-26} width={140} height={52} fill="#efe4c8" stroke="#6a4a20" strokeWidth={2} />
								<text x={0} y={12} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={36} fill={SUMI}>
									{s.label}
								</text>
							</g>
						) : null}
						{!s.pulled || pull < 0.3 ? <Flame x={0} y={-30} s={0.6 * fire * (s.pulled ? 1 - pull * 3 : 1)} t={t + i * 5} seed={i * 3} /> : null}
					</g>
				);
			})}
			{/* 引き出す手 */}
			<g transform={`translate(${1100 + pull * 640} ${770 - pull * 60})`} opacity={ph(0.45, 0.55)}>
				<g fill="#ffb86a" filter="url(#sa-glow)" opacity={0.7}>
					<path d="M0,-30 C30,-50 80,-40 120,-30 L900,-40 L900,40 L120,30 C80,40 30,50 0,30 C-20,20 -20,-20 0,-30 Z" />
				</g>
				<g fill={INK}>
					<path d="M0,-30 C30,-50 80,-40 120,-30 L900,-40 L900,40 L120,30 C80,40 30,50 0,30 C-20,20 -20,-20 0,-30 Z" />
					<path d="M10,-30 L-30,-40 L-34,-30 L4,-18 Z M10,30 L-30,42 L-34,32 L4,18 Z" />
				</g>
			</g>
			<Embers t={t} n={70} amount={fire} y0={900} />
		</Frame>
	);
};

// ============================================================
// 16. TreeRings：年輪の断面にズーム。591年→+3本→594年伐採。右に670年焼失・673年ほかの部材との比較
// ============================================================
export const TreeRings: React.FC = () => {
	const {ph} = useBeat();
	const z = ph(0.05, 0.45, easeIO);
	const s = 1 + z * 2.2;
	const cx = 500;
	const cy = 540;
	const Rr = 400;
	const fx = cx + Rr;
	const fy = cy;
	// 年輪の半径（内→外）
	const N = 70;
	const radii: number[] = [];
	let r = 6;
	for (let i = 0; i < N; i++) {
		r += 3 + random(`ring${i}`) * 6;
		radii.push(r);
	}
	const scale = (Rr - 4) / r;
	const rr = radii.map((v) => v * scale);
	const sx = (x: number) => fx + (x - fx) * s;
	const r591 = rr[N - 4];
	const lab = ph(0.45, 0.55);
	const plus = ph(0.55, 0.65);
	const cut = ph(0.65, 0.75);
	// 右の帯
	const bx0 = 1080;
	const bx1 = 1800;
	const yx = (y: number) => bx0 + ((y - 580) / (690 - 580)) * (bx1 - bx0);
	const rows = [
		{y: 594, label: '心柱', sub: '594年', color: GOLD_SOFT, at: 0.5},
		{y: 667, y2: 669, label: '金堂の天井板', sub: '667〜669年', color: '#cfd8e6', at: 0.6},
		{y: 670, label: '法隆寺 焼失', sub: '670年', color: SHU_SOFT, at: 0.68},
		{y: 673, label: 'ほかの部材', sub: '673年ごろ', color: '#cfd8e6', at: 0.76},
	];
	const gap = ph(0.82, 0.95);
	return (
		<Frame bg="ink" push={0.02} origin={[960, 540]}>
			<defs>
				<clipPath id="sa-ringclip">
					<rect x={0} y={0} width={1010} height={1080} />
				</clipPath>
			</defs>
			<g clipPath="url(#sa-ringclip)">
				<g style={{transformOrigin: `${fx}px ${fy}px`, scale: String(s)}}>
					<circle cx={cx} cy={cy} r={Rr + 14} fill="#3a2414" />
					<circle cx={cx} cy={cy} r={Rr} fill="#c99a62" />
					{rr.map((v, i) => (
						<circle key={i} cx={cx} cy={cy} r={v} fill="none" stroke={i >= N - 4 ? (i === N - 4 ? GOLD : SHU) : '#8a5e32'} strokeWidth={i >= N - 4 ? 2.4 : 1.4 + random(`rw${i}`) * 1.4} opacity={i >= N - 4 ? (i === N - 4 ? lab : plus) * 0.9 + 0.4 : 0.8} />
					))}
					{[...Array(10)].map((_, i) => {
						const a = (i / 10) * Math.PI * 2;
						return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * Rr} y2={cy + Math.sin(a) * Rr} stroke="#6e4522" strokeWidth={1} opacity={0.35} />;
					})}
				</g>
				{/* ラベル（画面の座標で） */}
				<g opacity={lab}>
					<line x1={sx(cx + r591)} y1={sy(fy, fy, s, -40)} x2={sx(cx + r591)} y2={300} stroke={GOLD} strokeWidth={3} />
					<Txt x={sx(cx + r591)} y={280} size={64} color={GOLD_SOFT} anchor="end">
						591年
					</Txt>
				</g>
				<g opacity={plus}>
					<rect x={sx(cx + r591)} y={430} width={sx(cx + Rr) - sx(cx + r591)} height={180} fill={SHU} opacity={0.18} />
					<Txt x={(sx(cx + r591) + sx(cx + Rr)) / 2} y={680} size={56} color={SHU_SOFT}>
						+3本
					</Txt>
				</g>
				<g opacity={cut}>
					<line x1={sx(cx + Rr)} y1={200} x2={sx(cx + Rr)} y2={820} stroke="#fff3d6" strokeWidth={4} strokeDasharray="14 10" />
					<Txt x={sx(cx + Rr) - 20} y={800} size={60} color="#fff3d6" anchor="end">
						594年 伐採
					</Txt>
				</g>
			</g>
			<line x1={1010} y1={80} x2={1010} y2={860} stroke="#3a352c" strokeWidth={3} />
			{/* 右：比べる帯 */}
			<line x1={bx0} y1={780} x2={bx1} y2={780} stroke="#4a4438" strokeWidth={4} />
			{[600, 650].map((y) => (
				<g key={y}>
					<line x1={yx(y)} y1={770} x2={yx(y)} y2={790} stroke="#6a6252" strokeWidth={3} />
					<text x={yx(y)} y={834} textAnchor="middle" fontFamily={gothicFamily} fontWeight={700} fontSize={32} fill="#9a9078">
						{y}
					</text>
				</g>
			))}
			{rows.map((row, i) => {
				const o = ph(row.at, row.at + 0.06);
				const y = 220 + i * 112;
				const x = yx(row.y);
				const right = i === 0;
				return (
					<g key={i} opacity={o}>
						<line x1={x} y1={y + 10} x2={x} y2={780} stroke={row.color} strokeWidth={2} opacity={0.35} strokeDasharray="6 8" />
						{row.y2 ? <rect x={x} y={y - 6} width={yx(row.y2) - x} height={32} fill={row.color} /> : <circle cx={x} cy={y + 10} r={14} fill={row.color} />}
						<Txt x={right ? x + 30 : x - 30} y={y + 2} size={44} color={row.color} anchor={right ? 'start' : 'end'}>
							{row.label}
						</Txt>
						<Txt x={right ? x + 30 : x - 30} y={y + 50} size={32} color="#cfc4ac" anchor={right ? 'start' : 'end'} gothic>
							{row.sub}
						</Txt>
					</g>
				);
			})}
			<g opacity={gap}>
				<path d={`M${yx(594)},720 L${yx(594)},740 L${yx(594) + (yx(670) - yx(594)) * gap},740 L${yx(594) + (yx(670) - yx(594)) * gap},720`} fill="none" stroke={SHU} strokeWidth={6} />
				<Txt x={(yx(594) + yx(670)) / 2} y={712} size={70} color={SHU_SOFT} glow>
					{`${Math.round(76 * gap)}年`}
				</Txt>
			</g>
		</Frame>
	);
};
const sy = (y: number, fy: number, s: number, off: number) => fy + (y - fy) * s + off;

// ============================================================
// 17. GaranLayouts：若草伽藍（金堂と塔が南北一直線）と、いまの西院伽藍（東西に並ぶ）の配置図
// ============================================================
const Tower: React.FC<{readonly x: number; readonly y: number; readonly o: number}> = ({x, y, o}) => (
	<g transform={`translate(${x} ${y}) scale(${0.6 + o * 0.4})`} opacity={o}>
		{[0, 1, 2, 3, 4].map((i) => (
			<rect key={i} x={-70 + i * 12} y={-70 + i * 12} width={140 - i * 24} height={140 - i * 24} fill={i % 2 ? '#3a2c1c' : '#4d3a24'} stroke="#c9a256" strokeWidth={2} />
		))}
		<line x1={-70} y1={-70} x2={70} y2={70} stroke="#c9a256" strokeWidth={1.5} opacity={0.6} />
		<line x1={70} y1={-70} x2={-70} y2={70} stroke="#c9a256" strokeWidth={1.5} opacity={0.6} />
		<circle r={8} fill={GOLD_SOFT} />
	</g>
);
const Kondo: React.FC<{readonly x: number; readonly y: number; readonly o: number}> = ({x, y, o}) => (
	<g transform={`translate(${x} ${y}) scale(${0.6 + o * 0.4})`} opacity={o}>
		<rect x={-110} y={-85} width={220} height={170} fill="#4d3a24" stroke="#c9a256" strokeWidth={2} />
		<line x1={-50} y1={0} x2={50} y2={0} stroke={GOLD_SOFT} strokeWidth={4} />
		<path d="M-110,-85 L-50,0 L-110,85 M110,-85 L50,0 L110,85" stroke="#c9a256" strokeWidth={2} fill="none" />
	</g>
);
const Gate: React.FC<{readonly x: number; readonly y: number; readonly o: number}> = ({x, y, o}) => (
	<g transform={`translate(${x} ${y})`} opacity={o}>
		<rect x={-60} y={-26} width={120} height={52} fill="#3a2c1c" stroke="#c9a256" strokeWidth={2} />
	</g>
);
export const GaranLayouts: React.FC = () => {
	const {t, ph} = useBeat();
	const L = {x: 500, top: 260, bot: 820};
	const Rx = 1420;
	const axis1 = ph(0.3, 0.45, easeIO);
	const right = ph(0.45, 0.58);
	const axis2 = ph(0.62, 0.78, easeIO);
	return (
		<Frame bg="ink" push={0.04} origin={[960, 540]}>
			{/* 地面の格子 */}
			{[...Array(20)].map((_, i) => (
				<line key={i} x1={i * 100 + ((t * 0.2) % 100)} y1={0} x2={i * 100 + ((t * 0.2) % 100)} y2={1080} stroke="#ffffff" strokeOpacity={0.03} />
			))}
			{/* 方位 */}
			<g transform="translate(960 150)" opacity={ph(0.02, 0.1)}>
				<path d="M0,-50 L18,10 L0,0 L-18,10 Z" fill={GOLD_SOFT} />
				<Txt x={0} y={60} size={40} color={GOLD_SOFT} gothic>
					北
				</Txt>
			</g>
			{/* 左：若草伽藍 */}
			<g opacity={ph(0.02, 0.1)}>
				<Txt x={L.x} y={190} size={64} color={GOLD_SOFT}>
					若草伽藍
				</Txt>
				<rect x={L.x - 230} y={L.top} width={460} height={L.bot - L.top} fill="none" stroke="#7d6a4a" strokeWidth={10} opacity={0.6} />
			</g>
			<Gate x={L.x} y={L.bot} o={ph(0.06, 0.14)} />
			<Tower x={L.x} y={640} o={ph(0.1, 0.2)} />
			<Kondo x={L.x} y={410} o={ph(0.16, 0.26)} />
			<line x1={L.x} y1={L.bot} x2={L.x} y2={L.bot - (L.bot - L.top + 20) * axis1} stroke={SHU} strokeWidth={6} strokeDasharray="20 12" opacity={0.95} />
			<g opacity={ph(0.16, 0.26)}>
				<Txt x={L.x + 150} y={420} size={44} color="#efe4cc" anchor="start" gothic>
					金堂
				</Txt>
				<Txt x={L.x + 110} y={652} size={44} color="#efe4cc" anchor="start" gothic>
					塔
				</Txt>
			</g>
			<Txt x={L.x - 260} y={560} size={44} color={SHU_SOFT} anchor="end" opacity={axis1}>
				南北
			</Txt>
			{/* 右：西院伽藍 */}
			<g opacity={right}>
				<Txt x={Rx} y={190} size={64} color={GOLD_SOFT}>
					いまの西院伽藍
				</Txt>
				<rect x={Rx - 330} y={L.top} width={660} height={L.bot - L.top} fill="none" stroke="#7d6a4a" strokeWidth={10} opacity={0.6} />
			</g>
			<Gate x={Rx} y={L.bot} o={right} />
			<Tower x={Rx - 170} y={520} o={ph(0.5, 0.6)} />
			<Kondo x={Rx + 160} y={520} o={ph(0.54, 0.64)} />
			<line x1={Rx - 260} y1={520} x2={Rx - 260 + 520 * axis2} y2={520} stroke={SHU} strokeWidth={6} strokeDasharray="20 12" opacity={0.95} />
			<g opacity={ph(0.56, 0.66)}>
				<Txt x={Rx - 170} y={660} size={44} color="#efe4cc" gothic>
					塔
				</Txt>
				<Txt x={Rx + 160} y={660} size={44} color="#efe4cc" gothic>
					金堂
				</Txt>
			</g>
			<Txt x={Rx} y={420} size={44} color={SHU_SOFT} opacity={axis2}>
				東西
			</Txt>
		</Frame>
	);
};

// ============================================================
// 18. ThreeDeaths：621年12月 母 → 622年2月21日 妃 → 2月22日 太子。3つの灯明が順に消える
// ============================================================
export const ThreeDeaths: React.FC = () => {
	const {t, ph} = useBeat();
	const items = [
		{x: 480, date: '621年12月', who: '母', at: 0.22},
		{x: 960, date: '622年2月21日', who: '妃', at: 0.48},
		{x: 1440, date: '2月22日', who: '太子', at: 0.74},
	];
	return (
		<Frame bg="hall" push={0.06} origin={[960, 560]}>
			<rect x={0} y={840} width={1920} height={240} fill="#080604" />
			{items.map((it, i) => {
				const show = ph(0.02 + i * 0.06, 0.1 + i * 0.06);
				const out = ph(it.at, it.at + 0.06);
				const lit = 1 - out;
				return (
					<g key={i} opacity={show}>
						<circle cx={it.x} cy={520} r={220} fill="#ffc46a" opacity={0.22 * lit} filter="url(#sa-soft)" />
						{/* 灯明の台 */}
						<rect x={it.x - 8} y={580} width={16} height={260} fill="#2a1d10" />
						<ellipse cx={it.x} cy={840} rx={80} ry={16} fill="#2a1d10" />
						<path d={`M${it.x - 70},560 Q${it.x},610 ${it.x + 70},560 Z`} fill="#4a331c" stroke="#7a5a32" strokeWidth={3} />
						<Flame x={it.x} y={560} s={0.9 * lit} t={t} seed={i * 4} opacity={lit} />
						{/* 煙 */}
						{[...Array(10)].map((_, k) => {
							const q = ((t - it.at * 300 + k * 12) % 120) / 120;
							return out > 0 ? (
								<circle key={k} cx={it.x + Math.sin(q * 6 + k) * 20 * q} cy={540 - q * 260} r={6 + q * 22} fill="#b8b0a4" opacity={out * (1 - q) * 0.25} filter="url(#sa-blur3)" />
							) : null;
						})}
						<Txt x={it.x} y={220} size={52} color={lit > 0.5 ? '#efe4cc' : '#8f8676'}>
							{it.date}
						</Txt>
						<Txt x={it.x} y={320} size={84} color={lit > 0.5 ? GOLD_SOFT : '#a89878'} glow={lit > 0.5}>
							{it.who}
						</Txt>
					</g>
				);
			})}
			<Dust t={t} n={20} />
		</Frame>
	);
};

// ============================================================
// 19. ClanFall：斑鳩宮が兵に囲まれ、生駒山へ逃れ、戻って一族が絶える
// ============================================================
export const ClanFall: React.FC = () => {
	const {t, ph} = useBeat();
	const siege = ph(0.02, 0.32, easeIO);
	const flee = ph(0.35, 0.6, easeIO);
	const back = ph(0.65, 0.85, easeIO);
	const fade = ph(0.86, 1);
	const palace = {x: 900, y: 780};
	const mtn = {x: 280, y: 560};
	const temple = {x: 1500, y: 780};
	// 一族の小さな人影の位置
	const gx = flee < 1 ? interpolate(flee, [0, 1], [palace.x, mtn.x + 80]) : interpolate(back, [0, 1], [mtn.x + 80, temple.x]);
	const gy = flee < 1 ? interpolate(flee, [0, 1], [palace.y, mtn.y + 120]) : interpolate(back, [0, 1], [mtn.y + 120, temple.y]);
	return (
		<Frame bg="night" push={0.05} origin={[900, 640]}>
			<Stars t={t} n={70} h={300} />
			{/* 生駒山 */}
			<path d="M-100,860 C80,560 200,420 300,400 C420,420 560,600 760,860 Z" fill="#0c1424" />
			<Txt x={300} y={360} size={52} color="#cfd8ea" opacity={ph(0.35, 0.45)}>
				生駒山
			</Txt>
			<rect x={0} y={840} width={1920} height={240} fill="#06080d" />
			{/* 斑鳩宮 */}
			<g fill="#05070c">
				<path d={`M${palace.x - 220},${palace.y - 150} L${palace.x},${palace.y - 240} L${palace.x + 220},${palace.y - 150} Z`} />
				<rect x={palace.x - 180} y={palace.y - 150} width={360} height={150} />
			</g>
			<rect x={palace.x - 140} y={palace.y - 120} width={280} height={70} fill="#ffb860" opacity={0.3 * (1 - fade)} />
			{[0, 1, 2].map((i) => (
				<Flame key={i} x={palace.x - 120 + i * 120} y={palace.y - 150} s={0.7 * siege * (1 - back * 0.5)} t={t} seed={i} opacity={0.7} />
			))}
			<Txt x={palace.x} y={palace.y - 280} size={52} color={GOLD_SOFT} opacity={ph(0.02, 0.1)}>
				斑鳩宮
			</Txt>
			{/* 斑鳩寺（塔） */}
			<g fill="#05070c">
				{[0, 1, 2, 3, 4].map((i) => (
					<g key={i}>
						<path d={`M${temple.x - 110 + i * 14},${temple.y - 60 - i * 80} L${temple.x + 110 - i * 14},${temple.y - 60 - i * 80} L${temple.x + 70 - i * 12},${temple.y - 100 - i * 80} L${temple.x - 70 + i * 12},${temple.y - 100 - i * 80} Z`} />
						<rect x={temple.x - 56 + i * 10} y={temple.y - 60 - i * 80} width={112 - i * 20} height={60 + (i === 0 ? 0 : 20)} />
					</g>
				))}
				<rect x={temple.x - 4} y={temple.y - 520} width={8} height={100} />
			</g>
			<circle cx={temple.x} cy={temple.y - 260} r={260} fill="#ffe2a0" opacity={0.18 * back * (1 - fade * 0.5)} filter="url(#sa-soft)" />
			<Txt x={temple.x} y={temple.y - 560} size={52} color={GOLD_SOFT} opacity={ph(0.65, 0.72)}>
				斑鳩寺
			</Txt>
			{/* 兵（宮を囲む） */}
			{[...Array(10)].map((_, i) => {
				const side = i % 2 ? 1 : -1;
				const k = Math.floor(i / 2);
				const x0 = palace.x + side * (900 + k * 80);
				const x1 = palace.x + side * (240 + k * 70);
				return (
					<Sil key={i} x={interpolate(siege, [0, 1], [x0, x1])} y={850 + (k % 2) * 10} s={0.3} flip={side > 0} rim="#ff9a6a" opacity={1 - flee * 0.6}>
						<Soldier t={t} step={i} />
					</Sil>
				);
			})}
			{/* 一族の道すじ */}
			<path d={`M${palace.x},${palace.y - 10} Q${(palace.x + mtn.x) / 2},${mtn.y + 40} ${mtn.x + 80},${mtn.y + 120}`} stroke={GOLD} strokeWidth={4} fill="none" strokeDasharray="12 12" pathLength={1} opacity={flee > 0 ? 0.6 : 0} />
			<path d={`M${mtn.x + 80},${mtn.y + 120} Q${(mtn.x + temple.x) / 2},${mtn.y - 40} ${temple.x},${temple.y - 10}`} stroke={GOLD} strokeWidth={4} fill="none" strokeDasharray="12 12" opacity={back > 0 ? 0.6 : 0} />
			{[...Array(5)].map((_, i) => {
				const gone = interpolate(fade, [i * 0.15, i * 0.15 + 0.3], [1, 0], clamp);
				return (
					<Sil key={i} x={gx - 60 + i * 30} y={gy + (i % 2) * 6} s={0.16} rim="#ffe2a0" opacity={gone}>
						<Person t={t} k={i} />
					</Sil>
				);
			})}
			<Embers t={t} n={30} x0={600} x1={1200} y0={760} amount={siege * (1 - back)} />
		</Frame>
	);
};

// ============================================================
// 20. ProphecyScroll：金の軸の巻物が蔵から出され、「東魚来呑四海」「西鳥来食東魚」。東の魚と西の鳥の影
// ============================================================
export const ProphecyScroll: React.FC = () => {
	const {t, ph} = useBeat();
	const door = ph(0.02, 0.18, easeIO);
	const out = ph(0.15, 0.32, easeIO);
	const unroll = ph(0.32, 0.5, easeIO);
	const w1 = ph(0.48, 0.62, (q) => q);
	const w2 = ph(0.6, 0.74, (q) => q);
	const birds = ph(0.74, 1, (q) => q);
	const W2 = 360 * unroll;
	const sc = interpolate(out, [0, 1], [0.3, 1]);
	const sx = interpolate(out, [0, 1], [380, 960]);
	return (
		<Frame bg="night" push={0.05} origin={[960, 480]}>
			{/* 蔵 */}
			<g opacity={1 - unroll * 0.7}>
				<path d="M140,380 L380,280 L620,380 Z" fill="#0b0f18" stroke="#2a3346" strokeWidth={3} />
				<rect x={180} y={380} width={400} height={460} fill="#141210" />
				{[...Array(10)].map((_, i) => (
					<line key={i} x1={180} y1={400 + i * 44} x2={580} y2={400 + i * 44} stroke="#0a0807" strokeWidth={6} />
				))}
				<rect x={300} y={560} width={160} height={280} fill="#ffe2a0" opacity={0.2 + door * 0.6} />
				<rect x={300 - door * 80} y={560} width={80} height={280} fill="#2a1d10" />
				<rect x={380 + door * 80} y={560} width={80} height={280} fill="#2a1d10" />
			</g>
			<rect x={0} y={840} width={1920} height={240} fill="#06080d" />
			{/* 巻物 */}
			<g transform={`translate(${sx} 470) scale(${sc})`} opacity={out}>
				<circle cx={0} cy={0} r={420} fill="#ffd98a" opacity={0.12} filter="url(#sa-soft)" />
				<rect x={-W2} y={-340} width={W2 * 2} height={680} fill="url(#sa-paper)" stroke="#a88d5c" strokeWidth={3} />
				<defs>
					<clipPath id="sa-propclip">
						<rect x={-W2} y={-340} width={W2 * 2} height={680} />
					</clipPath>
				</defs>
				<g clipPath="url(#sa-propclip)">
					<VText x={120} y={-250} text="東魚来呑四海" size={84} gap={96} shown={w1} />
					<VText x={-120} y={-250} text="西鳥来食東魚" size={84} gap={96} shown={w2} />
					{/* 東の魚の影（右から） */}
					<g transform={`translate(${260 - ((t * 1.2) % 260)} ${200 + Math.sin(t / 10) * 20})`} opacity={w1 * 0.35}>
						<path d="M-60,0 C-30,-30 40,-30 60,0 C40,30 -30,30 -60,0 Z M60,0 L100,-26 L94,0 L100,26 Z" fill={SUMI} />
					</g>
					{/* 西の鳥の影（左から） */}
					<g transform={`translate(${-300 + birds * 520} ${-120 + birds * 260})`} opacity={w2 * 0.4}>
						<path d={`M0,0 C-40,${-30 - Math.sin(t / 4) * 30} -90,${-30 - Math.sin(t / 4) * 30} -120,${-10 - Math.sin(t / 4) * 20} C-80,-10 -40,0 0,10 C40,0 80,-10 120,${-10 - Math.sin(t / 4) * 20} C90,${-30 - Math.sin(t / 4) * 30} 40,${-30 - Math.sin(t / 4) * 30} 0,0 Z`} fill={SUMI} />
					</g>
				</g>
				{/* 金の軸 */}
				{[-1, 1].map((d) => (
					<g key={d}>
						<rect x={d * W2 - 20} y={-370} width={40} height={740} rx={10} fill="url(#sa-gold)" />
						<rect x={d * W2 - 26} y={-394} width={52} height={30} rx={8} fill="#fff0bd" />
						<rect x={d * W2 - 26} y={364} width={52} height={30} rx={8} fill="#fff0bd" />
					</g>
				))}
			</g>
			<Dust t={t} n={36} />
		</Frame>
	);
};

// ============================================================
// 21. FaithSpread：太子信仰の広がり。時代の帯と、手を合わせる人影が増えていく
// ============================================================
export const FaithSpread: React.FC = () => {
	const {t, ph} = useBeat();
	const stops = [
		{label: '奈良時代', sub: '慧思の生まれ変わり', at: 0.05},
		{label: '10世紀', sub: '伝暦・観音の化身', at: 0.28},
		{label: '1201年', sub: '親鸞', at: 0.5},
		{label: '1322年', sub: '700回忌', at: 0.72},
	];
	const x0 = 260;
	const x1 = 1660;
	const px = (i: number) => x0 + (i / 3) * (x1 - x0);
	const Y = 660;
	const prog = ph(0.03, 0.85, (q) => q);
	const total = 64;
	return (
		<Frame bg="hall" push={0.05} origin={[960, 420]}>
			{/* 光（信仰の中心） */}
			<circle cx={960} cy={180} r={260 + prog * 160} fill="#ffdca0" opacity={0.18 + prog * 0.2} filter="url(#sa-soft)" />
			<circle cx={960} cy={180} r={40} fill="#fff4cc" opacity={0.7} />
			{[...Array(16)].map((_, i) => {
				const a = (i / 16) * Math.PI * 2 + t / 260;
				return <line key={i} x1={960 + Math.cos(a) * 60} y1={180 + Math.sin(a) * 60} x2={960 + Math.cos(a) * (140 + prog * 120)} y2={180 + Math.sin(a) * (140 + prog * 120)} stroke="#ffe8b0" strokeWidth={3} opacity={0.3} />;
			})}
			{/* 手を合わせる人影：時代とともに増える */}
			{[...Array(total)].map((_, i) => {
				const row = Math.floor(i / 16);
				const col = i % 16;
				const appear = interpolate(prog, [i / total, i / total + 0.05], [0, 1], clamp);
				const x = 140 + col * 110 + (row % 2) * 55;
				const y = 360 + row * 62;
				return (
					<g key={i} opacity={appear}>
						<Sil x={x} y={y} s={0.17 + row * 0.02} flip={x > 960} rim="#ffd49a">
							<Prayer t={t} k={i} />
						</Sil>
					</g>
				);
			})}
			{/* 時代の帯 */}
			<rect x={0} y={Y - 40} width={1920} height={240} fill="#050302" opacity={0.6} />
			<line x1={x0} y1={Y} x2={x1} y2={Y} stroke="#3a3024" strokeWidth={8} strokeLinecap="round" />
			<line x1={x0} y1={Y} x2={x0 + (x1 - x0) * prog} y2={Y} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
			{stops.map((s, i) => {
				const o = ph(s.at, s.at + 0.07);
				return (
					<g key={i} opacity={o}>
						<circle cx={px(i)} cy={Y} r={16} fill={GOLD} />
						<Txt x={px(i)} y={Y + 74} size={52} color={GOLD_SOFT}>
							{s.label.includes('年') ? `${Math.round(interpolate(o, [0, 1], [parseInt(s.label, 10) - 40, parseInt(s.label, 10)]))}年` : s.label}
						</Txt>
						<Txt x={px(i)} y={Y + 130} size={38} color="#efe4cc" gothic>
							{s.sub}
						</Txt>
					</g>
				);
			})}
		</Frame>
	);
};

// ============================================================
// 22. MuralColor：焼けた壁画の灰色の姿が、ガラス原板の格子を通って色を取り戻す。8億画素・300億画素
// ============================================================
const MuralFigure: React.FC<{readonly color: boolean}> = ({color}) => {
	const c = (a: string, g: string) => (color ? a : g);
	return (
		<g>
			{/* 光背 */}
			<circle cx={0} cy={-330} r={170} fill={c('#3f7a62', '#6a6762')} opacity={0.85} />
			<circle cx={0} cy={-330} r={140} fill={c('#d9a24a', '#8a8780')} opacity={0.7} />
			<circle cx={0} cy={-470} r={80} fill={c('#2f6a8a', '#77746e')} />
			<circle cx={0} cy={-470} r={60} fill={c('#e6b98a', '#a29f98')} />
			{/* 体（座る仏の抽象形） */}
			<path d="M-40,-410 L40,-410 C120,-380 150,-280 150,-180 L-150,-180 C-150,-280 -120,-380 -40,-410 Z" fill={c('#b8432e', '#7d7a74')} />
			<path d="M-150,-180 C-200,-150 -220,-90 -200,-60 L200,-60 C220,-90 200,-150 150,-180 Z" fill={c('#a33a28', '#6f6c66')} />
			<path d="M-60,-300 C-40,-260 40,-260 60,-300" stroke={c('#e6b98a', '#a29f98')} strokeWidth={14} fill="none" />
			{/* 蓮台 */}
			<path d="M-230,-60 C-200,0 200,0 230,-60 Z" fill={c('#cf8a3a', '#8a8780')} />
			{[...Array(8)].map((_, i) => (
				<path key={i} d={`M${-220 + i * 56},-40 Q${-192 + i * 56},-90 ${-164 + i * 56},-40`} fill={c('#e8a8a0', '#9a978f')} />
			))}
			{/* 両わきの菩薩（小さく） */}
			{[-1, 1].map((d) => (
				<g key={d} transform={`translate(${d * 400} -20)`}>
					<circle cx={0} cy={-300} r={70} fill={c('#3f7a62', '#6a6762')} opacity={0.8} />
					<circle cx={0} cy={-300} r={40} fill={c('#e6b98a', '#a29f98')} />
					<path d="M-30,-260 L30,-260 C70,-200 80,-100 70,0 L-70,0 C-80,-100 -70,-200 -30,-260 Z" fill={c('#2f6a8a', '#77746e')} />
				</g>
			))}
		</g>
	);
};
export const MuralColor: React.FC = () => {
	const {ph} = useBeat();
	const wave = ph(0.15, 0.75, (q) => q);
	const c1 = ph(0.3, 0.55);
	const c2 = ph(0.55, 0.85);
	const cols = 8;
	const rows = 5;
	const gx = 300;
	const gy = 250;
	const gw = 1320;
	const gh = 600;
	const cw = gw / cols;
	const ch = gh / rows;
	const tiles: {x: number; y: number; on: number}[] = [];
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			const order = (c + r * 0.5) / (cols + rows * 0.5);
			tiles.push({x: gx + c * cw, y: gy + r * ch, on: interpolate(wave, [order * 0.85, order * 0.85 + 0.15], [0, 1], clamp)});
		}
	}
	return (
		<Frame bg="ink" push={0.05} origin={[960, 560]}>
			<rect x={gx - 20} y={gy - 20} width={gw + 40} height={gh + 40} fill="#2b2925" />
			<defs>
				<clipPath id="sa-wall">
					<rect x={gx} y={gy} width={gw} height={gh} />
				</clipPath>
			</defs>
			<g clipPath="url(#sa-wall)">
				<rect x={gx} y={gy} width={gw} height={gh} fill="#8f8b83" />
				<g transform={`translate(960 ${gy + gh - 10}) scale(1.05)`}>
					<MuralFigure color={false} />
				</g>
				{/* 焼けたあと */}
				{[...Array(14)].map((_, i) => (
					<ellipse key={i} cx={gx + random(`bx${i}`) * gw} cy={gy + random(`by${i}`) * gh} rx={40 + random(`bw${i}`) * 120} ry={20 + random(`bh${i}`) * 60} fill="#2a2724" opacity={0.35} filter="url(#sa-blur3)" />
				))}
				{/* 色を取り戻す（格子ごと） */}
				{tiles.map((tl, i) => (
					<g key={i} opacity={tl.on}>
						<defs>
							<clipPath id={`sa-tile${i}`}>
								<rect x={tl.x} y={tl.y} width={cw} height={ch} />
							</clipPath>
						</defs>
						<g clipPath={`url(#sa-tile${i})`}>
							<rect x={gx} y={gy} width={gw} height={gh} fill="#e9dcc0" />
							<g transform={`translate(960 ${gy + gh - 10}) scale(1.05)`}>
								<MuralFigure color />
							</g>
						</g>
					</g>
				))}
				{/* ガラス原板の格子 */}
				{tiles.map((tl, i) => (
					<rect key={`f${i}`} x={tl.x + 3} y={tl.y + 3} width={cw - 6} height={ch - 6} fill="#cfe3ff" fillOpacity={0.05 * (1 - tl.on)} stroke="#e6eef8" strokeOpacity={0.25 + 0.4 * (1 - tl.on)} strokeWidth={3} />
				))}
				{/* 走る光 */}
				<rect x={gx + wave * gw * 1.2 - 120} y={gy} width={60} height={gh} fill="#ffffff" opacity={0.18 * (1 - wave)} filter="url(#sa-glow)" />
			</g>
			{/* 画素の数 */}
			<g opacity={c1}>
				<Txt x={560} y={110} size={40} color="#d7c9a8" gothic>
					画像
				</Txt>
				<Txt x={560} y={200} size={84} color={GOLD_SOFT} glow>
					{`約${Math.round(8 * c1)}億画素`}
				</Txt>
			</g>
			<g opacity={c2}>
				<Txt x={1360} y={110} size={40} color="#d7c9a8" gothic>
					もとの白黒写真
				</Txt>
				<Txt x={1360} y={200} size={84} color={GOLD_SOFT} glow>
					{`約${Math.round(300 * c2)}億画素`}
				</Txt>
			</g>
		</Frame>
	);
};

// ============================================================
// 23. EmptySeatQuestion：3つの読み（祈りが生んだ聖人／権力者が作った理想像／もう一人の王）を3つの扉で並べる
// ============================================================
export const EmptySeatQuestion: React.FC = () => {
	const {t, ph} = useBeat();
	const doors = [
		{x: 420, label: '祈りが生んだ聖人', color: '#ffd98a', at: 0.08},
		{x: 960, label: '権力者が作った理想像', color: '#ff9a7a', at: 0.3},
		{x: 1500, label: 'もう一人の王', color: '#a9c4ff', at: 0.52},
	];
	const all = ph(0.75, 0.9);
	return (
		<Frame bg="night" push={0.06} origin={[960, 560]}>
			<Dust t={t} n={40} />
			<rect x={0} y={760} width={1920} height={320} fill="#05060a" />
			{doors.map((d, i) => {
				const o = ph(d.at, d.at + 0.12);
				const lit = Math.max(o * (1 - all * 0.3), all);
				return (
					<g key={i}>
						{/* 床に落ちる光 */}
						<path d={`M${d.x - 120},760 L${d.x + 120},760 L${d.x + 260},1000 L${d.x - 260},1000 Z`} fill={d.color} opacity={0.16 * lit} />
						<circle cx={d.x} cy={560} r={240} fill={d.color} opacity={0.16 * lit} filter="url(#sa-soft)" />
						{/* 扉の枠 */}
						<path d={`M${d.x - 150},760 L${d.x - 150},420 Q${d.x},300 ${d.x + 150},420 L${d.x + 150},760 Z`} fill="#0a0c12" stroke="#5a4a2c" strokeWidth={8} />
						<path d={`M${d.x - 120},760 L${d.x - 120},430 Q${d.x},330 ${d.x + 120},430 L${d.x + 120},760 Z`} fill={d.color} opacity={0.15 + lit * 0.7} />
						{/* 開く扉 */}
						<rect x={d.x - 120} y={430} width={120 * (1 - o * 0.8)} height={330} fill="url(#sa-wood)" />
						<rect x={d.x + 120 - 120 * (1 - o * 0.8)} y={430} width={120 * (1 - o * 0.8)} height={330} fill="url(#sa-wood)" />
						{/* 奥の人影（はっきりしない） */}
						<g opacity={o * 0.8}>
							<Sil x={d.x} y={760} s={0.42} rim={d.color}>
								{i === 2 ? <King t={t} /> : <Prince t={t + i * 10} />}
							</Sil>
						</g>
						<Txt x={d.x} y={250} size={54} color={d.color} opacity={o}>
							{d.label}
						</Txt>
						<Txt x={d.x} y={170} size={60} color="#efe4cc" opacity={o} gothic>
							{['①', '②', '③'][i]}
						</Txt>
					</g>
				);
			})}
			{/* 中央手前の空いた座 */}
			<g opacity={ph(0.02, 0.12)}>
				<ellipse cx={960} cy={960} rx={160} ry={26} fill="#ffe2a0" opacity={0.15 + all * 0.25} filter="url(#sa-glow)" />
				<path d="M860,960 L1060,960 L1044,928 L876,928 Z" fill="#3a2a16" stroke={GOLD} strokeWidth={3} />
				<path d="M890,928 L1030,928 L1030,850 Q960,830 890,850 Z" fill="#2a1d10" stroke={GOLD} strokeWidth={3} opacity={0.9} />
			</g>
		</Frame>
	);
};

// ============================================================
// 追加の人物
// ============================================================

// 女性（長い髪、長い衣）
const Lady: React.FC<{readonly t: number; readonly k?: number}> = ({t, k = 0}) => {
	const b = Math.sin(t / 26 + k) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-520} r={34} />
				<path d="M-30,-530 C-50,-470 -56,-400 -50,-330 L-30,-330 C-34,-400 -30,-460 -20,-500 Z M30,-530 C50,-470 56,-400 50,-330 L30,-330 C34,-400 30,-460 20,-500 Z" />
				<path d="M-14,-552 C-10,-580 10,-580 14,-552 Z" />
			</g>
			<path d="M-56,-476 C-110,-430 -126,-320 -120,-220 C-150,-140 -180,-60 -190,0 L190,0 C180,-60 150,-140 120,-220 C126,-320 110,-430 56,-476 Z" />
		</g>
	);
};

// 座る僧（坐禅）／立ち上がる
const MonkSeated: React.FC<{readonly t: number}> = ({t}) => (
	<g>
		<circle cx={0} cy={-330 + Math.sin(t / 30) * 2} r={38} />
		<path d="M-70,-286 C-110,-250 -120,-170 -110,-110 C-170,-90 -200,-50 -200,0 L200,0 C200,-50 170,-90 110,-110 C120,-170 110,-250 70,-286 Z" />
	</g>
);

// 老僧（腰を曲げ、杖をつく）
const OldMonk: React.FC<{readonly t: number; readonly give?: number}> = ({t, give = 0}) => (
	<g>
		<circle cx={40} cy={-500 + Math.sin(t / 28) * 2} r={36} />
		<path d="M-40,-470 C-100,-430 -120,-330 -116,-230 L-140,0 L130,0 L112,-230 C110,-320 80,-420 20,-470 Z" />
		<path d={`M60,-420 C${110 + give * 60},-${400 + give * 10} ${150 + give * 90},-${370 + give * 20} ${180 + give * 110},-${360 + give * 20} L${176 + give * 110},-${340 + give * 20} C${140 + give * 90},-${346 + give * 20} ${100 + give * 60},-${370 + give * 10} 50,-390 Z`} />
		<rect x={-170} y={-520} width={10} height={520} transform="rotate(-6 -165 0)" />
	</g>
);

// 武将（兜の鍬形と鎧）
const Samurai: React.FC<{readonly t: number; readonly read?: number}> = ({t, read = 0}) => {
	const b = Math.sin(t / 24) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-560} r={36} />
				<path d="M-56,-566 C-56,-630 56,-630 56,-566 L80,-556 L66,-540 L-66,-540 L-80,-556 Z" />
				<path d="M-14,-610 C-40,-660 -70,-690 -80,-720 L-68,-724 C-50,-690 -24,-664 -4,-620 Z M14,-610 C40,-660 70,-690 80,-720 L68,-724 C50,-690 24,-664 4,-620 Z" />
			</g>
			<path d="M-110,-520 L110,-520 L130,-440 L96,-420 L110,-250 L150,-120 L80,-110 L70,0 L20,0 L10,-180 L-10,-180 L-20,0 L-70,0 L-80,-110 L-150,-120 L-110,-250 L-96,-420 L-130,-440 Z" />
			<path d={`M90,-470 C${130 - read * 20},-${430 + read * 20} ${130 - read * 30},-${380 + read * 40} ${110 - read * 40},-${350 + read * 60} L${94 - read * 40},-${362 + read * 60} C${110 - read * 30},-${390 + read * 40} 106,-430 76,-450 Z`} />
			<path d="M-120,-260 L-200,-40 L-188,-36 L-110,-250 Z" />
		</g>
	);
};

// 皇帝（冕冠：平らな板と垂れ飾り）
const Emperor: React.FC<{readonly t: number}> = ({t}) => {
	const b = Math.sin(t / 26) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-470} r={38} />
				<rect x={-30} y={-540} width={60} height={50} />
				<rect x={-80} y={-556} width={160} height={16} />
				{[-70, -46, 46, 70].map((x) => (
					<line key={x} x1={x} y1={-540} x2={x} y2={-500} stroke="currentColor" strokeWidth={4} />
				))}
			</g>
			<path d="M-80,-430 C-150,-390 -170,-280 -170,-190 C-230,-140 -260,-70 -270,0 L270,0 C260,-70 230,-140 170,-190 C170,-280 150,-390 80,-430 Z" />
		</g>
	);
};

// 寺の堂（正面）
const Hall: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly fill?: string; readonly lit?: number}> = ({x, y, s, fill = '#05070c', lit = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M-420,-300 Q0,-420 420,-300 L380,-280 L-380,-280 Z" fill={fill} />
		<rect x={-320} y={-280} width={640} height={280} fill={fill} />
		<path d="M-260,-420 Q0,-520 260,-420 L230,-400 L-230,-400 Z" fill={fill} />
		<rect x={-200} y={-400} width={400} height={120} fill={fill} />
		<rect x={-240} y={-220} width={480} height={220} fill="#ffd9a0" opacity={lit * 0.5} />
		{[...Array(7)].map((_, i) => (
			<rect key={i} x={-260 + i * 80} y={-280} width={16} height={280} fill={fill} />
		))}
	</g>
);

// 本（開いたページ）
const OpenBook: React.FC<{readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly children?: React.ReactNode}> = ({x, y, w, h, children}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d={`M${-w / 2 - 14},${-h / 2 + 10} L${w / 2 + 14},${-h / 2 + 10} L${w / 2 + 14},${h / 2 + 18} L${-w / 2 - 14},${h / 2 + 18} Z`} fill="#3a2414" />
		<path d={`M${-w / 2},${-h / 2} Q${-w / 4},${-h / 2 - 16} 0,${-h / 2} L0,${h / 2} Q${-w / 4},${h / 2 - 16} ${-w / 2},${h / 2} Z`} fill="url(#sa-paper)" />
		<path d={`M${w / 2},${-h / 2} Q${w / 4},${-h / 2 - 16} 0,${-h / 2} L0,${h / 2} Q${w / 4},${h / 2 - 16} ${w / 2},${h / 2} Z`} fill="url(#sa-paper)" />
		<line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke="#8a7348" strokeWidth={3} />
		{children}
	</g>
);

// 書物の行（縦の線で本文を表す）
const TextLines: React.FC<{readonly x0: number; readonly x1: number; readonly y0: number; readonly y1: number; readonly n: number; readonly seed: string; readonly shown?: number; readonly color?: string}> = ({x0, x1, y0, y1, n, seed, shown = 1, color = '#6a5a40'}) => (
	<g>
		{[...Array(n)].map((_, i) => {
			const x = x1 - ((x1 - x0) / (n - 1)) * i;
			const len = (y1 - y0) * (0.6 + random(`${seed}${i}`) * 0.4);
			const o = interpolate(shown * n - i, [0, 1], [0, 1], clamp);
			return <line key={i} x1={x} y1={y0} x2={x} y2={y0 + len * o} stroke={color} strokeWidth={6} strokeLinecap="round" strokeDasharray="10 8" opacity={0.7} />;
		})}
	</g>
);

// 巻物（横向き、閉じた形）
const RolledScroll: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-100} y={-24} width={200} height={48} rx={24} fill="#d9c79c" stroke="#8a7348" strokeWidth={2} />
		<rect x={-30} y={-24} width={22} height={48} fill="#7a3a28" />
		<rect x={92} y={-30} width={22} height={60} rx={5} fill="url(#sa-gold)" />
		<rect x={-114} y={-30} width={22} height={60} rx={5} fill="url(#sa-gold)" />
	</g>
);

// ============================================================
// A. UmeharaClaims：梅原猛の3つの根拠（①中門の真ん中の柱 ②救世観音の背中 ③光背の釘）と、反論の図
// ============================================================
export const UmeharaClaims: React.FC<{readonly step: 1 | 2 | 3; readonly rebut?: boolean}> = ({step, rebut = false}) => {
	const {t, ph} = useBeat();
	const a = ph(0.03, 0.2);
	const mark = ph(0.3, 0.5);
	const title = ['① 中門の真ん中の柱', '② 救世観音の背中', '③ 頭の後ろの釘'][step - 1];
	const accent = rebut ? GOLD_SOFT : SHU_SOFT;
	let body: React.ReactNode = null;
	if (step === 1) {
		const cols = [-400, -200, 0, 200, 400];
		body = (
			<g transform="translate(960 840)" opacity={a}>
				{/* 二重の屋根の門 */}
				<path d="M-620,-560 Q0,-660 620,-560 L560,-530 L-560,-530 Z" fill="#0b0d12" stroke="#3a3324" strokeWidth={3} />
				<rect x={-500} y={-530} width={1000} height={70} fill="#120f0b" />
				<path d="M-660,-460 Q0,-540 660,-460 L600,-430 L-600,-430 Z" fill="#0b0d12" stroke="#3a3324" strokeWidth={3} />
				<rect x={-480} y={-430} width={960} height={430} fill="#1a130b" />
				{cols.map((x) => (
					<rect key={x} x={x - 22} y={-430} width={44} height={430} fill={x === 0 ? '#c0452c' : '#8a2e1c'} stroke="#2a0e08" strokeWidth={3} />
				))}
				{/* 入口から差す光（真ん中の柱の両側） */}
				<rect x={-178} y={-400} width={156} height={400} fill="#ffe2a8" opacity={0.18 + Math.sin(t / 20) * 0.04} />
				<rect x={22} y={-400} width={156} height={400} fill="#ffe2a8" opacity={0.18 + Math.sin(t / 20 + 1) * 0.04} />
				{rebut ? (
					[0, 1, 2].map((i) => {
						const q = ((t / 120 + i / 3) % 1);
						return (
							<g key={i} transform={`translate(${i % 2 ? 100 : -100} ${-10}) scale(${0.12 + q * 0.06})`} opacity={Math.sin(q * Math.PI)}>
								<g fill="#05070c"><Person t={t} k={i} /></g>
							</g>
						);
					})
				) : (
					<g opacity={mark}>
						{/* 出られない影 */}
						<ellipse cx={Math.sin(t / 14) * 30} cy={-240} rx={60} ry={110} fill="#9fb4d8" opacity={0.18} filter="url(#sa-glow)" />
					</g>
				)}
				<circle cx={0} cy={-220} r={150} fill="none" stroke={accent} strokeWidth={10} strokeDasharray={`${mark * 950} 950`} transform="rotate(-90 0 -220)" strokeLinecap="round" />
			</g>
		);
	} else if (step === 2) {
		const sl = ph(0.2, 0.55, easeIO);
		body = (
			<g opacity={a}>
				{/* 後ろ姿の像 */}
				<g transform="translate(620 860) scale(0.86)">
					<KannonFigure glow={rebut ? 1 : 0} />
					{!rebut ? <rect x={-260} y={-860} width={520} height={880} fill="#14080a" opacity={0.55} /> : null}
					{!rebut ? <path d="M-80,-500 C-96,-380 -100,-220 -90,-60 L90,-60 C100,-220 96,-380 80,-500 Z" fill="#05070c" stroke={SHU_SOFT} strokeWidth={4} strokeDasharray="14 10" /> : null}
					<rect x={-230} y={-860 + sl * 700} width={460} height={8} fill={accent} opacity={0.9} />
				</g>
				{/* 断面 */}
				<g transform="translate(1340 500)">
					<ellipse cx={0} cy={0} rx={260} ry={190} fill={rebut ? '#c99a62' : '#2a2218'} stroke="#e6d3ad" strokeWidth={4} />
					{rebut ? (
						[...Array(14)].map((_, i) => <ellipse key={i} cx={-20} cy={10} rx={240 - i * 17} ry={175 - i * 12.5} fill="none" stroke="#8a5e32" strokeWidth={2} opacity={0.7} />)
					) : (
						<ellipse cx={0} cy={0} rx={180} ry={120} fill="#05070c" stroke={SHU_SOFT} strokeWidth={4} strokeDasharray="14 10" />
					)}
					<Txt x={0} y={300} size={64} color={accent} opacity={mark}>
						{rebut ? '背中まで丸彫り' : '空洞？'}
					</Txt>
				</g>
			</g>
		);
	} else {
		const tap = rebut ? 0 : Math.max(0, Math.sin(t / 8)) * 6;
		body = (
			<g opacity={a}>
				{/* 横から見た頭と光背 */}
				<g transform="translate(700 500) scale(0.8)">
					<path d="M-40,-300 C120,-300 160,-100 140,120 C120,260 40,320 -40,320 Z" fill="url(#sa-gold)" opacity={0.75} />
					<ellipse cx={-130} cy={10} rx={120} ry={150} fill="url(#sa-goldV)" />
					<Txt x={-160} y={-190} size={56} color="#efe4cc" gothic>
						頭
					</Txt>
					<Txt x={90} y={-330} size={56} color="#efe4cc" gothic>
						光背
					</Txt>
					<g transform={`translate(${-tap} 0)`}>
						<rect x={-60} y={-14} width={130} height={28} fill={rebut ? '#9aa4b4' : '#7a2a1c'} />
						<rect x={60} y={-36} width={24} height={72} fill={rebut ? '#c0c8d6' : '#a8331f'} />
					</g>
					<circle cx={0} cy={0} r={110} fill="none" stroke={accent} strokeWidth={10} strokeDasharray={`${mark * 700} 700`} transform="rotate(-90)" strokeLinecap="round" />
				</g>
				<g transform="translate(1380 500)" opacity={rebut ? mark : 0}>
					{/* 四天王像も同じ取り付け方 */}
					<g transform="scale(0.55)">
						<Sil x={0} y={500} s={0.9} rim={GOLD}>
							<Soldier t={t} />
						</Sil>
						<circle cx={0} cy={500 - 0.9 * 520} r={110} fill="none" stroke={GOLD_SOFT} strokeWidth={8} />
						<rect x={-10} y={500 - 0.9 * 520 - 12} width={110} height={24} fill="#c0c8d6" />
					</g>
					<Txt x={0} y={330} size={52} color={GOLD_SOFT}>
						四天王像も同じ
					</Txt>
				</g>
				<Txt x={700} y={850} size={60} color={accent} opacity={mark}>
					{rebut ? '光背を取りつける金具' : '呪いの釘？'}
				</Txt>
			</g>
		);
	}
	return (
		<Frame bg={rebut ? 'hall' : 'shu'} push={0.06} origin={[960, 520]}>
			<Dust t={t} n={26} />
			{body}
			<Txt x={960} y={130} size={68} color={rebut ? GOLD_SOFT : '#fbf3df'} opacity={a}>
				{title}
			</Txt>
			{rebut ? (
				<g opacity={ph(0.1, 0.2)}>
					<rect x={1640} y={70} width={200} height={84} fill="#2e2410" stroke={GOLD} strokeWidth={3} />
					<Txt x={1740} y={132} size={52} color={GOLD_SOFT} gothic>
						反論
					</Txt>
				</g>
			) : null}
		</Frame>
	);
};

// ============================================================
// B. ScholarDebate：二人の学者が本を手に向き合い、天秤が揺れる
// ============================================================
export const ScholarDebate: React.FC<{readonly left: string; readonly right: string}> = ({left, right}) => {
	const {t, ph} = useBeat();
	const a = ph(0.03, 0.18);
	const tilt = Math.sin(t / 34) * 9 + Math.sin(t / 13) * 2;
	const size = (s: string) => Math.min(72, Math.floor(700 / Math.max(4, s.length)));
	const Scholar = ({flip, k}: {flip: boolean; k: number}) => (
		<g transform={`scale(${flip ? -1 : 1} 1)`}>
			<Youth t={t + k} />
			{/* 手にした本 */}
			<path d={`M60,-${380 + Math.sin(t / 18 + k) * 10} L170,-${400 + Math.sin(t / 18 + k) * 10} L170,-${330 + Math.sin(t / 18 + k) * 10} L60,-${310 + Math.sin(t / 18 + k) * 10} Z`} />
			<path d="M50,-470 C90,-440 110,-400 100,-360 L80,-356 C84,-400 70,-430 40,-450 Z" />
		</g>
	);
	return (
		<Frame bg="ink" push={0.05} origin={[960, 520]}>
			<Dust t={t} n={30} />
			<rect x={0} y={860} width={1920} height={220} fill="#070605" />
			<g opacity={a}>
				<Sil x={360} y={880} s={0.95} rim="#ffd9a0">
					<Scholar flip={false} k={0} />
				</Sil>
				<Sil x={1560} y={880} s={0.95} rim="#bcd0ff">
					<Scholar flip k={20} />
				</Sil>
			</g>
			{/* 天秤 */}
			<g transform="translate(960 300)" opacity={ph(0.1, 0.25)}>
				<rect x={-10} y={0} width={20} height={540} fill="#8a6a3a" />
				<path d="M-120,560 L120,560 L80,520 L-80,520 Z" fill="#6a4a20" />
				<circle cx={0} cy={0} r={20} fill="url(#sa-gold)" />
				<g transform={`rotate(${tilt})`}>
					<rect x={-330} y={-8} width={660} height={16} rx={8} fill="url(#sa-gold)" />
					{[-1, 1].map((d) => (
						<g key={d} transform={`translate(${d * 320} 0) rotate(${-tilt})`}>
							<line x1={0} y1={0} x2={-70} y2={200} stroke="#c9a256" strokeWidth={3} />
							<line x1={0} y1={0} x2={70} y2={200} stroke="#c9a256" strokeWidth={3} />
							<path d="M-90,200 Q0,250 90,200 Z" fill="url(#sa-gold)" />
						</g>
					))}
				</g>
			</g>
			<Txt x={380} y={170} size={size(left)} color={GOLD_SOFT} opacity={a}>
				{left}
			</Txt>
			<Txt x={1540} y={170} size={size(right)} color="#cfe0ff" opacity={a}>
				{right}
			</Txt>
		</Frame>
	);
};

// ============================================================
// C. EnvoyShip：遣隋使の船が海を渡り（voyage）、隋の宮殿で煬帝が手紙を読んで顔をそむける（court）
// ============================================================
export const EnvoyShip: React.FC<{readonly phase: 'voyage' | 'court'}> = ({phase}) => {
	const {t, ph} = useBeat();
	if (phase === 'voyage') {
		const q = ph(0, 1, (v) => v);
		const sx = interpolate(q, [0, 1], [1500, 520]);
		const bob = Math.sin(t / 14) * 8;
		const rock = Math.sin(t / 18) * 2.5;
		return (
			<Frame bg="moon" push={0.05} origin={[960, 600]}>
				<Stars t={t} n={120} h={480} />
				<circle cx={1560} cy={200} r={60} fill="#f8f1dc" />
				<circle cx={1560} cy={200} r={180} fill="#f8f1dc" opacity={0.14} filter="url(#sa-soft)" />
				<rect x={0} y={620} width={1920} height={460} fill="#08142a" />
				<path d={`M1560,640 L${1560 - 40},900 L${1560 + 40},900 Z`} fill="#f8f1dc" opacity={0.08} />
				{[...Array(16)].map((_, i) => {
					const y = 650 + i * 26;
					const off = (t * (1 + i * 0.1) + i * 90) % 240;
					return <path key={i} d={`M${-240 + off},${y} ${[...Array(10)].map((__, k) => `q 120 ${-8 - i * 0.6} 240 0`).join(' ')}`} stroke="#3a5a8a" strokeWidth={2 + i * 0.12} fill="none" opacity={0.25 + i * 0.02} />;
				})}
				<g transform={`translate(${sx} ${700 + bob}) rotate(${rock})`}>
					<g fill="#9fc0ff" filter="url(#sa-glow)" opacity={0.6}>
						<ShipShape t={t} />
					</g>
					<g fill={INK}>
						<ShipShape t={t} />
					</g>
				</g>
				<path d={`M${sx + 240},${730 + bob} Q${sx + 400},${740} ${sx + 620},${732}`} stroke="#bcd0ff" strokeWidth={3} fill="none" opacity={0.35} />
				<g opacity={ph(0.1, 0.25)}>
					<Txt x={1780} y={150} size={52} color="#d7c9a8" anchor="end">
						607年
					</Txt>
					<Txt x={180} y={150} size={56} color={GOLD_SOFT} anchor="start">
						隋へ
					</Txt>
					<path d="M180,190 L420,190" stroke={GOLD} strokeWidth={4} />
					<path d="M160,190 L186,178 L186,202 Z" fill={GOLD} />
				</g>
			</Frame>
		);
	}
	const give = ph(0.1, 0.35, easeIO);
	const read = ph(0.35, 0.6);
	const turn = ph(0.62, 0.8, easeIO);
	return (
		<Frame bg="shu" push={0.07} origin={[1200, 480]}>
			{/* 宮殿の柱と階段 */}
			{[...Array(6)].map((_, i) => (
				<rect key={i} x={120 + i * 340} y={0} width={60} height={880} fill="#2a0c08" />
			))}
			<rect x={0} y={0} width={1920} height={90} fill="#1a0806" />
			{[...Array(5)].map((_, i) => (
				<rect key={i} x={1000 - i * 40} y={620 + i * 50} width={600 + i * 80} height={50} fill={i % 2 ? '#140806' : '#1d0b08'} />
			))}
			<circle cx={1300} cy={420} r={320} fill="#ffcf8a" opacity={0.15} filter="url(#sa-soft)" />
			{/* 煬帝：手紙を読み、顔をそむける */}
			<g transform={`translate(1300 620)`}>
				<g transform={`rotate(${turn * 8}) scale(${1 - turn * 2 > 0 ? 1 : 1} 1)`}>
					<Sil x={0} y={0} s={0.8} rim="#ffcf8a" flip={turn > 0.5}>
						<Emperor t={t} />
					</Sil>
				</g>
			</g>
			{/* 手紙 */}
			<g transform={`translate(${interpolate(give, [0, 1], [700, 1180]) + turn * 120} ${interpolate(give, [0, 1], [780, 330]) + turn * 280}) rotate(${turn * 50})`} opacity={1 - turn * 0.3}>
				<rect x={-40} y={-70} width={80} height={140} fill="url(#sa-paper)" stroke="#8a7348" strokeWidth={2} />
				{[0, 1, 2].map((i) => (
					<line key={i} x1={20 - i * 20} y1={-50} x2={20 - i * 20} y2={50 * read} stroke={SUMI} strokeWidth={4} opacity={0.6} />
				))}
			</g>
			{/* ひざまずく使い */}
			<Sil x={620} y={900} s={0.6} rim="#ffcf8a" rotate={-give * 10}>
				<Prayer t={t} />
			</Sil>
			<Txt x={1300} y={150} size={60} color={GOLD_SOFT} opacity={ph(0.02, 0.12)}>
				煬帝
			</Txt>
		</Frame>
	);
};

const ShipShape: React.FC<{readonly t: number}> = ({t}) => {
	const w = Math.sin(t / 10) * 10;
	return (
		<g>
			<path d="M-240,0 L240,0 L200,50 L-210,50 Z" />
			<path d="M-250,-20 L-240,0 L-200,0 Z M250,-20 L240,0 L200,0 Z" />
			<rect x={-6} y={-330} width={12} height={330} />
			<path d={`M-10,-320 Q${-150 + w},-180 -10,-30 L-150,-40 Q${-220 + w},-180 -150,-310 Z`} />
			{[0, 1, 2, 3].map((i) => (
				<line key={i} x1={-150} y1={-280 + i * 70} x2={-10} y2={-280 + i * 70} stroke="currentColor" strokeWidth={4} />
			))}
			<rect x={80} y={-60} width={110} height={60} />
			{[-180, -120, -60, 0, 60, 120].map((x) => (
				<line key={x} x1={x} y1={30} x2={x - 40 - Math.sin(t / 6 + x) * 20} y2={110} stroke="currentColor" strokeWidth={6} />
			))}
		</g>
	);
};

// ============================================================
// D. HatanoKawakatsu：太子が仏像を差し出し、家臣の中から秦河勝が進み出て受け取り、蜂岡寺が建っていく
// ============================================================
export const HatanoKawakatsu: React.FC = () => {
	const {t, ph} = useBeat();
	const step = ph(0.15, 0.4, easeIO);
	const take = ph(0.42, 0.55, easeIO);
	const build = ph(0.6, 0.95, (q) => q);
	const kx = interpolate(step, [0, 1], [1250, 860]);
	const bx = interpolate(take, [0, 1], [640, kx - 120]);
	return (
		<Frame bg="hall" push={0.05} origin={[960, 560]}>
			<Dust t={t} n={30} />
			{/* 奥に建っていく寺 */}
			<g transform="translate(1500 600) scale(0.7)" opacity={0.2 + build * 0.8}>
				<rect x={-360} y={-20} width={720} height={40} fill="#3a2a16" opacity={interpolate(build, [0, 0.2], [0, 1], clamp)} />
				{[...Array(7)].map((_, i) => (
					<rect key={i} x={-300 + i * 100} y={-20 - 260 * interpolate(build, [0.15 + i * 0.03, 0.4 + i * 0.03], [0, 1], clamp)} width={22} height={260 * interpolate(build, [0.15 + i * 0.03, 0.4 + i * 0.03], [0, 1], clamp)} fill="#5a2a1a" />
				))}
				<g opacity={interpolate(build, [0.55, 0.75], [0, 1], clamp)} transform={`translate(0 ${(1 - interpolate(build, [0.55, 0.75], [0, 1], clamp)) * -60})`}>
					<path d="M-440,-280 Q0,-420 440,-280 L400,-260 L-400,-260 Z" fill="#1a120a" stroke="#c9a256" strokeWidth={3} />
				</g>
			</g>
			<Txt x={1500} y={260} size={60} color={GOLD_SOFT} opacity={interpolate(build, [0.75, 0.9], [0, 1], clamp)}>
				蜂岡寺
			</Txt>
			<rect x={0} y={860} width={1920} height={220} fill="#080604" />
			{/* 太子 */}
			<Sil x={460} y={900} s={0.85} rim="#ffd9a0">
				<Prince t={t} arm={0.5} />
			</Sil>
			{/* 仏像（小さな金の像） */}
			<g transform={`translate(${bx} ${interpolate(take, [0, 1], [600, 640])}) scale(0.16)`}>
				<circle cx={0} cy={-400} r={500} fill="#ffe2a0" opacity={0.25} filter="url(#sa-soft)" />
				<KannonFigure glow={1} />
			</g>
			{/* 家臣たち */}
			{[0, 1, 2, 3].map((i) => (
				<Sil key={i} x={1150 + i * 160} y={900 + (i % 2) * 10} s={0.6} rim="#c8a878" flip opacity={0.85}>
					<Person t={t} k={i} />
				</Sil>
			))}
			{/* 進み出る秦河勝 */}
			<Sil x={kx} y={900} s={0.72} rim="#ffe2a8" flip>
				<Youth t={t} />
			</Sil>
			<Txt x={kx} y={380} size={56} color={GOLD_SOFT} opacity={ph(0.2, 0.3) * (1 - build)}>
				秦河勝
			</Txt>
		</Frame>
	);
};

// ============================================================
// E. IsshiIncident：乙巳の変（宮中で入鹿が討たれる・遠景のシルエット）→蝦夷の屋敷に火
// ============================================================
export const IsshiIncident: React.FC = () => {
	const {t, ph} = useBeat();
	const rush = ph(0.08, 0.3, easeIO);
	const fall = ph(0.3, 0.42);
	const cut = ph(0.5, 0.58);
	const fire = ph(0.58, 0.85);
	return (
		<AbsoluteFill>
			<Frame bg="hall" push={0.06} origin={[960, 560]}>
				{/* 宮中：柱の並ぶ広間（遠景） */}
				{[...Array(8)].map((_, i) => (
					<rect key={i} x={80 + i * 250} y={120} width={40} height={760} fill="#1a1008" />
				))}
				<rect x={0} y={80} width={1920} height={60} fill="#120a05" />
				<rect x={760} y={420} width={400} height={60} fill="#2a1c10" />
				<Sil x={960} y={430} s={0.4} rim="#ffd9a0">
					<Empress t={t} />
				</Sil>
				<rect x={0} y={860} width={1920} height={220} fill="#070504" />
				{/* 入鹿：倒れる */}
				<g transform={`translate(1100 880) rotate(${fall * 80} 0 0)`}>
					<Sil x={0} y={0} s={0.45} rim="#ffc777">
						<Prince t={t} />
					</Sil>
				</g>
				{/* 襲いかかる人影 */}
				{[0, 1].map((i) => (
					<Sil key={i} x={interpolate(rush, [0, 1], [200 + i * 140, 860 + i * 70])} y={880} s={0.45} rim="#ff9a6a">
						<g transform="rotate(8)">
							<Soldier t={t * 2} step={i} />
						</g>
					</Sil>
				))}
				<Txt x={140} y={220} size={60} color={GOLD_SOFT} anchor="start" opacity={ph(0.02, 0.1)}>
					645年 乙巳の変
				</Txt>
			</Frame>
			<AbsoluteFill style={{opacity: cut}}>
				<Frame bg="ember" push={0.08} origin={[960, 600]}>
					<rect x={0} y={0} width={1920} height={1080} fill="#ff6a2a" opacity={0.06 + fire * 0.1} />
					<g fill="#0a0504">
						<path d="M300,560 L960,360 L1620,560 L1540,580 L380,580 Z" />
						<rect x={420} y={580} width={1080} height={280} />
					</g>
					{[...Array(12)].map((_, i) => (
						<Flame key={i} x={380 + i * 100} y={580 + (i % 3) * 16} s={(0.5 + random(`if${i}`) * 0.8) * fire} t={t} seed={i} opacity={0.9} />
					))}
					<rect x={0} y={860} width={1920} height={220} fill="#070302" />
					<Embers t={t} n={60} amount={fire} y0={880} />
					<Txt x={960} y={230} size={60} color={GOLD_SOFT} opacity={cut}>
						蘇我蝦夷の屋敷
					</Txt>
				</Frame>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ============================================================
// F. ShinranDream：六角堂にこもる僧の前に光が現れ、立ち上がって歩き出す
// ============================================================
export const ShinranDream: React.FC = () => {
	const {t, ph} = useBeat();
	const light = ph(0.4, 0.6);
	const rise = ph(0.62, 0.72);
	const walk = ph(0.72, 1, (q) => q);
	return (
		<Frame bg="night" push={0.06} origin={[900, 600]}>
			<Stars t={t} n={60} h={260} />
			{/* 六角堂 */}
			<g fill="#06080d">
				<path d="M500,360 L960,220 L1420,360 L1360,380 L560,380 Z" />
				<path d="M930,220 L960,170 L990,220 Z" fill={GOLD} opacity={0.6} />
				<rect x={600} y={380} width={720} height={480} />
			</g>
			<rect x={760} y={440} width={400} height={420} fill="#2a1d10" />
			<rect x={760} y={440} width={400} height={420} fill="#ffe2a0" opacity={light * 0.3} />
			<circle cx={960} cy={620} r={80 + light * 140} fill="#fff1c4" opacity={light * 0.45} filter="url(#sa-soft)" />
			{[...Array(10)].map((_, i) => {
				const a = (i / 10) * Math.PI * 2 + t / 200;
				return <line key={i} x1={960} y1={620} x2={960 + Math.cos(a) * 190} y2={620 + Math.sin(a) * 190} stroke="#fff1c4" strokeWidth={3} opacity={light * 0.3} />;
			})}
			<rect x={0} y={860} width={1920} height={220} fill="#06070a" />
			{/* 僧：座る→立つ→歩き出す */}
			<g opacity={1 - rise}>
				<Sil x={960} y={860} s={0.6} rim="#ffe2a8">
					<MonkSeated t={t} />
				</Sil>
			</g>
			<g opacity={rise}>
				<Sil x={960 + walk * 760} y={880} s={0.62} rim="#ffe2a8" flip>
					<g transform={`translate(0 ${Math.abs(Math.sin(t / 6)) * -6 * walk})`}>
						<Monk t={t} pray />
					</g>
				</Sil>
			</g>
			<Txt x={180} y={150} size={52} color="#d7c9a8" anchor="start" opacity={ph(0.02, 0.1)}>
				1201年
			</Txt>
			<Txt x={180} y={240} size={72} color={GOLD_SOFT} anchor="start" opacity={ph(0.02, 0.1) * (1 - walk)}>
				百日こもる
			</Txt>
		</Frame>
	);
};

// ============================================================
// G. MasashigeReads：四天王寺で、武将が老僧から金の軸の巻物を受け取って読む。のちに東の魚・西の鳥の影
// ============================================================
export const MasashigeReads: React.FC = () => {
	const {t, ph} = useBeat();
	const give = ph(0.1, 0.35, easeIO);
	const read = ph(0.38, 0.55);
	const shadows = ph(0.6, 1, (q) => q);
	const sx = interpolate(give, [0, 1], [820, 1060]);
	return (
		<Frame bg="hall" push={0.06} origin={[960, 520]}>
			{/* 壁に映る影 */}
			<rect x={0} y={0} width={1920} height={860} fill="#1a120a" />
			<circle cx={960} cy={480} r={420} fill="#ffcf8a" opacity={0.16} filter="url(#sa-soft)" />
			<g opacity={shadows * 0.55}>
				<g transform={`translate(${1700 - shadows * 900} ${300 + Math.sin(t / 12) * 20}) scale(2.2)`}>
					<path d="M-60,0 C-30,-30 40,-30 60,0 C40,30 -30,30 -60,0 Z M60,0 L100,-26 L94,0 L100,26 Z" fill="#000" />
				</g>
				<g transform={`translate(${200 + shadows * 700} ${180 + shadows * 100}) scale(2)`}>
					<path d={`M0,0 C-40,${-30 - Math.sin(t / 4) * 30} -90,${-30 - Math.sin(t / 4) * 30} -120,${-10 - Math.sin(t / 4) * 20} C-80,-10 -40,0 0,10 C40,0 80,-10 120,${-10 - Math.sin(t / 4) * 20} C90,${-30 - Math.sin(t / 4) * 30} 40,${-30 - Math.sin(t / 4) * 30} 0,0 Z`} fill="#000" />
				</g>
			</g>
			<rect x={0} y={860} width={1920} height={220} fill="#070504" />
			{/* 老僧と武将 */}
			<Sil x={640} y={900} s={0.8} rim="#ffd9a0">
				<OldMonk t={t} give={1 - give} />
			</Sil>
			<Sil x={1260} y={900} s={0.82} rim="#ffd9a0" flip>
				<Samurai t={t} read={read} />
			</Sil>
			{/* 金の軸の巻物 */}
			<g transform={`translate(${sx} ${560 - read * 60})`}>
				<circle r={90} fill="#ffe2a0" opacity={0.3} filter="url(#sa-soft)" />
				{read > 0 ? (
					<g>
						<rect x={-120 * read} y={-50} width={240 * read} height={100} fill="url(#sa-paper)" stroke="#8a7348" strokeWidth={2} />
						<rect x={-120 * read - 10} y={-58} width={14} height={116} rx={4} fill="url(#sa-gold)" />
						<rect x={120 * read - 4} y={-58} width={14} height={116} rx={4} fill="url(#sa-gold)" />
					</g>
				) : (
					<g transform="rotate(90) scale(0.5)">
						<RolledScroll x={0} y={0} />
					</g>
				)}
			</g>
			<Txt x={960} y={150} size={56} color={GOLD_SOFT} opacity={ph(0.02, 0.1)}>
				1332年 四天王寺
			</Txt>
		</Frame>
	);
};

// ============================================================
// H. BanknoteCount：お札のシルエット（無地の長方形）が7枚、1930〜1986の年とともに積み重なる
// ============================================================
export const BanknoteCount: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.05, 0.8, (v) => v);
	const year = Math.round(1930 + 56 * q);
	return (
		<Frame bg="ink" push={0.05} origin={[960, 540]}>
			<Dust t={t} n={30} />
			{[...Array(7)].map((_, i) => {
				const o = interpolate(q, [i / 7, i / 7 + 0.08], [0, 1], clamp);
				const x = 420 + i * 180;
				const y = 640 - i * 26;
				return (
					<g key={i} opacity={o} transform={`translate(${x} ${y - (1 - o) * 60}) rotate(${-8 + i * 2.5})`}>
						<rect x={-230} y={-120} width={460} height={240} rx={8} fill={['#c9b48a', '#b9c4a6', '#c4b0b8', '#a9bcc6', '#c6b896', '#b4c0a2', '#cbbf9a'][i]} stroke="#5a4a30" strokeWidth={4} />
						<rect x={-210} y={-100} width={420} height={200} rx={4} fill="none" stroke="#6a5a40" strokeWidth={3} opacity={0.6} />
						<ellipse cx={120} cy={0} rx={70} ry={86} fill="#000" opacity={0.08} />
						<circle cx={-150} cy={-50} r={26} fill="none" stroke="#6a5a40" strokeWidth={3} opacity={0.5} />
					</g>
				);
			})}
			<Txt x={960} y={180} size={120} color={GOLD_SOFT} glow>
				{`${year}年`}
			</Txt>
			<Txt x={1640} y={820} size={110} color={SHU_SOFT} glow>
				{`${Math.min(7, Math.floor(q * 7 + 0.15))}回`}
			</Txt>
		</Frame>
	);
};

// ============================================================
// I. KondoFire：1949年1月26日、足場に囲まれた金堂から煙と火。壁画が灰色に。1950年の法律、防火デーへ
// ============================================================
export const KondoFire: React.FC = () => {
	const {t, ph} = useBeat();
	const fire = ph(0.08, 0.35);
	const gray = ph(0.3, 0.55);
	const yq = ph(0.62, 0.9, (q) => q);
	const year = yq < 0.35 ? Math.round(interpolate(yq, [0, 0.2], [1949, 1950], clamp)) : Math.round(interpolate(yq, [0.4, 0.8], [1950, 1955], clamp));
	return (
		<Frame bg="night" push={0.05} origin={[800, 560]}>
			<Stars t={t} n={50} h={240} />
			{/* 煙 */}
			{[...Array(12)].map((_, i) => (
				<circle key={i} cx={700 + Math.sin(t / 30 + i) * 80 + i * 10} cy={360 - ((t * 0.9 + i * 50) % 400)} r={70 + i * 8} fill="#3a3530" opacity={0.3 * fire} filter="url(#sa-soft)" />
			))}
			{/* 金堂（二重の屋根） */}
			<g fill="#06080d">
				<path d="M300,430 Q760,330 1220,430 L1180,450 L340,450 Z" />
				<rect x={420} y={450} width={680} height={100} />
				<path d="M220,560 Q760,450 1300,560 L1260,580 L260,580 Z" />
				<rect x={360} y={580} width={800} height={280} />
			</g>
			{/* 足場 */}
			<g stroke="#8a7a5a" strokeWidth={4} opacity={0.75}>
				{[...Array(12)].map((_, i) => (
					<line key={i} x1={260 + i * 92} y1={300} x2={260 + i * 92} y2={860} />
				))}
				{[...Array(7)].map((_, i) => (
					<line key={i} x1={240} y1={320 + i * 88} x2={1290} y2={320 + i * 88} />
				))}
			</g>
			{/* 内側の壁画（色→灰色） */}
			<g transform="translate(760 840) scale(0.42)">
				<rect x={-500} y={-560} width={1000} height={560} fill={gray > 0.5 ? '#6f6c66' : '#e3d4b4'} />
				<g opacity={1 - gray}>
					<MuralFigure color />
				</g>
				<g opacity={gray}>
					<MuralFigure color={false} />
				</g>
			</g>
			{[...Array(10)].map((_, i) => (
				<Flame key={i} x={400 + i * 80} y={590 + (i % 2) * 260} s={(0.4 + random(`kf${i}`) * 0.5) * fire * (1 - yq * 0.6)} t={t} seed={i} opacity={0.85} />
			))}
			<rect x={0} y={860} width={1920} height={220} fill="#050608" />
			<Embers t={t} n={40} x0={300} x1={1200} y0={860} amount={fire * (1 - yq)} />
			<Txt x={1560} y={200} size={64} color="#fbf3df" opacity={ph(0.02, 0.1)}>
				1949年1月26日
			</Txt>
			{/* その後 */}
			<g opacity={interpolate(yq, [0, 0.1], [0, 1], clamp)}>
				<Txt x={1560} y={460} size={110} color={GOLD_SOFT} glow>
					{`${year}年`}
				</Txt>
				<Txt x={1560} y={560} size={52} color="#efe4cc" gothic>
					{year < 1955 ? '文化財保護法' : '文化財防火デー'}
				</Txt>
			</g>
		</Frame>
	);
};

// ============================================================
// J. GlassPlateCamera：1935年、大きな蛇腹カメラが壁画を少しずつ分割して撮る（格子が埋まっていく）
// ============================================================
export const GlassPlateCamera: React.FC = () => {
	const {ph} = useBeat();
	const q = ph(0.08, 0.95, (v) => v);
	const cols = 6;
	const rows = 4;
	const n = cols * rows;
	const done = q * n;
	const cur = Math.min(n - 1, Math.floor(done));
	const cx = cur % cols;
	const cy = Math.floor(cur / cols);
	const gx = 980;
	const gy = 230;
	const cw = 140;
	const ch = 140;
	const flash = 1 - (done % 1);
	const camY = interpolate(cy, [0, rows - 1], [0, 3 * ch]);
	return (
		<Frame bg="ink" push={0.04} origin={[960, 540]}>
			{/* 壁画の壁 */}
			<rect x={gx - 20} y={gy - 20} width={cols * cw + 40} height={rows * ch + 40} fill="#2b2925" />
			<g transform={`translate(${gx + (cols * cw) / 2} ${gy + rows * ch - 6}) scale(0.62)`} opacity={0.25}>
				<MuralFigure color={false} />
			</g>
			{[...Array(n)].map((_, i) => {
				const c = i % cols;
				const r = Math.floor(i / cols);
				const on = interpolate(done - i, [0, 0.3], [0, 1], clamp);
				return (
					<g key={i}>
						<defs>
							<clipPath id={`sa-gp${i}`}>
								<rect x={gx + c * cw} y={gy + r * ch} width={cw} height={ch} />
							</clipPath>
						</defs>
						<g clipPath={`url(#sa-gp${i})`} opacity={on}>
							<rect x={gx} y={gy} width={cols * cw} height={rows * ch} fill="#cfcac0" />
							<g transform={`translate(${gx + (cols * cw) / 2} ${gy + rows * ch - 6}) scale(0.62)`} style={{filter: 'grayscale(1)'}}>
								<MuralFigure color={false} />
							</g>
						</g>
						<rect x={gx + c * cw + 2} y={gy + r * ch + 2} width={cw - 4} height={ch - 4} fill="none" stroke="#e6eef8" strokeOpacity={0.35} strokeWidth={2} />
					</g>
				);
			})}
			<rect x={gx + cx * cw} y={gy + cy * ch} width={cw} height={ch} fill="none" stroke={GOLD_SOFT} strokeWidth={5} />
			{/* 撮影の光 */}
			<rect x={gx + cx * cw} y={gy + cy * ch} width={cw} height={ch} fill="#ffffff" opacity={flash > 0.85 ? 0.6 : 0} />
			<path d={`M520,${420 + camY * 0.5} L${gx + cx * cw},${gy + cy * ch} L${gx + cx * cw},${gy + cy * ch + ch} Z`} fill="#fff4d0" opacity={0.08} />
			{/* 蛇腹カメラ（三脚の上で、上下・左右に動く） */}
			<g transform={`translate(${380 + cx * 14} ${380 + camY * 0.5})`}>
				<g fill="#cfd8ea" filter="url(#sa-glow)" opacity={0.5}>
					<rect x={-150} y={-80} width={110} height={160} />
				</g>
				<rect x={-150} y={-80} width={110} height={160} fill="#1b1712" stroke="#5a4a30" strokeWidth={3} />
				{[...Array(7)].map((_, i) => (
					<rect key={i} x={-40 + i * 24} y={-70 + i * 4} width={24} height={140 - i * 8} fill={i % 2 ? '#2a221a' : '#3a2f22'} />
				))}
				<rect x={128} y={-46} width={46} height={92} fill="#1b1712" stroke="#5a4a30" strokeWidth={3} />
				<circle cx={174} cy={0} r={22} fill="#3a4a5a" stroke="#9aa4b4" strokeWidth={3} />
				<line x1={-90} y1={80} x2={-180} y2={500} stroke="#4a3a24" strokeWidth={8} />
				<line x1={-90} y1={80} x2={0} y2={500} stroke="#4a3a24" strokeWidth={8} />
				<line x1={-90} y1={80} x2={-90} y2={500} stroke="#4a3a24" strokeWidth={8} />
			</g>
			<Txt x={180} y={170} size={72} color={GOLD_SOFT} anchor="start">
				1935年
			</Txt>
		</Frame>
	);
};

// ============================================================
// K. TextbookChange：2017年、教科書の「聖徳太子」が「厩戸王」に書き換えられかけ、反対の声で元に戻る
// ============================================================
export const TextbookChange: React.FC<{readonly count?: number}> = ({count}) => {
	const {t, ph} = useBeat();
	const strike = ph(0.12, 0.28, easeIO);
	const alt = ph(0.25, 0.35);
	const voices = ph(0.38, 0.72, (q) => q);
	const back = ph(0.75, 0.88);
	return (
		<Frame bg="ink" push={0.05} origin={[700, 520]}>
			<OpenBook x={700} y={520} w={980} h={660}>
				<TextLines x0={-440} x1={-60} y0={-260} y1={280} n={8} seed="tb" />
				<TextLines x0={60} x1={160} y0={-80} y1={280} n={3} seed="tc" />
				<g>
					<rect x={240} y={-300} width={120} height={430} fill="#ffd970" opacity={back * 0.45} />
					<VText x={300} y={-240} text="聖徳太子" size={96} gap={104} color={SUMI} />
					<line x1={300} y1={-300} x2={300} y2={-300 + 420 * strike * (1 - back)} stroke={SHU} strokeWidth={10} />
					<g opacity={alt * (1 - back)}>
						<VText x={410} y={-220} text="厩戸王" size={72} gap={80} color={SHU} />
					</g>
				</g>
			</OpenBook>
			{/* 反対の声 */}
			{[...Array(26)].map((_, i) => {
				const o = interpolate(voices * 26 - i, [0, 1], [0, 1], clamp) * (1 - back * 0.6);
				const x = 1280 + random(`vx${i}`) * 560;
				const y = 300 + random(`vy${i}`) * 380;
				return (
					<g key={i} opacity={o} transform={`translate(${x} ${y}) scale(${0.7 + random(`vs${i}`) * 0.5})`}>
						<rect x={-50} y={-28} width={100} height={52} rx={26} fill="#f6ecd6" />
						<path d="M-20,22 L-34,42 L-2,22 Z" fill="#f6ecd6" />
						{[0, 1, 2].map((d) => (
							<circle key={d} cx={-24 + d * 24} cy={-2} r={6} fill={SUMI} opacity={0.4 + 0.6 * Math.abs(Math.sin(t / 6 + d + i))} />
						))}
					</g>
				);
			})}
			<Txt x={1560} y={210} size={60} color="#d7c9a8">
				2017年
			</Txt>
			{count ? (
				<Txt x={1560} y={860} size={90} color={GOLD_SOFT} glow opacity={ph(0.4, 0.45)}>
					{`約${Math.round(count * voices).toLocaleString('en-US')}件`}
				</Txt>
			) : null}
		</Frame>
	);
};

// ============================================================
// L. CraftsmenPrayer：大工・職人たちが番匠堂の前で手を合わせる（太子講）
// ============================================================
export const CraftsmenPrayer: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.03, 0.2);
	return (
		<Frame bg="hall" push={0.06} origin={[960, 560]}>
			<Hall x={960} y={760} s={1.1} lit={0.6 + Math.sin(t / 20) * 0.1} />
			{[[560, 460], [1360, 460]].map(([x, y], i) => (
				<g key={i}>
					<circle cx={x} cy={y} r={80} fill="#ffb860" opacity={0.25} filter="url(#sa-soft)" />
					<rect x={x - 26} y={y - 40} width={52} height={80} rx={20} fill="#e2763a" opacity={0.9} />
					<line x1={x} y1={y - 40} x2={x} y2={y - 90} stroke="#2a1d10" strokeWidth={4} />
				</g>
			))}
			{/* 線香の煙 */}
			{[...Array(8)].map((_, k) => {
				const q = ((t + k * 15) % 120) / 120;
				return <circle key={k} cx={960 + Math.sin(q * 6 + k) * 30 * q} cy={780 - q * 300} r={6 + q * 22} fill="#cfc6b8" opacity={(1 - q) * 0.25} filter="url(#sa-blur3)" />;
			})}
			<rect x={920} y={760} width={80} height={40} fill="#3a2a16" />
			<rect x={0} y={860} width={1920} height={220} fill="#070504" />
			{/* 職人たち（道具を置き、手を合わせる） */}
			{[...Array(9)].map((_, i) => {
				const x = 260 + i * 175 + (i > 3 ? 120 : 0);
				return (
					<g key={i} opacity={a}>
						<Sil x={x} y={920 + (i % 2) * 16} s={0.5} rim="#ffd49a" flip={x > 960}>
							<Prayer t={t} k={i} />
						</Sil>
						{i % 3 === 0 ? <path d={`M${x - 70},900 L${x - 70},860 L${x - 50},860 L${x - 50},880 L${x + 10},880 L${x + 10},900 Z`} fill="#8a7a5a" /> : null}
					</g>
				);
			})}
			<Txt x={960} y={170} size={64} color={GOLD_SOFT} opacity={a}>
				番匠堂 太子講
			</Txt>
		</Frame>
	);
};

// ============================================================
// M. PilgrimsOpenDoor：春と秋、夢殿の扉が開き、人々が列をなして救世観音に手を合わせる
// ============================================================
export const PilgrimsOpenDoor: React.FC = () => {
	const {t, ph} = useBeat();
	const open = ph(0.03, 0.25, easeIO);
	const autumn = ph(0.5, 0.6);
	return (
		<Frame bg="night" push={0.05} origin={[960, 560]}>
			<Stars t={t} n={40} h={220} />
			<path d="M420,330 L960,170 L1500,330 L1440,350 L480,350 Z" fill="#0b0f18" />
			<rect x={540} y={350} width={840} height={510} fill="#120f0c" />
			<rect x={750} y={420} width={420} height={440} fill="#1a1208" />
			<g transform="translate(960 860) scale(0.5)" opacity={open}>
				<circle cx={0} cy={-500} r={400} fill="#ffe2a0" opacity={0.35} filter="url(#sa-soft)" />
				<g opacity={0.9}>
					<KannonFigure glow={1} />
				</g>
			</g>
			<Doors open={open} x={960} y={420} w={420} h={440} />
			<rect x={0} y={860} width={1920} height={220} fill="#07080b" />
			{/* 花びら／紅葉 */}
			{[...Array(36)].map((_, i) => {
				const y = ((random(`py${i}`) * 900 + t * (1 + random(`pv${i}`))) % 900) - 20;
				const x = (random(`px${i}`) * 1920 + Math.sin(t / 20 + i) * 40) % 1920;
				const col = i % 2 ? '#f2b8c6' : '#d8532a';
				const show = i % 2 ? 1 - autumn : autumn;
				return <ellipse key={i} cx={x} cy={y} rx={7} ry={4} fill={col} opacity={show * 0.8} transform={`rotate(${t * 2 + i * 30} ${x} ${y})`} />;
			})}
			{/* 列をなす人々 */}
			{[...Array(10)].map((_, i) => {
				const q = ((t / (180 + 0)) + i / 10) % 1;
				const x = interpolate(q, [0, 1], [-60, 760]);
				const bow = x > 680 ? 14 : 0;
				return (
					<Sil key={i} x={x} y={900} s={0.34} rim="#ffd9a0" rotate={bow}>
						<Person t={t} k={i} />
					</Sil>
				);
			})}
			{[...Array(6)].map((_, i) => (
				<Sil key={`r${i}`} x={1200 + i * 120} y={900} s={0.32} rim="#ffd9a0" flip>
					<Person t={t} k={i + 20} />
				</Sil>
			))}
			<Txt x={1760} y={170} size={72} color={autumn > 0.5 ? '#ffb08a' : '#ffd0dc'} anchor="end">
				{autumn > 0.5 ? '秋' : '春'}
			</Txt>
		</Frame>
	);
};

// ============================================================
// N. HiddenRecordsGap：隋書（600年の使いあり）と日本書紀（記述なし）。日本書紀側に空白の行が光る
// ============================================================
export const HiddenRecordsGap: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.03, 0.3, (q) => q);
	const hi = ph(0.35, 0.5);
	const gap = ph(0.55, 0.7);
	const pulse = 0.6 + Math.sin(t / 8) * 0.25;
	return (
		<Frame bg="ink" push={0.05} origin={[960, 520]}>
			<OpenBook x={520} y={520} w={680} h={600}>
				<TextLines x0={-300} x1={300} y0={-250} y1={260} n={10} seed="sui" shown={a} />
				<rect x={116} y={-272} width={128} height={546} fill="#efe4c8" />
				<rect x={116} y={-272} width={128} height={546} fill={GOLD} opacity={hi * 0.3} />
				<g opacity={hi}>
					<text x={180} y={-200} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={46} fill={SHU}>
						600年
					</text>
					<VText x={180} y={-110} text="倭の使い" size={68} gap={80} color={SUMI} />
				</g>
			</OpenBook>
			<OpenBook x={1400} y={520} w={680} h={600}>
				<TextLines x0={-300} x1={-60} y0={-250} y1={260} n={4} seed="nk1" shown={a} />
				<TextLines x0={60} x1={300} y0={-250} y1={260} n={4} seed="nk2" shown={a} />
				<rect x={116} y={-272} width={128} height={546} fill="#efe4c8" />
				<rect x={116} y={-272} width={128} height={546} fill="none" stroke={SHU} strokeWidth={5} strokeDasharray="16 10" opacity={gap * pulse} />
				<rect x={116} y={-272} width={128} height={546} fill="#fff4d0" opacity={gap * 0.5 * pulse} />
			</OpenBook>
			<Txt x={520} y={160} size={68} color={GOLD_SOFT} opacity={ph(0.02, 0.1)}>
				隋書
			</Txt>
			<Txt x={1400} y={160} size={68} color={GOLD_SOFT} opacity={ph(0.02, 0.1)}>
				日本書紀
			</Txt>
		</Frame>
	);
};

// ============================================================
// O. MotherWifePrince：太子・母・妃の3人が寄り添い、一つの墓（三骨一廟）へ
// ============================================================
export const MotherWifePrince: React.FC = () => {
	const {t, ph} = useBeat();
	const fade = ph(0.4, 0.6);
	const tomb = ph(0.45, 0.65);
	const go = ph(0.6, 0.85, easeIO);
	const lbl = ph(0.85, 0.95);
	const pos = [
		{x: 760, rim: '#ffd9a0'},
		{x: 960, rim: '#ffe8b8'},
		{x: 1160, rim: '#ffd9a0'},
	];
	return (
		<Frame bg="night" push={0.05} origin={[960, 560]}>
			<Stars t={t} n={80} h={360} />
			<circle cx={960} cy={560} r={360} fill="#ffe2a0" opacity={0.12} filter="url(#sa-soft)" />
			{/* 墓（円い塚と石の入口） */}
			<g opacity={tomb}>
				<path d="M460,860 C520,520 1400,520 1460,860 Z" fill="#0d1522" />
				<path d="M460,860 C520,520 1400,520 1460,860" fill="none" stroke="#3a4a66" strokeWidth={4} />
				<rect x={880} y={700} width={160} height={160} fill="#1a1a1e" stroke="#4a4a52" strokeWidth={4} />
				<rect x={900} y={720} width={120} height={140} fill="#ffe2a0" opacity={go * 0.6} />
			</g>
			<rect x={0} y={860} width={1920} height={220} fill="#06070a" />
			{/* 3人 */}
			<g opacity={1 - fade}>
				<Sil x={pos[0].x} y={880} s={0.72} rim={pos[0].rim}>
					<Lady t={t} k={0} />
				</Sil>
				<Sil x={pos[1].x} y={880} s={0.8} rim={pos[1].rim}>
					<Prince t={t} />
				</Sil>
				<Sil x={pos[2].x} y={880} s={0.7} rim={pos[2].rim} flip>
					<Lady t={t} k={2} />
				</Sil>
			</g>
			{/* 3つの光が墓へ */}
			{pos.map((p, i) => {
				const x = interpolate(go, [0, 1], [p.x, 930 + i * 30]);
				const y = interpolate(go, [0, 1], [560, 790]);
				return (
					<g key={i} opacity={fade * (1 - go * 0.6)}>
						<circle cx={x} cy={y} r={40} fill="#fff1c4" opacity={0.5} filter="url(#sa-glow)" />
						<circle cx={x} cy={y} r={14} fill="#fff8e0" />
					</g>
				);
			})}
			<Txt x={960} y={220} size={84} color={GOLD_SOFT} glow opacity={lbl}>
				三骨一廟
			</Txt>
		</Frame>
	);
};

// ============================================================
// P. ForgedTexts：中世、太子の名を借りた予言書が何冊も作られていく（筆が勝手に動き、巻物が増える）
// ============================================================
export const ForgedTexts: React.FC = () => {
	const {ph} = useBeat();
	const q = ph(0.05, 0.95, (v) => v);
	const n = 14;
	const made = q * n;
	const cur = made % 1;
	const bx = 1300 - cur * 420;
	const by = 360 + Math.sin(cur * Math.PI * 6) * 120;
	return (
		<Frame bg="hall" push={0.06} origin={[1000, 520]}>
			<circle cx={1100} cy={460} r={380} fill="#ffcf8a" opacity={0.14} filter="url(#sa-soft)" />
			{/* 机と紙 */}
			<rect x={760} y={640} width={700} height={40} fill="#3a2414" />
			<rect x={800} y={680} width={30} height={180} fill="#2a1a0e" />
			<rect x={1390} y={680} width={30} height={180} fill="#2a1a0e" />
			<rect x={840} y={220} width={540} height={420} fill="url(#sa-paper)" stroke="#8a7348" strokeWidth={3} />
			{[...Array(6)].map((_, i) => {
				const o = interpolate(cur * 6 - i, [0, 1], [0, 1], clamp);
				return <line key={i} x1={1320 - i * 80} y1={260} x2={1320 - i * 80} y2={260 + 340 * o} stroke={SUMI} strokeWidth={10} strokeDasharray="22 12" opacity={0.75} />;
			})}
			{/* ひとりでに動く筆 */}
			<g transform={`translate(${bx} ${by}) rotate(-20)`}>
				<rect x={-8} y={-220} width={16} height={200} fill="#6a4a20" />
				<path d="M-10,-24 L10,-24 L0,20 Z" fill={SUMI} />
				<circle cx={0} cy={0} r={30} fill="#ffe8b0" opacity={0.25} filter="url(#sa-glow)" />
			</g>
			<rect x={0} y={860} width={1920} height={220} fill="#070504" />
			{/* 増えていく巻物 */}
			{[...Array(n)].map((_, i) => {
				const o = interpolate(made - i, [0, 0.3], [0, 1], clamp);
				const left = i % 2 === 0;
				const k = Math.floor(i / 2);
				const x = left ? 420 - (k % 2) * 60 : 1640 + (k % 2) * 60;
				const y = 840 - k * 56;
				return (
					<g key={i} opacity={o} transform={`translate(0 ${(1 - o) * -40})`}>
						<RolledScroll x={x} y={y} s={0.9} rot={(random(`fr${i}`) - 0.5) * 8} />
					</g>
				);
			})}
			<Txt x={180} y={160} size={72} color={GOLD_SOFT} anchor="start" opacity={ph(0.02, 0.1)}>
				中世
			</Txt>
		</Frame>
	);
};
