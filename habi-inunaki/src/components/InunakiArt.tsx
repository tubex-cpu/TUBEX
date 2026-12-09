import type React from 'react';
import {interpolate, random} from 'remotion';
import {clamp, Dust, Embers, Flame, Frame, GOLD, GOLD_SOFT, INK, Person, SHU, SHU_SOFT, Sil, Stars, Txt, useBeat} from './ShotokuArt';

// 犬鳴村・杉沢村判決：土地と歴史の情景（犬鳴の谷・峠・トンネル・ダム・藩の時代）
// ・ナレーションの文字を大きく出すのではなく、誰が・どこで・何をしたかを描く
// ・画面下の字幕（y>880）には文字を置かない

const r = (k: string) => random(k);

// ---------- 共通の背景 ----------

// 重なる山の稜線
const Ridges: React.FC<{readonly t: number; readonly tone?: 'night' | 'dusk' | 'snow' | 'day'; readonly seed?: string}> = ({t, tone = 'night', seed = 'a'}) => {
	const col = {
		night: ['#0d1626', '#0a1220', '#070c16'],
		dusk: ['#3a2a3a', '#241826', '#140c16'],
		snow: ['#c9d3e2', '#9fadc2', '#6c7d96'],
		day: ['#5c7a5a', '#3e5a40', '#26402a'],
	}[tone];
	return (
		<g>
			{col.map((c, k) => {
				const base = 420 + k * 110;
				let d = `M0,${base}`;
				for (let i = 0; i <= 16; i++) {
					const x = i * 120;
					const y = base - 60 - r(`rg-${seed}-${k}-${i}`) * 170 + Math.sin(t / 200 + i) * 2;
					d += ` L${x},${y}`;
				}
				d += ' L1920,1080 L0,1080 Z';
				return <path key={k} d={d} fill={c} />;
			})}
		</g>
	);
};

// 杉の木立（シルエット）
const Cedars: React.FC<{readonly n?: number; readonly y?: number; readonly seed?: string; readonly color?: string; readonly scale?: number}> = ({n = 14, y = 820, seed = 'c', color = '#04070d', scale = 1}) => (
	<g fill={color}>
		{new Array(n).fill(0).map((_, i) => {
			const x = (i + 0.5) * (1920 / n) + (r(`cd-${seed}-${i}`) - 0.5) * 80;
			const h = (260 + r(`cdh-${seed}-${i}`) * 220) * scale;
			const w = h * 0.24;
			return <path key={i} d={`M${x},${y - h} L${x + w},${y} L${x - w},${y} Z`} />;
		})}
	</g>
);

const Fog: React.FC<{readonly t: number; readonly y?: number; readonly o?: number}> = ({t, y = 720, o = 0.35}) => (
	<g opacity={o}>
		{[0, 1, 2].map((k) => (
			<ellipse key={k} cx={((t * (0.6 + k * 0.3) + k * 700) % 2600) - 340} cy={y + k * 40} rx={700} ry={70} fill="#9fb0c8" filter="url(#sa-soft)" />
		))}
	</g>
);

// ---------- 旧犬鳴トンネル ----------
// state：open（素掘りの口が開いている）、blocked（ブロックでふさがれた）、fenced（鉄の柵とバリケード）
// extra：bus（1950年の国鉄バス）、kimodameshi（懐中電灯の若者）、police（パトカーの赤い光）、stickers（柵のステッカー）、ghost（噂の白い影）
export const OldTunnel: React.FC<{
	readonly state?: 'open' | 'blocked' | 'fenced';
	readonly extra?: 'none' | 'bus' | 'kimodameshi' | 'police' | 'stickers' | 'ghost' | 'opening';
	readonly cam?: 'push' | 'pull' | 'pan';
}> = ({state = 'open', extra = 'none', cam = 'push'}) => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.6);
	const blink = Math.sin(t / 4) > 0 ? 1 : 0.25;
	const cx = 960;
	const by = 830;
	return (
		<Frame bg="night" push={cam === 'pull' ? -0.06 : cam === 'push' ? 0.08 : 0.02} pan={cam === 'pan' ? 120 : 0} origin={[cx, 600]}>
			<Stars t={t} n={50} h={300} />
			<Ridges t={t} seed="tn" />
			{/* 山肌 */}
			<path d="M0,260 C400,180 700,240 960,200 C1260,160 1500,220 1920,180 L1920,1080 L0,1080 Z" fill="#141a22" />
			<path d="M0,330 C500,280 760,330 960,300 C1240,270 1560,320 1920,290 L1920,1080 L0,1080 Z" fill="#1b222c" opacity={0.8} />
			{/* 坑門（石積みのアーチ） */}
			<path d={`M${cx - 330},${by} L${cx - 330},${by - 300} Q${cx},${by - 560} ${cx + 330},${by - 300} L${cx + 330},${by} Z`} fill="#3a3b3a" />
			{new Array(9).fill(0).map((_, i) => {
				const ang = Math.PI * (i / 8);
				return <line key={i} x1={cx - Math.cos(ang) * 250} y1={by - 300 - Math.sin(ang) * 190} x2={cx - Math.cos(ang) * 330} y2={by - 300 - Math.sin(ang) * 260} stroke="#262726" strokeWidth={5} />;
			})}
			{/* 中の闇 */}
			<path d={`M${cx - 250},${by} L${cx - 250},${by - 300} Q${cx},${by - 490} ${cx + 250},${by - 300} L${cx + 250},${by} Z`} fill="#010203" />
			{state === 'open' && extra !== 'bus' ? <ellipse cx={cx} cy={by - 160} rx={40} ry={30} fill="#9fb4c8" opacity={0.18 + 0.1 * Math.sin(t / 30)} filter="url(#sa-blur3)" /> : null}
			{state !== 'open' ? (
				<g opacity={state === 'blocked' && extra === 'none' ? a : 1}>
					{new Array(8).fill(0).map((_, row) =>
						new Array(10).fill(0).map((__, col) => {
							const x = cx - 250 + col * 50 + (row % 2 ? 25 : 0);
							const y = by - 40 - row * 40;
							const inside = Math.abs(x + 25 - cx) < 250 - (row > 5 ? (row - 5) * 40 : 0);
							return inside ? <rect key={`${row}-${col}`} x={x} y={y} width={48} height={38} fill={row % 2 ? '#8d8f8c' : '#9a9c98'} stroke="#55574f" strokeWidth={2} /> : null;
						}),
					)}
				</g>
			) : null}
			{/* 道 */}
			<path d={`M${cx - 250},${by} L${cx + 250},${by} L1500,1080 L420,1080 Z`} fill="#20242a" />
			{state === 'fenced' ? (
				<g>
					{/* 鉄の柵 */}
					<rect x={cx - 480} y={by - 10} width={960} height={14} fill="#5d6166" />
					<rect x={cx - 480} y={by - 190} width={960} height={10} fill="#6d7176" />
					{new Array(25).fill(0).map((_, i) => (
						<rect key={i} x={cx - 480 + i * 40} y={by - 200} width={8} height={200} fill="#4d5156" />
					))}
					{/* バリケード */}
					<g transform={`translate(${cx - 380} ${by + 70})`}>
						<rect x={0} y={-80} width={300} height={40} fill="#e7c23a" />
						{[0, 1, 2, 3, 4].map((i) => (
							<path key={i} d={`M${i * 60 + 10},-80 l30,0 l-20,40 l-30,0 Z`} fill="#141414" />
						))}
						<rect x={20} y={-40} width={12} height={60} fill="#777" />
						<rect x={268} y={-40} width={12} height={60} fill="#777" />
					</g>
					<g transform={`translate(${cx + 90} ${by + 90})`}>
						<rect x={0} y={-80} width={300} height={40} fill="#e7c23a" />
						{[0, 1, 2, 3, 4].map((i) => (
							<path key={i} d={`M${i * 60 + 10},-80 l30,0 l-20,40 l-30,0 Z`} fill="#141414" />
						))}
						<rect x={20} y={-40} width={12} height={60} fill="#777" />
						<rect x={268} y={-40} width={12} height={60} fill="#777" />
					</g>
				</g>
			) : null}
			{extra === 'stickers'
				? new Array(26).fill(0).map((_, i) => (
						<rect
							key={i}
							x={cx - 470 + r(`st-x${i}`) * 920}
							y={by - 180 + r(`st-y${i}`) * 160}
							width={24 + r(`st-w${i}`) * 26}
							height={16 + r(`st-h${i}`) * 18}
							fill={['#e9e2d0', '#e24a3a', '#3a8de2', '#f2d24a', '#46c27a'][i % 5]}
							opacity={interpolate(a, [i / 26, i / 26 + 0.05], [0, 0.95], clamp)}
							transform={`rotate(${(r(`st-r${i}`) - 0.5) * 30} ${cx} ${by})`}
						/>
					))
				: null}
			{extra === 'bus' ? (
				<g transform={`translate(${interpolate(a, [0, 1], [1700, cx + 40])} ${by + 30})`}>
					<rect x={-220} y={-170} width={440} height={150} rx={18} fill="#c7b48a" />
					<rect x={-220} y={-110} width={440} height={24} fill="#7a2a1c" />
					{[0, 1, 2, 3, 4].map((i) => (
						<rect key={i} x={-200 + i * 84} y={-158} width={66} height={42} rx={4} fill="#ffd98a" opacity={0.85} />
					))}
					<circle cx={-140} cy={-18} r={30} fill="#111" />
					<circle cx={140} cy={-18} r={30} fill="#111" />
					<circle cx={-214} cy={-60} r={12} fill="#fff4c0" filter="url(#sa-glow)" />
				</g>
			) : null}
			{extra === 'kimodameshi' || extra === 'ghost'
				? [0, 1, 2].map((i) => {
						const x = cx - 360 + i * 300 + Math.sin(t / 30 + i) * 10;
						const beam = -0.35 + i * 0.3 + Math.sin(t / 22 + i) * 0.1;
						return (
							<g key={i}>
								<path d={`M${x},${by + 40} L${cx + Math.sin(beam) * 900},${by - 260} L${cx + Math.sin(beam) * 900 + 140},${by - 160} Z`} fill="#fff6c8" opacity={0.18} filter="url(#sa-blur3)" />
								<Sil x={x} y={by + 170} s={0.42} rim="#cfe0ff" flip={i === 2}>
									<Person t={t} k={i} />
								</Sil>
							</g>
						);
					})
				: null}
			{extra === 'ghost' ? (
				<g opacity={0.25 + 0.2 * Math.sin(t / 9)}>
					<ellipse cx={cx + 40} cy={by - 160} rx={60} ry={150} fill="#e8f0ff" filter="url(#sa-soft)" />
				</g>
			) : null}
			{extra === 'police' ? (
				<g>
					<rect x={0} y={0} width={1920} height={1080} fill={blink > 0.5 ? '#ff2a2a' : '#2a4aff'} opacity={0.12} />
					<g transform={`translate(${interpolate(a, [0, 1], [1900, 1380])} ${by + 170})`}>
						<rect x={-200} y={-120} width={400} height={90} rx={16} fill="#f2f2f2" />
						<rect x={-200} y={-80} width={400} height={50} fill="#111" />
						<path d="M-120,-120 L-80,-180 L90,-180 L130,-120 Z" fill="#f2f2f2" />
						<rect x={-30} y={-198} width={60} height={18} rx={6} fill={blink > 0.5 ? '#ff3030' : '#801818'} filter="url(#sa-glow)" />
						<circle cx={-120} cy={-26} r={30} fill="#111" />
						<circle cx={120} cy={-26} r={30} fill="#111" />
					</g>
				</g>
			) : null}
			{extra === 'opening' ? (
				<g opacity={a}>
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<Sil key={i} x={cx - 380 + i * 150} y={by + 150} s={0.36} rim={GOLD_SOFT} flip={i % 2 === 1}>
							<Person t={t} k={i} />
						</Sil>
					))}
					{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
						<path key={i} d={`M${cx - 300 + i * 80},${by - 330} l0,-60`} stroke={['#e24a3a', '#f2f2f2'][i % 2]} strokeWidth={22} />
					))}
				</g>
			) : null}
			<Fog t={t} y={by - 40} o={0.22} />
		</Frame>
	);
};

