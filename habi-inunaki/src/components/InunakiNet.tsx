import type React from 'react';
import {interpolate, random} from 'remotion';
import {clamp, Dust, Flame, Frame, GOLD, GOLD_SOFT, Person, SHU, SHU_SOFT, Sil, Stars, Txt, useBeat} from './ShotokuArt';

// 犬鳴村・杉沢村判決：記録・事件・ネット・テレビ・映画の情景
// ・画面下の字幕（y>880）には文字を置かない

const r = (k: string) => random(k);
const GOTHIC = 'Zen Kaku Gothic New';
const MINCHO = 'Shippori Mincho B1';

// ---------- 記録をさがす ----------
// aomori：合併の記録をめくっても「杉沢村」がない／niigata：1889年に生まれ1901年にとなりと合わさる村
export const MergeLedger: React.FC<{readonly mode: 'aomori' | 'niigata'}> = ({mode}) => {
	const {t, ph} = useBeat();
	const flip = ph(0.05, 0.75, (q) => q);
	if (mode === 'niigata') {
		const born = ph(0.05, 0.3);
		const merge = ph(0.5, 0.85);
		return (
			<Frame bg="ink" push={0.04}>
				<Dust t={t} n={20} />
				<g opacity={born}>
					<circle cx={interpolate(merge, [0, 1], [700, 900])} cy={520} r={150} fill="#6a8a5a" opacity={0.85} />
					<circle cx={interpolate(merge, [0, 1], [1220, 1020])} cy={520} r={190} fill="#5a7a8a" opacity={0.85} />
					<Txt x={interpolate(merge, [0, 1], [700, 900])} y={540} size={52} opacity={1 - merge}>
						杉沢村
					</Txt>
				</g>
				<Txt x={700} y={260} size={70} color={GOLD_SOFT} opacity={born} glow>
					1889
				</Txt>
				<Txt x={1220} y={260} size={70} color={SHU_SOFT} opacity={merge} glow>
					1901
				</Txt>
				<path d="M300,800 L1620,800" stroke={GOLD} strokeWidth={4} opacity={0.6} />
				<rect x={300} y={790} width={1320 * ph(0.05, 0.85, (q) => q)} height={20} fill={GOLD} opacity={0.5} />
			</Frame>
		);
	}
	const found = ph(0.8, 0.95);
	return (
		<Frame bg="hall" push={0.05}>
			<Dust t={t} n={24} />
			<rect x={360} y={180} width={1200} height={640} fill="#e8dcbc" stroke="#6a5432" strokeWidth={8} />
			<line x1={960} y1={180} x2={960} y2={820} stroke="#6a5432" strokeWidth={6} />
			{new Array(10).fill(0).map((_, i) => {
				const page = Math.floor(flip * 12);
				const names = ['○○村', '△△村', '□□町', '××村', '◇◇町', '☆☆村'];
				return (
					<g key={i}>
						<line x1={420} y1={240 + i * 56} x2={900} y2={240 + i * 56} stroke="#b9a882" strokeWidth={2} />
						<line x1={1020} y1={240 + i * 56} x2={1500} y2={240 + i * 56} stroke="#b9a882" strokeWidth={2} />
						<text x={440} y={230 + i * 56} fontFamily={MINCHO} fontWeight={800} fontSize={34} fill="#5a4a30" opacity={0.7}>
							{names[(i + page) % 6]}
						</text>
						<text x={1040} y={230 + i * 56} fontFamily={MINCHO} fontWeight={800} fontSize={34} fill="#5a4a30" opacity={0.7}>
							{names[(i + page + 3) % 6]}
						</text>
					</g>
				);
			})}
			{/* 虫めがね */}
			<g transform={`translate(${520 + Math.sin(flip * 20) * 300 + flip * 400} ${360 + Math.cos(flip * 13) * 160})`}>
				<circle cx={0} cy={0} r={110} fill="#cfe4f2" opacity={0.18} stroke="#2a1a10" strokeWidth={16} />
				<rect x={70} y={70} width={30} height={170} rx={10} fill="#2a1a10" transform="rotate(-45 85 85)" />
			</g>
			<g opacity={found}>
				<rect x={600} y={420} width={720} height={160} fill="#0b0a08" opacity={0.8} />
				<Txt x={960} y={530} size={80} color={SHU_SOFT} gothic>
					該当なし
				</Txt>
			</g>
		</Frame>
	);
};

