import {AbsoluteFill, Composition, Folder} from 'remotion';
import {HabiShotokuVideo} from './HabiShotokuVideo';
import {sceneDurations as d, TOTAL_FRAMES} from './data/timeline';
import {Closing} from './scenes/Closing';
import {Clue1} from './scenes/Clue1';
import {Clue10} from './scenes/Clue10';
import {Clue11} from './scenes/Clue11';
import {Clue12} from './scenes/Clue12';
import {Clue13} from './scenes/Clue13';
import {Clue14} from './scenes/Clue14';
import {Clue15} from './scenes/Clue15';
import {Clue16} from './scenes/Clue16';
import {Clue17} from './scenes/Clue17';
import {Clue18} from './scenes/Clue18';
import {Clue19} from './scenes/Clue19';
import {Clue2} from './scenes/Clue2';
import {Clue20} from './scenes/Clue20';
import {Clue21} from './scenes/Clue21';
import {Clue22} from './scenes/Clue22';
import {Clue23} from './scenes/Clue23';
import {Clue24} from './scenes/Clue24';
import {Clue3} from './scenes/Clue3';
import {Clue4} from './scenes/Clue4';
import {Clue5} from './scenes/Clue5';
import {Clue6} from './scenes/Clue6';
import {Clue7} from './scenes/Clue7';
import {Clue8} from './scenes/Clue8';
import {Clue9} from './scenes/Clue9';
import {FinalDeliberation} from './scenes/FinalDeliberation';
import {Intro} from './scenes/Intro';
import {JudgeEntrance} from './scenes/JudgeEntrance';
import {RootsStory} from './scenes/RootsStory';
import {Summary} from './scenes/Summary';

// 確認版用の720p（1920×1080の画面をそのまま縮小）
const HabiShotoku720 = () => (
	<AbsoluteFill style={{width: 1920, height: 1080, transform: 'scale(0.6666667)', transformOrigin: 'top left'}}>
		<HabiShotokuVideo />
	</AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="HabiShotoku" component={HabiShotokuVideo} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="HabiShotoku720" component={HabiShotoku720} durationInFrames={TOTAL_FRAMES} fps={30} width={1280} height={720} />
		<Folder name="Scenes">
			<Composition id="Intro" component={Intro} durationInFrames={d.Intro} fps={30} width={1920} height={1080} />
			<Composition id="JudgeEntrance" component={JudgeEntrance} durationInFrames={d.JudgeEntrance} fps={30} width={1920} height={1080} />
			<Composition id="Clue1" component={Clue1} durationInFrames={d.Clue1} fps={30} width={1920} height={1080} />
			<Composition id="Clue2" component={Clue2} durationInFrames={d.Clue2} fps={30} width={1920} height={1080} />
			<Composition id="Clue3" component={Clue3} durationInFrames={d.Clue3} fps={30} width={1920} height={1080} />
			<Composition id="Clue4" component={Clue4} durationInFrames={d.Clue4} fps={30} width={1920} height={1080} />
			<Composition id="Clue5" component={Clue5} durationInFrames={d.Clue5} fps={30} width={1920} height={1080} />
			<Composition id="Clue6" component={Clue6} durationInFrames={d.Clue6} fps={30} width={1920} height={1080} />
			<Composition id="Clue7" component={Clue7} durationInFrames={d.Clue7} fps={30} width={1920} height={1080} />
			<Composition id="Clue8" component={Clue8} durationInFrames={d.Clue8} fps={30} width={1920} height={1080} />
			<Composition id="Clue9" component={Clue9} durationInFrames={d.Clue9} fps={30} width={1920} height={1080} />
			<Composition id="Clue10" component={Clue10} durationInFrames={d.Clue10} fps={30} width={1920} height={1080} />
			<Composition id="Clue11" component={Clue11} durationInFrames={d.Clue11} fps={30} width={1920} height={1080} />
			<Composition id="Clue12" component={Clue12} durationInFrames={d.Clue12} fps={30} width={1920} height={1080} />
			<Composition id="Clue13" component={Clue13} durationInFrames={d.Clue13} fps={30} width={1920} height={1080} />
			<Composition id="Clue14" component={Clue14} durationInFrames={d.Clue14} fps={30} width={1920} height={1080} />
			<Composition id="Clue15" component={Clue15} durationInFrames={d.Clue15} fps={30} width={1920} height={1080} />
			<Composition id="Clue16" component={Clue16} durationInFrames={d.Clue16} fps={30} width={1920} height={1080} />
			<Composition id="Clue17" component={Clue17} durationInFrames={d.Clue17} fps={30} width={1920} height={1080} />
			<Composition id="Clue18" component={Clue18} durationInFrames={d.Clue18} fps={30} width={1920} height={1080} />
			<Composition id="Clue19" component={Clue19} durationInFrames={d.Clue19} fps={30} width={1920} height={1080} />
			<Composition id="Clue20" component={Clue20} durationInFrames={d.Clue20} fps={30} width={1920} height={1080} />
			<Composition id="Clue21" component={Clue21} durationInFrames={d.Clue21} fps={30} width={1920} height={1080} />
			<Composition id="Clue22" component={Clue22} durationInFrames={d.Clue22} fps={30} width={1920} height={1080} />
			<Composition id="Clue23" component={Clue23} durationInFrames={d.Clue23} fps={30} width={1920} height={1080} />
			<Composition id="Clue24" component={Clue24} durationInFrames={d.Clue24} fps={30} width={1920} height={1080} />
			<Composition id="RootsStory" component={RootsStory} durationInFrames={d.RootsStory} fps={30} width={1920} height={1080} />
			<Composition id="Summary" component={Summary} durationInFrames={d.Summary} fps={30} width={1920} height={1080} />
			<Composition id="FinalDeliberation" component={FinalDeliberation} durationInFrames={d.FinalDeliberation} fps={30} width={1920} height={1080} />
			<Composition id="Closing" component={Closing} durationInFrames={d.Closing} fps={30} width={1920} height={1080} />
		</Folder>
	</>
);
