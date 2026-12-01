import {Beat, Shots} from '../components/Beat';
import {EnvoyShip, SuiLetter, TwoRulers} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue12Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 日出づる処の天子の手紙は、聖徳太子が書いた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue12 = () => (
	<SceneFrame captions={c} voice="Clue12" label="第12の手がかり" title="日出づる処の天子の手紙は、聖徳太子が書いた？">
			<Beat name="607年、倭の国から、隋の国へ、" captions={c} from={0} startMs={0} endMs={8041}>
				<Shots>
					<YearMark year={607} text={"遣隋使・小野妹子"} from={600} />
					<EnvoyShip phase="voyage" />
				</Shots>
			</Beat>
			<Beat name="中国の歴史書、隋書には、このとき" captions={c} from={0} startMs={8041} endMs={14974}>
				<ReliefMap view="eastasia" pins={[{at: P.asuka, name: "倭", t: 12}, {at: P.rakuyo, name: "隋", big: true, t: 26}]} lines={[{pts: [P.asuka, P.rakuyo], label: "607年", t: 20, arrow: true}]} />
			</Beat>
			<Beat name="日出づる処の天子、書を日没する処" captions={c} from={0} startMs={14974} endMs={20777}>
				<SuiLetter />
				<Emphasis text={"[日出づる処]の天子"} variant="type" />
			</Beat>
			<Beat name="日の昇る国の天子が、日の沈む国の" captions={c} from={0} startMs={20777} endMs={27081}>
				<Quote src={"隋書（いまの言葉で）"} text={"日の昇る国の天子が／日の沈む国の天子に／手紙を送ります"} />
			</Beat>
			<Beat name="これを読んだ隋の皇帝、煬帝は、喜" captions={c} from={0} startMs={27081} endMs={37363}>
				<Shots>
					<Photo id="yangdi" move="in" />
					<EnvoyShip phase="court" />
				</Shots>
				<Emphasis text={"[無礼な手紙]は\n二度と取り次ぐな"} variant="slide" />
			</Beat>
			<Beat name="日の沈む国と書かれたからではない" captions={c} from={0} startMs={37363} endMs={46163}>
				<Shots>
					<InkWord word={"天子"} sub={"皇帝と同じ名乗り"} vertical />
					<Quote src={"研究者の読み"} text={"日の沈む国ではなく／「天子」の二文字"} tone="stone" />
				</Shots>
			</Beat>
			<Beat name="この手紙は、聖徳太子が書いたもの" captions={c} from={0} startMs={46163} endMs={52062}>
				<InkWord word={"太子が書いた手紙？"} />
			</Beat>
			<Beat name="ところが、隋書には、聖徳太子の名" captions={c} from={0} startMs={52062} endMs={58473}>
				<Quote src={"隋書"} text={"聖徳太子の名……なし／推古天皇の名……なし"} tone="stone" />
			</Beat>
			<Beat name="隋書は、それより7年前、600年" captions={c} from={0} startMs={58473} endMs={71134}>
				<Shots>
					<YearMark year={600} text={"最初の遣隋使"} sub={"隋書だけが書いている"} from={590} />
					<InkWord word={"日本書紀には、一行もない"} hue="#ff9b5e" />
				</Shots>
				<Emphasis text={"[600年]の使いが\n消えている"} variant="band" />
			</Beat>
			<Beat name="隋書は、倭の王の名を、多利思北孤" captions={c} from={0} startMs={71134} endMs={74846}>
				<InkWord word={"多利思北孤"} vertical />
			</Beat>
			<Beat name="そして、王の妻は雞彌と呼ばれ、後" captions={c} from={0} startMs={74846} endMs={82963}>
				<Shots>
					<Quote src={"隋書"} text={"王の妻は雞彌と号す／後宮に女六七百人有り"} tone="stone" />
					<InkWord word={"男の王？"} hue="#ff9b5e" />
				</Shots>
				<Emphasis text={"後宮に\n[600〜700人]"} variant="stamp" />
			</Beat>
			<Beat name="だが、このとき日本の天皇は、女性" captions={c} from={0} startMs={82963} endMs={87955}>
				<TwoRulers />
				<Emphasis text={"そのとき天皇は[女性]"} variant="type" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={87955} endMs={93560}>
				<GavelVerdict verdict="pending" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={93560} endMs={107046}>
				<Shots>
					<JudgeTalk shot="court-think" framing="face" verdict="pending" />
					<JudgeTalk shot="court-verdict" framing="right" verdict="pending" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue12} from={16} to={19} card={verdictCards.Clue12[0]} seats={{A: 3, B: 0}} />
			<Beat name="推古天皇の時代に、隋と向き合って" captions={c} from={0} startMs={155581} endMs={162055}>
				<InkWord word={"あなたは、誰だと裁く"} hue="#ff9b5e" />
			</Beat>
			<Beat name="では、太子は、自分たちの国の歴史" captions={c} from={0} startMs={162055} endMs={168600}>
				<InkWord word={"国の歴史を、どう残したか"} />
			</Beat>
			<Beat name="評議中のナレーション20" captions={c} from={0} startMs={136041} endMs={150651}>
				<Shots>
					<Scholar name={"古田武彦"} role={"歴史学者"} claim={"この王は、九州にあった別の王朝の王だ"} />
					<ReliefMap view="japan" pins={[{at: P.aso, name: "阿蘇山", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} />
				</Shots>
			</Beat>
	</SceneFrame>
);