// 古い峠道と、下を抜ける新しいトンネル（1975年）
export const TwinTunnels: React.FC = () => {
	const {t, ph} = useBeat();
	const dark = ph(0.4, 0.9);
	return (
		<Frame bg="night" push={0.05} origin={[960, 520]}>
			<Stars t={t} n={60} h={260} />
			<Ridges t={t} seed="tw" />
			<path d="M0,240 C500,170 1300,200 1920,150 L1920,1080 L0,1080 Z" fill="#161c24" />
			{/* 上の古い道とトンネル */}
			<path d="M0,420 C300,380 520,330 700,330 L760,330" stroke="#3a3f46" strokeWidth={26} fill="none" opacity={1 - dark * 0.7} />
			<path d="M700,330 L700,250 Q760,190 820,250 L820,330 Z" fill="#050608" stroke="#4a4c4a" strokeWidth={8} />
			<circle cx={760} cy={300} r={60} fill="#000" opacity={dark * 0.6} filter="url(#sa-soft)" />
			{/* 下の新しいトンネル */}
			<path d="M0,900 L1920,900 L1920,1080 L0,1080 Z" fill="#23272d" />
			<path d="M860,900 L860,700 Q960,600 1060,700 L1060,900 Z" fill="#0b0d10" stroke="#9aa0a6" strokeWidth={10} />
			{new Array(7).fill(0).map((_, i) => {
				const x = ((t * 9 + i * 320) % 2300) - 200;
				const inTunnel = Math.abs(x - 960) < 90;
				return (
					<g key={i} opacity={inTunnel ? 0.15 : 1}>
						<rect x={x - 60} y={850} width={120} height={40} rx={10} fill="#3a4250" />
						<circle cx={x + 58} cy={866} r={10} fill="#fff6c8" filter="url(#sa-glow)" />
						<path d={`M${x + 60},866 L${x + 360},840 L${x + 360},900 Z`} fill="#fff6c8" opacity={0.15} />
					</g>
				);
			})}
			{new Array(8).fill(0).map((_, i) => (
				<circle key={i} cx={880 + i * 22} cy={712} r={4} fill="#ffcf7a" opacity={0.9} />
			))}
			<Txt x={760} y={170} size={56} color={GOLD_SOFT} opacity={1 - dark * 0.6} glow>
				1949
			</Txt>
			<Txt x={1260} y={660} size={56} color={GOLD_SOFT} glow>
				1975
			</Txt>
		</Frame>
	);
};

// 言い伝えの立て札（文字は板に書かれたもの）。rumor：にじんで「？」
export const LegendSign: React.FC<{readonly text: string; readonly rumor?: boolean}> = ({text, rumor = false}) => {
	const {t, ph} = useBeat();
	const a = ph(0.05, 0.5);
	const lines = text.split('／');
	return (
		<Frame bg="night" push={0.1} origin={[960, 520]}>
			<Ridges t={t} seed="sg" />
			<Cedars n={18} y={900} seed="sg" />
			<path d="M700,1080 C860,900 1020,860 1100,820 C1180,860 1260,960 1300,1080 Z" fill="#2a2620" />
			<g transform="translate(960 560)">
				<rect x={-16} y={60} width={32} height={340} fill="#3a2a1a" />
				<g transform={`rotate(${-3 + Math.sin(t / 40) * 0.6})`}>
					<rect x={-300} y={-200} width={600} height={300} fill="#8a7458" stroke="#3a2a1a" strokeWidth={10} />
					{[0, 1, 2, 3].map((i) => (
						<line key={i} x1={-300} y1={-140 + i * 70} x2={300} y2={-136 + i * 70} stroke="#6a563e" strokeWidth={3} />
					))}
					<g opacity={a} filter={rumor ? 'url(#sa-blur3)' : undefined}>
						{lines.map((l, i) => (
							<text key={i} x={0} y={-90 + i * 90 + (lines.length === 1 ? 40 : 0)} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={lines.length > 2 ? 62 : 72} fill="#1a0c06">
								{l}
							</text>
						))}
					</g>
				</g>
			</g>
			{rumor ? (
				<Txt x={1460} y={360} size={220} color={SHU_SOFT} opacity={ph(0.4, 0.8)} glow>
					？
				</Txt>
			) : null}
			<Fog t={t} y={820} o={0.3} />
		</Frame>
	);
};

