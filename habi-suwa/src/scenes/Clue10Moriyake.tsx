import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures} from '../components/IzumoKit';
import {BigYears, Flow} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {MoreyaServes} from '../components/SuwaStory';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue10MoriyakeCaptions as c} from '../data/captions';

// 負けた洩矢の神の子孫が、いまも続いている？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue10Moriyake = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue10Moriyake" label="第10の手がかり" title="負けた洩矢の神の子孫が、いまも続いている？">
			<Beat name="守矢家" captions={c} from={0} to={1}>
				<Stage>
					<MoreyaServes />
				</Stage>
			</Beat>
			<Beat name="上社の神職" captions={c} from={2} to={3}>
				<Stage>
					<Flow steps={[{head: '中世'}, {head: '神長官', body: '神を降ろす役目', hot: true}, {head: '明治5年'}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="続く家" captions={c} from={4} to={4}>
				<Stage>
					<BigYears value={78} unit='代' caption='守矢家の当代（2011年の論文）' tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="神長官守矢史料館" captions={c} from={5} to={6}>
				<Stage>
					<Cards cards={[{head: '1991年', body: '史料館が開館'}, {head: '設計', body: '藤森照信氏'}, {head: '屋根', body: 'イチイの柱\n鉄平石', tone: 'gold'}]} tone='moss' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="鉄鐸" captions={c} from={7} to={7}>
				<Photo id="c10-sanagi-bells" move="left" />
				<Emphasis text={"[鉄鐸]"} variant="type" />
			</Beat>
			<Beat name="1618点の古文書" captions={c} from={8} to={9}>
				<Stage>
					<Figures figs={[{value: '1618点', label: '守矢家に伝わる古文書'}, {value: '155点', label: '長野県の宝', accent: true}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={10} to={12}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 10, 11, fps)} />
			</Beat>
			<Beat name="まつってきた神は？" captions={c} from={13}>
				<Stage>
					<Land sky='dawn' sun={[700, 340]} clouds={7} mtns={[{y: 470, amp: 120, seed: 'kc', snow: true}, {y: 900, amp: 90, seed: 'kc2'}]} fog forest={{y: 1050, n: 18, size: 220}} move='left' />
				</Stage>
				<Emphasis text={"まつってきた[神]は？"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
