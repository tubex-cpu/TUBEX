import type {Caption} from '@remotion/captions';
import {Audio, Video} from '@remotion/media';
import type React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {VerdictCard as VerdictCardData} from '../data/speakers';
import {colors, gothicFamily, minchoFamily} from '../theme';
import {BeatLength, useBeatLength} from './Cinema';

// 「7人目の裁判員」の演出部品（評議・最終評議・登場シーン）。
// 裁判員・傍聴人は、Remotionで描いたシルエット（画像生成・外部素材は使わない）。評議の場面にハビ判事は出さない。
//   JuryBench     … 夜の法廷の裁判員席（6人＋空いた7人目の席）と、後ろの傍聴席
//   Deliberation  … 評議1回分（話し手に合わせて裁判員を切り替え、最後に評決カード）
//   VerdictCard   … 評決カード（見出し・①②③・「あなたの評決は？」）
//   CourtCrowd    … 閉廷後の法廷（立ち上がってざわつく傍聴人）。最終評議の背景、問いを番号つきで出せる
//   CourtWithJury … 登場シーン用：扉が開くと判事席のハビ判事、カメラが引くと手前に裁判員席と傍聴席

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)} as const;
const easeInOut = {...clamp, easing: Easing.bezier(0.45, 0, 0.55, 1)} as const;

export type JurorId = 'A' | 'B';
const NUMS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

// 7つの席（左から1〜7）。7番目が空席＝画面の前のあなたの席
export const SEAT_X = [300, 520, 740, 960, 1180, 1400, 1620];
export const EMPTY_SEAT = 6;
// 裁判員Aと裁判員Bが座る席（0始まり）
// 発言する裁判員は動画を通して同じ二人（A＝3番席の男性・青山龍星、B＝4番席の女性・冥鳴ひまり）
export const JUROR_SEAT: Record<JurorId, number> = {A: 2, B: 3};
const JUROR_COLOR: Record<JurorId, string> = {A: colors.jurorA, B: colors.jurorB};

