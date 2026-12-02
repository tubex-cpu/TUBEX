import {Beat, Shots} from '../components/Beat';
import {CraftsmenPrayer, PilgrimsOpenDoor} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue24Captions as c} from '../data/captions';

// 聖徳太子は、いまも祈られている？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue24 = () => (
	<SceneFrame captions={c} voice="Clue24" label="第24の手がかり" title="聖徳太子は、いまも祈られている？">
			<Beat name="大阪の四天王寺。日本書紀が、聖徳" captions={c} from={0} startMs={0} endMs={6366}>
				<Photo id="shitennoji" move="in" />
			</Beat>
			<Beat name="ここでは毎年11月22日、番匠堂" captions={c} from={0} startMs={6366} endMs={14163}>
				<Shots>
					<CraftsmenPrayer />
					<Photo id="carpenter-square" move="in" crop={[48, 55, 3.5]} />
				</Shots>
			</Beat>
			<Beat name="太子は、寺を建てる大工や職人たち" captions={c} from={0} startMs={14163} endMs={20627}>
				<Photo id="tamamushi-detail" move="in" />
			</Beat>
			<Beat name="そして夢殿の救世観音も、いまは春" captions={c} from={0} startMs={20627} endMs={29043}>
				<Shots>
					<PilgrimsOpenDoor />
					<Tableau set="village" cast={[{k: "person", x: 500, s: 0.56, walk: 300}, {k: "woman", x: 700, s: 0.54, walk: 300}, {k: "child", x: 880, s: 0.58, walk: 300}]} props={[{k: "gate", x: 1500, y: 900, s: 0.9}]} cam="panL" />
				</Shots>
			</Beat>
			<Beat name="かつて布で封じられていた仏は、い" captions={c} from={0} startMs={29043} endMs={35358}>
				<Photo id="yumedono-3" move="in" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={35358} endMs={40547}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={40547} endMs={46355}>
				<JudgeTalk shot="court-bow" framing="face" verdict="proven" />
			</Beat>
			<Beat name="これで、すべての手がかりがそろっ" captions={c} from={0} startMs={46355} endMs={50233}>
				<Tableau set="templein" cast={[{k: "prayer", x: 700, s: 0.6}, {k: "prayer", x: 1220, s: 0.6, flip: true}]} props={[{k: "cocoon", x: 960, y: 880, s: 0.55}, {k: "glow", x: 960, y: 500, s: 1.0}]} />
			</Beat>
	</SceneFrame>
);
