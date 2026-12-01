import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {TimeBar} from '../components/IzumoKit';
import {Flow, Scroll} from '../components/SokushinArt';
import {ChildGod} from '../components/SuwaStory';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue8OhoriCaptions as c} from '../data/captions';

// 諏訪の神の体は、人間の子どもだった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue8Ohori = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue8Ohori" label="第8の手がかり" title="諏訪の神の体は、人間の子どもだった？">
			<Beat name="上社の頂点" captions={c} from={0} to={1}>
				<Stage>
					<Flow steps={[{head: '大祝', body: '生き神様\n神の依り代', hot: true}, {head: '神長官', body: '祭りを仕切る'}, {head: '神職たち'}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="古代から江戸の終わりまで" captions={c} from={2} to={2}>
				<Photo id="c08-ohouri-graves" move="in" />
				<Emphasis text={"[古代]から江戸の終わりまで"} variant="stamp" />
			</Beat>
			<Beat name="神の体とされたのは" captions={c} from={3} to={3}>
				<Stage>
					<Scroll text={'諏訪明神には\n神体がなく\n大祝をもって\n神体とする'} source='諏訪市の広報誌より' />
				</Stage>
			</Beat>
			<Beat name="選ばれたのは？" captions={c} from={4} to={5}>
				<Stage>
					<ChildGod variant='dawn' />
				</Stage>
			</Beat>
			<Beat name="神殿と呼ばれた住まい" captions={c} from={6} to={7}>
				<Photo id="c08-godono-site" move="out" />
				<Emphasis text={"[神殿]と呼ばれた住まい"} variant="type" />
			</Beat>
			<Beat name="残された屋敷" captions={c} from={8} to={9}>
				<Stage>
					<TimeBar stops={[{label: '明治の改革', sub: '生き神の信仰が終わる'}, {label: '2002年', sub: '最後の当主が亡くなる'}, {label: '2026年', sub: '屋敷を生かす取り組み', accent: true}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={10} to={12}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 10, 11, fps)} />
			</Beat>
			<Beat name="その前の諏訪に、神は？" captions={c} from={13}>
				<Photo id="c09-engi-emaki" move="right" />
				<Emphasis text={"その前の諏訪に、[神]は？"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