// 2色を混ぜる（#rrggbb）
const mix = (a: string, b: string, t: number) => {
	const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
	const [x, y] = [p(a), p(b)];
	return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`;
};

// ---------- シルエットの人物（胸から上。机の天板が原点、上がマイナス） ----------
type Hair = 'short' | 'bun' | 'long' | 'bob' | 'crop' | 'tail';
type Look = {readonly hair: Hair; readonly w: number; readonly h: number};
const LOOKS: Look[] = [
	{hair: 'short', w: 1.06, h: 1.02},
	{hair: 'bob', w: 0.94, h: 0.97},
	{hair: 'crop', w: 1.1, h: 1.04},
	{hair: 'long', w: 0.92, h: 0.98},
	{hair: 'tail', w: 0.96, h: 0.95},
	{hair: 'bun', w: 0.98, h: 1.0},
	{hair: 'short', w: 1.0, h: 1.0},
];

const HairShape: React.FC<{readonly hair: Hair}> = ({hair}) => {
	switch (hair) {
		case 'bun':
			return <circle cx={-6} cy={-268} r={21} />;
		case 'long':
			return <path d="M-50,-226 C-58,-170 -62,-150 -76,-118 L76,-118 C62,-150 58,-170 50,-226 Z" />;
		case 'bob':
			return <path d="M-55,-228 C-58,-186 -52,-170 -40,-166 L40,-166 C52,-170 58,-186 55,-228 C40,-250 -40,-250 -55,-228 Z" />;
		case 'crop':
			return <path d="M-47,-232 C-44,-268 -14,-272 0,-270 C20,-272 46,-266 47,-232 C30,-246 -30,-246 -47,-232 Z" />;
		case 'tail':
			return <path d="M30,-246 C70,-240 78,-200 64,-160 C58,-176 52,-196 40,-212 Z" />;
		default:
			return <path d="M-48,-226 C-46,-262 46,-262 48,-226 C30,-238 -30,-238 -48,-226 Z" />;
	}
};

type BustProps = {
	readonly look: Look;
	readonly headRot: number;
	readonly headDx: number;
	readonly headDy: number;
	readonly breathe: number;
	// 話しているときの手の上げ下げ（0〜1）
	readonly hand?: number;
};

// 体・頭・髪・手をひとまとまりの影として描く（塗りは呼び出し側の <g fill> で決める）
const Bust: React.FC<BustProps> = ({look, headRot, headDx, headDy, breathe, hand = 0}) => (
	<g transform={`scale(${look.w} ${look.h + breathe * 0.006})`}>
		<path d="M-110,60 C-110,-56 -98,-110 -48,-130 C-30,-137 -21,-142 -19,-160 L19,-160 C21,-142 30,-137 48,-130 C98,-110 110,-56 110,60 Z" />
		<g transform={`translate(${headDx} ${headDy}) rotate(${headRot} 0 -165)`}>
			<rect x={-17} y={-182} width={34} height={30} />
			<ellipse cx={0} cy={-214} rx={44} ry={50} />
			<HairShape hair={look.hair} />
		</g>
		{hand > 0.01 ? (
			<g transform={`translate(0 ${(1 - hand) * 70})`}>
				<path d="M70,-40 C88,-74 104,-100 118,-118 L140,-104 C124,-86 104,-58 92,-28 Z" />
				<ellipse cx={130} cy={-118} rx={20} ry={16} transform="rotate(-30 130 -118)" />
			</g>
		) : null}
	</g>
);

// 逆光のふち（ぼかした光）＋濃い影
const Lit: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly rim: string; readonly rimOpacity: number; readonly fill: string; readonly flip?: boolean; readonly key2?: number; readonly children: React.ReactNode}> = ({x, y, s, rim, rimOpacity, fill, flip, key2 = 0, children}) => (
	<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
		<g fill={rim} filter="url(#juryRim)" opacity={rimOpacity}>
			{children}
		</g>
		<g fill={fill}>{children}</g>
		{/* 話している人：上から暖かい光が当たったような濃淡 */}
		{key2 > 0 ? (
			<g fill="url(#juryLitBody)" opacity={key2}>
				{children}
			</g>
		) : null}
	</g>
);

const JuryDefs: React.FC = () => (
	<defs>
		<filter id="juryRim" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="6" />
		</filter>
		<filter id="jurySoft" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="22" />
		</filter>
		<linearGradient id="juryWall" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#0a0d18" />
			<stop offset="0.55" stopColor="#1a1420" />
			<stop offset="1" stopColor="#120c0a" />
		</linearGradient>
		<linearGradient id="juryWood" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#6b4227" />
			<stop offset="0.08" stopColor="#4a2b18" />
			<stop offset="1" stopColor="#1f120a" />
		</linearGradient>
		<linearGradient id="juryWindow" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#2a4c94" />
			<stop offset="1" stopColor="#0d1a3c" />
		</linearGradient>
		<linearGradient id="juryLitBody" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#4a3c34" />
			<stop offset="0.45" stopColor="#262330" />
			<stop offset="1" stopColor="#0c0e15" />
		</linearGradient>
		<linearGradient id="juryBeam" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#fff3d2" stopOpacity="0.55" />
			<stop offset="1" stopColor="#ffe3a0" stopOpacity="0.08" />
		</linearGradient>
		<radialGradient id="juryCandle">
			<stop offset="0" stopColor="#ffcf7a" stopOpacity="0.85" />
			<stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
		</radialGradient>
		<radialGradient id="juryKey">
			<stop offset="0" stopColor="#ffd28a" stopOpacity="0.55" />
			<stop offset="1" stopColor="#ffb050" stopOpacity="0" />
		</radialGradient>
	</defs>
);

// ---------- 部屋（壁・窓・燭台） ----------
const Room: React.FC<{readonly t: number; readonly dim?: number}> = ({t, dim = 0}) => {
	const flick = (k: number) => 0.75 + Math.sin(t / 3.3 + k) * 0.08 + Math.sin(t / 7.9 + k * 2) * 0.07;
	return (
		<g>
			<rect x={0} y={0} width={1920} height={1080} fill="url(#juryWall)" />
			{/* アーチ窓（月の光） */}
			{[250, 960, 1670].map((x, i) => (
				<g key={x}>
					<path d={`M${x - 120},460 L${x - 120},160 A120,120 0 0 1 ${x + 120},160 L${x + 120},460 Z`} fill="url(#juryWindow)" opacity={0.85} />
					<path d={`M${x},40 L${x},460 M${x - 120},250 L${x + 120},250 M${x - 120},360 L${x + 120},360`} stroke="#120d0c" strokeWidth={10} />
					<path d={`M${x - 120},460 L${x - 120},160 A120,120 0 0 1 ${x + 120},160 L${x + 120},460 Z`} fill="none" stroke="#3a2416" strokeWidth={18} />
					<ellipse cx={x} cy={250} rx={150} ry={220} fill="#3d63b8" opacity={0.12 + i * 0.01} filter="url(#jurySoft)" />
				</g>
			))}
			{/* 腰板 */}
			<rect x={0} y={470} width={1920} height={610} fill="#1d120b" />
			{Array.from({length: 13}).map((_, i) => (
				<rect key={i} x={i * 150 + 20} y={490} width={120} height={180} rx={6} fill="none" stroke="#2e1d12" strokeWidth={6} />
			))}
			<rect x={0} y={466} width={1920} height={10} fill="#6b4a26" opacity={0.7} />
			{/* 燭台 */}
			{[605, 1315].map((x, i) => (
				<g key={x}>
					<circle cx={x} cy={300} r={170} fill="url(#juryCandle)" opacity={flick(i) * 0.6} />
					<rect x={x - 4} y={300} width={8} height={70} fill="#8a6a2a" />
					<rect x={x - 22} y={366} width={44} height={8} rx={4} fill="#8a6a2a" />
					<ellipse cx={x} cy={292} rx={6} ry={13} fill="#ffe2a0" opacity={flick(i)} />
				</g>
			))}
			{dim ? <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={dim} /> : null}
		</g>
	);
};

// ---------- 傍聴席（小さな人影の列。手すりで下半身が隠れる） ----------
type Watcher = {x: number; look: Look; phase: number; dir: number};
const galleryRow = (seed: string, n: number, x0: number, x1: number): Watcher[] => {
	const out: Watcher[] = [];
	for (let i = 0; i < n; i++) {
		if (random(`${seed}-gap-${i}`) < 0.16) continue;
		out.push({
			x: x0 + ((x1 - x0) * (i + 0.5)) / n + (random(`${seed}-x-${i}`) - 0.5) * 40,
			look: LOOKS[Math.floor(random(`${seed}-l-${i}`) * LOOKS.length)],
			phase: random(`${seed}-p-${i}`) * 400,
			dir: random(`${seed}-d-${i}`) < 0.5 ? -1 : 1,
		});
	}
	return out;
};
const GALLERY = [
	{y: 600, s: 0.4, people: galleryRow('g3', 14, 80, 1840), rim: '#5571a8', fill: '#0b0d15', op: 0.55},
	{y: 668, s: 0.47, people: galleryRow('g2', 12, 60, 1860), rim: '#5f7cb4', fill: '#090b12', op: 0.6},
	{y: 742, s: 0.55, people: galleryRow('g1', 11, 40, 1880), rim: '#6a86bd', fill: '#07090f', op: 0.65},
];

// 首をかしげる・隣を見る、を周期的に（人ごとにずらす）
const idle = (t: number, phase: number, dir: number, period = 260) => {
	const p = ((t + phase) % period) / period;
	const look = interpolate(p, [0.55, 0.65, 0.85, 0.95], [0, 1, 1, 0], easeInOut);
	const tilt = Math.sin((t + phase) / 70) * 3;
	return {rot: tilt + look * 10 * dir, dx: look * 8 * dir};
};

const Gallery: React.FC<{readonly t: number; readonly stir?: number}> = ({t, stir = 0}) => (
	<g>
		{GALLERY.map((row, r) => (
			<g key={r}>
				{row.people.map((w, i) => {
					const m = idle(t, w.phase, w.dir, 220 + r * 30);
					const bob = Math.sin(t / 30 + w.phase) * 1.5 - stir * (20 + random(`st${r}${i}`) * 30);
					return (
						<Lit key={i} x={w.x} y={row.y + bob} s={row.s} rim={row.rim} rimOpacity={row.op} fill={row.fill}>
							<Bust look={w.look} headRot={m.rot} headDx={m.dx} headDy={0} breathe={Math.sin(t / 40 + w.phase)} />
						</Lit>
					);
				})}
				{/* 傍聴席の背もたれ（手すり） */}
				<rect x={0} y={row.y + 6} width={1920} height={14 + r * 4} fill="#2a1a10" />
				<rect x={0} y={row.y + 6} width={1920} height={3} fill="#7a5530" opacity={0.6} />
				<rect x={0} y={row.y + 20 + r * 4} width={1920} height={80} fill="#120b07" />
			</g>
		))}
	</g>
);

// ---------- 裁判員席 ----------
const Chair: React.FC<{readonly x: number; readonly y: number; readonly s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M-86,0 L-86,-260 C-86,-300 -60,-316 0,-320 C60,-316 86,-300 86,-260 L86,0 Z" fill="#3a1d12" />
		<path d="M-70,0 L-70,-248 C-70,-284 -48,-296 0,-298 C48,-296 70,-284 70,-248 L70,0 Z" fill="#4a1517" />
		<path d="M-70,-248 C-70,-284 -48,-296 0,-298 C48,-296 70,-284 70,-248" fill="none" stroke="#c9a04e" strokeWidth={3} strokeDasharray="2 12" opacity={0.6} />
		<circle cx={0} cy={-330} r={9} fill="#8a6a2a" />
	</g>
);

const DESK_Y = 800;

const Desk: React.FC<{readonly glowSeat?: number}> = ({glowSeat = 0}) => (
	<g>
		<rect x={0} y={DESK_Y - 12} width={1920} height={1080 - DESK_Y + 12} fill="url(#juryWood)" />
		<rect x={0} y={DESK_Y - 12} width={1920} height={6} fill="#c79a52" opacity={0.75} />
		<rect x={0} y={DESK_Y + 14} width={1920} height={3} fill="#000" opacity={0.4} />
		{SEAT_X.map((x, i) => (
			<g key={x}>
				<rect x={x - 100} y={DESK_Y + 60} width={200} height={220} rx={8} fill="none" stroke="#2b190e" strokeWidth={8} />
				{/* 席の番号札（7番が空席） */}
				<rect x={x - 32} y={DESK_Y + 8} width={64} height={32} rx={5} fill={i === EMPTY_SEAT ? mix('#8a6a2a', '#ffe9b0', glowSeat) : '#8a6a2a'} />
				<text x={x} y={DESK_Y + 33} textAnchor="middle" fontFamily={gothicFamily} fontWeight={900} fontSize={26} fill="#1b120a">
					{i + 1}
				</text>
			</g>
		))}
	</g>
);

// 空席を照らすスポットライト（上から落ちる光の柱と、漂うほこり）
const Spotlight: React.FC<{readonly x: number; readonly bottom: number; readonly on: number; readonly t: number; readonly w?: number}> = ({x, bottom, on, t, w = 1}) => {
	if (on <= 0.001) return null;
	return (
		<g opacity={on}>
			<path d={`M${x - 50 * w},0 L${x + 50 * w},0 L${x + 170 * w},${bottom} L${x - 170 * w},${bottom} Z`} fill="url(#juryBeam)" filter="url(#juryRim)" />
			<ellipse cx={x} cy={bottom - 120 * w} rx={210 * w} ry={170 * w} fill="url(#juryKey)" />
			{Array.from({length: 14}).map((_, i) => {
				const yy = ((random(`dy${i}`) * bottom + t * (0.4 + random(`ds${i}`) * 0.6)) % bottom) * 1;
				const spread = 50 * w + (yy / bottom) * 120 * w;
				return <circle key={i} cx={x + (random(`dx${i}`) - 0.5) * 2 * spread + Math.sin(t / 40 + i) * 8} cy={yy} r={1.6 + random(`dr${i}`) * 1.6} fill="#fff4d6" opacity={0.5} />;
			})}
		</g>
	);
};

// 名札「裁判員A」「裁判員B」
const NameTag: React.FC<{readonly x: number; readonly y: number; readonly who: JurorId; readonly on: number}> = ({x, y, who, on}) => (
	<g transform={`translate(${x} ${y + (1 - on) * 14})`} opacity={on}>
		<rect x={-108} y={-34} width={216} height={62} rx={10} fill={JUROR_COLOR[who]} />
		<rect x={-108} y={-34} width={216} height={62} rx={10} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
		<path d="M-12,28 L12,28 L0,44 Z" fill={JUROR_COLOR[who]} />
		<text x={0} y={11} textAnchor="middle" fontFamily={gothicFamily} fontWeight={900} fontSize={36} fill="#fff" letterSpacing={2}>
			{`裁判員${who}`}
		</text>
	</g>
);

// 裁判員の動き（呼吸・首かしげ・隣と顔を見合わせる・話す）
const jurorMotion = (t: number, seat: number, talkLit: number) => {
	// 隣どうし（0-1, 2-3, 4-5）で同じ周期に顔を見合わせる
	const pair = Math.floor(seat / 2);
	const dir = seat % 2 === 0 ? 1 : -1;
	const m = idle(t, pair * 97 + 40, dir, 300);
	const talk = talkLit > 0 ? Math.sin(t / 3.1) * 2.5 + Math.sin(t / 11) * 3 : 0;
	return {
		rot: m.rot * (1 - talkLit) + Math.sin(t / 17) * 4 * talkLit,
		dx: m.dx * (1 - talkLit),
		dy: talk * talkLit,
		breathe: Math.sin(t / 38 + seat * 1.3),
		hand: talkLit * interpolate(Math.sin(t / 14 + seat), [-1, 1], [0.35, 1]),
	};
};

const JurorRow: React.FC<{readonly t: number; readonly talking: JurorId | null; readonly lit: number; readonly baseY: number; readonly s: number; readonly highlight: number; readonly seats?: Record<JurorId, number>}> = ({t, talking, lit, baseY, s, highlight, seats = JUROR_SEAT}) => {
	const talkSeat = talking ? seats[talking] : -1;
	return (
		<g>
			{SEAT_X.map((x, i) => (
				<Chair key={x} x={x} y={baseY + 10} s={s} />
			))}
			<Spotlight x={SEAT_X[EMPTY_SEAT]} bottom={baseY + 10} on={highlight} t={t} w={s} />
			{SEAT_X.map((x, i) => {
				if (i === EMPTY_SEAT) return null;
				const l = i === talkSeat ? lit : 0;
				const m = jurorMotion(t, i, l);
				return (
					<g key={x}>
						{l > 0 ? <ellipse cx={x} cy={baseY - 200 * s} rx={230 * s} ry={260 * s} fill="url(#juryKey)" opacity={l} /> : null}
						<Lit x={x} y={baseY} s={s} rim={mix('#6d88bf', '#ffcf7a', l)} rimOpacity={0.75 + 0.25 * l} fill="#06080d" key2={l * 0.85} flip={i > 3}>
							<Bust look={LOOKS[i]} headRot={m.rot} headDx={m.dx} headDy={m.dy} breathe={m.breathe} hand={m.hand} />
						</Lit>
					</g>
				);
			})}
		</g>
	);
};

type BenchProps = {
	// 話している裁判員（明るくなり、頭と手が動き、名札が出る）
	readonly talking?: JurorId | null;
	// 話し始めのフレーム（ここから明るくなる。省略時はすぐ明るい）
	readonly talkingSince?: number;
	// 7人目の空席にスポットライトを当てる（true＝最初から／数値＝そのフレームから点灯）
	readonly highlightEmpty?: boolean | number;
	// 全体を暗くする（評決カードの下に敷くとき）
	readonly dim?: number;
	// 裁判員A・Bが座る席の番号（0〜5。評議ごとに変えて、毎回ちがう人が話すようにする）
	readonly seats?: Record<JurorId, number>;
};

// 夜の法廷の裁判員席：手前に6人の裁判員と空いた7人目の席、後ろに傍聴席。ゆっくりカメラが寄る
export const JuryBench: React.FC<BenchProps> = ({talking = null, talkingSince, highlightEmpty = false, dim = 0, seats = JUROR_SEAT}) => {
	const t = useCurrentFrame();
	const len = useBeatLength();
	const lit = talking ? (talkingSince === undefined ? 1 : interpolate(t - talkingSince, [0, 8], [0, 1], clamp)) : 0;
	const hl = highlightEmpty === false ? 0 : highlightEmpty === true ? 1 : interpolate(t - highlightEmpty, [0, 18], [0, 1], clamp);
	const zoom = interpolate(t, [0, Math.max(60, len)], [1, 1.06], clamp);
	const tagSeat = talking ? seats[talking] : -1;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#05070d'}}>
			<svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', scale: String(zoom), transformOrigin: '50% 62%'}}>
				<JuryDefs />
				<Room t={t} />
				<Gallery t={t} />
				{/* 傍聴席と裁判員席を分ける手すり */}
				<rect x={0} y={770} width={1920} height={16} fill="#5a3a22" />
				{Array.from({length: 40}).map((_, i) => (
					<rect key={i} x={i * 50 + 18} y={786} width={12} height={50} fill="#3a2414" />
				))}
				<JurorRow t={t} talking={talking} lit={lit} baseY={DESK_Y} s={1} highlight={hl} seats={seats} />
				<Desk glowSeat={hl} />
				{talking ? <NameTag x={SEAT_X[tagSeat]} y={404} who={talking} on={lit} /> : null}
				{dim ? <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={dim} /> : null}
			</svg>
		</AbsoluteFill>
	);
};

// ---------- 評決カード ----------
type CardProps = {
	// items[0]＝見出し、items[1..]＝選択肢（①②③…の番号は自動で付ける）
	readonly items: readonly string[];
	readonly ask?: string;
};

// 評決カード：画面いっぱいの暗い帯に、見出し→選択肢を順にポンと出し、最後に「あなたの評決は？」
export const VerdictCard: React.FC<CardProps> = ({items, ask = 'あなたの評決は？'}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const [head, ...rawOptions] = items;
	// 台本の選択肢に「① 」が付いていても、番号は二重に出さない
	const options = rawOptions.map((o) => o.replace(/^[①-⑨]\s*/, ''));
	const pop = (at: number) => spring({frame: frame - at, fps, config: {damping: 13, stiffness: 200, mass: 0.6}});
	const band = interpolate(frame, [0, 10], [0, 1], easeOut);
	const optSize = options.length >= 4 ? 58 : 64;
	const step = 7;
	const askAt = 14 + options.length * step + 8;
	const longest = Math.max(...options.map((o) => o.length));
	const optWidth = Math.min(1500, (longest + 2) * optSize);
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'rgba(0,0,0,0.5)', opacity: band}} />
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 120,
					bottom: 120,
					background: 'linear-gradient(90deg, rgba(4,6,14,0.55) 0%, rgba(4,6,14,0.93) 16%, rgba(4,6,14,0.95) 50%, rgba(4,6,14,0.93) 84%, rgba(4,6,14,0.55) 100%)',
					scale: `1 ${band}`,
				}}
			>
				{[0, 1].map((k) => (
					<div key={k} style={{position: 'absolute', left: '50%', translate: '-50% 0', [k ? 'bottom' : 'top']: 0, height: 3, width: `${70 * band}%`, background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`}} />
				))}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 120, bottom: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
				<div style={{opacity: pop(2), scale: String(interpolate(pop(2), [0, 1], [0.7, 1])), textAlign: 'center'}}>
					<div style={{fontFamily: gothicFamily, fontWeight: 900, fontSize: 36, color: colors.gold, letterSpacing: 14}}>評決</div>
					<div style={{fontFamily: minchoFamily, fontWeight: 800, fontSize: 80, lineHeight: 1.25, color: colors.goldSoft, textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>{head}</div>
				</div>
				<div style={{height: 2, width: interpolate(frame, [8, 22], [0, 900], easeOut), background: 'rgba(226,187,99,0.45)', margin: '6px 0 10px'}} />
				<div style={{display: 'flex', flexDirection: 'column', gap: optSize * 0.28, width: optWidth}}>
					{options.map((o, i) => {
						const p = pop(14 + i * step);
						return (
							<div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 24, opacity: Math.min(1, p * 1.3), translate: `${interpolate(p, [0, 1], [-40, 0])}px 0`}}>
								<span style={{fontFamily: minchoFamily, fontWeight: 800, fontSize: optSize * 1.05, color: colors.gold, lineHeight: 1.15}}>{NUMS[i]}</span>
								<span style={{fontFamily: minchoFamily, fontWeight: 800, fontSize: optSize, color: colors.text, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{o}</span>
							</div>
						);
					})}
				</div>
				<div
					style={{
						marginTop: 22,
						fontFamily: minchoFamily,
						fontWeight: 800,
						fontSize: 72,
						color: '#ff8a3d',
						textShadow: '0 0 24px rgba(255,120,40,0.35), 0 4px 16px rgba(0,0,0,0.8)',
						opacity: pop(askAt),
						scale: String(interpolate(pop(askAt), [0, 1], [1.5, 1])),
					}}
				>
					{ask}
				</div>
			</div>
			<Audio src={staticFile('sfx/stamp.mp3')} from={askAt} volume={0.35} />
		</AbsoluteFill>
	);
};

