import type React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {gothicFamily, minchoFamily} from '../theme';
import {useBeatLength} from './Cinema';
import {DeityShape, PersonShape, PriestShape} from './SuwaFigures';
import {Horse, Land} from './SuwaLand';

// ナレーションの出来事をそのまま描くアニメーション（写真が語りと合わない場面用）。外部の素材は使わない。
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (t: number) => 1 - (1 - t) ** 3;
const INK = '#06080d';

// 逆光のシルエット（後ろに光のにじみ）
const Sil: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly rim?: string; readonly flip?: boolean; readonly rotate?: number; readonly opacity?: number; readonly children: React.ReactNode}> = ({x, y, s, rim = '#ffd2a0', flip, rotate = 0, opacity = 1, children}) => (
	<g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
		<g fill={rim} filter="url(#sglow)" opacity={0.85}>
			{children}
		</g>
		<g fill={INK}>{children}</g>
	</g>
);

const Over: React.FC<{readonly children: React.ReactNode}> = ({children}) => (
	<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
		<defs>
			<filter id="sglow" x="-50%" y="-50%" width="200%" height="200%">
				<feGaussianBlur stdDeviation="7" />
			</filter>
			<filter id="ssoft" x="-50%" y="-50%" width="200%" height="200%">
				<feGaussianBlur stdDeviation="20" />
			</filter>
		</defs>
		{children}
	</svg>
);

const Count: React.FC<{readonly x: number; readonly y: number; readonly v: string; readonly size?: number; readonly anchor?: 'start' | 'middle' | 'end'; readonly color?: string; readonly opacity?: number}> = ({x, y, v, size = 96, anchor = 'middle', color = '#ffd27a', opacity = 1}) => (
	<text x={x} y={y} textAnchor={anchor} fontFamily={minchoFamily} fontWeight={800} fontSize={size} fill={color} opacity={opacity} stroke="#000" strokeWidth={size / 14} paintOrder="stroke fill">
		{v}
	</text>
);

// 生き神：幼い男の子が神の体とされた。神職たちが頭を下げる
export const ChildGod: React.FC<{readonly variant?: 'night' | 'dawn' | 'hall'}> = ({variant = 'night'}) => {
	const t = useCurrentFrame();
	const glow = interpolate(t, [10, 60], [0, 1], {...clamp, easing: ease});
	const bow = interpolate(t, [30, 70], [0, 1], {...clamp, easing: ease});
	const n = variant === 'hall' ? 4 : 2;
	return (
		<AbsoluteFill>
			{variant === 'hall' ? (
				<Land sky="dusk" forest={{y: 860, n: 22, size: 300}} shrine={{x: 960, y: 900, s: 1.2}} shore="full" move="in" />
			) : variant === 'dawn' ? (
				<Land sky="dawn" sun={[960, 420]} mtns={[{y: 640, amp: 160, seed: 'cg2'}]} shore="full" move="up" />
			) : (
				<Land sky="night" moon={[1500, 170]} stars forest={{y: 900, n: 26, size: 320}} shore="full" move="in" />
			)}
			<Over>
				<circle cx={960} cy={760} r={260} fill="#ffe7b0" opacity={0.35 * glow} filter="url(#ssoft)" />
				<Sil x={960} y={1010} s={0.42} rim="#fff1c8">
					<g transform="scale(0.75)">
						<PersonShape t={t} />
					</g>
				</Sil>
				{new Array(n).fill(0).map((_, i) => {
					const side = i % 2 === 0 ? -1 : 1;
					const k = Math.floor(i / 2);
					return (
						<Sil key={i} x={960 + side * (330 + k * 220)} y={1010} s={0.5 - k * 0.06} flip={side > 0} rotate={side * -12 * bow}>
							<PriestShape t={t + i * 9} />
						</Sil>
					);
				})}
				{new Array(16).fill(0).map((_, i) => {
					const q = ((t * 0.6 + i * 23) % 120) / 120;
					return <circle key={i} cx={960 + Math.sin(i * 7) * 160} cy={900 - q * 380} r={3} fill="#fff4d0" opacity={glow * (1 - q)} />;
				})}
			</Over>
		</AbsoluteFill>
	);
};

