import {Beat, Shots} from '../components/Beat';
import {GlassPlateCamera, MuralColor} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, YearMark} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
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
					<YearMark year={1949} text={"1月26日の朝、金堂から火"} from={1940} />
				</Shots>
				<Emphasis text={"壁画の[大半]が焼けた"} variant="slide" />
			</Beat>
			<Beat name="翌1950年、文化財保護法がつく" captions={c} from={0} startMs={22825} endMs={33801}>
				<Shots>
					<YearMark year={1950} text={"文化財保護法"} from={1949} />
					<YearMark year={1955} text={"1月26日、文化財防火デー"} from={1950} />
				</Shots>
			</Beat>
			<Beat name="焼けた壁画は、捨てられなかった。" captions={c} from={0} startMs={33801} endMs={45630}>
				<Shots>
					<Photo id="mural6-after" move="in" />
					<Photo id="mural-wada" move="in" />
				</Shots>
				<Emphasis text={"焼けた壁画は[捨てられなかった]"} variant="band" />
			</Beat>
			<Beat name="そして2026年7月。焼ける前の" captions={c} from={0} startMs={45630} endMs={51571}>
				<MuralColor />
				<Emphasis text={"[2026年]、色がよみがえる"} variant="stamp" />
			</Beat>
			<Beat name="手がかりは、火事の14年前、19" captions={c} from={0} startMs={51571} endMs={60137}>
				<Shots>
					<GlassPlateCamera />
					<YearMark year={1935} text={"便利堂が、ガラス原板に撮影"} from={1930} />
				</Shots>
				<Emphasis text={"[1935年]のガラス写真"} variant="type" />
			</Beat>
			<Beat name="壁画を実物と同じ大きさで写した白" captions={c} from={0} startMs={60137} endMs={73118}>
				<Shots>
					<Photo id="mural6-top" move="in" />
					<Photo id="mural-apsara" move="in" />
				</Shots>
				<Emphasis text={"[白黒]と[色]のガラス原板"} variant="slide" />
			</Beat>
			<Beat name="画像は、およそ8億画素。もとにな" captions={c} from={0} startMs={73118} endMs={80627}>
				<NumberShot to={8} unit={"億画素"} caption={"よみがえった画像"} />
			</Beat>
			<Beat name="この画像は、奈良国立博物館の特別" captions={c} from={0} startMs={80627} endMs={94174}>
				<Shots>
					<NumberShot to={300} unit={"億画素"} caption={"もとになった白黒写真"} />
					<InkWord word={"焼けた壁画そのものも、公開"} />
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
				<InkWord word={"信仰は、いまも生きているか"} />
			</Beat>
	</SceneFrame>
);
