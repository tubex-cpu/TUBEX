import {Beat, Shots} from '../components/Beat';
import {YearsHidden} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue2Captions as c} from '../data/captions';

// 救世観音は、200年以上、誰も見ていなかった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue2 = () => (
	<SceneFrame captions={c} voice="Clue2" label="第2の手がかり" title="救世観音は、200年以上、誰も見ていなかった？">
			<Beat name="フェノロサの記録には、この像は、" captions={c} from={0} startMs={0} endMs={7518}>
				<NumberShot to={200} unit={"年以上"} caption={"誰の目にも触れていない"} />
			</Beat>
			<Beat name="だが、この200年という数字は、" captions={c} from={0} startMs={7518} endMs={14633}>
				<Scholar name={"フェノロサ"} role={"アメリカの美術研究家"} claim={"200年という数字は、僧侶から聞いた話"} year={"1884年"} />
			</Beat>
			<Beat name="記録をたどると、救世観音は、鎌倉" captions={c} from={0} startMs={14633} endMs={24371}>
				<Shots>
					<YearsHidden />
					<YearMark year={1227} text={"救世観音は、すでに秘仏"} sub={"鎌倉時代"} from={1180} />
				</Shots>
				<Emphasis text={"[1227年]には、すでに秘仏"} variant="slide" />
			</Beat>
			<Beat name="平安時代の終わりには、僧侶でさえ" captions={c} from={0} startMs={24371} endMs={30462}>
				<Quote src={"平安時代の終わり"} text={"僧侶でさえ／扉を開けることを／禁じられた"} tone="stone" />
			</Beat>
			<Beat name="では、この仏は、本当は何百年、闇" captions={c} from={0} startMs={30462} endMs={35998}>
				<InkWord word={"何百年、闇の中に？"} />
			</Beat>
			<Beat name="扉が開かれた年にも、1884年の" captions={c} from={0} startMs={35998} endMs={44382}>
				<Shots>
					<YearMark year={1886} text={"扉が開かれた年？"} sub={"奈良県の資料"} from={1884} />
					<InkWord word={"1884年か、1886年か"} />
				</Shots>
			</Beat>
			<Beat name="開ければ雷が落ちる、という話もよ" captions={c} from={0} startMs={44382} endMs={52446}>
				<Shots>
					<InkWord word={"開ければ雷が落ちる"} hue="#cfd8ff" />
					<InkWord word={"古い出どころは、確かめられない"} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={52446} endMs={58104}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={58104} endMs={69257}>
				<Shots>
					<JudgeTalk shot="court-think" framing="left" verdict="insufficient" />
					<JudgeTalk shot="court-verdict" framing="face" verdict="insufficient" />
				</Shots>
			</Beat>
			<Beat name="では、なぜ、この仏は、聖徳太子の" captions={c} from={0} startMs={69257} endMs={76200}>
				<Photo id="shoryoin-taishi" move="in" />
			</Beat>
	</SceneFrame>
);
