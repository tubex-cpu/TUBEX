import type React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {colors, gothicFamily, minchoFamily, verdictInfo, type VerdictKind} from '../theme';
import {easeInOut, easeOut, useBeatLength} from './Cinema';
import {CourtImage, type CourtShot} from './CourtImage';

// 聖徳太子判決の、くり返し使う画づくりの部品。
// 同じ部品でも、渡す中身（書物の一文・研究者・年・数字）が違えば別の画になる。

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- 判決の場面の、判事のカット ----------
// 判決の説明が長いときに、カメラの位置（引き・顔の寄り・天秤の側）を変えて切り替える
type Framing = 'wide' | 'face' | 'left' | 'right';
const FRAMING: Record<Framing, {s: [number, number]; o: string}> = {
	wide: {s: [1.04, 1.12], o: '50% 50%'},
	face: {s: [1.55, 1.68], o: '56% 28%'},
	left: {s: [1.4, 1.5], o: '18% 55%'},
	right: {s: [1.38, 1.3], o: '86% 62%'},
};
export const JudgeTalk: React.FC<{readonly shot?: CourtShot; readonly framing?: Framing; readonly verdict?: VerdictKind}> = ({shot = 'court-think', framing = 'wide', verdict}) => {
	const f = useCurrentFrame();
	const len = useBeatLength();
	const fr = FRAMING[framing];
	const s = interpolate(f, [0, Math.max(60, len)], fr.s, easeInOut);
	const v = verdict ? verdictInfo[verdict] : null;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{scale: String(s), transformOrigin: fr.o}}>
				<CourtImage shot={shot} zoom={false} />
			</AbsoluteFill>
			{v ? (
				<div
					style={{
						position: 'absolute',
						right: 80,
						top: 150,
						padding: '14px 40px',
						background: 'rgba(6,8,14,0.82)',
						borderRight: `14px solid ${v.color}`,
						fontFamily: minchoFamily,
						fontWeight: 800,
						fontSize: 64,
						color: v.color,
						letterSpacing: 6,
						opacity: interpolate(f, [4, 16], [0, 1], clamp),
					}}
				>
					{v.label}
				</div>
			) : null}
		</AbsoluteFill>
	);
};

// ---------- 書物・銘文の一文 ----------
// 縦書きで、一字ずつ浮かび上がる。src は「日本書紀」「隋書」など出どころ。「／」で行を分ける
export const Quote: React.FC<{readonly src: string; readonly text: string; readonly note?: string; readonly tone?: 'paper' | 'gold' | 'stone'}> = ({src, text, note, tone = 'paper'}) => {
	const f = useCurrentFrame();
	const len = useBeatLength();
	const cols = text.split('／');
	const total = cols.reduce((a, c) => a + c.length, 0);
	const per = Math.min(3, Math.max(1, (len * 0.55) / Math.max(1, total)));
	const bg =
		tone === 'gold'
			? 'radial-gradient(ellipse at 50% 45%, #4a3410 0%, #1d1406 70%, #0b0803 100%)'
			: tone === 'stone'
				? 'radial-gradient(ellipse at 50% 45%, #3a3a3c 0%, #1b1b1d 70%, #09090a 100%)'
				: 'radial-gradient(ellipse at 50% 45%, #e9dcc0 0%, #cdb991 60%, #8d7651 100%)';
	const ink = tone === 'paper' ? '#1d140b' : tone === 'gold' ? '#f3d58a' : '#e8e3da';
	const cam = interpolate(f, [0, Math.max(60, len)], [1.0, 1.07], easeInOut);
	let k = 0;
	return (
		<AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: tone === 'paper' ? 0.25 : 0.18}}>
				<filter id="qn">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={7} />
					<feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0.9 0" />
				</filter>
				<rect width={1920} height={1080} filter="url(#qn)" />
			</svg>
			<AbsoluteFill style={{scale: String(cam), alignItems: 'center', justifyContent: 'center'}}>
				<div style={{display: 'flex', flexDirection: 'row-reverse', alignItems: 'flex-start', gap: 44, height: 820}}>
					<div
						style={{
							writingMode: 'vertical-rl',
							fontFamily: gothicFamily,
							fontWeight: 900,
							fontSize: 46,
							color: tone === 'paper' ? '#fff6e2' : '#1a1206',
							background: tone === 'paper' ? '#7a1f14' : '#d8b25a',
							padding: '30px 16px',
							letterSpacing: 10,
							opacity: interpolate(f, [0, 12], [0, 1], clamp),
						}}
					>
						{src}
					</div>
					{cols.map((c, ci) => (
						<div key={ci} style={{writingMode: 'vertical-rl', fontFamily: minchoFamily, fontWeight: 800, fontSize: cols.length > 4 ? 66 : 84, lineHeight: 1.25, color: ink, letterSpacing: 8}}>
							{[...c].map((ch, i) => {
								const at = 14 + (k++) * per;
								return (
									<span key={i} style={{opacity: interpolate(f, [at, at + 8], [0, 1], clamp), filter: `blur(${interpolate(f, [at, at + 8], [6, 0], clamp)}px)`}}>
										{ch}
									</span>
								);
							})}
						</div>
					))}
				</div>
			</AbsoluteFill>
			{note ? (
				<div
					style={{
						position: 'absolute',
						left: 90,
						bottom: 250,
						fontFamily: gothicFamily,
						fontWeight: 900,
						fontSize: 44,
						color: '#fff3d6',
						background: 'rgba(8,8,10,0.78)',
						padding: '12px 28px',
						opacity: interpolate(f, [len * 0.45, len * 0.45 + 12], [0, 1], clamp),
					}}
				>
					{note}
				</div>
			) : null}
		</AbsoluteFill>
	);
};

