import {Beat, Shots} from '../components/Beat';
import {ClanFall} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, YearMark} from '../components/ShotokuKit';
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
				<InkWord word={"山背大兄王"} sub={"太子の子"} vertical />
			</Beat>
			<Beat name="日本書紀によれば、643年の11" captions={c} from={0} startMs={7155} endMs={16083}>
				<Shots>
					<YearMark year={643} text={"蘇我入鹿、斑鳩の宮を襲う"} from={622} />
					<ClanFall />
				</Shots>
			</Beat>
			<Beat name="山背大兄王は、いったん生駒の山へ" captions={c} from={0} startMs={16083} endMs={20275}>
				<ReliefMap view="yamato" pins={[{at: P.ikaruga, name: "斑鳩宮", t: 12}, {at: P.ikoma, name: "生駒山", big: true, t: 26}]} lines={[{pts: [P.ikaruga, P.ikoma], color: "#ff7a2e", t: 20, arrow: true}]} focus={P.ikoma} zoom={1.4} />
			</Beat>
			<Beat name="家来の三輪文屋君は、東の国へ行っ" captions={c} from={0} startMs={20275} endMs={26462}>
				<Quote src={"三輪文屋君の進言"} text={"東の国へ行き／兵を集めて戦おう"} tone="stone" />
			</Beat>
			<Beat name="だが、山背大兄王は、こう言って断" captions={c} from={0} startMs={26462} endMs={36329}>
				<Shots>
					<Quote src={"山背大兄王の言葉"} text={"わが身ひとつのために／人々を苦しめたくはない"} tone="gold" />
					<InkWord word={"戦わない"} />
				</Shots>
			</Beat>
			<Beat name="そして、斑鳩の寺に戻り、一族とと" captions={c} from={0} startMs={36329} endMs={42270}>
				<Photo id="saiin-2" move="in" />
				<Emphasis text={"[一族]とともに"} variant="slide" />
			</Beat>
			<Beat name="こうして、太子の一族、上宮王家は" captions={c} from={0} startMs={42270} endMs={50451}>
				<Shots>
					<NumberShot to={20} unit={"年"} caption={"太子の死から、一族が絶えるまで"} />
					<InkWord word={"上宮王家、絶える"} />
				</Shots>
				<Emphasis text={"[20年]で一族が絶えた"} variant="band" />
			</Beat>
			<Beat name="山背大兄王の母は、蘇我馬子の娘だ" captions={c} from={0} startMs={50451} endMs={62985}>
				<Shots>
					<Quote src={"つながり"} text={"蘇我馬子の娘が／山背大兄王の母"} tone="stone" />
					<YearMark year={645} text={"乙巳の変"} sub={"入鹿も討たれる"} from={643} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={62985} endMs={68173}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={68173} endMs={73118}>
				<JudgeTalk shot="court-bow" framing="wide" verdict="proven" />
			</Beat>
			<Beat name="では、太子は、どこに葬られたのか" captions={c} from={0} startMs={73118} endMs={77733}>
				<InkWord word={"太子は、どこに"} />
			</Beat>
	</SceneFrame>
);
