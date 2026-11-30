import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, TimeBar} from '../components/IzumoKit';
import {Relations} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue9MoreyaCaptions as c} from '../data/captions';

// 諏訪には、建御名方神より前に、別の神がいた？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue9Moreya = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue9Moreya" label="第9の手がかり" title="諏訪には、建御名方神より前に、別の神がいた？">
			<Beat name="もう一つの神話" captions={c} from={0} to={1}>
				<Photo id="c09-suwa-sha-koto" move="in" />
			</Beat>
			<Beat name="1356年 諏訪大明神絵詞" captions={c} from={2} to={3}>
				<Photo id="c09-ekotoba" move="left" />
				<Emphasis text={"[1356年] 諏訪大明神絵詞"} variant="stamp" />
			</Beat>
			<Beat name="藤と鉄" captions={c} from={4} to={5}>
				<Stage>
					<Relations heads={[{x: 560, text: 'もとからいた神'}, {x: 1360, text: '外から来た神', red: true}]} nodes={[{id: 'm', x: 560, y: 660, name: '洩矢の神', sub: '鉄の輪'}, {id: 's', x: 1360, y: 660, name: '諏訪の神', sub: '藤の枝', hot: true}]} edges={[{a: 'm', b: 's', label: '争い', red: true}]} />
				</Stage>
			</Beat>
			<Beat name="さらに古い文書" captions={c} from={6} to={6}>
				<Stage>
					<TimeBar stops={[{label: '1249年', sub: '藤と鉄で引き合う話'}, {label: '1356年', sub: '諏訪大明神絵詞', accent: true}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="負けた神か、勝った神か" captions={c} from={7} to={8}>
				<Stage>
					<Cards cards={[{head: '古事記', body: '追いつめられて\n逃げてきた神'}, {head: '諏訪の言い伝え', body: 'もとの神を\n打ち負かした神', tone: 'red'}]} tone='ink' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={9} to={11}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 9, 10, fps)} />
			</Beat>
			<Beat name="負けた洩矢の神は？" captions={c} from={12}>
				<Photo id="c10-moriya-museum" move="out" />
				<Emphasis text={"負けた[洩矢の神]は？"} variant="type" />
			</Beat>
		</SceneFrame>
	);
};
