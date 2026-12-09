import type React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {
	Baby,
	COCOON,
	Dust,
	easeIO,
	Embers,
	Empress,
	Flame,
	Frame,
	GOLD,
	GOLD_SOFT,
	HorseShape,
	INK,
	KannonFigure,
	King,
	Monk,
	Person,
	Prayer,
	Prince,
	SHU,
	Sil,
	Soldier,
	Stars,
	Txt,
	useBeat,
	Westerner,
	Youth,
} from './ShotokuArt';

// 聖徳太子判決：ナレーションの情景を描く「場面のイラスト」（2026-12-02）
// ・ナレーションの文字を大きく出すのではなく、誰が・どこで・何をしたかを描く
// ・舞台（set）・人物（cast）・小道具（props）・光の組み合わせで、場面ごとに違う画にする
// ・画面下の字幕（y>880）には文字を置かない

// ---------- 舞台 ----------
export type SetK =
	| 'palace' // 飛鳥の宮の広間（朱の柱・御簾）
	| 'sui' // 隋の宮殿（朱と金・階段）
	| 'road' // 夕暮れの道（丘と松）
	| 'tombnight' // 夜の墓（丸い塚・霧）
	| 'sea' // 夜の海
	| 'fuji' // 富士山と雲
	| 'templein' // お堂の中（灯明・須弥壇）
	| 'study' // 近代の書斎（本棚・電灯）
	| 'archive' // 蔵（巻物の棚）
	| 'burning' // 燃える館
	| 'village' // 里（茅ぶきの家・田）
	| 'lab' // 研究室（作業台・机のあかり）
	| 'meiji' // 明治の座敷（ランプ・障子）
	| 'museum' // 展示室（スポットライト）
	| 'mountain' // 夜の山（生駒）
	| 'night' // 星空の野
	| 'mist'; // 霧の中（夢）

const SKY: Record<SetK, string> = {
	palace: 'radial-gradient(ellipse at 50% 40%, #3a2414 0%, #140b06 62%, #050302 100%)',
	sui: 'radial-gradient(ellipse at 50% 35%, #4a1c12 0%, #1a0806 62%, #060202 100%)',
	road: 'linear-gradient(180deg, #2a1a2e 0%, #7a3e2a 48%, #d58a4a 62%, #2a1a12 63%)',
	tombnight: 'linear-gradient(180deg, #03060e 0%, #0c1a30 60%, #142640 100%)',
	sea: 'linear-gradient(180deg, #050a18 0%, #13284a 55%, #050a14 100%)',
	fuji: 'linear-gradient(180deg, #0b1630 0%, #3a4f7a 50%, #a5b6d0 100%)',
	templein: 'radial-gradient(ellipse at 50% 46%, #33220f 0%, #100a04 60%, #030201 100%)',
	study: 'radial-gradient(ellipse at 30% 40%, #3a3020 0%, #15110a 60%, #050403 100%)',
	archive: 'radial-gradient(ellipse at 50% 30%, #2c2418 0%, #0e0b07 64%, #030302 100%)',
	burning: 'radial-gradient(ellipse at 50% 62%, #8a2e0c 0%, #2a0c04 55%, #070201 100%)',
	village: 'linear-gradient(180deg, #1a2440 0%, #5a5a6a 45%, #a07a50 60%, #1a140c 61%)',
	lab: 'radial-gradient(ellipse at 60% 40%, #1e2a30 0%, #0a1014 62%, #020405 100%)',
	meiji: 'radial-gradient(ellipse at 40% 45%, #3e2c18 0%, #160f08 62%, #050302 100%)',
	museum: 'radial-gradient(ellipse at 50% 30%, #1c1c22 0%, #08080b 62%, #010102 100%)',
	mountain: 'linear-gradient(180deg, #02040a 0%, #0a1426 60%, #1a2232 100%)',
	night: 'linear-gradient(180deg, #02040c 0%, #0c1630 70%, #1a2440 100%)',
	mist: 'radial-gradient(ellipse at 50% 50%, #5a5068 0%, #241e30 55%, #08060c 100%)',
};

const RIM: Record<SetK, string> = {
	palace: '#ffcf8a',
	sui: '#ffb070',
	road: '#ffb27a',
	tombnight: '#b8ccff',
	sea: '#a8c4ff',
	fuji: '#e8f0ff',
	templein: '#ffd890',
	study: '#ffe0a0',
	archive: '#f0d09a',
	burning: '#ff9a4a',
	village: '#ffd8a8',
	lab: '#a8e8ff',
	meiji: '#ffd49a',
	museum: '#e8ecff',
	mountain: '#9fb4e0',
	night: '#b8c8ff',
	mist: '#e8d8ff',
};

const GROUND = 900;

const Pillar: React.FC<{readonly x: number; readonly w?: number; readonly top?: number; readonly color?: string}> = ({x, w = 70, top = 0, color = '#7a2a18'}) => (
	<g>
		<rect x={x - w / 2} y={top} width={w} height={GROUND - top} fill={color} />
		<rect x={x - w / 2} y={top} width={w * 0.28} height={GROUND - top} fill="#000" opacity={0.35} />
		<rect x={x + w * 0.2} y={top} width={w * 0.1} height={GROUND - top} fill="#fff" opacity={0.08} />
	</g>
);