const DeerHead: React.FC = () => (
	<g>
		<path d="M-18,-10 C-20,10 -10,30 0,34 C10,30 20,10 18,-10 C12,-20 -12,-20 -18,-10 Z" />
		<path d="M-14,-16 L-30,-44 L-24,-46 L-20,-34 L-34,-56 L-28,-58 L-10,-22 Z M14,-16 L30,-44 L24,-46 L20,-34 L34,-56 L28,-58 L10,-22 Z" />
		<path d="M-18,-8 L-32,-14 L-20,0 Z M18,-8 L32,-14 L20,0 Z" />
	</g>
);
const Pit: React.FC = () => (
	<g>
		<ellipse cx={0} cy={0} rx={22} ry={11} fill="#1a1410" />
		<ellipse cx={0} cy={-2} rx={22} ry={9} fill="none" stroke="#c9a56a" strokeWidth={2} />
	</g>
);

// 数の図：アイコンを一つずつ並べて数え上げる
export const IconCount: React.FC<{readonly n: number; readonly kind: 'deer' | 'pit'; readonly unit: string; readonly label: string}> = ({n, kind, unit, label}) => {
	const t = useCurrentFrame();
	const shown = Math.round(interpolate(t, [10, 110], [0, n], {...clamp, easing: (q) => q}));
	const cols = n > 100 ? 22 : 15;
	const gap = n > 100 ? 66 : 92;
	const x0 = 960 - ((cols - 1) * gap) / 2;
	const y0 = 330 + (n > 100 ? 0 : 20);
	return (
		<AbsoluteFill style={{background: kind === 'deer' ? 'radial-gradient(circle at 50% 40%, #2a1c14, #0b0806)' : 'radial-gradient(circle at 50% 40%, #232a1e, #0a0c08)'}}>
			<Over>
				{new Array(n).fill(0).map((_, i) => {
					const on = i < shown;
					const x = x0 + (i % cols) * gap;
					const y = y0 + Math.floor(i / cols) * (n > 100 ? 56 : 84);
					return (
						<g key={i} transform={`translate(${x} ${y}) scale(${on ? 1 : 0.6})`} opacity={on ? 1 : 0.08} fill={kind === 'deer' ? '#e0b07a' : undefined}>
							{kind === 'deer' ? <DeerHead /> : <Pit />}
						</g>
					);
				})}
				<Count x={1820} y={170} v={`${shown}${unit}`} size={120} anchor="end" />
				<text x={960} y={265} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={56} fill="#f4ead6">
					{label}
				</text>
			</Over>
		</AbsoluteFill>
	);
};

// 国譲り：天から二柱の神が出雲の浜に降り立ち、大国主神に迫る
export const GodsDescend: React.FC = () => {
	const t = useCurrentFrame();
	const d = interpolate(t, [10, 90], [0, 1], {...clamp, easing: ease});
	return (
		<AbsoluteFill>
			<Land sky="sunset" sun={[1500, 380]} clouds={5} lake={{top: 680}} shore="full" move="in" />
			<Over>
				{[0, 1].map((i) => (
					<g key={i}>
						<rect x={560 + i * 220 - 50} y={0} width={100} height={(1 - d) * 400 + 600 * d} fill="#fff1c8" opacity={0.18 * (1 - d * 0.6)} filter="url(#ssoft)" />
						<Sil x={560 + i * 220} y={interpolate(d, [0, 1], [380, 1000])} s={0.5} rim="#fff1c8" opacity={interpolate(t, [10, 30], [0, 1], clamp)}>
							<DeityShape pose="stand" t={t + i * 11} />
						</Sil>
					</g>
				))}
				<Sil x={1420} y={1010} s={0.55} flip>
					<DeityShape pose="stand" t={t} sword={false} />
				</Sil>
			</Over>
		</AbsoluteFill>
	);
};

// 大国主神が、広い矛を二柱に渡して国を譲る。子の事代主神は身を隠す
export const SpearHandover: React.FC = () => {
	const t = useCurrentFrame();
	const hand = interpolate(t, [40, 120], [0, 1], {...clamp, easing: ease});
	const hide = interpolate(t, [10, 50], [1, 0], clamp);
	const sx = interpolate(hand, [0, 1], [1290, 820]);
	return (
		<AbsoluteFill>
			<Land sky="dusk" clouds={3} lake={{top: 700}} shore="full" move="left" />
			<Over>
				<Sil x={1640} y={1010} s={0.42} flip opacity={hide}>
					<DeityShape pose="stand" t={t} sword={false} />
				</Sil>
				<Sil x={1380} y={1010} s={0.55} flip>
					<DeityShape pose="reach" t={t} sword={false} />
				</Sil>
				<g transform={`translate(${sx} 760) rotate(-8)`}>
					<rect x={-260} y={-6} width={520} height={12} fill="#2a2018" />
					<path d="M260,-6 L340,-30 L380,0 L340,30 L260,6 Z" fill="#e8e0c8" />
					<path d="M260,-6 L340,-30 L380,0 L340,30 L260,6 Z" fill="#fff6d8" opacity={0.6} filter="url(#sglow)" />
				</g>
				{[0, 1].map((i) => (
					<Sil key={i} x={480 + i * 180} y={1010} s={0.52}>
						<DeityShape pose="stand" t={t + i * 9} />
					</Sil>
				))}
			</Over>
		</AbsoluteFill>
	);
};