// ---------- 研究者・人物（写真の使えない近代以降の人）----------
// 影絵の人物にスポットライト、名前と、その人が唱えたこと
export const Scholar: React.FC<{readonly name: string; readonly role: string; readonly year?: string; readonly claim: string; readonly side?: 'left' | 'right'; readonly hue?: string}> = ({
	name,
	role,
	year,
	claim,
	side = 'left',
	hue = '#e9a13b',
}) => {
	const f = useCurrentFrame();
	const len = useBeatLength();
	const flip = side === 'right';
	const px = flip ? 1400 : 520;
	const tx = flip ? 120 : 900;
	const rise = interpolate(f, [0, 20], [40, 0], easeOut);
	const sway = Math.sin(f / 40) * 4;
	const chars = [...claim];
	const per = Math.min(2.2, (len * 0.5) / Math.max(1, chars.length));
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1d2433 0%, #0a0d14 65%, #040508 100%)'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<defs>
					<radialGradient id={`sp${name}`} cx="50%" cy="0%" r="100%">
						<stop offset="0%" stopColor={hue} stopOpacity={0.45} />
						<stop offset="100%" stopColor={hue} stopOpacity={0} />
					</radialGradient>
				</defs>
				<path d={`M ${px - 90} -10 L ${px + 90} -10 L ${px + 330} 1080 L ${px - 330} 1080 Z`} fill={`url(#sp${name})`} opacity={interpolate(f, [0, 18], [0, 1], clamp)} />
				<g transform={`translate(${px + sway} ${300 + rise})`} fill="#05070b">
					<ellipse cx={0} cy={120} rx={92} ry={110} />
					<path d="M -210 780 Q -220 380 -40 300 L 40 300 Q 220 380 210 780 Z" />
					<rect x={-38} y={210} width={76} height={110} />
				</g>
				<ellipse cx={px} cy={1010} rx={300} ry={40} fill={hue} opacity={0.12} />
			</svg>
			<div style={{position: 'absolute', left: tx, top: 170, width: 900, opacity: interpolate(f, [8, 22], [0, 1], clamp), translate: `${interpolate(f, [8, 26], [flip ? -40 : 40, 0], easeOut)}px 0px`}}>
				<div style={{fontFamily: gothicFamily, fontWeight: 900, fontSize: 44, color: hue, letterSpacing: 4}}>
					{role}
					{year ? <span style={{color: '#cfc6b4', marginLeft: 24}}>{year}</span> : null}
				</div>
				<div style={{fontFamily: minchoFamily, fontWeight: 800, fontSize: 150, color: '#fbf6ea', lineHeight: 1.15, marginTop: 6}}>{name}</div>
				<div style={{marginTop: 40, padding: '28px 36px', background: 'rgba(255,255,255,0.06)', borderLeft: `10px solid ${hue}`, fontFamily: minchoFamily, fontWeight: 800, fontSize: 58, lineHeight: 1.45, color: '#fff3d6'}}>
					{chars.map((ch, i) => (
						<span key={i} style={{opacity: interpolate(f, [26 + i * per, 30 + i * per], [0, 1], clamp)}}>
							{ch}
						</span>
					))}
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ---------- 年代 ----------
// 大きな年がカウントアップし、下の時の帯（500年〜2030年）の上を、印が滑ってくる
const ERAS: [number, number, string][] = [
	[538, 710, '飛鳥'],
	[710, 794, '奈良'],
	[794, 1185, '平安'],
	[1185, 1333, '鎌倉'],
	[1333, 1603, '室町・戦国'],
	[1603, 1868, '江戸'],
	[1868, 1912, '明治'],
	[1912, 2030, '大正〜令和'],
];
export const YearMark: React.FC<{readonly year: number; readonly text: string; readonly sub?: string; readonly from?: number}> = ({year, text, sub, from}) => {
	const f = useCurrentFrame();
	const start = from ?? year - 30;
	const v = Math.round(interpolate(f, [0, 40], [start, year], easeOut));
	const x0 = 140;
	const x1 = 1780;
	const X = (y: number) => x0 + ((Math.min(2030, Math.max(500, y)) - 500) / 1530) * (x1 - x0);
	const mk = interpolate(f, [0, 40], [X(start), X(year)], easeOut);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #2a1d10 0%, #0e0a06 70%, #050403 100%)'}}>
			<div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: minchoFamily, fontWeight: 800, fontSize: 250, color: '#f3d58a', letterSpacing: 8, textShadow: '0 0 60px rgba(233,161,59,0.35)'}}>
				{v}
				<span style={{fontSize: 110, marginLeft: 10}}>年</span>
			</div>
			<div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', fontFamily: gothicFamily, fontWeight: 900, fontSize: 72, color: '#fbf6ea', opacity: interpolate(f, [24, 40], [0, 1], clamp)}}>{text}</div>
			{sub ? <div style={{position: 'absolute', top: 580, width: '100%', textAlign: 'center', fontFamily: gothicFamily, fontWeight: 700, fontSize: 46, color: '#cfc6b4', opacity: interpolate(f, [34, 50], [0, 1], clamp)}}>{sub}</div> : null}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{ERAS.map(([a, b, name], i) => (
					<g key={name}>
						<rect x={X(a)} y={720} width={X(b) - X(a) - 4} height={34} fill={i % 2 ? '#6b4a22' : '#8a6230'} opacity={0.85} />
						{X(b) - X(a) > 70 ? (
							<text x={(X(a) + X(b)) / 2} y={800} textAnchor="middle" fontFamily={gothicFamily} fontWeight={900} fontSize={30} fill="#cfc6b4">
								{name}
							</text>
						) : null}
					</g>
				))}
				<g transform={`translate(${mk} 0)`}>
					<line x1={0} x2={0} y1={680} y2={770} stroke="#ff7a2e" strokeWidth={6} />
					<circle cx={0} cy={737} r={16} fill="#ff7a2e" />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ---------- 数字 ----------
