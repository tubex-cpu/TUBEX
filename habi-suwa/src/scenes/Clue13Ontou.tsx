import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {BigYears, Flow, Scroll} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue13OntouCaptions as c} from '../data/captions';

// 諏訪の祭りでは、75頭の鹿の頭が供えられた？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue13Ontou = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue13Ontou" label="第13の手がかり" title="諏訪の祭りでは、75頭の鹿の頭が供えられた？">
			<Beat name="4月15日 御頭祭" captions={c} from={0} to={1}>
				<Photo id="c13-sika-head" move="in" />
			</Beat>
			<Beat name="耳の裂けた鹿" captions={c} from={2} to={3}>
				<Stage>
					<BigYears value={75} unit='頭分' caption='昔の御頭祭に供えられた鹿の頭' tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="1784年 菅江真澄" captions={c} from={4} to={6}>
				<Photo id="c13-sugae-ontosai" move="left" />
				<Emphasis text={"[1784年] 菅江真澄"} variant="stamp" />
			</Beat>
			<Beat name="中世の記録にも" captions={c} from={7} to={7}>
				<Stage>
					<Scroll text={'鳥や獣が\n高く盛られた'} source='諏訪大明神絵詞（室町時代）より' />
				</Stage>
			</Beat>
			<Beat name="研究者の説明" captions={c} from={8} to={8}>
				<Stage>
					<Flow steps={[{head: '村々', body: '鹿の頭を集める'}, {head: '神の柱', body: '頭を捧げる', hot: true}, {head: '人々', body: '肉を食べる'}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="御頭祭の復元展示" captions={c} from={9} to={11}>
				<Photo id="c13-ontosai-diorama" move="out" />
				<Emphasis text={"御頭祭の[復元展示]"} variant="type" />
			</Beat>
			<Beat name="判決" captions={c} from={12} to={14}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 12, 13, fps)} />
			</Beat>
			<Beat name="ほかにも、不思議な話が" captions={c} from={15}>
				<Photo id="c14-frog" move="right" />
				<Emphasis text={"ほかにも、[不思議]な話が"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
