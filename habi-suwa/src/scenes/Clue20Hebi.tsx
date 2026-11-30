import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue20HebiCaptions as c} from '../data/captions';

// 諏訪の神の正体は、蛇だった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue20Hebi = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue20Hebi" label="第20の手がかり" title="諏訪の神の正体は、蛇だった？">
			<Beat name="蛇の姿で地上へ" captions={c} from={0} to={0}>
				<Photo id="c20-dragon-spout" move="in" label="蛇の姿で地上へ" />
			</Beat>
			<Beat name="くり返し現れる姿" captions={c} from={1} to={2}>
				<Stage label="くり返し現れる姿">
					<Cards cards={[{head: '甲賀三郎', body: '蛇の姿で\n戻る'}, {head: '諏訪大明神絵詞', body: '巨大な蛇の\n形をとる'}, {head: '元寇の話', body: '龍となって\n西へ', tone: 'gold'}]} tone='sea' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="湖の神、水の神" captions={c} from={3} to={4}>
				<Photo id="c20-dragons-screens" move="left" label="湖の神、水の神" />
			</Beat>
			<Beat name="正体は、蛇だったのか" captions={c} from={5} to={6}>
				<Photo id="c20-hokusai-dragon" move="out" label="正体は、蛇だったのか" />
			</Beat>
			<Beat name="判決" captions={c} from={7} to={9}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 7, 8, fps)} />
			</Beat>
			<Beat name="7年に一度の祭り" captions={c} from={10}>
				<Photo id="c21-kiotoshi-panorama" move="right" label="7年に一度の祭り" />
			</Beat>
		</SceneFrame>
	);
};