// ---------- 評議（1回分） ----------
type DeliberationProps = {
	// そのシーンの字幕（文ごと）と、文ごとの話し手（data/speakers.ts の captionSpeakers[シーンID]）
	readonly captions: Caption[];
	readonly speakers: readonly string[];
	// 評議にあたる文の番号の範囲（A・Bのセリフ）
	readonly from: number;
	readonly to: number;
	// 評決カード（data/speakers.ts の verdictCards[シーンID][n]）
	readonly card?: VerdictCardData;
	// 裁判員A・Bの席（評議ごとに変える）
	readonly seats?: Record<JurorId, number>;
};

const DeliberationInner: React.FC<DeliberationProps & {readonly start: number; readonly duration: number}> = ({captions, speakers, from, to, card, start, duration, seats}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ms = ((f + start) / fps) * 1000;
	let talking: JurorId | null = null;
	let since = 0;
	for (let i = from; i <= to; i++) {
		const c = captions[i];
		if (ms >= c.startMs - 60 && ms < c.endMs + 150 && (speakers[i] === 'A' || speakers[i] === 'B')) {
			talking = speakers[i] as JurorId;
			since = Math.round((c.startMs / 1000) * fps) - start - 2;
		}
	}
	const cardFrom = card ? Math.round((card.startMs / 1000) * fps) - start - 4 : duration;
	const dim = interpolate(f, [cardFrom, cardFrom + 10], [0, 0.35], clamp);
	const fade = interpolate(f, [0, 12, duration - 12, duration], [0, 1, 1, 0], clamp);
	return (
		<AbsoluteFill style={{opacity: fade}}>
			<JuryBench talking={f >= cardFrom ? null : talking} talkingSince={since} dim={dim} seats={seats} />
			{card ? (
				<Sequence from={cardFrom} layout="none">
					<VerdictCard items={card.items} />
				</Sequence>
			) : null}
		</AbsoluteFill>
	);
};

