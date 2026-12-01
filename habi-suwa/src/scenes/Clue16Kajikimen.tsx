import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {Flow, Scroll} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue16KajikimenCaptions as c} from '../data/captions';

// 諏訪の神は、肉を食べることを許した？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue16Kajikimen = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue16Kajikimen" label="第16の手がかり" title="諏訪の神は、肉を食べることを許した？">
			<Beat name="生き物を殺すのは罪" captions={c} from={0} to={0}>
				<Photo id="c16-fugen" move="in" />
			</Beat>
			<Beat name="生きるために" captions={c} from={1} to={2}>
				<Photo id="c16-bikuni-yamakujira" move="left" />
				<Emphasis text={"[生きる]ために"} variant="stamp" />
			</Beat>
			<Beat name="鹿食免" captions={c} from={3} to={3}>
				<Photo id="c16-kajikimen" move="out" />
				<Emphasis text={"[鹿食免]"} variant="type" />
			</Beat>
			<Beat name="お札の言葉" captions={c} from={4} to={6}>
				<Stage>
					<Scroll text={'命の尽きた生き物は\n放っても\n長くは生きられない\n人の体に宿り\n仏になれ'} source='鹿食免に書かれた言葉（意味）' />
				</Stage>
			</Beat>
			<Beat name="各地へ" captions={c} from={7} to={7}>
				<Stage>
					<Flow steps={[{head: '神に仕える人々', body: '各地を旅する'}, {head: '箸とお札', body: '食べても\nけがれない', hot: true}, {head: '江戸の終わり', body: '教えが広まる'}]} tone='moss' />
				</Stage>
			</Beat>
			<Beat name="いまも" captions={c} from={8} to={8}>
				<Stage>
					<Cards cards={[{head: '神長官守矢史料館', body: '鹿食免のお札を\nいまも見られる', tone: 'gold'}]} tone='moss' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={9} to={11}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 9, 10, fps)} />
			</Beat>
			<Beat name="武士が集まった理由は？" captions={c} from={12}>
				<Stage>
					<Land sky='day' clouds={4} mtns={[{y: 560, amp: 140, seed: 'kg', color: '#6f8f6a'}, {y: 760, amp: 60, seed: 'kg2', color: '#4f7050'}]} figs={[{kind: 'rider', x: 200, y: 1000, s: 0.6, walk: 500}, {kind: 'rider', x: 600, y: 990, s: 0.55, walk: 500}, {kind: 'rider', x: 1000, y: 1005, s: 0.62, walk: 500}]} shore='full' move='in' />
				</Stage>
				<Emphasis text={"[武士]が集まった理由は？"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
