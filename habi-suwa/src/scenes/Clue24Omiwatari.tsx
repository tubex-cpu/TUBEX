import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Figures} from '../components/IzumoKit';
import {Flow} from '../components/SokushinArt';
import {IceRidgeRise, Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue24OmiwatariCaptions as c} from '../data/captions';

// 御神渡りは、人の力では説明できない現象？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue24Omiwatari = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue24Omiwatari" label="第24の手がかり" title="御神渡りは、人の力では説明できない現象？">
			<Beat name="冬の諏訪湖に現れる" captions={c} from={0} to={1}>
				<Stage>
					<IceRidgeRise sky='day' seed='b18' />
				</Stage>
			</Beat>
			<Beat name="汗にぬれた神の馬" captions={c} from={2} to={2}>
				<Photo id="c24-honmiya-building" move="left" />
				<Emphasis text={"汗にぬれた[神の馬]"} variant="band" />
			</Beat>
			<Beat name="八剱神社の判定" captions={c} from={3} to={3}>
				<Stage>
					<Flow steps={[{head: '現れる', body: '御神渡り'}, {head: '拝観', body: '約60人が\n見て回る'}, {head: '占う', body: '作物の出来と\n世の中の吉凶', hot: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="どうしてできるのか" captions={c} from={4} to={5}>
				<Stage>
					<IceRidgeRise sky='dawn' seed='how' />
				</Stage>
				<Emphasis text={"[どうして]できるのか"} variant="stamp" />
			</Beat>
			<Beat name="氷の道ができる仕組み" captions={c} from={6} to={8}>
				<Stage>
					<Flow steps={[{head: '夜', body: '冷えこみ\n氷が縮んで割れる'}, {head: '割れ目', body: '水が上がり\n薄く凍る'}, {head: '昼', body: '氷がふくらみ\nせり上がる', hot: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="現れた時刻" captions={c} from={9} to={9}>
				<Stage>
					<Figures figs={[{value: '7割近く', label: '明け方から朝'}, {value: '3.6%', label: '昼間', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="北海道の湖でも" captions={c} from={10} to={10}>
				<Stage>
					<Land sky='snowy' mtns={[{y: 540, amp: 150, seed: 'ku', snow: true}]} lake={{top: 600, frozen: true, ridge: 'line', path: 4}} forest={{y: 610, n: 40, size: 90, color: '#3a4656'}} snow={50} caption='北海道・屈斜路湖' move='in' />
				</Stage>
				<Emphasis text={"[北海道]の湖でも"} variant="type" />
			</Beat>
			<Beat name="本州では？" captions={c} from={11} to={11}>
				<Stage>
					<Land sky='day' mtns={[{y: 420, amp: 100, seed: 'ma', snow: true}, {y: 620, amp: 160, seed: 'ma2', snow: true, n: 8}]} lake={{top: 700}} snow={30} caption='北海道・摩周湖' move='left' />
				</Stage>
			</Beat>
			<Beat name="凍った湖の上で" captions={c} from={12} to={12}>
				<Photo id="c25-lake-1955" move="in" />
			</Beat>
			<Beat name="判決" captions={c} from={13} to={15}>
				<GavelVerdict verdict="wrong" strikeAt={captionFrame(c, 13, 14, fps)} />
			</Beat>
			<Beat name="記録は、いつから？" captions={c} from={16}>
				<Stage>
					<Land sky='dusk' mtns={[{y: 560, amp: 160, seed: 'o8'}]} lake={{top: 600, frozen: true, ridge: 'grow', path: 5}} figs={[{kind: 'priest', x: 300, y: 1000, s: 0.5}]} move='right' />
				</Stage>
				<Emphasis text={"記録は、[いつ]から？"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