// 評議：裁判員席に切り替え、文ごとに話している裁判員を照らし、最後に評決カード。
// シーンの直下（Beatの外）に置く。表示はA・Bの最初の文の少し前から、カードの終わりまで
export const Deliberation: React.FC<DeliberationProps> = (props) => {
	const {fps} = useVideoConfig();
	const {captions, from, to, card} = props;
	const start = Math.max(0, Math.round((captions[from].startMs / 1000) * fps) - 8);
	const endMs = Math.max(captions[to].endMs, card?.endMs ?? 0) + 350;
	const duration = Math.max(1, Math.round((endMs / 1000) * fps) - start);
	return (
		<Sequence name="評議" from={start} durationInFrames={duration} premountFor={fps}>
			<BeatLength.Provider value={duration}>
				<DeliberationInner {...props} start={start} duration={duration} />
			</BeatLength.Provider>
		</Sequence>
	);
};

// ---------- 閉廷後の法廷（最終評議） ----------
type Standing = {x: number; y: number; s: number; look: Look; phase: number; dir: number; rise: number};
const CROWD: Standing[] = (() => {
	const rows = [
		{y: 700, s: 0.5, n: 15},
		{y: 820, s: 0.68, n: 12},
		{y: 980, s: 0.9, n: 9},
	];
	const out: Standing[] = [];
	rows.forEach((r, ri) => {
		for (let i = 0; i < r.n; i++) {
			if (random(`cg${ri}${i}`) < 0.12) continue;
			out.push({
				x: ((i + 0.5) / r.n) * 1920 + (random(`cx${ri}${i}`) - 0.5) * 70,
				y: r.y,
				s: r.s * (0.92 + random(`cs${ri}${i}`) * 0.16),
				look: LOOKS[Math.floor(random(`cl${ri}${i}`) * LOOKS.length)],
				phase: random(`cp${ri}${i}`) * 500,
				dir: random(`cd${ri}${i}`) < 0.5 ? -1 : 1,
				rise: ri * 6 + random(`cr${ri}${i}`) * 26,
			});
		}
	});
	return out;
})();