// 朝廷の使いが、信濃の山へ向かう（日本書紀 持統天皇5年）
export const Messengers: React.FC = () => {
	const t = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Land sky="morning" clouds={4} mtns={[{y: 520, amp: 260, seed: 'msg', snow: true, n: 8}, {y: 760, amp: 90, seed: 'msg2'}]} figs={[{kind: 'walker', x: 260, y: 1010, s: 0.42, walk: 900}, {kind: 'walker', x: 120, y: 1012, s: 0.4, walk: 900}, {kind: 'rider', x: -80, y: 1012, s: 0.48, walk: 900}]} shore="full" move="right" />
			<Over>
				<text x={1700} y={470} textAnchor="end" fontFamily={minchoFamily} fontWeight={800} fontSize={64} fill="#fbf6ea" stroke="#000" strokeWidth={5} paintOrder="stroke fill" opacity={interpolate(t, [20, 40], [0, 1], clamp)}>
					信濃へ
				</text>
			</Over>
		</AbsoluteFill>
	);
};

// 古事記と日本書紀を並べる：神がいるのは片方だけ
export const TwoBooks: React.FC = () => {
	const t = useCurrentFrame();
	const a = interpolate(t, [8, 30], [0, 1], clamp);
	const b = interpolate(t, [30, 60], [0, 1], clamp);
	const Book: React.FC<{readonly x: number; readonly title: string; readonly god: boolean; readonly o: number}> = ({x, title, god, o}) => (
		<g opacity={o} transform={`translate(${x} 540)`}>
			<rect x={-300} y={-300} width={600} height={560} rx={12} fill="#e9dcc0" />
			<rect x={-300} y={-300} width={600} height={560} rx={12} fill="none" stroke="#8a6a3a" strokeWidth={6} />
			<line x1={0} y1={-290} x2={0} y2={250} stroke="#b89a68" strokeWidth={4} />
			{new Array(7).fill(0).map((_, i) => (
				<line key={i} x1={-260 + i * 36} y1={-250} x2={-260 + i * 36} y2={200} stroke="#6a5030" strokeOpacity={0.25} strokeWidth={6} strokeDasharray="22 14" />
			))}
			<text x={0} y={-330} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={64} fill="#fbf6ea">
				{title}
			</text>
			{god ? (
				<g>
					<circle cx={150} cy={0} r={130} fill="#ffd88a" opacity={0.5 + 0.2 * Math.sin(t / 8)} filter="url(#ssoft)" />
					<Sil x={150} y={200} s={0.36} rim="#ffe8b0">
						<DeityShape pose="stand" t={t} />
					</Sil>
				</g>
			) : (
				<text x={150} y={60} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={200} fill="#c0392b" opacity={interpolate(t, [70, 90], [0, 1], clamp)}>
					？
				</text>
			)}
		</g>
	);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1c2134, #07090f)'}}>
			<Over>
				<Book x={560} title="古事記" god o={a} />
				<Book x={1360} title="日本書紀" god={false} o={b} />
			</Over>
		</AbsoluteFill>
	);
};

// 遷座祭：神の霊を宿したものを、行列が秋宮から春宮へ運ぶ
export const Procession: React.FC = () => {
	const t = useCurrentFrame();
	const len = useBeatLength();
	const k = interpolate(t, [0, Math.max(60, len)], [0, 1], clamp);
	const x = interpolate(k, [0, 1], [330, 1180]);
	return (
		<AbsoluteFill>
			<Land sky="snowy" mtns={[{y: 560, amp: 160, seed: 'pr', snow: true}]} forest={{y: 800, n: 30, size: 200}} shore="full" snow={70} move="in" />
			<Over>
				<g fill={INK}>
					<path d="M60,880 Q160,820 260,880 L250,890 L70,890 Z" />
					<rect x={90} y={890} width={160} height={110} />
					<path d="M1640,880 Q1740,820 1840,880 L1830,890 L1650,890 Z" />
					<rect x={1670} y={890} width={160} height={110} />
				</g>
				<text x={160} y={800} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={48} fill="#fbf6ea" stroke="#000" strokeWidth={4} paintOrder="stroke fill">秋宮</text>
				<text x={1740} y={800} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={48} fill="#fbf6ea" stroke="#000" strokeWidth={4} paintOrder="stroke fill">春宮</text>
				{[-260, -130, 130, 260].map((dx, i) => (
					<Sil key={i} x={x + dx} y={1010} s={0.36} rim="#e8eef8">
						<PriestShape t={t + i * 8} />
					</Sil>
				))}
				<g transform={`translate(${x} ${905 + Math.sin(t / 5) * 3})`}>
					<rect x={-160} y={-6} width={320} height={10} fill="#1a1410" />
					<rect x={-55} y={-90} width={110} height={84} fill="#1a1410" />
					<path d="M-75,-90 L0,-140 L75,-90 Z" fill="#1a1410" />
					<circle cx={0} cy={-60} r={40} fill="#ffe7a8" opacity={0.4} filter="url(#ssoft)" />
				</g>
			</Over>
		</AbsoluteFill>
	);
};

