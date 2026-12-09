import type React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {minchoFamily, gothicFamily} from '../theme';
import {useBeatLength} from './Cinema';
import {DeityShape, PersonShape, PriestShape} from './SuwaFigures';

// 風景を写真ではなく、Remotionで描いて動かす（演出ルール：風景の写真は使わない）。
// 空・山・湖・森・町・神社・人物を組み合わせて、場面ごとに別の絵をつくる。外部の素材は使わない。
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (t: number) => 1 - (1 - t) ** 3;

type Sky = 'dawn' | 'morning' | 'day' | 'dusk' | 'sunset' | 'night' | 'storm' | 'overcast' | 'snowy' | 'autumn';
const SKY: Record<Sky, [string, string, string]> = {
	dawn: ['#0d1830', '#4a5d88', '#f0b080'],
	morning: ['#5b86b8', '#a9c6df', '#f3e2c4'],
	day: ['#3f79b8', '#8fbbe0', '#dcecf5'],
	dusk: ['#141c38', '#5b4a74', '#e0866a'],
	sunset: ['#2a1f3e', '#b4563f', '#f6b25c'],
	night: ['#02050e', '#0b1830', '#1c3156'],
	storm: ['#05070e', '#1a2236', '#34405c'],
	overcast: ['#3c4658', '#6d7888', '#a7b0bc'],
	snowy: ['#46546c', '#8090a8', '#c8d2de'],
	autumn: ['#3a6aa0', '#9cc0dc', '#f2dcb0'],
};
// 山・陸の色（遠い → 近い）
const LAND: Record<Sky, string[]> = {
	dawn: ['#3a4a70', '#26324e', '#161d30'],
	morning: ['#6f87a6', '#4f6a86', '#2f4458'],
	day: ['#7d98b4', '#557a8e', '#2f5244'],
	dusk: ['#3c3656', '#272640', '#15152a'],
	sunset: ['#6b3a48', '#43263a', '#211626'],
	night: ['#101a30', '#0b1222', '#060a14'],
	storm: ['#1c2436', '#121826', '#0a0e18'],
	overcast: ['#6a7484', '#4c5666', '#2e3644'],
	snowy: ['#7c8aa0', '#5a687e', '#36404f'],
	autumn: ['#8a7a6a', '#a0623a', '#5a3a22'],
};
const WATER: Record<Sky, [string, string]> = {
	dawn: ['#9aa9c0', '#2c3850'],
	morning: ['#b8cadc', '#4c6680'],
	day: ['#8fb4d4', '#2e5878'],
	dusk: ['#a08098', '#2a2440'],
	sunset: ['#f0a86a', '#4a2a36'],
	night: ['#40567a', '#0e1830'],
	storm: ['#3a4660', '#101624'],
	overcast: ['#a4afbd', '#4e5a6a'],
	snowy: ['#c2ccd8', '#5c6a7e'],
	autumn: ['#a8c4da', '#3c5c74'],
};

export type Mtn = {readonly y: number; readonly amp: number; readonly seed: string; readonly n?: number; readonly snow?: boolean; readonly color?: string};
export type Fig = {readonly kind: 'deity' | 'priest' | 'person' | 'child' | 'rider' | 'kneel' | 'walker'; readonly x: number; readonly y: number; readonly s: number; readonly flip?: boolean; readonly walk?: number};
export type LandProps = {
	readonly sky: Sky;
	readonly sun?: readonly [number, number];
	readonly moon?: readonly [number, number];
	readonly stars?: boolean;
	readonly milky?: boolean;
	readonly clouds?: number;
	readonly mtns?: readonly Mtn[];
	// 湖：水面の上端、凍っているか、氷の道（なし／せり上がる／一本の筋／かすかな名残）
	readonly lake?: {readonly top: number; readonly frozen?: boolean; readonly ridge?: 'grow' | 'line' | 'ghost' | 'crack'; readonly path?: number};
	readonly river?: boolean;
	readonly bridge?: boolean;
	readonly forest?: {readonly y: number; readonly n: number; readonly size: number; readonly x0?: number; readonly x1?: number; readonly color?: string};
	readonly town?: {readonly y: number; readonly x0: number; readonly x1: number; readonly lights?: boolean};
	readonly fields?: boolean;
	readonly shore?: 'left' | 'right' | 'full' | 'none';
	readonly torii?: {readonly x: number; readonly y: number; readonly s: number};
	readonly shrine?: {readonly x: number; readonly y: number; readonly s: number};
	readonly pillars?: readonly (readonly [number, number, number])[];
	readonly truck?: {readonly y: number};
	readonly cranes?: number;
	readonly deer?: readonly (readonly [number, number, number])[];
	readonly birds?: number;
	readonly figs?: readonly Fig[];
	readonly snow?: number;
	readonly rain?: boolean;
	readonly fog?: boolean;
	readonly move?: 'in' | 'out' | 'left' | 'right' | 'up';
	readonly caption?: string;
};

