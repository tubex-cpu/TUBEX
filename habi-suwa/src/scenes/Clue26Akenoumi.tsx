import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {BigYears} from '../components/SokushinArt';
import {IceRidgeRise, Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue26AkenoumiCaptions as c} from '../data/captions';

// 2026年、御神渡りは8季続けて現れなかった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue26Akenoumi = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue26Akenoumi" label="第26の手がかり" title="2026年、御神渡りは8季続けて現れなかった？">
			<Beat name="2026年1月5日 小寒" captions={c} from={0} to={0}>
				<Stage>
					<Land sky='dawn' sun={[400, 600]} mtns={[{y: 580, amp: 140, seed: 'ss'}]} lake={{top: 620, frozen: true, ridge: 'crack', path: 6}} figs={[{kind: 'priest', x: 1300, y: 1000, s: 0.5, flip: true}, {kind: 'person', x: 1450, y: 1010, s: 0.36}, {kind: 'person', x: 1560, y: 1012, s: 0.34}]} shore='right' fog move='left' />
				</Stage>
			</Beat>
			<Beat name="2026年の冬" captions={c} from={1} to={1}>
				<Stage>
					<TimeBar stops={[{label: '1月5日', sub: '観察を始める'}, {label: '1月26日', sub: '3季ぶりに一面に凍る'}, {label: '2月4日', sub: '判定の朝', accent: true}, {label: '2月12日', sub: '注進状に記す'}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="2枚で一つの絵" captions={c} from={2} to={2}>
				<Stage>
					<Cards cards={[{head: '本宮の御朱印', body: '男の神'}, {head: '秋宮の御朱印', body: '女の神のもとへ', tone: 'gold'}]} tone='sea' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="強い冷えこみは？" captions={c} from={3} to={4}>
				<Stage>
					<Figures figs={[{value: '2.5度', label: '2月4日の水温'}, {value: '18センチ', label: '岸に寄せた氷の厚さ', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="八剱神社の判定" captions={c} from={5} to={6}>
				<Photo id="open-yatsurugi" move="left" />
				<Emphasis text={"[八剱神社]の判定"} variant="stamp" />
			</Beat>
			<Beat name="最後に現れたのは" captions={c} from={7} to={8}>
				<Stage>
					<Land sky='morning' clouds={3} mtns={[{y: 520, amp: 150, seed: 'o2', snow: true}]} lake={{top: 560, frozen: true, ridge: 'line', path: 7}} figs={[{kind: 'priest', x: 820, y: 900, s: 0.36}, {kind: 'priest', x: 940, y: 905, s: 0.36}, {kind: 'person', x: 1100, y: 910, s: 0.3}, {kind: 'person', x: 1180, y: 912, s: 0.3}]} move='in' />
				</Stage>
				<Emphasis text={"[最後]に現れたのは"} variant="type" />
			</Beat>
			<Beat name="2026年の明けの海" captions={c} from={9} to={9}>
				<Stage>
					<BigYears value={82} unit='回目' caption='1443年から数えた明けの海' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="最も長い明けの海？" captions={c} from={10} to={12}>
				<Stage>
					<TimeBar stops={[{label: '1507年から', sub: '室町時代の8季連続'}, {label: '2019年〜2026年', sub: '8季連続', accent: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={13} to={15}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 13, 14, fps)} />
			</Beat>
			<Beat name="科学は、どう読み解いたのか" captions={c} from={16}>
				<Stage>
					<IceRidgeRise sky='night' seed='thin' faint />
				</Stage>
				<Emphasis text={"[科学]は、どう読み解いたのか"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