// お舟祭：青い柴で作った大きな舟に翁と媼の人形を乗せ、氏子たちが曳く
export const BoatFestival: React.FC = () => {
	const t = useCurrentFrame();
	const len = useBeatLength();
	const x = interpolate(t, [0, Math.max(60, len)], [1300, 900], clamp);
	return (
		<AbsoluteFill>
			<Land sky="day" clouds={5} forest={{y: 780, n: 28, size: 220, color: '#2f5244'}} shore="full" move="left" />
			<Over>
				<g transform={`translate(${x} 960)`}>
					<path d="M-330,-40 Q-300,-230 0,-250 Q300,-230 360,-60 L330,30 L-300,30 Z" fill="#3f7a3a" />
					{new Array(60).fill(0).map((_, i) => (
						<line key={i} x1={-300 + random(`bt${i}`) * 640} y1={-200 + random(`bu${i}`) * 220} x2={-300 + random(`bt${i}`) * 640 + 18} y2={-220 + random(`bu${i}`) * 220} stroke="#78b060" strokeWidth={4} />
					))}
					<Sil x={-60} y={-240} s={0.2} rim="#fff2d8">
						<PersonShape t={t} />
					</Sil>
					<Sil x={60} y={-240} s={0.19} rim="#fff2d8">
						<PersonShape t={t + 5} />
					</Sil>
					<line x1={-330} y1={-20} x2={-900} y2={10} stroke="#d8c8a0" strokeWidth={5} />
				</g>
				{[0, 1, 2, 3, 4].map((i) => (
					<Sil key={i} x={x - 520 - i * 110} y={1012} s={0.34} rotate={-8}>
						<PersonShape t={t * 1.6 + i * 9} />
					</Sil>
				))}
			</Over>
		</AbsoluteFill>
	);
};

// 敗れた洩矢の神が、新しい神に従い、祭りを仕切る役目につく
export const MoreyaServes: React.FC = () => {
	const t = useCurrentFrame();
	const rise = interpolate(t, [80, 130], [0, 1], {...clamp, easing: ease});
	return (
		<AbsoluteFill>
			<Land sky="dusk" mtns={[{y: 600, amp: 200, seed: 'ms1'}]} lake={{top: 720}} shore="full" move="in" />
			<Over>
				<circle cx={620} cy={700} r={260} fill="#ffe7b0" opacity={0.3} filter="url(#ssoft)" />
				<Sil x={620} y={1010} s={0.62} rim="#fff1c8">
					<DeityShape pose="stand" t={t} />
				</Sil>
				<g opacity={1 - rise}>
					<Sil x={1180} y={1010} s={0.6} flip rim="#c8d8ff">
						<DeityShape pose="kneel" t={t} />
					</Sil>
				</g>
				<g opacity={rise}>
					<Sil x={1180} y={1010} s={0.55} flip rim="#c8d8ff">
						<PriestShape t={t} />
					</Sil>
					{[0, 1, 2].map((i) => (
						<path key={i} d={`M${1030 + i * 26},${700 + Math.sin(t / 3 + i) * 6} l-12,40 l24,0 Z`} fill="#c9a56a" />
					))}
				</g>
			</Over>
		</AbsoluteFill>
	);
};

