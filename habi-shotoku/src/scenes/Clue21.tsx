import {Beat, Shots} from '../components/Beat';
import {ForgedTexts, MasashigeReads, ProphecyScroll} from '../components/ShotokuArt';
import {ProphecyVerse, Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue21Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 聖徳太子は、未来を予言していた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue21 = () => (
	<SceneFrame captions={c} voice="Clue21" label="第21の手がかり" title="聖徳太子は、未来を予言していた？">
			<Beat name="鎌倉幕府が倒れる少し前、1332" captions={c} from={0} startMs={0} endMs={10046}>
				<Shots>
					<Tableau set="road" cast={[{k: "warrior", x: 700, s: 0.64, walk: 240}]} props={[{k: "pagoda", x: 1500, y: 900, s: 0.6}]} cam="panL" />
					<Photo id="kusunoki-statue" move="in" />
				</Shots>
			</Beat>
			<Beat name="軍記物語の太平記は、そのときの出" captions={c} from={0} startMs={10046} endMs={15219}>
				<Photo id="taiheiki-scroll" move="scroll" />
			</Beat>
			<Beat name="正成は、寺の老僧に頼んだ。太子が" captions={c} from={0} startMs={15219} endMs={25086}>
				<Shots>
					<Photo id="kusunoki-shitennoji" move="in" />
					<MasashigeReads />
				</Shots>
			</Beat>
			<Beat name="老僧は、たやすく人に見せるもので" captions={c} from={0} startMs={25086} endMs={34259}>
				<Shots>
					<ProphecyScroll />
					<Photo id="shitennoji-ukiyoe" move="in" />
				</Shots>
			</Beat>
			<Beat name="そこには、こう書かれていた。" captions={c} from={0} startMs={34259} endMs={52531}>
				<Shots>
					<Photo id="taiheiki-scroll" move="in" crop={[40, 50, 1.8]} />
					<ProphecyVerse />
					<Tableau set="sea" props={[{k: "moon", x: 1600, y: 170, s: 1}]} cam="panR" />
				</Shots>
			</Beat>
			<Beat name="正成は、こう読んだ。95代の王は" captions={c} from={0} startMs={52531} endMs={68553}>
				<Shots>
					<Photo id="godaigo" move="in" />
					<ReliefMap view="japan" pins={[{at: P.kamakura, name: "鎌倉（北条氏）", big: true, t: 12}, {at: P.kyoto, name: "京", t: 26}, {at: P.oki, name: "隠岐", t: 40}]} lines={[{pts: [P.kyoto, P.oki], color: "#8fb8ff", label: "流される", t: 20, arrow: true}]} />
					<Tableau set="sea" props={[{k: "ship", x: 600, y: 720, s: 0.8, drift: 500}, {k: "moon", x: 1600, y: 180, s: 1}]} cam="panL" />
				</Shots>
			</Beat>
			<Beat name="そして翌年、1333年。後醍醐天" captions={c} from={0} startMs={68553} endMs={76414}>
				<Shots>
					<Photo id="oki-matengai" move="in" />
					<Tableau set="burning" cast={[{k: "warrior", x: 600, s: 0.62}, {k: "soldier", x: 1300, s: 0.56, flip: true}]} props={[{k: "banner", x: 960, y: 900, s: 0.8}]} />
				</Shots>
			</Beat>
			<Beat name="だが、研究者は、太子の未来記が書" captions={c} from={0} startMs={76414} endMs={91230}>
				<Shots>
					<ForgedTexts />
					<Tableau set="archive" cast={[{k: "monk", x: 600, s: 0.6}]} props={[{k: "scroll", x: 1200, y: 520, s: 0.9, v: 9, at: 0.1}]} />
				</Shots>
				<Emphasis text={"なぜ[太子の名]を借りたのか"} variant="slide" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={91230} endMs={96888}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={96888} endMs={111739}>
				<Shots>
					<JudgeTalk shot="court-think" framing="face" verdict="insufficient" />
					<JudgeTalk shot="court-listen" framing="left" verdict="insufficient" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue21} from={13} to={16} card={verdictCards.Clue21[0]} />
			<Beat name="1300年前の皇子は、未来を見て" captions={c} from={0} startMs={141618} endMs={147090}>
				<Photo id="kusunoki-shitennoji" move="out" crop={[50, 40, 1.6]} />
			</Beat>
			<Beat name="では、人々は、そんな太子を、どの" captions={c} from={0} startMs={147090} endMs={153200}>
				<Tableau set="templein" cast={[{k: "prayer", x: 560, s: 0.6}, {k: "prayer", x: 1360, s: 0.6, flip: true, pose: 1}]} props={[{k: "kannon", x: 960, y: 860, s: 0.5}]} />
			</Beat>
	</SceneFrame>
);
