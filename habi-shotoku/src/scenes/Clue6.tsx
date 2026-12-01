import {Beat, Shots} from '../components/Beat';
import {StableBirth} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue6Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 聖徳太子は、キリストと同じように、馬小屋で生まれた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue6 = () => (
	<SceneFrame captions={c} voice="Clue6" label="第6の手がかり" title="聖徳太子は、キリストと同じように、馬小屋で生まれた？">
			<Beat name="日本書紀は、太子の誕生を、こう書" captions={c} from={0} startMs={0} endMs={4435}>
				<Photo id="eden-met" move="in" crop={[50, 50, 1.3]} />
				<Emphasis text={"日本書紀が描く[誕生]"} variant="stamp" />
			</Beat>
			<Beat name="母が、宮の中を見回っていて、馬を" captions={c} from={0} startMs={4435} endMs={14153}>
				<Shots>
					<StableBirth />
					<Quote src={"日本書紀"} text={"厩の戸に当りて／労みたまはずして／忽に産れませり"} />
				</Shots>
				<Emphasis text={"厩の[戸]の前で"} variant="type" />
			</Beat>
			<Beat name="厩戸という名前は、ここから来てい" captions={c} from={0} startMs={14153} endMs={17470}>
				<InkWord word={"厩戸"} vertical />
			</Beat>
			<Beat name="馬小屋で生まれた、聖なる子。この" captions={c} from={0} startMs={17470} endMs={24745}>
				<Photo id="nativity-giotto" move="in" />
			</Beat>
			<Beat name="イエス・キリストだ。聖書は、キリ" captions={c} from={0} startMs={24745} endMs={32521}>
				<Photo id="nativity-geertgen" move="in" />
				<Emphasis text={"[飼い葉おけ]に寝かされた子"} variant="slide" />
			</Beat>
			<Beat name="明治の歴史学者、久米邦武は、19" captions={c} from={0} startMs={32521} endMs={42793}>
				<Shots>
					<Scholar name={"久米邦武"} role={"明治の歴史学者"} claim={"太子の誕生の話には、キリスト教の影響がある"} year={"1905年"} />
					<YearMark year={1905} text={"久米邦武の説"} from={1880} />
				</Shots>
			</Beat>
			<Beat name="唐の国には、635年、景教と呼ば" captions={c} from={0} startMs={42793} endMs={54921}>
				<Shots>
					<Photo id="nestorian-stele" move="in" />
					<ReliefMap view="eastasia" pins={[{at: P.choan, name: "唐の都・長安", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} lines={[{pts: [P.choan, P.asuka], label: "伝わった？", t: 20, arrow: true}]} />
				</Shots>
				<Emphasis text={"[635年]、唐に景教"} variant="band" />
			</Beat>
			<Beat name="だが、反論も強い。景教の知識が、" captions={c} from={0} startMs={54921} endMs={64030}>
				<Shots>
					<Photo id="nestorian-rubbing" move="in" crop={[50, 30, 1.6]} />
					<InkWord word={"証拠は、ほかにない"} />
				</Shots>
				<Emphasis text={"[証拠]はあるのか"} variant="stamp" />
			</Beat>
			<Beat name="厩戸という名前についても、育てた" captions={c} from={0} startMs={64030} endMs={72222}>
				<Shots>
					<Quote src={"研究者の読み"} text={"育てた一族の名／宮の名から"} tone="stone" />
					<Photo id="eden-met" move="in" crop={[70, 60, 1.6]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={72222} endMs={77880}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={77880} endMs={90459}>
				<Shots>
					<JudgeTalk shot="court-think" framing="right" verdict="insufficient" />
					<JudgeTalk shot="court-verdict" framing="face" verdict="insufficient" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue6} from={13} to={16} card={verdictCards.Clue6[0]} seats={{A: 0, B: 3}} />
			<Beat name="偶然か。海を越えて伝わったのか。" captions={c} from={0} startMs={121298} endMs={128413}>
				<Photo id="eden-met" move="out" crop={[30, 30, 1.6]} />
			</Beat>
			<Beat name="あなたなら、どう裁く。" captions={c} from={0} startMs={128413} endMs={136566}>
				<Shots>
					<InkWord word={"あなたなら、どう裁く"} hue="#ff9b5e" />
					<InkWord word={"皇子の、不思議な力"} />
				</Shots>
			</Beat>
	</SceneFrame>
);
