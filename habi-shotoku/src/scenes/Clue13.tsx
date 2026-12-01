import {Beat, Shots} from '../components/Beat';
import {BurningRecords, IsshiIncident} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, YearMark} from '../components/ShotokuKit';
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
					<YearMark year={620} text={"天皇記・国記"} sub={"太子と蘇我馬子がまとめる"} from={604} />
					<Quote src={"日本書紀"} text={"天皇記及び国記／臣連伴造国造百八十部／并て公民等の本記"} />
				</Shots>
			</Beat>
			<Beat name="これが本当なら、日本で最初の歴史" captions={c} from={0} startMs={10643} endMs={17182}>
				<InkWord word={"日本で最初の歴史書？"} />
			</Beat>
			<Beat name="だが、この天皇記と国記は、いまに" captions={c} from={0} startMs={17182} endMs={34238}>
				<Shots>
					<BurningRecords />
					<Photo id="iruka-tonomine" move="in" />
					<Photo id="ishibutai" move="in" />
				</Shots>
				<Emphasis text={"[歴史書]を自ら焼いた"} variant="type" />
			</Beat>
			<Beat name="だが、船史恵尺という人物が、焼か" captions={c} from={0} startMs={34238} endMs={43155}>
				<Shots>
					<IsshiIncident />
					<Quote src={"日本書紀"} text={"船史恵尺／焼かるる国記を取りて"} tone="gold" />
				</Shots>
				<Emphasis text={"焼かれる[国記]を取り出す"} variant="slide" />
			</Beat>
			<Beat name="太子と馬子がまとめた歴史書に、何" captions={c} from={0} startMs={43155} endMs={51774}>
				<Shots>
					<Photo id="asukadera" move="in" />
					<InkWord word={"名前のほかに、何も残っていない"} />
				</Shots>
				<Emphasis text={"[何]が書かれていたのか"} variant="band" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={51774} endMs={57432}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={57432} endMs={64190}>
				<JudgeTalk shot="court-listen" framing="left" verdict="insufficient" />
			</Beat>
			<Beat name="では、記録がこれほど食い違うなら" captions={c} from={0} startMs={64190} endMs={71166}>
				<InkWord word={"聖徳太子は、本当にいたのか"} hue="#ff9b5e" />
			</Beat>
	</SceneFrame>
);
