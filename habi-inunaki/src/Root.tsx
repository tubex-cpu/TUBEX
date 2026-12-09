import {AbsoluteFill, Composition, Folder} from 'remotion';
import {HabiInunakiVideo} from './HabiInunakiVideo';
import {sceneDurations as d, TOTAL_FRAMES} from './data/timeline';
import {Closing} from './scenes/Closing';
import {Intro} from './scenes/Intro';
import {Issue1} from './scenes/Issue1';
import {Issue2} from './scenes/Issue2';
import {Issue3} from './scenes/Issue3';
import {Issue4} from './scenes/Issue4';
import {JudgeEntrance} from './scenes/JudgeEntrance';

// 確認版用の720p（1920×1080の画面をそのまま縮小）
const HabiInunaki720 = () => (
	<AbsoluteFill style={{width: 1920, height: 1080, transform: 'scale(0.6666667)', transformOrigin: 'top left'}}>
		<HabiInunakiVideo />
	</AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="HabiInunaki" component={HabiInunakiVideo} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="HabiInunaki720" component={HabiInunaki720} durationInFrames={TOTAL_FRAMES} fps={30} width={1280} height={720} />
		<Folder name="Scenes">
			<Composition id="Intro" component={Intro} durationInFrames={d.Intro} fps={30} width={1920} height={1080} />
			<Composition id="JudgeEntrance" component={JudgeEntrance} durationInFrames={d.JudgeEntrance} fps={30} width={1920} height={1080} />
			<Composition id="Issue1" component={Issue1} durationInFrames={d.Issue1} fps={30} width={1920} height={1080} />
			<Composition id="Issue2" component={Issue2} durationInFrames={d.Issue2} fps={30} width={1920} height={1080} />
			<Composition id="Issue3" component={Issue3} durationInFrames={d.Issue3} fps={30} width={1920} height={1080} />
			<Composition id="Issue4" component={Issue4} durationInFrames={d.Issue4} fps={30} width={1920} height={1080} />
			<Composition id="Closing" component={Closing} durationInFrames={d.Closing} fps={30} width={1920} height={1080} />
		</Folder>
	</>
);
