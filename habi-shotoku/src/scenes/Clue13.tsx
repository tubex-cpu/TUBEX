import {Beat, Shots} from '../components/Beat';
import {BurningRecords, IsshiIncident} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue13Captions as c} from '../data/captions';

// 聖徳太子は、日本の歴史書をつくった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue13 = () => (
	<SceneFrame captions={c} voice="Clue13" label="第13の手がかり" title="聖徳太子は、日本の歴史書をつくった？">
			<Beat name="日本書紀によれば、620年、皇太" captions={c} from={0} startMs={0} endMs={10643}>
				<Shots>
					<Photo id="umako" move="in" />
					<Tableau set="palace" cast={[{k: "prince", x: 620, s: 0.62}, {k: "king", x: 1300, s: 0.64, flip: true}]} props={[{k: "scroll", x: 960, y: 640, s: 0.6, front: true, at: 0.1}, {k: "books", x: 960, y: 900, s: 0.6}]} />
				</Shots>
			</Beat>
			<Beat name="これが本当なら、日本で最初の歴史" captions={c} from={0} startMs={10643} endMs={17182}>
				<Tableau set="archive" props={[{k: "books", x: 960, y: 900, s: 1.2, v: 9}, {k: "glow", x: 960, y: 600, s: 1.0}]} cam="rise" />
			</Beat>
			<Beat name="だが、この天皇記と国記は、いまに" captions={c} from={0} startMs={17182} endMs={34238}>
				<Shots>
					<BurningRecords />
					<Photo id="iruka-kill" move="in" />
					<Photo id="iruka-tonomine" move="in" />
				</Shots>
			</Beat>
			<Beat name="だが、船史恵尺という人物が、焼か" captions={c} from={0} startMs={34238} endMs={43177}>
				<Shots>
					<IsshiIncident />
					<Tableau set="burning" cast={[{k: "person", x: 760, s: 0.62, walk: -200}]} props={[{k: "scroll", x: 900, y: 620, s: 0.4, front: true, drift: -200}]} />
				</Shots>
			</Beat>
			<Beat name="太子と馬子がまとめた歴史書に、何" captions={c} from={0} startMs={43177} endMs={51795}>
				<Shots>
					<Photo id="asukadera" move="in" />
					<Tableau set="night" props={[{k: "chest", x: 960, y: 820, s: 1.2, at: 0.1}, {k: "smoke", x: 960, y: 820, s: 1}]} />
				</Shots>
				<Emphasis text={"[天皇記]は、どこへ消えた"} variant="band" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={51795} endMs={57453}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={57453} endMs={64211}>
				<JudgeTalk shot="court-listen" framing="left" verdict="insufficient" />
			</Beat>
			<Beat name="では、記録がこれほど食い違うなら" captions={c} from={0} startMs={64211} endMs={71166}>
				<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.66, enter: "fade", gone: 0.75}]} cam="pull" />
			</Beat>
	</SceneFrame>
);
