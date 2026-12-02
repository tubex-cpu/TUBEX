import {Beat, Shots} from '../components/Beat';
import {StableBirth} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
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
			</Beat>
			<Beat name="母が、宮の中を見回っていて、馬を" captions={c} from={0} startMs={4435} endMs={14153}>
				<Shots>
					<StableBirth />
					<Tableau set="palace" cast={[{k: "woman", x: 720, s: 0.62, walk: 160}, {k: "horse", x: 1360, s: 0.7, flip: true}]} props={[{k: "gate", x: 1080, y: 900, s: 0.9}]} />
				</Shots>
			</Beat>
			<Beat name="厩戸という名前は、ここから来てい" captions={c} from={0} startMs={14153} endMs={17470}>
				<Tableau set="village" cast={[{k: "womankneel", x: 900, s: 0.7}]} props={[{k: "gate", x: 1240, y: 900, s: 0.95}, {k: "glow", x: 900, y: 700, s: 0.6}]} focus={[1000, 700]} />
			</Beat>
			<Beat name="馬小屋で生まれた、聖なる子。この" captions={c} from={0} startMs={17470} endMs={24745}>
				<Photo id="nativity-giotto" move="in" />
			</Beat>
			<Beat name="イエス・キリストだ。聖書は、キリ" captions={c} from={0} startMs={24745} endMs={32521}>
				<Photo id="nativity-geertgen" move="in" />
			</Beat>
			<Beat name="明治の歴史学者、久米邦武は、19" captions={c} from={0} startMs={32521} endMs={42793}>
				<Shots>
					<Photo id="kume" move="in" />
					<Tableau set="meiji" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "books", x: 1360, y: 900, s: 0.9}, {k: "paper", x: 760, y: 560, s: 0.5, front: true, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="唐の国には、635年、景教と呼ば" captions={c} from={0} startMs={42793} endMs={54921}>
				<Shots>
					<Photo id="nestorian-stele" move="in" />
					<ReliefMap view="eastasia" pins={[{at: P.choan, name: "唐の都・長安", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} lines={[{pts: [P.choan, P.asuka], label: "伝わった？", t: 20, arrow: true}]} />
				</Shots>
			</Beat>
			<Beat name="だが、反論も強い。景教の知識が、" captions={c} from={0} startMs={54921} endMs={64030}>
				<Shots>
					<Photo id="nestorian-rubbing" move="in" crop={[50, 30, 1.6]} />
					<Tableau set="sea" props={[{k: "ship", x: 960, y: 700, s: 0.9, drift: -300}, {k: "moon", x: 1600, y: 200, s: 1}]} />
				</Shots>
				<Emphasis text={"[証拠]はあるのか"} variant="stamp" />
			</Beat>
			<Beat name="厩戸という名前についても、育てた" captions={c} from={0} startMs={64030} endMs={72222}>
				<Shots>
					<Tableau set="village" cast={[{k: "woman", x: 560, s: 0.56}, {k: "child", x: 820, s: 0.6}, {k: "person", x: 1300, s: 0.6, flip: true}]} props={[{k: "hall", x: 1600, y: 900, s: 0.5}]} />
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
			<Deliberation captions={c} speakers={captionSpeakers.Clue6} from={13} to={16} card={verdictCards.Clue6[0]} />
			<Beat name="偶然か。海を越えて伝わったのか。" captions={c} from={0} startMs={121298} endMs={128413}>
				<Photo id="eden-met" move="out" crop={[30, 30, 1.6]} />
			</Beat>
			<Beat name="あなたなら、どう裁く。" captions={c} from={0} startMs={128413} endMs={136566}>
				<Shots>
					<Tableau set="palace" cast={[{k: "prince", x: 960, s: 0.64, lit: true}]} props={[{k: "glow", x: 960, y: 520, s: 1.0}]} cam="pull" />
					<Photo id="eden-met" move="in" crop={[50, 20, 1.8]} />
				</Shots>
			</Beat>
	</SceneFrame>
);
