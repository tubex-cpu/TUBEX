import type React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {minchoFamily} from '../theme';
import {useBeatLength} from './Cinema';

// 神や人が出てくる場面を、Remotionで描いた影絵（逆光のシルエット）で見せる。
// 写真では見せられない神話・言い伝え・儀式の場面用。外部の素材は使わない。
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (t: number) => 1 - (1 - t) ** 3;

// ---------- 人物（足もとが原点、上がマイナス。高さ約620） ----------
type Pose = 'stand' | 'walk' | 'reach' | 'grab' | 'kneel';

// 古代の神：角髪（みずら）、衣と袴（膝下を結ぶ）、肩から流れる領巾（ひれ）、腰の剣
const ribbon = (x0: number, y0: number, len: number, dir: number, t: number, phase: number, amp: number, w: number) => {
	// 根元が太く先が細い、風に揺れる布
	const pts: [number, number][] = [];
	for (let i = 0; i <= 10; i++) {
		const k = i / 10;
		pts.push([x0 + dir * len * k, y0 + len * 0.55 * k + Math.sin(t / 11 + phase + k * 3.2) * amp * k]);
	}
	const top = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${(y - w * (1 - (i / 10) * 0.85)).toFixed(1)}`).join(' ');
	const bot = pts
		.slice()
		.reverse()
		.map(([x, y], i) => `L${x.toFixed(1)},${(y + w * (1 - ((10 - i) / 10) * 0.85)).toFixed(1)}`)
		.join(' ');
	return `${top} ${bot} Z`;
};

export const DeityShape: React.FC<{readonly pose: Pose; readonly t: number; readonly sword?: boolean; readonly wind?: number}> = ({pose, t, sword = true, wind = 1}) => {
	const breathe = Math.sin(t / 22) * 3;
	if (pose === 'kneel') {
		// 片ひざをつき、頭を垂れる（命ごい）
		return (
			<g>
				<circle cx={58} cy={-318} r={30} />
				<ellipse cx={42} cy={-292} rx={9} ry={20} />
				<path d="M40,-300 C0,-300 -60,-270 -84,-210 L-96,-120 L-150,-110 C-160,-70 -150,-20 -130,0 L-60,0 L-70,-80 L10,-110 L40,-20 L30,0 L110,0 L84,-60 L70,-160 C80,-220 70,-270 40,-300 Z" />
				<path d="M48,-262 C90,-220 120,-140 140,-40 L160,0 L126,0 L112,-60 C90,-140 60,-200 30,-240 Z" />
				<path d={ribbon(-60, -280, 160, -1, t, 0, 18 * wind, 7)} />
			</g>
		);
	}
	const step = pose === 'walk' ? Math.sin(t / 7) * 22 : 0;
	const reach = pose === 'reach' || pose === 'grab';
	return (
		<g>
			{/* 肩から流れる領巾 */}
			<path d={ribbon(-70, -500, 230, -1, t, 0, 26 * wind, 9)} />
			{!reach ? <path d={ribbon(70, -500, 200, 1, t, 1.7, 22 * wind, 8)} /> : null}
			{/* 頭と角髪 */}
			<g transform={`translate(0 ${breathe})`}>
				<circle cx={0} cy={-575} r={30} />
				<path d="M-6,-604 C4,-622 22,-624 26,-606 Z" />
				<ellipse cx={-27} cy={-532} rx={10} ry={24} transform="rotate(8 -27 -532)" />
				<ellipse cx={27} cy={-532} rx={10} ry={24} transform="rotate(-8 27 -532)" />
			</g>
			{/* 衣と袴（体は細めに） */}
			<g transform="scale(0.8 1)">
			<path
				d={`M-24,-548 C-58,-542 -90,-526 -96,-494 L-84,-350 L-102,-258 L-90,-${165} C-78,-150 -66,-146 ${-64 + step},-128 L${-66 + step},-10 L${-86 + step},0 L${-18 + step},0 L${-16 + step},-132 L-6,-238 L6,-238 L${16 - step},-132 L${18 - step},0 L${86 - step},0 L${66 - step},-10 L${64 - step},-128 C66,-146 78,-150 90,-165 L102,-258 L84,-350 L96,-494 C90,-526 58,-542 24,-548 Z`}
			/>
			{/* 腕 */}
			<path d="M-90,-490 C-118,-440 -122,-380 -114,-318 L-92,-314 C-96,-380 -92,-430 -74,-466 Z" />
			<circle cx={-104} cy={-306} r={13} />
			{reach ? (
				<g>
					<path d={`M76,-506 C150,-512 220,-492 ${pose === 'grab' ? 262 : 268},-482 L${pose === 'grab' ? 264 : 270},-456 C220,-462 150,-464 80,-452 Z`} />
					<circle cx={pose === 'grab' ? 274 : 282} cy={-468} r={15} />
				</g>
			) : (
				<g>
					<path d="M90,-490 C118,-440 122,-380 114,-318 L92,-314 C96,-380 92,-430 74,-466 Z" />
					<circle cx={104} cy={-306} r={13} />
				</g>
			)}
			{/* 剣（左の腰に帯びる） */}
			{sword ? <path d="M-70,-352 L-150,-196 L-140,-191 L-62,-346 Z M-86,-368 L-54,-342 L-60,-334 L-92,-360 Z" /> : null}
			</g>
		</g>
	);
};

// 神職：烏帽子と狩衣
export const PriestShape: React.FC<{readonly t: number}> = ({t}) => {
	const breathe = Math.sin(t / 24) * 2;
	return (
		<g>
			<circle cx={0} cy={-560 + breathe} r={32} />
			<path d="M-22,-588 C-32,-660 -10,-722 32,-738 C36,-690 34,-630 26,-590 Z" transform={`translate(0 ${breathe})`} />
			<path d="M-46,-520 Q-170,-440 -160,-250 L160,-250 Q170,-440 46,-520 Z" />
			<path d="M-96,-262 L-128,0 L128,0 L96,-262 Z" />
		</g>
	);
};

// 氏子（小さな人影）
export const PersonShape: React.FC<{readonly t: number}> = ({t}) => (
	<g>
		<circle cx={0} cy={-470 + Math.sin(t / 20) * 2} r={34} />
		<path d="M-58,-430 Q-90,-300 -84,0 L84,0 Q90,-300 58,-430 Z" />
	</g>
);

// 逆光のシルエット：後ろに光のにじみ、手前に濃い影
const Silhouette: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly rim: string; readonly rotate?: number; readonly flip?: boolean; readonly children: React.ReactNode}> = ({x, y, s, rim, rotate = 0, flip = false, children}) => (
	<g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -s : s} ${s})`}>
		<g fill={rim} filter="url(#rimGlow)" opacity={0.9}>
			{children}
		</g>
		<g fill="#06080d">{children}</g>
	</g>
);

