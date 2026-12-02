import {Beat, Shots} from '../components/Beat';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue20Captions as c} from '../data/captions';

// 聖徳太子の墓には、3人が眠っている？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue20 = () => (
	<SceneFrame captions={c} voice="Clue20" label="第20の手がかり" title="聖徳太子の墓には、3人が眠っている？">
			<Beat name="大阪府の南部、その名も太子町に、" captions={c} from={0} startMs={0} endMs={5577}>
				<ReliefMap view="yamato" pins={[{at: P.eifukuji, name: "叡福寺（太子町）", big: true, t: 12}, {at: P.shitennoji, name: "四天王寺", t: 26}, {at: P.horyuji, name: "法隆寺", t: 40}]} focus={P.eifukuji} zoom={1.3} />
			</Beat>
			<Beat name="その境内にある丸い墓が、宮内庁が" captions={c} from={0} startMs={5577} endMs={12585}>
				<Photo id="eifukuji-funkyu" move="in" />
			</Beat>
			<Beat name="この墓には、太子と、母と、妃の3" captions={c} from={0} startMs={12585} endMs={21726}>
				<Shots>
					<Tableau set="templein" props={[{k: "altar", x: 960, y: 900, s: 1.0}, {k: "glow", x: 960, y: 560, s: 0.9}]} />
					<Photo id="eifukuji-gobyo" move="in" />
				</Shots>
			</Beat>
			<Beat name="2か月のうちに亡くなった、母、妃" captions={c} from={0} startMs={21726} endMs={30313}>
				<Shots>
					<Tableau set="tombnight" cast={[{k: "woman", x: 640, s: 0.5, enter: "fade"}, {k: "womankneel", x: 960, s: 0.6, enter: "fade", at: 0.15}, {k: "prince", x: 1280, s: 0.56, enter: "fade", at: 0.3}]} props={[{k: "mound", x: 1000, y: 900, s: 0.9}]} tint="#5a6a9a" />
					<Tableau set="night" props={[{k: "mound", x: 960, y: 860, s: 1.0}, {k: "moon", x: 1600, y: 170, s: 1}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="だが、墓に誰が葬られているのかに" captions={c} from={0} startMs={30313} endMs={40019}>
				<Shots>
					<Tableau set="mountain" props={[{k: "gate", x: 960, y: 900, s: 1.2}, {k: "mound", x: 960, y: 760, s: 0.7}]} cam="pull" />
					<Photo id="eifukuji-haisho" move="in" />
				</Shots>
			</Beat>
			<Beat name="鎌倉時代には、この墓に、空海、親" captions={c} from={0} startMs={40019} endMs={51102}>
				<Shots>
					<Tableau set="tombnight" cast={[{k: "monkpray", x: 560, s: 0.56}, {k: "monkpray", x: 960, s: 0.56}, {k: "monkpray", x: 1360, s: 0.56}]} props={[{k: "mound", x: 960, y: 620, s: 0.6}]} />
					<Photo id="eifukuji-gobyo-2" move="in" />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={51102} endMs={56760}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={56760} endMs={61939}>
				<JudgeTalk shot="court-listen" framing="right" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子は、死んだあとの時代に" captions={c} from={0} startMs={61939} endMs={68533}>
				<Tableau set="night" props={[{k: "scroll", x: 960, y: 520, s: 1.0, v: 12, at: 0.05}]} cam="rise" />
			</Beat>
	</SceneFrame>
);
