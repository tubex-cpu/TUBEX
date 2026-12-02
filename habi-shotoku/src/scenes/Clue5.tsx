import {Beat, Shots} from '../components/Beat';
import {NameTimeline, TextbookChange} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue5Captions as c} from '../data/captions';

// 聖徳太子は、生きていたころから聖徳太子と呼ばれていた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue5 = () => (
	<SceneFrame captions={c} voice="Clue5" label="第5の手がかり" title="聖徳太子は、生きていたころから聖徳太子と呼ばれていた？">
			<Beat name="聖徳太子は、574年に生まれた。" captions={c} from={0} startMs={0} endMs={8478}>
				<Shots>
					<Tableau set="palace" cast={[{k: "king", x: 600, s: 0.64}, {k: "womankneel", x: 1180, s: 0.68}, {k: "baby", x: 1360, s: 0.9, y: 860}]} props={[{k: "lantern", x: 1700, y: 900, s: 1}, {k: "glow", x: 1280, y: 700, s: 0.6}]} />
					<Tableau set="night" cast={[{k: "baby", x: 960, s: 1.6, y: 760}]} props={[{k: "glow", x: 960, y: 700, s: 0.8}, {k: "moon", x: 1600, y: 170, s: 1}]} />
				</Shots>
			</Beat>
			<Beat name="だが、生きていたころに、聖徳太子" captions={c} from={0} startMs={8478} endMs={14707}>
				<NameTimeline />
			</Beat>
			<Beat name="720年にまとめられた国の歴史書" captions={c} from={0} startMs={14707} endMs={25833}>
				<Shots>
					<Photo id="nihonshoki" move="in" />
					<Photo id="nihonshoki" move="in" crop={[50, 40, 1.7]} />
				</Shots>
			</Beat>
			<Beat name="聖徳太子という呼び名が、書物に初" captions={c} from={0} startMs={25833} endMs={37406}>
				<Shots>
					<Tableau set="palace" cast={[{k: "envoy", x: 600, s: 0.6}, {k: "envoy", x: 1320, s: 0.6, flip: true}]} props={[{k: "brush", x: 960, y: 860, s: 1.0}, {k: "scroll", x: 960, y: 520, s: 0.8, at: 0.1}]} />
					<Tableau set="archive" props={[{k: "books", x: 700, y: 900, s: 1.0, v: 7}, {k: "paper", x: 1200, y: 520, s: 0.8, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="それより前、706年に完成した法" captions={c} from={0} startMs={37406} endMs={46835}>
				<Shots>
					<Photo id="hokkiji-to" move="up" />
					<Tableau set="road" cast={[{k: "craftsman", x: 600, s: 0.58}]} props={[{k: "pagoda", x: 1300, y: 900, s: 0.7, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="この銘文は、実物は残っていないが" captions={c} from={0} startMs={46835} endMs={56798}>
				<Shots>
					<Tableau set="archive" cast={[{k: "monk", x: 1360, s: 0.58, flip: true}]} props={[{k: "books", x: 620, y: 900, s: 0.9, v: 8}, {k: "paper", x: 900, y: 520, s: 0.6, at: 0.1}]} />
					<Tableau set="study" cast={[{k: "scholar", x: 600, s: 0.66}]} props={[{k: "paper", x: 1150, y: 520, s: 0.7, at: 0.1, v: 2}]} />
				</Shots>
			</Beat>
			<Beat name="いまの教科書で使われる厩戸王とい" captions={c} from={0} startMs={56798} endMs={64809}>
				<Shots>
					<Tableau set="lab" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "paper", x: 1280, y: 540, s: 0.7, at: 0.05}]} />
					<Tableau set="meiji" props={[{k: "books", x: 700, y: 900, s: 1.0, v: 8}, {k: "paper", x: 1200, y: 520, s: 0.7, v: 1, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="2017年には、文部科学省が、教" captions={c} from={0} startMs={64809} endMs={76841}>
				<Shots>
					<TextbookChange />
					<Tableau set="village" cast={[{k: "person", x: 300, s: 0.5, flip: false, pose: 1}, {k: "person", x: 520, s: 0.5, flip: false, pose: 1}, {k: "person", x: 740, s: 0.5, flip: false, pose: 1}, {k: "person", x: 1180, s: 0.5, flip: true, pose: 1}, {k: "person", x: 1400, s: 0.5, flip: true, pose: 1}, {k: "person", x: 1620, s: 0.5, flip: true, pose: 1}]} props={[{k: "paper", x: 960, y: 420, s: 0.6, at: 0.2}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={76841} endMs={82232}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={82232} endMs={85886}>
				<JudgeTalk shot="court-listen" framing="face" verdict="refuted" />
			</Beat>
			<Beat name="では、厩戸という、もうひとつの名" captions={c} from={0} startMs={85886} endMs={92600}>
				<Tableau set="village" cast={[{k: "horse", x: 1080, s: 0.85}]} props={[{k: "gate", x: 640, y: 900, s: 1.0}]} cam="panL" />
			</Beat>
	</SceneFrame>
);