// 縄文のビーナス：墓とみられる穴の中に、横たわった完全な形で見つかった（高さ27センチ）
export const DoguInPit: React.FC = () => {
	const t = useCurrentFrame();
	const dig = interpolate(t, [10, 70], [0, 1], {...clamp, easing: ease});
	const h = interpolate(t, [70, 120], [0, 27], clamp);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(#1b2433 0%, #1b2433 30%, #5a4632 30%, #3a2c1e 100%)'}}>
			<Over>
				{new Array(9).fill(0).map((_, i) => (
					<line key={i} x1={0} y1={360 + i * 80} x2={1920} y2={366 + i * 80 + Math.sin(i) * 8} stroke="#2a2016" strokeOpacity={0.5} strokeWidth={6} />
				))}
				<path d={`M560,324 Q560,${324 + 420 * dig} 960,${324 + 440 * dig} Q1360,${324 + 420 * dig} 1360,324 Z`} fill="#24190f" />
				<g opacity={interpolate(t, [50, 70], [0, 1], clamp)} transform="translate(960 700) rotate(-90)">
					<ellipse cx={0} cy={-150} rx={70} ry={60} fill="#d8b070" />
					<path d="M-90,-90 Q-130,-20 -110,40 L-60,40 Q-50,120 -70,180 L-20,180 L0,100 L20,180 L70,180 Q50,120 60,40 L110,40 Q130,-20 90,-90 Z" fill="#c89a5a" />
					<circle cx={0} cy={-150} r={120} fill="#ffe2a0" opacity={0.25} filter="url(#ssoft)" />
				</g>
				<g opacity={interpolate(t, [70, 80], [0, 1], clamp)}>
					<line x1={600} y1={860} x2={600 + 720 * (h / 27)} y2={860} stroke="#ffd27a" strokeWidth={8} />
					<line x1={600} y1={840} x2={600} y2={880} stroke="#ffd27a" strokeWidth={8} />
					<Count x={960} y={230} v={`高さ ${Math.round(h)}センチ`} size={100} />
				</g>
			</Over>
		</AbsoluteFill>
	);
};

// 筒粥：米と小豆を葦の筒と一緒にひと晩炊き、筒の中のかゆの入り方で43種を占う
export const TsutsuGayu: React.FC = () => {
	const t = useCurrentFrame();
	const n = Math.round(interpolate(t, [60, 150], [0, 43], clamp));
	return (
		<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 70%, #3a1c0c, #0a0604)'}}>
			<Over>
				{new Array(6).fill(0).map((_, i) => {
					const q = ((t + i * 20) % 120) / 120;
					return <ellipse key={i} cx={960 + Math.sin(t / 20 + i) * 60} cy={520 - q * 380} rx={80 + q * 120} ry={50 + q * 60} fill="#f4f0ea" opacity={0.22 * (1 - q)} filter="url(#ssoft)" />;
				})}
				{new Array(9).fill(0).map((_, i) => (
					<rect key={i} x={760 + i * 48} y={360 + (i % 3) * 14} width={16} height={260} rx={6} fill="#c9b27a" />
				))}
				<path d="M600,560 L1320,560 Q1300,900 960,920 Q620,900 600,560 Z" fill="#141010" />
				<ellipse cx={960} cy={560} rx={360} ry={50} fill="#2a2420" />
				{new Array(10).fill(0).map((_, i) => (
					<path key={i} d={`M${700 + i * 55},1000 q10,-${60 + Math.sin(t / 3 + i) * 30} 25,-${100 + Math.sin(t / 4 + i) * 30} q15,40 25,100 Z`} fill={i % 2 ? '#ff8a2a' : '#ffcf4a'} opacity={0.9} />
				))}
				<Count x={960} y={210} v={`占う作物 ${n}種`} size={92} />
			</Over>
		</AbsoluteFill>
	);
};

