import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {CountBars} from '../components/KagamiArt';
import {BigYears, Scroll} from '../components/SokushinArt';
import {Land, WinterGrid} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {SceneFrame} from '../components/SceneFrame';
import {clue27ScienceCaptions as c} from '../data/captions';

// 神社の記録が、世界の気候研究に使われた？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue27Science = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue27Science" label="第27の手がかり" title="神社の記録が、世界の気候研究に使われた？">
			<Beat name="世界的な科学誌" captions={c} from={0} to={1}>
				<Stage>
					<Cards cards={[{head: '2016年', body: 'サイエンティフィック\nリポーツ'}, {head: '研究チーム', body: 'カナダ ヨーク大学\nアメリカ ウィスコンシン大学', tone: 'gold'}]} tone='night' size={42} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="二つの記録" captions={c} from={2} to={2}>
				<Stage>
					<Cards cards={[{head: 'フィンランド', body: 'トルネ川の\n氷が解けた日'}, {head: '日本', body: '諏訪湖が\n凍った日', tone: 'red'}]} tone='sea' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="1693年からの記録" captions={c} from={3} to={3}>
				<Stage>
					<TimeBar stops={[{label: '1443年', sub: '諏訪湖の記録'}, {label: '1693年', sub: 'トルネ川の記録', accent: true}, {label: '2026年', sub: 'いま'}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="人の目で書き残された" captions={c} from={4} to={4}>
				<Stage>
					<BigYears value={572} unit='年分' caption='諏訪湖の記録（1443〜2014年）' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="分かったことは" captions={c} from={5} to={5}>
				<Stage>
					<Land sky='overcast' forest={{y: 600, n: 60, size: 120, color: '#2e3644'}} lake={{top: 610, frozen: true}} figs={[{kind: 'person', x: 700, y: 900, s: 0.3}, {kind: 'person', x: 820, y: 910, s: 0.32}, {kind: 'person', x: 1300, y: 950, s: 0.36}]} snow={40} caption='フィンランド・トルネ川' move='right' />
				</Stage>
				<Emphasis text={"[分かった]ことは"} variant="slide" />
			</Beat>
			<Beat name="10年ごとの、凍る日の遅れ" captions={c} from={6} to={7}>
				<Stage>
					<CountBars bars={[{label: '1443〜1683年', value: 0.19}, {label: '1923〜2014年', value: 4.6, accent: true}]} unit='日' max={5} tone='night' />
				</Stage>
			</Beat>
			<Beat name="湖が凍らなかった冬" captions={c} from={8} to={8}>
				<Stage>
					<Figures figs={[{value: '3回', label: '1443〜1700年の255年間'}, {value: '5回', label: '2005〜2014年の10年間', accent: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="産業革命のあと" captions={c} from={9} to={10}>
				<Stage>
					<Land sky='day' clouds={5} forest={{y: 620, n: 56, size: 130, color: '#2f5244'}} lake={{top: 630}} town={{y: 622, x0: 1200, x1: 1800}} caption='トルネ川' move='left' />
				</Stage>
				<Emphasis text={"[産業革命]のあと"} variant="band" />
			</Beat>
			<Beat name="572年のあいだに" captions={c} from={11} to={11}>
				<Stage>
					<WinterGrid total={572} hot={37} from={1443} />
				</Stage>
			</Beat>
			<Beat name="2026年2月の報告" captions={c} from={12} to={13}>
				<Stage>
					<Figures figs={[{value: '約2.3度', label: '100年あたりの冬の気温の上昇'}, {value: '96%→48%', label: '一面に凍った冬の割合', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="論文の結び" captions={c} from={14} to={16}>
				<Stage>
					<Scroll text={'男の神は\nもう毎年は\n湖を歩いて\n渡れない'} source='シャルマ氏らの論文（2016年）より（要約）' tone='night' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={17} to={19}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 17, 18, fps)} />
			</Beat>
			<Beat name="神が渡る湖は、どう生まれたのか" captions={c} from={20}>
				<Stage>
					<Land sky='dusk' mtns={[{y: 480, amp: 200, seed: 'td', snow: true}, {y: 620, amp: 90, seed: 'td2'}]} lake={{top: 660}} town={{y: 662, x0: 0, x1: 1920, lights: true}} move='out' />
				</Stage>
				<Emphasis text={"神が渡る湖は\n[どう]生まれたのか"} variant="stamp" />
			</Beat>
		</SceneFrame>
	);
};
