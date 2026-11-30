import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Relations, Scroll} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue1KuniyuzuriCaptions as c} from '../data/captions';

// 諏訪の神は、国譲りで負けて逃げてきた神？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue1Kuniyuzuri = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue1Kuniyuzuri" label="第1の手がかり" title="諏訪の神は、国譲りで負けて逃げてきた神？">
			<Beat name="現存する最も古い歴史書" captions={c} from={0} to={0}>
				<Stage label="現存する最も古い歴史書">
					<TimeBar stops={[{label: '712年', sub: '古事記', accent: true}, {label: '720年', sub: '日本書紀'}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="国譲り" captions={c} from={1} to={1}>
				<Photo id="c01-izumo-honden" move="in" label="国譲り" />
			</Beat>
			<Beat name="天の神々の求め" captions={c} from={2} to={2}>
				<Stage label="天の神々の求め">
					<Relations nodes={[{id: 'a', x: 960, y: 400, name: '天の神々'}, {id: 'o', x: 560, y: 760, name: '大国主神', sub: '地上の国を治める'}, {id: 't', x: 1360, y: 760, name: '建御雷神', sub: '使い', hot: true}]} edges={[{a: 'a', b: 't', label: '遣わす'}, {a: 't', b: 'o', label: '国を譲れ', red: true}]} />
				</Stage>
			</Beat>
			<Beat name="大国主神の二人の子" captions={c} from={3} to={4}>
				<Stage label="大国主神の二人の子">
					<Cards cards={[{head: '兄 事代主神', body: 'すぐに\n受け入れた'}, {head: '建御名方神', body: '大岩を\n手の先で持ち上げ', tone: 'red'}]} tone='shrine' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="力くらべを挑む" captions={c} from={5} to={5}>
				<Stage label="力くらべを挑む">
					<Scroll text={'誰だ\nわが国に来て\nこそこそと\n話をしているのは'} source='古事記（現代語訳）' />
				</Stage>
			</Beat>
			<Beat name="氷の柱、剣の刃" captions={c} from={6} to={7}>
				<Photo id="c01-takemikazuchi" move="left" label="氷の柱、剣の刃" />
			</Beat>
			<Beat name="追われた先は" captions={c} from={8} to={8}>
				<Stage label="追われた先は" labelBottom>
					<ReliefMap view='honshu' zoom={1.05} pins={[{at: P.izumo, name: '出雲', t: 6}, {at: P.suwaLake, name: '科野の国 すわの海', big: true, t: 40}]} lines={[{pts: [P.izumo, P.suwaLake], t: 14, len: 50, color: '#ff8f80', arrow: true, bend: -0.12, label: '追いつめる'}]} />
				</Stage>
			</Beat>
			<Beat name="命ごい" captions={c} from={9} to={11}>
				<Stage label="命ごい">
					<Scroll text={'恐れ入りました\n殺さないでください\nこの地を除いては\nほかの所へは\n行きません'} source='古事記（現代語訳）' />
				</Stage>
			</Beat>
			<Beat name="すわの海とは" captions={c} from={12} to={12}>
				<Photo id="c01-lake-from-amida" move="out" label="すわの海とは" />
			</Beat>
			<Beat name="判決" captions={c} from={13} to={15}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 13, 14, fps)} />
			</Beat>
			<Beat name="もう一つの歴史書は？" captions={c} from={16}>
				<Photo id="c01-inasa-beach" move="right" label="もう一つの歴史書は？" />
			</Beat>
		</SceneFrame>
	);
};
