import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {TimeBar} from '../components/IzumoKit';
import {Scroll} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue22TruckCaptions as c} from '../data/captions';

// 前回の御柱祭では、御柱を人が曳かなかった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue22Truck = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue22Truck" label="第22の手がかり" title="前回の御柱祭では、御柱を人が曳かなかった？">
			<Beat name="2022年 感染が広がるさなか" captions={c} from={0} to={0}>
				<Photo id="c22-logs-2021" move="in" />
			</Beat>
			<Beat name="苦しい決断" captions={c} from={1} to={1}>
				<Stage>
					<Scroll text={'人が\n御柱を曳かず\n車で運ぶ'} source='上社・下社の大総代の発表（2022年2月）' />
				</Stage>
			</Beat>
			<Beat name="史上初めての運び方" captions={c} from={2} to={3}>
				<Photo id="c22-honmiya-ichi-log" move="left" />
				<Emphasis text={"[史上初めて]の運び方"} variant="stamp" />
			</Beat>
			<Beat name="宮川の橋の上で" captions={c} from={4} to={4}>
				<Stage>
					<Land sky='overcast' mtns={[{y: 520, amp: 140, seed: 'mb'}]} river bridge truck={{y: 640}} rain move='left' />
				</Stage>
				<Emphasis text={"[宮川]の橋の上で"} variant="type" />
			</Beat>
			<Beat name="クレーン2台" captions={c} from={5} to={5}>
				<Stage>
					<Land sky='morning' mtns={[{y: 540, amp: 160, seed: 'mrv'}]} forest={{y: 900, n: 20, size: 200}} cranes={2} shore='full' move='out' />
				</Stage>
			</Beat>
			<Beat name="2022年の御柱祭" captions={c} from={6} to={7}>
				<Stage>
					<TimeBar stops={[{label: '4月', sub: '山出し 車で運ぶ'}, {label: '5月', sub: '里曳き 人の手で', accent: true}, {label: '8月', sub: '祭りの終わりを報告'}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={8} to={10}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 8, 9, fps)} />
			</Beat>
			<Beat name="これまでにない動き" captions={c} from={11}>
				<Stage>
					<Land sky='morning' clouds={2} mtns={[{y: 440, amp: 160, seed: 'yf', snow: true}]} forest={{y: 1080, n: 34, size: 520}} fog birds={4} move='up' />
				</Stage>
				<Emphasis text={"これまでにない[動き]"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