// 確かめられない新聞記事（紙面は破れ、見出しは読めない）
export const MissingClipping: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.6);
	return (
		<Frame bg="ink" push={0.06}>
			<Dust t={t} n={24} />
			<g transform="translate(960 500) rotate(-4)">
				<path d="M-520,-330 L520,-330 L520,240 L380,300 L200,250 L0,320 L-220,260 L-400,320 L-520,250 Z" fill="#e6dfcc" />
				<rect x={-480} y={-290} width={420} height={70} fill="#2a2620" opacity={0.25} filter="url(#sa-blur3)" />
				{new Array(9).fill(0).map((_, i) => (
					<rect key={i} x={-480 + (i % 3) * 330} y={-190 + Math.floor(i / 3) * 140} width={300} height={110} fill="#8a8270" opacity={0.25} />
				))}
				<Txt x={260} y={-240} size={46} color="#3a342a">
					2000年9月
				</Txt>
			</g>
			<Txt x={960} y={560} size={260} color={SHU_SOFT} opacity={a} glow>
				？
			</Txt>
		</Frame>
	);
};

// 1953年12月、雪の夜の蔵（人は描かない）。fire：家が燃えている
export const SnowStorehouse: React.FC<{readonly fire?: boolean}> = ({fire = false}) => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.7);
	return (
		<Frame bg={fire ? 'ember' : 'moon'} push={0.06} origin={[960, 600]}>
			{!fire ? <Stars t={t} n={50} h={280} /> : null}
			<path d="M0,760 C600,730 1300,760 1920,730 L1920,1080 L0,1080 Z" fill="#d6dde8" />
			{fire ? (
				<g>
					<g transform="translate(900 780)">
						<path d="M-320,0 L-320,-200 L0,-330 L320,-200 L320,0 Z" fill="#1a0e08" />
						{[-220, -100, 20, 140, 240].map((x, i) => (
							<Flame key={i} x={x} y={-200 + (i % 2) * 40} s={1.4 + (i % 3) * 0.3} t={t} seed={i} opacity={a} />
						))}
					</g>
					<rect x={0} y={0} width={1920} height={1080} fill="#ff6a2a" opacity={0.12 * a} />
				</g>
			) : (
				<g>
					<g transform="translate(1100 760)">
						<rect x={-200} y={-320} width={400} height={320} fill="#ece6d8" />
						<path d="M-240,-310 L0,-420 L240,-310 Z" fill="#2a2420" />
						<path d="M-250,-318 L0,-432 L250,-318 L230,-306 L0,-410 L-230,-306 Z" fill="#f4f8fc" />
						<rect x={-60} y={-200} width={120} height={200} fill="#2a2018" />
						<rect x={-60 + a * 50} y={-200} width={60} height={200} fill="#4a3424" />
						<rect x={-10} y={-200} width={a * 50} height={200} fill="#000" />
					</g>
					<g transform="translate(560 780)">
						<path d="M-170,0 L-170,-130 L0,-220 L170,-130 L170,0 Z" fill="#2a2420" />
						<rect x={-40} y={-100} width={80} height={60} fill="#ffcf7a" opacity={0.7} />
					</g>
				</g>
			)}
			{new Array(110).fill(0).map((_, i) => {
				const x = (r(`ss-x${i}`) * 2000 + Math.sin(t / 30 + i) * 30) % 1920;
				const y = (r(`ss-y${i}`) * 1100 + t * (1 + r(`ss-v${i}`) * 2)) % 1100;
				return <circle key={i} cx={x} cy={y} r={2 + r(`ss-r${i}`) * 3} fill={fire ? '#ffd0a0' : '#fff'} opacity={0.6} />;
			})}
		</Frame>
	);
};

// 1956年4月、青森地裁弘前支部の法廷
export const Court1956: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.2, 0.7);
	return (
		<Frame bg="hall" push={0.05} origin={[960, 500]}>
			<Dust t={t} n={20} />
			<rect x={0} y={0} width={1920} height={1080} fill="#d8cfc0" opacity={0.08} />
			<rect x={360} y={260} width={1200} height={200} fill="#4a3220" />
			<rect x={340} y={240} width={1240} height={30} fill="#6a4a30" />
			{[0, 1, 2].map((i) => (
				<Sil key={i} x={720 + i * 240} y={460} s={0.34} rim="#f0e0c0">
					<Person t={t} k={i} />
				</Sil>
			))}
			<rect x={0} y={760} width={1920} height={320} fill="#2a1e14" />
			<Sil x={960} y={980} s={0.5} rim="#cfe0ff">
				<Person t={t} k={5} />
			</Sil>
			<g transform="translate(1500 300)" opacity={a}>
				<line x1={0} y1={-60} x2={0} y2={60} stroke={GOLD} strokeWidth={6} />
				<line x1={-90} y1={-40} x2={90} y2={-40} stroke={GOLD} strokeWidth={6} />
				<path d="M-120,10 L-60,10 L-90,-40 Z" fill="none" stroke={GOLD} strokeWidth={4} />
				<path d="M60,10 L120,10 L90,-40 Z" fill="none" stroke={GOLD} strokeWidth={4} />
			</g>
			<Txt x={300} y={200} size={64} color={GOLD_SOFT} glow>
				1956
			</Txt>
		</Frame>
	);
};

