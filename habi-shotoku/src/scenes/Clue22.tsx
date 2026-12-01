import {Beat, Shots} from '../components/Beat';
import {FaithSpread, ShinranDream} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, YearMark} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue22Captions as c} from '../data/captions';

// 聖徳太子は、亡くなってすぐ、観音の化身とあがめられた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue22 = () => (
	<SceneFrame captions={c} voice="Clue22" label="第22の手がかり" title="聖徳太子は、亡くなってすぐ、観音の化身とあがめられた？">
			<Beat name="太子は、いまでは、観音の化身とし" captions={c} from={0} startMs={0} endMs={5001}>
				<Photo id="eden-nara" move="in" />
			</Beat>
			<Beat name="だが、そうした信仰は、少しずつ形" captions={c} from={0} startMs={5001} endMs={9747}>
				<FaithSpread />
				<Emphasis text={"信仰は[少しずつ]"} variant="slide" />
			</Beat>
			<Beat name="奈良時代のなかごろには、太子は、" captions={c} from={0} startMs={9747} endMs={17107}>
				<InkWord word={"慧思"} sub={"中国の高僧の生まれ変わり？"} vertical />
			</Beat>
			<Beat name="そして、太子を救世観音の化身とす" captions={c} from={0} startMs={17107} endMs={25779}>
				<Shots>
					<Quote src={"聖徳太子伝暦"} text={"救世観音の化身"} tone="gold" />
					<Photo id="eden-nara" move="in" crop={[70, 30, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="鎌倉時代になると、太子への信仰は" captions={c} from={0} startMs={25779} endMs={31006}>
				<Photo id="rokkakudo-ukiyoe" move="in" />
				<Emphasis text={"京都の[六角堂]"} variant="band" />
			</Beat>
			<Beat name="浄土真宗を開いた親鸞は、1201" captions={c} from={0} startMs={31006} endMs={40937}>
				<Shots>
					<ShinranDream />
					<Photo id="honen-kagami" move="in" />
				</Shots>
				<Emphasis text={"[夢のお告げ]"} variant="stamp" />
			</Beat>
			<Beat name="親鸞は、太子をたたえる歌を191" captions={c} from={0} startMs={40937} endMs={49854}>
				<Shots>
					<Photo id="shinran-eden" move="in" />
					<NumberShot to={191} unit={"首"} caption={"親鸞が太子をたたえた歌"} />
				</Shots>
				<Emphasis text={"太子は[和国の教主]"} variant="type" />
			</Beat>
			<Beat name="研究者は、1322年の太子の70" captions={c} from={0} startMs={49854} endMs={57993}>
				<Shots>
					<YearMark year={1322} text={"太子の700回忌"} sub={"太子信仰が、いちばん盛んな時代"} from={1300} />
					<InkWord word={"太子信仰の頂点"} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={57993} endMs={63384}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={63384} endMs={71475}>
				<Shots>
					<JudgeTalk shot="court-verdict" framing="left" verdict="refuted" />
					<JudgeTalk shot="court-think" framing="wide" verdict="refuted" />
				</Shots>
			</Beat>
			<Beat name="では、太子が建てた寺の宝は、どの" captions={c} from={0} startMs={71475} endMs={77500}>
				<InkWord word={"寺の宝は、どう守られたか"} />
			</Beat>
	</SceneFrame>
);
