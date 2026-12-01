import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue21OnbashiraCaptions as c} from '../data/captions';

// 御柱祭は、7年に一度？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue21Onbashira = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue21Onbashira" label="第21の手がかり" title="御柱祭は、7年に一度？">
			<Beat name="式年造営御柱大祭" captions={c} from={0} to={1}>
				<Photo id="c21-kiotoshi" move="in" />
			</Beat>
			<Beat name="人の力だけで" captions={c} from={2} to={2}>
				<Stage>
					<Figures figs={[{value: '16本', label: 'モミの大木'}, {value: '4本ずつ', label: '四つの宮の四隅に', accent: true}]} tone='moss' />
				</Stage>
			</Beat>
			<Beat name="大きな御柱" captions={c} from={3} to={3}>
				<Stage>
					<Cards cards={[{head: '長さ', body: '17メートル近く'}, {head: '重さ', body: '約13トン'}, {head: '曳く人', body: '1本に\n1000〜2000人', tone: 'red'}]} tone='moss' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="木落し、川越し、建御柱" captions={c} from={4} to={4}>
				<Photo id="c21-kawagoshi" move="left" />
				<Emphasis text={"木落し、川越し、[建御柱]"} variant="band" />
			</Beat>
			<Beat name="20万人の氏子" captions={c} from={5} to={5}>
				<Photo id="c21-kiotoshi-crowd" move="out" />
			</Beat>
			<Beat name="山から里へ" captions={c} from={6} to={6}>
				<Stage>
					<ReliefMap view='suwa' zoom={1.02} pins={[{at: P.okoya, name: '上社の山', sub: '八ヶ岳のふもと', t: 4}, {at: P.honmiya, name: '上社', t: 14, dx: -70}, {at: P.kirigamineForest, name: '下社の山', sub: '霧ヶ峰につづく国有林', t: 24}, {at: P.akimiya, name: '下社', t: 34, dx: -70}]} lines={[{pts: [P.okoya, P.honmiya], t: 44, len: 40, color: '#ffd27a', arrow: true, bend: -0.1, label: '約25キロ'}, {pts: [P.kirigamineForest, P.akimiya], t: 60, len: 40, color: '#bfe8ff', arrow: true, bend: 0.1, label: '約20キロ'}]} />
				</Stage>
			</Beat>
			<Beat name="冠落し" captions={c} from={7} to={7}>
				<Photo id="c21-tate-onbashira" move="right" />
				<Emphasis text={"[冠落し]"} variant="stamp" />
			</Beat>
			<Beat name="寅の年と申の年" captions={c} from={8} to={8}>
				<Photo id="c21-honmiya-ichi" move="up" />
				<Emphasis text={"[寅]の年と申の年"} variant="type" />
			</Beat>
			<Beat name="何年も前から" captions={c} from={9} to={9}>
				<Photo id="c21-yamadashi-riders" move="in" />
			</Beat>
			<Beat name="祭りの始まり" captions={c} from={10} to={11}>
				<Stage>
					<TimeBar stops={[{label: '804年', sub: '信濃の国をあげて'}, {label: '坂上田村麻呂', sub: '言い伝え'}, {label: 'さらに古い？', accent: true}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="7年に一度？" captions={c} from={12} to={14}>
				<Stage>
					<Cards cards={[{head: 'よく言われる', body: '7年に一度'}, {head: '寅と申の年', body: '七年目ごと'}, {head: '実際の間隔は', body: '？', tone: 'red'}]} tone='ink' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={15} to={17}>
				<GavelVerdict verdict="half" strikeAt={captionFrame(c, 15, 16, fps)} />
			</Beat>
			<Beat name="前回、何が起きたのか" captions={c} from={18}>
				<Photo id="c21-yamadashi-crowd" move="left" />
				<Emphasis text={"前回、[何]が起きたのか"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
