import {Beat, Shots} from '../components/Beat';
import {BlackHorseFuji} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, YearMark} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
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
				<Emphasis text={"[300年後]の伝記"} variant="stamp" />
			</Beat>
			<Beat name="598年、諸国から、よい馬が献上" captions={c} from={0} startMs={9523} endMs={19465}>
				<Shots>
					<YearMark year={598} text={"甲斐の国から、黒い馬"} sub={"4本の脚だけが白い"} from={590} />
					<ReliefMap view="japan" pins={[{at: P.kai, name: "甲斐", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} />
				</Shots>
			</Beat>
			<Beat name="太子は、この馬を、神の馬だと見抜" captions={c} from={0} startMs={19465} endMs={23315}>
				<Photo id="kurokoma-fuji" move="in" crop={[60, 30, 1.5]} />
				<Emphasis text={"[神の馬]"} variant="type" />
			</Beat>
			<Beat name="秋、太子がこの黒駒に乗ると、馬は" captions={c} from={0} startMs={23315} endMs={29545}>
				<BlackHorseFuji />
				<Emphasis text={"馬は[天]に駆け上がった"} variant="slide" />
			</Beat>
			<Beat name="富士山を越え、信濃の国まで行き、" captions={c} from={0} startMs={29545} endMs={35977}>
				<ReliefMap view="chubu" pins={[{at: P.fuji, name: "富士山", big: true, t: 12}, {at: P.suwa, name: "信濃", t: 26}]} lines={[{pts: [P.kai, P.fuji, P.suwa], t: 20, arrow: true}]} />
			</Beat>
			<Beat name="空を飛ぶ馬の話は、伝暦より前の、" captions={c} from={0} startMs={35977} endMs={47102}>
				<Shots>
					<Photo id="kurokoma-fuji" move="in" crop={[85, 15, 3.0]} />
					<InkWord word={"日本書紀には、一行もない"} />
				</Shots>
				<Emphasis text={"[空を飛ぶ馬]"} variant="band" />
			</Beat>
			<Beat name="いまも、斑鳩の町は、この黒駒を、" captions={c} from={0} startMs={47102} endMs={53267}>
				<Photo id="kurokoma-fuji" move="out" crop={[80, 22, 2.0]} />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={53267} endMs={58925}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={58925} endMs={64051}>
				<JudgeTalk shot="court-think" framing="wide" verdict="insufficient" />
			</Beat>
			<Beat name="では、日本書紀そのものに書かれた" captions={c} from={0} startMs={64051} endMs={70866}>
				<InkWord word={"日本書紀の、いちばん不思議な話"} />
			</Beat>
	</SceneFrame>
);