const Backdrop: React.FC<{readonly set: SetK; readonly t: number}> = ({set, t}) => {
	switch (set) {
		case 'palace':
			return (
				<g>
					<rect x={0} y={0} width={1920} height={120} fill="#1a0f08" />
					{[...Array(26)].map((_, i) => (
						<rect key={i} x={i * 76} y={120} width={6} height={300} fill="#6a5030" opacity={0.35} />
					))}
					<rect x={0} y={120} width={1920} height={300} fill="#d8c08a" opacity={0.08} />
					<rect x={0} y={410} width={1920} height={18} fill="#2a1a0c" />
					{[160, 560, 1360, 1760].map((x) => (
						<Pillar key={x} x={x} />
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#1c120a" />
					{[...Array(9)].map((_, i) => (
						<path key={i} d={`M${-400 + i * 300},1080 L${400 + i * 120},${GROUND}`} stroke="#3a2614" strokeWidth={3} opacity={0.5} />
					))}
				</g>
			);
		case 'sui':
			return (
				<g>
					{[...Array(7)].map((_, i) => (
						<rect key={i} x={300 - i * 40} y={760 + i * 20} width={1320 + i * 80} height={20} fill={i % 2 ? '#3a1a10' : '#4a2214'} />
					))}
					{[220, 520, 1400, 1700].map((x) => (
						<Pillar key={x} x={x} w={90} color="#9a2a16" />
					))}
					<rect x={0} y={60} width={1920} height={70} fill="#2a0c06" />
					<path d="M0,130 L1920,130 L1920,150 L0,150 Z" fill={GOLD} opacity={0.5} />
					{[700, 1220].map((x, i) => (
						<g key={x} transform={`translate(${x} 150)`}>
							<rect x={-40} y={0} width={80} height={420 + Math.sin(t / 30 + i) * 6} fill="#7a1a10" />
							<rect x={-40} y={0} width={80} height={30} fill={GOLD} opacity={0.6} />
						</g>
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#160806" />
				</g>
			);
		case 'road':
			return (
				<g>
					<circle cx={1500} cy={560} r={90} fill="#ffd28a" opacity={0.85} />
					<circle cx={1500} cy={560} r={260} fill="#ffb060" opacity={0.18} />
					<path d="M0,640 C300,580 700,620 1000,600 C1300,580 1600,620 1920,590 L1920,1080 L0,1080 Z" fill="#2a1a14" />
					<path d="M0,780 C600,740 1300,760 1920,720 L1920,1080 L0,1080 Z" fill="#1a110c" />
					<path d="M700,1080 C800,900 900,820 1000,760 L1060,760 C1000,840 980,940 1000,1080 Z" fill="#3a2a1c" opacity={0.7} />
					<g transform="translate(300 780)" fill="#0c0806">
						<path d="M-10,0 C-20,-120 0,-240 -40,-330 L-20,-330 C10,-240 20,-120 14,0 Z" />
						{[[-120, -320, 130], [40, -290, 110], [-60, -380, 100]].map(([dx, dy, r], i) => (
							<ellipse key={i} cx={dx} cy={dy} rx={r} ry={r * 0.32} />
						))}
					</g>
				</g>
			);
		case 'tombnight':
			return (
				<g>
					<Stars t={t} n={90} h={420} />
					<circle cx={1600} cy={170} r={56} fill="#f2ecdc" />
					<circle cx={1600} cy={170} r={170} fill="#f2ecdc" opacity={0.12} />
					<path d="M0,700 C400,660 900,690 1920,650 L1920,1080 L0,1080 Z" fill="#0a1220" />
					<ellipse cx={1220} cy={760} rx={420} ry={170} fill="#0f1828" />
					<ellipse cx={1220} cy={700} rx={300} ry={120} fill="#132036" />
					{[...Array(5)].map((_, i) => (
						<ellipse key={i} cx={((i * 500 + t * 1.2) % 2400) - 240} cy={820 + i * 30} rx={420} ry={40} fill="#c8d4ec" opacity={0.06} />
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#060a12" />
				</g>
			);
		case 'sea':
			return (
				<g>
					<Stars t={t} n={120} h={460} />
					<rect x={0} y={600} width={1920} height={480} fill="#081428" />
					{[...Array(14)].map((_, i) => {
						const y = 620 + i * 30;
						const off = (t * (1 + i * 0.1) + i * 90) % 240;
						return <path key={i} d={`M${-240 + off},${y} ${[...Array(10)].map(() => `q 120 ${-8 - i * 0.6} 240 0`).join(' ')}`} stroke="#3a5a8a" strokeWidth={2 + i * 0.12} fill="none" opacity={0.25 + i * 0.02} />;
					})}
				</g>
			);
		case 'fuji':
			return (
				<g>
					<path d="M260,900 L860,300 C900,270 1020,270 1060,300 L1660,900 Z" fill="#283a5c" />
					<path d="M860,300 C900,270 1020,270 1060,300 L1140,380 L1080,360 L1040,400 L990,360 L940,410 L890,360 L780,380 Z" fill="#eef3ff" />
					{[...Array(5)].map((_, i) => (
						<ellipse key={i} cx={((i * 480 + t * 1.5) % 2600) - 340} cy={620 + i * 60} rx={360} ry={50} fill="#e8eef8" opacity={0.28} />
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#16213a" />
				</g>
			);
		case 'templein':
			return (
				<g>
					<rect x={560} y={260} width={800} height={520} fill="#1a1006" stroke="#5a3e18" strokeWidth={6} />
					<rect x={600} y={300} width={720} height={440} fill="#0c0703" />
					{[420, 1500].map((x, i) => (
						<g key={x}>
							<rect x={x - 6} y={600} width={12} height={300} fill="#3a2814" />
							<Flame x={x} y={600} s={0.7} t={t} seed={i * 3} />
							<circle cx={x} cy={560} r={160} fill="#ffc060" opacity={0.18} />
						</g>
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#120c06" />
					<rect x={480} y={780} width={960} height={120} fill="#2a1a0a" stroke="#6a4a20" strokeWidth={4} />
				</g>
			);
		case 'study':
			return (
				<g>
					{[...Array(5)].map((_, r) =>
						[...Array(22)].map((__, c) => (
							<rect
								key={`${r}-${c}`}
								x={1080 + c * 36}
								y={120 + r * 130}
								width={28 + (random(`bk${r}${c}`) * 8)}
								height={100 - random(`bh${r}${c}`) * 30}
								transform={`translate(0 ${random(`bh${r}${c}`) * 30})`}
								fill={['#4a2a1a', '#2a3a4a', '#5a4a2a', '#3a2a3a', '#2a4030'][(r + c) % 5]}
							/>
						)),
					)}
					{[...Array(6)].map((_, r) => (
						<rect key={r} x={1060} y={230 + r * 130} width={860} height={12} fill="#2a1a0c" />
					))}
					<circle cx={520} cy={330} r={220} fill="#ffd890" opacity={0.18} />
					<path d="M470,300 L570,300 L540,250 L500,250 Z" fill="#c8a040" />
					<rect x={515} y={300} width={10} height={360} fill="#3a2a14" />
					<rect x={120} y={660} width={900} height={30} fill="#3a2410" />
					<rect x={160} y={690} width={20} height={210} fill="#2a1a0a" />
					<rect x={960} y={690} width={20} height={210} fill="#2a1a0a" />
					<rect x={0} y={GROUND} width={1920} height={180} fill="#120c06" />
				</g>
			);
		case 'archive':
			return (
				<g>
					{[...Array(4)].map((_, r) => (
						<g key={r}>
							<rect x={80} y={160 + r * 170} width={1760} height={14} fill="#3a2a16" />
							{[...Array(30)].map((__, c) => (
								<g key={c} transform={`translate(${110 + c * 58} ${130 + r * 170})`}>
									<ellipse cx={0} cy={18} rx={22} ry={22} fill="#d8c8a0" opacity={0.75} />
									<circle cx={0} cy={18} r={8} fill="#6a4a20" />
								</g>
							))}
						</g>
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#0e0a06" />
				</g>
			);
		case 'burning':
			return (
				<g>
					<path d="M360,900 L360,520 L220,520 L960,240 L1700,520 L1560,520 L1560,900 Z" fill="#1a0804" />
					{[...Array(14)].map((_, i) => (
						<Flame key={i} x={320 + i * 100} y={520 + (i % 3) * 60} s={0.8 + (i % 4) * 0.25} t={t} seed={i * 2} opacity={0.85} />
					))}
					<Embers t={t} n={80} />
					<rect x={0} y={GROUND} width={1920} height={180} fill="#0a0302" />
				</g>
			);
		case 'village':
			return (
				<g>
					{[200, 700, 1300, 1720].map((x, i) => (
						<g key={x} transform={`translate(${x} ${620 + (i % 2) * 20}) scale(${0.9 + (i % 2) * 0.2})`} fill="#140e08">
							<path d="M-180,0 L0,-170 L180,0 Z" />
							<rect x={-140} y={0} width={280} height={120} />
						</g>
					))}
					{[...Array(8)].map((_, i) => (
						<rect key={i} x={0} y={770 + i * 16} width={1920} height={3} fill="#c8a870" opacity={0.15} />
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#0e0a06" />
				</g>
			);
		case 'lab':
			return (
				<g>
					{[...Array(12)].map((_, i) => (
						<rect key={i} x={i * 170} y={0} width={4} height={700} fill="#8fd0ff" opacity={0.05} />
					))}
					<rect x={0} y={700} width={1920} height={40} fill="#2a3a44" />
					<rect x={0} y={740} width={1920} height={340} fill="#0c1418" />
					<rect x={1300} y={220} width={480} height={300} rx={10} fill="#0a1a24" stroke="#4a8ab0" strokeWidth={4} />
					{[...Array(5)].map((_, i) => (
						<rect key={i} x={1340} y={260 + i * 48} width={160 + ((i * 97 + Math.floor(t / 6)) % 220)} height={16} fill="#5ac8ff" opacity={0.55} />
					))}
				</g>
			);
		case 'meiji':
			return (
				<g>
					{[...Array(8)].map((_, i) => (
						<g key={i}>
							<rect x={1000 + i * 110} y={140} width={104} height={620} fill="#e8dcb8" opacity={0.18} />
							{[...Array(6)].map((__, k) => (
								<rect key={k} x={1000 + i * 110} y={140 + k * 104} width={104} height={4} fill="#3a2a14" opacity={0.6} />
							))}
						</g>
					))}
					<circle cx={420} cy={300} r={240} fill="#ffcf80" opacity={0.16} />
					<path d="M390,250 C380,300 460,300 450,250 Z" fill="#ffe0a0" />
					<rect x={412} y={300} width={16} height={60} fill="#6a4a20" />
					<rect x={0} y={GROUND - 40} width={1920} height={220} fill="#3a3018" />
					{[...Array(8)].map((_, i) => (
						<rect key={i} x={i * 260} y={GROUND - 40} width={4} height={220} fill="#1a1408" />
					))}
				</g>
			);
		case 'museum':
			return (
				<g>
					{[480, 960, 1440].map((x) => (
						<g key={x}>
							<path d={`M${x - 30},0 L${x + 30},0 L${x + 260},${GROUND} L${x - 260},${GROUND} Z`} fill="#f0f0ff" opacity={0.06} />
							<ellipse cx={x} cy={GROUND} rx={260} ry={40} fill="#f0f0ff" opacity={0.08} />
						</g>
					))}
					<rect x={0} y={GROUND} width={1920} height={180} fill="#050507" />
				</g>
			);
		case 'mountain':
			return (
				<g>
					<Stars t={t} n={100} h={420} />
					<path d="M0,720 C300,520 600,420 900,460 C1200,500 1500,380 1920,520 L1920,1080 L0,1080 Z" fill="#0a1222" />
					<path d="M0,860 C500,780 1300,820 1920,760 L1920,1080 L0,1080 Z" fill="#060a14" />
					{[...Array(16)].map((_, i) => (
						<path key={i} d={`M${60 + i * 120},${830 - (i % 3) * 20} l40,-120 l40,120 Z`} fill="#03060c" />
					))}
				</g>
			);
		case 'night':
			return (
				<g>
					<Stars t={t} n={160} h={700} />
					<path d="M0,820 C600,780 1300,800 1920,770 L1920,1080 L0,1080 Z" fill="#070b16" />
				</g>
			);
		case 'mist':
			return (
				<g>
					{[...Array(9)].map((_, i) => (
						<ellipse key={i} cx={((i * 380 + t * (0.8 + (i % 3) * 0.3)) % 2600) - 340} cy={200 + i * 90} rx={460} ry={70} fill="#f0e8ff" opacity={0.07} />
					))}
				</g>
			);
		default:
			return null;
	}
};

// ---------- 人物（足もとが原点、上がマイナス。高さ約600） ----------
// 女性（長い髪・裳）
const Woman: React.FC<{readonly t: number; readonly kneel?: boolean}> = ({t, kneel}) => {
	const b = Math.sin(t / 26 + 3) * 2;
	if (kneel) {
		return (
			<g>
				<circle cx={10} cy={-300 + b} r={32} />
				<path d="M-20,-310 C-60,-260 -70,-200 -60,-150 L-40,-150 C-50,-200 -40,-250 -10,-290 Z" />
				<path d="M-60,-270 C-110,-220 -150,-110 -170,0 L150,0 C120,-80 80,-200 50,-270 Z" />
			</g>
		);
	}
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-540} r={34} />
				<path d="M-34,-560 C-60,-500 -70,-400 -66,-320 L-46,-320 C-50,-400 -44,-480 -28,-520 Z M34,-560 C60,-500 70,-400 66,-320 L46,-320 C50,-400 44,-480 28,-520 Z" />
				<path d="M-34,-560 C-30,-596 30,-596 34,-560 C20,-580 -20,-580 -34,-560 Z" />
			</g>
			<path d="M-60,-500 C-110,-460 -120,-360 -116,-260 C-150,-160 -170,-80 -190,0 L190,0 C170,-80 150,-160 116,-260 C120,-360 110,-460 60,-500 Z" />
		</g>
	);
};

// 近代の学者（背広・眼鏡）。write で机に向かう
const ScholarMan: React.FC<{readonly t: number; readonly write?: boolean}> = ({t, write}) => {
	const w = write ? Math.sin(t / 3) * 6 : 0;
	return (
		<g>
			<circle cx={0} cy={-580} r={38} />
			<path d="M-34,-600 C-30,-636 34,-636 38,-596 C20,-616 -20,-616 -34,-600 Z" />
			<path d="M-70,-530 C-110,-500 -118,-400 -112,-300 L-100,-200 L-60,0 L-10,0 L0,-220 L10,-220 L20,0 L70,0 L100,-200 L112,-300 C118,-400 110,-500 70,-530 Z" />
			<path d={`M60,-500 C110,-460 140,-420 ${180 + w},-380 L${172 + w},-364 C130,-396 100,-430 52,-460 Z`} />
		</g>
	);
};

// 遣隋使・役人（高い冠、袍、笏）
const Envoy: React.FC<{readonly t: number; readonly bow?: number}> = ({t, bow = 0}) => {
	const b = Math.sin(t / 22) * 2;
	return (
		<g transform={`rotate(${bow * 24} 0 -260)`}>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-560} r={34} />
				<path d="M-24,-590 L-20,-650 L20,-650 L24,-590 Z" />
				<path d="M-60,-640 L60,-640 L60,-628 L-60,-628 Z" />
			</g>
			<path d="M-70,-520 C-120,-470 -136,-360 -130,-250 L-160,0 L160,0 L130,-250 C136,-360 120,-470 70,-520 Z" />
			<path d="M20,-450 L70,-560 L80,-556 L32,-446 Z" />
		</g>
	);
};

// 鎧の武将（兜の鍬形）
const Warrior: React.FC<{readonly t: number}> = ({t}) => {
	const b = Math.sin(t / 24) * 2;
	return (
		<g>
			<g transform={`translate(0 ${b})`}>
				<circle cx={0} cy={-560} r={36} />
				<path d="M-56,-560 C-56,-620 56,-620 56,-560 L70,-548 L-70,-548 Z" />
				<path d="M-10,-610 C-40,-680 -70,-700 -90,-700 C-70,-680 -40,-650 -20,-604 Z M10,-610 C40,-680 70,-700 90,-700 C70,-680 40,-650 20,-604 Z" />
			</g>
			<path d="M-110,-520 L110,-520 L140,-420 L120,-260 L150,-140 L60,-140 L50,0 L10,0 L0,-140 L-10,-140 L-10,0 L-50,0 L-60,-140 L-150,-140 L-120,-260 L-140,-420 Z" />
			<path d="M90,-400 L100,-400 L110,0 L100,0 Z" />
		</g>
	);
};

// 大工・職人（鉢巻、曲尺を持つ）
const Craftsman: React.FC<{readonly t: number}> = ({t}) => {
	const b = Math.sin(t / 20) * 3;
	return (
		<g>
			<circle cx={0} cy={-520 + b} r={34} />
			<rect x={-36} y={-540 + b} width={72} height={10} />
			<path d="M-60,-480 C-100,-440 -110,-360 -100,-280 L-80,-280 L-70,0 L-20,0 L0,-260 L20,0 L70,0 L80,-280 L100,-280 C110,-360 100,-440 60,-480 Z" />
			<path d="M80,-420 L200,-420 L200,-404 L96,-404 L96,-300 L80,-300 Z" fill={GOLD} />
		</g>
	);
};

// 横たわる人（倒れた男・病の床）
const Lying: React.FC<{readonly t: number}> = ({t}) => (
	<g transform={`translate(0 ${Math.sin(t / 30) * 1.5})`}>
		<ellipse cx={-170} cy={-34} rx={34} ry={30} />
		<path d="M-140,-56 C-60,-64 120,-64 200,-44 L200,0 L-140,0 Z" />
	</g>
);

// 子ども
const Child: React.FC<{readonly t: number}> = ({t}) => (
	<g>
		<circle cx={0} cy={-330 + Math.sin(t / 16) * 3} r={30} />
		<path d="M-44,-296 C-70,-260 -76,-200 -70,-140 L-90,0 L90,0 L70,-140 C76,-200 70,-260 44,-296 Z" />
	</g>
);

// 老僧（杖）
const Elder: React.FC<{readonly t: number}> = ({t}) => (
	<g transform={`rotate(6 0 -200)`}>
		<circle cx={20} cy={-520} r={38} />
		<path d="M-60,-480 C-120,-440 -130,-340 -126,-240 L-140,0 L140,0 L126,-240 C130,-340 100,-440 60,-480 Z" />
		<path d={`M140,-500 L150,-500 L160,0 L150,0 Z`} />
		<path d={`M60,-440 L150,-${420 + Math.sin(t / 20) * 4} L150,-400 L60,-420 Z`} />
	</g>
);

export type CastK =
	| 'prince'
	| 'empress'
	| 'king'
	| 'monk'
	| 'monkpray'
	| 'elder'
	| 'westerner'
	| 'youth'
	| 'soldier'
	| 'person'
	| 'prayer'
	| 'woman'
	| 'womankneel'
	| 'scholar'
	| 'scholarwrite'
	| 'envoy'
	| 'envoybow'
	| 'warrior'
	| 'craftsman'
	| 'lying'
	| 'child'
	| 'horse'
	| 'baby';

const Figure: React.FC<{readonly k: CastK; readonly t: number; readonly pose: number}> = ({k, t, pose}) => {
	switch (k) {
		case 'prince':
			return <Prince t={t} arm={pose} />;
		case 'empress':
			return <Empress t={t} />;
		case 'king':
			return <King t={t} />;
		case 'monk':
			return <Monk t={t} fear={pose} />;
		case 'monkpray':
			return <Monk t={t} pray />;
		case 'elder':
			return <Elder t={t} />;
		case 'westerner':
			return <Westerner t={t} point={pose} />;
		case 'youth':
			return <Youth t={t} />;
		case 'soldier':
			return <Soldier t={t} step={pose} />;
		case 'person':
			return <Person t={t} k={pose} />;
		case 'prayer':
			return <Prayer t={t} k={pose} />;
		case 'woman':
			return <Woman t={t} />;
		case 'womankneel':
			return <Woman t={t} kneel />;
		case 'scholar':
			return <ScholarMan t={t} />;
		case 'scholarwrite':
			return <ScholarMan t={t} write />;
		case 'envoy':
			return <Envoy t={t} />;
		case 'envoybow':
			return <Envoy t={t} bow={pose} />;
		case 'warrior':
			return <Warrior t={t} />;
		case 'craftsman':
			return <Craftsman t={t} />;
		case 'lying':
			return <Lying t={t} />;
		case 'child':
			return <Child t={t} />;
		case 'horse':
			return <HorseShape t={t} gallop={pose > 0} />;
		case 'baby':
			return <Baby />;
		default:
			return null;
	}
};

// ---------- 小道具 ----------
export type PropK =
	| 'scroll' // 巻物が開く（v＝行数）
	| 'letter' // 手紙（たたんだ紙）
	| 'books' // 積んだ本
	| 'paper' // 文字の並んだ紙（v＝書きかけの進み）
	| 'coffin'
	| 'robe' // たたんだ紫の衣
	| 'kannon' // 金の観音
	| 'cocoon' // 布に巻かれた像
	| 'fire' // 炎のかたまり
	| 'ship'
	| 'lantern'
	| 'disc' // 木の円盤（年輪）
	| 'screen' // 画面（グラフ）
	| 'camera' // 大きな写真機
	| 'mound' // 丸い墓
	| 'pagoda' // 五重塔
	| 'hall' // お堂
	| 'gate'
	| 'bed' // 病の床
	| 'bowl' // 器
	| 'chest' // 宝の箱
	| 'moon'
	| 'rain'
	| 'smoke'
	| 'banner' // 旗の列
	| 'caps' // 冠位の冠（色）
	| 'brush' // 筆と硯
	| 'spear' // 槍の列
	| 'altar' // 祭壇と灯明
	| 'stele' // 石碑
	| 'plates' // ガラス板の束
	| 'glow'; // 光のにじみ

const Scroll: React.FC<{readonly open: number; readonly lines: number}> = ({open, lines}) => {
	const w = 60 + open * 560;
	return (
		<g>
			<rect x={-w / 2} y={-170} width={w} height={340} fill="#efe2c0" stroke="#8a6a3a" strokeWidth={3} />
			{[...Array(lines)].map((_, i) => {
				const x = w / 2 - 50 - i * 52;
				return x > -w / 2 + 30 ? <rect key={i} x={x} y={-130} width={10} height={180 + ((i * 37) % 70)} fill="#2a1e12" opacity={0.75} /> : null;
			})}
			<rect x={-w / 2 - 18} y={-184} width={22} height={368} rx={8} fill={GOLD} />
			<rect x={w / 2 - 4} y={-184} width={22} height={368} rx={8} fill={GOLD} />
		</g>
	);
};

const Ship: React.FC<{readonly t: number}> = ({t}) => (
	<g transform={`rotate(${Math.sin(t / 18) * 2.5})`}>
		<path d="M-240,-30 L240,-30 L200,40 L-200,40 Z" />
		<rect x={-8} y={-330} width={16} height={300} />
		<path d={`M8,-320 C${120 + Math.sin(t / 10) * 10},-280 ${130 + Math.sin(t / 10) * 10},-120 8,-80 Z`} />
		<path d="M-200,-30 L-240,-80 L-220,-30 Z" />
	</g>
);

const Pagoda: React.FC = () => (
	<g>
		{[...Array(5)].map((_, i) => {
			const w = 300 - i * 40;
			const y = -i * 120;
			return (
				<g key={i}>
					<rect x={-w * 0.32} y={y - 100} width={w * 0.64} height={100} fill="#1a120a" />
					<path d={`M${-w / 2},${y - 90} L${w / 2},${y - 90} L${w * 0.34},${y - 130} L${-w * 0.34},${y - 130} Z`} fill="#0c0805" />
				</g>
			);
		})}
		<rect x={-4} y={-760} width={8} height={170} fill={GOLD} />
	</g>
);

const Hall: React.FC = () => (
	<g>
		<path d="M-420,-300 L0,-440 L420,-300 L360,-280 L-360,-280 Z" fill="#0c0805" />
		<rect x={-320} y={-280} width={640} height={280} fill="#1a120a" />
		{[...Array(6)].map((_, i) => (
			<rect key={i} x={-300 + i * 120} y={-280} width={18} height={280} fill="#3a2614" />
		))}
	</g>
);

const Prop: React.FC<{readonly k: PropK; readonly t: number; readonly q: number; readonly v: number; readonly rim: string}> = ({k, t, q, v, rim}) => {
	switch (k) {
		case 'scroll':
			return <Scroll open={q} lines={v || 9} />;
		case 'letter':
			return (
				<g transform={`rotate(${-6 + q * 6})`}>
					<rect x={-200} y={-130} width={400} height={260} fill="#f2e6c8" stroke="#8a6a3a" strokeWidth={3} />
					{[...Array(7)].map((_, i) => (
						<rect key={i} x={150 - i * 50} y={-100} width={10} height={160 * Math.min(1, Math.max(0, q * 7 - i))} fill="#2a1e12" opacity={0.8} />
					))}
				</g>
			);
		case 'books':
			return (
				<g>
					{[...Array(v || 6)].map((_, i) => (
						<rect key={i} x={-150 + (i % 2) * 14} y={-40 - i * 40} width={300} height={36} rx={4} fill={['#5a2a1a', '#2a3a5a', '#6a5a2a', '#3a2a3a'][i % 4]} stroke="#000" strokeOpacity={0.4} />
					))}
				</g>
			);
		case 'paper':
			return (
				<g>
					<rect x={-260} y={-170} width={520} height={340} fill="#efe6d0" stroke="#7a6a4a" strokeWidth={3} />
					{[...Array(10)].map((_, i) => (
						<rect key={i} x={-220} y={-140 + i * 30} width={440 * Math.min(1, Math.max(0, q * 10 - i))} height={8} fill="#2a2a2a" opacity={0.7} />
					))}
					{v ? <ellipse cx={-60} cy={-140 + v * 30 + 4} rx={140} ry={20} fill="none" stroke={SHU} strokeWidth={5} opacity={q > 0.6 ? 1 : 0} /> : null}
				</g>
			);
		case 'coffin':
			return (
				<g>
					<rect x={-300} y={-100} width={600} height={100} fill="#2e251d" stroke="#14100c" strokeWidth={3} />
					<g transform={`translate(${q * 140} ${-q * 20})`}>
						<path d="M-320,-100 L320,-100 L300,-140 L-300,-140 Z" fill="#4a3d31" stroke="#6a5845" strokeWidth={3} />
					</g>
				</g>
			);
		case 'robe':
			return (
				<g>
					<path d="M-130,10 L120,10 L150,-40 L-100,-40 Z" fill="#6a3f8a" stroke="#c7a4e0" strokeWidth={3} />
					<path d="M-130,10 L120,10 L120,30 L-130,30 Z" fill="#4f2e68" />
				</g>
			);
		case 'kannon':
			return <KannonFigure glow={0.5 + 0.5 * Math.sin(t / 20)} />;
		case 'cocoon':
			return (
				<g>
					<path d={COCOON} fill="#d9d2c0" />
					{[...Array(22)].map((_, i) => (
						<path key={i} d={`M-190,${-820 + i * 36} L190,${-780 + i * 36}`} stroke="#9e957f" strokeWidth={6} opacity={0.5} />
					))}
				</g>
			);
		case 'fire':
			return (
				<g>
					{[...Array(7)].map((_, i) => (
						<Flame key={i} x={(i - 3) * 70} y={-(i % 2) * 30} s={1.2 + (i % 3) * 0.4} t={t} seed={i * 5} />
					))}
				</g>
			);
		case 'ship':
			return (
				<g>
					<g fill={rim} filter="url(#sa-glow)" opacity={0.5}>
						<Ship t={t} />
					</g>
					<g fill={INK}>
						<Ship t={t} />
					</g>
				</g>
			);
		case 'lantern':
			return (
				<g>
					<rect x={-6} y={-260} width={12} height={260} fill="#2a1a0a" />
					<rect x={-40} y={-340} width={80} height={90} fill="#ffdc9a" opacity={0.9} />
					<circle cx={0} cy={-300} r={120} fill="#ffc060" opacity={0.2 + 0.05 * Math.sin(t / 5)} />
				</g>
			);
		case 'disc':
			return (
				<g transform={`rotate(${q * 20})`}>
					<circle r={240} fill="#c89a5a" stroke="#5a3a1a" strokeWidth={10} />
					{[...Array(28)].map((_, i) => (
						<circle key={i} r={8 + i * 8 + Math.sin(i * 1.7) * 2.5} fill="none" stroke="#6a4420" strokeWidth={1.5 + (i % 3)} opacity={Math.min(1, q * 28 - i + 1) * 0.8} />
					))}
				</g>
			);
		case 'screen':
			return (
				<g>
					<rect x={-280} y={-200} width={560} height={340} rx={12} fill="#08161e" stroke="#4a8ab0" strokeWidth={5} />
					<path d={`M-240,60 ${[...Array(24)].map((_, i) => `L${-240 + i * 20},${40 - Math.abs(Math.sin(i * 1.3 + t / 20)) * 160 * Math.min(1, q * 1.5)}`).join(' ')}`} stroke="#5ae0ff" strokeWidth={4} fill="none" />
					<path d={`M-240,60 ${[...Array(24)].map((_, i) => `L${-240 + i * 20},${50 - Math.abs(Math.sin(i * 1.3 + 0.4)) * 150 * Math.min(1, q * 1.5)}`).join(' ')}`} stroke="#ffb05a" strokeWidth={3} fill="none" opacity={0.8} />
					<rect x={-30} y={140} width={60} height={60} fill="#1a2a34" />
				</g>
			);
		case 'camera':
			return (
				<g>
					<rect x={-160} y={-220} width={320} height={220} fill="#2a1e14" stroke="#6a4a20" strokeWidth={4} />
					<path d="M160,-170 L320,-200 L320,-20 L160,-50 Z" fill="#1a120c" />
					<circle cx={330} cy={-110} r={50} fill="#0a0a10" stroke={GOLD} strokeWidth={6} />
					<path d="M-120,0 L-180,320 M0,0 L0,320 M120,0 L180,320" stroke="#3a2a14" strokeWidth={14} />
					<path d="M-160,-220 C-200,-300 -60,-320 0,-300" fill="#0a0806" />
					{q > 0.5 && q < 0.6 ? <rect x={-2000} y={-2000} width={4000} height={4000} fill="#fff" opacity={0.5} /> : null}
				</g>
			);
		case 'mound':
			return (
				<g>
					<ellipse cx={0} cy={0} rx={420} ry={60} fill="#0a0e14" />
					<path d="M-400,0 C-360,-220 360,-220 400,0 Z" fill="#1a2418" />
					<path d="M-260,-120 C-120,-200 120,-200 260,-120" stroke="#3a4a30" strokeWidth={6} fill="none" opacity={0.6} />
				</g>
			);
		case 'pagoda':
			return <Pagoda />;
		case 'hall':
			return <Hall />;
		case 'gate':
			return (
				<g>
					<rect x={-220} y={-380} width={40} height={380} fill="#2a1a0c" />
					<rect x={180} y={-380} width={40} height={380} fill="#2a1a0c" />
					<rect x={-280} y={-420} width={560} height={50} fill="#1a0f06" />
				</g>
			);
		case 'bed':
			return (
				<g>
					<rect x={-280} y={-60} width={560} height={60} fill="#3a2a1a" />
					<rect x={-260} y={-90} width={520} height={34} rx={14} fill="#d8ccb0" opacity={0.85} />
				</g>
			);
		case 'bowl':
			return (
				<g>
					<path d="M-60,-40 C-60,10 60,10 60,-40 Z" fill="#5a3a1a" />
					{[...Array(4)].map((_, i) => (
						<path key={i} d={`M${-20 + i * 14},-50 q 10 -30 0 -60`} stroke="#e8e0d0" strokeWidth={3} fill="none" opacity={0.3 + 0.2 * Math.sin(t / 8 + i)} />
					))}
				</g>
			);
		case 'chest':
			return (
				<g>
					<rect x={-160} y={-140} width={320} height={140} fill="#3a2410" stroke={GOLD} strokeWidth={4} />
					<g transform={`rotate(${-q * 50} -160 -140)`}>
						<rect x={-160} y={-190} width={320} height={50} fill="#4a3018" stroke={GOLD} strokeWidth={4} />
					</g>
					<ellipse cx={0} cy={-150} rx={140} ry={40} fill="#ffe0a0" opacity={q * 0.5} filter="url(#sa-glow)" />
				</g>
			);
		case 'moon':
			return (
				<g>
					<circle r={60} fill="#f6ecd2" />
					<circle r={180} fill="#f6ecd2" opacity={0.12} />
				</g>
			);
		case 'rain':
			return (
				<g>
					{[...Array(120)].map((_, i) => {
						const x = random(`rn${i}`) * 1920 - 960;
						const y = ((random(`ry${i}`) * 1100 + t * 22) % 1100) - 900;
						return <path key={i} d={`M${x},${y} l-8,40`} stroke="#bcd0ff" strokeWidth={2} opacity={0.35} />;
					})}
				</g>
			);
		case 'smoke':
			return (
				<g>
					{[...Array(14)].map((_, i) => {
						const qq = ((t + i * 14) % 160) / 160;
						return <circle key={i} cx={Math.sin(qq * 6 + i) * 60 * qq} cy={-qq * 600} r={30 + qq * 120} fill="#6a6058" opacity={(1 - qq) * 0.28} filter="url(#sa-blur3)" />;
					})}
				</g>
			);
		case 'banner':
			return (
				<g>
					{[...Array(5)].map((_, i) => (
						<g key={i} transform={`translate(${(i - 2) * 140} 0)`}>
							<rect x={-4} y={-520} width={8} height={520} fill="#1a0f08" />
							<path d={`M4,-510 L90,${-500 + Math.sin(t / 8 + i) * 8} L90,-300 L4,-310 Z`} fill={i % 2 ? '#8a1a10' : '#1a1a2a'} />
						</g>
					))}
				</g>
			);
		case 'caps':
			return (
				<g>
					{['#6a3a8a', '#6a3a8a', '#b02a2a', '#b02a2a', '#2a5ab0', '#2a5ab0', '#c8b02a', '#c8b02a', '#f0f0f0', '#f0f0f0', '#1a1a1a', '#1a1a1a'].map((c, i) => {
						const show = Math.min(1, Math.max(0, q * 12 - i));
						return (
							<g key={i} transform={`translate(${(i % 6) * 170 - 425} ${Math.floor(i / 6) * 210 - 210}) scale(${0.6 + 0.4 * show})`} opacity={show}>
								<path d="M-60,0 C-60,-90 60,-90 60,0 Z" fill={c} stroke="#000" strokeOpacity={0.5} strokeWidth={3} opacity={i % 2 ? 0.7 : 1} />
								<rect x={-70} y={0} width={140} height={14} fill={c} opacity={i % 2 ? 0.7 : 1} />
							</g>
						);
					})}
				</g>
			);
		case 'brush':
			return (
				<g>
					<rect x={-80} y={-30} width={160} height={30} rx={6} fill="#1a1a1a" />
					<g transform={`rotate(${-30 + Math.sin(t / 6) * 8}) translate(0 -40)`}>
						<rect x={-6} y={-220} width={12} height={200} fill="#6a4a20" />
						<path d="M-10,-20 L10,-20 L0,30 Z" fill="#000" />
					</g>
				</g>
			);
		case 'spear':
			return (
				<g>
					{[...Array(v || 9)].map((_, i) => (
						<g key={i} transform={`translate(${(i - 4) * 90} ${Math.sin(t / 6 + i) * 6})`}>
							<rect x={-4} y={-700} width={8} height={700} fill="#0a0806" />
							<path d="M0,-760 L14,-700 L-14,-700 Z" fill="#c8ccd8" />
						</g>
					))}
				</g>
			);
		case 'altar':
			return (
				<g>
					<rect x={-260} y={-140} width={520} height={140} fill="#2a1a0a" stroke={GOLD} strokeWidth={3} />
					{[-180, 0, 180].map((x, i) => (
						<g key={x}>
							<rect x={x - 6} y={-240} width={12} height={100} fill="#d8c8a8" />
							<Flame x={x} y={-240} s={0.4} t={t} seed={i} />
						</g>
					))}
				</g>
			);
		case 'stele':
			return (
				<g>
					<path d="M-110,0 L-110,-480 C-110,-540 110,-540 110,-480 L110,0 Z" fill="#3a3a40" stroke="#6a6a74" strokeWidth={4} />
					{[...Array(5)].map((_, i) => (
						<rect key={i} x={60 - i * 30} y={-440} width={8} height={360} fill="#1a1a1e" opacity={0.7} />
					))}
					<path d="M-40,-520 L0,-560 L40,-520" stroke="#c8c8d0" strokeWidth={6} fill="none" />
				</g>
			);
		case 'plates':
			return (
				<g>
					{[...Array(v || 6)].map((_, i) => (
						<g key={i} transform={`translate(${i * 26 - 70} ${-i * 18}) skewY(-6)`}>
							<rect x={-150} y={-200} width={300} height={220} fill="#8aa0b0" opacity={0.35} stroke="#d0e0ec" strokeWidth={2} />
							<rect x={-130} y={-180} width={260} height={180} fill="#1a1a1a" opacity={0.55} />
						</g>
					))}
				</g>
			);
		case 'glow':
			return <circle r={300} fill={rim} opacity={0.18 + 0.06 * Math.sin(t / 10)} filter="url(#sa-soft)" />;
		default:
			return null;
	}
};

// ---------- 組み立て ----------
export type CastSpec = {
	readonly k: CastK;
	readonly x: number;
	readonly y?: number;
	readonly s?: number;
	readonly flip?: boolean;
	readonly pose?: number; // 姿勢の強さ（ビートの中で0→poseへ）
	readonly enter?: 'left' | 'right' | 'fade' | 'up';
	readonly at?: number; // 0〜1：登場の時刻
	readonly gone?: number; // 0〜1：消える時刻
	readonly walk?: number; // ビートの間に横へ動く量（px）
	readonly rim?: string;
	readonly lit?: boolean; // 光を当てる（話している人）
};
export type PropSpec = {
	readonly k: PropK;
	readonly x: number;
	readonly y: number;
	readonly s?: number;
	readonly at?: number;
	readonly v?: number;
	readonly flip?: boolean;
	readonly drift?: number; // 横への移動
	readonly front?: boolean; // 人物より手前
};

export const Tableau: React.FC<{
	readonly set: SetK;
	readonly cast?: readonly CastSpec[];
	readonly props?: readonly PropSpec[];
	readonly cam?: 'push' | 'pull' | 'panL' | 'panR' | 'rise';
	readonly focus?: readonly [number, number];
	readonly tint?: string;
}> = ({set, cast = [], props = [], cam = 'push', focus = [960, 600], tint}) => {
	const {t, ph} = useBeat();
	const rim = RIM[set];
	const q = ph(0, 1, easeIO);
	const push = cam === 'push' ? 0.1 : cam === 'pull' ? -0.08 : cam === 'rise' ? 0.05 : 0.04;
	const pan = cam === 'panL' ? 160 : cam === 'panR' ? -160 : 0;
	const lift = cam === 'rise' ? -60 * q : 0;
	const renderProp = (p: PropSpec, i: number) => {
		const pq = ph(p.at ?? 0.05, Math.min(1, (p.at ?? 0.05) + 0.45));
		const show = ph(Math.max(0, (p.at ?? 0) - 0.02), (p.at ?? 0) + 0.06);
		return (
			<g key={`p${i}`} transform={`translate(${p.x + (p.drift ?? 0) * q} ${p.y}) scale(${(p.flip ? -1 : 1) * (p.s ?? 1)} ${p.s ?? 1})`} opacity={p.at ? show : 1}>
				<Prop k={p.k} t={t} q={pq} v={p.v ?? 0} rim={rim} />
			</g>
		);
	};
	return (
		<AbsoluteFill style={{background: SKY[set], overflow: 'hidden'}}>
			<Frame bg="none" push={push} pan={pan} origin={focus}>
				<rect x={-200} y={-200} width={2320} height={1480} fill="transparent" />
				<g transform={`translate(0 ${lift})`}>
					<Backdrop set={set} t={t} />
					{props.filter((p) => !p.front).map(renderProp)}
					{cast.map((c, i) => {
						const at = c.at ?? 0;
						const inQ = c.enter ? ph(at, at + 0.18, easeIO) : 1;
						const out = c.gone !== undefined ? 1 - ph(c.gone, c.gone + 0.1) : 1;
						const dx = c.enter === 'left' ? -500 * (1 - inQ) : c.enter === 'right' ? 500 * (1 - inQ) : 0;
						const dy = c.enter === 'up' ? 200 * (1 - inQ) : 0;
						const op = (c.enter === 'fade' || c.enter === 'up' ? inQ : c.enter ? Math.min(1, inQ * 2) : 1) * out;
						const pose = (c.pose ?? 0) * ph(at + 0.1, at + 0.5);
						const walk = (c.walk ?? 0) * ph(at, 1, (v) => v);
						return (
							<g key={`c${i}`}>
								{c.lit ? <ellipse cx={c.x + dx + walk} cy={(c.y ?? GROUND) - 260 * (c.s ?? 0.6) * 1.6} rx={260 * (c.s ?? 0.6) * 1.6} ry={360 * (c.s ?? 0.6) * 1.6} fill={c.rim ?? rim} opacity={0.12 * op} filter="url(#sa-soft)" /> : null}
								<Sil x={c.x + dx + walk} y={(c.y ?? GROUND) + dy} s={c.s ?? 0.6} rim={c.rim ?? rim} flip={c.flip} opacity={op}>
									<Figure k={c.k} t={t + i * 17} pose={pose} />
								</Sil>
							</g>
						);
					})}
					{props.filter((p) => p.front).map(renderProp)}
				</g>
				{tint ? <rect x={-400} y={-400} width={2720} height={1880} fill={tint} opacity={0.18} /> : null}
				<Dust t={t} n={22} color={rim} />
			</Frame>
		</AbsoluteFill>
	);
};

// ============================================================
// 特級呪物：呪符を貼られ、鎖で縛られた布の像。赤黒い光と、ひび割れた文字
// ============================================================
export const CursedRelic: React.FC = () => {
	const {t, ph} = useBeat();
	const chain = ph(0.05, 0.3, easeIO);
	const word = ph(0.3, 0.45);
	const pulse = 0.5 + 0.5 * Math.sin(t / 3.2);
	const glitch = random(`g${Math.floor(t / 2)}`) > 0.82 ? (random(`gx${Math.floor(t / 2)}`) - 0.5) * 30 : 0;
	const tags = [...Array(16)].map((_, i) => ({x: -150 + random(`tx${i}`) * 300, y: -760 + random(`ty${i}`) * 700, r: -25 + random(`tr${i}`) * 50, at: 0.02 + i * 0.012}));
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #3a0606 0%, #120202 55%, #000 100%)', overflow: 'hidden'}}>
			<Frame bg="shu" push={0.14} origin={[960, 560]}>
				<rect x={-200} y={-200} width={2320} height={1480} fill="#080000" />
				<circle cx={960} cy={540} r={560} fill="#c00a0a" opacity={0.16 + pulse * 0.12} filter="url(#sa-soft)" />
				{/* しめ縄のような太い縄と鎖 */}
				{[...Array(24)].map((_, i) => (
					<path key={i} d={`M${-100 + i * 90},${-60} L${-60 + i * 90},1140`} stroke="#1a0000" strokeWidth={3} opacity={0.6} />
				))}
				<g transform="translate(960 1080) scale(0.82)">
					<path d={COCOON} fill="#2a2420" />
					<path d={COCOON} fill="#6a1010" opacity={0.25 + pulse * 0.2} />
					{[...Array(22)].map((_, i) => (
						<path key={i} d={`M-200,${-820 + i * 36} L200,${-780 + i * 36}`} stroke="#4a3a30" strokeWidth={7} opacity={0.7} />
					))}
					{/* 呪符 */}
					{tags.map((g, i) => {
						const o = ph(g.at, g.at + 0.04);
						return (
							<g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.r + Math.sin(t / 7 + i) * 2})`} opacity={o}>
								<rect x={-26} y={-70} width={52} height={140} fill="#d8c89a" />
								<rect x={-6} y={-56} width={12} height={110} fill="#8a0000" />
								<circle cx={0} cy={-46} r={12} fill="none" stroke="#8a0000" strokeWidth={4} />
							</g>
						);
					})}
					{/* 鎖 */}
					{[-640, -420, -200].map((yy, k) => (
						<g key={k} opacity={chain}>
							{[...Array(14)].map((_, i) => (
								<ellipse key={i} cx={-260 + i * 40} cy={yy + Math.sin(i / 2) * 10 - (k - 1) * 10 + i * 6 - 40} rx={24} ry={12} fill="none" stroke="#6a6a70" strokeWidth={8} transform={`rotate(${i % 2 ? 0 : 90} ${-260 + i * 40} ${yy + i * 6 - 40})`} />
							))}
						</g>
					))}
					{/* 布のすきまから光る目 */}
					<ellipse cx={-38} cy={-640} rx={16} ry={6} fill="#ff2a1a" opacity={pulse * ph(0.5, 0.7)} />
					<ellipse cx={38} cy={-640} rx={16} ry={6} fill="#ff2a1a" opacity={pulse * ph(0.5, 0.7)} />
				</g>
				{/* 黒い煙 */}
				{[...Array(18)].map((_, i) => {
					const qq = ((t * 0.8 + i * 20) % 200) / 200;
					return <circle key={i} cx={760 + random(`sx${i}`) * 400 + Math.sin(qq * 5 + i) * 80} cy={900 - qq * 900} r={40 + qq * 160} fill="#000" opacity={(1 - qq) * 0.5} filter="url(#sa-blur3)" />;
				})}
				{/* ひび割れた血の色の文字 */}
				<g opacity={word} transform={`translate(${glitch} 0)`}>
					<text x={960} y={250} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={220} fill="#2a0000" stroke="#000" strokeWidth={24} paintOrder="stroke fill" letterSpacing="0.08em">
						特級呪物
					</text>
					<text x={960} y={250} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={220} fill="#d01010" opacity={0.6 + pulse * 0.4} letterSpacing="0.08em">
						特級呪物
					</text>
					{glitch ? (
						<text x={960 + glitch * 2} y={246} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={220} fill="#ff4040" opacity={0.35} letterSpacing="0.08em">
							特級呪物
						</text>
					) : null}
					{[...Array(7)].map((_, i) => (
						<path key={i} d={`M${560 + i * 130},${90 + (i % 2) * 40} l${20 - (i % 3) * 20},60 l-20,40 l14,60`} stroke="#000" strokeWidth={6} fill="none" />
					))}
				</g>
			</Frame>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.85) 100%)'}} />
		</AbsoluteFill>
	);
};

// ============================================================
// 一万円札のイラスト（実物の写しではない、簡略化した絵）。肖像の部分に太子の影
// ============================================================
export const YenNote: React.FC = () => {
	const {t, ph} = useBeat();
	const slide = ph(0.0, 0.35, easeIO);
	const tilt = interpolate(slide, [0, 1], [-14, -4]);
	const glint = ph(0.4, 0.8);
	return (
		<Frame bg="ink" push={0.1} origin={[960, 540]}>
			<g transform={`translate(${interpolate(slide, [0, 1], [-900, 960])} 520) rotate(${tilt + Math.sin(t / 40) * 1.2})`}>
				{[2, 1].map((k) => (
					<rect key={k} x={-700 + k * 26} y={-330 + k * 22} width={1400} height={660} rx={18} fill="#8a7a5a" opacity={0.35} />
				))}
				<rect x={-700} y={-330} width={1400} height={660} rx={18} fill="#d9c8a0" stroke="#6a5530" strokeWidth={8} />
				<rect x={-660} y={-290} width={1320} height={580} rx={10} fill="none" stroke="#8a6a3a" strokeWidth={4} />
				{[...Array(40)].map((_, i) => (
					<path key={i} d={`M${-660 + i * 33},-290 q 16 290 0 580`} stroke="#a8906a" strokeWidth={1.5} fill="none" opacity={0.35} />
				))}
				{/* 肖像の楕円（右寄り） */}
				<ellipse cx={330} cy={-10} rx={230} ry={260} fill="#c8b48a" stroke="#6a5530" strokeWidth={5} />
				<g transform="translate(330 250) scale(0.62)" fill="#4a3a22">
					<circle cx={0} cy={-560} r={44} />
					<path d="M-34,-590 C-34,-650 34,-650 34,-590 Z" />
					<path d="M-20,-528 L20,-528 C80,-516 120,-490 130,-440 L160,-300 L-160,-300 L-130,-440 C-120,-490 -80,-516 -20,-528 Z" />
					<path d="M-8,-440 L20,-560 L30,-556 L4,-436 Z" />
				</g>
				{/* 額面（金額の大きな文字） */}
				<text x={-360} y={-90} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={120} fill="#5a3e18" letterSpacing="0.1em">
					壱万円
				</text>
				<text x={-360} y={120} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={180} fill="#6a4a20" opacity={0.85}>
					10000
				</text>
				<circle cx={-600} cy={-230} r={46} fill="none" stroke="#a03020" strokeWidth={6} opacity={0.8} />
				<circle cx={600} cy={230} r={46} fill="none" stroke="#a03020" strokeWidth={6} opacity={0.8} />
				{/* 光の筋 */}
				<rect x={-900 + glint * 1800} y={-400} width={120} height={800} fill="#fff" opacity={0.18} transform="skewX(-20)" />
			</g>
		</Frame>
	);
};

// ============================================================
// 450メートルの布：法隆寺の五重塔（約32m）を横に並べた長さと比べる
// ============================================================
export const ClothLength: React.FC = () => {
	const {t, ph} = useBeat();
	const run = ph(0.08, 0.7, easeIO);
	const meters = Math.round(450 * run);
	const L = 1600; // 450mの長さ
	const towers = Math.floor((meters / 32.5) + 0.0001);
	return (
		<Frame bg="night" push={0.05} origin={[960, 600]}>
			<Stars t={t} n={60} h={300} />
			<rect x={0} y={760} width={1920} height={320} fill="#07090f" />
			{/* 布がのびる */}
			<path d={`M160,740 ${[...Array(40)].map((_, i) => `L${160 + (i / 39) * L * run},${740 + Math.sin(i * 0.9 + t / 6) * 6}`).join(' ')} L${160 + L * run},770 L160,770 Z`} fill="#e9e2cf" opacity={0.92} />
			{/* 塔のシルエット（32.5m）が布に沿って並ぶ */}
			{[...Array(Math.min(14, towers))].map((_, i) => (
				<g key={i} transform={`translate(${160 + (i + 0.5) * (L * 32.5 / 450)} 730) scale(0.2)`} fill="#1a2234" opacity={0.95}>
					<Pagoda />
				</g>
			))}
			<Txt x={960} y={300} size={150} color={GOLD_SOFT} glow>
				{`${meters}`}
				<tspan fontSize={70}> メートル</tspan>
			</Txt>
			<Txt x={960} y={420} size={50} color="#d9cfb8">
				{`五重塔を、横に${Math.min(14, towers)}本並べた長さ`}
			</Txt>
		</Frame>
	);
};

// ============================================================
// 8億画素：1枚の画像を寄っていくと、細かな画素の格子が現れる
// ============================================================
export const PixelZoom: React.FC = () => {
	const {t, ph} = useBeat();
	const z = ph(0.05, 0.85, easeIO);
	const s = 1 + z * 9;
	const n = Math.round(interpolate(ph(0.1, 0.6), [0, 1], [0, 8]) * 10) / 10;
	return (
		<Frame bg="ink" push={0} origin={[960, 540]}>
			<g style={{transformOrigin: '980px 480px', scale: String(s)}}>
				<rect x={460} y={120} width={1000} height={720} fill="#3a2a1a" />
				{[...Array(30)].map((_, r) =>
					[...Array(40)].map((__, c) => (
						<rect key={`${r}-${c}`} x={460 + c * 25} y={120 + r * 24} width={25} height={24} fill={`hsl(${20 + random(`px${r}-${c}`) * 30}, ${30 + random(`py${r}-${c}`) * 40}%, ${25 + random(`pz${r}-${c}`) * 40}%)`} stroke="#000" strokeWidth={0.6 * z} strokeOpacity={z} />
					)),
				)}
				<ellipse cx={960} cy={420} rx={200} ry={240} fill="#d8b070" opacity={0.25 * (1 - z)} />
			</g>
			<rect x={0} y={0} width={1920} height={1080} fill="url(#sa-gold)" opacity={0} />
			<Txt x={960} y={200} size={150} color={GOLD_SOFT} glow>
				{`${n.toFixed(n % 1 ? 1 : 0)}億`}
				<tspan fontSize={70}> 画素</tspan>
			</Txt>
			{t < 0 ? <rect x={0} y={0} width={1} height={1} fill={SHU} /> : null}
		</Frame>
	);
};

// ============================================================
// 191首：親鸞の和讃。短冊が1枚ずつ積み重なっていく
// ============================================================
export const PoemSlips: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.05, 0.8);
	const n = Math.round(191 * q);
	return (
		<Frame bg="hall" push={0.06} origin={[960, 600]}>
			{[...Array(Math.min(191, n))].map((_, i) => {
				const col = i % 32;
				const row = Math.floor(i / 32);
				return (
					<g key={i} transform={`translate(${200 + col * 48} ${380 + row * 80}) rotate(${(random(`ps${i}`) - 0.5) * 8})`}>
						<rect x={-18} y={-60} width={36} height={120} fill="#efe4c8" stroke="#8a6a3a" strokeWidth={1.5} />
						<rect x={-3} y={-48} width={6} height={90} fill="#2a1e12" opacity={0.7} />
					</g>
				);
			})}
			<Txt x={960} y={220} size={150} color={GOLD_SOFT} glow>
				{`${n}`}
				<tspan fontSize={70}> 首</tspan>
			</Txt>
			<Dust t={t} n={18} />
		</Frame>
	);
};

// ============================================================
// 日の昇る国と、日の沈む国：東の海から昇る日（倭）と、西の大地に沈む日（隋）
// ============================================================
export const SunriseSunset: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.05, 0.9, easeIO);
	const rise = interpolate(q, [0, 1], [760, 360]);
	const set = interpolate(q, [0, 1], [360, 760]);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(90deg, #3a1a0c 0%, #12101e 50%, #3a2410 100%)', overflow: 'hidden'}}>
			<Frame bg="none" push={0.04} origin={[960, 540]}>
				{/* 西（左）：隋の大地と宮殿 */}
				<circle cx={420} cy={set} r={90} fill="#ff9a4a" />
				<circle cx={420} cy={set} r={260} fill="#ff7a2a" opacity={0.2} />
				<path d="M0,700 C300,660 600,690 900,680 L900,1080 L0,1080 Z" fill="#1a0c06" />
				<g transform="translate(360 700) scale(0.5)" fill="#0a0503">
					<path d="M-420,-300 L0,-440 L420,-300 L360,-280 L-360,-280 Z" />
					<rect x={-320} y={-280} width={640} height={280} />
				</g>
				{/* 東（右）：倭の海から昇る日 */}
				<rect x={1020} y={700} width={900} height={380} fill="#0a1424" />
				{[...Array(8)].map((_, i) => (
					<path key={i} d={`M1020,${720 + i * 40} q 220 -10 450 0 t 450 0`} stroke="#ffcf8a" strokeWidth={2} fill="none" opacity={0.2} transform={`translate(${Math.sin(t / 20 + i) * 20} 0)`} />
				))}
				<circle cx={1500} cy={rise} r={90} fill="#ffe0a0" />
				<circle cx={1500} cy={rise} r={260} fill="#ffd080" opacity={0.22} />
				<rect x={958} y={0} width={4} height={1080} fill="#e2bb63" opacity={0.35} />
				<Txt x={420} y={300} size={84} color="#ffc08a" glow>
					日没する処
				</Txt>
				<Txt x={1500} y={300} size={84} color={GOLD_SOFT} glow>
					日出づる処
				</Txt>
				<Txt x={420} y={380} size={44} color="#d9c4a4">
					西・隋
				</Txt>
				<Txt x={1500} y={380} size={44} color="#d9c4a4">
					東・倭
				</Txt>
			</Frame>
		</AbsoluteFill>
	);
};

// ============================================================
// 秦氏の渡来と景教の伝来：どちらが先か（二本の矢印が時代の上を進む）
// ============================================================
export const ArrivalOrder: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.05, 0.4, easeIO);
	const b = ph(0.45, 0.8, easeIO);
	const x0 = 260;
	const x1 = 1660;
	const yr = (y: number) => x0 + ((y - 300) / (700 - 300)) * (x1 - x0);
	return (
		<Frame bg="ink" push={0.05} origin={[960, 540]}>
			<Stars t={t} n={40} h={200} />
			{/* 海を渡る秦氏の船（左から） */}
			<g opacity={a}>
				<path d={`M${x0},420 L${x0 + (yr(400) - x0) * a},420`} stroke="#7fd1a8" strokeWidth={18} strokeLinecap="round" />
				<g transform={`translate(${x0 + (yr(400) - x0) * a} 400) scale(0.35)`} fill="#7fd1a8">
					<path d="M-240,-30 L240,-30 L200,40 L-200,40 Z" />
					<rect x={-8} y={-330} width={16} height={300} />
					<path d="M8,-320 C120,-280 130,-120 8,-80 Z" />
				</g>
				<Txt x={x0} y={340} size={56} color="#bdf0d4" anchor="start">
					秦氏の祖が海を渡る（日本書紀・応神天皇の時代）
				</Txt>
			</g>
			{/* 景教が唐に伝わる（635年） */}
			<g opacity={b}>
				<path d={`M${x0},680 L${x0 + (yr(635) - x0) * b},680`} stroke="#ff9b5e" strokeWidth={18} strokeLinecap="round" />
				<g transform={`translate(${x0 + (yr(635) - x0) * b} 680)`}>
					<path d="M-30,-60 L30,-60 M0,-90 L0,40" stroke="#ff9b5e" strokeWidth={14} />
				</g>
				<Txt x={x0} y={600} size={56} color="#ffc8a0" anchor="start">
					景教が唐に伝わる（635年）
				</Txt>
			</g>
			<line x1={x0} y1={820} x2={x1} y2={820} stroke="#8e7a58" strokeWidth={4} />
			{[400, 500, 600, 700].map((y) => (
				<g key={y}>
					<line x1={yr(y)} y1={808} x2={yr(y)} y2={832} stroke="#8e7a58" strokeWidth={4} />
					<Txt x={yr(y)} y={870} size={36} color="#a8946c">
						{`${y}年`}
					</Txt>
				</g>
			))}
		</Frame>
	);
};

// ============================================================
// 蘇我氏と上宮王家のつながり：馬子の娘が山背大兄王の母。その一族を、馬子の孫・入鹿が滅ぼす
// ============================================================
export const SogaTree: React.FC = () => {
	const {t, ph} = useBeat();
	const s1 = ph(0.02, 0.15);
	const s2 = ph(0.15, 0.3);
	const s3 = ph(0.32, 0.5);
	const strike = ph(0.55, 0.7, easeIO);
	const fall = ph(0.78, 0.92);
	const Node: React.FC<{readonly x: number; readonly y: number; readonly name: string; readonly sub: string; readonly o: number; readonly color?: string; readonly dim?: number}> = ({x, y, name, sub, o, color = GOLD_SOFT, dim = 0}) => (
		<g opacity={o * (1 - dim * 0.6)}>
			<rect x={x - 190} y={y - 70} width={380} height={140} rx={12} fill="#120c06" stroke={color} strokeWidth={4} />
			<Txt x={x} y={y + 6} size={58} color={color}>
				{name}
			</Txt>
			<Txt x={x} y={y + 52} size={30} color="#cbb98f">
				{sub}
			</Txt>
		</g>
	);
	return (
		<Frame bg="hall" push={0.04} origin={[960, 480]}>
			<g transform="translate(0 70)">
			<Node x={960} y={160} name="蘇我馬子" sub="大臣" o={s1} />
			<path d="M960,230 L960,290 L520,290 L520,370 M960,290 L1400,290 L1400,370" stroke="#8e7a58" strokeWidth={5} fill="none" opacity={s2} />
			<Node x={520} y={440} name="刀自古郎女" sub="馬子の娘・太子の妃" o={s2} />
			<Node x={1400} y={440} name="蘇我蝦夷" sub="馬子の子" o={s2} />
			<path d="M520,510 L520,610 M1400,510 L1400,610" stroke="#8e7a58" strokeWidth={5} fill="none" opacity={s3} />
			<Node x={520} y={680} name="山背大兄王" sub="太子の子" o={s3} dim={fall} />
			<Node x={1400} y={680} name="蘇我入鹿" sub="馬子の孫" o={s3} color="#ff9b5e" />
			{/* 入鹿から山背大兄王へ：襲撃の矢 */}
			<path d={`M1200,680 L${1200 - 480 * strike},680`} stroke={SHU} strokeWidth={14} opacity={strike > 0 ? 1 : 0} />
			<path d={`M${710 + (1 - strike) * 480},650 L${690 + (1 - strike) * 480},680 L${710 + (1 - strike) * 480},710`} stroke={SHU} strokeWidth={14} fill="none" opacity={strike > 0.05 ? 1 : 0} />
			<Embers t={t} n={30} x0={300} x1={740} y0={800} amount={fall} color="#ff8a4a" />
			</g>
		</Frame>
	);
};

// ============================================================
// 未来記の予言：東の魚が四つの海を呑み、日が西に沈み、西の鳥が東の魚を食う
// ============================================================
export const ProphecyVerse: React.FC = () => {
	const {t, ph} = useBeat();
	const fish = ph(0.04, 0.3, easeIO);
	const sun = ph(0.34, 0.6, easeIO);
	const bird = ph(0.64, 0.92, easeIO);
	const fx = interpolate(fish, [0, 1], [1700, 960]);
	const fs = 0.6 + fish * 0.9;
	const bx = interpolate(bird, [0, 1], [200, 900]);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #0a0a1a 0%, #1a1430 55%, #081428 56%, #04080f 100%)', overflow: 'hidden'}}>
			<Frame bg="none" push={0.05} origin={[960, 540]}>
				<Stars t={t} n={80} h={500} />
				{/* 日が西に沈む */}
				<circle cx={interpolate(sun, [0, 1], [600, 240])} cy={interpolate(sun, [0, 1], [260, 600])} r={70} fill="#ff8a3a" opacity={1 - bird * 0.6} />
				<circle cx={interpolate(sun, [0, 1], [600, 240])} cy={interpolate(sun, [0, 1], [260, 600])} r={200} fill="#ff6a2a" opacity={0.15 * (1 - bird)} />
				{/* 海 */}
				{[...Array(10)].map((_, i) => (
					<path key={i} d={`M-200,${620 + i * 40} ${[...Array(12)].map(() => 'q 100 -14 200 0').join(' ')}`} stroke="#3a5a8a" strokeWidth={3} fill="none" opacity={0.4} transform={`translate(${(t * (1 + i * 0.1)) % 200} 0)`} />
				))}
				{/* 東の魚（大きくなって海を呑む） */}
				<g transform={`translate(${fx} ${640 + Math.sin(t / 8) * 10}) scale(${-fs * (1 - bird * 0.9)} ${fs * (1 - bird * 0.9)})`} opacity={1 - bird * 0.8}>
					<path d="M-200,0 C-120,-110 100,-110 160,0 C100,110 -120,110 -200,0 Z" fill="#2a4a7a" stroke="#8fb8ff" strokeWidth={6} />
					<path d="M160,0 L260,-80 L240,0 L260,80 Z" fill="#2a4a7a" stroke="#8fb8ff" strokeWidth={6} />
					<circle cx={-130} cy={-20} r={14} fill="#ff3a2a" />
				</g>
				{/* 西の鳥（舞い降りる） */}
				<g transform={`translate(${bx} ${interpolate(bird, [0, 1], [180, 560])}) scale(1.4)`} opacity={bird}>
					<path d={`M0,0 C-60,${-60 + Math.sin(t / 3) * 30} -140,${-50 + Math.sin(t / 3) * 30} -200,${-10 + Math.sin(t / 3) * 20} C-120,-10 -60,10 0,20 C60,10 120,-10 200,${-10 + Math.sin(t / 3) * 20} C140,${-50 + Math.sin(t / 3) * 30} 60,${-60 + Math.sin(t / 3) * 30} 0,0 Z`} fill="#f0e0c0" />
					<path d="M0,0 L40,20 L0,30 Z" fill="#e2bb63" />
				</g>
				<g opacity={fish * (1 - sun)}>
					<Txt x={1460} y={250} size={72} color="#bcd0ff" glow>
						東魚来たりて、四海を呑む
					</Txt>
				</g>
				<g opacity={sun * (1 - bird)}>
					<Txt x={960} y={250} size={72} color="#ffc08a" glow>
						日、西天に没すること三百七十余箇日
					</Txt>
				</g>
				<g opacity={bird}>
					<Txt x={1260} y={250} size={72} color={GOLD_SOFT} glow>
						西鳥来たりて、東魚を食らふ
					</Txt>
				</g>
			</Frame>
		</AbsoluteFill>
	);
};

// ============================================================
// 年の隔たり：切られた年から、焼けた年まで。木の幹が年ごとに伸びる
// ============================================================
export const GapYears: React.FC<{readonly from: number; readonly to: number; readonly label: string}> = ({from, to, label}) => {
	const {t, ph} = useBeat();
	const q = ph(0.05, 0.75, easeIO);
	const n = Math.round((to - from) * q);
	const x0 = 300;
	const x1 = 1620;
	return (
		<Frame bg="ember" push={0.05} origin={[960, 560]}>
			{/* 横たわる心柱：左端が切られた年、右端が火事の年 */}
			<rect x={x0} y={560} width={(x1 - x0) * q} height={110} rx={20} fill="#6a4420" stroke="#2a1a0a" strokeWidth={4} />
			{[...Array(Math.floor(30 * q))].map((_, i) => (
				<line key={i} x1={x0 + i * 44 + 20} y1={570} x2={x0 + i * 44 + 30} y2={660} stroke="#3a2410" strokeWidth={2} opacity={0.6} />
			))}
			<circle cx={x0} cy={615} r={60} fill="#c89a5a" stroke="#5a3a1a" strokeWidth={6} />
			{[...Array(6)].map((_, i) => (
				<circle key={i} cx={x0} cy={615} r={8 + i * 9} fill="none" stroke="#6a4420" strokeWidth={2} />
			))}
			<Txt x={x0} y={500} size={60} color="#efe2c4">
				{`${from}年`}
			</Txt>
			<Txt x={x0} y={790} size={40} color="#cbb98f">
				木が切られる
			</Txt>
			<g opacity={ph(0.7, 0.8)}>
				{[...Array(6)].map((_, i) => (
					<Flame key={i} x={x1 - 40 + (i - 2.5) * 40} y={560} s={0.6 + (i % 2) * 0.3} t={t} seed={i} />
				))}
				<Txt x={x1} y={500 - 120} size={60} color="#ffb07a">
					{`${to}年`}
				</Txt>
				<Txt x={x1} y={790} size={40} color="#ffc8a0">
					法隆寺が焼ける
				</Txt>
			</g>
			<Txt x={960} y={260} size={170} color={GOLD_SOFT} glow>
				{`${n}`}
				<tspan fontSize={80}> 年</tspan>
			</Txt>
			<Txt x={960} y={360} size={48} color="#efe2c4">
				{label}
			</Txt>
		</Frame>
	);
};
