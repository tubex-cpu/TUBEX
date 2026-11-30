import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {BigYears, Flow} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue10MoriyakeCaptions as c} from '../data/captions';

// 負けた洩矢の神の子孫が、いまも続いている？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue10Moriyake = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue10Moriyake" label="第10の手がかり" title="負けた洩矢の神の子孫が、いまも続いている？">
			<Beat name="守矢家" captions={c} from={0} to={1}>
				<Photo id="c10-moriya-museum-2" move="in" label="守矢家" />
			</Beat>
			<Beat name="上社の神職" captions={c} from={2} to={3}>
				<Stage label="上社の神職">
					<Flow steps={[{head: '中世'}, {head: '神長官', body: '神を降ろす役目', hot: true}, {head: '明治5年'}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="続く家" captions={c} from={4} to={4}>
				<Stage label="続く家">
					<BigYears value={78} unit='代' caption='守矢家の当代（2011年の論文）' tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="神長官守矢史料館" captions={c} from={5} to={6}>
				<Stage label="神長官守矢史料館">
					<Cards cards={[{head: '1991年', body: '史料館が開館'}, {head: '設計', body: '藤森照信氏'}, {head: '屋根', body: 'イチイの柱\n鉄平石', tone: 'gold'}]} tone='moss' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="鉄鐸" captions={c} from={7} to={7}>
				<Photo id="c10-sanagi-bells" move="left" label="鉄鐸" />
			</Beat>
			<Beat name="1618点の古文書" captions={c} from={8} to={9}>
				<Photo id="c10-shingen-letter" move="out" label="1618点の古文書" />
			</Beat>
			<Beat name="判決" captions={c} from={10} to={12}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 10, 11, fps)} />
			</Beat>
			<Beat name="まつってきた神は？" captions={c} from={13}>
				<Photo id="c12-kirigamine-clouds" move="right" label="まつってきた神は？" />
			</Beat>
		</SceneFrame>
	);
};
