import {Beat, Shots} from '../components/Beat';
import {GaranLayouts, ScholarDebate} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, YearMark} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue16Captions as c} from '../data/captions';

// 法隆寺は、聖徳太子が建てたままの寺？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue16 = () => (
	<SceneFrame captions={c} voice="Clue16" label="第16の手がかり" title="法隆寺は、聖徳太子が建てたままの寺？">
			<Beat name="法隆寺は、現存する世界最古の木造" captions={c} from={0} startMs={0} endMs={11977}>
				<Shots>
					<Photo id="saiin-pano" move="in" />
					<YearMark year={1993} text={"日本で初めての世界文化遺産"} sub={"姫路城とともに"} from={1980} />
				</Shots>
				<Emphasis text={"[世界最古]の木造建築"} variant="stamp" />
			</Beat>
			<Beat name="金堂の薬師如来像の光背には、推古" captions={c} from={0} startMs={11977} endMs={21267}>
				<Shots>
					<Quote src={"薬師如来像の光背銘"} text={"推古天皇と聖徳太子／この像を完成させた"} tone="gold" />
					<YearMark year={607} text={"薬師如来像の完成？"} sub={"光背の銘文"} from={600} />
				</Shots>
			</Beat>
			<Beat name="ところが、日本書紀には、670年" captions={c} from={0} startMs={21267} endMs={30931}>
				<Shots>
					<Photo id="shoki-670" move="in" />
					<YearMark year={670} text={"法隆寺、全焼"} sub={"日本書紀「一屋も余ること無し」"} from={660} />
				</Shots>
				<Emphasis text={"[一つの建物]も残らなかった"} variant="type" />
			</Beat>
			<Beat name="では、いまの法隆寺は、焼けたあと" captions={c} from={0} startMs={30931} endMs={39550}>
				<Shots>
					<ScholarDebate left="焼けて建て直した" right="焼け残った" />
					<InkWord word={"どちらが本当か"} />
				</Shots>
			</Beat>
			<Beat name="決着をつけたのは、1939年の発" captions={c} from={0} startMs={39550} endMs={50323}>
				<Shots>
					<Photo id="wakakusa-1939" move="in" />
					<Photo id="wakakusa-site" move="in" />
				</Shots>
				<Emphasis text={"[1939年]の発掘"} variant="slide" />
			</Beat>
			<Beat name="若草伽藍では、金堂と塔が、南北に" captions={c} from={0} startMs={50323} endMs={62409}>
				<Shots>
					<GaranLayouts />
					<Photo id="wakakusa-shinso" move="in" />
				</Shots>
				<Emphasis text={"並び方が[まったく違う]"} variant="band" />
			</Beat>
			<Beat name="2004年には、若草伽藍の跡から" captions={c} from={0} startMs={62409} endMs={70046}>
				<Photo id="wakakusa-burnt" move="in" />
				<Emphasis text={"[1000度]を超える熱"} variant="stamp" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={70046} endMs={75437}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={75437} endMs={81225}>
				<JudgeTalk shot="court-verdict" framing="face" verdict="refuted" />
			</Beat>
			<Beat name="では、建て直された法隆寺には、何" captions={c} from={0} startMs={81225} endMs={87100}>
				<Photo id="pagoda-wide" move="up" />
				<Emphasis text={"[何]が使われていたのか"} variant="type" />
			</Beat>
	</SceneFrame>
);
