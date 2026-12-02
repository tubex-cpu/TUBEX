import {Beat, Shots} from '../components/Beat';
import {HeightCompare} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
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
			<Beat name="高さ、およそ179センチ。古い人" captions={c} from={0} startMs={8499} endMs={23390}>
				<Shots>
					<HeightCompare />
					<Tableau set="village" cast={[{k: "person", x: 520, s: 0.55}, {k: "woman", x: 760, s: 0.5}, {k: "prince", x: 1180, s: 0.66, lit: true}, {k: "person", x: 1500, s: 0.53, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="太子の背丈を写したという仏は、も" captions={c} from={0} startMs={23390} endMs={27486}>
				<Photo id="shaka-1910" move="in" />
			</Beat>
			<Beat name="法隆寺の金堂の本尊、釈迦三尊像の" captions={c} from={0} startMs={27486} endMs={35177}>
				<Shots>
					<Photo id="shaka-inscription" move="in" />
					<Photo id="shaka-inscription" move="in" crop={[50, 50, 1.6]} />
				</Shots>
			</Beat>
			<Beat name="そこには、太子が病に倒れたとき、" captions={c} from={0} startMs={35177} endMs={44713}>
				<Shots>
					<Tableau set="palace" cast={[{k: "lying", x: 760, s: 0.7}, {k: "womankneel", x: 1180, s: 0.7}, {k: "child", x: 1460, s: 0.6, flip: true}]} props={[{k: "bed", x: 760, y: 900, s: 0.9}, {k: "lantern", x: 320, y: 900, s: 1}]} />
					<Photo id="shaka-ogawa" move="in" />
				</Shots>
			</Beat>
			<Beat name="太子の背丈を写した仏が、法隆寺に" captions={c} from={0} startMs={44713} endMs={49694}>
				<Photo id="shaka-ogawa" move="in" crop={[50, 30, 1.6]} />
			</Beat>
			<Beat name="だが、救世観音が太子の背丈を写し" captions={c} from={0} startMs={49694} endMs={56766}>
				<Photo id="guze-1900" move="out" crop={[45, 50, 1.15]} />
			</Beat>
			<Beat name="太子を救世観音の生まれ変わりとす" captions={c} from={0} startMs={56766} endMs={70035}>
				<Shots>
					<Tableau set="archive" cast={[{k: "monkpray", x: 560, s: 0.58}]} props={[{k: "scroll", x: 1180, y: 540, s: 0.85, v: 10, at: 0.1}]} />
					<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.66, gone: 0.45}]} props={[{k: "kannon", x: 960, y: 900, s: 0.6, at: 0.5}, {k: "glow", x: 960, y: 500, s: 1.0}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={70035} endMs={75693}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={75693} endMs={81641}>
				<JudgeTalk shot="court-verdict" framing="right" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子の姿として伝わる仏を、" captions={c} from={0} startMs={81641} endMs={88866}>
				<Photo id="guze-1900" move="in" crop={[40, 30, 1.15]} />
			</Beat>
	</SceneFrame>
);
