import {Beat, Shots} from '../components/Beat';
import {EnvoyShip, SuiLetter, TwoRulers} from '../components/ShotokuArt';
import {SunriseSunset, Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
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
					<Photo id="imoko" move="in" />
					<EnvoyShip phase="voyage" />
				</Shots>
			</Beat>
			<Beat name="中国の歴史書、隋書には、このとき" captions={c} from={0} startMs={8041} endMs={14974}>
				<ReliefMap view="eastasia" pins={[{at: P.asuka, name: "倭", t: 12}, {at: P.rakuyo, name: "隋", big: true, t: 26}]} lines={[{pts: [P.asuka, P.rakuyo], label: "607年", t: 20, arrow: true}]} />
			</Beat>
			<Beat name="日出づる処の天子、書を日没する処" captions={c} from={0} startMs={14974} endMs={20777}>
				<SuiLetter />
			</Beat>
			<Beat name="日の昇る国の天子が、日の沈む国の" captions={c} from={0} startMs={20777} endMs={27081}>
				<SunriseSunset />
			</Beat>
			<Beat name="これを読んだ隋の皇帝、煬帝は、喜" captions={c} from={0} startMs={27081} endMs={37363}>
				<Shots>
					<Photo id="yangdi" move="in" />
					<EnvoyShip phase="court" />
				</Shots>
			</Beat>
			<Beat name="日の沈む国と書かれたからではない" captions={c} from={0} startMs={37363} endMs={46163}>
				<Shots>
					<Tableau set="sui" cast={[{k: "king", x: 960, s: 0.72, lit: true}]} props={[{k: "glow", x: 960, y: 500, s: 1.1}]} />
					<Photo id="yangdi" move="in" crop={[50, 25, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="この手紙は、聖徳太子が書いたもの" captions={c} from={0} startMs={46163} endMs={52062}>
				<Tableau set="palace" cast={[{k: "prince", x: 760, s: 0.64}]} props={[{k: "letter", x: 1200, y: 560, s: 0.6, at: 0.05}]} />
			</Beat>
			<Beat name="ところが、隋書には、聖徳太子の名" captions={c} from={0} startMs={52062} endMs={58473}>
				<Tableau set="study" cast={[{k: "scholar", x: 600, s: 0.66, pose: 1}]} props={[{k: "scroll", x: 1200, y: 520, s: 0.9, v: 11}]} />
			</Beat>
			<Beat name="隋書は、それより7年前、600年" captions={c} from={0} startMs={58473} endMs={71134}>
				<Shots>
					<Tableau set="sea" props={[{k: "ship", x: 1400, y: 720, s: 0.8, drift: -400}]} cam="panR" />
					<Tableau set="archive" props={[{k: "scroll", x: 640, y: 520, s: 0.8, v: 10}, {k: "scroll", x: 1280, y: 520, s: 0.8, v: 3, at: 0.3}]} />
				</Shots>
			</Beat>
			<Beat name="隋書は、倭の王の名を、多利思北孤" captions={c} from={0} startMs={71134} endMs={74846}>
				<Tableau set="sui" cast={[{k: "king", x: 960, s: 0.75}]} props={[{k: "banner", x: 960, y: 900, s: 1.0}]} cam="pull" />
			</Beat>
			<Beat name="そして、王の妻は雞彌と呼ばれ、後" captions={c} from={0} startMs={74846} endMs={82963}>
				<Shots>
					<Tableau set="palace" cast={[{k: "king", x: 960, s: 0.66}, {k: "woman", x: 300, s: 0.42, flip: false}, {k: "woman", x: 470, s: 0.42, flip: false}, {k: "woman", x: 640, s: 0.42, flip: false}, {k: "woman", x: 1280, s: 0.42, flip: true}, {k: "woman", x: 1450, s: 0.42, flip: true}, {k: "woman", x: 1620, s: 0.42, flip: true}]} props={[{k: "lantern", x: 120, y: 900, s: 1}, {k: "lantern", x: 1800, y: 900, s: 1}]} />
					<Tableau set="night" props={[{k: "lantern", x: 600, y: 900, s: 1}, {k: "lantern", x: 960, y: 900, s: 1}, {k: "lantern", x: 1320, y: 900, s: 1}]} cam="panL" />
				</Shots>
				<Emphasis text={"隋が会った王は、[誰]なのか"} variant="slide" />
			</Beat>
			<Beat name="だが、このとき日本の天皇は、女性" captions={c} from={0} startMs={82963} endMs={87955}>
				<TwoRulers />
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
			<Deliberation captions={c} speakers={captionSpeakers.Clue12} from={16} to={19} card={verdictCards.Clue12[0]} />
			<Beat name="推古天皇の時代に、隋と向き合って" captions={c} from={0} startMs={155581} endMs={162055}>
				<Tableau set="night" cast={[{k: "king", x: 960, s: 0.7, enter: "fade"}]} props={[{k: "moon", x: 1500, y: 200, s: 1}]} tint="#3a2a6a" />
			</Beat>
			<Beat name="では、太子は、自分たちの国の歴史" captions={c} from={0} startMs={162055} endMs={168600}>
				<Tableau set="archive" cast={[{k: "prince", x: 760, s: 0.62}, {k: "king", x: 1240, s: 0.62, flip: true}]} props={[{k: "scroll", x: 960, y: 360, s: 0.6}]} />
			</Beat>
			<Beat name="評議中のナレーション20" captions={c} from={0} startMs={136041} endMs={150651}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "books", x: 1400, y: 900, s: 0.9}]} />
					<ReliefMap view="japan" pins={[{at: P.aso, name: "阿蘇山", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} />
				</Shots>
			</Beat>
	</SceneFrame>
);