// ---------- 背景 ----------
const Defs: React.FC = () => (
	<defs>
		<filter id="rimGlow" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="7" />
		</filter>
		<filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="18" />
		</filter>
		<filter id="iceGlow" x="-20%" y="-50%" width="140%" height="200%">
			<feGaussianBlur stdDeviation="5" />
		</filter>
	</defs>
);

const ridge = (seed: string, y: number, amp: number, n = 18) => {
	let d = `M0,1080 L0,${y}`;
	for (let i = 0; i <= n; i++) {
		const x = (1920 / n) * i;
		d += ` L${x.toFixed(0)},${(y - random(`${seed}${i}`) * amp).toFixed(0)}`;
	}
	return d + ' L1920,1080 Z';
};

const Snow: React.FC<{readonly t: number; readonly n?: number; readonly wind?: number}> = ({t, n = 70, wind = 0.6}) => (
	<g fill="#ffffff">
		{new Array(n).fill(0).map((_, i) => {
			const sp = 0.6 + random(`sv${i}`) * 1.4;
			const y = ((random(`sy${i}`) * 1180 + t * sp * 2.2) % 1180) - 50;
			const x = (random(`sx${i}`) * 2000 + t * wind * sp + Math.sin(t / 30 + i) * 14) % 2000;
			return <circle key={i} cx={x - 40} cy={y} r={1.5 + random(`sr${i}`) * 3} opacity={0.35 + random(`so${i}`) * 0.5} />;
		})}
	</g>
);

