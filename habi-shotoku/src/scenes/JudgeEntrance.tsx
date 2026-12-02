import {Beat, Shots} from '../components/Beat';
import {Tableau} from '../components/ShotokuScenes';
import {FourVerdicts, JudgeTalk} from '../components/ShotokuKit';
import {CourtWithJury, JuryBench} from '../components/Jury';
import {SceneFrame} from '../components/SceneFrame';
import {judgeEntranceCaptions as c} from '../data/captions';

// JudgeEntrance（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const JudgeEntrance = () => (
	<SceneFrame captions={c} voice="JudgeEntrance">
			<Beat name="こんばんは。閉園後の法廷にようこ" captions={c} from={0} startMs={0} endMs={4947}>
				<CourtWithJury pullBack={[50, 130]} />
			</Beat>
			<Beat name="その席に座るのは、画面の前の、あ" captions={c} from={0} startMs={4947} endMs={8873}>
				<JuryBench highlightEmpty dim={0.1} />
			</Beat>
			<Beat name="今夜の問いは、これだ。" captions={c} from={0} startMs={8873} endMs={16265}>
				<JudgeTalk shot="court-think" framing="face" />
			</Beat>
			<Beat name="古い歴史書と、仏像に刻まれた文字" captions={c} from={0} startMs={16265} endMs={24094}>
				<Shots>
					<Tableau set="archive" props={[{k: "scroll", x: 960, y: 520, s: 1.25, v: 12, at: 0.05}]} />
					<Tableau set="lab" cast={[{k: "scholar", x: 1380, s: 0.66, flip: true}]} props={[{k: "disc", x: 760, y: 560, s: 0.8, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="判決は、4つ。立証、証拠不十分、" captions={c} from={0} startMs={24094} endMs={31753}>
				<FourVerdicts />
			</Beat>
			<Beat name="答えの出ない謎は、裁判員たちと、" captions={c} from={0} startMs={31753} endMs={37054}>
				<JuryBench highlightEmpty />
			</Beat>
			<Beat name="最初の手がかりは、すべての始まり" captions={c} from={0} startMs={37054} endMs={43833}>
				<JudgeTalk shot="court-listen" framing="wide" />
			</Beat>
	</SceneFrame>
);
