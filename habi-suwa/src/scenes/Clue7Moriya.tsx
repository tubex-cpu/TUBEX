import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Scroll} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue7MoriyaCaptions as c} from '../data/captions';

// 上社の御神体は、守屋山？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue7Moriya = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue7Moriya" label="第7の手がかり" title="上社の御神体は、守屋山？">
			<Beat name="本宮と守屋山" captions={c} from={0} to={0}>
				<Stage label="本宮と守屋山" labelBottom>
					<ReliefMap view='suwa' zoom={1.6} focus={[138.115, 35.965]} pins={[{at: P.honmiya, name: '上社 本宮', t: 6, dx: 90}, {at: P.moriya, name: '守屋山', sub: '標高1651メートル', big: true, t: 26}]} />
				</Stage>
			</Beat>
			<Beat name="守屋山こそ御神体？" captions={c} from={1} to={1}>
				<Photo id="c07-moriya-from-akadake" move="in" label="守屋山こそ御神体？" />
			</Beat>
			<Beat name="公式の説明では" captions={c} from={2} to={4}>
				<Stage label="公式の説明では">
					<Scroll text={'本殿がなく\n神体山を拝む\n守屋山の山麓に\n鎮座する'} source='諏訪大社の公式の説明（要約）' />
				</Stage>
			</Beat>
			<Beat name="明治時代以降の見方？" captions={c} from={5} to={5}>
				<Photo id="c07-moriya-summit-lake" move="left" label="明治時代以降の見方？" />
			</Beat>
			<Beat name="中世の御神体は？" captions={c} from={6} to={6}>
				<Photo id="c07-moriya-hokora" move="out" label="中世の御神体は？" />
			</Beat>
			<Beat name="中世に、神の体とされたのは" captions={c} from={7} to={7}>
				<Stage label="中世に、神の体とされたのは">
					<Cards cards={[{head: '山？', body: '神体山'}, {head: '人？', body: '生き神とされた\n神官', tone: 'red'}]} tone='shrine' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={8} to={10}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 8, 9, fps)} />
			</Beat>
			<Beat name="生き神とされた神官" captions={c} from={11}>
				<Photo id="c08-ohouri-gate" move="right" label="生き神とされた神官" />
			</Beat>
		</SceneFrame>
	);
};