const Stars: React.FC<{readonly t: number}> = ({t}) => (
	<g fill="#eaf2ff">
		{new Array(90).fill(0).map((_, i) => (
			<circle key={i} cx={random(`stx${i}`) * 1920} cy={random(`sty${i}`) * 430} r={0.8 + random(`str${i}`) * 1.8} opacity={0.3 + 0.5 * Math.abs(Math.sin(t / (12 + random(`stt${i}`) * 30) + i))} />
		))}
	</g>
);

// 凍った湖：横に走る氷の筋
const IceLake: React.FC<{readonly top: number; readonly c1: string; readonly c2: string}> = ({top, c1, c2}) => (
	<g>
		<rect x={0} y={top} width={1920} height={1080 - top} fill={`url(#ice-${c1.slice(1)})`} />
		<defs>
			<linearGradient id={`ice-${c1.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={c1} />
				<stop offset="1" stopColor={c2} />
			</linearGradient>
		</defs>
		{new Array(26).fill(0).map((_, i) => {
			const y = top + 8 + (i / 26) ** 1.6 * (1080 - top);
			return <line key={i} x1={random(`il${i}`) * 600} y1={y} x2={900 + random(`ir${i}`) * 1020} y2={y + (random(`id${i}`) - 0.5) * 6} stroke="#ffffff" strokeOpacity={0.05 + random(`io${i}`) * 0.08} strokeWidth={1 + (i / 26) * 2} />;
		})}
	</g>
);

const Frame: React.FC<{readonly children: React.ReactNode; readonly push?: number}> = ({children, push = 0.06}) => {
	const frame = useCurrentFrame();
	const len = useBeatLength();
	const s = 1 + push * interpolate(frame, [0, Math.max(60, len)], [0, 1], clamp);
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', background: '#04060c'}}>
			<Defs />
			<g style={{transformOrigin: '960px 600px', scale: String(s)}}>{children}</g>
		</svg>
	);
};

// ---------- 場面 ----------

// 夜明けの湖畔：神職と氏子が、平らなままの氷を見つめる
export const PriestAtDawn: React.FC = () => {
	const t = useCurrentFrame();
	return (
		<Frame>
			<defs>
				<linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#0d1830" />
					<stop offset="0.55" stopColor="#3b4f78" />
					<stop offset="0.85" stopColor="#d9906a" />
					<stop offset="1" stopColor="#f3c28c" />
				</linearGradient>
			</defs>
			<rect width={1920} height={560} fill="url(#dawnSky)" />
			<circle cx={1320} cy={560} r={160} fill="#ffd9a0" opacity={0.35} filter="url(#soft)" />
			<path d={ridge('dm1', 520, 120)} fill="#2b3550" />
			<path d={ridge('dm2', 560, 60, 30)} fill="#1b2236" />
			<IceLake top={555} c1="#9fb0c4" c2="#3a4658" />
			<rect x={0} y={555} width={1920} height={12} fill="#ffe2b8" opacity={0.25} />
			{/* 手前の岸 */}
			<path d="M0,1080 L0,930 Q500,900 980,925 Q1500,950 1920,915 L1920,1080 Z" fill="#0a0d14" />
			<Silhouette x={860} y={960} s={0.62} rim="#ffc890">
				<PriestShape t={t} />
			</Silhouette>
			{[
				[540, 0.42, 0],
				[650, 0.4, 9],
				[1160, 0.43, 17],
				[1270, 0.39, 25],
			].map(([x, s, o]) => (
				<Silhouette key={x} x={x} y={975} s={s} rim="#e8b080">
					<PersonShape t={t + o} />
				</Silhouette>
			))}
			{/* 白い息 */}
			{[0, 1, 2].map((i) => {
				const k = ((t + i * 40) % 120) / 120;
				return <ellipse key={i} cx={880 + k * 40} cy={590 - k * 80} rx={14 + k * 30} ry={10 + k * 18} fill="#ffffff" opacity={0.28 * (1 - k)} filter="url(#iceGlow)" />;
			})}
			<Snow t={t} n={40} />
		</Frame>
	);
};

// 言い伝え：月夜、湖を横切る氷の道を、男の神が対岸の女の神のもとへ渡る
export const GodCrossingIce: React.FC = () => {
	const t = useCurrentFrame();
	const len = useBeatLength();
	const draw = interpolate(t, [10, 80], [0, 1], {...clamp, easing: ease});
	const walk = interpolate(t, [50, Math.max(120, len)], [0, 1], clamp);
	// 氷の道（手前左 → 奥右）
	const pts: [number, number][] = [];
	for (let i = 0; i <= 40; i++) {
		const k = i / 40;
		pts.push([120 + k * 1420 + Math.sin(k * 9) * 30, 1040 - k * 500 + Math.sin(k * 23) * 8]);
	}
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(0)},${p[1].toFixed(0)}`).join(' ');
	const at = pts[Math.min(40, Math.round(8 + walk * 22))];
	const scale = interpolate(at[1], [540, 1040], [0.18, 0.62]);
	return (
		<Frame push={0.05}>
			<defs>
				<linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#030713" />
					<stop offset="1" stopColor="#14284a" />
				</linearGradient>
			</defs>
			<rect width={1920} height={560} fill="url(#nightSky)" />
			<Stars t={t} />
			<circle cx={420} cy={190} r={70} fill="#f4f0dc" />
			<circle cx={420} cy={190} r={170} fill="#cfe0ff" opacity={0.25} filter="url(#soft)" />
			<path d={ridge('nm1', 520, 140)} fill="#0b1426" />
			<IceLake top={540} c1="#5d7396" c2="#1c2a44" />
			{/* 対岸の森と社の灯り、待つ女の神 */}
			<path d="M1380,560 Q1500,470 1640,500 Q1780,470 1920,500 L1920,560 Z" fill="#050a14" />
			{[1560, 1600, 1700].map((x, i) => (
				<circle key={x} cx={x} cy={540} r={5} fill="#ffc46b" opacity={0.6 + 0.4 * Math.sin(t / 6 + i)} />
			))}
			<g transform="translate(1655 556) scale(0.1)" fill="#06080d">
				<circle cx={0} cy={-560} r={34} />
				<path d="M-40,-560 Q-70,-380 -60,-300 L60,-300 Q70,-380 40,-560 Z" />
				<path d="M-62,-505 L62,-505 L110,0 L-110,0 Z" />
			</g>
			{/* 氷の道（せり上がった氷） */}
			<path d={d} stroke="#dff4ff" strokeWidth={22} fill="none" strokeDasharray={3000} strokeDashoffset={3000 * (1 - draw)} opacity={0.5} filter="url(#iceGlow)" />
			<path d={d} stroke="#f4fbff" strokeWidth={7} fill="none" strokeLinejoin="round" strokeDasharray={3000} strokeDashoffset={3000 * (1 - draw)} />
			{/* 渡る男の神（光をまとう） */}
			<g opacity={interpolate(t, [40, 60], [0, 1], clamp)}>
				<circle cx={at[0]} cy={at[1] - 300 * scale} r={260 * scale} fill="#bfe6ff" opacity={0.25} filter="url(#soft)" />
				<Silhouette x={at[0]} y={at[1]} s={scale} rim="#cde9ff">
					<DeityShape pose="walk" t={t} />
				</Silhouette>
			</g>
			<Snow t={t} n={50} wind={0.3} />
		</Frame>
	);
};

