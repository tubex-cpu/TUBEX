import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {Scroll} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue2ShokiCaptions as c} from '../data/captions';

// 日本書紀にも、建御名方神の国譲りが書かれている？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue2Shoki = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue2Shoki" label="第2の手がかり" title="日本書紀にも、建御名方神の国譲りが書かれている？">
			<Beat name="720年 日本書紀" captions={c} from={0} to={0}>
				<Photo id="c02-shoki-1286" move="in" />
			</Beat>
			<Beat name="少し違う中身" captions={c} from={1} to={1}>
				<Photo id="c02-shoki-tanaka" move="left" />
				<Emphasis text={"少し違う[中身]"} variant="slide" />
			</Beat>
			<Beat name="経津主神" captions={c} from={2} to={2}>
				<Photo id="c02-katori-honden" move="out" />
			</Beat>
			<Beat name="武甕槌神" captions={c} from={3} to={3}>
				<Photo id="c02-kashima-honden" move="right" />
				<Emphasis text={"[武甕槌神]"} variant="band" />
			</Beat>
			<Beat name="建御名方神は？" captions={c} from={4} to={5}>
				<Stage>
					<Cards cards={[{head: '古事記', body: '建御名方神\n力くらべ・諏訪へ'}, {head: '日本書紀 本文', body: '？', tone: 'red'}]} tone='ink' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="諏訪は、まったく出てこない？" captions={c} from={6} to={6}>
				<Photo id="c02-kashima-lake-torii" move="up" />
				<Emphasis text={"[諏訪]は、まったく出てこない？"} variant="stamp" />
			</Beat>
			<Beat name="691年の記事" captions={c} from={7} to={8}>
				<Stage>
					<Scroll text={'信濃の\n須波の神を\n祀らせる'} source='日本書紀 持統天皇5年（691年）' />
				</Stage>
			</Beat>
			<Beat name="もとからいた神？" captions={c} from={9} to={9}>
				<Stage>
					<Land sky='snowy' mtns={[{y: 520, amp: 140, seed: 'ke', snow: true}, {y: 700, amp: 120, seed: 'ke2', snow: true}]} forest={{y: 960, n: 30, size: 200}} figs={[{kind: 'deity', x: 1300, y: 990, s: 0.42}]} fog snow={70} move='left' />
				</Stage>
				<Emphasis text={"[もとからいた]神？"} variant="type" />
			</Beat>
			<Beat name="判決" captions={c} from={10} to={12}>
				<GavelVerdict verdict="wrong" strikeAt={captionFrame(c, 10, 11, fps)} />
			</Beat>
			<Beat name="なぜ、古事記にだけ？" captions={c} from={13}>
				<Photo id="spare-kashima-romon" move="left" />
				<Emphasis text={"[なぜ]、古事記にだけ？"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