const ridgePts = (seed: string, y: number, amp: number, n: number) => {
	// 大きなうねり＋小さな起伏。峰は少しとがらせる
	const pts: [number, number][] = [];
	const m = n * 3;
	for (let i = 0; i <= m; i++) {
		const x = (2200 / m) * i - 140;
		const big = random(`${seed}${Math.floor(i / 3)}`) * (1 - (i % 3) / 3) + random(`${seed}${Math.floor(i / 3) + 1}`) * ((i % 3) / 3);
		const small = (random(`${seed}s${i}`) - 0.5) * 0.22;
		pts.push([x, y - amp * Math.max(0, big ** 1.4 + small)]);
	}
	return pts;
};
const ridgePath = (pts: [number, number][], dy = 0) => {
	let d = `M-140,1200 L${pts[0][0]},${pts[0][1] + dy}`;
	for (let i = 1; i < pts.length; i++) {
		const [x0, y0] = pts[i - 1];
		const [x1, y1] = pts[i];
		d += ` Q${x0.toFixed(0)},${(y0 + dy).toFixed(0)} ${((x0 + x1) / 2).toFixed(0)},${((y0 + y1) / 2 + dy).toFixed(0)}`;
	}
	return d + ' L2060,1200 Z';
};
// 雪：高い峰の頂だけに白くのせる
const snowCaps = (pts: [number, number][], y: number, amp: number) =>
	pts
		.map(([x, py], i) => {
			if (i < 3 || i > pts.length - 4) return '';
			const h = y - py;
			if (h < amp * 0.4 || [1, 2, 3].some((k) => py > pts[i - k][1] || py > pts[i + k][1])) return '';
			const [lx, ly] = pts[i - 3];
			const [rx, ry] = pts[i + 3];
			const f = 0.55;
			const a = [x + (lx - x) * f, py + (ly - py) * f];
			const b = [x + (rx - x) * f, py + (ry - py) * f];
			const mid = (a[1] + b[1]) / 2 + 6;
			return `M${x},${py} L${a[0].toFixed(0)},${a[1].toFixed(0)} L${(x - (x - a[0]) * 0.4).toFixed(0)},${(mid - 10).toFixed(0)} L${x},${(mid + 4).toFixed(0)} L${(x + (b[0] - x) * 0.4).toFixed(0)},${(mid - 8).toFixed(0)} L${b[0].toFixed(0)},${b[1].toFixed(0)} Z`;
		})
		.join(' ');

const Defs: React.FC = () => (
	<defs>
		<filter id="lsoft" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="22" />
		</filter>
		<filter id="lglow" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="6" />
		</filter>
		<filter id="rimGlow" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="7" />
		</filter>
	</defs>
);

const Torii: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly fill: string}> = ({x, y, s, fill}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
		<path d="M-190,-300 Q0,-330 190,-300 L200,-322 Q0,-356 -200,-322 Z" />
		<rect x={-170} y={-270} width={340} height={18} />
		<rect x={-140} y={-306} width={26} height={306} />
		<rect x={114} y={-306} width={26} height={306} />
		<rect x={-10} y={-300} width={20} height={34} />
	</g>
);

const Shrine: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly fill: string}> = ({x, y, s, fill}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
		<path d="M-260,-150 Q-140,-170 0,-260 Q140,-170 260,-150 L240,-130 L-240,-130 Z" />
		<rect x={-200} y={-132} width={400} height={110} />
		<rect x={-230} y={-24} width={460} height={24} />
		<path d="M-40,-262 L0,-300 L40,-262 Z" />
	</g>
);

export const Horse: React.FC<{readonly t: number}> = ({t}) => {
	const g = Math.sin(t / 5) * 8;
	return (
		<g>
			<path d="M-150,-250 C-60,-280 80,-280 140,-250 L180,-330 C190,-350 215,-350 222,-330 L232,-300 L200,-280 L170,-215 C160,-180 120,-170 100,-175 L-120,-175 C-150,-180 -170,-200 -170,-230 Z" />
			<path d={`M-130,-185 L${-150 + g},0 L${-128 + g},0 L-100,-180 Z M-70,-185 L${-60 - g},0 L${-40 - g},0 L-45,-180 Z M70,-185 L${60 + g},0 L${82 + g},0 L95,-180 Z M120,-185 L${140 - g},0 L${160 - g},0 L145,-180 Z`} />
			<path d={`M-165,-235 Q${-215 + g},-200 ${-205 + g},-140 L-190,-140 Q-195,-200 -160,-225 Z`} />
		</g>
	);
};

