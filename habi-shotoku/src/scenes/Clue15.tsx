import {Beat, Shots} from '../components/Beat';
import {BanknoteCount} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue15Captions as c} from '../data/captions';

// お札の聖徳太子の顔は、本人を描いたもの？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue15 = () => (
	<SceneFrame captions={c} voice="Clue15" label="第15の手がかり" title="お札の聖徳太子の顔は、本人を描いたもの？">
			<Beat name="聖徳太子は、1930年から198" captions={c} from={0} startMs={0} endMs={12361}>
				<Shots>
					<BanknoteCount />
					<Photo id="toubon-miei" move="in" crop={[50, 25, 1.5]} />
				</Shots>
			</Beat>
			<Beat name="そのもとになったのは、唐本御影と" captions={c} from={0} startMs={12361} endMs={21246}>
				<Shots>
					<Photo id="toubon-miei" move="in" />
					<Photo id="toubon-miei" move="in" crop={[50, 35, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="この絵は、1878年に、法隆寺か" captions={c} from={0} startMs={21246} endMs={29129}>
				<Tableau set="meiji" cast={[{k: "monk", x: 600, s: 0.6}, {k: "envoy", x: 1300, s: 0.6, flip: true}]} props={[{k: "chest", x: 960, y: 900, s: 0.9, at: 0.1}]} />
			</Beat>
			<Beat name="だが、この絵が描かれた時期には、" captions={c} from={0} startMs={29129} endMs={36787}>
				<Photo id="toubon-miei" move="out" crop={[22, 45, 1.9]} />
			</Beat>
			<Beat name="いちばん早い説でも、太子が亡くな" captions={c} from={0} startMs={36787} endMs={44478}>
				<Tableau set="palace" cast={[{k: "prince", x: 600, s: 0.62, gone: 0.35}, {k: "person", x: 1300, s: 0.6, flip: true}]} props={[{k: "brush", x: 1100, y: 860, s: 1.0}, {k: "paper", x: 1100, y: 560, s: 0.7, at: 0.4}]} />
			</Beat>
			<Beat name="1983年には、ある歴史学者が、" captions={c} from={0} startMs={44478} endMs={56467}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholar", x: 600, s: 0.66, pose: 1}]} props={[{k: "paper", x: 1200, y: 520, s: 0.8, v: 3, at: 0.1}]} />
					<Photo id="toubon-miei" move="in" crop={[60, 80, 2.2]} />
				</Shots>
			</Beat>
			<Beat name="だがその後、この文字は、布に織り" captions={c} from={0} startMs={56467} endMs={63646}>
				<Photo id="toubon-miei" move="in" crop={[60, 85, 3.0]} />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={63646} endMs={69304}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={69304} endMs={75678}>
				<JudgeTalk shot="court-listen" framing="face" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子が建てた法隆寺は、太子" captions={c} from={0} startMs={75678} endMs={81466}>
				<Tableau set="road" cast={[{k: "craftsman", x: 600, s: 0.58}]} props={[{k: "hall", x: 1300, y: 900, s: 0.8}]} />
			</Beat>
	</SceneFrame>
);
