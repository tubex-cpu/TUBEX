import {Beat, Shots} from '../components/Beat';
import {Tableau} from '../components/ShotokuScenes';
import {FourVerdicts, JudgeTalk} from '../components/ShotokuKit';
import {CourtWithJury, JuryBench} from '../components/Jury';
import {SceneFrame} from '../components/SceneFrame';
import {judgeEntranceCaptions as c} from '../data/captions';

// JudgeEntrance（scripts/gen_scenes_inunaki.py が scripts/inunaki_spec.py から作る。手で直さない）
export const JudgeEntrance = () => (
	<SceneFrame captions={c} voice="JudgeEntrance">
			<Beat name="こんばんは。閉園後の法廷にようこ" captions={c} from={0} startMs={0} endMs={4947}>
				<CourtWithJury pullBack={[50, 130]} />
			</Beat>
			<Beat name="今夜も、傍聴席は埋まっている。" captions={c} from={0} startMs={4947} endMs={7891}>
				<JuryBench dim={0.1} />
			</Beat>
			<Beat name="そして、裁判員席の7つ目の椅子に" captions={c} from={0} startMs={7891} endMs={13417}>
				<JuryBench highlightEmpty />
			</Beat>
			<Beat name="7人目の裁判員として、この審理に" captions={c} from={0} startMs={13417} endMs={18206}>
				<JudgeTalk shot="court-think" framing="face" />
			</Beat>
			<Beat name="今夜は、福岡の犬鳴村と、青森の杉" captions={c} from={0} startMs={18206} endMs={22739}>
				<JudgeTalk shot="court-listen" framing="left" />
			</Beat>
			<Beat name="二つの村の合同審理を行う。" captions={c} from={0} startMs={22739} endMs={25417}>
				<JudgeTalk shot="court-verdict" framing="right" />
			</Beat>
			<Beat name="藩の記録、ダムの記録、事件の記録" captions={c} from={0} startMs={25417} endMs={34963}>
				<Shots>
					<Tableau set="archive" props={[{k: "scroll", x: 960, y: 520, s: 1.25, v: 12, at: 0.05}]} />
					<Tableau set="lab" cast={[{k: "scholar", x: 1380, s: 0.66, flip: true}]} props={[{k: "screen", x: 760, y: 560, s: 0.8, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="判決は4つ。立証、証拠不十分、反" captions={c} from={0} startMs={34963} endMs={41737}>
				<FourVerdicts />
			</Beat>
			<Beat name="さっそく、最初の争点に入ろう。" captions={c} from={0} startMs={41737} endMs={45733}>
				<JudgeTalk shot="court-listen" framing="wide" />
			</Beat>
	</SceneFrame>
);
