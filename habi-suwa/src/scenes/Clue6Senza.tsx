import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue6SenzaCaptions as c} from '../data/captions';

// 下社の神は、半年ごとに引っ越している？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue6Senza = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue6Senza" label="第6の手がかり" title="下社の神は、半年ごとに引っ越している？">
			<Beat name="二つの宮を行き来する神" captions={c} from={0} to={0}>
				<Stage>
					<ReliefMap view='suwa' zoom={4} focus={P.akimiya} pins={[{at: P.harumiya, name: '春宮', big: true, t: 6, dx: -90}, {at: P.akimiya, name: '秋宮', big: true, t: 20, dx: 90}]} lines={[{pts: [P.akimiya, P.harumiya], t: 34, len: 30, color: '#ffd27a', arrow: true, bend: 0.25}, {pts: [P.harumiya, P.akimiya], t: 60, len: 30, color: '#bfe8ff', arrow: true, bend: 0.25}]} />
				</Stage>
			</Beat>
			<Beat name="2月1日 遷座祭" captions={c} from={1} to={1}>
				<Photo id="c06-akimiya-torii" move="in" />
				<Emphasis text={"[2月]1日 遷座祭"} variant="stamp" />
			</Beat>
			<Beat name="8月1日 お舟祭" captions={c} from={2} to={3}>
				<Photo id="c06-harumiya-kaguraden" move="left" />
			</Beat>
			<Beat name="わずか1か月で？" captions={c} from={4} to={5}>
				<Stage>
					<TimeBar stops={[{label: '6月30日', sub: '御作田社で田植え'}, {label: '8月1日', sub: '実った稲を供える', accent: true}]} tone='moss' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={6} to={8}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 6, 7, fps)} />
			</Beat>
			<Beat name="上社が拝む山は？" captions={c} from={9}>
				<Stage>
					<Land sky='morning' clouds={2} mtns={[{y: 520, amp: 260, seed: 'mr', n: 6}]} lake={{top: 700}} shore='right' shrine={{x: 1600, y: 930, s: 0.6}} move='in' />
				</Stage>
				<Emphasis text={"上社が拝む[山]は？"} variant="type" />
			</Beat>
		</SceneFrame>
	);
};
