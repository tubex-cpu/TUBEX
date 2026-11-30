import {AbsoluteFill, Composition, Folder} from 'remotion';
import {HabiSuwaVideo} from './HabiSuwaVideo';
import {sceneDurations as d, TOTAL_FRAMES} from './data/timeline';
import {Closing} from './scenes/Closing';
import {Clue10Moriyake} from './scenes/Clue10Moriyake';
import {Clue11Mishaguji} from './scenes/Clue11Mishaguji';
import {Clue12Jomon} from './scenes/Clue12Jomon';
import {Clue13Ontou} from './scenes/Clue13Ontou';
import {Clue14Fushigi} from './scenes/Clue14Fushigi';
import {Clue15Okou} from './scenes/Clue15Okou';
import {Clue16Kajikimen} from './scenes/Clue16Kajikimen';
import {Clue17Bushi} from './scenes/Clue17Bushi';
import {Clue18Genko} from './scenes/Clue18Genko';
import {Clue19Bunsha} from './scenes/Clue19Bunsha';
import {Clue1Kuniyuzuri} from './scenes/Clue1Kuniyuzuri';
import {Clue20Hebi} from './scenes/Clue20Hebi';
import {Clue21Onbashira} from './scenes/Clue21Onbashira';
import {Clue22Truck} from './scenes/Clue22Truck';
import {Clue23Takato} from './scenes/Clue23Takato';
import {Clue24Omiwatari} from './scenes/Clue24Omiwatari';
import {Clue25Kiroku} from './scenes/Clue25Kiroku';
import {Clue26Akenoumi} from './scenes/Clue26Akenoumi';
import {Clue27Science} from './scenes/Clue27Science';
import {Clue28Lake} from './scenes/Clue28Lake';
import {Clue2Shoki} from './scenes/Clue2Shoki';
import {Clue3Hoshi} from './scenes/Clue3Hoshi';
import {Clue4Izumo} from './scenes/Clue4Izumo';
import {Clue5Honden} from './scenes/Clue5Honden';
import {Clue6Senza} from './scenes/Clue6Senza';
import {Clue7Moriya} from './scenes/Clue7Moriya';
import {Clue8Ohori} from './scenes/Clue8Ohori';
import {Clue9Moreya} from './scenes/Clue9Moreya';
import {Intro} from './scenes/Intro';
import {JudgeEntrance} from './scenes/JudgeEntrance';
import {RootsStory} from './scenes/RootsStory';
import {Summary} from './scenes/Summary';
import {UnsolvedMystery} from './scenes/UnsolvedMystery';

