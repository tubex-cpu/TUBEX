import {Beat, Shots} from '../components/Beat';
import {ScholarDebate} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue14Captions as c} from '../data/captions';

// 聖徳太子は、実在しなかった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue14 = () => (
	<SceneFrame captions={c} voice="Clue14" label="第14の手がかり" title="聖徳太子は、実在しなかった？">
			<Beat name="1999年、歴史学者の大山誠一が" captions={c} from={0} startMs={0} endMs={7806}>
				<YearMark year={1999} text={"『聖徳太子の誕生』"} from={1970} />
			</Beat>
			<Beat name="この本は、聖徳太子は実在しなかっ" captions={c} from={0} startMs={7806} endMs={14430}>
				<Scholar name={"大山誠一"} role={"歴史学者"} claim={"聖人としての太子は、のちにつくられた"} year={"1999年"} />
				<Emphasis text={"聖徳太子は\n[実在しなかった]？"} variant="stamp" />
			</Beat>
			<Beat name="だが、大山の主張は、正確には、こ" captions={c} from={0} startMs={14430} endMs={18985}>
				<InkWord word={"大山説の、本当の中身"} />
			</Beat>
			<Beat name="厩戸王という皇族がいたことは、否" captions={c} from={0} startMs={18985} endMs={29353}>
				<Shots>
					<Quote src={"大山誠一の主張"} text={"厩戸王はいた／業績の多くは／のちにつくられた"} tone="stone" />
					<InkWord word={"冠位十二階と、遣隋使のほかは"} />
				</Shots>
			</Beat>
			<Beat name="そして、聖人としての聖徳太子の姿" captions={c} from={0} startMs={29353} endMs={39945}>
				<Shots>
					<YearMark year={720} text={"日本書紀がまとめられる"} sub={"聖人・聖徳太子の姿がつくられた？"} from={700} />
					<InkWord word={"つくられた聖人？"} hue="#ff9b5e" />
				</Shots>
			</Beat>
			<Beat name="この説には、多くの反論が出た。" captions={c} from={0} startMs={39945} endMs={57214}>
				<Shots>
					<ScholarDebate left="大山誠一" right="反論" />
					<Photo id="chuguji-2" move="in" />
					<Quote src={"反論"} text={"斑鳩に宮を構え／多くの人を従えた人物が／政治に関わらないはずがない"} tone="stone" />
				</Shots>
				<Emphasis text={"[反論]が相次ぐ"} variant="type" />
			</Beat>
			<Beat name="歴史学者の倉本一宏は、厩戸王とい" captions={c} from={0} startMs={57214} endMs={63486}>
				<Scholar name={"倉本一宏"} role={"歴史学者"} claim={"厩戸王という人はいたわけです"} side="right" hue="#8fb8ff" />
			</Beat>
			<Beat name="2021年には、仏教学者の石井公" captions={c} from={0} startMs={63486} endMs={74483}>
				<Shots>
					<YearMark year={2021} text={"石井公成の指摘"} from={1999} />
					<Quote src={"石井公成"} text={"大山説を積極的に認める論文は／この10年以上出ていない"} tone="stone" />
				</Shots>
			</Beat>
			<Beat name="2026年3月には、國學院大學で" captions={c} from={0} startMs={74483} endMs={86985}>
				<Shots>
					<YearMark year={2026} text={"國學院大學で"} sub={"聖徳太子像を問い直すシンポジウム"} from={2021} />
					<InkWord word={"研究は、いまも動いている"} />
				</Shots>
				<Emphasis text={"[2026年]、研究は動く"} variant="slide" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={86985} endMs={92376}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={92376} endMs={101726}>
				<Shots>
					<JudgeTalk shot="court-think" framing="face" verdict="refuted" />
					<JudgeTalk shot="court-verdict" framing="wide" verdict="refuted" />
				</Shots>
			</Beat>
			<Beat name="では、1万円札に描かれていたあの" captions={c} from={0} startMs={101726} endMs={108600}>
				<NumberShot to={10000} unit={"円"} caption={"あの顔は、本当に聖徳太子？"} />
			</Beat>
	</SceneFrame>
);
