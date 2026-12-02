import {Beat, Shots} from '../components/Beat';
import {MotherWifePrince, ThreeDeaths} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue18Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 聖徳太子と母と妃は、2か月のうちに相次いで亡くなった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue18 = () => (
	<SceneFrame captions={c} voice="Clue18" label="第18の手がかり" title="聖徳太子と母と妃は、2か月のうちに相次いで亡くなった？">
			<Beat name="日本書紀は、聖徳太子が、621年" captions={c} from={0} startMs={0} endMs={8819}>
				<Shots>
					<Tableau set="palace" cast={[{k: "lying", x: 960, s: 0.74}]} props={[{k: "bed", x: 960, y: 900, s: 0.95}, {k: "lantern", x: 500, y: 900, s: 1}, {k: "lantern", x: 1420, y: 900, s: 1}]} focus={[960, 760]} />
					<Photo id="shaka-1900" move="in" crop={[50, 80, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="ところが、法隆寺の金堂の釈迦三尊" captions={c} from={0} startMs={8819} endMs={15454}>
				<Photo id="shaka-1900" move="in" />
			</Beat>
			<Beat name="その銘文によれば、621年の12" captions={c} from={0} startMs={15454} endMs={21673}>
				<Tableau set="village" cast={[{k: "prayer", x: 600, s: 0.6}, {k: "prayer", x: 1320, s: 0.6, flip: true}]} props={[{k: "smoke", x: 960, y: 900, s: 1}, {k: "altar", x: 960, y: 900, s: 0.7}]} />
			</Beat>
			<Beat name="翌年の正月、太子が病に倒れ、看病" captions={c} from={0} startMs={21673} endMs={31443}>
				<Shots>
					<MotherWifePrince />
					<Tableau set="palace" cast={[{k: "womankneel", x: 1100, s: 0.66}]} props={[{k: "bed", x: 760, y: 900, s: 0.9}, {k: "lantern", x: 1600, y: 900, s: 1}]} />
				</Shots>
			</Beat>
			<Beat name="そして、2月21日に妃が、その翌" captions={c} from={0} startMs={31443} endMs={40766}>
				<Shots>
					<Tableau set="night" props={[{k: "lantern", x: 760, y: 900, s: 1}, {k: "lantern", x: 1160, y: 900, s: 1}, {k: "moon", x: 1600, y: 170, s: 1}]} cam="pull" />
					<Photo id="shaka-1900" move="in" crop={[50, 20, 2.0]} />
				</Shots>
			</Beat>
			<Beat name="母、妃、そして太子。わずか2か月" captions={c} from={0} startMs={40766} endMs={48329}>
				<ThreeDeaths />
			</Beat>
			<Beat name="太子が亡くなった日を2月22日と" captions={c} from={0} startMs={48329} endMs={56211}>
				<Photo id="tenjukoku" move="in" />
			</Beat>
			<Beat name="妃の橘大郎女が、太子が生まれ変わ" captions={c} from={0} startMs={56211} endMs={66921}>
				<Shots>
					<Photo id="chuguji" move="in" />
					<Photo id="tenjukoku-man" move="in" />
				</Shots>
			</Beat>
			<Beat name="その銘文には、太子が残した言葉も" captions={c} from={0} startMs={66921} endMs={77385}>
				<Shots>
					<Photo id="tenjukoku" move="in" crop={[50, 50, 2.0]} />
					<Tableau set="mist" props={[{k: "kannon", x: 960, y: 900, s: 0.6}, {k: "glow", x: 960, y: 500, s: 1.2}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={77385} endMs={82989}>
				<GavelVerdict verdict="pending" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={82989} endMs={96369}>
				<Shots>
					<JudgeTalk shot="court-think" framing="left" verdict="pending" />
					<JudgeTalk shot="court-verdict" framing="face" verdict="pending" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue18} from={13} to={16} card={verdictCards.Clue18[0]} />
			<Beat name="2か月のうちに消えた、母と、妃と" captions={c} from={0} startMs={132167} endMs={139122}>
				<Tableau set="night" props={[{k: "altar", x: 960, y: 900, s: 1.0}, {k: "smoke", x: 760, y: 800, s: 1}, {k: "smoke", x: 1160, y: 800, s: 1}]} />
			</Beat>
			<Beat name="では、残された太子の家族は、その" captions={c} from={0} startMs={139122} endMs={145266}>
				<Photo id="tenjukoku-man" move="in" crop={[40, 60, 1.6]} />
			</Beat>
	</SceneFrame>
);