const FigureAt: React.FC<{readonly f: Fig; readonly t: number; readonly rim: string; readonly len: number}> = ({f, t, rim, len}) => {
	const wx = f.walk ? interpolate(t, [0, Math.max(60, len)], [0, f.walk]) : 0;
	const shape =
		f.kind === 'deity' ? <DeityShape pose="stand" t={t} /> :
		f.kind === 'walker' ? <DeityShape pose="walk" t={t} sword={false} /> :
		f.kind === 'kneel' ? <DeityShape pose="kneel" t={t} /> :
		f.kind === 'priest' ? <PriestShape t={t} /> :
		f.kind === 'person' ? <PersonShape t={t} /> :
		f.kind === 'child' ? <g transform="scale(0.7)"><PersonShape t={t} /></g> :
		<g><Horse t={t} /><g transform="translate(10 -250) scale(0.5)"><PersonShape t={t} /></g></g>;
	return (
		<g transform={`translate(${f.x + wx} ${f.y}) scale(${f.flip ? -f.s : f.s} ${f.s})`}>
			<g fill={rim} filter="url(#rimGlow)" opacity={0.85}>{shape}</g>
			<g fill="#06080d">{shape}</g>
		</g>
	);
};

export const Land: React.FC<LandProps> = (p) => {
	const t = useCurrentFrame();
	const len = useBeatLength();
	const k = interpolate(t, [0, Math.max(60, len)], [0, 1], clamp);
	const [s0, s1, s2] = SKY[p.sky];
	const lands = LAND[p.sky];
	const [w0, w1] = WATER[p.sky];
	const id = `${p.sky}${p.lake?.top ?? 0}${p.mtns?.[0]?.seed ?? ''}`;
	const mv = p.move ?? 'in';
	const scale = mv === 'out' ? 1.12 - 0.1 * k : mv === 'in' ? 1.02 + 0.1 * k : 1.08;
	const tx = mv === 'left' ? 60 - 120 * k : mv === 'right' ? -60 + 120 * k : 0;
	const ty = mv === 'up' ? 40 - 80 * k : 0;
	const rim = p.sky === 'night' || p.sky === 'storm' ? '#bcd8ff' : p.sky === 'dawn' || p.sky === 'sunset' || p.sky === 'dusk' ? '#ffc48c' : '#fff2d8';
	const lakeTop = p.lake?.top ?? 1080;
	// 氷の道（手前 → 奥）
	const rp: [number, number][] = [];
	const ph = p.lake?.path ?? 0;
	for (let i = 0; i <= 40; i++) {
		const q = i / 40;
		rp.push([200 + ph * 180 + q * 1400 + Math.sin(q * (8 + ph) + ph) * 40, 1080 - q * (1080 - lakeTop - 10) + Math.sin(q * 21 + ph) * 6]);
	}
	const rd = rp.map((pt, i) => `${i ? 'L' : 'M'}${pt[0].toFixed(0)},${pt[1].toFixed(0)}`).join(' ');
	const grow = p.lake?.ridge === 'grow' ? interpolate(t, [10, 90], [0, 1], {...clamp, easing: ease}) : 1;
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', background: '#04060c'}}>
			<Defs />
			<defs>
				<linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor={s0} />
					<stop offset="0.6" stopColor={s1} />
					<stop offset="1" stopColor={s2} />
				</linearGradient>
				<linearGradient id={`wat${id}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor={w0} />
					<stop offset="1" stopColor={w1} />
				</linearGradient>
			</defs>
			<g style={{transformOrigin: '960px 560px', scale: String(scale), translate: `${tx}px ${ty}px`}}>
				<rect x={-200} y={-100} width={2320} height={1300} fill={`url(#sky${id})`} />
				{p.stars || p.milky ? (
					<g fill="#eaf2ff">
						{new Array(140).fill(0).map((_, i) => (
							<circle key={i} cx={random(`lx${i}`) * 2000 - 40} cy={random(`ly${i}`) * 560} r={0.7 + random(`lr${i}`) * 1.8} opacity={0.25 + 0.55 * Math.abs(Math.sin(t / (10 + random(`lt${i}`) * 30) + i))} />
						))}
					</g>
				) : null}
				{p.milky ? (
					<g transform="rotate(-28 960 300)" opacity={0.9}>
						<ellipse cx={960} cy={300} rx={1300} ry={90} fill="#b8c6ff" opacity={0.18} filter="url(#lsoft)" />
						<ellipse cx={960} cy={300} rx={1100} ry={36} fill="#f2e6ff" opacity={0.22} filter="url(#lsoft)" />
						{new Array(260).fill(0).map((_, i) => (
							<circle key={i} cx={-200 + random(`mx${i}`) * 2300} cy={300 + (random(`my${i}`) - 0.5) * 160 * random(`mz${i}`)} r={0.6 + random(`mr${i}`) * 1.4} fill="#ffffff" opacity={0.3 + 0.6 * Math.abs(Math.sin(t / 20 + i))} />
						))}
					</g>
				) : null}
				{p.sun ? (
					<g>
						<circle cx={p.sun[0]} cy={p.sun[1]} r={260} fill="#ffd49a" opacity={0.35} filter="url(#lsoft)" />
						{new Array(14).fill(0).map((_, i) => {
							const a = (i / 14) * Math.PI * 2 + t / 300;
							return <line key={i} x1={p.sun![0]} y1={p.sun![1]} x2={p.sun![0] + Math.cos(a) * 520} y2={p.sun![1] + Math.sin(a) * 520} stroke="#ffe2b0" strokeWidth={6} opacity={0.08} />;
						})}
						<circle cx={p.sun[0]} cy={p.sun[1]} r={46} fill="#fff1d4" />
					</g>
				) : null}
				{p.moon ? (
					<g>
						<circle cx={p.moon[0]} cy={p.moon[1]} r={180} fill="#cfe0ff" opacity={0.25} filter="url(#lsoft)" />
						<circle cx={p.moon[0]} cy={p.moon[1]} r={58} fill="#f4f0dc" />
					</g>
				) : null}
				{new Array(p.clouds ?? 0).fill(0).map((_, i) => (
					<ellipse key={i} cx={((random(`cx${i}${id}`) * 2200 + t * (0.4 + random(`cs${i}`))) % 2400) - 240} cy={80 + random(`cy${i}${id}`) * 260} rx={260 + random(`cr${i}`) * 260} ry={40 + random(`ch${i}`) * 40} fill={p.sky === 'night' || p.sky === 'storm' ? '#2a3550' : '#ffffff'} opacity={p.sky === 'night' ? 0.35 : 0.45} filter="url(#lsoft)" />
				))}
				{(p.mtns ?? []).map((m, i) => {
					const pts = ridgePts(m.seed, m.y, m.amp, m.n ?? 16);
					const col = m.color ?? lands[Math.min(i, lands.length - 1)];
					return (
						<g key={i}>
							<path d={ridgePath(pts)} fill={col} />
							{m.snow ? <path d={snowCaps(pts, m.y, m.amp)} fill="#eef3fa" opacity={0.92} /> : null}
						</g>
					);
				})}
				{p.fog ? (
					<g>
						{[0, 1, 2].map((i) => (
							<rect key={i} x={-200 + Math.sin(t / 60 + i) * 80} y={lakeTop - 80 + i * 40} width={2320} height={60} fill="#e6ecf4" opacity={0.18} filter="url(#lsoft)" />
						))}
					</g>
				) : null}
				{p.town ? (
					<g>
						{new Array(Math.round((p.town.x1 - p.town.x0) / 26)).fill(0).map((_, i) => {
							const x = p.town!.x0 + i * 26;
							const h = 14 + random(`th${i}${id}`) * (random(`tb${i}`) > 0.9 ? 70 : 30);
							return (
								<g key={i}>
									<rect x={x} y={p.town!.y - h} width={22} height={h} fill={lands[lands.length - 1]} />
									{p.town!.lights && random(`tl${i}`) > 0.35 ? <rect x={x + 6} y={p.town!.y - h + 6} width={5} height={5} fill="#ffcf7a" opacity={0.6 + 0.4 * Math.sin(t / 9 + i)} /> : null}
								</g>
							);
						})}
					</g>
				) : null}
				{p.lake ? (
					<g>
						<rect x={-200} y={lakeTop} width={2320} height={1300 - lakeTop} fill={`url(#wat${id})`} />
						{new Array(30).fill(0).map((_, i) => {
							const y = lakeTop + 6 + (i / 30) ** 1.5 * (1080 - lakeTop);
							const off = p.lake!.frozen ? 0 : Math.sin(t / 14 + i) * 30;
							return <line key={i} x1={random(`wl${i}`) * 700 + off - 200} y1={y} x2={1000 + random(`wr${i}`) * 1100 + off} y2={y} stroke="#ffffff" strokeOpacity={p.lake!.frozen ? 0.06 + random(`wo${i}`) * 0.08 : 0.05 + 0.06 * Math.abs(Math.sin(t / 10 + i))} strokeWidth={1 + (i / 30) * 3} />;
						})}
						{p.sun && p.sun[1] < lakeTop ? <rect x={p.sun[0] - 30} y={lakeTop} width={60} height={1080 - lakeTop} fill="#ffe0a8" opacity={0.3 + 0.1 * Math.sin(t / 6)} filter="url(#lglow)" /> : null}
						{p.moon && p.moon[1] < lakeTop ? <rect x={p.moon[0] - 22} y={lakeTop} width={44} height={1080 - lakeTop} fill="#e6eeff" opacity={0.25} filter="url(#lglow)" /> : null}
						{p.lake.ridge === 'grow' || p.lake.ridge === 'line' ? (
							<g>
								<path d={rd} stroke="#e8f8ff" strokeWidth={26} fill="none" strokeDasharray={3200} strokeDashoffset={3200 * (1 - grow)} opacity={0.45} filter="url(#lglow)" />
								<path d={rd} stroke="#f8fdff" strokeWidth={8} fill="none" strokeLinejoin="round" strokeDasharray={3200} strokeDashoffset={3200 * (1 - grow)} />
								{rp.filter((_, i) => i % 3 === 0 && i / 40 < grow).map(([x, y], i) => (
									<path key={i} d={`M${x - 14},${y} L${x - 4},${y - 22 * (1 - i / 16)} L${x + 6},${y - 8} L${x + 14},${y}`} fill="#f4fbff" opacity={0.85} />
								))}
							</g>
						) : null}
						{p.lake.ridge === 'ghost' ? <path d={rd} stroke="#e6f6ff" strokeWidth={5} fill="none" strokeDasharray="18 26" opacity={0.4 * Math.max(0, Math.sin(t / 18))} /> : null}
						{p.lake.ridge === 'crack' ? (
							<path d={rd} stroke="#dff2ff" strokeWidth={2.5} fill="none" strokeDasharray={3200} strokeDashoffset={3200 * (1 - interpolate(t, [10, 120], [0, 1], clamp))} opacity={0.8} />
						) : null}
					</g>
				) : null}
				{p.river ? (
					<g>
						<path d={`M760,${lakeTop === 1080 ? 620 : lakeTop} C700,700 1100,760 900,860 C760,930 1000,1000 1100,1100 L1400,1100 C1260,1000 1060,940 1180,860 C1340,760 900,700 840,620 Z`} fill={w0} opacity={0.85} />
						{new Array(10).fill(0).map((_, i) => (
							<line key={i} x1={880 + random(`rv${i}`) * 300} y1={700 + i * 40} x2={940 + random(`rw${i}`) * 300} y2={700 + i * 40} stroke="#ffffff" strokeOpacity={0.25} strokeWidth={2} strokeDasharray="30 40" strokeDashoffset={-t * 3} />
						))}
					</g>
				) : null}
				{p.fields ? (
					<g>
						{new Array(7).fill(0).map((_, i) => (
							<path key={i} d={`M-200,${760 + i * 50} Q960,${740 + i * 52 + (i % 2) * 20} 2120,${770 + i * 48}`} stroke={p.sky === 'autumn' ? '#c8a060' : '#7f9a6a'} strokeWidth={22} strokeOpacity={0.35} fill="none" />
						))}
					</g>
				) : null}
				{p.forest ? (
					<g fill={p.forest.color ?? lands[lands.length - 1]}>
						{new Array(p.forest.n).fill(0).map((_, i) => {
							const x0 = p.forest!.x0 ?? -100;
							const x1 = p.forest!.x1 ?? 2020;
							const x = x0 + ((x1 - x0) * (i + random(`fx${i}${id}`) * 0.6)) / p.forest!.n;
							const h = p.forest!.size * (0.7 + random(`fh${i}${id}`) * 0.6);
							const sw = Math.sin(t / 25 + i) * h * 0.02;
							return <path key={i} d={`M${x + sw},${p.forest!.y - h} L${x + h * 0.28},${p.forest!.y} L${x - h * 0.28},${p.forest!.y} Z`} />;
						})}
						<rect x={-200} y={p.forest.y - 2} width={2320} height={1300 - p.forest.y} />
					</g>
				) : null}
				{p.bridge ? (
					<g fill="#0c0f18">
						<rect x={-200} y={640} width={2320} height={26} />
						<rect x={-200} y={610} width={2320} height={6} />
						{new Array(14).fill(0).map((_, i) => <rect key={i} x={-100 + i * 160} y={612} width={6} height={30} />)}
						{[300, 900, 1500].map((x) => <rect key={x} x={x} y={660} width={40} height={300} />)}
					</g>
				) : null}
				{p.truck ? (
					<g transform={`translate(${interpolate(t, [0, Math.max(60, len)], [-200, 120])} ${p.truck.y})`} fill="#0a0d14">
						<rect x={1200} y={-150} width={170} height={130} rx={10} />
						<rect x={380} y={-60} width={840} height={36} />
						<rect x={360} y={-170} width={900} height={96} rx={48} fill="#3a2a1c" />
						{[440, 560, 1000, 1120, 1300].map((x) => <circle key={x} cx={x} cy={-12} r={34} />)}
						<rect x={1280} y={-130} width={70} height={50} fill="#7a96b8" opacity={0.6} />
					</g>
				) : null}
				{new Array(p.cranes ?? 0).fill(0).map((_, i) => {
					// クレーン車：格子のブーム、ワイヤーで吊った御柱
					const x = 380 + i * 1100;
					const dir = i === 0 ? 1 : -1;
					const ang = (-58 + Math.sin(t / 50 + i) * 2) * (Math.PI / 180);
					const L = 620;
					const tx2 = x + dir * Math.cos(ang) * -L * -1;
					const ty2 = 860 + Math.sin(ang) * L;
					const hx = tx2;
					const hy = ty2 + 260 + Math.sin(t / 20 + i) * 6;
					return (
						<g key={i}>
							<rect x={x - 130} y={860} width={260} height={70} rx={10} fill="#141a26" />
							<rect x={x - 60} y={810} width={110} height={60} fill="#1a2232" />
							{[-100, -40, 40, 100].map((dx) => <circle key={dx} cx={x + dx} cy={938} r={24} fill="#0a0d14" />)}
							<line x1={x} y1={850} x2={tx2} y2={ty2} stroke="#d8a020" strokeWidth={18} />
							{new Array(9).fill(0).map((_, k) => {
								const q = k / 9;
								return <line key={k} x1={x + (tx2 - x) * q} y1={850 + (ty2 - 850) * q - 8} x2={x + (tx2 - x) * (q + 0.11)} y2={850 + (ty2 - 850) * (q + 0.11) + 8} stroke="#8a6410" strokeWidth={3} />;
							})}
							<line x1={tx2} y1={ty2} x2={hx} y2={hy} stroke="#1a1a1a" strokeWidth={3} />
							<rect x={hx - 260} y={hy} width={520} height={46} rx={23} fill="#5a3e26" />
						</g>
					);
				})}
				{(p.shore ?? 'none') !== 'none' ? (
					<path d={p.shore === 'left' ? 'M-200,1200 L-200,930 Q300,900 700,950 L820,1200 Z' : p.shore === 'right' ? 'M2120,1200 L2120,920 Q1600,900 1200,955 L1100,1200 Z' : 'M-200,1200 L-200,960 Q600,925 1100,955 Q1500,975 2120,945 L2120,1200 Z'} fill="#080b12" />
				) : null}
				{p.torii ? <Torii x={p.torii.x} y={p.torii.y} s={p.torii.s} fill={p.sky === 'day' || p.sky === 'morning' || p.sky === 'autumn' ? '#b33a24' : '#0a0d14'} /> : null}
				{p.shrine ? <Shrine x={p.shrine.x} y={p.shrine.y} s={p.shrine.s} fill="#0a0d14" /> : null}
				{(p.pillars ?? []).map(([x, y, h], i) => (
					<g key={i}>
						<rect x={x - 14} y={y - h} width={28} height={h} fill="#2a1c12" />
						<path d={`M${x - 14},${y - h} L${x},${y - h - 40} L${x + 14},${y - h} Z`} fill="#2a1c12" />
					</g>
				))}
				{(p.deer ?? []).map(([x, y, s], i) => (
					<g key={i} transform={`translate(${x + Math.sin(t / 50 + i) * 6} ${y}) scale(${s})`} fill="#07090f">
						<path d="M-90,-120 C-40,-140 50,-140 80,-120 L100,-180 L95,-230 L110,-232 L115,-190 L130,-235 L142,-232 L128,-180 L140,-160 L118,-150 L100,-90 L95,0 L82,0 L80,-80 L-60,-85 L-70,0 L-84,0 L-90,-80 Z" />
					</g>
				))}
				{new Array(p.birds ?? 0).fill(0).map((_, i) => {
					const x = ((random(`bx${i}`) * 1600 + t * 2.2) % 2200) - 140;
					const y = 160 + random(`by${i}`) * 200 + Math.sin(t / 12 + i) * 10;
					const f = Math.sin(t / 3 + i) * 10;
					return <path key={i} d={`M${x - 20},${y - f} Q${x - 8},${y - 4} ${x},${y} Q${x + 8},${y - 4} ${x + 20},${y - f}`} stroke="#0a0d14" strokeWidth={3} fill="none" />;
				})}
				{(p.figs ?? []).map((f, i) => <FigureAt key={i} f={f} t={t + i * 7} rim={rim} len={len} />)}
				{p.rain ? (
					<g stroke="#c8d6ea" strokeOpacity={0.35} strokeWidth={2}>
						{new Array(90).fill(0).map((_, i) => {
							const y = (random(`ry${i}`) * 1200 + t * 28) % 1200 - 60;
							const x = random(`rx${i}`) * 2000;
							return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 40} />;
						})}
					</g>
				) : null}
				{p.snow ? (
					<g fill="#ffffff">
						{new Array(p.snow).fill(0).map((_, i) => {
							const sp = 0.6 + random(`sv${i}`) * 1.4;
							const y = ((random(`sy${i}`) * 1240 + t * sp * 2.2) % 1240) - 80;
							const x = (random(`sx${i}`) * 2100 + t * 0.5 * sp + Math.sin(t / 30 + i) * 14) % 2100 - 90;
							return <circle key={i} cx={x} cy={y} r={1.5 + random(`sr${i}`) * 3} opacity={0.35 + random(`so${i}`) * 0.5} />;
						})}
					</g>
				) : null}
			</g>
			{p.caption ? (
				<text x={1860} y={70} textAnchor="end" fontFamily={gothicFamily} fontWeight={700} fontSize={30} fill="#e8eef8" opacity={0.75}>
					{p.caption}
				</text>
			) : null}
			<rect width={1920} height={1080} fill="url(#vign)" />
			<defs>
				<radialGradient id="vign" cx="0.5" cy="0.5" r="0.75">
					<stop offset="0.6" stopColor="#000" stopOpacity={0} />
					<stop offset="1" stopColor="#000" stopOpacity={0.5} />
				</radialGradient>
			</defs>
		</svg>
	);
};

