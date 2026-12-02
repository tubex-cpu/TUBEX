import {Beat, Shots} from '../components/Beat';
import {BlackHorseFuji} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue8Captions as c} from '../data/captions';

// 聖徳太子は、黒い馬で富士山を越えた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue8 = () => (
	<SceneFrame captions={c} voice="Clue8" label="第8の手がかり" title="聖徳太子は、黒い馬で富士山を越えた？">
			<Beat name="太子が亡くなってから、およそ30" captions={c} from={0} startMs={0} endMs={9523}>
				<Shots>
					<Photo id="eden-1" move="in" />
					<Photo id="eden-1" move="in" crop={[30, 40, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="598年、諸国から、よい馬が献上" captions={c} from={0} startMs={9523} endMs={19465}>
				<Shots>
					<Tableau set="palace" cast={[{k: "prince", x: 600, s: 0.6}, {k: "horse", x: 1240, s: 0.8}]} props={[{k: "lantern", x: 300, y: 900, s: 1}]} />
					<ReliefMap view="japan" pins={[{at: P.kai, name: "甲斐", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} />
				</Shots>
			</Beat>
			<Beat name="太子は、この馬を、神の馬だと見抜" captions={c} from={0} startMs={19465} endMs={23315}>
				<Photo id="kurokoma-fuji" move="in" crop={[80, 8, 1.6]} />
			</Beat>
			<Beat name="秋、太子がこの黒駒に乗ると、馬は" captions={c} from={0} startMs={23315} endMs={29545}>
				<BlackHorseFuji />
			</Beat>
			<Beat name="富士山を越え、信濃の国まで行き、" captions={c} from={0} startMs={29545} endMs={35977}>
				<ReliefMap view="chubu" pins={[{at: P.fuji, name: "富士山", big: true, t: 12}, {at: P.suwa, name: "信濃", t: 26}]} lines={[{pts: [P.kai, P.fuji, P.suwa], t: 20, arrow: true}]} />
			</Beat>
			<Beat name="空を飛ぶ馬の話は、伝暦より前の、" captions={c} from={0} startMs={35977} endMs={47102}>
				<Shots>
					<Photo id="kurokoma-fuji" move="in" crop={[40, 40, 1.4]} />
					<Tableau set="archive" props={[{k: "scroll", x: 700, y: 520, s: 0.8, v: 8}, {k: "scroll", x: 1260, y: 520, s: 0.8, v: 5, at: 0.3}]} />
				</Shots>
			</Beat>
			<Beat name="いまも、斑鳩の町は、この黒駒を、" captions={c} from={0} startMs={47102} endMs={53267}>
				<Photo id="kurokoma-fuji" move="out" crop={[20, 70, 1.5]} />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={53267} endMs={58925}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={58925} endMs={64051}>
				<JudgeTalk shot="court-think" framing="wide" verdict="insufficient" />
			</Beat>
			<Beat name="では、日本書紀そのものに書かれた" captions={c} from={0} startMs={64051} endMs={70866}>
				<Tableau set="tombnight" props={[{k: "mound", x: 1100, y: 860, s: 1.0}]} cam="pull" />
			</Beat>
	</SceneFrame>
);
