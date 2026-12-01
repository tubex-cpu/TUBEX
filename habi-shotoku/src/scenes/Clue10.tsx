import {Beat, Shots} from '../components/Beat';
import {DavidCharacters, HatanoKawakatsu, TripleTorii} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue10Captions as c} from '../data/captions';

// 太子の右腕、秦氏は、ユダヤから来た？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue10 = () => (
	<SceneFrame captions={c} voice="Clue10" label="第10の手がかり" title="太子の右腕、秦氏は、ユダヤから来た？">
			<Beat name="日本書紀によれば、603年、太子" captions={c} from={0} startMs={0} endMs={10931}>
				<Shots>
					<YearMark year={603} text={"太子が問う"} sub={"尊い仏像を、拝む者はいないか"} from={590} />
					<HatanoKawakatsu />
				</Shots>
			</Beat>
			<Beat name="進み出たのは、秦河勝という男だっ" captions={c} from={0} startMs={10931} endMs={21737}>
				<Shots>
					<Photo id="kawakatsu-statue" move="in" />
					<Photo id="koryuji-taishiden" move="in" />
				</Shots>
			</Beat>
			<Beat name="秦氏は、海の向こうから渡ってきた" captions={c} from={0} startMs={21737} endMs={28307}>
				<ReliefMap view="eastasia" pins={[{at: P.shiragi, name: "朝鮮半島", t: 12}, {at: P.uzumasa, name: "太秦", big: true, t: 26}]} lines={[{pts: [P.shiragi, P.uzumasa], label: "海を渡る", t: 20, arrow: true}]} />
			</Beat>
			<Beat name="その秦氏について、1908年、ひ" captions={c} from={0} startMs={28307} endMs={35454}>
				<YearMark year={1908} text={"ひとりの学者の、驚くべき説"} from={1884} />
			</Beat>
			<Beat name="佐伯好郎。秦氏は、ユダヤ人の景教" captions={c} from={0} startMs={35454} endMs={41171}>
				<Scholar name={"佐伯好郎"} role={"学者"} claim={"秦氏は、ユダヤ人の景教徒だった"} year={"1908年"} />
				<Emphasis text={"秦氏は[ユダヤ]から？"} variant="stamp" />
			</Beat>
			<Beat name="佐伯は、景教の経典で、ダビデを大" captions={c} from={0} startMs={41171} endMs={52425}>
				<Shots>
					<DavidCharacters />
					<Photo id="osake-torii" move="in" />
				</Shots>
				<Emphasis text={"ダビデ＝[大闢]？"} variant="type" />
			</Beat>
			<Beat name="太秦には、ほかにも不思議なものが" captions={c} from={0} startMs={52425} endMs={63497}>
				<Shots>
					<TripleTorii />
					<Photo id="kaiko-mihashira" move="in" />
				</Shots>
				<Emphasis text={"なぜ[三本]なのか"} variant="slide" />
			</Beat>
			<Beat name="だが、佐伯の説は、当時の学界から" captions={c} from={0} startMs={63497} endMs={69630}>
				<InkWord word={"学界は、相手にしなかった"} />
			</Beat>
			<Beat name="景教が中国に伝わったのは635年" captions={c} from={0} startMs={69630} endMs={77598}>
				<YearMark year={635} text={"景教が唐に伝わる"} sub={"秦氏の渡来は、それよりずっと前"} from={500} />
			</Beat>
			<Beat name="神社の大辟と、経典の大闢は、字も" captions={c} from={0} startMs={77598} endMs={82003}>
				<Quote src={"字の違い"} text={"大闢（経典）／大辟（神社）"} tone="stone" />
			</Beat>
			<Beat name="しかも、歴史家の服部之総は、佐伯" captions={c} from={0} startMs={82003} endMs={92073}>
				<Shots>
					<Scholar name={"服部之総"} role={"歴史家"} claim={"佐伯は晩年、ユダヤの資本を呼びこむ構想だったと語った"} side="right" hue="#8fb8ff" />
					<Photo id="kawakatsu-portrait" move="in" />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={92073} endMs={97464}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={97464} endMs={105619}>
				<Shots>
					<JudgeTalk shot="court-verdict" framing="left" verdict="refuted" />
					<JudgeTalk shot="court-think" framing="face" verdict="refuted" />
				</Shots>
			</Beat>
			<Beat name="では、太子がつくったと教科書に書" captions={c} from={0} startMs={105619} endMs={113166}>
				<InkWord word={"教科書の、あの有名な決まり"} />
			</Beat>
	</SceneFrame>
);