// りんご畑で働く男（四季が過ぎる）。人物は後ろ姿のシルエット
export const AppleYears: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0, 1, (v) => v);
	const season = Math.floor(q * 4) % 4;
	const sky = ['#cfe0c8', '#a8c8e8', '#e8b878', '#c9d3e2'][season];
	const leaf = ['#f4d6e0', '#4a8a3a', '#c86a2a', '#f4f8fc'][season];
	return (
		<Frame bg="none" push={0.04} pan={80}>
			<rect x={0} y={0} width={1920} height={1080} fill={sky} />
			<path d="M0,640 Q500,420 900,620 Q1300,380 1920,600 L1920,1080 L0,1080 Z" fill="#7a8a9a" opacity={0.5} />
			<path d="M0,760 L1920,760 L1920,1080 L0,1080 Z" fill={season === 3 ? '#eef2f6' : '#6a7a4a'} />
			{new Array(7).fill(0).map((_, i) => (
				<g key={i} transform={`translate(${160 + i * 270} 780)`}>
					<rect x={-10} y={-140} width={20} height={140} fill="#4a3424" />
					<circle cx={0} cy={-190} r={100} fill={leaf} opacity={0.9} />
					{season === 2 ? [0, 1, 2, 3].map((k) => <circle key={k} cx={-50 + k * 34} cy={-170 + (k % 2) * 30} r={14} fill={SHU} />) : null}
				</g>
			))}
			<Sil x={1100} y={900} s={0.5} rim="#fff6d8" flip>
				<Person t={t} />
			</Sil>
		</Frame>
	);
};

// 伝説の部品：5つの部品が、二つの昭和の事件にどう重なるか
export const LegendParts: React.FC<{readonly step: 1 | 2}> = ({step}) => {
	const {ph} = useBeat();
	const parts = ['青森県', '昭和のはじめ', '正気を失った男', '村人全員の殺害', '男の自殺'];
	// 新和村の事件に重なる：青森県・正気を失った男。津山事件に重なる：村人の大量殺害・男の自殺
	const toLeft = [true, false, true, false, false];
	const toRight = [false, false, false, true, true];
	const fly = step === 2 ? ph(0.1, 0.6) : 0;
	return (
		<Frame bg="ink" push={0.03}>
			<g opacity={step === 2 ? 1 : 0}>
				<rect x={140} y={560} width={720} height={300} rx={20} fill="#16202e" stroke="#5a7aa8" strokeWidth={5} />
				<Txt x={500} y={630} size={48} color="#cfe0ff">
					1953年・青森
				</Txt>
				<rect x={1060} y={560} width={720} height={300} rx={20} fill="#2e1616" stroke="#a85a5a" strokeWidth={5} />
				<Txt x={1420} y={630} size={48} color="#ffd0c8">
					1938年・岡山
				</Txt>
			</g>
			{parts.map((p, i) => {
				const o = ph(0.02 + i * 0.08, 0.12 + i * 0.08);
				const x0 = 200 + i * 380;
				const y0 = 300;
				const tx = toLeft[i] ? 330 + (i === 0 ? 0 : 340) : toRight[i] ? 1250 + (i === 3 ? 0 : 340) : x0;
				const ty = toLeft[i] || toRight[i] ? 760 : 300;
				const x = interpolate(fly, [0, 1], [x0, tx]);
				const y = interpolate(fly, [0, 1], [y0, ty]);
				const stray = !toLeft[i] && !toRight[i] && step === 2;
				return (
					<g key={i} opacity={o * (stray ? 1 - fly * 0.6 : 1)} transform={`translate(${x} ${y})`}>
						<rect x={-170} y={-60} width={340} height={100} rx={12} fill="#e8dcbc" stroke={GOLD} strokeWidth={4} />
						<text x={0} y={8} textAnchor="middle" fontFamily={GOTHIC} fontWeight={900} fontSize={p.length > 6 ? 34 : 42} fill="#1a1208">
							{p}
						</text>
					</g>
				);
			})}
		</Frame>
	);
};

// ---------- ネット ----------
const CRT: React.FC<{readonly children: React.ReactNode; readonly title: string; readonly light?: number}> = ({children, title, light = 1}) => (
	<g>
		<rect x={260} y={90} width={1400} height={860} rx={60} fill="#c9c3b2" />
		<rect x={320} y={140} width={1280} height={700} rx={30} fill="#0a0d0a" />
		<g opacity={light}>
			<rect x={340} y={160} width={1240} height={660} rx={20} fill="#efefe4" />
			<rect x={340} y={160} width={1240} height={56} rx={20} fill="#3a4a8a" />
			<text x={370} y={200} fontFamily={GOTHIC} fontWeight={900} fontSize={30} fill="#fff">
				{title}
			</text>
			{children}
		</g>
		<rect x={340} y={160} width={1240} height={660} rx={20} fill="url(#sa-gold)" opacity={0.05} />
	</g>
);

