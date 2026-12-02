import {Beat, Shots} from '../components/Beat';
import {GaranLayouts} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue16Captions as c} from '../data/captions';

// 法隆寺は、聖徳太子が建てたままの寺？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue16 = () => (
	<SceneFrame captions={c} voice="Clue16" label="第16の手がかり" title="法隆寺は、聖徳太子が建てたままの寺？">
			<Beat name="法隆寺は、現存する世界最古の木造" captions={c} from={0} startMs={0} endMs={11977}>
				<Shots>
					<Photo id="saiin-pano" move="in" />
					<Tableau set="night" props={[{k: "pagoda", x: 700, y: 900, s: 0.9}, {k: "hall", x: 1280, y: 900, s: 0.9}, {k: "moon", x: 1650, y: 170, s: 1}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="金堂の薬師如来像の光背には、推古" captions={c} from={0} startMs={11977} endMs={21267}>
				<Shots>
					<Photo id="suiko" move="in" />
					<Tableau set="templein" cast={[{k: "empress", x: 600, s: 0.56}, {k: "prince", x: 1340, s: 0.6, flip: true}]} props={[{k: "kannon", x: 960, y: 860, s: 0.5}]} />
				</Shots>
			</Beat>
			<Beat name="ところが、日本書紀には、670年" captions={c} from={0} startMs={21267} endMs={30931}>
				<Shots>
					<Photo id="shoki-670" move="in" />
					<Tableau set="burning" props={[{k: "pagoda", x: 760, y: 900, s: 0.8}, {k: "hall", x: 1300, y: 900, s: 0.8}]} />
				</Shots>
			</Beat>
			<Beat name="では、いまの法隆寺は、焼けたあと" captions={c} from={0} startMs={30931} endMs={39550}>
				<Shots>
					<Tableau set="mist" props={[{k: "hall", x: 960, y: 900, s: 1.1}, {k: "smoke", x: 960, y: 700, s: 1}]} cam="pull" />
					<Tableau set="village" cast={[{k: "craftsman", x: 500, s: 0.58}, {k: "craftsman", x: 760, s: 0.58}]} props={[{k: "hall", x: 1340, y: 900, s: 0.8, at: 0.2}]} />
				</Shots>
			</Beat>
			<Beat name="決着をつけたのは、1939年の発" captions={c} from={0} startMs={39550} endMs={50323}>
				<Shots>
					<Photo id="wakakusa-1939" move="in" />
					<Photo id="wakakusa-site" move="in" />
				</Shots>
			</Beat>
			<Beat name="若草伽藍では、金堂と塔が、南北に" captions={c} from={0} startMs={50323} endMs={62409}>
				<Shots>
					<GaranLayouts />
					<Photo id="wakakusa-shinso" move="in" />
				</Shots>
			</Beat>
			<Beat name="2004年には、若草伽藍の跡から" captions={c} from={0} startMs={62409} endMs={70046}>
				<Photo id="wakakusa-burnt" move="in" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={70046} endMs={75437}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={75437} endMs={81225}>
				<JudgeTalk shot="court-verdict" framing="face" verdict="refuted" />
			</Beat>
			<Beat name="では、建て直された法隆寺には、何" captions={c} from={0} startMs={81225} endMs={87100}>
				<Photo id="pagoda-wide" move="up" />
			</Beat>
	</SceneFrame>
);