// 御神渡りの氷：寄りの構図で、氷が裂けてせり上がる
export const IceRidgeRise: React.FC<{readonly sky?: Sky; readonly seed?: string; readonly faint?: boolean}> = ({sky = 'overcast', seed = 'a', faint = false}) => {
	const t = useCurrentFrame();
	const crack = interpolate(t, [6, 40], [0, 1], {...clamp, easing: ease});
	const rise = faint ? 0.15 : interpolate(t, [30, 110], [0, 1], {...clamp, easing: ease});
	const shake = t > 30 && t < 60 && !faint ? Math.sin(t * 2.3) * 3 : 0;
	const [s0, s1, s2] = SKY[sky];
	const pts: [number, number][] = [];
	for (let i = 0; i <= 30; i++) {
		const q = i / 30;
		const y = 1100 - q ** 0.7 * 600;
		pts.push([960 + Math.sin(q * 6 + random(seed) * 6) * 300 * (1 - q * 0.7) + (q - 0.5) * 300, y]);
	}
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
			<defs>
				<linearGradient id={`irs${seed}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor={s0} />
					<stop offset="0.7" stopColor={s1} />
					<stop offset="1" stopColor={s2} />
				</linearGradient>
				<linearGradient id={`iri${seed}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#c6d2e0" />
					<stop offset="1" stopColor="#56657c" />
				</linearGradient>
				<filter id="irg">
					<feGaussianBlur stdDeviation="4" />
				</filter>
			</defs>
			<g transform={`translate(${shake} 0)`} style={{transformOrigin: '960px 700px', scale: String(1.02 + 0.06 * interpolate(t, [0, 300], [0, 1], clamp))}}>
				<rect width={1920} height={500} fill={`url(#irs${seed})`} />
				<path d={ridgePath(ridgePts(`ir${seed}`, 470, 140, 14))} fill={LAND[sky][1]} />
				<rect y={480} width={1920} height={600} fill={`url(#iri${seed})`} />
				{new Array(24).fill(0).map((_, i) => (
					<line key={i} x1={random(`ia${i}${seed}`) * 900} y1={500 + (i / 24) ** 1.4 * 580} x2={900 + random(`ib${i}${seed}`) * 1020} y2={500 + (i / 24) ** 1.4 * 580} stroke="#ffffff" strokeOpacity={0.12} strokeWidth={1 + i * 0.12} />
				))}
				<path d={pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(0)},${p[1].toFixed(0)}`).join(' ')} stroke="#1c2534" strokeWidth={4} fill="none" strokeDasharray={2400} strokeDashoffset={2400 * (1 - crack)} />
				{pts.map(([x, y], i) => {
					const q = 1 - i / 30;
					const h = (20 + random(`ih${i}${seed}`) * 70) * q * rise;
					const w = (26 + random(`iw${i}${seed}`) * 40) * q;
					return (
						<g key={i}>
							<path d={`M${x - w},${y} L${x - w * 0.4},${y - h} L${x + w * 0.2},${y - h * 0.7} L${x + w * 0.5},${y - h * 1.1} L${x + w},${y} Z`} fill="#eef7ff" opacity={0.95} />
							<path d={`M${x - w * 0.4},${y - h} L${x + w * 0.5},${y - h * 1.1} L${x + w * 0.1},${y} Z`} fill="#9fbcd8" opacity={0.5} />
						</g>
					);
				})}
				<path d={pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(0)},${p[1].toFixed(0)}`).join(' ')} stroke="#ffffff" strokeWidth={30 * rise} fill="none" opacity={0.25} filter="url(#irg)" />
			</g>
		</svg>
	);
};

