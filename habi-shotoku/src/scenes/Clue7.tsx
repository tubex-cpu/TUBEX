import {Beat, Shots} from '../components/Beat';
import {TenVoices} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue7Captions as c} from '../data/captions';

// 聖徳太子は、一度に10人の話を聞き分けた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue7 = () => (
	<SceneFrame captions={c} voice="Clue7" label="第7の手がかり" title="聖徳太子は、一度に10人の話を聞き分けた？">
			<Beat name="聖徳太子といえば、一度に10人の" captions={c} from={0} startMs={0} endMs={6227}>
				<TenVoices />
			</Beat>
			<Beat name="この話は、日本書紀にたしかに書か" captions={c} from={0} startMs={6227} endMs={9939}>
				<Photo id="shoki-iwasaki" move="in" />
			</Beat>
			<Beat name="日本書紀は、太子について、生まれ" captions={c} from={0} startMs={9939} endMs={17694}>
				<Tableau set="mist" cast={[{k: "womankneel", x: 760, s: 0.66}, {k: "baby", x: 980, s: 0.9, y: 820}]} props={[{k: "glow", x: 960, y: 700, s: 0.7}]} focus={[960, 700]} />
			</Beat>
			<Beat name="そして、大人になると、一度に10" captions={c} from={0} startMs={17694} endMs={30078}>
				<Shots>
					<Tableau set="palace" cast={[{k: "prince", x: 960, s: 0.64, lit: true}, {k: "person", x: 160, s: 0.42, flip: false}, {k: "person", x: 300, s: 0.42, flip: false}, {k: "person", x: 440, s: 0.42, flip: false}, {k: "person", x: 580, s: 0.42, flip: false}, {k: "person", x: 720, s: 0.42, flip: false}, {k: "person", x: 1200, s: 0.42, flip: true}, {k: "person", x: 1340, s: 0.42, flip: true}, {k: "person", x: 1480, s: 0.42, flip: true}, {k: "person", x: 1620, s: 0.42, flip: true}, {k: "person", x: 1760, s: 0.42, flip: true}]} cam="pull" />
					<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.7}]} props={[{k: "glow", x: 900, y: 420, s: 0.5}, {k: "glow", x: 1020, y: 420, s: 0.5}]} focus={[960, 400]} />
				</Shots>
			</Beat>
			<Beat name="さらに日本書紀は、太子が、まだ起" captions={c} from={0} startMs={30078} endMs={36393}>
				<Tableau set="night" cast={[{k: "prince", x: 760, s: 0.64}]} props={[{k: "moon", x: 1300, y: 260, s: 1}]} cam="rise" />
			</Beat>
			<Beat name="ところが、ほかの書物では、人数が" captions={c} from={0} startMs={36393} endMs={40297}>
				<Tableau set="study" props={[{k: "books", x: 700, y: 900, s: 1.0, v: 6}, {k: "scroll", x: 1200, y: 520, s: 0.8, v: 10}]} />
			</Beat>
			<Beat name="平安時代の上宮聖徳法王帝説や、聖" captions={c} from={0} startMs={40297} endMs={47603}>
				<Tableau set="archive" cast={[{k: "monkpray", x: 600, s: 0.56}]} props={[{k: "scroll", x: 1200, y: 520, s: 0.9, v: 8, at: 0.1}]} />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={47603} endMs={53261}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={53261} endMs={60254}>
				<JudgeTalk shot="court-listen" framing="right" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子の不思議な話は、ほかに" captions={c} from={0} startMs={60254} endMs={65366}>
				<Photo id="eden-fuji" move="in" crop={[80, 10, 3.2]} />
			</Beat>
	</SceneFrame>
);
