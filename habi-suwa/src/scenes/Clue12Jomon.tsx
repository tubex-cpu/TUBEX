import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue12JomonCaptions as c} from '../data/captions';

// 諏訪のまわりは、縄文時代の中心地だった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue12Jomon = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue12Jomon" label="第12の手がかり" title="諏訪のまわりは、縄文時代の中心地だった？">
			<Beat name="湖のまわりの縄文遺跡" captions={c} from={0} to={1}>
				<Stage>
					<ReliefMap view='suwa' zoom={1.02} pins={[{at: P.tanabatake, name: '棚畑遺跡', sub: '茅野市', t: 6, dx: 60}, {at: P.nakappara, name: '中ッ原遺跡', t: 20, dy: 70}, {at: P.hoshigato, name: '星ヶ塔', sub: '黒曜石', t: 34}, {at: P.kaido, name: '海戸遺跡', sub: '岡谷市', t: 48, dx: -70}]} />
				</Stage>
			</Beat>
			<Beat name="高さ27センチの土偶" captions={c} from={2} to={2}>
				<Photo id="c12-togariishi-museum" move="in" />
				<Emphasis text={"高さ[27センチ]の土偶"} variant="type" />
			</Beat>
			<Beat name="縄文のビーナス" captions={c} from={3} to={4}>
				<Photo id="c12-jomon-venus" move="left" />
			</Beat>
			<Beat name="扱われ方の違い" captions={c} from={5} to={5}>
				<Stage>
					<Cards cards={[{head: '多くの土偶', body: '壊れた姿で\n見つかる'}, {head: '縄文のビーナス', body: '壊されず\n横たえられて', tone: 'gold'}]} tone='ember' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="2000年 仮面の女神" captions={c} from={6} to={8}>
				<Photo id="c12-mask-goddess" move="out" />
			</Beat>
			<Beat name="国宝の土偶" captions={c} from={9} to={9}>
				<Stage>
					<Figures figs={[{value: '2体', label: '国宝の土偶', accent: true}, {value: '茅野市だけ', label: '2体を持つまち'}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="193か所の採掘跡" captions={c} from={10} to={11}>
				<Photo id="c12-obsidian" move="right" />
				<Emphasis text={"[193か所]の採掘跡"} variant="slide" />
			</Beat>
			<Beat name="標高約1500メートルの林" captions={c} from={12} to={12}>
				<Stage>
					<TimeBar stops={[{label: '縄文の前期と晩期', sub: '黒曜石を掘る'}, {label: '2015年', sub: '国の史跡に', accent: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="2026年7月 海戸遺跡" captions={c} from={13} to={13}>
				<Photo id="c12-face-pot" move="up" />
			</Beat>
			<Beat name="判決" captions={c} from={14} to={16}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 14, 15, fps)} />
			</Beat>
			<Beat name="どんな祭りが？" captions={c} from={17}>
				<Stage>
					<Land sky='sunset' sun={[1500, 330]} mtns={[{y: 560, amp: 260, seed: 'yd', snow: true}]} fields deer={[[1450, 990, 0.7], [1620, 1000, 0.55]]} move='left' />
				</Stage>
				<Emphasis text={"[どんな]祭りが？"} variant="band" />
			</Beat>
		</SceneFrame>
	);
};