// 掲示板の画面。posts：[名前, 本文]
export const BoardScreen: React.FC<{readonly title: string; readonly posts: ReadonlyArray<readonly [string, string]>; readonly highlight?: number; readonly dark?: boolean}> = ({title, posts, highlight, dark = false}) => {
	const {t, ph} = useBeat();
	const shown = ph(0.02, 0.8, (q) => q) * posts.length;
	return (
		<Frame bg="ink" push={0.06} origin={[960, 480]}>
			<rect x={0} y={0} width={1920} height={1080} fill="#05070a" />
			<CRT title={title} light={dark ? 0.85 : 1}>
				{posts.map(([name, body], i) => {
					const o = interpolate(shown - i, [0, 1], [0, 1], clamp);
					const y = 270 + i * 108;
					return (
						<g key={i} opacity={o}>
							{highlight === i ? <rect x={350} y={y - 40} width={1220} height={100} fill="#ffe08a" opacity={0.5} /> : null}
							<text x={370} y={y} fontFamily={GOTHIC} fontWeight={900} fontSize={26} fill="#1a7a2a">
								{`${i + 1} ：${name}`}
							</text>
							<text x={400} y={y + 44} fontFamily={GOTHIC} fontWeight={900} fontSize={36} fill="#111">
								{body}
							</text>
						</g>
					);
				})}
				<rect x={370 + ((t * 3) % 40 < 20 ? 0 : 10000)} y={790} width={16} height={4} fill="#111" />
			</CRT>
		</Frame>
	);
};

// テレビ番組のサイトの「調査依頼」ページ（番組名・ロゴは出さない）
export const RequestPage: React.FC = () => {
	const {t, ph} = useBeat();
	const lines = ph(0.15, 0.85, (q) => q);
	return (
		<Frame bg="ink" push={0.07} origin={[960, 420]}>
			<rect x={0} y={0} width={1920} height={1080} fill="#05070a" />
			<CRT title="調査依頼">
				<rect x={380} y={250} width={1160} height={90} fill="#dfe6f2" />
				<text x={420} y={310} fontFamily={GOTHIC} fontWeight={900} fontSize={40} fill="#1a2a5a">
					依頼者：匿名希望
				</text>
				{new Array(7).fill(0).map((_, i) => (
					<rect key={i} x={420} y={390 + i * 56} width={interpolate(lines * 7 - i, [0, 1], [0, 1060 - (i % 3) * 140], clamp)} height={18} rx={9} fill="#8a8a80" />
				))}
				<rect x={1380} y={760} width={160} height={40} fill="#3a4a8a" opacity={0.5 + 0.5 * Math.sin(t / 10)} />
			</CRT>
		</Frame>
	);
};

// 夜中、パソコンに向かう匿名の誰か（顔は見えない）
export const AnonWriter: React.FC = () => {
	const {t} = useBeat();
	return (
		<Frame bg="night" push={0.08} origin={[1100, 520]}>
			<rect x={0} y={0} width={1920} height={1080} fill="#03050a" />
			<path d="M900,260 L1500,260 L1560,700 L840,700 Z" fill="#9fb8e8" opacity={0.08} filter="url(#sa-soft)" />
			<rect x={980} y={300} width={460} height={340} rx={24} fill="#c9c3b2" />
			<rect x={1010} y={326} width={400} height={280} rx={12} fill="#cfe0ff" opacity={0.85 + 0.05 * Math.sin(t / 3)} />
			{new Array(6).fill(0).map((_, i) => (
				<rect key={i} x={1040} y={360 + i * 38} width={((t * 4 + i * 60) % 320) + 20} height={12} fill="#3a4a6a" opacity={0.6} />
			))}
			<rect x={940} y={700} width={560} height={40} fill="#2a2620" />
			<Sil x={720} y={960} s={0.7} rim="#9fb8e8">
				<Person t={t} />
			</Sil>
		</Frame>
	);
};

// 斧を持った男たちが、あぜ道の先で車を追う（言い伝えの場面）
export const AxeMen: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0, 1, (v) => v);
	return (
		<Frame bg="moon" push={0.05} pan={-140}>
			<Stars t={t} n={70} h={320} />
			<path d="M0,620 L1920,620 L1920,1080 L0,1080 Z" fill="#0c1410" />
			<path d="M0,900 C600,860 1200,760 1920,700" stroke="#3a3a2a" strokeWidth={60} fill="none" />
			<g transform={`translate(${300 + q * 900} ${880 - q * 140})`}>
				<rect x={-110} y={-60} width={220} height={60} rx={14} fill="#1a1c20" />
				<circle cx={-104} cy={-30} r={9} fill="#ff3030" />
			</g>
			{new Array(5).fill(0).map((_, i) => (
				<Sil key={i} x={-200 + q * 760 - i * 110} y={960 - i * 6} s={0.42} rim={SHU_SOFT}>
					<Person t={t} k={i} />
					<g transform={`rotate(${-30 + Math.sin(t / 5 + i) * 20} 90 -380)`}>
						<rect x={84} y={-560} width={12} height={200} />
						<path d="M96,-560 L150,-540 L150,-490 L96,-500 Z" />
					</g>
				</Sil>
			))}
		</Frame>
	);
};