// 全画面の大きな数字（カウントアップ）と、まわりを回る目盛り
export const NumberShot: React.FC<{readonly to: number; readonly unit: string; readonly caption: string; readonly from?: number; readonly decimals?: number; readonly hue?: string}> = ({
	to,
	unit,
	caption,
	from = 0,
	decimals = 0,
	hue = '#f3d58a',
}) => {
	const f = useCurrentFrame();
	const v = interpolate(f, [6, 54], [from, to], easeOut);
	const txt = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('ja-JP');
	const rot = f * 0.25;
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1c2030 0%, #090b12 70%, #030406 100%)'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(960 520) rotate(${rot})`} opacity={0.5}>
					{Array.from({length: 120}).map((_, i) => (
						<line key={i} x1={0} x2={0} y1={-430} y2={i % 10 ? -410 : -380} stroke={hue} strokeWidth={i % 10 ? 2 : 5} transform={`rotate(${i * 3})`} opacity={interpolate(f, [i * 0.4, i * 0.4 + 6], [0, 1], clamp)} />
					))}
				</g>
			</svg>
			<div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontFamily: minchoFamily, fontWeight: 800, fontSize: 280, color: hue, textShadow: `0 0 70px ${hue}55`}}>
				{txt}
				<span style={{fontSize: 120, marginLeft: 12, color: '#fbf6ea'}}>{unit}</span>
			</div>
			<div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: gothicFamily, fontWeight: 900, fontSize: 60, color: '#fbf6ea', opacity: interpolate(f, [0, 14], [0, 1], clamp)}}>{caption}</div>
		</AbsoluteFill>
	);
};

