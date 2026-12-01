import {Beat, Shots} from '../components/Beat';
import {MotherWifePrince, ThreeDeaths} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, YearMark} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue18Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 聖徳太子と母と妃は、2か月のうちに相次いで亡くなった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue18 = () => (
	<SceneFrame captions={c} voice="Clue18" label="第18の手がかり" title="聖徳太子と母と妃は、2か月のうちに相次いで亡くなった？">
			<Beat name="日本書紀は、聖徳太子が、621年" captions={c} from={0} startMs={0} endMs={8819}>
				<Shots>
					<YearMark year={621} text={"2月5日、斑鳩の宮で"} sub={"日本書紀が書く、太子の死"} from={610} />
					<InkWord word={"日本書紀の記録"} />
				</Shots>
			</Beat>
			<Beat name="ところが、法隆寺の金堂の釈迦三尊" captions={c} from={0} startMs={8819} endMs={15454}>
				<Photo id="shaka-1900" move="in" />
			</Beat>
			<Beat name="その銘文によれば、621年の12" captions={c} from={0} startMs={15454} endMs={21673}>
				<Quote src={"釈迦三尊像の光背銘"} text={"621年12月／太子の母、亡くなる"} tone="gold" />
			</Beat>
			<Beat name="翌年の正月、太子が病に倒れ、看病" captions={c} from={0} startMs={21673} endMs={31443}>
				<Shots>
					<Quote src={"釈迦三尊像の光背銘"} text={"太子、病に倒れ／妃も労疾にて／並びて床に就く"} tone="stone" />
					<MotherWifePrince />
				</Shots>
			</Beat>
			<Beat name="そして、2月21日に妃が、その翌" captions={c} from={0} startMs={31443} endMs={40766}>
				<Shots>
					<YearMark year={622} text={"2月21日 妃　2月22日 太子"} from={621} />
					<Photo id="shaka-1900" move="in" crop={[50, 20, 2.0]} />
				</Shots>
			</Beat>
			<Beat name="母、妃、そして太子。わずか2か月" captions={c} from={0} startMs={40766} endMs={48329}>
				<ThreeDeaths />
				<Emphasis text={"[2か月]で、3人が"} variant="band" />
			</Beat>
			<Beat name="太子が亡くなった日を2月22日と" captions={c} from={0} startMs={48329} endMs={56211}>
				<Photo id="tenjukoku" move="in" />
				<Emphasis text={"[天寿国繍帳]"} variant="stamp" />
			</Beat>
			<Beat name="妃の橘大郎女が、太子が生まれ変わ" captions={c} from={0} startMs={56211} endMs={66921}>
				<Shots>
					<Photo id="chuguji" move="in" />
					<Photo id="tenjukoku-man" move="in" />
				</Shots>
				<Emphasis text={"[推古天皇]に願い出た"} variant="type" />
			</Beat>
			<Beat name="その銘文には、太子が残した言葉も" captions={c} from={0} startMs={66921} endMs={77385}>
				<Shots>
					<Quote src={"天寿国繍帳の銘"} text={"世間虚仮／唯仏是真"} tone="gold" />
					<Photo id="tenjukoku" move="in" crop={[50, 50, 2.0]} />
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
			<Deliberation captions={c} speakers={captionSpeakers.Clue18} from={13} to={16} card={verdictCards.Clue18[0]} seats={{A: 5, B: 3}} />
			<Beat name="2か月のうちに消えた、母と、妃と" captions={c} from={0} startMs={132167} endMs={139122}>
				<InkWord word={"母と、妃と、太子"} />
			</Beat>
			<Beat name="では、残された太子の家族は、その" captions={c} from={0} startMs={139122} endMs={145266}>
				<ReliefMap view="ikaruga" pins={[{at: P.ikaruga, name: "斑鳩宮", big: true, t: 12}]} focus={P.ikaruga} zoom={1.25} />
			</Beat>
	</SceneFrame>
);
