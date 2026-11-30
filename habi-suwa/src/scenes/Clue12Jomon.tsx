import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue12JomonCaptions as c} from '../data/captions';

// 諏訪のまわりは、縄文時代の中心地だった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue12Jomon = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue12Jomon" label="第12の手がかり" title="諏訪のまわりは、縄文時代の中心地だった？">
			<Beat name="湖のまわりの縄文遺跡" captions={c} from={0} to={1}>
				<Stage label="湖のまわりの縄文遺跡" labelBottom>
					<ReliefMap view='suwa' zoom={1.02} pins={[{at: P.tanabatake, name: '棚畑遺跡', sub: '茅野市', t: 6, dx: 60}, {at: P.nakappara, name: '中ッ原遺跡', t: 20, dy: 70}, {at: P.hoshigato, name: '星ヶ塔', sub: '黒曜石', t: 34}, {at: P.kaido, name: '海戸遺跡', sub: '岡谷市', t: 48, dx: -70}]} />
				</Stage>
			</Beat>
			<Beat name="高さ27センチの土偶" captions={c} from={2} to={2}>
				<Photo id="c12-togariishi-museum" move="in" label="高さ27センチの土偶" />
			</Beat>
			<Beat name="縄文のビーナス" captions={c} from={3} to={4}>
				<Photo id="c12-jomon-venus" move="left" label="縄文のビーナス" />
			</Beat>
			<Beat name="扱われ方の違い" captions={c} from={5} to={5}>
				<Stage label="扱われ方の違い">
					<Cards cards={[{head: '多くの土偶', body: '壊れた姿で\n見つかる'}, {head: '縄文のビーナス', body: '壊されず\n横たえられて', tone: 'gold'}]} tone='ember' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="2000年 仮面の女神" captions={c} from={6} to={8}>
				<Photo id="c12-mask-goddess" move="out" label="2000年 仮面の女神" />
			</Beat>
			<Beat name="国宝の土偶" captions={c} from={9} to={9}>
				<Stage label="国宝の土偶">
					<Figures figs={[{value: '2体', label: '国宝の土偶', accent: true}, {value: '茅野市だけ', label: '2体を持つまち'}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="193か所の採掘跡" captions={c} from={10} to={11}>
				<Photo id="c12-obsidian" move="right" label="193か所の採掘跡" />
			</Beat>
			<Beat name="標高約1500メートルの林" captions={c} from={12} to={12}>
				<Stage label="標高約1500メートルの林">
					<TimeBar stops={[{label: '縄文の前期と晩期', sub: '黒曜石を掘る'}, {label: '2015年', sub: '国の史跡に', accent: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="2026年7月 海戸遺跡" captions={c} from={13} to={13}>
				<Photo id="c12-face-pot" move="up" label="2026年7月 海戸遺跡" />
			</Beat>
			<Beat name="判決" captions={c} from={14} to={16}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 14, 15, fps)} />
			</Beat>
			<Beat name="どんな祭りが？" captions={c} from={17}>
				<Photo id="c12-yatsugatake-dawn" move="in" label="どんな祭りが？" />
			</Beat>
		</SceneFrame>
	);
};
