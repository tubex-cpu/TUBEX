import {Beat, Shots} from '../components/Beat';
import {GlassPlateCamera, KondoFire, MuralColor} from '../components/ShotokuArt';
import {PixelZoom, Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue23Captions as c} from '../data/captions';

// 法隆寺の金堂の壁画は、火事で失われた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue23 = () => (
	<SceneFrame captions={c} voice="Clue23" label="第23の手がかり" title="法隆寺の金堂の壁画は、火事で失われた？">
			<Beat name="法隆寺の金堂の内側には、飛鳥時代" captions={c} from={0} startMs={0} endMs={8670}>
				<Shots>
					<Photo id="mural6" move="in" />
					<Photo id="mural6" move="in" crop={[30, 40, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="だが、1949年1月26日の朝、" captions={c} from={0} startMs={8670} endMs={22825}>
				<Shots>
					<Photo id="kondo-1949" move="in" />
					<KondoFire />
				</Shots>
			</Beat>
			<Beat name="翌1950年、文化財保護法がつく" captions={c} from={0} startMs={22825} endMs={33801}>
				<Shots>
					<Tableau set="meiji" cast={[{k: "scholar", x: 500, s: 0.56, flip: false}, {k: "scholar", x: 760, s: 0.56, flip: false}, {k: "scholar", x: 1160, s: 0.56, flip: true}, {k: "scholar", x: 1420, s: 0.56, flip: true}]} props={[{k: "books", x: 960, y: 900, s: 0.8}]} />
					<Tableau set="night" cast={[{k: "person", x: 600, s: 0.56, walk: 200}, {k: "person", x: 860, s: 0.56, walk: 200}]} props={[{k: "hall", x: 1400, y: 900, s: 0.9}, {k: "lantern", x: 760, y: 900, s: 1}]} cam="panL" />
				</Shots>
			</Beat>
			<Beat name="焼けた壁画は、捨てられなかった。" captions={c} from={0} startMs={33801} endMs={45630}>
				<Shots>
					<Photo id="mural6-after" move="in" />
					<Photo id="mural-wada" move="in" />
				</Shots>
			</Beat>
			<Beat name="そして2026年7月。焼ける前の" captions={c} from={0} startMs={45630} endMs={51571}>
				<MuralColor />
			</Beat>
			<Beat name="手がかりは、火事の14年前、19" captions={c} from={0} startMs={51571} endMs={60137}>
				<Shots>
					<GlassPlateCamera />
					<Photo id="mural6-top" move="in" crop={[50, 30, 1.6]} />
				</Shots>
			</Beat>
			<Beat name="壁画を実物と同じ大きさで写した白" captions={c} from={0} startMs={60137} endMs={73118}>
				<Shots>
					<Photo id="mural6-top" move="in" />
					<Photo id="mural-apsara" move="in" />
				</Shots>
			</Beat>
			<Beat name="画像は、およそ8億画素。もとにな" captions={c} from={0} startMs={73118} endMs={80627}>
				<PixelZoom />
			</Beat>
			<Beat name="この画像は、奈良国立博物館の特別" captions={c} from={0} startMs={80627} endMs={94174}>
				<Shots>
					<Tableau set="museum" cast={[{k: "person", x: 360, s: 0.52, flip: false, walk: 60}, {k: "person", x: 600, s: 0.52, flip: false, walk: 60}, {k: "person", x: 1320, s: 0.52, flip: true, walk: 60}, {k: "person", x: 1560, s: 0.52, flip: true, walk: 60}]} props={[{k: "glow", x: 960, y: 500, s: 1.0}]} />
					<Tableau set="templein" cast={[{k: "person", x: 700, s: 0.56}, {k: "person", x: 1200, s: 0.56, flip: true}]} props={[{k: "fire", x: 960, y: 860, s: 0.2}, {k: "smoke", x: 960, y: 860, s: 1}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={94174} endMs={99363}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={99363} endMs={109107}>
				<Shots>
					<JudgeTalk shot="court-listen" framing="face" verdict="proven" />
					<JudgeTalk shot="court-verdict" framing="right" verdict="proven" />
				</Shots>
			</Beat>
			<Beat name="では、聖徳太子への信仰は、いまも" captions={c} from={0} startMs={109107} endMs={114733}>
				<Photo id="tamamushi-tigress" move="in" />
			</Beat>
	</SceneFrame>
);
