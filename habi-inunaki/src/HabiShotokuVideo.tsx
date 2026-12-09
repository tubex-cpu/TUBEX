import {Audio} from '@remotion/media';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {interpolate, staticFile, useVideoConfig} from 'remotion';
import {sceneDurations as d, TRANSITION_FRAMES as T} from './data/timeline';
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

const BGM_VOLUME = 0.12;

// BGMの区間：前半（冒頭〜第8の手がかり）、中盤（第9〜第16の手がかり）、後半（第17の手がかり〜締め）。scripts/gen_video.py が作る
export const midStart = d.Intro + d.JudgeEntrance + d.Clue1 + d.Clue2 + d.Clue3 + d.Clue4 + d.Clue5 + d.Clue6 + d.Clue7 + d.Clue8 - 10 * T;
export const lateStart = midStart + d.Clue9 + d.Clue10 + d.Clue11 + d.Clue12 + d.Clue13 + d.Clue14 + d.Clue15 + d.Clue16 - 8 * T;

// 区間の頭と終わりを2秒でフェード
const fadeVolume = (length: number, fps: number) => (f: number) =>
	BGM_VOLUME * interpolate(f, [0, 2 * fps, length - 2 * fps, length], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ハビ判事：聖徳太子判決（本編）。シーンの長さは scripts/build-voice.py がナレーション音声から計算する
export const HabiShotokuVideo = () => {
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
				<TransitionSeries.Sequence name="第1の手がかり 救世観音は、布で巻かれて封印されていた？" durationInFrames={d.Clue1} premountFor={fps}>
					<Clue1 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第2の手がかり 救世観音は、200年以上、誰も見ていなかった？" durationInFrames={d.Clue2} premountFor={fps}>
					<Clue2 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第3の手がかり 救世観音は、聖徳太子の等身の像？" durationInFrames={d.Clue3} premountFor={fps}>
					<Clue3 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第4の手がかり 法隆寺は、聖徳太子の怨霊を封じる寺？" durationInFrames={d.Clue4} premountFor={fps}>
					<Clue4 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第5の手がかり 聖徳太子は、生きていたころから聖徳太子と呼ばれていた？" durationInFrames={d.Clue5} premountFor={fps}>
					<Clue5 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第6の手がかり 聖徳太子は、キリストと同じように、馬小屋で生まれた？" durationInFrames={d.Clue6} premountFor={fps}>
					<Clue6 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第7の手がかり 聖徳太子は、一度に10人の話を聞き分けた？" durationInFrames={d.Clue7} premountFor={fps}>
					<Clue7 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第8の手がかり 聖徳太子は、黒い馬で富士山を越えた？" durationInFrames={d.Clue8} premountFor={fps}>
					<Clue8 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第9の手がかり 聖徳太子が出会った男の墓から、遺体が消えた？" durationInFrames={d.Clue9} premountFor={fps}>
					<Clue9 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第10の手がかり 太子の右腕、秦氏は、ユダヤから来た？" durationInFrames={d.Clue10} premountFor={fps}>
					<Clue10 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第11の手がかり 十七条憲法は、聖徳太子がつくった？" durationInFrames={d.Clue11} premountFor={fps}>
					<Clue11 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第12の手がかり 日出づる処の天子の手紙は、聖徳太子が書いた？" durationInFrames={d.Clue12} premountFor={fps}>
					<Clue12 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第13の手がかり 聖徳太子は、日本の歴史書をつくった？" durationInFrames={d.Clue13} premountFor={fps}>
					<Clue13 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第14の手がかり 聖徳太子は、実在しなかった？" durationInFrames={d.Clue14} premountFor={fps}>
					<Clue14 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第15の手がかり お札の聖徳太子の顔は、本人を描いたもの？" durationInFrames={d.Clue15} premountFor={fps}>
					<Clue15 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第16の手がかり 法隆寺は、聖徳太子が建てたままの寺？" durationInFrames={d.Clue16} premountFor={fps}>
					<Clue16 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第17の手がかり 五重塔の中心の柱は、焼ける前の木？" durationInFrames={d.Clue17} premountFor={fps}>
					<Clue17 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第18の手がかり 聖徳太子と母と妃は、2か月のうちに相次いで亡くなった？" durationInFrames={d.Clue18} premountFor={fps}>
					<Clue18 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第19の手がかり 聖徳太子の一族は、20年ほどで滅んだ？" durationInFrames={d.Clue19} premountFor={fps}>
					<Clue19 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第20の手がかり 聖徳太子の墓には、3人が眠っている？" durationInFrames={d.Clue20} premountFor={fps}>
					<Clue20 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第21の手がかり 聖徳太子は、未来を予言していた？" durationInFrames={d.Clue21} premountFor={fps}>
					<Clue21 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第22の手がかり 聖徳太子は、亡くなってすぐ、観音の化身とあがめられた？" durationInFrames={d.Clue22} premountFor={fps}>
					<Clue22 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第23の手がかり 法隆寺の金堂の壁画は、火事で失われた？" durationInFrames={d.Clue23} premountFor={fps}>
					<Clue23 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="第24の手がかり 聖徳太子は、いまも祈られている？" durationInFrames={d.Clue24} premountFor={fps}>
					<Clue24 />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="本当の物語" durationInFrames={d.RootsStory} premountFor={fps}>
					<RootsStory />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="まとめ" durationInFrames={d.Summary} premountFor={fps}>
					<Summary />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="最終評議" durationInFrames={d.FinalDeliberation} premountFor={fps}>
					<FinalDeliberation />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
				<TransitionSeries.Sequence name="締め" durationInFrames={d.Closing} premountFor={fps}>
					<Closing />
				</TransitionSeries.Sequence>
			</TransitionSeries>
			<Audio name="BGM 前半「斑鳩」" src={staticFile('bgm/bgm1-ikaruga.mp3')} durationInFrames={midStart + fps} volume={fadeVolume(midStart + fps, fps)} premountFor={fps} />
			<Audio name="BGM 中盤「夢殿」" src={staticFile('bgm/bgm2-yumedono.mp3')} from={midStart - fps} durationInFrames={lateStart - midStart + 2 * fps} volume={fadeVolume(lateStart - midStart + 2 * fps, fps)} premountFor={fps} />
			<Audio name="BGM 後半「天寿国」" src={staticFile('bgm/bgm3-tenjukoku.mp3')} from={lateStart - fps} durationInFrames={durationInFrames - lateStart + fps} volume={fadeVolume(durationInFrames - lateStart + fps, fps)} premountFor={fps} />
		</>
	);
};