// ざわめきの吹き出し（文字は出さない。点が3つ）
const Murmur: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly on: number}> = ({x, y, s, on}) =>
	on <= 0.01 ? null : (
		<g transform={`translate(${x} ${y}) scale(${s * (0.8 + on * 0.2)})`} opacity={on * 0.85}>
			<path d="M-46,-30 Q-46,-56 -20,-56 L20,-56 Q46,-56 46,-30 L46,-14 Q46,10 20,10 L-4,10 L-22,28 L-18,10 L-20,10 Q-46,10 -46,-14 Z" fill="#f4ecdc" opacity={0.92} />
			{[-18, 0, 18].map((dx) => (
				<circle key={dx} cx={dx} cy={-23} r={5.5} fill="#2a2420" />
			))}
		</g>
	);

type CrowdProps = {
	// 残った問い（\n で2行まで）。渡すと、番号つきで1つずつ大きく出す
	readonly questions?: readonly string[];
	// 各問いを出すフレーム（省略時は場面の長さを等分）
	readonly at?: readonly number[];
	readonly label?: string;
};

// 閉廷後の法廷：判事席は空き、傍聴人が立ち上がってざわつく。最終評議の背景
export const CourtCrowd: React.FC<CrowdProps> = ({questions, at, label = '残された問い'}) => {
	const t = useCurrentFrame();
	const len = useBeatLength();
	const zoom = interpolate(t, [0, Math.max(60, len)], [1.05, 1], clamp);
	const starts = questions ? at ?? questions.map((_, i) => 20 + Math.round(((len - 40) / questions.length) * i)) : [];
	let qi = -1;
	starts.forEach((s, i) => {
		if (t >= s) qi = i;
	});
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#05070d'}}>
			<svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', scale: String(zoom), transformOrigin: '50% 40%'}}>
				<JuryDefs />
				<Room t={t} dim={0.25} />
				{/* 空になった判事席 */}
				<g>
					<Chair x={960} y={560} s={1.25} />
					<rect x={520} y={540} width={880} height={170} fill="url(#juryWood)" />
					<rect x={520} y={540} width={880} height={7} fill="#c79a52" opacity={0.8} />
					<circle cx={960} cy={612} r={34} fill="none" stroke="#c79a52" strokeWidth={5} opacity={0.7} />
					<rect x={1180} y={522} width={70} height={18} rx={4} fill="#5a3218" />
					<rect x={1210} y={500} width={20} height={26} rx={3} fill="#6b3d1e" />
					<ellipse cx={960} cy={420} rx={420} ry={260} fill="url(#juryKey)" opacity={0.35} />
				</g>
				{CROWD.map((p, i) => {
					const up = interpolate(t, [8 + p.rise, 38 + p.rise], [1, 0], easeOut);
					const m = idle(t, p.phase, p.dir, 150);
					const sway = Math.sin(t / 26 + p.phase) * 4;
					return (
						<g key={i} transform={`translate(${sway} ${up * 90 * p.s})`}>
							<Lit x={p.x} y={p.y} s={p.s} rim="#6c84b8" rimOpacity={0.6} fill="#06080d" flip={p.dir < 0}>
								<Bust look={p.look} headRot={m.rot * 1.5} headDx={m.dx * 1.4} headDy={0} breathe={Math.sin(t / 30 + p.phase)} hand={interpolate(Math.sin(t / 19 + p.phase), [0.4, 1], [0, 1], clamp)} />
								<path d="M-110,60 L-120,400 L120,400 L110,60 Z" />
							</Lit>
						</g>
					);
				})}
				{CROWD.filter((_, i) => i % 4 === 1).map((p, i) => {
					const cyc = (t + p.phase) % 110;
					const on = interpolate(cyc, [0, 8, 50, 60], [0, 1, 1, 0], clamp) * interpolate(t, [30, 50], [0, 1], clamp);
					return <Murmur key={i} x={p.x + 60 * p.s} y={p.y - 300 * p.s} s={p.s * 1.1} on={on} />;
				})}
			</svg>
			{questions && qi >= 0 ? <QuestionPanel key={qi} n={qi} label={label} text={questions[qi]} /> : null}
		</AbsoluteFill>
	);
};

