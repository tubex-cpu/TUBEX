import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {TimeBar} from '../components/IzumoKit';
import {CountBars} from '../components/KagamiArt';
import {Relations, Scroll} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue25KirokuCaptions as c} from '../data/captions';

// 御神渡りの記録は、580年以上続いている？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue25Kiroku = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue25Kiroku" label="第25の手がかり" title="御神渡りの記録は、580年以上続いている？">
			<Beat name="とても古い記録" captions={c} from={0} to={0}>
				<Photo id="c25-hokusai-suwa" move="in" label="とても古い記録" />
			</Beat>
			<Beat name="室町時代の報告" captions={c} from={1} to={1}>
				<Stage label="室町時代の報告">
					<Relations nodes={[{id: 'o', x: 560, y: 660, name: '上社の大祝の家'}, {id: 'b', x: 1360, y: 660, name: '幕府', hot: true}]} edges={[{a: 'o', b: 'b', label: '御渡注進状', red: true}]} />
				</Stage>
			</Beat>
			<Beat name="最も古い注進状" captions={c} from={2} to={3}>
				<Stage label="最も古い注進状">
					<Scroll text={'11月21日の夜\n湖が凍り\n24日の早朝\n明神が渡った'} source='応永4年（1397年）の注進状の写しより（要約）' />
				</Stage>
			</Beat>
			<Beat name="受け継がれた記録" captions={c} from={4} to={6}>
				<Stage label="受け継がれた記録">
					<TimeBar stops={[{label: '1397年', sub: '注進状'}, {label: '1443年', sub: '当社神幸記', accent: true}, {label: '江戸時代', sub: '御渡り帳'}, {label: 'いま', sub: '八剱神社の記録'}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="2024年 データベースに" captions={c} from={7} to={7}>
				<Photo id="c25-eisen-frozen" move="left" label="2024年 データベースに" />
			</Beat>
			<Beat name="途切れずに続いた？" captions={c} from={8} to={8}>
				<Photo id="c25-hiroshige-shimosuwa" move="out" label="途切れずに続いた？" />
			</Beat>
			<Beat name="明けの海" captions={c} from={9} to={9}>
				<Photo id="c25-lake-1965" move="right" label="明けの海" />
			</Beat>
			<Beat name="筆で記された言葉" captions={c} from={10} to={11}>
				<Stage label="筆で記された言葉">
					<Scroll text={'明けの海となり\n御渡\n御座なく候'} source='八剱神社の注進状（2025年）' />
				</Stage>
			</Beat>
			<Beat name="しめ縄をたき上げる" captions={c} from={12} to={12}>
				<Photo id="c25-takashima-castle" move="up" label="しめ縄をたき上げる" />
			</Beat>
			<Beat name="10年あたりの明けの海" captions={c} from={13} to={15}>
				<Stage label="10年あたりの明けの海">
					<CountBars bars={[{label: '1451〜1950年', value: 1, sub: 'だいたい10年に一度'}, {label: '1951〜2000年', value: 4.4, sub: '50年で22回'}, {label: '2001年から', value: 7, sub: '23年で16回', accent: true}]} unit='回' max={8} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="毎日の観察" captions={c} from={16} to={16}>
				<Photo id="c26-winter-shore" move="in" label="毎日の観察" />
			</Beat>
			<Beat name="判決" captions={c} from={17} to={19}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 17, 18, fps)} />
			</Beat>
			<Beat name="2026年の冬" captions={c} from={20}>
				<Photo id="c26-new-year" move="left" label="2026年の冬" />
			</Beat>
		</SceneFrame>
	);
};
