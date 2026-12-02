// 確認用（静止画で場面のイラストを見る）。本編の書き出しには使わない
import {AbsoluteFill, Composition, registerRoot, Sequence} from 'remotion';
import {BeatLength} from './components/Cinema';
import {CursedRelic, YenNote, ClothLength, PixelZoom, PoemSlips, Tableau} from './components/ShotokuScenes';
import './theme';

const items = [
	<CursedRelic key="a" />,
	<YenNote key="b" />,
	<ClothLength key="c" />,
	<Tableau key="d" set="road" cast={[{k: 'prince', x: 760, s: 0.6, pose: 1}, {k: 'lying', x: 1180, s: 0.7}]} props={[{k: 'robe', x: 1160, y: 820, s: 1, at: 0.4}]} />,
	<Tableau key="e" set="study" cast={[{k: 'scholarwrite', x: 600, s: 0.75}]} props={[{k: 'books', x: 300, y: 660, s: 0.7}, {k: 'paper', x: 760, y: 600, s: 0.5, front: true}]} />,
	<Tableau key="f" set="sui" cast={[{k: 'king', x: 960, s: 0.7}, {k: 'envoybow', x: 520, s: 0.55, pose: 1}, {k: 'soldier', x: 1500, s: 0.6, flip: true}]} props={[{k: 'letter', x: 740, y: 560, s: 0.4, front: true}]} />,
	<Tableau key="g" set="palace" cast={[{k: 'empress', x: 960, s: 0.6}, {k: 'prince', x: 560, s: 0.6}, {k: 'person', x: 1400, s: 0.55, flip: true}]} props={[{k: 'scroll', x: 960, y: 300, s: 0.6}]} />,
	<Tableau key="h" set="lab" cast={[{k: 'scholar', x: 500, s: 0.7}]} props={[{k: 'disc', x: 1000, y: 560, s: 0.9}]} />,
	<PixelZoom key="i" />,
	<PoemSlips key="j" />,
	<Tableau key="k" set="tombnight" cast={[{k: 'person', x: 600, s: 0.6}]} props={[{k: 'mound', x: 1220, y: 820, s: 1}]} />,
	<Tableau key="l" set="burning" cast={[{k: 'soldier', x: 500, s: 0.6}, {k: 'king', x: 1300, s: 0.6, flip: true}]} props={[{k: 'scroll', x: 1000, y: 700, s: 0.5, front: true}]} />,
];
const Test = () => (
	<AbsoluteFill>
		{items.map((it, i) => (
			<Sequence key={i} from={i * 200} durationInFrames={200}>
				<BeatLength.Provider value={200}>{it}</BeatLength.Provider>
			</Sequence>
		))}
	</AbsoluteFill>
);
registerRoot(() => <Composition id="Test" component={Test} durationInFrames={items.length * 200} fps={30} width={1920} height={1080} />);