// 確認版用の720p（1920×1080の画面をそのまま縮小）
const HabiSuwa720 = () => (
	<AbsoluteFill style={{width: 1920, height: 1080, transform: 'scale(0.6666667)', transformOrigin: 'top left'}}>
		<HabiSuwaVideo />
	</AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="HabiSuwa" component={HabiSuwaVideo} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
		<Composition id="HabiSuwa720" component={HabiSuwa720} durationInFrames={TOTAL_FRAMES} fps={30} width={1280} height={720} />
		<Folder name="Scenes">
			<Composition id="Intro" component={Intro} durationInFrames={d.Intro} fps={30} width={1920} height={1080} />
			<Composition id="JudgeEntrance" component={JudgeEntrance} durationInFrames={d.JudgeEntrance} fps={30} width={1920} height={1080} />
			<Composition id="Clue1Kuniyuzuri" component={Clue1Kuniyuzuri} durationInFrames={d.Clue1Kuniyuzuri} fps={30} width={1920} height={1080} />
			<Composition id="Clue2Shoki" component={Clue2Shoki} durationInFrames={d.Clue2Shoki} fps={30} width={1920} height={1080} />
			<Composition id="Clue3Hoshi" component={Clue3Hoshi} durationInFrames={d.Clue3Hoshi} fps={30} width={1920} height={1080} />
			<Composition id="Clue4Izumo" component={Clue4Izumo} durationInFrames={d.Clue4Izumo} fps={30} width={1920} height={1080} />
			<Composition id="Clue5Honden" component={Clue5Honden} durationInFrames={d.Clue5Honden} fps={30} width={1920} height={1080} />
			<Composition id="Clue6Senza" component={Clue6Senza} durationInFrames={d.Clue6Senza} fps={30} width={1920} height={1080} />
			<Composition id="Clue7Moriya" component={Clue7Moriya} durationInFrames={d.Clue7Moriya} fps={30} width={1920} height={1080} />
			<Composition id="Clue8Ohori" component={Clue8Ohori} durationInFrames={d.Clue8Ohori} fps={30} width={1920} height={1080} />
			<Composition id="Clue9Moreya" component={Clue9Moreya} durationInFrames={d.Clue9Moreya} fps={30} width={1920} height={1080} />
			<Composition id="Clue10Moriyake" component={Clue10Moriyake} durationInFrames={d.Clue10Moriyake} fps={30} width={1920} height={1080} />
			<Composition id="Clue11Mishaguji" component={Clue11Mishaguji} durationInFrames={d.Clue11Mishaguji} fps={30} width={1920} height={1080} />
			<Composition id="Clue12Jomon" component={Clue12Jomon} durationInFrames={d.Clue12Jomon} fps={30} width={1920} height={1080} />
			<Composition id="Clue13Ontou" component={Clue13Ontou} durationInFrames={d.Clue13Ontou} fps={30} width={1920} height={1080} />
			<Composition id="Clue14Fushigi" component={Clue14Fushigi} durationInFrames={d.Clue14Fushigi} fps={30} width={1920} height={1080} />
			<Composition id="Clue15Okou" component={Clue15Okou} durationInFrames={d.Clue15Okou} fps={30} width={1920} height={1080} />
			<Composition id="Clue16Kajikimen" component={Clue16Kajikimen} durationInFrames={d.Clue16Kajikimen} fps={30} width={1920} height={1080} />
			<Composition id="Clue17Bushi" component={Clue17Bushi} durationInFrames={d.Clue17Bushi} fps={30} width={1920} height={1080} />
			<Composition id="Clue18Genko" component={Clue18Genko} durationInFrames={d.Clue18Genko} fps={30} width={1920} height={1080} />
			<Composition id="Clue19Bunsha" component={Clue19Bunsha} durationInFrames={d.Clue19Bunsha} fps={30} width={1920} height={1080} />
			<Composition id="Clue20Hebi" component={Clue20Hebi} durationInFrames={d.Clue20Hebi} fps={30} width={1920} height={1080} />
			<Composition id="Clue21Onbashira" component={Clue21Onbashira} durationInFrames={d.Clue21Onbashira} fps={30} width={1920} height={1080} />
			<Composition id="Clue22Truck" component={Clue22Truck} durationInFrames={d.Clue22Truck} fps={30} width={1920} height={1080} />
			<Composition id="Clue23Takato" component={Clue23Takato} durationInFrames={d.Clue23Takato} fps={30} width={1920} height={1080} />
			<Composition id="Clue24Omiwatari" component={Clue24Omiwatari} durationInFrames={d.Clue24Omiwatari} fps={30} width={1920} height={1080} />
			<Composition id="Clue25Kiroku" component={Clue25Kiroku} durationInFrames={d.Clue25Kiroku} fps={30} width={1920} height={1080} />
			<Composition id="Clue26Akenoumi" component={Clue26Akenoumi} durationInFrames={d.Clue26Akenoumi} fps={30} width={1920} height={1080} />
			<Composition id="Clue27Science" component={Clue27Science} durationInFrames={d.Clue27Science} fps={30} width={1920} height={1080} />
			<Composition id="Clue28Lake" component={Clue28Lake} durationInFrames={d.Clue28Lake} fps={30} width={1920} height={1080} />
			<Composition id="RootsStory" component={RootsStory} durationInFrames={d.RootsStory} fps={30} width={1920} height={1080} />
			<Composition id="UnsolvedMystery" component={UnsolvedMystery} durationInFrames={d.UnsolvedMystery} fps={30} width={1920} height={1080} />
			<Composition id="Summary" component={Summary} durationInFrames={d.Summary} fps={30} width={1920} height={1080} />
			<Composition id="Closing" component={Closing} durationInFrames={d.Closing} fps={30} width={1920} height={1080} />
		</Folder>
	</>
);