// 噂→訪問→報告→噂の輪（オステンション）
export const OstensionLoop: React.FC = () => {
	const {t, ph} = useBeat();
	const spin = ph(0.1, 1, (q) => q);
	const nodes = ['噂を読む', '現地へ行く', '書き込む'];
	return (
		<Frame bg="ink" push={0.03}>
			<Dust t={t} n={20} />
			<circle cx={960} cy={500} r={300} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.35} />
			<circle cx={960} cy={500} r={300} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray={`${spin * 1885} 1885`} transform="rotate(-90 960 500)" />
			{nodes.map((n, i) => {
				const ang = -Math.PI / 2 + (i / 3) * Math.PI * 2;
				const x = 960 + Math.cos(ang) * 300;
				const y = 500 + Math.sin(ang) * 300;
				return (
					<g key={i} opacity={ph(0.05 + i * 0.2, 0.2 + i * 0.2)}>
						<circle cx={x} cy={y} r={110} fill="#1a1610" stroke={GOLD} strokeWidth={5} />
						<Txt x={x} y={y + 14} size={40} gothic>
							{n}
						</Txt>
					</g>
				);
			})}
			<g transform={`rotate(${spin * 360 * 2} 960 500)`}>
				<circle cx={960} cy={200} r={16} fill={SHU_SOFT} filter="url(#sa-glow)" />
			</g>
		</Frame>
	);
};

// 2001年、夜の峠にひとり残された「凡人」。そこへ車のライトが次々と集まる
export const LonePass: React.FC<{readonly arrive?: boolean}> = ({arrive = false}) => {
	const {t, ph} = useBeat();
	const a = ph(0.2, 0.9, (q) => q);
	return (
		<Frame bg="night" push={0.06} origin={[960, 700]}>
			<Stars t={t} n={90} h={380} />
			<path d="M0,560 C500,500 1300,520 1920,460 L1920,1080 L0,1080 Z" fill="#0c1014" />
			<path d="M0,920 C600,840 1200,820 1920,780" stroke="#1e2228" strokeWidth={70} fill="none" />
			<Sil x={960} y={860} s={0.5} rim="#cfe0ff">
				<Person t={t} />
			</Sil>
			<rect x={990} y={560} width={26} height={44} rx={4} fill="#9fd0ff" filter="url(#sa-glow)" opacity={0.8} />
			{arrive
				? new Array(5).fill(0).map((_, i) => {
						const p = interpolate(a * 5 - i, [0, 1], [0, 1], clamp);
						const x = 1920 - p * (700 - i * 90);
						return (
							<g key={i} opacity={p}>
								<path d={`M${x},${800 - i * 6} L${x - 600},${760 - i * 6} L${x - 600},${860 - i * 6} Z`} fill="#fff6c8" opacity={0.12} />
								<circle cx={x} cy={800 - i * 6} r={10} fill="#fff6c8" filter="url(#sa-glow)" />
							</g>
						);
					})
				: null}
		</Frame>
	);
};

// 映画館：客席のシルエットとスクリーンの光。興行収入をカウントアップ
export const CinemaHall: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.15, 0.8, (v) => v);
	return (
		<Frame bg="ink" push={0.05} origin={[960, 400]}>
			<rect x={360} y={120} width={1200} height={520} fill="#cfe0ff" opacity={0.12 + 0.05 * Math.sin(t / 7)} />
			<rect x={360} y={120} width={1200} height={520} fill="none" stroke="#3a3a3a" strokeWidth={10} />
			<path d="M360,640 L0,1080 L1920,1080 L1560,640 Z" fill="#cfe0ff" opacity={0.04} />
			{new Array(4).fill(0).map((_, row) =>
				new Array(14).fill(0).map((__, i) => (
					<g key={`${row}-${i}`} transform={`translate(${100 + i * 135 + (row % 2) * 60} ${760 + row * 90})`} fill="#05070a">
						<circle cx={0} cy={-60} r={30} />
						<rect x={-44} y={-30} width={88} height={80} rx={20} />
					</g>
				)),
			)}
			<Txt x={960} y={420} size={140} color={GOLD_SOFT} glow>
				{`${(14 * q).toFixed(0)}億円`}
			</Txt>
		</Frame>
	);
};

