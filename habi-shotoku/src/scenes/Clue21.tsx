import {Beat, Shots} from '../components/Beat';
import {ForgedTexts, MasashigeReads, ProphecyScroll} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, YearMark} from '../components/ShotokuKit';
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
					<YearMark year={1332} text={"楠木正成、四天王寺へ"} from={1300} />
					<Photo id="kusunoki-statue" move="in" />
				</Shots>
			</Beat>
			<Beat name="軍記物語の太平記は、そのときの出" captions={c} from={0} startMs={10046} endMs={15219}>
				<Photo id="taiheiki-scroll" move="scroll" />
				<Emphasis text={"[太平記]は書く"} variant="slide" />
			</Beat>
			<Beat name="正成は、寺の老僧に頼んだ。太子が" captions={c} from={0} startMs={15219} endMs={25086}>
				<Shots>
					<Photo id="kusunoki-shitennoji" move="in" />
					<MasashigeReads />
				</Shots>
				<Emphasis text={"太子の[未来記]"} variant="band" />
			</Beat>
			<Beat name="老僧は、たやすく人に見せるもので" captions={c} from={0} startMs={25086} endMs={34259}>
				<Shots>
					<ProphecyScroll />
					<Photo id="shitennoji-ukiyoe" move="in" />
				</Shots>
				<Emphasis text={"[金の軸]の巻物"} variant="stamp" />
			</Beat>
			<Beat name="そこには、こう書かれていた。" captions={c} from={0} startMs={34259} endMs={52531}>
				<Shots>
					<Quote src={"太平記"} text={"人王九十五代に当たって／天下一たび乱れて"} tone="gold" />
					<Quote src={"太平記"} text={"東魚来たりて／四海を呑む"} tone="stone" />
					<Quote src={"太平記"} text={"日西天に没すること／三百七十余箇日／西鳥来たりて東魚を食らふ"} />
				</Shots>
			</Beat>
			<Beat name="正成は、こう読んだ。95代の王は" captions={c} from={0} startMs={52531} endMs={68553}>
				<Shots>
					<Photo id="godaigo" move="in" />
					<ReliefMap view="japan" pins={[{at: P.kamakura, name: "鎌倉（北条氏）", big: true, t: 12}, {at: P.kyoto, name: "京", t: 26}, {at: P.oki, name: "隠岐", t: 40}]} lines={[{pts: [P.kyoto, P.oki], color: "#8fb8ff", label: "流される", t: 20, arrow: true}]} />
					<InkWord word={"東の魚＝北条"} hue="#ff9b5e" />
				</Shots>
			</Beat>
			<Beat name="そして翌年、1333年。後醍醐天" captions={c} from={0} startMs={68553} endMs={76414}>
				<Shots>
					<Photo id="oki-matengai" move="in" />
					<YearMark year={1333} text={"鎌倉幕府、滅ぶ"} from={1332} />
				</Shots>
				<Emphasis text={"予言どおり[幕府]が滅ぶ"} variant="type" />
			</Beat>
			<Beat name="だが、研究者は、太子の未来記が書" captions={c} from={0} startMs={76414} endMs={91230}>
				<Shots>
					<NumberShot to={400} unit={"年後"} caption={"未来記が書物に現れるまで"} />
					<ForgedTexts />
				</Shots>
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
			<Deliberation captions={c} speakers={captionSpeakers.Clue21} from={13} to={16} card={verdictCards.Clue21[0]} seats={{A: 4, B: 2}} />
			<Beat name="1300年前の皇子は、未来を見て" captions={c} from={0} startMs={141618} endMs={147090}>
				<Photo id="kusunoki-shitennoji" move="out" crop={[50, 40, 1.6]} />
			</Beat>
			<Beat name="では、人々は、そんな太子を、どの" captions={c} from={0} startMs={147090} endMs={153200}>
				<InkWord word={"人々は、太子をどう祀ったか"} />
			</Beat>
	</SceneFrame>
);