// 問いを番号つきで大きく（画面幅の帯。字幕の上の高さに置く）
const QuestionPanel: React.FC<{readonly n: number; readonly label: string; readonly text: string}> = ({n, label, text}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const p = spring({frame, fps, config: {damping: 14, stiffness: 180, mass: 0.7}});
	const lines = text.split('\n');
	const longest = Math.max(...lines.map((l) => l.length));
	const size = Math.min(80, Math.floor(1560 / Math.max(10, longest)));
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center'}}>
			<div style={{position: 'absolute', inset: '-40px 0', background: 'linear-gradient(90deg, rgba(4,6,14,0) 0%, rgba(4,6,14,0.88) 15%, rgba(4,6,14,0.92) 50%, rgba(4,6,14,0.88) 85%, rgba(4,6,14,0) 100%)', scale: `1 ${interpolate(p, [0, 1], [0.3, 1])}`}} />
			<div style={{position: 'relative', textAlign: 'center', opacity: Math.min(1, p * 1.4), scale: String(interpolate(p, [0, 1], [0.85, 1]))}}>
				<div style={{fontFamily: gothicFamily, fontWeight: 900, fontSize: 36, color: colors.gold, letterSpacing: 10}}>
					{label}
					<span style={{fontFamily: minchoFamily, fontSize: 64, marginLeft: 18, verticalAlign: '-6px'}}>{NUMS[n]}</span>
				</div>
				{lines.map((l, i) => (
					<div key={i} style={{fontFamily: minchoFamily, fontWeight: 800, fontSize: size, lineHeight: 1.3, color: colors.text, whiteSpace: 'nowrap', textShadow: '0 4px 18px rgba(0,0,0,0.8)'}}>
						{l}
					</div>
				))}
			</div>
		</div>
	);
};

