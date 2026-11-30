import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {TimeBar} from '../components/IzumoKit';
import {Scroll} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue22TruckCaptions as c} from '../data/captions';

// 前回の御柱祭では、御柱を人が曳かなかった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue22Truck = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue22Truck" label="第22の手がかり" title="前回の御柱祭では、御柱を人が曳かなかった？">
			<Beat name="2022年 感染が広がるさなか" captions={c} from={0} to={0}>
				<Photo id="c22-logs-2021" move="in" label="2022年 感染が広がるさなか" />
			</Beat>
			<Beat name="苦しい決断" captions={c} from={1} to={1}>
				<Stage label="苦しい決断">
					<Scroll text={'人が\n御柱を曳かず\n車で運ぶ'} source='上社・下社の大総代の発表（2022年2月）' />
				</Stage>
			</Beat>
			<Beat name="史上初めての運び方" captions={c} from={2} to={3}>
				<Photo id="c22-honmiya-ichi-log" move="left" label="史上初めての運び方" />
			</Beat>
			<Beat name="宮川の橋の上で" captions={c} from={4} to={4}>
				<Photo id="c22-miyagawa-bridge" move="out" label="宮川の橋の上で" />
			</Beat>
			<Beat name="クレーン2台" captions={c} from={5} to={5}>
				<Photo id="c22-miyagawa-river" move="right" label="クレーン2台" />
			</Beat>
			<Beat name="2022年の御柱祭" captions={c} from={6} to={7}>
				<Stage label="2022年の御柱祭">
					<TimeBar stops={[{label: '4月', sub: '山出し 車で運ぶ'}, {label: '5月', sub: '里曳き 人の手で', accent: true}, {label: '8月', sub: '祭りの終わりを報告'}]} tone='ink' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={8} to={10}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 8, 9, fps)} />
			</Beat>
			<Beat name="これまでにない動き" captions={c} from={11}>
				<Photo id="c23-yatsugatake-forest" move="up" label="これまでにない動き" />
			</Beat>
		</SceneFrame>
	);
};
