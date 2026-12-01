import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {BigYears} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue4IzumoCaptions as c} from '../data/captions';

// 諏訪大社は、出雲大社よりも古い？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue4Izumo = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue4Izumo" label="第4の手がかり" title="諏訪大社は、出雲大社よりも古い？">
			<Beat name="最も古い神社の一つ" captions={c} from={0} to={1}>
				<Stage>
					<BigYears value={2000} unit='年前' caption='少なくとも1500年から2000年前と言われる' tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="出雲大社も、神代から" captions={c} from={2} to={2}>
				<Photo id="c04-izumo-grand" move="in" />
				<Emphasis text={"[出雲大社]も、神代から"} variant="slide" />
			</Beat>
			<Beat name="書物に初めて現れたのは" captions={c} from={3} to={5}>
				<Stage>
					<TimeBar stops={[{label: '7世紀なかば', sub: '斉明天皇の時代 出雲'}, {label: '691年', sub: '持統天皇の時代 諏訪', accent: true}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="物語の上では" captions={c} from={6} to={6}>
				<Stage>
					<ReliefMap view='honshu' zoom={1.1} pins={[{at: P.izumo, name: '出雲', sub: '大国主神の宮', big: true, t: 6}, {at: P.suwaLake, name: '諏訪', sub: '建御名方神が鎮まる', big: true, t: 30}]} />
				</Stage>
			</Beat>
			<Beat name="延喜式 南方刀美神社" captions={c} from={7} to={7}>
				<Photo id="c04-engishiki-jinmyo" move="left" />
				<Emphasis text={"延喜式 [南方刀美神社]"} variant="band" />
			</Beat>
			<Beat name="正一位、官幣大社" captions={c} from={8} to={9}>
				<Photo id="c04-kanpei-kamisha" move="out" />
			</Beat>
			<Beat name="古いと言い切れる記録は？" captions={c} from={10} to={10}>
				<Stage>
					<Cards cards={[{head: '諏訪大社', body: '始まった年は？'}, {head: '出雲大社', body: '始まった年は？'}]} tone='shrine' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={11} to={13}>
				<GavelVerdict verdict="wrong" strikeAt={captionFrame(c, 11, 12, fps)} />
			</Beat>
			<Beat name="どんな姿の神社なのか" captions={c} from={14}>
				<Photo id="c05-honmiya-heihaiden" move="right" />
				<Emphasis text={"[どんな]姿の神社なのか"} variant="stamp" />
			</Beat>
		</SceneFrame>
	);
};
