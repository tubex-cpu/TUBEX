import {Beat, Shots} from '../components/Beat';
import {NameTimeline, TextbookChange} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, YearMark} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue5Captions as c} from '../data/captions';

// 聖徳太子は、生きていたころから聖徳太子と呼ばれていた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue5 = () => (
	<SceneFrame captions={c} voice="Clue5" label="第5の手がかり" title="聖徳太子は、生きていたころから聖徳太子と呼ばれていた？">
			<Beat name="聖徳太子は、574年に生まれた。" captions={c} from={0} startMs={0} endMs={8478}>
				<Shots>
					<YearMark year={574} text={"厩戸皇子、誕生"} from={550} />
					<InkWord word={"父・用明天皇　母・穴穂部間人皇女"} />
				</Shots>
			</Beat>
			<Beat name="だが、生きていたころに、聖徳太子" captions={c} from={0} startMs={8478} endMs={14707}>
				<NameTimeline />
				<Emphasis text={"[聖徳太子]の名は、いつから？"} variant="band" />
			</Beat>
			<Beat name="720年にまとめられた国の歴史書" captions={c} from={0} startMs={14707} endMs={25833}>
				<Shots>
					<Photo id="nihonshoki" move="in" />
					<Quote src={"日本書紀"} text={"厩戸豊聡耳皇子／上宮厩戸豊聡耳太子"} />
				</Shots>
			</Beat>
			<Beat name="聖徳太子という呼び名が、書物に初" captions={c} from={0} startMs={25833} endMs={37406}>
				<Shots>
					<YearMark year={751} text={"懐風藻"} sub={"「聖徳太子」の名が初めて現れる"} from={720} />
					<NumberShot to={130} unit={"年後"} caption={"太子が亡くなってから"} />
				</Shots>
				<Emphasis text={"名前が現れたのは\n[130年後]"} variant="stamp" />
			</Beat>
			<Beat name="それより前、706年に完成した法" captions={c} from={0} startMs={37406} endMs={46835}>
				<Shots>
					<Photo id="hokkiji-to" move="up" />
					<Quote src={"法起寺の塔の銘"} text={"上宮太子聖徳皇"} tone="gold" />
				</Shots>
				<Emphasis text={"[706年]の銘文"} variant="type" />
			</Beat>
			<Beat name="この銘文は、実物は残っていないが" captions={c} from={0} startMs={46835} endMs={56798}>
				<Shots>
					<Quote src={"鎌倉時代の本"} text={"銘文の写しが／伝わる"} />
					<InkWord word={"信頼できる史料"} />
				</Shots>
			</Beat>
			<Beat name="いまの教科書で使われる厩戸王とい" captions={c} from={0} startMs={56798} endMs={64809}>
				<Shots>
					<InkWord word={"厩戸王"} vertical />
					<InkWord word={"研究者がつけた、仮の呼び名"} />
				</Shots>
			</Beat>
			<Beat name="2017年には、文部科学省が、教" captions={c} from={0} startMs={64809} endMs={76841}>
				<Shots>
					<YearMark year={2017} text={"教科書の書き方を変える案"} from={2000} />
					<TextbookChange />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={76841} endMs={82232}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={82232} endMs={85886}>
				<JudgeTalk shot="court-listen" framing="face" verdict="refuted" />
			</Beat>
			<Beat name="では、厩戸という、もうひとつの名" captions={c} from={0} startMs={85886} endMs={92600}>
				<InkWord word={"もうひとつの名、厩戸"} />
			</Beat>
	</SceneFrame>
);
