import {Beat, Shots} from '../components/Beat';
import {ClanFall} from '../components/ShotokuArt';
import {SogaTree, Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue19Captions as c} from '../data/captions';

// 聖徳太子の一族は、20年ほどで滅んだ？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue19 = () => (
	<SceneFrame captions={c} voice="Clue19" label="第19の手がかり" title="聖徳太子の一族は、20年ほどで滅んだ？">
			<Beat name="太子の子、山背大兄王は、太子が亡" captions={c} from={0} startMs={0} endMs={7155}>
				<Tableau set="palace" cast={[{k: "prince", x: 960, s: 0.62}, {k: "woman", x: 1360, s: 0.56, flip: true}, {k: "child", x: 1560, s: 0.55, flip: true}]} props={[{k: "lantern", x: 360, y: 900, s: 1}]} />
			</Beat>
			<Beat name="日本書紀によれば、643年の11" captions={c} from={0} startMs={7155} endMs={16083}>
				<Shots>
					<Photo id="yamashiro-attack" move="in" crop={[50, 42, 1.7]} />
					<ClanFall />
				</Shots>
			</Beat>
			<Beat name="山背大兄王は、いったん生駒の山へ" captions={c} from={0} startMs={16083} endMs={20275}>
				<ReliefMap view="yamato" pins={[{at: P.ikaruga, name: "斑鳩宮", t: 12}, {at: P.ikoma, name: "生駒山", big: true, t: 26}]} lines={[{pts: [P.ikaruga, P.ikoma], color: "#ff7a2e", t: 20, arrow: true}]} focus={P.ikoma} zoom={1.4} />
			</Beat>
			<Beat name="家来の三輪文屋君は、東の国へ行っ" captions={c} from={0} startMs={20275} endMs={26462}>
				<Tableau set="mountain" cast={[{k: "prince", x: 1100, s: 0.6}, {k: "envoybow", x: 700, s: 0.55, pose: 0.6}]} props={[{k: "moon", x: 1600, y: 160, s: 1}]} />
			</Beat>
			<Beat name="だが、山背大兄王は、こう言って断" captions={c} from={0} startMs={26462} endMs={36329}>
				<Shots>
					<Tableau set="templein" cast={[{k: "prince", x: 760, s: 0.62, lit: true}, {k: "person", x: 1200, s: 0.52, flip: true}]} props={[{k: "glow", x: 760, y: 600, s: 0.7}]} cam="pull" />
					<Tableau set="village" cast={[{k: "person", x: 300, s: 0.5, flip: false}, {k: "person", x: 520, s: 0.5, flip: false}, {k: "person", x: 740, s: 0.5, flip: false}, {k: "person", x: 1180, s: 0.5, flip: true}, {k: "person", x: 1400, s: 0.5, flip: true}, {k: "person", x: 1620, s: 0.5, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="そして、斑鳩の寺に戻り、一族とと" captions={c} from={0} startMs={36329} endMs={42270}>
				<Photo id="saiin-2" move="in" />
			</Beat>
			<Beat name="こうして、太子の一族、上宮王家は" captions={c} from={0} startMs={42270} endMs={50451}>
				<Shots>
					<Tableau set="night" cast={[{k: "soldier", x: 300, s: 0.55, pose: 0}, {k: "soldier", x: 520, s: 0.55, pose: 1}, {k: "soldier", x: 740, s: 0.55, pose: 2}]} props={[{k: "hall", x: 1300, y: 900, s: 0.9}, {k: "smoke", x: 1300, y: 700, s: 1}]} cam="pull" />
					<Tableau set="mist" props={[{k: "altar", x: 960, y: 900, s: 1.0}]} />
				</Shots>
			</Beat>
			<Beat name="山背大兄王の母は、蘇我馬子の娘だ" captions={c} from={0} startMs={50451} endMs={62985}>
				<Shots>
					<SogaTree />
					<Photo id="iruka-yoshitoshi" move="in" />
				</Shots>
				<Emphasis text={"同じ[蘇我]の血"} variant="type" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={62985} endMs={68173}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={68173} endMs={73118}>
				<JudgeTalk shot="court-bow" framing="wide" verdict="proven" />
			</Beat>
			<Beat name="では、太子は、どこに葬られたのか" captions={c} from={0} startMs={73118} endMs={77733}>
				<Photo id="eifukuji" move="in" />
			</Beat>
	</SceneFrame>
);
