import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {BigYears} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue26AkenoumiCaptions as c} from '../data/captions';

// 2026年、御神渡りは8季続けて現れなかった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue26Akenoumi = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue26Akenoumi" label="第26の手がかり" title="2026年、御神渡りは8季続けて現れなかった？">
			<Beat name="2026年1月5日 小寒" captions={c} from={0} to={0}>
				<Photo id="c26-sunset" move="in" label="2026年1月5日 小寒" />
			</Beat>
			<Beat name="2026年の冬" captions={c} from={1} to={1}>
				<Stage label="2026年の冬">
					<TimeBar stops={[{label: '1月5日', sub: '観察を始める'}, {label: '1月26日', sub: '3季ぶりに一面に凍る'}, {label: '2月4日', sub: '判定の朝', accent: true}, {label: '2月12日', sub: '注進状に記す'}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="2枚で一つの絵" captions={c} from={2} to={2}>
				<Stage label="2枚で一つの絵">
					<Cards cards={[{head: '本宮の御朱印', body: '男の神'}, {head: '秋宮の御朱印', body: '女の神のもとへ', tone: 'gold'}]} tone='sea' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="強い冷えこみは？" captions={c} from={3} to={4}>
				<Stage label="強い冷えこみは？">
					<Figures figs={[{value: '2.5度', label: '2月4日の水温'}, {value: '18センチ', label: '岸に寄せた氷の厚さ', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="八剱神社の判定" captions={c} from={5} to={6}>
				<Photo id="open-yatsurugi" move="left" label="八剱神社の判定" />
			</Beat>
			<Beat name="最後に現れたのは" captions={c} from={7} to={8}>
				<Photo id="c26-omiwatari-02" move="out" label="最後に現れたのは" />
			</Beat>
			<Beat name="2026年の明けの海" captions={c} from={9} to={9}>
				<Stage label="2026年の明けの海">
					<BigYears value={82} unit='回目' caption='1443年から数えた明けの海' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="最も長い明けの海？" captions={c} from={10} to={12}>
				<Stage label="最も長い明けの海？">
					<TimeBar stops={[{label: '1507年から', sub: '室町時代の8季連続'}, {label: '2019年〜2026年', sub: '8季連続', accent: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={13} to={15}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 13, 14, fps)} />
			</Beat>
			<Beat name="科学は、どう読み解いたのか" captions={c} from={16}>
				<Photo id="c27-thin-ice" move="right" label="科学は、どう読み解いたのか" />
			</Beat>
		</SceneFrame>
	);
};