// 断層がずれて盆地が開き、水がたまる（諏訪湖のでき方の模式図）
export const PullApartBasin: React.FC = () => {
	const t = useCurrentFrame();
	const slide = interpolate(t, [20, 140], [0, 1], {...clamp, easing: ease});
	const fill = interpolate(t, [120, 220], [0, 1], clamp);
	const o = slide * 110;
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', background: '#0b1222'}}>
			{/* 上から見た図：左右の大地が逆向きにずれ、曲がり目にくぼみが開く */}
			<text x={960} y={190} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={60} fill="#fbf6ea">上から見た図：断層が横にずれる</text>
			<g transform="translate(960 600) scale(0.62)">
				<path d={`M-900,${-420 - o} L-60,${-420 - o} L-60,${-60 - o} C-60,${20 - o} 40,${40 - o} 40,${120 - o} L40,${420 - o} L-900,${420 - o} Z`} fill="#4b5a44" stroke="#c8b98a" strokeWidth={3} />
				<path d={`M900,${-420 + o} L-20,${-420 + o} L-20,${-140 + o} C-20,${-60 + o} 80,${-40 + o} 80,${40 + o} L80,${420 + o} L900,${420 + o} Z`} fill="#56644c" stroke="#c8b98a" strokeWidth={3} />
				<path d={`M-60,${-60 - o} C-60,${20 - o} 40,${40 - o} 40,${120 - o} L80,${40 + o} C80,${-40 + o} -20,${-60 + o} -20,${-140 + o} Z`} fill="#2e6c8a" opacity={fill} />
				<g opacity={interpolate(t, [20, 40], [0, 1], clamp)} fontFamily={minchoFamily} fontWeight={800} fill="#fbf6ea">
					<path d={`M-420,${-200 - o} l0,-120 l-24,40 m24,-40 l24,40`} stroke="#ffd27a" strokeWidth={8} fill="none" />
					<path d={`M420,${200 + o} l0,120 l-24,-40 m24,40 l24,-40`} stroke="#ffd27a" strokeWidth={8} fill="none" />
					<text x={-420} y={-360 - o} textAnchor="middle" fontSize={84}>ずれる</text>
					<text x={420} y={400 + o} textAnchor="middle" fontSize={84}>ずれる</text>
				</g>
				<text x={160} y={-10} fontFamily={minchoFamily} fontWeight={800} fontSize={96} fill="#9fe0ff" opacity={fill}>← くぼみに水がたまる</text>
			</g>
		</svg>
	);
};

