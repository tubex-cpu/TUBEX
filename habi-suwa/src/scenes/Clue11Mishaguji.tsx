import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {Flow} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue11MishagujiCaptions as c} from '../data/captions';

// ミシャグジは、縄文時代から続く神？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue11Mishaguji = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue11Mishaguji" label="第11の手がかり" title="ミシャグジは、縄文時代から続く神？">
			<Beat name="ミシャグジ" captions={c} from={0} to={0}>
				<Photo id="c11-mishaguchi-shrine" move="in" />
			</Beat>
			<Beat name="神を降ろす" captions={c} from={1} to={1}>
				<Stage>
					<Flow steps={[{head: '鉄の鈴', body: '神長官が鳴らす'}, {head: 'ミシャグジ', body: '石や木に降りる神', hot: true}, {head: '神の使いの子ども'}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="冬の御室" captions={c} from={2} to={2}>
				<Photo id="c11-mimurosha" move="left" />
				<Emphasis text={"冬の[御室]"} variant="stamp" />
			</Beat>
			<Beat name="1910年 石神問答" captions={c} from={3} to={4}>
				<Photo id="c11-yanagita" move="out" />
			</Beat>
			<Beat name="縄文から続く神？" captions={c} from={5} to={6}>
				<Stage>
					<Cards cards={[{head: 'よく語られる説', body: '縄文から\n続く神'}, {head: '裏づける証拠', body: '？', tone: 'red'}]} tone='ink' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="文字のない時代" captions={c} from={7} to={8}>
				<Photo id="spare-jomon-venus-side" move="right" />
			</Beat>
			<Beat name="判決" captions={c} from={9} to={11}>
				<GavelVerdict verdict="wrong" strikeAt={captionFrame(c, 9, 10, fps)} />
			</Beat>
		</SceneFrame>
	);
};
