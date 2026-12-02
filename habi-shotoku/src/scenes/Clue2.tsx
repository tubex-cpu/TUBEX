import {Beat, Shots} from '../components/Beat';
import {YearsHidden} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue2Captions as c} from '../data/captions';

// 救世観音は、200年以上、誰も見ていなかった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue2 = () => (
	<SceneFrame captions={c} voice="Clue2" label="第2の手がかり" title="救世観音は、200年以上、誰も見ていなかった？">
			<Beat name="フェノロサの記録には、この像は、" captions={c} from={0} startMs={0} endMs={7518}>
				<Tableau set="study" cast={[{k: "westerner", x: 600, s: 0.66}]} props={[{k: "paper", x: 600, y: 560, s: 0.55, front: true, at: 0.05}, {k: "books", x: 1500, y: 880, s: 0.7}]} />
			</Beat>
			<Beat name="だが、この200年という数字は、" captions={c} from={0} startMs={7518} endMs={14633}>
				<Tableau set="templein" cast={[{k: "elder", x: 620, s: 0.62, lit: true}, {k: "westerner", x: 1360, s: 0.64, flip: true}]} props={[{k: "altar", x: 960, y: 900, s: 0.9}]} />
			</Beat>
			<Beat name="記録をたどると、救世観音は、鎌倉" captions={c} from={0} startMs={14633} endMs={24371}>
				<Shots>
					<YearsHidden />
					<Tableau set="archive" cast={[{k: "monkpray", x: 760, s: 0.55}]} props={[{k: "scroll", x: 1260, y: 560, s: 0.8, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="平安時代の終わりには、僧侶でさえ" captions={c} from={0} startMs={24371} endMs={30462}>
				<Tableau set="mist" cast={[{k: "monk", x: 640, s: 0.6, pose: 0.5}, {k: "monk", x: 1280, s: 0.58, flip: true, pose: 0.3}]} props={[{k: "gate", x: 960, y: 900, s: 1.2}]} focus={[960, 560]} />
			</Beat>
			<Beat name="では、この仏は、本当は何百年、闇" captions={c} from={0} startMs={30462} endMs={35998}>
				<Tableau set="night" props={[{k: "hall", x: 960, y: 900, s: 1.1}, {k: "moon", x: 1600, y: 170, s: 1}]} cam="pull" />
			</Beat>
			<Beat name="扉が開かれた年にも、1884年の" captions={c} from={0} startMs={35998} endMs={44382}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholarwrite", x: 1300, s: 0.7, flip: true}]} props={[{k: "paper", x: 700, y: 520, s: 0.9, v: 4, at: 0.05}]} />
					<Tableau set="meiji" cast={[{k: "westerner", x: 700, s: 0.62}, {k: "youth", x: 1200, s: 0.56, flip: true}]} props={[{k: "lantern", x: 1600, y: 900, s: 1}]} />
				</Shots>
			</Beat>
			<Beat name="開ければ雷が落ちる、という話もよ" captions={c} from={0} startMs={44382} endMs={52446}>
				<Shots>
					<Tableau set="tombnight" props={[{k: "rain", x: 960, y: 900, s: 1}, {k: "hall", x: 960, y: 900, s: 1.0}]} tint="#a8c0ff" />
					<Tableau set="archive" cast={[{k: "scholar", x: 960, s: 0.62}]} props={[{k: "books", x: 500, y: 900, s: 0.8}, {k: "books", x: 1420, y: 900, s: 0.8, v: 4}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={52446} endMs={58104}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={58104} endMs={69257}>
				<Shots>
					<JudgeTalk shot="court-think" framing="left" verdict="insufficient" />
					<JudgeTalk shot="court-verdict" framing="face" verdict="insufficient" />
				</Shots>
			</Beat>
			<Beat name="では、なぜ、この仏は、聖徳太子の" captions={c} from={0} startMs={69257} endMs={76200}>
				<Photo id="shoryoin-taishi" move="in" />
			</Beat>
	</SceneFrame>
);
