import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Figures} from '../components/IzumoKit';
import {Flow} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue24OmiwatariCaptions as c} from '../data/captions';

// 御神渡りは、人の力では説明できない現象？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue24Omiwatari = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue24Omiwatari" label="第24の手がかり" title="御神渡りは、人の力では説明できない現象？">
			<Beat name="冬の諏訪湖に現れる" captions={c} from={0} to={1}>
				<Photo id="c24-omiwatari-2018" move="in" label="冬の諏訪湖に現れる" />
			</Beat>
			<Beat name="汗にぬれた神の馬" captions={c} from={2} to={2}>
				<Photo id="c24-honmiya-building" move="left" label="汗にぬれた神の馬" />
			</Beat>
			<Beat name="八剱神社の判定" captions={c} from={3} to={3}>
				<Stage label="八剱神社の判定">
					<Flow steps={[{head: '現れる', body: '御神渡り'}, {head: '拝観', body: '約60人が\n見て回る'}, {head: '占う', body: '作物の出来と\n世の中の吉凶', hot: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="どうしてできるのか" captions={c} from={4} to={5}>
				<Photo id="c24-ice-ridge-1" move="out" label="どうしてできるのか" />
			</Beat>
			<Beat name="氷の道ができる仕組み" captions={c} from={6} to={8}>
				<Stage label="氷の道ができる仕組み">
					<Flow steps={[{head: '夜', body: '冷えこみ\n氷が縮んで割れる'}, {head: '割れ目', body: '水が上がり\n薄く凍る'}, {head: '昼', body: '氷がふくらみ\nせり上がる', hot: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="現れた時刻" captions={c} from={9} to={9}>
				<Stage label="現れた時刻">
					<Figures figs={[{value: '7割近く', label: '明け方から朝'}, {value: '3.6%', label: '昼間', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="北海道の湖でも" captions={c} from={10} to={10}>
				<Photo id="c24-kussharo" move="right" label="北海道の湖でも" />
			</Beat>
			<Beat name="本州では？" captions={c} from={11} to={11}>
				<Photo id="c24-mashu-winter" move="up" label="本州では？" />
			</Beat>
			<Beat name="凍った湖の上で" captions={c} from={12} to={12}>
				<Photo id="c25-lake-1955" move="in" label="凍った湖の上で" />
			</Beat>
			<Beat name="判決" captions={c} from={13} to={15}>
				<GavelVerdict verdict="wrong" strikeAt={captionFrame(c, 13, 14, fps)} />
			</Beat>
			<Beat name="記録は、いつから？" captions={c} from={16}>
				<Photo id="c25-omiwatari-2008" move="left" label="記録は、いつから？" />
			</Beat>
		</SceneFrame>
	);
};