// 572年分の冬を並べ、そのうち凍らなかった冬の数を別に並べる（数字の図解。並び順で時期は示さない）
export const WinterGrid: React.FC<{readonly total: number; readonly hot: number; readonly from: number}> = ({total, hot, from}) => {
	const t = useCurrentFrame();
	const cols = 44;
	const shown = Math.round(interpolate(t, [6, 100], [0, total], clamp));
	const hs = Math.round(interpolate(t, [110, 170], [0, hot], clamp));
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', background: '#0a1224'}}>
			<text x={200} y={130} fontFamily={minchoFamily} fontWeight={800} fontSize={52} fill="#cfe0f4">{from}年から {shown}年分の冬</text>
			{new Array(total).fill(0).map((_, i) => (
				<rect key={i} x={200 + (i % cols) * 35} y={170 + Math.floor(i / cols) * 40} width={26} height={30} rx={4} fill="#9fc4e8" opacity={i < shown ? 0.55 : 0.05} />
			))}
			<text x={200} y={790} fontFamily={minchoFamily} fontWeight={800} fontSize={60} fill="#ff8a5a" opacity={hs ? 1 : 0}>凍らなかった冬 {hs}回</text>
			{new Array(hot).fill(0).map((_, i) => (
				<rect key={i} x={200 + i * 41} y={830} width={32} height={42} rx={5} fill="#ff6a3a" opacity={i < hs ? 1 : 0} />
			))}
		</svg>
	);
};
