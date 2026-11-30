import {Audio} from '@remotion/media';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {interpolate, staticFile, useVideoConfig} from 'remotion';
import {sceneDurations as d, TRANSITION_FRAMES as T} from './data/timeline';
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

const BGM_VOLUME = 0.12;

// BGMの区間：前半（冒頭〜第9の手がかり）、中盤（第10〜第20の手がかり）、後半（第21の手がかり〜締め）。scripts/gen_video.py が作る
export const midStart = d.Intro + d.JudgeEntrance + d.Clue1Kuniyuzuri + d.Clue2Shoki + d.Clue3Hoshi + d.Clue4Izumo + d.Clue5Honden + d.Clue6Senza + d.Clue7Moriya + d.Clue8Ohori + d.Clue9Moreya - 11 * T;
export const lateStart = midStart + d.Clue10Moriyake + d.Clue11Mishaguji + d.Clue12Jomon + d.Clue13Ontou + d.Clue14Fushigi + d.Clue15Okou + d.Clue16Kajikimen + d.Clue17Bushi + d.Clue18Genko + d.Clue19Bunsha + d.Clue20Hebi - 11 * T;

// 区間の頭と終わりを2秒でフェード
const fadeVolume = (length: number, fps: number) => (f: number) =>
	BGM_VOLUME * interpolate(f, [0, 2 * fps, length - 2 * fps, length], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ハビ判事：諏訪大社判決（本編）。シーンの長さは scripts/build-voice.py がナレーション音声から計算する
export const HabiSuwaVideo = () => {
	const {fps, durationInFrames} = useVideoConfig();
	return (
		<>
			<TransitionSeries>
				<TransitionSeries.Sequence name="謎の先出し" durationInFrames={d.Intro} premountFor={fps}>
					<Intro />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="ハビ判事登場" durationInFrames={d.JudgeEntrance} premountFor={fps}>
					<JudgeEntrance />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第1の手がかり 諏訪の神は、国譲りで負けて逃げてきた神？" durationInFrames={d.Clue1Kuniyuzuri} premountFor={fps}>
					<Clue1Kuniyuzuri />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第2の手がかり 日本書紀にも、建御名方神の国譲りが書かれている？" durationInFrames={d.Clue2Shoki} premountFor={fps}>
					<Clue2Shoki />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第3の手がかり 建御名方神は、国譲りに逆らった唯一の神？" durationInFrames={d.Clue3Hoshi} premountFor={fps}>
					<Clue3Hoshi />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第4の手がかり 諏訪大社は、出雲大社よりも古い？" durationInFrames={d.Clue4Izumo} premountFor={fps}>
					<Clue4Izumo />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第5の手がかり 諏訪大社には、本殿がない？" durationInFrames={d.Clue5Honden} premountFor={fps}>
					<Clue5Honden />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第6の手がかり 下社の神は、半年ごとに引っ越している？" durationInFrames={d.Clue6Senza} premountFor={fps}>
					<Clue6Senza />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第7の手がかり 上社の御神体は、守屋山？" durationInFrames={d.Clue7Moriya} premountFor={fps}>
					<Clue7Moriya />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第8の手がかり 諏訪の神の体は、人間の子どもだった？" durationInFrames={d.Clue8Ohori} premountFor={fps}>
					<Clue8Ohori />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第9の手がかり 諏訪には、建御名方神より前に、別の神がいた？" durationInFrames={d.Clue9Moreya} premountFor={fps}>
					<Clue9Moreya />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第10の手がかり 負けた洩矢の神の子孫が、いまも続いている？" durationInFrames={d.Clue10Moriyake} premountFor={fps}>
					<Clue10Moriyake />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第11の手がかり ミシャグジは、縄文時代から続く神？" durationInFrames={d.Clue11Mishaguji} premountFor={fps}>
					<Clue11Mishaguji />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第12の手がかり 諏訪のまわりは、縄文時代の中心地だった？" durationInFrames={d.Clue12Jomon} premountFor={fps}>
					<Clue12Jomon />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第13の手がかり 諏訪の祭りでは、75頭の鹿の頭が供えられた？" durationInFrames={d.Clue13Ontou} premountFor={fps}>
					<Clue13Ontou />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第14の手がかり 諏訪大社の七不思議は、いまも起きている？" durationInFrames={d.Clue14Fushigi} premountFor={fps}>
					<Clue14Fushigi />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第15の手がかり 諏訪の祭りでは、少年がいけにえにされた？" durationInFrames={d.Clue15Okou} premountFor={fps}>
					<Clue15Okou />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第16の手がかり 諏訪の神は、肉を食べることを許した？" durationInFrames={d.Clue16Kajikimen} premountFor={fps}>
					<Clue16Kajikimen />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第17の手がかり 負けて逃げた神が、武士の戦の神になった？" durationInFrames={d.Clue17Bushi} premountFor={fps}>
					<Clue17Bushi />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第18の手がかり 元寇のとき、諏訪の神が龍になって戦った？" durationInFrames={d.Clue18Genko} premountFor={fps}>
					<Clue18Genko />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第19の手がかり 全国の諏訪神社は、武士が広めた？" durationInFrames={d.Clue19Bunsha} premountFor={fps}>
					<Clue19Bunsha />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第20の手がかり 諏訪の神の正体は、蛇だった？" durationInFrames={d.Clue20Hebi} premountFor={fps}>
					<Clue20Hebi />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第21の手がかり 御柱祭は、7年に一度？" durationInFrames={d.Clue21Onbashira} premountFor={fps}>
					<Clue21Onbashira />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第22の手がかり 前回の御柱祭では、御柱を人が曳かなかった？" durationInFrames={d.Clue22Truck} premountFor={fps}>
					<Clue22Truck />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第23の手がかり 次の御柱は、初めて個人の森から切り出される？" durationInFrames={d.Clue23Takato} premountFor={fps}>
					<Clue23Takato />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第24の手がかり 御神渡りは、人の力では説明できない現象？" durationInFrames={d.Clue24Omiwatari} premountFor={fps}>
					<Clue24Omiwatari />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第25の手がかり 御神渡りの記録は、580年以上続いている？" durationInFrames={d.Clue25Kiroku} premountFor={fps}>
					<Clue25Kiroku />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第26の手がかり 2026年、御神渡りは8季続けて現れなかった？" durationInFrames={d.Clue26Akenoumi} premountFor={fps}>
					<Clue26Akenoumi />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第27の手がかり 神社の記録が、世界の気候研究に使われた？" durationInFrames={d.Clue27Science} premountFor={fps}>
					<Clue27Science />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第28の手がかり 諏訪湖は、大地が裂けてできた湖？" durationInFrames={d.Clue28Lake} premountFor={fps}>
					<Clue28Lake />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="本当の物語" durationInFrames={d.RootsStory} premountFor={fps}>
					<RootsStory />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="まだ解けていない謎" durationInFrames={d.UnsolvedMystery} premountFor={fps}>
					<UnsolvedMystery />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="まとめ" durationInFrames={d.Summary} premountFor={fps}>
					<Summary />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="締め" durationInFrames={d.Closing} premountFor={fps}>
					<Closing />
				</TransitionSeries.Sequence>
			</TransitionSeries>
			<Audio name="BGM 前半「湖」" src={staticFile('bgm/bgm1-mizuumi.mp3')} durationInFrames={midStart + fps} volume={fadeVolume(midStart + fps, fps)} premountFor={fps} />
			<Audio name="BGM 中盤「社」" src={staticFile('bgm/bgm2-yashiro.mp3')} from={midStart - fps} durationInFrames={lateStart - midStart + 2 * fps} volume={fadeVolume(lateStart - midStart + 2 * fps, fps)} premountFor={fps} />
			<Audio name="BGM 後半「御神渡り」" src={staticFile('bgm/bgm3-omiwatari.mp3')} from={lateStart - fps} durationInFrames={durationInFrames - lateStart + fps} volume={fadeVolume(durationInFrames - lateStart + fps, fps)} premountFor={fps} />
		</>
	);
};