// 湖畔に立つ神：渡るはずの氷の道は現れない
export const GodAtLakeshore: React.FC = () => {
	const t = useCurrentFrame();
	const ghost = 0.35 * Math.max(0, Math.sin(t / 18));
	return (
		<Frame push={0.08}>
			<defs>
				<linearGradient id="greySky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#0c1324" />
					<stop offset="1" stopColor="#4a5a78" />
				</linearGradient>
			</defs>
			<rect width={1920} height={600} fill="url(#greySky)" />
			<path d={ridge('gm1', 560, 150)} fill="#26304a" />
			<path d={ridge('gm2', 600, 70, 26)} fill="#161d30" />
			<IceLake top={595} c1="#7b8ca6" c2="#2a3448" />
			{/* 消えた氷の道の名残（かすかに浮かんでは消える） */}
			<path d="M260,1000 Q800,760 1500,640" stroke="#e6f6ff" strokeWidth={5} fill="none" strokeDasharray="18 26" opacity={ghost} />
			<path d="M0,1080 L0,960 Q400,935 700,955 L760,1080 Z" fill="#080b12" />
			<Silhouette x={400} y={975} s={0.66} rim="#9fc4ff">
				<DeityShape pose="stand" t={t} />
			</Silhouette>
			<Snow t={t} n={90} wind={1} />
		</Frame>
	);
};

