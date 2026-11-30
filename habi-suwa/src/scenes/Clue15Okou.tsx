import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {Scroll} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue15OkouCaptions as c} from '../data/captions';

// 諏訪の祭りでは、少年がいけにえにされた？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue15Okou = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue15Okou" label="第15の手がかり" title="諏訪の祭りでは、少年がいけにえにされた？">
			<Beat name="おこうと呼ばれた少年" captions={c} from={0} to={1}>
				<Photo id="c15-maemiya-fields" move="in" label="おこうと呼ばれた少年" />
			</Beat>
			<Beat name="御贄柱" captions={c} from={2} to={2}>
				<Photo id="c15-onie-pillar" move="left" label="御贄柱" />
			</Beat>
			<Beat name="伝わってきた話" captions={c} from={3} to={4}>
				<Stage label="伝わってきた話">
					<Scroll text={'祭りの夜\nおこうは\nひそかに\n殺された'} source='諏訪に伝わってきた話' />
				</Stage>
			</Beat>
			<Beat name="書き残されてきた話" captions={c} from={5} to={7}>
				<Stage label="書き残されてきた話">
					<TimeBar stops={[{label: '江戸時代', sub: '信府統記'}, {label: 'のちの研究者', sub: 'いけにえに備える？'}, {label: '2011年', sub: '研究者の論文', accent: true}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="話の食い違い" captions={c} from={8} to={8}>
				<Stage label="話の食い違い">
					<Cards cards={[{head: 'おこうの役目', body: '祭りの日に\n村々を回る'}, {head: 'その日に殺されたら', body: '役目は\n果たせない', tone: 'red'}]} tone='ink' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="裏づける証拠は？" captions={c} from={9} to={9}>
				<Stage label="裏づける証拠は？">
					<Figures figs={[{value: '0', label: '見つかった記録や遺物', accent: true}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={10} to={12}>
				<GavelVerdict verdict="wrong" strikeAt={captionFrame(c, 10, 11, fps)} />
			</Beat>
			<Beat name="神は、何を許したのか" captions={c} from={13}>
				<Photo id="c16-jigoku-zoshi" move="out" label="神は、何を許したのか" />
			</Beat>
		</SceneFrame>
	);
};
