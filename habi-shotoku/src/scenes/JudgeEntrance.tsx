import {Beat, Shots} from '../components/Beat';
import {FourVerdicts, InkWord, JudgeTalk} from '../components/ShotokuKit';
import {CourtWithJury, JuryBench} from '../components/Jury';
import {Emphasis} from '../components/Emphasis';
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
				<Emphasis text={"聖徳太子とは\n[何者]だったのか"} variant="type" />
			</Beat>
			<Beat name="古い歴史書と、仏像に刻まれた文字" captions={c} from={0} startMs={16265} endMs={24094}>
				<Shots>
					<InkWord word={"古い歴史書"} />
					<InkWord word={"仏像に刻まれた文字"} />
					<InkWord word={"木の年輪"} />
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
