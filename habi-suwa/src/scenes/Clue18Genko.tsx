import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue18GenkoCaptions as c} from '../data/captions';

// 元寇のとき、諏訪の神が龍になって戦った？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue18Genko = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue18Genko" label="第18の手がかり" title="元寇のとき、諏訪の神が龍になって戦った？">
			<Beat name="元寇" captions={c} from={0} to={0}>
				<Photo id="c18-moko-battle" move="in" />
			</Beat>
			<Beat name="雲に乗る大きな龍" captions={c} from={1} to={3}>
				<Photo id="c18-fuji-dragon" move="left" />
				<Emphasis text={"雲に乗る[大きな龍]"} variant="stamp" />
			</Beat>
			<Beat name="にわかに吹いた風" captions={c} from={4} to={4}>
				<Photo id="c18-moko-sukenaga" move="out" />
			</Beat>
			<Beat name="絵詞に書かれた話" captions={c} from={5} to={5}>
				<Stage>
					<ReliefMap view='honshu' zoom={1.05} pins={[{at: P.suwaLake, name: '諏訪', sub: '祭りの最中', big: true, t: 6}, {at: P.hakozaki, name: '箱崎・博多', sub: '同時に見えた？', big: true, t: 40}]} lines={[{pts: [P.suwaLake, P.hakozaki], t: 14, len: 50, color: '#ffd27a', arrow: true, bend: 0.15, label: '西へ'}]} />
				</Stage>
			</Beat>
			<Beat name="日付は合うのか" captions={c} from={6} to={6}>
				<Stage>
					<Cards cards={[{head: '絵詞が書く', body: '出来事の\n年と日付'}, {head: '史実の元寇', body: '年と\n嵐の日付', tone: 'red'}]} tone='ink' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="坂上田村麻呂" captions={c} from={7} to={8}>
				<Photo id="c18-tamuramaro-arrows" move="right" />
			</Beat>
			<Beat name="判決" captions={c} from={9} to={11}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 9, 10, fps)} />
			</Beat>
			<Beat name="どうやって全国に？" captions={c} from={12}>
				<Photo id="c19-nagasaki-suwa" move="up" />
				<Emphasis text={"どうやって[全国]に？"} variant="type" />
			</Beat>
		</SceneFrame>
	);
};