// 明治27年の大風：神馬の小屋が倒れ、木の神の馬が10メートルほど前に飛び出した。人々は、お諏訪さまが馬で戦場へ向かったと語った
export const HorseInStorm: React.FC = () => {
	const t = useCurrentFrame();
	const fall = interpolate(t, [20, 50], [0, 1], {...clamp, easing: (q) => q * q});
	const jump = interpolate(t, [40, 75], [0, 1], {...clamp, easing: ease});
	const ride = interpolate(t, [150, 260], [0, 1], clamp);
	const flash = t % 47 > 43 ? 0.3 : 0;
	return (
		<AbsoluteFill>
			<Land sky="storm" clouds={6} forest={{y: 880, n: 26, size: 260}} shore="full" rain move="in" />
			<Over>
				<rect width={1920} height={1080} fill="#dfe8ff" opacity={flash} />
				<g transform={`translate(560 1000)`}>
					<rect x={-150} y={-260} width={20} height={260} fill={INK} transform={`rotate(${fall * -70} -140 0)`} />
					<rect x={130} y={-260} width={20} height={260} fill={INK} transform={`rotate(${fall * 60} 140 0)`} />
					<path d="M-220,-260 L0,-360 L220,-260 Z" fill={INK} transform={`translate(${fall * 140} ${fall * 200}) rotate(${fall * 35})`} />
				</g>
				<circle cx={560 + jump * 420} cy={850} r={280} fill="#ffe2a8" opacity={0.28 * (1 - ride * 2)} filter="url(#ssoft)" />
				<g opacity={1 - ride * 2}>
					<Sil x={560 + jump * 420} y={1000 - Math.sin(jump * Math.PI) * 120} s={0.7} rim="#d8c8a0">
						<Horse t={0} />
					</Sil>
					<g opacity={interpolate(t, [75, 90], [0, 1], clamp) * (1 - ride * 2)}>
						<line x1={560} y1={880} x2={980} y2={880} stroke="#ffd27a" strokeWidth={6} strokeDasharray="20 12" />
						<Count x={770} y={850} v="約10メートル" size={64} />
					</g>
				</g>
				<g opacity={interpolate(ride, [0.1, 0.3], [0, 1], clamp)}>
					<Sil x={interpolate(ride, [0, 1], [700, 2100])} y={940 - ride * 200} s={0.55} rim="#fff1c8">
						<g>
							<Horse t={t} />
							<g transform="translate(10 -250) scale(0.55)">
								<DeityShape pose="stand" t={t} />
							</g>
						</g>
					</Sil>
				</g>
			</Over>
		</AbsoluteFill>
	);
};

// 諏訪の神に仕える人々が、各地を旅して、お札や箸を配って歩いた
export const Travelers: React.FC = () => {
	const t = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Land sky="autumn" clouds={4} mtns={[{y: 560, amp: 180, seed: 'tr'}]} fields town={{y: 820, x0: 1200, x1: 1800}} figs={[{kind: 'priest', x: 200, y: 1010, s: 0.42, walk: 700}, {kind: 'priest', x: 60, y: 1012, s: 0.4, walk: 700}, {kind: 'person', x: 1500, y: 1010, s: 0.36, flip: true}, {kind: 'person', x: 1620, y: 1012, s: 0.3, flip: true}]} shore="full" move="right" />
			<Over>
				{new Array(8).fill(0).map((_, i) => {
					const q = ((t + i * 25) % 160) / 160;
					return <rect key={i} x={500 + q * 900 + i * 20} y={720 - Math.sin(q * Math.PI) * 200} width={16} height={34} fill="#f4ead0" transform={`rotate(${t * 3 + i * 40} ${508 + q * 900 + i * 20} ${737 - Math.sin(q * Math.PI) * 200})`} opacity={0.85} />;
				})}
			</Over>
		</AbsoluteFill>
	);
};

