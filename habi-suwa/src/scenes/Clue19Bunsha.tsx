import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Flow} from '../components/SokushinArt';
import {Travelers} from '../components/SuwaStory';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue19BunshaCaptions as c} from '../data/captions';

// 全国の諏訪神社は、武士が広めた？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue19Bunsha = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue19Bunsha" label="第19の手がかり" title="全国の諏訪神社は、武士が広めた？">
			<Beat name="全国に約1万社" captions={c} from={0} to={0}>
				<Stage>
					<ReliefMap view='honshu' zoom={1.02} pins={[{at: P.suwaLake, name: '諏訪大社', sub: '総本社', big: true, t: 4}, {at: P.nagasaki, name: '長崎', t: 18}, {at: P.chizu, name: '鳥取・智頭', t: 26}, {at: P.isshiki, name: '愛知・一色', t: 34, dy: 60}, {at: P.sutama, name: '山梨・須玉', t: 42, dx: 80}]} />
				</Stage>
			</Beat>
			<Beat name="なぜ、ここまで広まったのか" captions={c} from={1} to={1}>
				<Photo id="c19-nagasaki-suwa-2" move="in" />
				<Emphasis text={"[なぜ]、ここまで広まったのか"} variant="type" />
			</Beat>
			<Beat name="神社の説明" captions={c} from={2} to={3}>
				<Stage>
					<Flow steps={[{head: '御射山の祭り', body: '武将たちが参列'}, {head: '分霊', body: '神の霊をいただく', hot: true}, {head: '自分の領地', body: '持ち帰って祀る'}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="秋の27日前後の例祭" captions={c} from={4} to={4}>
				<Photo id="c19-isshiki-suwa" move="left" />
				<Emphasis text={"秋の[27日]前後の例祭"} variant="slide" />
			</Beat>
			<Beat name="武士だけではない" captions={c} from={5} to={6}>
				<Stage>
					<Travelers />
				</Stage>
			</Beat>
			<Beat name="甲賀三郎の物語" captions={c} from={7} to={8}>
				<Stage>
					<TimeBar stops={[{label: '1358年ごろ', sub: '神道集'}, {label: '室町の終わり〜江戸', sub: '諏訪の本地・浄瑠璃', accent: true}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="地の底をさまよう" captions={c} from={9} to={10}>
				<Photo id="c19-koga-saburo" move="right" />
			</Beat>
			<Beat name="広く親しまれた物語" captions={c} from={11} to={11}>
				<Photo id="c19-sutama-onbashira" move="up" />
				<Emphasis text={"広く親しまれた[物語]"} variant="band" />
			</Beat>
			<Beat name="判決" captions={c} from={12} to={14}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 12, 13, fps)} />
			</Beat>
			<Beat name="蛇の姿の意味は？" captions={c} from={15}>
				<Photo id="c20-hokusai-snakes" move="in" />
				<Emphasis text={"蛇の姿の[意味]は？"} variant="stamp" />
			</Beat>
		</SceneFrame>
	);
};
