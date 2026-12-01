import {Beat, Shots} from '../components/Beat';
import {HeightCompare} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue3Captions as c} from '../data/captions';

// 救世観音は、聖徳太子の等身の像？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue3 = () => (
	<SceneFrame captions={c} voice="Clue3" label="第3の手がかり" title="救世観音は、聖徳太子の等身の像？">
			<Beat name="法隆寺は、救世観音を、聖徳太子と" captions={c} from={0} startMs={0} endMs={8499}>
				<Shots>
					<Photo id="guze-1900" move="up" />
					<Photo id="guze-1900" move="in" crop={[45, 12, 1.25]} />
				</Shots>
			</Beat>
			<Beat name="高さ、およそ179センチ。飛鳥時" captions={c} from={0} startMs={8499} endMs={15198}>
				<NumberShot to={179} unit={"センチ"} caption={"飛鳥時代としては、かなりの長身"} from={150} />
			</Beat>
			<Beat name="太子の背丈を写したという仏は、も" captions={c} from={0} startMs={15198} endMs={19294}>
				<Photo id="shaka-1910" move="in" />
			</Beat>
			<Beat name="法隆寺の金堂の本尊、釈迦三尊像の" captions={c} from={0} startMs={19294} endMs={26985}>
				<Shots>
					<Photo id="shaka-inscription" move="in" />
					<NumberShot to={196} unit={"字"} caption={"光背に刻まれた文字"} />
				</Shots>
				<Emphasis text={"光背に刻まれた[196字]"} variant="band" />
			</Beat>
			<Beat name="そこには、太子が病に倒れたとき、" captions={c} from={0} startMs={26985} endMs={36521}>
				<Shots>
					<Quote src={"光背の銘文"} text={"妃と王子たち／太子の背丈と同じ／釈迦の像をつくると誓う"} tone="gold" />
					<Photo id="shaka-ogawa" move="in" />
				</Shots>
			</Beat>
			<Beat name="太子の背丈を写した仏が、法隆寺に" captions={c} from={0} startMs={36521} endMs={41406}>
				<HeightCompare />
				<Emphasis text={"太子の背丈の仏が\n[二つ]"} variant="stamp" />
			</Beat>
			<Beat name="だが、救世観音が太子の背丈を写し" captions={c} from={0} startMs={41406} endMs={48478}>
				<Photo id="guze-1900" move="out" crop={[45, 50, 1.15]} />
			</Beat>
			<Beat name="太子を救世観音の生まれ変わりとす" captions={c} from={0} startMs={48478} endMs={61747}>
				<Shots>
					<InkWord word={"聖徳太子伝暦"} sub={"10世紀のはじめの伝記"} />
					<NumberShot to={300} unit={"年後"} caption={"太子が亡くなってから"} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={61747} endMs={67405}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={67405} endMs={73353}>
				<JudgeTalk shot="court-verdict" framing="right" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子の姿として伝わる仏を、" captions={c} from={0} startMs={73353} endMs={80566}>
				<Photo id="guze-1900" move="in" crop={[40, 30, 1.15]} />
			</Beat>
	</SceneFrame>
);
