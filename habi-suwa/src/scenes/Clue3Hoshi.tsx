import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {Relations} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue3HoshiCaptions as c} from '../data/captions';

// 建御名方神は、国譲りに逆らった唯一の神？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue3Hoshi = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue3Hoshi" label="第3の手がかり" title="建御名方神は、国譲りに逆らった唯一の神？">
			<Beat name="ただ一人、逆らった神？" captions={c} from={0} to={0}>
				<Stage>
					<Land sky='night' milky mtns={[{y: 700, amp: 220, seed: 'ms', snow: true}]} town={{y: 900, x0: 300, x1: 1600, lights: true}} figs={[{kind: 'deity', x: 1500, y: 1010, s: 0.48, flip: true}]} shore='full' move='in' />
				</Stage>
			</Beat>
			<Beat name="古事記の中では" captions={c} from={1} to={1}>
				<Stage>
					<Relations nodes={[{id: 'o', x: 960, y: 400, name: '大国主神'}, {id: 'k', x: 560, y: 760, name: '事代主神', sub: '受け入れる'}, {id: 't', x: 1360, y: 760, name: '建御名方神', sub: '逆らう', hot: true}]} edges={[{a: 'o', b: 'k', label: '子'}, {a: 'o', b: 't', label: '子', red: true}]} />
				</Stage>
			</Beat>
			<Beat name="従わない神が、もう一柱" captions={c} from={2} to={5}>
				<Stage>
					<Land sky='night' milky stars mtns={[{y: 860, amp: 160, seed: 'mz'}]} figs={[{kind: 'deity', x: 960, y: 1040, s: 0.36}]} shore='full' move='up' />
				</Stage>
				<Emphasis text={"従わない神が、もう[一柱]"} variant="type" />
			</Beat>
			<Beat name="書物によって違う" captions={c} from={6} to={7}>
				<Stage>
					<Cards cards={[{head: '古事記', body: '建御名方神\n地上の神の子'}, {head: '日本書紀', body: '香香背男\n空の星の神', tone: 'gold'}]} tone='night' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={8} to={10}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 8, 9, fps)} />
			</Beat>
			<Beat name="出雲大社より古い？" captions={c} from={11}>
				<Photo id="spare-akimiya-heihaiden" move="out" />
				<Emphasis text={"[出雲大社]より古い？"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
