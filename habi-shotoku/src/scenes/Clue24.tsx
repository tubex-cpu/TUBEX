import {Beat, Shots} from '../components/Beat';
import {CraftsmenPrayer, PilgrimsOpenDoor} from '../components/ShotokuArt';
import {InkWord, JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue24Captions as c} from '../data/captions';

// 聖徳太子は、いまも祈られている？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue24 = () => (
	<SceneFrame captions={c} voice="Clue24" label="第24の手がかり" title="聖徳太子は、いまも祈られている？">
			<Beat name="大阪の四天王寺。日本書紀が、聖徳" captions={c} from={0} startMs={0} endMs={6366}>
				<Photo id="shitennoji" move="in" />
				<Emphasis text={"太子が[建て始めた]寺"} variant="type" />
			</Beat>
			<Beat name="ここでは毎年11月22日、番匠堂" captions={c} from={0} startMs={6366} endMs={14163}>
				<CraftsmenPrayer />
				<Emphasis text={"毎年[11月22日]"} variant="slide" />
			</Beat>
			<Beat name="太子は、寺を建てる大工や職人たち" captions={c} from={0} startMs={14163} endMs={20627}>
				<Photo id="tamamushi-detail" move="in" />
				<Emphasis text={"[職人]の守り神"} variant="band" />
			</Beat>
			<Beat name="そして夢殿の救世観音も、いまは春" captions={c} from={0} startMs={20627} endMs={29043}>
				<Shots>
					<PilgrimsOpenDoor />
					<InkWord word={"春と秋、年2回"} />
				</Shots>
			</Beat>
			<Beat name="かつて布で封じられていた仏は、い" captions={c} from={0} startMs={29043} endMs={35262}>
				<Photo id="yumedono-3" move="in" />
				<Emphasis text={"[会いに行ける]仏"} variant="stamp" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={35262} endMs={40451}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={40451} endMs={46259}>
				<JudgeTalk shot="court-bow" framing="face" verdict="proven" />
			</Beat>
			<Beat name="これで、すべての手がかりがそろっ" captions={c} from={0} startMs={46259} endMs={50133}>
				<InkWord word={"すべての手がかりが、そろった"} hue="#f3d58a" />
			</Beat>
	</SceneFrame>
);
