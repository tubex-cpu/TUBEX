import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Table} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue5HondenCaptions as c} from '../data/captions';

// 諏訪大社には、本殿がない？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue5Honden = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue5Honden" label="第5の手がかり" title="諏訪大社には、本殿がない？">
			<Beat name="ひとつの建物ではない" captions={c} from={0} to={0}>
				<Photo id="c05-akimiya-shimenawa" move="in" label="ひとつの建物ではない" />
			</Beat>
			<Beat name="湖をはさんで、四つの宮" captions={c} from={1} to={1}>
				<Stage label="湖をはさんで、四つの宮" labelBottom>
					<ReliefMap view='suwa' zoom={1.05} pins={[{at: P.honmiya, name: '上社 本宮', t: 6, dx: -90}, {at: P.maemiya, name: '上社 前宮', t: 18, dx: 110, dy: 40}, {at: P.harumiya, name: '下社 春宮', t: 32, dx: -100}, {at: P.akimiya, name: '下社 秋宮', t: 44, dx: 110, dy: 30}]} />
				</Stage>
			</Beat>
			<Beat name="もとは別々の神社" captions={c} from={2} to={2}>
				<Stage label="もとは別々の神社">
					<Cards cards={[{head: '上諏訪神社', body: '本宮・前宮'}, {head: '下諏訪神社', body: '春宮・秋宮'}, {head: '明治のはじめ', body: '一つの神社に', tone: 'gold'}]} tone='shrine' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="宮と宮の道のり" captions={c} from={3} to={4}>
				<Stage label="宮と宮の道のり" labelBottom>
					<ReliefMap view='suwa' zoom={1.1} pins={[{at: P.honmiya, name: '本宮', t: 4, dx: -80}, {at: P.maemiya, name: '前宮', t: 10, dx: 90}, {at: P.akimiya, name: '秋宮', t: 16, dx: 90}]} lines={[{pts: [P.honmiya, P.maemiya], t: 24, len: 24, color: '#ffd27a', label: '約2キロ'}, {pts: [P.akimiya, P.honmiya], t: 50, len: 40, color: '#bfe8ff', dash: true, bend: 0.1, label: '約13キロ'}]} />
				</Stage>
			</Beat>
			<Beat name="神社の紋" captions={c} from={5} to={5}>
				<Stage label="神社の紋">
					<Cards cards={[{head: '上社の紋', body: '梶の葉\n根が4本'}, {head: '下社の紋', body: '梶の葉\n根が5本', tone: 'gold'}]} tone='moss' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="四つの宮では" captions={c} from={6} to={6}>
				<Stage label="四つの宮では">
					<Figures figs={[{value: '200以上', label: '1年の神事'}, {value: '70あまり', label: '境内の内外の小さな社', accent: true}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="祀られている神" captions={c} from={7} to={7}>
				<Stage label="祀られている神">
					<Table head={['宮', '祀られている神']} rows={[['上社 本宮', '建御名方神'], ['上社 前宮', '八坂刀売神（妻）'], ['下社 春宮・秋宮', '二柱と兄の事代主神']]} hot={0} widths={[600, 1000]} />
				</Stage>
			</Beat>
			<Beat name="本殿がない？" captions={c} from={8} to={8}>
				<Photo id="c05-harumiya-heihaiden" move="left" label="本殿がない？" />
			</Beat>
			<Beat name="自然そのものを御神体に" captions={c} from={9} to={9}>
				<Photo id="c05-harumiya-sugi" move="out" label="自然そのものを御神体に" />
			</Beat>
			<Beat name="山、杉、イチイ" captions={c} from={10} to={10}>
				<Photo id="c05-akimiya-sacred-tree" move="right" label="山、杉、イチイ" />
			</Beat>
			<Beat name="ところが、前宮には" captions={c} from={11} to={11}>
				<Photo id="c05-maemiya-honden" move="up" label="ところが、前宮には" />
			</Beat>
			<Beat name="伊勢から来た木材" captions={c} from={12} to={12}>
				<Photo id="c05-ise-naiku" move="in" label="伊勢から来た木材" />
			</Beat>
			<Beat name="本宮で続く大修理" captions={c} from={13} to={13}>
				<Photo id="c05-honmiya-kaguraden" move="left" label="本宮で続く大修理" />
			</Beat>
			<Beat name="重要文化財11棟の修理" captions={c} from={14} to={15}>
				<Stage label="重要文化財11棟の修理">
					<TimeBar stops={[{label: '2019年11月', sub: '保存修理が始まる'}, {label: '神楽殿', sub: '横へ動かして工事'}, {label: '2026年11月', sub: '足場の上から公開', accent: true}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={16} to={18}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 16, 17, fps)} />
			</Beat>
			<Beat name="神は、どこにいるのか" captions={c} from={19}>
				<Photo id="c06-harumiya-torii" move="out" label="神は、どこにいるのか" />
			</Beat>
		</SceneFrame>
	);
};
