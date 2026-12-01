import {Beat, Shots} from '../components/Beat';
import {ScholarDebate, SeventeenArticles} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {SceneFrame} from '../components/SceneFrame';
import {clue11Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 十七条憲法は、聖徳太子がつくった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue11 = () => (
	<SceneFrame captions={c} voice="Clue11" label="第11の手がかり" title="十七条憲法は、聖徳太子がつくった？">
			<Beat name="604年。日本書紀は、皇太子が、" captions={c} from={0} startMs={0} endMs={8425}>
				<Shots>
					<YearMark year={604} text={"憲法十七条"} sub={"日本書紀"} from={590} />
					<Quote src={"日本書紀"} text={"皇太子、親ら肇めて／憲法十七条を作りたまふ"} />
				</Shots>
			</Beat>
			<Beat name="和をもって貴しとなす、で始まる、" captions={c} from={0} startMs={8425} endMs={13353}>
				<InkWord word={"以和為貴"} sub={"和をもって貴しとなす"} vertical />
			</Beat>
			<Beat name="第一条は、人々が和らぎ、争わない" captions={c} from={0} startMs={13353} endMs={20126}>
				<SeventeenArticles />
				<Emphasis text={"[争わない]ことを、何より"} variant="band" />
			</Beat>
			<Beat name="第二条は、あつく三宝を敬え。三宝" captions={c} from={0} startMs={20126} endMs={27689}>
				<Quote src={"十七条憲法 第二条"} text={"篤く三宝を敬へ／三宝とは仏法僧なり"} />
			</Beat>
			<Beat name="第三条は、天皇の命令を受けたら、" captions={c} from={0} startMs={27689} endMs={33897}>
				<Quote src={"十七条憲法 第三条"} text={"詔を承りては／必ず謹め"} tone="gold" />
			</Beat>
			<Beat name="これは、いまの憲法のような国の決" captions={c} from={0} startMs={33897} endMs={41758}>
				<InkWord word={"役人たちの心がまえ"} />
			</Beat>
			<Beat name="その前年、603年には、冠位十二" captions={c} from={0} startMs={41758} endMs={50910}>
				<Shots>
					<YearMark year={603} text={"冠位十二階"} sub={"家柄ではなく、働きで位を"} from={600} />
					<NumberShot to={12} unit={"階"} caption={"冠の色で示した位"} />
				</Shots>
			</Beat>
			<Beat name="だが、十七条憲法が、本当に太子の" captions={c} from={0} startMs={50910} endMs={59102}>
				<Shots>
					<InkWord word={"本当に、太子の時代に？"} hue="#ff9b5e" />
					<Quote src={"昔からの疑問"} text={"本当に／604年の文章か"} tone="stone" />
				</Shots>
			</Beat>
			<Beat name="歴史学者の津田左右吉は、憲法の中" captions={c} from={0} startMs={59102} endMs={69833}>
				<Shots>
					<Scholar name={"津田左右吉"} role={"歴史学者"} claim={"「国司」は、のちの時代の役職の名だ"} />
					<Quote src={"十七条憲法 第十二条"} text={"国司国造／百姓に斂めとること勿れ"} tone="stone" />
				</Shots>
			</Beat>
			<Beat name="これに対して、歴史学者の坂本太郎" captions={c} from={0} startMs={69833} endMs={77897}>
				<Shots>
					<Scholar name={"坂本太郎"} role={"歴史学者"} claim={"推古天皇の時代にも、そうした役職はあった"} side="right" hue="#8fb8ff" />
					<Quote src={"坂本太郎の反論"} text={"推古天皇の時代にも／国司はあった"} tone="gold" />
				</Shots>
			</Beat>
			<Beat name="言語学者の森博達は、憲法の漢文の" captions={c} from={0} startMs={77897} endMs={86270}>
				<Shots>
					<Scholar name={"森博達"} role={"言語学者"} claim={"漢文の書き方の癖から、日本書紀をまとめたときの作だ"} hue="#e07a5f" />
					<Quote src={"森博達の読み"} text={"日本書紀の編者の／漢文の癖"} tone="stone" />
				</Shots>
			</Beat>
			<Beat name="一方で、仏教学者の石井公成は、新" captions={c} from={0} startMs={86270} endMs={97502}>
				<Shots>
					<Scholar name={"石井公成"} role={"仏教学者"} claim={"新しい資料とコンピュータの分析から、太子の作と見てよい"} side="right" hue="#7fd1a8" />
					<ScholarDebate left="のちの時代の作" right="太子の作" />
				</Shots>
				<Emphasis text={"同じ文章で\n答えが[逆]"} variant="stamp" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={97502} endMs={103107}>
				<GavelVerdict verdict="pending" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={103107} endMs={111611}>
				<Shots>
					<JudgeTalk shot="court-think" framing="left" verdict="pending" />
					<JudgeTalk shot="court-listen" framing="face" verdict="pending" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue11} from={15} to={18} card={verdictCards.Clue11[0]} seats={{A: 5, B: 2}} />
			<Beat name="あなたの評決は、何番か。" captions={c} from={0} startMs={140701} endMs={151000}>
				<Shots>
					<InkWord word={"あなたの評決は、何番か"} />
					<InkWord word={"皇帝に送った、あの手紙"} />
				</Shots>
			</Beat>
	</SceneFrame>
);
