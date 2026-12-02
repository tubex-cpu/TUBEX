import {Beat, Shots} from '../components/Beat';
import {FaithSpread, ShinranDream} from '../components/ShotokuArt';
import {PoemSlips, Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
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
			</Beat>
			<Beat name="奈良時代のなかごろには、太子は、" captions={c} from={0} startMs={9747} endMs={17107}>
				<Shots>
					<Tableau set="sea" props={[{k: "ship", x: 1400, y: 720, s: 0.8, drift: -600}]} cam="panR" />
					<Photo id="eden-nara" move="in" crop={[30, 60, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="そして、太子を救世観音の化身とす" captions={c} from={0} startMs={17107} endMs={25779}>
				<Shots>
					<Tableau set="archive" cast={[{k: "monkpray", x: 600, s: 0.58}]} props={[{k: "scroll", x: 1200, y: 520, s: 0.9, at: 0.1}]} />
					<Photo id="eden-nara" move="in" crop={[70, 30, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="鎌倉時代になると、太子への信仰は" captions={c} from={0} startMs={25779} endMs={31006}>
				<Photo id="rokkakudo-ukiyoe" move="in" />
			</Beat>
			<Beat name="浄土真宗を開いた親鸞は、1201" captions={c} from={0} startMs={31006} endMs={40937}>
				<Shots>
					<ShinranDream />
					<Photo id="honen-kagami" move="in" />
				</Shots>
			</Beat>
			<Beat name="親鸞は、太子をたたえる歌を191" captions={c} from={0} startMs={40937} endMs={49854}>
				<Shots>
					<Photo id="shinran-eden" move="in" />
					<PoemSlips />
				</Shots>
			</Beat>
			<Beat name="研究者は、1322年の太子の70" captions={c} from={0} startMs={49854} endMs={57993}>
				<Shots>
					<Tableau set="templein" cast={[{k: "prayer", x: 260, s: 0.5, flip: false, pose: 0}, {k: "prayer", x: 440, s: 0.5, flip: false, pose: 1}, {k: "prayer", x: 620, s: 0.5, flip: false, pose: 0}, {k: "prayer", x: 1300, s: 0.5, flip: true, pose: 1}, {k: "prayer", x: 1480, s: 0.5, flip: true, pose: 0}, {k: "prayer", x: 1660, s: 0.5, flip: true, pose: 1}]} props={[{k: "kannon", x: 960, y: 860, s: 0.55}]} cam="pull" />
					<Photo id="shinran-eden" move="in" crop={[50, 40, 1.6]} />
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
				<Photo id="tamamushi" move="in" />
			</Beat>
	</SceneFrame>
);