// 映画を楽しむ動き：舞台めぐりのタクシーと、廃校のお化け屋敷
export const TaxiHaunted: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0, 1, (v) => v);
	return (
		<Frame bg="night" push={0.04}>
			<Stars t={t} n={60} h={300} />
			<path d="M0,760 L1920,760 L1920,1080 L0,1080 Z" fill="#1a1c20" />
			<g transform="translate(1300 760)">
				<rect x={-360} y={-300} width={720} height={300} fill="#3a3630" />
				{new Array(10).fill(0).map((_, i) => (
					<rect key={i} x={-330 + (i % 5) * 136} y={-270 + Math.floor(i / 5) * 130} width={100} height={90} fill={i === 3 ? '#9aff9a' : '#0a0c0a'} opacity={i === 3 ? 0.3 + 0.3 * Math.sin(t / 6) : 1} />
				))}
				<rect x={-40} y={-120} width={80} height={120} fill="#0a0a0a" />
			</g>
			<g transform={`translate(${-200 + q * 900} 900)`}>
				<rect x={-150} y={-90} width={300} height={70} rx={14} fill="#f2d24a" />
				<path d="M-90,-90 L-60,-140 L70,-140 L100,-90 Z" fill="#f2d24a" />
				<rect x={-30} y={-160} width={60} height={22} rx={6} fill="#fff" />
				<circle cx={-90} cy={-20} r={26} fill="#111" />
				<circle cx={90} cy={-20} r={26} fill="#111" />
				<circle cx={146} cy={-60} r={9} fill="#fff6c8" filter="url(#sa-glow)" />
			</g>
		</Frame>
	);
};

// 26年分の過去ログ：1999〜2025の物差しに、三つの波の場所だけ光をあてる（量の数字は出さない）
export const LogRuler: React.FC = () => {
	const {t, ph} = useBeat();
	const draw = ph(0.02, 0.5, (q) => q);
	const waves: ReadonlyArray<readonly [number, number, string]> = [
		[1999, 1999, '一'],
		[2001, 2001, '二'],
		[2020, 2025, '三'],
	];
	const X = (y: number) => 200 + ((y - 1999) / 26) * 1520;
	return (
		<Frame bg="ink" push={0.03}>
			<Dust t={t} n={20} />
			{/* 積み重なる紙の束 */}
			{new Array(27).fill(0).map((_, i) => (
				<rect key={i} x={X(1999 + i) - 22} y={640 - (8 + (i % 5) * 6) * 6} width={44} height={(8 + (i % 5) * 6) * 6} fill="#e8dcbc" opacity={interpolate(draw * 27 - i, [0, 1], [0, 0.5], clamp)} />
			))}
			<line x1={200} y1={660} x2={200 + 1520 * draw} y2={660} stroke={GOLD} strokeWidth={6} />
			{[1999, 2005, 2010, 2015, 2020, 2025].map((y) => (
				<Txt key={y} x={X(y)} y={730} size={36} opacity={draw > (y - 1999) / 26 ? 1 : 0} gothic>
					{String(y)}
				</Txt>
			))}
			{waves.map(([a, b, n], i) => {
				const o = ph(0.5 + i * 0.15, 0.6 + i * 0.15);
				return (
					<g key={i} opacity={o}>
						<rect x={X(a) - 40} y={200} width={X(b) - X(a) + 80} height={470} fill={SHU_SOFT} opacity={0.18} />
						<Txt x={(X(a) + X(b)) / 2} y={260} size={60} color={SHU_SOFT} glow>
							{n}
						</Txt>
					</g>
				);
			})}
		</Frame>
	);
};

// 過去の記録をたどる：消えたサイトの紙を、何枚も重ねてめくる
export const ArchiveStack: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.05, 0.9, (v) => v);
	return (
		<Frame bg="ink" push={0.05}>
			<Dust t={t} n={20} />
			{new Array(8).fill(0).map((_, i) => {
				const p = interpolate(q * 8 - i, [0, 1], [0, 1], clamp);
				return (
					<g key={i} transform={`translate(${960 + (i - 4) * 14 - p * 900} ${520 + (i - 4) * 10}) rotate(${(i - 4) * 1.5 - p * 20})`} opacity={1 - p * 0.9}>
						<rect x={-460} y={-300} width={920} height={600} fill="#f2f2ea" stroke="#8a8a80" strokeWidth={4} />
						<rect x={-460} y={-300} width={920} height={60} fill="#3a4a8a" />
						{new Array(6).fill(0).map((__, k) => (
							<rect key={k} x={-420} y={-200 + k * 70} width={600 + ((k * 97 + i * 31) % 200)} height={18} rx={9} fill="#9a9a90" />
						))}
						<Txt x={300} y={-256} size={34} color="#fff" gothic>
							{String(1999 + i * 3)}
						</Txt>
					</g>
				);
			})}
		</Frame>
	);
};