// 建御名方神：見上げる構図で大きく。名前を縦書きで添える
export const Takeminakata: React.FC = () => {
	const t = useCurrentFrame();
	const name = interpolate(t, [14, 40], [0, 1], {...clamp, easing: ease});
	return (
		<Frame push={0.05}>
			<defs>
				<linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#0a1020" />
					<stop offset="0.7" stopColor="#3a3046" />
					<stop offset="1" stopColor="#a8664a" />
				</linearGradient>
			</defs>
			<rect width={1920} height={1080} fill="url(#heroSky)" />
			{/* 光の筋 */}
			{[0, 1, 2, 3, 4].map((i) => (
				<path key={i} d={`M1240,980 L${700 + i * 260 + Math.sin(t / 40 + i) * 30},0 L${760 + i * 260 + Math.sin(t / 40 + i) * 30},0 Z`} fill="#ffd8a8" opacity={0.06} />
			))}
			<path d={ridge('hm1', 820, 260, 12)} fill="#1a1a2a" />
			<path d="M900,1080 L980,900 Q1240,850 1520,905 L1600,1080 Z" fill="#07090f" />
			<Silhouette x={1240} y={915} s={1.18} rim="#ffcf9a">
				<DeityShape pose="stand" t={t} wind={1.6} />
			</Silhouette>
			{/* 勾玉の光 */}
			{[-30, 0, 30].map((x, i) => (
				<circle key={x} cx={1240 + x * 1.18} cy={915 - 478 * 1.18 + Math.abs(x) * 0.2} r={7} fill="#9ff0d8" opacity={0.6 + 0.4 * Math.sin(t / 8 + i)} />
			))}
			<g opacity={name} transform={`translate(${interpolate(name, [0, 1], [-30, 0])} 0)`}>
				<rect x={330} y={170} width={6} height={640} fill="#e2bb63" />
				<text x={430} y={180} writingMode="vertical-rl" fontFamily={minchoFamily} fontWeight={800} fontSize={118} fill="#fbf6ea" letterSpacing={14}>
					建御名方神
				</text>
				<text x={550} y={186} writingMode="vertical-rl" fontFamily={minchoFamily} fontWeight={800} fontSize={40} fill="#e2bb63" letterSpacing={8}>
					たけみなかたのかみ
				</text>
			</g>
			<Snow t={t} n={50} wind={1.4} />
		</Frame>
	);
};

