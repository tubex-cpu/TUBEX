import {Beat, Shots} from '../components/Beat';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue14Captions as c} from '../data/captions';

// 聖徳太子は、実在しなかった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue14 = () => (
	<SceneFrame captions={c} voice="Clue14" label="第14の手がかり" title="聖徳太子は、実在しなかった？">
			<Beat name="1999年、歴史学者の大山誠一が" captions={c} from={0} startMs={0} endMs={7806}>
				<Tableau set="study" cast={[{k: "scholarwrite", x: 1200, s: 0.7, flip: true}]} props={[{k: "books", x: 500, y: 900, s: 1.0, v: 8}, {k: "paper", x: 1200, y: 520, s: 0.55, front: true, at: 0.1}]} />
			</Beat>
			<Beat name="この本は、聖徳太子は実在しなかっ" captions={c} from={0} startMs={7806} endMs={14430}>
				<Tableau set="meiji" cast={[{k: "scholar", x: 520, s: 0.62}, {k: "scholar", x: 860, s: 0.62, flip: true}, {k: "scholar", x: 1280, s: 0.62}, {k: "scholar", x: 1560, s: 0.62, flip: true}]} props={[{k: "books", x: 1060, y: 900, s: 0.7}]} />
			</Beat>
			<Beat name="だが、大山の主張は、正確には、こ" captions={c} from={0} startMs={14430} endMs={18985}>
				<Tableau set="lab" cast={[{k: "scholar", x: 960, s: 0.7, lit: true}]} cam="pull" />
			</Beat>
			<Beat name="厩戸王という皇族がいたことは、否" captions={c} from={0} startMs={18985} endMs={29353}>
				<Shots>
					<Tableau set="village" cast={[{k: "prince", x: 960, s: 0.66, lit: true}]} />
					<Tableau set="sui" cast={[{k: "envoybow", x: 760, s: 0.58, pose: 1}, {k: "king", x: 1300, s: 0.66, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="そして、聖人としての聖徳太子の姿" captions={c} from={0} startMs={29353} endMs={39945}>
				<Shots>
					<Tableau set="palace" cast={[{k: "envoy", x: 560, s: 0.6}, {k: "envoy", x: 1360, s: 0.6, flip: true}]} props={[{k: "brush", x: 960, y: 860, s: 1.0}, {k: "scroll", x: 960, y: 520, s: 0.9, at: 0.05, v: 14}]} />
					<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.7, enter: "up"}]} props={[{k: "glow", x: 960, y: 500, s: 1.2}]} />
				</Shots>
			</Beat>
			<Beat name="この説には、多くの反論が出た。" captions={c} from={0} startMs={39945} endMs={57214}>
				<Shots>
					<Tableau set="archive" props={[{k: "books", x: 600, y: 900, s: 1.0, v: 8}, {k: "scroll", x: 1250, y: 520, s: 0.8}]} />
					<Photo id="chuguji-2" move="in" />
					<Tableau set="village" cast={[{k: "prince", x: 960, s: 0.64, lit: true}, {k: "person", x: 300, s: 0.46, flip: false}, {k: "person", x: 480, s: 0.46, flip: false}, {k: "person", x: 1440, s: 0.46, flip: true}, {k: "person", x: 1620, s: 0.46, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="歴史学者の倉本一宏は、厩戸王とい" captions={c} from={0} startMs={57214} endMs={63486}>
				<Tableau set="study" cast={[{k: "scholar", x: 760, s: 0.68}]} props={[{k: "books", x: 1360, y: 900, s: 0.9}]} />
			</Beat>
			<Beat name="2021年には、仏教学者の石井公" captions={c} from={0} startMs={63486} endMs={74483}>
				<Shots>
					<Tableau set="meiji" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "paper", x: 760, y: 560, s: 0.5, front: true, at: 0.1}]} />
					<Tableau set="archive" props={[{k: "books", x: 600, y: 900, s: 1.0, v: 8}, {k: "books", x: 1300, y: 900, s: 1.0, v: 5}]} />
				</Shots>
			</Beat>
			<Beat name="2026年3月には、國學院大學で" captions={c} from={0} startMs={74483} endMs={86985}>
				<Shots>
					<Tableau set="museum" cast={[{k: "scholar", x: 500, s: 0.5}, {k: "scholar", x: 760, s: 0.5}, {k: "scholar", x: 1160, s: 0.5}, {k: "scholar", x: 1420, s: 0.5}]} props={[{k: "screen", x: 960, y: 420, s: 0.8}]} />
					<Tableau set="lab" cast={[{k: "scholar", x: 600, s: 0.64}]} props={[{k: "scroll", x: 1200, y: 520, s: 0.8}]} />
				</Shots>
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
				<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.7, lit: true}]} props={[{k: "glow", x: 960, y: 420, s: 0.8}]} />
			</Beat>
	</SceneFrame>
);