// ---------- 名前・呼び名のカード ----------
// 大きな文字が墨のようににじんで現れる。名前や言葉そのものを見せる場面に
export const InkWord: React.FC<{readonly word: string; readonly sub?: string; readonly hue?: string; readonly vertical?: boolean}> = ({word, sub, hue = '#fbf6ea', vertical = false}) => {
	const f = useCurrentFrame();
	const len = useBeatLength();
	const chars = [...word];
	const size = vertical ? Math.min(160, 700 / chars.length) : Math.min(200, 1500 / chars.length);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #241a12 0%, #0c0906 70%, #040302 100%)', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{scale: String(interpolate(f, [0, Math.max(60, len)], [1, 1.08], easeInOut)), display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', marginTop: vertical ? -120 : -60}}>
				{chars.map((ch, i) => {
					const at = 6 + i * 5;
					const jitter = (random(`iw${word}${i}`) - 0.5) * 6;
					return (
						<span
							key={i}
							style={{
								fontFamily: minchoFamily,
								fontWeight: 800,
								fontSize: size,
								lineHeight: 1.1,
								color: hue,
								opacity: interpolate(f, [at, at + 10], [0, 1], clamp),
								filter: `blur(${interpolate(f, [at, at + 14], [14, 0], clamp)}px)`,
								translate: `0px ${jitter}px`,
								textShadow: '0 0 40px rgba(233,161,59,0.25)',
							}}
						>
							{ch}
						</span>
					);
				})}
			</div>
			{sub && vertical ? (
				<div style={{position: 'absolute', left: 960 - size / 2 - 230, top: 150, height: 700, writingMode: 'vertical-rl', fontFamily: gothicFamily, fontWeight: 900, fontSize: 46, letterSpacing: 6, color: colors.goldSoft, opacity: interpolate(f, [20 + chars.length * 5, 34 + chars.length * 5], [0, 1], clamp)}}>
					{sub}
				</div>
			) : sub ? (
				<div style={{position: 'absolute', bottom: 250, width: '100%', textAlign: 'center', fontFamily: gothicFamily, fontWeight: 900, fontSize: 52, color: colors.goldSoft, opacity: interpolate(f, [20 + chars.length * 5, 34 + chars.length * 5], [0, 1], clamp)}}>
					{sub}
				</div>
			) : null}
		</AbsoluteFill>
	);
};

// ---------- まとめ：判決を1件ずつ大きく ----------
export const RecapCard: React.FC<{readonly n: number; readonly q: string; readonly v: VerdictKind}> = ({n, q, v}) => {
	const f = useCurrentFrame();
	const info = verdictInfo[v];
	const hit = 26;
	const st = interpolate(f, [hit, hit + 7], [2.2, 1], easeOut);
	const side = n % 2 === 0;
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse at ${side ? 30 : 70}% 45%, #24180e 0%, #0b0806 72%, #040302 100%)`}}>
			<div style={{position: 'absolute', left: side ? 140 : 'auto', right: side ? 'auto' : 140, top: 170, fontFamily: gothicFamily, fontWeight: 900, fontSize: 56, color: colors.goldSoft, letterSpacing: 6, opacity: interpolate(f, [0, 10], [0, 1], clamp)}}>
				第{n}の手がかり
			</div>
			<div
				style={{
					position: 'absolute',
					left: 140,
					right: 140,
					top: 270,
					textAlign: side ? 'left' : 'right',
					fontFamily: minchoFamily,
					fontWeight: 800,
					fontSize: q.length > 15 ? 84 : 104,
					textWrap: 'balance',
					lineHeight: 1.3,
					color: '#fbf6ea',
					opacity: interpolate(f, [4, 16], [0, 1], clamp),
					translate: `${interpolate(f, [4, 20], [side ? -30 : 30, 0], easeOut)}px 0px`,
				}}
			>
				{q}
			</div>
			<div
				style={{
					position: 'absolute',
					left: side ? 'auto' : 160,
					right: side ? 160 : 'auto',
					top: 600,
					padding: '18px 56px',
					border: `10px solid ${info.color}`,
					borderRadius: 18,
					fontFamily: minchoFamily,
					fontWeight: 800,
					fontSize: 120,
					color: info.color,
					rotate: side ? '-6deg' : '5deg',
					opacity: f >= hit ? 1 : 0,
					scale: String(st),
					background: 'rgba(0,0,0,0.35)',
				}}
			>
				{info.label}
			</div>
		</AbsoluteFill>
	);
};

// ---------- 4つの判決の言葉 ----------
export const FourVerdicts: React.FC = () => {
	const f = useCurrentFrame();
	const len = useBeatLength();
	const ks: VerdictKind[] = ['proven', 'insufficient', 'refuted', 'pending'];
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #1f1710 0%, #0a0705 75%)', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{display: 'flex', gap: 60}}>
				{ks.map((k, i) => {
					const at = 8 + i * (len * 0.16);
					const info = verdictInfo[k];
					return (
						<div
							key={k}
							style={{
								writingMode: 'vertical-rl',
								padding: '40px 26px',
								border: `8px solid ${info.color}`,
								borderRadius: 14,
								fontFamily: minchoFamily,
								fontWeight: 800,
								fontSize: 104,
								color: info.color,
								letterSpacing: 10,
								opacity: f >= at ? 1 : 0,
								scale: String(interpolate(f, [at, at + 6], [1.8, 1], easeOut)),
								rotate: `${(i - 1.5) * 2}deg`,
							}}
						>
							{info.label}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