// 住民が立てた警告看板（何枚も）。removed：撤去されて柱だけ
export const WarningSigns: React.FC<{readonly removed?: boolean}> = ({removed = false}) => {
	const {t, ph} = useBeat();
	const signs = ['監視カメラ作動中', '警察に通報します', '立入禁止', 'これより先 私有地'];
	return (
		<Frame bg="night" push={0.06} origin={[960, 560]}>
			<Ridges t={t} seed="ws" />
			<Cedars n={16} y={880} seed="ws" />
			<path d="M0,900 C600,840 1300,860 1920,820 L1920,1080 L0,1080 Z" fill="#1c1a16" />
			{signs.map((s, i) => {
				const x = 300 + i * 440;
				const y = 560 + (i % 2) * 60;
				const o = ph(0.05 + i * 0.12, 0.2 + i * 0.12);
				const gone = removed ? ph(0.3 + i * 0.1, 0.45 + i * 0.1) : 0;
				return (
					<g key={i} transform={`translate(${x} ${y})`}>
						<rect x={-10} y={40} width={20} height={300} fill="#5a5a5a" />
						<g opacity={o * (1 - gone)} transform={`translate(0 ${gone * 120}) rotate(${gone * 30})`}>
							<rect x={-170} y={-110} width={340} height={160} fill={i === 2 ? '#e9e5da' : '#f2e46a'} stroke="#222" strokeWidth={6} />
							<text x={0} y={-10} textAnchor="middle" fontFamily="Zen Kaku Gothic New" fontWeight={900} fontSize={s.length > 6 ? 36 : 46} fill={i === 2 ? SHU : '#111'}>
								{s}
							</text>
						</g>
					</g>
				);
			})}
			{removed ? (
				<Txt x={960} y={220} size={80} color={GOLD_SOFT} opacity={ph(0.75, 0.95)} glow>
					1996
				</Txt>
			) : null}
		</Frame>
	);
};

// ---------- 犬鳴の谷 ----------
// era：edo（足軽の村）、meiji（学校）、showa（電柱・40戸）、empty（人が去った谷）、flood（水がたまる）、lake（いまのダム湖）
export const Valley: React.FC<{readonly era: 'edo' | 'meiji' | 'showa' | 'empty' | 'flood' | 'lake'; readonly houses?: number}> = ({era, houses = 24}) => {
	const {t, ph} = useBeat();
	const water = era === 'flood' ? ph(0.1, 0.95, (q) => q) : era === 'lake' ? 1 : 0;
	const night = era === 'empty' || era === 'flood';
	const tone = era === 'lake' ? 'day' : night ? 'night' : era === 'edo' ? 'dusk' : 'day';
	const waterY = interpolate(water, [0, 1], [980, 600]);
	return (
		<Frame bg={night ? 'moon' : 'none'} push={0.05} pan={era === 'lake' ? 80 : 0} origin={[960, 600]}>
			{!night ? <rect x={0} y={0} width={1920} height={1080} fill={era === 'lake' ? '#8fb0c8' : era === 'edo' ? '#a87a5a' : '#9db6c6'} /> : null}
			<Ridges t={t} tone={tone} seed="va" />
			{/* 谷の両斜面 */}
			<path d="M0,380 C300,420 640,700 960,860 C1280,700 1620,420 1920,380 L1920,1080 L0,1080 Z" fill={night ? '#0e1620' : '#3c5236'} />
			<path d="M0,520 C360,560 700,780 960,900 C1220,780 1560,560 1920,520 L1920,1080 L0,1080 Z" fill={night ? '#0b121a' : '#334a2e'} opacity={0.9} />
			{/* 川 */}
			<path d="M960,1080 C930,980 990,920 960,860" stroke="#6a8aa8" strokeWidth={18} fill="none" opacity={water > 0.2 ? 0 : 0.8} />
			{/* 家 */}
			{new Array(houses).fill(0).map((_, i) => {
				const side = i % 2 ? 1 : -1;
				const k = Math.floor(i / 2);
				const x = 960 + side * (120 + k * 62 + r(`vh${i}`) * 30);
				const y = 860 - Math.abs(x - 960) * 0.62 + r(`vy${i}`) * 26;
				const gone = era === 'empty' || era === 'flood' || era === 'lake';
				const sub = y > waterY;
				if (era === 'lake') return null;
				return (
					<g key={i} transform={`translate(${x} ${y}) scale(${0.8 + r(`vs${i}`) * 0.3})`} opacity={sub ? 0.25 : 1}>
						<path d="M-34,0 L-34,-30 L0,-58 L34,-30 L34,0 Z" fill={gone ? '#1e242a' : '#2a2018'} />
						<path d={era === 'showa' ? 'M-42,-28 L0,-62 L42,-28 Z' : 'M-46,-26 L0,-70 L46,-26 Z'} fill={era === 'showa' ? '#4a4e58' : '#6a5a3a'} />
						{!gone ? <rect x={-10} y={-22} width={20} height={16} fill="#ffcf7a" opacity={0.6 + 0.3 * Math.sin(t / 20 + i)} /> : null}
						{era === 'edo' && i % 3 === 0 ? <path d={`M0,-70 C${-10 + Math.sin(t / 15 + i) * 8},-110 ${10 + Math.sin(t / 12 + i) * 8},-150 0,-190`} stroke="#d8d0c4" strokeWidth={6} fill="none" opacity={0.35} /> : null}
					</g>
				);
			})}
			{era === 'meiji' ? (
				<g transform="translate(700 720)">
					<rect x={-120} y={-80} width={240} height={80} fill="#c9b99a" />
					<path d="M-140,-80 L0,-130 L140,-80 Z" fill="#5a4a3a" />
					{[0, 1, 2, 3].map((i) => (
						<rect key={i} x={-100 + i * 56} y={-62} width={36} height={30} fill="#7a8a9a" />
					))}
				</g>
			) : null}
			{era === 'showa'
				? [0, 1, 2, 3, 4].map((i) => (
						<g key={i}>
							<line x1={420 + i * 280} y1={760 - (i === 2 ? 0 : 60)} x2={420 + i * 280} y2={600 - (i === 2 ? 0 : 60)} stroke="#2a2a2a" strokeWidth={8} />
							<line x1={400 + i * 280} y1={620 - (i === 2 ? 0 : 60)} x2={440 + i * 280} y2={620 - (i === 2 ? 0 : 60)} stroke="#2a2a2a" strokeWidth={6} />
						</g>
					))
				: null}
			{/* 水 */}
			{water > 0 ? (
				<g>
					<rect x={0} y={waterY} width={1920} height={1080 - waterY} fill={era === 'lake' ? '#3f6f8a' : '#203a52'} opacity={0.92} />
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<line key={i} x1={((t * 2 + i * 340) % 2200) - 200} y1={waterY + 30 + i * 40} x2={((t * 2 + i * 340) % 2200) - 60} y2={waterY + 30 + i * 40} stroke="#cfe4f2" strokeWidth={3} opacity={0.3} />
					))}
				</g>
			) : null}
			{era === 'lake' ? (
				<g>
					<rect x={1500} y={560} width={420} height={70} fill="#b9bdbf" />
					<rect x={1500} y={630} width={420} height={450} fill="#9a9ea0" />
				</g>
			) : null}
			{night ? <Stars t={t} n={70} h={300} /> : null}
		</Frame>
	);
};