// 学会：36件の発表から、最優秀賞の1件
export const Award: React.FC = () => {
	const {t, ph} = useBeat();
	const pick = ph(0.5, 0.85);
	return (
		<Frame bg="ink" push={0.03}>
			<Dust t={t} n={24} />
			{new Array(36).fill(0).map((_, i) => {
				const win = i === 22;
				const x = 330 + (i % 12) * 115;
				const y = 330 + Math.floor(i / 12) * 160;
				const tx = win ? interpolate(pick, [0, 1], [x, 960]) : x;
				const ty = win ? interpolate(pick, [0, 1], [y, 500]) : y;
				const s = win ? 1 + pick * 1.6 : 1;
				return (
					<g key={i} transform={`translate(${tx} ${ty}) scale(${s})`} opacity={win ? 1 : 1 - pick * 0.75}>
						<rect x={-40} y={-55} width={80} height={110} fill={win ? '#fff4cc' : '#cfc6b0'} stroke={win ? GOLD : '#6a6050'} strokeWidth={4} />
						{[0, 1, 2, 3].map((k) => (
							<rect key={k} x={-28} y={-38 + k * 20} width={56} height={6} fill="#8a8270" />
						))}
					</g>
				);
			})}
			<g opacity={pick}>
				<circle cx={1160} cy={360} r={70} fill="url(#sa-gold)" />
				<path d="M1120,420 L1100,520 L1140,500 L1160,540 L1180,500 L1220,520 L1200,420 Z" fill={SHU} />
			</g>
		</Frame>
	);
};

// 2000年の夏：雑誌と、テレビの特番を見る家族
export const SummerTV: React.FC<{readonly mode: 'magazine' | 'tv'}> = ({mode}) => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.6);
	if (mode === 'magazine') {
		return (
			<Frame bg="hall" push={0.07} origin={[960, 520]}>
				<Dust t={t} n={20} />
				<rect x={0} y={700} width={1920} height={380} fill="#3a2a1a" />
				{[0, 1, 2].map((i) => (
					<g key={i} transform={`translate(${760 + i * 40} ${540 - i * 20}) rotate(${-8 + i * 6})`}>
						<rect x={-230} y={-310} width={460} height={620} fill={['#2a2a2a', '#5a1a1a', '#1a1a2a'][i]} />
						<rect x={-200} y={-280} width={400} height={80} fill="#c9a050" opacity={0.7} />
						<circle cx={0} cy={40} r={120} fill="#000" opacity={0.5} />
						<rect x={-200} y={200} width={400} height={40} fill="#aaa" opacity={0.4} />
					</g>
				))}
				<Txt x={1460} y={300} size={70} color={GOLD_SOFT} opacity={a} glow>
					2000.8
				</Txt>
			</Frame>
		);
	}
	return (
		<Frame bg="night" push={0.05} origin={[960, 520]}>
			<rect x={0} y={0} width={1920} height={1080} fill="#06080e" />
			<rect x={700} y={260} width={520} height={420} rx={30} fill="#3a3a3a" />
			<rect x={740} y={290} width={440} height={330} rx={16} fill="#9fb8e8" opacity={0.75 + 0.15 * Math.sin(t / 4)} />
			<path d="M740,620 L300,1080 L1620,1080 L1180,620 Z" fill="#9fb8e8" opacity={0.06} />
			{[0, 1, 2].map((i) => (
				<g key={i} transform={`translate(${720 + i * 240} 960)`} fill="#03040a">
					<circle cx={0} cy={-170} r={50} />
					<rect x={-80} y={-120} width={160} height={160} rx={40} />
				</g>
			))}
			<g opacity={a}>
				<circle cx={960} cy={455} r={60} fill="#000" opacity={0.5} />
			</g>
		</Frame>
	);
};

// 番組の結論：時空のゆがみの中に現れる村
export const TimeWarp: React.FC = () => {
	const {t, ph} = useBeat();
	const a = ph(0.1, 0.8);
	return (
		<Frame bg="none" push={0.1}>
			<rect x={0} y={0} width={1920} height={1080} fill="#0a0614" />
			{new Array(14).fill(0).map((_, i) => (
				<ellipse key={i} cx={960} cy={540} rx={80 + i * 70} ry={50 + i * 40} fill="none" stroke={i % 2 ? '#7a5ae8' : '#3a8ae8'} strokeWidth={6} opacity={0.35} transform={`rotate(${t * (i % 2 ? 0.6 : -0.4) + i * 12} 960 540)`} />
			))}
			<g opacity={a} transform={`translate(960 600) scale(${0.4 + a * 0.6})`}>
				{[-180, 0, 180].map((x, i) => (
					<g key={i} transform={`translate(${x} 0)`}>
						<path d="M-70,0 L-70,-70 L0,-120 L70,-70 L70,0 Z" fill="#1a1426" />
						<rect x={-16} y={-50} width={32} height={26} fill="#ffcf7a" opacity={0.7} />
					</g>
				))}
			</g>
		</Frame>
	);
};

