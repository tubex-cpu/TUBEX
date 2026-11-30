import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures} from '../components/IzumoKit';
import {CountBars} from '../components/KagamiArt';
import {BigYears, Scroll} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue27ScienceCaptions as c} from '../data/captions';

// 神社の記録が、世界の気候研究に使われた？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue27Science = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue27Science" label="第27の手がかり" title="神社の記録が、世界の気候研究に使われた？">
			<Beat name="世界的な科学誌" captions={c} from={0} to={1}>
				<Stage label="世界的な科学誌">
					<Cards cards={[{head: '2016年', body: 'サイエンティフィック\nリポーツ'}, {head: '研究チーム', body: 'カナダ ヨーク大学\nアメリカ ウィスコンシン大学', tone: 'gold'}]} tone='night' size={42} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="二つの記録" captions={c} from={2} to={2}>
				<Stage label="二つの記録">
					<Cards cards={[{head: 'フィンランド', body: 'トルネ川の\n氷が解けた日'}, {head: '日本', body: '諏訪湖が\n凍った日', tone: 'red'}]} tone='sea' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="1693年からの記録" captions={c} from={3} to={3}>
				<Photo id="c27-torne-frozen" move="in" label="1693年からの記録" />
			</Beat>
			<Beat name="人の目で書き残された" captions={c} from={4} to={4}>
				<Stage label="人の目で書き残された">
					<BigYears value={572} unit='年分' caption='諏訪湖の記録（1443〜2014年）' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="分かったことは" captions={c} from={5} to={5}>
				<Photo id="c27-torne-ice-fishers" move="left" label="分かったことは" />
			</Beat>
			<Beat name="10年ごとの、凍る日の遅れ" captions={c} from={6} to={7}>
				<Stage label="10年ごとの、凍る日の遅れ">
					<CountBars bars={[{label: '1443〜1683年', value: 0.19}, {label: '1923〜2014年', value: 4.6, accent: true}]} unit='日' max={5} tone='night' />
				</Stage>
			</Beat>
			<Beat name="湖が凍らなかった冬" captions={c} from={8} to={8}>
				<Stage label="湖が凍らなかった冬">
					<Figures figs={[{value: '3回', label: '1443〜1700年の255年間'}, {value: '5回', label: '2005〜2014年の10年間', accent: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="産業革命のあと" captions={c} from={9} to={10}>
				<Photo id="c27-torne-thaw" move="out" label="産業革命のあと" />
			</Beat>
			<Beat name="572年のあいだに" captions={c} from={11} to={11}>
				<Photo id="c27-mendota" move="right" label="572年のあいだに" />
			</Beat>
			<Beat name="2026年2月の報告" captions={c} from={12} to={13}>
				<Stage label="2026年2月の報告">
					<Figures figs={[{value: '約2.3度', label: '100年あたりの冬の気温の上昇'}, {value: '96%→48%', label: '一面に凍った冬の割合', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="論文の結び" captions={c} from={14} to={16}>
				<Stage label="論文の結び">
					<Scroll text={'男の神は\nもう毎年は\n湖を歩いて\n渡れない'} source='シャルマ氏らの論文（2016年）より（要約）' tone='night' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={17} to={19}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 17, 18, fps)} />
			</Beat>
			<Beat name="神が渡る湖は、どう生まれたのか" captions={c} from={20}>
				<Photo id="c28-toriidaira" move="up" label="神が渡る湖は、どう生まれたのか" />
			</Beat>
		</SceneFrame>
	);
};