// 家のアイコンで数を見せる（groups：[{n, color, label}]）
export const HouseCount: React.FC<{readonly groups: ReadonlyArray<{readonly n: number; readonly color: string; readonly label: string; readonly icon?: 'house' | 'shrine' | 'hall' | 'school'}>; readonly title?: string; readonly cols?: number}> = ({
	groups,
	title,
	cols = 10,
}) => {
	const {t, ph} = useBeat();
	const total = groups.reduce((a, g) => a + g.n, 0);
	const shown = ph(0.05, 0.6, (q) => q) * total;
	let idx = 0;
	const icon = (kind: string | undefined, c: string) => {
		switch (kind) {
			case 'shrine':
				return (
					<g fill={c}>
						<rect x={-34} y={-62} width={68} height={10} />
						<rect x={-40} y={-74} width={80} height={10} />
						<rect x={-26} y={-60} width={10} height={60} />
						<rect x={16} y={-60} width={10} height={60} />
					</g>
				);
			case 'school':
				return (
					<g fill={c}>
						<rect x={-40} y={-40} width={80} height={40} />
						<path d="M-46,-40 L0,-66 L46,-40 Z" />
						<rect x={-6} y={-84} width={12} height={20} />
					</g>
				);
			case 'hall':
				return (
					<g fill={c}>
						<rect x={-38} y={-44} width={76} height={44} />
						<path d="M-48,-44 L0,-74 L48,-44 Z" />
					</g>
				);
			default:
				return (
					<g fill={c}>
						<path d="M-30,0 L-30,-34 L0,-60 L30,-34 L30,0 Z" />
					</g>
				);
		}
	};
	const rows = Math.ceil(total / cols);
	const gx = 1400 / cols;
	const gy = Math.min(120, 520 / rows);
	return (
		<Frame bg="ink" push={0.04}>
			<Dust t={t} n={24} />
			{title ? (
				<Txt x={960} y={230} size={64} color={GOLD_SOFT} glow>
					{title}
				</Txt>
			) : null}
			{groups.map((g, gi) =>
				new Array(g.n).fill(0).map((_, k) => {
					const i = idx++;
					const x = 260 + gx / 2 + (i % cols) * gx;
					const y = 300 + gy + Math.floor(i / cols) * gy;
					const o = interpolate(shown - i, [0, 1], [0, 1], clamp);
					return (
						<g key={`${gi}-${k}`} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * o})`} opacity={o}>
							{icon(g.icon, g.color)}
						</g>
					);
				}),
			)}
			{groups.map((g, gi) => (
				<g key={gi} opacity={ph(0.55 + gi * 0.08, 0.7 + gi * 0.08)}>
					<rect x={260 + gi * (1400 / groups.length) + 20} y={790} width={36} height={36} fill={g.color} />
					<Txt x={260 + gi * (1400 / groups.length) + 70} y={822} size={40} anchor="start" gothic>
						{`${g.label} ${g.n}`}
					</Txt>
				</g>
			))}
		</Frame>
	);
};

// 「犬鳴」の名の由来：wolf（滝の下で鳴く狼）、hunter（猟師の犬と化け物）、inaki（稲置の境の石）、dialect（犬＝いん）
export const NameOrigin: React.FC<{readonly kind: 'wolf' | 'hunter' | 'inaki' | 'dialect'}> = ({kind}) => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.5);
	if (kind === 'wolf' || kind === 'hunter') {
		return (
			<Frame bg="moon" push={0.07} origin={[960, 560]}>
				<Stars t={t} n={80} h={360} />
				<circle cx={1500} cy={200} r={80} fill="#f4f0dc" opacity={0.9} filter="url(#sa-glow)" />
				<Ridges t={t} seed="no" />
				{kind === 'wolf' ? (
					<g>
						{/* 崖と滝 */}
						<path d="M700,200 L1100,200 L1120,900 L680,900 Z" fill="#141a22" />
						<rect x={860} y={200} width={80} height={700} fill="#c9dcef" opacity={0.6} />
						{new Array(10).fill(0).map((_, i) => (
							<line key={i} x1={870 + i * 7} y1={200 + ((t * 12 + i * 70) % 700)} x2={870 + i * 7} y2={240 + ((t * 12 + i * 70) % 700)} stroke="#fff" strokeWidth={3} opacity={0.6} />
						))}
						<ellipse cx={900} cy={900} rx={260} ry={40} fill="#d9e8f6" opacity={0.4} filter="url(#sa-blur3)" />
						{/* 狼 */}
						<g transform={`translate(1240 900) scale(${1.1})`} opacity={0.4 + a * 0.6}>
							<path d="M-120,0 L-110,-60 C-130,-90 -100,-120 -60,-110 L40,-110 C70,-130 90,-150 100,-190 L110,-160 L130,-196 L132,-150 C150,-140 160,-120 150,-110 L120,-100 L90,-60 L80,0 L66,0 L70,-50 L-60,-60 L-80,0 L-94,0 L-90,-56 C-110,-60 -126,-40 -140,-20 Z" fill={INK} />
						</g>
						<g opacity={0.5 * Math.abs(Math.sin(t / 10))}>
							{[0, 1, 2].map((i) => (
								<path key={i} d={`M${1380 + i * 30},${700 - i * 10} q30,-30 0,-60`} stroke="#e8eef6" strokeWidth={4} fill="none" />
							))}
						</g>
					</g>
				) : (
					<g>
						<Cedars n={12} y={900} seed="hu" />
						<Sil x={700} y={900} s={0.62} rim="#cfe0ff">
							<Person t={t} />
							<rect x={60} y={-420} width={12} height={300} transform="rotate(25)" />
						</Sil>
						<g transform="translate(880 900)">
							<path d="M-60,0 L-56,-50 C-70,-70 -50,-90 -20,-84 L50,-84 C70,-100 84,-110 90,-130 L100,-108 C110,-100 112,-90 104,-84 L80,-76 L64,-40 L58,0 L48,0 L50,-36 L-40,-42 L-50,0 Z" fill={INK} />
						</g>
						<g opacity={a * (0.5 + 0.3 * Math.sin(t / 7))}>
							<path d="M1200,900 C1140,700 1180,420 1340,360 C1500,420 1560,700 1480,900 Z" fill="#05070a" filter="url(#sa-blur3)" />
							<circle cx={1300} cy={480} r={10} fill={SHU} filter="url(#sa-glow)" />
							<circle cx={1370} cy={480} r={10} fill={SHU} filter="url(#sa-glow)" />
						</g>
					</g>
				)}
				<Fog t={t} y={860} o={0.25} />
			</Frame>
		);
	}
	if (kind === 'inaki') {
		return (
			<Frame bg="ink" push={0.05}>
				<Ridges t={t} tone="dusk" seed="in" />
				<path d="M0,820 C600,780 1300,800 1920,760 L1920,1080 L0,1080 Z" fill="#2a2418" />
				{/* 境の石と、古代の役人 */}
				<g transform="translate(960 820)">
					<path d="M-60,0 L-50,-300 Q0,-340 50,-300 L60,0 Z" fill="#6a665a" stroke="#3a372e" strokeWidth={6} />
					<text x={0} y={-150} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={60} fill="#1a1810" writingMode="vertical-rl">
						境
					</text>
				</g>
				<Sil x={520} y={820} s={0.6} rim={GOLD_SOFT}>
					<Person t={t} />
					<path d="M-60,-560 L60,-560 L40,-600 L-40,-600 Z" />
				</Sil>
				<g opacity={a}>
					<Txt x={1380} y={380} size={110} color={GOLD_SOFT} glow>
						稲置
					</Txt>
					<path d="M1380,430 L1380,520" stroke={GOLD} strokeWidth={6} />
					<path d="M1360,500 L1380,530 L1400,500" stroke={GOLD} strokeWidth={6} fill="none" />
					<Txt x={1380} y={640} size={96} color={SHU_SOFT} opacity={ph(0.5, 0.8)} glow>
						いんなき
					</Txt>
				</g>
			</Frame>
		);
	}
	return (
		<Frame bg="hall" push={0.05}>
			<Dust t={t} n={30} />
			{/* 筑前の言葉：犬を「いん」と呼ぶ。縁側の老人と犬 */}
			<rect x={0} y={760} width={1920} height={320} fill="#2a1e14" />
			<rect x={0} y={740} width={1920} height={20} fill="#4a3624" />
			<Sil x={720} y={760} s={0.66} rim={GOLD_SOFT}>
				<Person t={t} />
			</Sil>
			<g transform="translate(1040 760) scale(1.3)">
				<path d="M-60,0 L-56,-50 C-70,-70 -50,-90 -20,-84 L50,-84 C70,-100 84,-110 90,-130 L100,-108 C110,-100 112,-90 104,-84 L80,-76 L64,-40 L58,0 L48,0 L50,-36 L-40,-42 L-50,0 Z" fill={INK} />
			</g>
			<g opacity={a} transform="translate(860 330)">
				<path d="M-170,-80 L170,-80 Q200,-80 200,-50 L200,40 Q200,70 170,70 L40,70 L0,120 L-20,70 L-170,70 Q-200,70 -200,40 L-200,-50 Q-200,-80 -170,-80 Z" fill="#f3e9cf" />
				<text x={0} y={20} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={84} fill="#2a1a10">
					いん
				</text>
			</g>
		</Frame>
	);
};

// 手水石（1692年、御譜代組の足軽一同が奉納）。刻まれた文字に光がすべる
export const StoneBasin: React.FC = () => {
	const {t, ph} = useBeat();
	const sweep = ph(0.1, 0.8, (q) => q);
	return (
		<Frame bg="ink" push={0.08} origin={[960, 560]}>
			<Dust t={t} n={20} color="#d8e4ff" />
			<path d="M0,820 L1920,820 L1920,1080 L0,1080 Z" fill="#1a1a16" />
			<g transform="translate(960 800)">
				<path d="M-520,0 L-480,-300 L480,-300 L520,0 Z" fill="#6c6a60" />
				<path d="M-460,-300 L460,-300 L430,-260 L-430,-260 Z" fill="#2a3a44" />
				<ellipse cx={0} cy={-284} rx={420} ry={16} fill="#8fb4c8" opacity={0.45} />
				{['元禄五年', '犬鳴山中', '御譜代組'].map((s, i) => (
					<text key={i} x={-300 + i * 300} y={-90} textAnchor="middle" fontFamily="Shippori Mincho B1" fontWeight={800} fontSize={58} fill="#3a382f" opacity={0.95}>
						{s}
					</text>
				))}
				<rect x={-520 + sweep * 1040 - 60} y={-300} width={120} height={300} fill="#fff6d8" opacity={0.18} filter="url(#sa-soft)" />
			</g>
		</Frame>
	);
};

// 山の仕事：forest（藩の森を見回る足軽）、charcoal（炭焼き）、paper（紙すき）、ginseng（人参の畑と献上）、tatara（たたら製鉄）
export const MountainWork: React.FC<{readonly kind: 'forest' | 'charcoal' | 'paper' | 'ginseng' | 'tatara'}> = ({kind}) => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.6);
	return (
		<Frame bg={kind === 'tatara' || kind === 'charcoal' ? 'ember' : 'none'} push={0.06} pan={kind === 'forest' ? 140 : 0} origin={[960, 600]}>
			{kind === 'forest' || kind === 'ginseng' || kind === 'paper' ? <rect x={0} y={0} width={1920} height={1080} fill={kind === 'paper' ? '#cfc6b0' : '#6f8a72'} /> : null}
			{kind === 'forest' ? (
				<g>
					<Cedars n={16} y={900} seed="fw1" color="#22362a" scale={1.6} />
					<Cedars n={12} y={980} seed="fw2" color="#132018" scale={1.9} />
					{[0, 1].map((i) => (
						<Sil key={i} x={600 + i * 260 + a * 200} y={960} s={0.55} rim="#e8f0d8" flip={i === 1}>
							<Person t={t} k={i} />
							<path d="M-90,-560 L90,-560 L0,-620 Z" />
							<rect x={70} y={-500} width={10} height={420} />
						</Sil>
					))}
				</g>
			) : null}
			{kind === 'charcoal' ? (
				<g>
					<path d="M0,820 L1920,820 L1920,1080 L0,1080 Z" fill="#1a120c" />
					<path d="M620,820 Q960,420 1300,820 Z" fill="#3a2a1e" />
					<rect x={920} y={760} width={80} height={60} fill="#ff8a3a" opacity={0.6 + 0.3 * Math.sin(t / 5)} filter="url(#sa-glow)" />
					<path d={`M960,520 C${900 + Math.sin(t / 20) * 30},420 ${1020 + Math.sin(t / 17) * 30},320 960,120`} stroke="#c8c0b4" strokeWidth={40} fill="none" opacity={0.25} filter="url(#sa-blur3)" />
					<Sil x={1420} y={830} s={0.6} rim="#ffb070">
						<Person t={t} />
					</Sil>
					<Embers t={t} x0={800} x1={1120} y0={780} amount={0.6} />
				</g>
			) : null}
			{kind === 'paper' ? (
				<g>
					{new Array(12).fill(0).map((_, i) => (
						<rect key={i} x={160 + (i % 6) * 280} y={180 + Math.floor(i / 6) * 300} width={220} height={260} fill="#f6f1e2" stroke="#b9ae92" strokeWidth={4} opacity={interpolate(a, [i / 12, i / 12 + 0.1], [0, 1], clamp)} />
					))}
					<rect x={0} y={800} width={1920} height={280} fill="#5a4a36" />
					<rect x={760} y={760} width={400} height={90} fill="#6a8aa0" />
					<Sil x={960} y={900} s={0.55} rim="#fff4d8">
						<Person t={t} />
					</Sil>
				</g>
			) : null}
			{kind === 'ginseng' ? (
				<g>
					<path d="M0,700 L1920,700 L1920,1080 L0,1080 Z" fill="#3a2e20" />
					{/* 日よけの小屋と畝 */}
					{[0, 1, 2, 3].map((i) => (
						<g key={i}>
							<path d={`M${200 + i * 420},700 l360,0 l-40,-160 l-280,0 Z`} fill="#8a7a5a" opacity={0.85} />
							{new Array(6).fill(0).map((_, k) => (
								<g key={k} transform={`translate(${260 + i * 420 + k * 50} 760)`} opacity={a}>
									<line x1={0} y1={0} x2={0} y2={-40} stroke="#3a6a2a" strokeWidth={4} />
									{[-1, 0, 1].map((d) => (
										<ellipse key={d} cx={d * 14} cy={-44} rx={10} ry={5} fill="#5a9a3a" transform={`rotate(${d * 30} ${d * 14} -44)`} />
									))}
									<circle cx={0} cy={-52} r={5} fill={SHU} />
								</g>
							))}
						</g>
					))}
					{/* 献上の箱 */}
					<g transform={`translate(${interpolate(ph(0.5, 1), [0, 1], [700, 1500])} 960)`} opacity={ph(0.45, 0.6)}>
						<Sil x={-60} y={0} s={0.42} rim={GOLD_SOFT}>
							<Person t={t} />
						</Sil>
						<rect x={-10} y={-260} width={140} height={90} fill="#2a1a10" stroke={GOLD} strokeWidth={5} />
						<Sil x={190} y={0} s={0.42} rim={GOLD_SOFT}>
							<Person t={t} k={1} />
						</Sil>
					</g>
				</g>
			) : null}
			{kind === 'tatara' ? (
				<g>
					<path d="M0,800 L1920,800 L1920,1080 L0,1080 Z" fill="#1a0e08" />
					<path d="M300,800 L560,300 L1360,300 L1620,800 Z" fill="#2a1a10" />
					<rect x={760} y={620} width={400} height={180} fill="#4a2a18" />
					<rect x={780} y={600} width={360} height={30} fill="#ff9a3a" filter="url(#sa-glow)" opacity={0.8 + 0.2 * Math.sin(t / 3)} />
					<Flame x={860} y={610} s={1.2} t={t} />
					<Flame x={960} y={610} s={1.5} t={t} seed={2} />
					<Flame x={1060} y={610} s={1.2} t={t} seed={4} />
					<Embers t={t} x0={760} x1={1160} y0={600} amount={0.9} />
					{[0, 1].map((i) => (
						<Sil key={i} x={560 + i * 800} y={820} s={0.55} rim="#ffb070" flip={i === 1}>
							<Person t={t} k={i} />
						</Sil>
					))}
				</g>
			) : null}
		</Frame>
	);
};

// 西南戦争：村の男たちが山を下り、戦へ向かう
export const MenToWar: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0, 1, (v) => v);
	return (
		<Frame bg="none" push={0.04} pan={-120}>
			<rect x={0} y={0} width={1920} height={1080} fill="#6a4a3a" />
			<Ridges t={t} tone="dusk" seed="mw" />
			<path d="M0,860 C600,820 1300,880 1920,820 L1920,1080 L0,1080 Z" fill="#20160e" />
			{new Array(9).fill(0).map((_, i) => (
				<Sil key={i} x={1800 - i * 150 - q * 500} y={880} s={0.4} rim="#ffcf9a">
					<Person t={t} k={i} />
					<rect x={70} y={-560} width={8} height={460} />
				</Sil>
			))}
			<g transform="translate(320 840)">
				{[0, 1].map((i) => (
					<Sil key={i} x={i * 90} y={0} s={0.34} rim="#ffcf9a">
						<Person t={t} k={i + 3} />
					</Sil>
				))}
			</g>
		</Frame>
	);
};

// 御別館：山の砦の絵図。plan（絵図が開く）、lord（藩主のかごが入る）
export const RefugeFort: React.FC<{readonly mode: 'plan' | 'lord'}> = ({mode}) => {
	const {t, ph} = useBeat();
	const open = ph(0.02, 0.4);
	const draw = ph(0.3, 0.9);
	if (mode === 'plan') {
		return (
			<Frame bg="ink" push={0.06}>
				<Dust t={t} n={24} />
				<g transform={`translate(960 520) scale(${0.3 + 0.7 * open} 1)`}>
					<rect x={-760} y={-340} width={1520} height={680} fill="#e8dcbc" stroke="#6a5432" strokeWidth={8} />
					{/* 山並み */}
					{[0, 1, 2, 3, 4].map((i) => (
						<path key={i} d={`M${-720 + i * 300},${-100 - (i % 2) * 60} q150,-200 300,0`} fill="#8aa07a" opacity={0.7} />
					))}
					{/* 石垣と門 */}
					<path d={`M-360,200 L-360,-40 L360,-40 L360,200 Z`} fill="none" stroke="#4a3a24" strokeWidth={10} strokeDasharray={`${draw * 1400} 1400`} />
					{[-360, 360].map((x, i) => (
						<g key={i} opacity={draw}>
							<rect x={x - 40} y={-80} width={80} height={60} fill="#8a3a24" />
							<path d={`M${x - 50},-80 L${x},-110 L${x + 50},-80 Z`} fill="#3a2a1a" />
						</g>
					))}
					<rect x={-160} y={20} width={320} height={120} fill="#c4a87a" stroke="#4a3a24" strokeWidth={6} opacity={draw} />
					<path d="M-680,260 C-400,180 -200,240 -360,180" stroke="#5a8ab0" strokeWidth={14} fill="none" opacity={0.7} />
				</g>
			</Frame>
		);
	}
	return (
		<Frame bg="moon" push={0.06} origin={[960, 560]}>
			<Stars t={t} n={70} h={300} />
			<Ridges t={t} seed="rf" />
			<path d="M0,760 C500,700 1200,720 1920,680 L1920,1080 L0,1080 Z" fill="#141a20" />
			{/* 高い石垣と門 */}
			<path d="M1100,700 L1180,420 L1900,420 L1920,700 Z" fill="#3a3c40" />
			{new Array(30).fill(0).map((_, i) => (
				<rect key={i} x={1140 + (i % 10) * 76} y={460 + Math.floor(i / 10) * 76} width={70} height={70} fill="none" stroke="#24262a" strokeWidth={3} />
			))}
			<rect x={1300} y={330} width={200} height={90} fill="#2a1e16" />
			<path d="M1280,330 L1400,280 L1520,330 Z" fill="#1a120c" />
			{/* 藩主のかご */}
			<g transform={`translate(${interpolate(ph(0.1, 0.9), [0, 1], [100, 1150])} 820)`}>
				<rect x={-200} y={-200} width={400} height={12} fill="#3a2a1a" />
				<rect x={-90} y={-180} width={180} height={140} fill="#5a1e14" stroke={GOLD} strokeWidth={4} />
				{[-160, 160].map((x, i) => (
					<Sil key={i} x={x} y={40} s={0.34} rim="#cfe0ff" flip={i === 1}>
						<Person t={t} k={i} />
					</Sil>
				))}
			</g>
			<Fog t={t} y={780} o={0.25} />
		</Frame>
	);
};

// 乙丑の獄：藩が二つに裂かれる。accuse（訴え）、purge（捕らえられた140人と、消える7つの灯）
export const Purge: React.FC<{readonly mode: 'accuse' | 'purge'}> = ({mode}) => {
	const {t, ph} = useBeat();
	if (mode === 'accuse') {
		const a = ph(0.1, 0.7);
		return (
			<Frame bg="hall" push={0.06}>
				<Dust t={t} n={20} />
				<rect x={0} y={760} width={1920} height={320} fill="#20160e" />
				{/* 上座の藩主 */}
				<Sil x={960} y={600} s={0.5} rim={GOLD_SOFT}>
					<Person t={t} />
				</Sil>
				<rect x={760} y={600} width={400} height={20} fill="#3a2a1a" />
				{/* ひそひそと訴える佐幕派 */}
				{[0, 1, 2].map((i) => (
					<Sil key={i} x={400 + i * 130 + a * 160} y={900} s={0.5} rim="#9ab0ff" rotate={-8}>
						<Person t={t} k={i} />
					</Sil>
				))}
				{/* 遠ざけられる勤王派 */}
				{[0, 1, 2].map((i) => (
					<Sil key={i} x={1400 + i * 140 + a * 80} y={900} s={0.5} rim="#ffb070" opacity={1 - a * 0.4} flip>
						<Person t={t} k={i + 3} />
					</Sil>
				))}
				<path d={`M${560 + a * 160},620 Q${760},460 900,520`} stroke="#9ab0ff" strokeWidth={6} fill="none" strokeDasharray="14 12" opacity={a} />
			</Frame>
		);
	}
	const caught = ph(0.02, 0.45, (q) => q);
	const out = ph(0.55, 0.95, (q) => q);
	return (
		<Frame bg="ink" push={0.03}>
			{new Array(140).fill(0).map((_, i) => {
				const x = 180 + (i % 20) * 82;
				const y = 230 + Math.floor(i / 20) * 70;
				const o = interpolate(caught * 140 - i, [0, 1], [0, 1], clamp);
				return (
					<g key={i} transform={`translate(${x} ${y})`} opacity={o * 0.7}>
						<circle cx={0} cy={-36} r={10} fill="#b9b2a4" />
						<path d="M-14,-24 L14,-24 L18,10 L-18,10 Z" fill="#b9b2a4" />
					</g>
				);
			})}
			{new Array(7).fill(0).map((_, i) => {
				const x = 480 + i * 160;
				const lit = 1 - interpolate(out * 7 - i, [0, 1], [0, 1], clamp);
				return (
					<g key={i} transform={`translate(${x} 800)`}>
						<rect x={-6} y={-40} width={12} height={40} fill="#e8e0cc" />
						<g opacity={lit}>
							<Flame x={0} y={-40} s={0.35} t={t} seed={i} />
						</g>
						{lit < 0.5 ? <path d={`M0,-50 C-10,-90 10,-120 0,-${150 + Math.sin(t / 10 + i) * 10}`} stroke="#9a9a9a" strokeWidth={3} fill="none" opacity={0.4} /> : null}
					</g>
				);
			})}
		</Frame>
	);
};

// ダムを造る理由：rain（1953年の豪雨）、drought（1966年の水不足）
export const DamReason: React.FC<{readonly kind: 'rain' | 'drought'}> = ({kind}) => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.7);
	if (kind === 'rain') {
		return (
			<Frame bg="moon" push={0.05}>
				<Ridges t={t} seed="dr" />
				<path d="M0,760 L1920,760 L1920,1080 L0,1080 Z" fill="#3a3a30" />
				<rect x={0} y={interpolate(a, [0, 1], [1000, 780])} width={1920} height={400} fill="#5a5a44" opacity={0.85} />
				{[0, 1, 2, 3, 4].map((i) => (
					<g key={i} transform={`translate(${300 + i * 330} ${interpolate(a, [0, 1], [760, 800])})`}>
						<path d="M-60,0 L-60,-70 L0,-120 L60,-70 L60,0 Z" fill="#2a2620" />
						<path d="M-74,-64 L0,-130 L74,-64 Z" fill="#4a3a2a" />
					</g>
				))}
				{new Array(160).fill(0).map((_, i) => {
					const x = (r(`rn-x${i}`) * 2100 + t * 6) % 2100 - 100;
					const y = (r(`rn-y${i}`) * 1100 + t * 40) % 1100;
					return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 46} stroke="#bcd0e8" strokeWidth={2} opacity={0.5} />;
				})}
				<Txt x={1640} y={200} size={80} color={GOLD_SOFT} glow>
					1953
				</Txt>
			</Frame>
		);
	}
	return (
		<Frame bg="none" push={0.05}>
			<rect x={0} y={0} width={1920} height={1080} fill="#c9a56a" />
			<circle cx={1500} cy={220} r={110} fill="#fff2c0" filter="url(#sa-glow)" />
			<path d="M0,620 L1920,620 L1920,1080 L0,1080 Z" fill="#8a6a40" />
			{new Array(40).fill(0).map((_, i) => {
				const x0 = r(`cr-x${i}`) * 1920;
				const y0 = 640 + r(`cr-y${i}`) * 420;
				return <path key={i} d={`M${x0},${y0} l${40 + r(`c1${i}`) * 60},${(r(`c2${i}`) - 0.5) * 40} l${30 + r(`c3${i}`) * 40},${(r(`c4${i}`) - 0.5) * 50}`} stroke="#4a361e" strokeWidth={4} fill="none" opacity={a} />;
			})}
			{/* 給水車に並ぶ人 */}
			<g transform="translate(1300 760)">
				<rect x={-150} y={-120} width={300} height={100} rx={14} fill="#d6d6d0" />
				<circle cx={-90} cy={-10} r={26} fill="#222" />
				<circle cx={90} cy={-10} r={26} fill="#222" />
			</g>
			{new Array(6).fill(0).map((_, i) => (
				<Sil key={i} x={1060 - i * 110} y={780} s={0.32} rim="#fff0c0">
					<Person t={t} k={i} />
				</Sil>
			))}
			<Txt x={420} y={220} size={80} color="#3a2410">
				1966
			</Txt>
		</Frame>
	);
};

// 山を下りる村人たち。shrine：神輿のように神をうつす
export const MovingDown: React.FC<{readonly shrine?: boolean}> = ({shrine = false}) => {
	const {t, ph} = useBeat();
	const q = ph(0, 1, (v) => v);
	return (
		<Frame bg="none" push={0.04} pan={160}>
			<rect x={0} y={0} width={1920} height={1080} fill={shrine ? '#c9b48a' : '#9fb4c0'} />
			<Ridges t={t} tone="day" seed="md" />
			<path d="M0,500 C500,560 1100,760 1920,860 L1920,1080 L0,1080 Z" fill="#4a5a3a" />
			<path d="M0,560 C520,620 1100,800 1920,900" stroke="#b9ab8a" strokeWidth={50} fill="none" />
			{shrine ? (
				<g transform={`translate(${200 + q * 1200} ${600 + q * 260})`}>
					<rect x={-220} y={-170} width={440} height={12} fill="#3a2a1a" />
					<rect x={-70} y={-280} width={140} height={110} fill="#6a1e14" stroke={GOLD} strokeWidth={5} />
					<path d="M-90,-280 L0,-330 L90,-280 Z" fill={GOLD} />
					{[-170, -60, 60, 170].map((x, i) => (
						<Sil key={i} x={x} y={0} s={0.3} rim="#fff6d8">
							<Person t={t} k={i} />
						</Sil>
					))}
				</g>
			) : (
				new Array(8).fill(0).map((_, i) => {
					const p = Math.min(1, Math.max(0, q * 1.3 - i * 0.05));
					return (
						<g key={i} transform={`translate(${80 + p * 1500 - i * 60} ${580 + p * 300 - i * 10})`}>
							<Sil x={0} y={0} s={0.3} rim="#fff6d8">
								<Person t={t} k={i} />
							</Sil>
							{i % 2 === 0 ? <rect x={20} y={-150} width={50} height={40} fill="#6a5a3a" /> : null}
						</g>
					);
				})
			)}
			{/* 脇田の新しい家々 */}
			{new Array(6).fill(0).map((_, i) => (
				<g key={i} transform={`translate(${1460 + (i % 3) * 140} ${960 - Math.floor(i / 3) * 70})`}>
					<rect x={-50} y={-50} width={100} height={50} fill="#e6e2d6" />
					<path d="M-60,-50 L0,-86 L60,-50 Z" fill="#5a6a7a" />
				</g>
			))}
		</Frame>
	);
};

// 水をためる前の湖の底での祭り（1992年8月）
export const LakebedFestival: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.05, 0.5);
	return (
		<Frame bg="none" push={0.06} origin={[960, 700]}>
			<rect x={0} y={0} width={1920} height={1080} fill="#ffcf8a" />
			<rect x={0} y={0} width={1920} height={1080} fill="#1a2a4a" opacity={0.55} />
			{/* 空っぽの湖のすり鉢 */}
			<path d="M0,300 C400,320 640,720 960,760 C1280,720 1520,320 1920,300 L1920,1080 L0,1080 Z" fill="#6a5a44" />
			<path d="M0,300 L0,200 L260,200 L300,300 Z" fill="#9a9ea0" />
			{/* 家の跡（石垣と礎石） */}
			{new Array(10).fill(0).map((_, i) => (
				<rect key={i} x={360 + i * 130} y={780 + (i % 3) * 40} width={90} height={14} fill="#a49a86" />
			))}
			{/* 提灯の列 */}
			<path d="M200,600 Q960,700 1720,600" stroke="#2a2018" strokeWidth={3} fill="none" />
			{new Array(16).fill(0).map((_, i) => {
				const x = 240 + i * 96;
				const y = 600 + Math.sin((i / 15) * Math.PI) * 90;
				return <ellipse key={i} cx={x} cy={y + 20} rx={18} ry={24} fill="#ff9a5a" opacity={a * (0.8 + 0.2 * Math.sin(t / 8 + i))} filter="url(#sa-glow)" />;
			})}
			{new Array(14).fill(0).map((_, i) => (
				<Sil key={i} x={300 + i * 100 + Math.sin(t / 40 + i) * 20} y={900 + (i % 3) * 30} s={0.28} rim="#ffcf9a" flip={i % 2 === 1}>
					<Person t={t} k={i} />
				</Sil>
			))}
		</Frame>
	);
};

// 青森の雪の集落。3軒の灯が1つずつ消える
export const SnowHamlet: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.15, 0.9, (v) => v);
	return (
		<Frame bg="moon" push={0.05} origin={[960, 640]}>
			<Stars t={t} n={60} h={300} />
			<Ridges t={t} tone="snow" seed="sh" />
			<path d="M0,700 C600,660 1300,700 1920,660 L1920,1080 L0,1080 Z" fill="#dfe6ef" />
			<Cedars n={10} y={720} seed="sh" color="#1a2430" />
			{[0, 1, 2].map((i) => {
				const lit = 1 - interpolate(q * 3 - i, [0, 1], [0, 1], clamp);
				return (
					<g key={i} transform={`translate(${620 + i * 340} ${800 - (i % 2) * 40})`}>
						<path d="M-110,0 L-110,-100 L0,-170 L110,-100 L110,0 Z" fill="#2a2420" />
						<path d="M-130,-96 L0,-190 L130,-96 L110,-90 L0,-160 L-110,-90 Z" fill="#f4f8fc" />
						<rect x={-30} y={-80} width={60} height={50} fill="#ffcf7a" opacity={lit * 0.9} />
						<rect x={-30} y={-80} width={60} height={50} fill="#ffcf7a" opacity={lit * 0.5} filter="url(#sa-glow)" />
					</g>
				);
			})}
			{new Array(120).fill(0).map((_, i) => {
				const x = (r(`sn-x${i}`) * 2000 + Math.sin(t / 30 + i) * 30) % 1920;
				const y = (r(`sn-y${i}`) * 1100 + t * (1 + r(`sn-v${i}`) * 2)) % 1100;
				return <circle key={i} cx={x} cy={y} r={2 + r(`sn-r${i}`) * 3} fill="#fff" opacity={0.7} />;
			})}
		</Frame>
	);
};

// 1988年の事件：説明のための静かな画（暴力は描かない）。night（夜の峠道を走る車）、arrest（3日後のパトカー）、flowers（手向けの花）
export const Incident: React.FC<{readonly mode: 'night' | 'arrest' | 'flowers'}> = ({mode}) => {
	const {t, ph} = useBeat();
	const a = ph(0.05, 0.8, (v) => v);
	if (mode === 'flowers') {
		return (
			<Frame bg="night" push={0.07} origin={[960, 700]}>
				<Ridges t={t} seed="fl" />
				<path d="M0,820 L1920,820 L1920,1080 L0,1080 Z" fill="#1c1e22" />
				<g transform="translate(960 830)">
					{[-40, -15, 10, 35].map((x, i) => (
						<g key={i}>
							<line x1={x * 0.3} y1={0} x2={x} y2={-150 - i * 10} stroke="#3a6a3a" strokeWidth={5} />
							<circle cx={x} cy={-160 - i * 10} r={20} fill={['#f2f2f2', '#f6e27a', '#f2f2f2', '#c9a0e8'][i]} />
						</g>
					))}
					<path d="M-40,-20 L40,-20 L30,0 L-30,0 Z" fill="#d8d0c0" />
				</g>
				<Dust t={t} n={20} color="#e8eeff" />
			</Frame>
		);
	}
	if (mode === 'arrest') {
		const blink = Math.sin(t / 4) > 0;
		return (
			<Frame bg="night" push={0.05}>
				<rect x={0} y={0} width={1920} height={1080} fill={blink ? '#ff2a2a' : '#2a4aff'} opacity={0.08} />
				<path d="M0,780 L1920,780 L1920,1080 L0,1080 Z" fill="#202328" />
				{[0, 1, 2].map((i) => (
					<g key={i} transform={`translate(${interpolate(a, [0, 1], [2100 + i * 300, 500 + i * 460])} 900)`}>
						<rect x={-190} y={-110} width={380} height={86} rx={14} fill="#f2f2f2" />
						<rect x={-190} y={-74} width={380} height={46} fill="#111" />
						<path d="M-110,-110 L-74,-164 L84,-164 L120,-110 Z" fill="#f2f2f2" />
						<rect x={-28} y={-180} width={56} height={16} rx={6} fill={blink ? '#ff3030' : '#801818'} filter="url(#sa-glow)" />
						<circle cx={-110} cy={-24} r={28} fill="#111" />
						<circle cx={110} cy={-24} r={28} fill="#111" />
					</g>
				))}
				<Txt x={960} y={260} size={90} color={GOLD_SOFT} opacity={ph(0.3, 0.6)} glow>
					3日後
				</Txt>
			</Frame>
		);
	}
	return (
		<Frame bg="night" push={0.03} pan={-100}>
			<Stars t={t} n={70} h={320} />
			<Ridges t={t} seed="ic" />
			<path d="M0,700 C500,640 900,760 1300,700 C1600,660 1800,620 1920,600 L1920,1080 L0,1080 Z" fill="#101318" />
			<path d="M0,760 C500,700 900,820 1300,760 C1600,720 1800,680 1920,660" stroke="#2a2e36" strokeWidth={40} fill="none" />
			<g transform={`translate(${200 + a * 1500} ${750 - a * 80})`}>
				<rect x={-90} y={-50} width={180} height={50} rx={12} fill="#1a1c20" />
				<path d={`M90,-26 L520,-90 L520,40 Z`} fill="#fff6c8" opacity={0.18} />
				<circle cx={86} cy={-26} r={8} fill="#fff6c8" filter="url(#sa-glow)" />
				<circle cx={-86} cy={-26} r={7} fill="#ff3030" opacity={0.8} />
			</g>
			<Cedars n={18} y={1000} seed="ic2" color="#020408" />
		</Frame>
	);
};

// カーブの事故の跡（1992年・2001年）
export const CurveSkid: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.6);
	return (
		<Frame bg="night" push={0.05}>
			<Ridges t={t} seed="cs" />
			<path d="M0,1080 C300,700 900,640 1300,640 C1600,640 1800,700 1920,760 L1920,1080 Z" fill="#202328" />
			<path d="M200,1080 C460,760 920,720 1300,720" stroke="#e8e0a0" strokeWidth={6} strokeDasharray="40 30" fill="none" />
			<path d="M700,860 C860,800 1000,820 1160,900" stroke="#05060a" strokeWidth={14} fill="none" strokeDasharray={`${a * 700} 700`} />
			<path d="M720,900 C880,840 1020,860 1180,940" stroke="#05060a" strokeWidth={14} fill="none" strokeDasharray={`${a * 700} 700`} />
			<g transform="translate(1500 640)">
				<rect x={-6} y={0} width={12} height={180} fill="#888" />
				<path d="M0,-90 L90,0 L0,90 L-90,0 Z" fill="#f2d24a" stroke="#222" strokeWidth={6} />
				<path d="M-30,30 C-10,-10 10,10 30,-30" stroke="#222" strokeWidth={10} fill="none" />
			</g>
			{['1992', '2001'].map((y, i) => (
				<Txt key={i} x={500 + i * 800} y={300} size={80} color={SHU_SOFT} opacity={ph(0.3 + i * 0.25, 0.5 + i * 0.25)} glow>
					{y}
				</Txt>
			))}
		</Frame>
	);
};