// 国譲りの力比べ：つかんだ手が氷の柱に、剣の刃に変わり、建御名方神は投げ飛ばされる
export const PowerContest: React.FC = () => {
	const t = useCurrentFrame();
	const grab = interpolate(t, [10, 40], [0, 1], {...clamp, easing: ease});
	const ice = interpolate(t, [45, 85], [0, 1], {...clamp, easing: ease});
	const blade = interpolate(t, [80, 105], [0, 1], clamp);
	const thrown = interpolate(t, [110, 160], [0, 1], {...clamp, easing: (k) => k * k});
	const flash = Math.max(interpolate(t, [44, 48, 60], [0, 0.7, 0], clamp), interpolate(t, [108, 112, 126], [0, 0.8, 0], clamp));
	const lightning = (t % 70 > 64) ? 0.25 : 0;
	const kneel = interpolate(t, [175, 200], [0, 1], clamp);
	// 右の神（建御名方神）：近づいてつかむ → 投げられて飛ぶ → 遠くでひざをつく
	const rx = interpolate(grab, [0, 1], [1500, 1270]) + thrown * 900;
	const ry = 960 - Math.sin(thrown * Math.PI) * 420;
	return (
		<Frame push={0.04}>
			<defs>
				<linearGradient id="stormSky" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#05070e" />
					<stop offset="1" stopColor="#2a3550" />
				</linearGradient>
			</defs>
			<rect width={1920} height={1080} fill="url(#stormSky)" />
			<rect width={1920} height={1080} fill="#cfe4ff" opacity={lightning} />
			{/* 雲 */}
			{[0, 1, 2, 3].map((i) => (
				<ellipse key={i} cx={(i * 560 + t * (1 + i * 0.3)) % 2300 - 200} cy={120 + i * 50} rx={420} ry={70} fill="#3b4664" opacity={0.45} filter="url(#soft)" />
			))}
			{/* 海と波 */}
			<rect x={0} y={700} width={1920} height={380} fill="#10192c" />
			{new Array(8).fill(0).map((_, i) => (
				<path key={i} d={`M0,${720 + i * 34} Q480,${710 + i * 34 + Math.sin(t / 10 + i) * 10} 960,${722 + i * 34} T1920,${720 + i * 34}`} stroke="#6f86b0" strokeOpacity={0.25} strokeWidth={2} fill="none" />
			))}
			<path d="M0,1080 L0,960 Q600,930 1100,955 Q1500,975 1920,950 L1920,1080 Z" fill="#06080d" />
			{/* 左：建御雷神（天の神の使い） */}
			<Silhouette x={760} y={968} s={0.92} rim="#ffe7a8">
				<DeityShape pose="reach" t={t} sword={false} />
			</Silhouette>
			{/* つかまれた手が氷の柱に */}
			<g transform={`translate(${760 + 274 * 0.8 * 0.92} ${968 - 460 * 0.92})`} opacity={ice}>
				{[-70, -35, 0, 35, 70].map((a, i) => (
					<path key={a} d="M0,-14 L16,0 L0,14 L-150,6 L-150,-6 Z" transform={`rotate(${a + 180}) scale(${ice * (0.9 + (i % 2) * 0.4)} 1) translate(-10 0)`} fill="#c8f0ff" opacity={0.85} />
				))}
				<circle r={70 * ice} fill="#bfefff" opacity={0.35} filter="url(#soft)" />
			</g>
			{/* さらに剣の刃に */}
			<g transform={`translate(${760 + 274 * 0.8 * 0.92} ${968 - 460 * 0.92})`} opacity={blade * (1 - thrown)}>
				{[-20, 0, 20].map((a) => (
					<path key={a} d="M0,-8 L230,0 L0,8 Z" transform={`rotate(${a - 90})`} fill="#f4f8ff" />
				))}
			</g>
			{/* 右：建御名方神 */}
			<g opacity={1 - kneel}>
				<Silhouette x={rx} y={ry} s={0.95} rim="#ffb48a" flip rotate={thrown * 200}>
					<DeityShape pose={t < 40 ? 'walk' : 'grab'} t={t} />
				</Silhouette>
			</g>
			<g opacity={kneel}>
				<Silhouette x={1640} y={968} s={0.75} rim="#ffb48a" flip>
					<DeityShape pose="kneel" t={t} />
				</Silhouette>
			</g>
			<rect width={1920} height={1080} fill="#ffffff" opacity={flash} />
		</Frame>
	);
};