// ---------- 登場シーン：扉 → 判事席のハビ判事 → 引くと裁判員席と傍聴席 ----------
export const DoorLeaf: React.FC<{readonly side: 'left' | 'right'; readonly open: number}> = ({side, open}) => (
	<div
		style={{
			position: 'absolute',
			top: 0,
			bottom: 0,
			width: '50%',
			[side]: 0,
			transformOrigin: side === 'left' ? 'left center' : 'right center',
			transform: `perspective(2400px) rotateY(${(side === 'left' ? -1 : 1) * open * 100}deg)`,
			background: 'linear-gradient(90deg, #3b2214 0%, #5a3520 45%, #4a2b18 100%)',
			boxShadow: 'inset 0 0 120px rgba(0,0,0,0.7)',
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'center',
			gap: 60,
			padding: '0 90px',
		}}
	>
		{[0, 1].map((i) => (
			<div key={i} style={{height: 380, borderRadius: 10, border: '10px solid #2a170c', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.6), 0 0 0 4px #6e4428', background: 'linear-gradient(180deg, #5f3a22, #452815)'}} />
		))}
		<div style={{position: 'absolute', top: 500, [side === 'left' ? 'right' : 'left']: 40, width: 26, height: 140, borderRadius: 13, background: 'linear-gradient(90deg, #8a6a2a, #e2bb63, #8a6a2a)'}} />
	</div>
);

type EntranceProps = {
	// 扉を開く（0〜50フレームで開く）
	readonly door?: boolean;
	// カメラが引き始めるフレームと、引き終わるフレーム
	readonly pullBack?: readonly [number, number];
	// 7人目の空席にスポットライトを当てるフレーム（省略時は当てない）
	readonly highlightEmptyFrom?: number;
	// 判事席を承認済みの動く映像（habi-entrance.mp4）にする（省略時は一枚絵 court-listen）
	readonly video?: boolean;
};

// 登場シーン：法廷の木の扉が開くと、夜の法廷の判事席にハビ判事。カメラが引くと、
// 手前に裁判員席（6人と空いた7人目の席）と傍聴席が見える。7人目の席＝画面の前のあなた
export const CourtWithJury: React.FC<EntranceProps> = ({door = true, pullBack = [90, 170], highlightEmptyFrom, video = false}) => {
	const t = useCurrentFrame();
	const open = door ? interpolate(t, [8, 58], [0, 1], {...clamp, easing: Easing.bezier(0.45, 0, 0.2, 1)}) : 1;
	const p = interpolate(t, [pullBack[0], pullBack[1]], [0, 1], easeInOut);
	const s = interpolate(p, [0, 1], [1, 0.58]);
	const cy = interpolate(p, [0, 1], [540, 336]);
	const drift = interpolate(t, [0, 600], [1.0, 1.05], clamp);
	const hl = highlightEmptyFrom === undefined ? 0 : interpolate(t - highlightEmptyFrom, [0, 20], [0, 1], clamp);
	const feather = interpolate(p, [0, 0.5], [160, 50], clamp);
	const juryY = interpolate(p, [0.15, 1], [1400, 0], easeOut);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#05070d'}}>
			<svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', opacity: p}}>
				<JuryDefs />
				<Room t={t} />
			</svg>
			{/* 判事席（承認済みの絵）。引くと奥の判事席として小さくなる */}
			<div
				style={{
					position: 'absolute',
					left: 960 - 960 * s,
					top: cy - 540 * s,
					width: 1920 * s,
					height: 1080 * s,
					overflow: 'hidden',
					WebkitMaskImage: `radial-gradient(ellipse ${feather}% ${feather}% at 50% 50%, #000 66%, transparent 100%)`,
					maskImage: `radial-gradient(ellipse ${feather}% ${feather}% at 50% 50%, #000 66%, transparent 100%)`,
				}}
			>
				{video ? (
					<Video src={staticFile('habi/habi-entrance.mp4')} muted playbackRate={0.88} style={{width: '100%', height: '100%', objectFit: 'cover', scale: String(drift)}} />
				) : (
					<Img src={staticFile('habi/court-listen.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', scale: String(drift)}} />
				)}
			</div>
			<svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
				<JuryDefs />
				<g transform={`translate(0 ${juryY})`}>
					{/* 裁判員席（判事席の手前） */}
					<g transform="translate(0 20)">
						<JurorRow t={t} talking={null} lit={0} baseY={DESK_Y} s={0.75} highlight={hl} />
						<rect x={0} y={DESK_Y - 12} width={1920} height={160} fill="url(#juryWood)" />
						<rect x={0} y={DESK_Y - 12} width={1920} height={6} fill="#c79a52" opacity={0.75} />
						{SEAT_X.map((x, i) => (
							<g key={x}>
								<rect x={x - 32} y={DESK_Y + 8} width={64} height={32} rx={5} fill={i === EMPTY_SEAT ? mix('#8a6a2a', '#ffe9b0', hl) : '#8a6a2a'} />
								<text x={x} y={DESK_Y + 33} textAnchor="middle" fontFamily={gothicFamily} fontWeight={900} fontSize={26} fill="#1b120a">
									{i + 1}
								</text>
							</g>
						))}
					</g>
					{/* 手前の傍聴席（こちらに背を向けた人々） */}
					<rect x={0} y={960} width={1920} height={120} fill="#0b0706" />
					{[150, 420, 680, 960, 1240, 1500, 1770].map((x, i) => {
						const m = idle(t, i * 61, i % 2 ? 1 : -1, 240);
						return (
							<Lit key={x} x={x} y={1150 + (i % 2) * 24} s={0.82 + (i % 3) * 0.06} rim="#4d5f88" rimOpacity={0.55} fill="#040507" flip={i % 2 === 1}>
								<Bust look={LOOKS[(i + 2) % LOOKS.length]} headRot={m.rot} headDx={m.dx} headDy={0} breathe={Math.sin(t / 36 + i)} />
							</Lit>
						);
					})}
				</g>
			</svg>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)'}} />
			{door ? <AbsoluteFill style={{background: `rgba(0,0,0,${0.75 * (1 - open)})`}} /> : null}
			{door && open < 1 ? (
				<AbsoluteFill style={{opacity: interpolate(open, [0.85, 1], [1, 0], clamp)}}>
					<DoorLeaf side="left" open={open} />
					<DoorLeaf side="right" open={open} />
				</AbsoluteFill>
			) : null}
			{door ? <Audio src={staticFile('sfx/door.mp3')} from={4} volume={0.7} /> : null}
		</AbsoluteFill>
	);
};
