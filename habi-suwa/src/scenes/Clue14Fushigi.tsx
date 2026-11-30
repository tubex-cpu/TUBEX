import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {Scroll, Table} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue14FushigiCaptions as c} from '../data/captions';

// 諏訪大社の七不思議は、いまも起きている？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue14Fushigi = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue14Fushigi" label="第14の手がかり" title="諏訪大社の七不思議は、いまも起きている？">
			<Beat name="七つの不思議" captions={c} from={0} to={0}>
				<Stage>
					<Table head={['諏訪大社の七不思議']} rows={[['御頭祭の耳裂鹿'], ['元旦の蛙狩り'], ['春宮の筒粥'], ['宝殿の天滴'], ['葛井の池の御幣'], ['湖の御神渡り'], ['御作田の早稲']]} hot={0} widths={[1600]} />
				</Stage>
			</Beat>
			<Beat name="元旦の蛙狩り" captions={c} from={1} to={1}>
				<Photo id="c14-kawazugari" move="in" />
			</Beat>
			<Beat name="1月15日 筒粥" captions={c} from={2} to={2}>
				<Photo id="c14-harumiya-heihaiden" move="left" />
				<Emphasis text={"[1月]15日 筒粥"} variant="band" />
			</Beat>
			<Beat name="宝殿の屋根から" captions={c} from={3} to={3}>
				<Stage>
					<Scroll text={'どんな日照りの日でも\n三粒の\n水のしずく'} source='宝殿の天滴（言い伝え）' />
				</Stage>
			</Beat>
			<Beat name="元日の朝、遠州の池に？" captions={c} from={4} to={4}>
				<Stage>
					<Land sky='night' moon={[600, 160]} stars mtns={[{y: 640, amp: 100, seed: 'kp'}]} lake={{top: 760}} forest={{y: 770, n: 30, size: 240}} torii={{x: 1400, y: 980, s: 0.5}} figs={[{kind: 'priest', x: 700, y: 1010, s: 0.45}]} shore='full' move='in' />
				</Stage>
				<Emphasis text={"元日の朝、[遠州の池]に？"} variant="stamp" />
			</Beat>
			<Beat name="これで、七つ" captions={c} from={5} to={5}>
				<Stage>
					<Cards cards={[{head: '御神渡り', body: '湖を横切る\n氷の道'}, {head: '御作田の早稲', body: '1か月で\n実る稲', tone: 'gold'}]} tone='sea' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="明治27年の夏" captions={c} from={6} to={6}>
				<Photo id="c14-shinmesha" move="right" />
				<Emphasis text={"明治[27年]の夏"} variant="type" />
			</Beat>
			<Beat name="判決" captions={c} from={7} to={9}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 7, 8, fps)} />
			</Beat>
			<Beat name="人間も、いけにえに？" captions={c} from={10}>
				<Photo id="c15-maemiya-sacred-site" move="up" />
				<Emphasis text={"[人間]も、いけにえに？"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