// 平成の大合併：日本じゅうの村の名札が、ひとつずつ消えていく
export const VanishingNames: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0.05, 0.95, (v) => v);
	return (
		<Frame bg="ink" push={0.03}>
			<Dust t={t} n={20} />
			{new Array(84).fill(0).map((_, i) => {
				const x = 190 + (i % 14) * 110;
				const y = 230 + Math.floor(i / 14) * 100;
				const goneAt = r(`vn${i}`);
				const gone = interpolate(q - goneAt * 0.9, [0, 0.08], [0, 1], clamp);
				return (
					<g key={i} transform={`translate(${x} ${y + gone * 40})`} opacity={1 - gone}>
						<rect x={-45} y={-34} width={90} height={60} rx={6} fill="#e8dcbc" stroke="#6a5432" strokeWidth={3} />
						<text x={0} y={8} textAnchor="middle" fontFamily={MINCHO} fontWeight={800} fontSize={28} fill="#3a2a1a">
							村
						</text>
					</g>
				);
			})}
			<Txt x={1700} y={180} size={56} color={GOLD_SOFT} opacity={ph(0.1, 0.3)} glow>
				1999〜
			</Txt>
		</Frame>
	);
};

// 筑豊の炭鉱から、夜の山へ逃げる男（ケツワリ）
export const CoalEscape: React.FC = () => {
	const {t, ph} = useBeat();
	const q = ph(0, 1, (v) => v);
	return (
		<Frame bg="night" push={0.04} pan={-160}>
			<Stars t={t} n={60} h={300} />
			<path d="M0,620 C500,560 1300,600 1920,540 L1920,1080 L0,1080 Z" fill="#0c0e12" />
			{/* 立て坑のやぐら */}
			<g transform="translate(400 640)" stroke="#2a2a2a" strokeWidth={10} fill="none">
				<path d="M-120,0 L-40,-380 L40,-380 L120,0" />
				<path d="M-90,-120 L90,-120 M-70,-240 L70,-240" />
				<circle cx={0} cy={-400} r={50} />
			</g>
			<path d="M200,640 L200,560 L340,560 L340,640 Z" fill="#1a1a1a" />
			<Sil x={700 + q * 900} y={900 - q * 160} s={0.42} rim="#cfe0ff">
				<Person t={t} />
			</Sil>
		</Frame>
	);
};

// 二つの記録：1691年か、1776年か
export const TwoDates: React.FC = () => {
	const {t, ph} = useBeat();
	return (
		<Frame bg="hall" push={0.04}>
			<Dust t={t} n={20} />
			{[
				[560, 1691, '墓碑銘・犬鳴山古実'],
				[1360, 1776, '角川日本地名大辞典'],
			].map(([x, y, s], i) => (
				<g key={i} opacity={ph(0.05 + i * 0.25, 0.25 + i * 0.25)} transform={`translate(${x} 500) rotate(${i ? 3 : -3})`}>
					<rect x={-300} y={-260} width={600} height={520} fill="#e8dcbc" stroke="#6a5432" strokeWidth={6} />
					<Txt x={0} y={-40} size={140} color="#2a1a10">
						{String(y)}
					</Txt>
					<Txt x={0} y={120} size={40} color="#4a3a24">
						{String(s)}
					</Txt>
				</g>
			))}
			<Txt x={960} y={540} size={160} color={SHU_SOFT} opacity={ph(0.6, 0.85)} glow>
				？
			</Txt>
		</Frame>
	);
};

// 最終評議：日本最恐の地を量る天秤（どちらにも傾き切らない）
export const FearScales: React.FC = () => {
	const {t, ph} = useBeat();
	const tilt = Math.sin(t / 30) * 6 * ph(0.2, 0.6);
	return (
		<Frame bg="ink" push={0.04}>
			<Dust t={t} n={24} />
			<rect x={950} y={360} width={20} height={480} fill={GOLD} />
			<rect x={800} y={830} width={320} height={30} rx={10} fill={GOLD} />
			<g transform={`rotate(${tilt} 960 380)`}>
				<rect x={460} y={370} width={1000} height={16} fill={GOLD} />
				{[
					[520, '犬鳴村', '#cfe0ff'],
					[1400, '杉沢村', '#ffd0c8'],
				].map(([x, n, c], i) => (
					<g key={i} transform={`rotate(${-tilt} ${x} 380)`}>
						<line x1={Number(x)} y1={380} x2={Number(x) - 110} y2={620} stroke={GOLD} strokeWidth={3} />
						<line x1={Number(x)} y1={380} x2={Number(x) + 110} y2={620} stroke={GOLD} strokeWidth={3} />
						<path d={`M${Number(x) - 150},620 L${Number(x) + 150},620 Q${x},700 ${Number(x) - 150},620 Z`} fill={GOLD} />
						<Txt x={Number(x)} y={560} size={56} color={String(c)} glow>
							{String(n)}
						</Txt>
					</g>
				))}
			</g>
		</Frame>
	);
};

