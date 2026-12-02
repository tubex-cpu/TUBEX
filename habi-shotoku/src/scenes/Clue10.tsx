import {Beat, Shots} from '../components/Beat';
import {DavidCharacters, HatanoKawakatsu, TripleTorii} from '../components/ShotokuArt';
import {ArrivalOrder, Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue10Captions as c} from '../data/captions';

// 太子の右腕、秦氏は、ユダヤから来た？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue10 = () => (
	<SceneFrame captions={c} voice="Clue10" label="第10の手がかり" title="太子の右腕、秦氏は、ユダヤから来た？">
			<Beat name="日本書紀によれば、603年、太子" captions={c} from={0} startMs={0} endMs={10931}>
				<Shots>
					<Tableau set="palace" cast={[{k: "prince", x: 960, s: 0.64, pose: 1, lit: true}, {k: "envoy", x: 420, s: 0.54}, {k: "envoy", x: 1500, s: 0.54, flip: true}]} props={[{k: "kannon", x: 1240, y: 860, s: 0.35}]} />
					<HatanoKawakatsu />
				</Shots>
			</Beat>
			<Beat name="進み出たのは、秦河勝という男だっ" captions={c} from={0} startMs={10931} endMs={21737}>
				<Shots>
					<Photo id="kawakatsu-zenken" move="in" />
					<Photo id="kawakatsu-statue" move="in" />
				</Shots>
			</Beat>
			<Beat name="秦氏は、海の向こうから渡ってきた" captions={c} from={0} startMs={21737} endMs={28307}>
				<ReliefMap view="eastasia" pins={[{at: P.shiragi, name: "朝鮮半島", t: 12}, {at: P.uzumasa, name: "太秦", big: true, t: 26}]} lines={[{pts: [P.shiragi, P.uzumasa], label: "海を渡る", t: 20, arrow: true}]} />
			</Beat>
			<Beat name="その秦氏について、1908年、ひ" captions={c} from={0} startMs={28307} endMs={35454}>
				<Tableau set="meiji" cast={[{k: "scholarwrite", x: 1200, s: 0.7, flip: true}]} props={[{k: "books", x: 500, y: 900, s: 0.9, v: 6}, {k: "lantern", x: 260, y: 900, s: 1}]} />
			</Beat>
			<Beat name="佐伯好郎。秦氏は、ユダヤ人の景教" captions={c} from={0} startMs={35454} endMs={41171}>
				<Tableau set="sea" props={[{k: "ship", x: 1500, y: 720, s: 0.8, drift: -700}, {k: "moon", x: 300, y: 170, s: 1}]} cam="panR" />
			</Beat>
			<Beat name="佐伯は、景教の経典で、ダビデを大" captions={c} from={0} startMs={41171} endMs={52425}>
				<Shots>
					<DavidCharacters />
					<Photo id="osake-torii" move="in" />
				</Shots>
			</Beat>
			<Beat name="太秦には、ほかにも不思議なものが" captions={c} from={0} startMs={52425} endMs={63497}>
				<Shots>
					<TripleTorii />
					<Photo id="kaiko-mihashira" move="in" />
				</Shots>
			</Beat>
			<Beat name="だが、佐伯の説は、当時の学界から" captions={c} from={0} startMs={63497} endMs={69630}>
				<Tableau set="study" cast={[{k: "scholar", x: 400, s: 0.6}, {k: "scholar", x: 760, s: 0.6}, {k: "scholar", x: 1200, s: 0.62, flip: true, lit: true}]} props={[{k: "books", x: 1600, y: 900, s: 0.8}]} />
			</Beat>
			<Beat name="景教が中国に伝わったのは635年" captions={c} from={0} startMs={69630} endMs={77598}>
				<ArrivalOrder />
			</Beat>
			<Beat name="神社の大辟と、経典の大闢は、字も" captions={c} from={0} startMs={77598} endMs={82003}>
				<Photo id="osake-torii" move="in" crop={[50, 40, 1.8]} />
			</Beat>
			<Beat name="しかも、歴史家の服部之総は、佐伯" captions={c} from={0} startMs={82003} endMs={92073}>
				<Shots>
					<Tableau set="archive" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "paper", x: 1260, y: 520, s: 0.6, at: 0.1}]} />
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
				<Tableau set="palace" cast={[{k: "prince", x: 760, s: 0.64}]} props={[{k: "brush", x: 1180, y: 860, s: 1.0}, {k: "paper", x: 1180, y: 560, s: 0.7, at: 0.05}]} />
			</Beat>
	</SceneFrame>
);