// 上社の御柱8本を、トレーラーで17.4キロ運んだ
export const TruckRoute: React.FC = () => {
	const t = useCurrentFrame();
	const k = interpolate(t, [20, 160], [0, 1], {...clamp, easing: (q) => q});
	const pts: [number, number][] = [];
	for (let i = 0; i <= 40; i++) {
		const q = i / 40;
		pts.push([260 + q * 1400, 300 + q * 420 + Math.sin(q * 9) * 80]);
	}
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(0)},${p[1].toFixed(0)}`).join(' ');
	const at = pts[Math.round(k * 40)];
	return (
		<AbsoluteFill style={{background: 'radial-gradient(circle at 40% 40%, #23302a, #0a0e0c)'}}>
			<Over>
				<path d={d} stroke="#3c4a44" strokeWidth={26} fill="none" strokeLinecap="round" />
				<path d={d} stroke="#ffd27a" strokeWidth={10} fill="none" strokeDasharray={2600} strokeDashoffset={2600 * (1 - k)} strokeLinecap="round" />
				<text x={240} y={250} fontFamily={minchoFamily} fontWeight={800} fontSize={48} fill="#cfe0d4">山から、車で運ぶ（道すじは模式図）</text>
				<g transform={`translate(${at[0]} ${at[1] - 30})`}>
					<rect x={-120} y={-30} width={200} height={30} fill="#5a3e26" />
					<rect x={80} y={-50} width={50} height={50} rx={6} fill="#c8d6e8" />
					<circle cx={-90} cy={6} r={12} fill="#111" />
					<circle cx={40} cy={6} r={12} fill="#111" />
					<circle cx={110} cy={6} r={12} fill="#111" />
				</g>
				<g transform="translate(260 760)">
					{new Array(8).fill(0).map((_, i) => (
						<rect key={i} x={i * 70} y={0} width={56} height={110} rx={8} fill="#8a5a36" opacity={i < Math.ceil(k * 8 + 0.01) ? 1 : 0.2} />
					))}
					<text x={0} y={-24} fontFamily={gothicFamily} fontWeight={900} fontSize={40} fill="#f4ead6">御柱 8本</text>
				</g>
				<Count x={1820} y={200} v={`${(k * 17.4).toFixed(1)}キロ`} size={120} anchor="end" />
			</Over>
		</AbsoluteFill>
	);
};

// 氏子たちが、国有林にモミの若木10本を植えた
export const Planting: React.FC = () => {
	const t = useCurrentFrame();
	const n = Math.round(interpolate(t, [20, 170], [0, 10], clamp));
	return (
		<AbsoluteFill>
			<Land sky="morning" clouds={3} mtns={[{y: 520, amp: 200, seed: 'pl', snow: true}]} forest={{y: 760, n: 34, size: 220}} shore="full" move="in" />
			<Over>
				{new Array(10).fill(0).map((_, i) => {
					const x = 260 + i * 150;
					const grown = i < n;
					return (
						<g key={i} transform={`translate(${x} ${1000 + (i % 2) * 18})`} opacity={grown ? 1 : 0}>
							<path d="M0,-90 L26,-30 L10,-30 L32,10 L-32,10 L-10,-30 L-26,-30 Z" fill="#2f6a3a" />
							<rect x={-4} y={10} width={8} height={20} fill="#3a2a1a" />
						</g>
					);
				})}
				{[0, 1, 2].map((i) => (
					<Sil key={i} x={300 + i * 520 + (n / 10) * 120} y={1010} s={0.38} rotate={-10}>
						<PersonShape t={t + i * 7} />
					</Sil>
				))}
				<Count x={1820} y={160} v={`モミの若木 ${n}本`} size={80} anchor="end" />
			</Over>
		</AbsoluteFill>
	);
};

// 中世の記録：御神渡りの朝、神の馬が汗にぬれていた。お諏訪さまが馬で湖を渡ったと人々は恐れた
export const GodRidesIce: React.FC = () => {
	const t = useCurrentFrame();
	const len = useBeatLength();
	const k = interpolate(t, [0, Math.max(60, len)], [0, 1], clamp);
	return (
		<AbsoluteFill>
			<Land sky="night" moon={[1500, 160]} stars mtns={[{y: 560, amp: 140, seed: 'gr'}]} lake={{top: 590, frozen: true, ridge: 'line', path: 10}} move="in" />
			<Over>
				<circle cx={interpolate(k, [0, 1], [260, 1500])} cy={interpolate(k, [0, 1], [930, 640])} r={160 * interpolate(k, [0, 1], [1, 0.35])} fill="#cde6ff" opacity={0.3} filter="url(#ssoft)" />
				<Sil x={interpolate(k, [0, 1], [260, 1500])} y={interpolate(k, [0, 1], [1000, 660])} s={interpolate(k, [0, 1], [0.7, 0.22])} rim="#cde6ff">
					<g>
						<Horse t={t} />
						<g transform="translate(10 -250) scale(0.55)">
							<DeityShape pose="stand" t={t} />
						</g>
					</g>
				</Sil>
			</Over>
		</AbsoluteFill>
	);
};

// 明けの海の年：拝観式で使うはずだったしめ縄を、神前でたき上げる
export const ShimenawaFire: React.FC = () => {
	const t = useCurrentFrame();
	const burn = interpolate(t, [20, 200], [0, 1], clamp);
	return (
		<AbsoluteFill>
			<Land sky="night" stars shrine={{x: 960, y: 760, s: 0.9}} forest={{y: 770, n: 30, size: 240}} shore="full" move="in" />
			<Over>
				<circle cx={960} cy={900} r={340} fill="#ff8a3a" opacity={0.3 + 0.08 * Math.sin(t / 3)} filter="url(#ssoft)" />
				<path d="M620,920 Q960,840 1300,920" stroke="#c9a56a" strokeWidth={50 * (1 - burn * 0.8)} fill="none" strokeLinecap="round" opacity={1 - burn * 0.7} />
				{new Array(14).fill(0).map((_, i) => (
					<path key={i} d={`M${740 + i * 32},960 q14,-${120 + Math.sin(t / 3 + i) * 50} 30,-${200 + Math.sin(t / 4 + i * 2) * 60} q16,60 30,200 Z`} fill={i % 3 === 0 ? '#ffe07a' : i % 3 === 1 ? '#ff9a3a' : '#ff5a2a'} opacity={0.9} />
				))}
				{new Array(30).fill(0).map((_, i) => {
					const q = ((t * 1.2 + i * 17) % 140) / 140;
					return <circle key={i} cx={960 + Math.sin(i * 3 + t / 20) * 200 * q} cy={900 - q * 600} r={3} fill="#ffcf6a" opacity={1 - q} />;
				})}
				{[-1, 1].map((s) => (
					<Sil key={s} x={960 + s * 520} y={1010} s={0.5} flip={s > 0} rim="#ffb070">
						<PriestShape t={t} />
					</Sil>
				))}
			</Over>
		</AbsoluteFill>
	);
};

// 諏訪湖の底には、400メートル以上の土砂がたまっている（断面の模式図）
export const LakeSediment: React.FC = () => {
	const t = useCurrentFrame();
	const fill = interpolate(t, [20, 140], [0, 1], {...clamp, easing: ease});
	const depth = Math.round(400 * fill);
	return (
		<AbsoluteFill style={{background: '#0b1222'}}>
			<Over>
				<path d="M0,300 L380,300 L700,960 L1220,960 L1540,300 L1920,300 L1920,1080 L0,1080 Z" fill="#3c3a40" />
				<path d={`M${380 + 320 * (1 - fill * 0.0)},300 L380,300 L${380 + 320 * 1},960 L1220,960 L1540,300 Z`} fill="none" />
				<clipPath id="basin">
					<path d="M380,300 L700,960 L1220,960 L1540,300 Z" />
				</clipPath>
				<g clipPath="url(#basin)">
					{new Array(10).fill(0).map((_, i) => (
						<rect key={i} x={0} y={960 - fill * 620 + i * 62} width={1920} height={62} fill={i % 2 ? '#7a6248' : '#8c7254'} />
					))}
					<rect x={0} y={300} width={1920} height={40} fill="#2e6c8a" />
				</g>
				<line x1={1640} y1={340} x2={1640} y2={340 + 620 * fill} stroke="#ffd27a" strokeWidth={8} />
				<Count x={1620} y={Math.min(860, 360 + 620 * fill)} v={`${depth}メートル以上`.replace(depth < 400 ? '以上' : '__', '')} size={72} anchor="end" />
				<text x={960} y={230} textAnchor="middle" fontFamily={minchoFamily} fontWeight={800} fontSize={56} fill="#9fe0ff">諏訪湖</text>
				<text x={960} y={140} textAnchor="middle" fontFamily={gothicFamily} fontWeight={900} fontSize={40} fill="#e8dcc8" opacity={fill}>湖の底にたまった土砂（模式図）</text>
			</Over>
		</AbsoluteFill>
	);
};

// 神官が鉄の鈴を鳴らし、石や木に降りる神を、子どもに降ろす
export const BellsDescend: React.FC = () => {
	const t = useCurrentFrame();
	const k = interpolate(t, [30, 140], [0, 1], {...clamp, easing: ease});
	const lx = interpolate(k, [0, 1], [1480, 960]);
	const ly = interpolate(k, [0, 1], [560, 780]);
	return (
		<AbsoluteFill>
			<Land sky="dusk" forest={{y: 880, n: 22, size: 300}} shore="full" move="in" />
			<Over>
				<g fill={INK}>
					<path d="M1400,1000 Q1380,860 1480,840 Q1580,860 1560,1000 Z" />
					<rect x={1590} y={600} width={40} height={400} />
					<circle cx={1610} cy={560} r={120} />
				</g>
				<circle cx={lx} cy={ly} r={50} fill="#fff1c8" opacity={0.9} filter="url(#sglow)" />
				<circle cx={lx} cy={ly} r={140} fill="#ffe7b0" opacity={0.35} filter="url(#ssoft)" />
				<Sil x={960} y={1010} s={0.34} rim="#fff1c8">
					<g transform="scale(0.75)">
						<PersonShape t={t} />
					</g>
				</Sil>
				<Sil x={600} y={1010} s={0.5}>
					<PriestShape t={t} />
				</Sil>
				{[0, 1, 2].map((i) => (
					<path key={i} d={`M${700 + i * 22},${640 + Math.sin(t / 2 + i) * 10} l-10,36 l20,0 Z`} fill="#c9a56a" />
				))}
				{[0, 1, 2].map((i) => {
					const q = ((t + i * 15) % 45) / 45;
					return <circle key={i} cx={720} cy={660} r={30 + q * 120} fill="none" stroke="#ffe7b0" strokeWidth={3} opacity={0.6 * (1 - q)} />;
				})}
			</Over>
		</AbsoluteFill>
	);
};
