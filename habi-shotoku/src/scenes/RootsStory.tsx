import {Beat} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {MixStream} from '../components/JomonArt';
import {BigYears, Flow} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {BellsDescend} from '../components/SuwaStory';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {rootsStoryCaptions as c} from '../data/captions';

// 本当の物語（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const RootsStory = () => {
	return (
		<SceneFrame captions={c} voice="RootsStory" >
			<Beat name="本当の物語" captions={c} from={0} to={0}>
				<Stage>
					<Land sky='autumn' clouds={4} mtns={[{y: 520, amp: 160, seed: 'ka'}, {y: 700, amp: 90, seed: 'ka2', color: '#9a6a3a'}]} fields birds={5} move='in' />
				</Stage>
			</Beat>
			<Beat name="大地が裂けてできた湖" captions={c} from={1} to={1}>
				<Stage>
					<Land sky='dawn' sun={[1500, 360]} mtns={[{y: 580, amp: 240, seed: 'ys', snow: true}]} lake={{top: 640}} forest={{y: 1000, n: 14, size: 260, x0: 1100, x1: 2020}} figs={[{kind: 'person', x: 400, y: 1010, s: 0.4}, {kind: 'person', x: 520, y: 1015, s: 0.36}, {kind: 'child', x: 610, y: 1015, s: 0.4}]} shore='left' move='left' />
				</Stage>
				<Emphasis text={"[大地]が裂けてできた湖"} variant="stamp" />
			</Beat>
			<Beat name="石や木に降りる神" captions={c} from={2} to={2}>
				<Stage>
					<BellsDescend />
				</Stage>
			</Beat>
			<Beat name="逃げ込んだ場所として" captions={c} from={3} to={3}>
				<Stage>
					<Land sky='snowy' mtns={[{y: 520, amp: 260, seed: 'yw', snow: true, n: 9}, {y: 760, amp: 80, seed: 'yw2', snow: true}]} figs={[{kind: 'walker', x: 300, y: 1000, s: 0.5, walk: 600}]} snow={120} shore='full' move='right' />
				</Stage>
				<Emphasis text={"[逃げ込んだ]場所として"} variant="type" />
			</Beat>
			<Beat name="体のない神" captions={c} from={4} to={5}>
				<Stage>
					<Land sky='dusk' mtns={[{y: 560, amp: 160, seed: 'lr'}]} forest={{y: 900, n: 20, size: 260}} pillars={[[400, 1000, 380], [1520, 1000, 380]]} shrine={{x: 960, y: 980, s: 0.7}} figs={[{kind: 'child', x: 830, y: 1040, s: 0.45}, {kind: 'priest', x: 1100, y: 1040, s: 0.45}]} move='in' />
				</Stage>
			</Beat>
			<Beat name="狩りの恵み" captions={c} from={6} to={6}>
				<Stage>
					<Cards cards={[{head: '春の祭り', body: '鹿の頭を並べる'}, {head: '肉食が罪の時代', body: '鹿を食べることを\n許す', tone: 'gold'}]} tone='ember' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="頼朝、信玄、家康" captions={c} from={7} to={7}>
				<Photo id="c17-ieyasu" move="in" />
			</Beat>
			<Beat name="広がった神" captions={c} from={8} to={8}>
				<Stage>
					<Flow steps={[{head: '武将たち', body: '分霊を領地へ'}, {head: '神人たち', body: '物語を語り歩く'}, {head: '全国の神社へ', hot: true}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="何者だったのか" captions={c} from={9} to={10}>
				<Photo id="end-akimiya-torii" move="left" />
				<Emphasis text={"[何者]だったのか"} variant="slide" />
			</Beat>
			<Beat name="いくつもの神の姿" captions={c} from={11} to={11}>
				<Stage>
					<MixStream a='外から来た神' b='もとからいた神' out='諏訪の神' tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="冬ごとに湖を渡った神" captions={c} from={12} to={12}>
				<Stage>
					<BigYears value={580} unit='年あまり' caption='人々が書き残した神の道' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="神を見つめ続けた記録" captions={c} from={13}>
				<Stage>
					<Land sky='night' stars moon={[1600, 200]} mtns={[{y: 600, amp: 120, seed: 'ir3'}]} lake={{top: 640, ridge: 'ghost', path: 8}} town={{y: 642, x0: 100, x1: 1400, lights: true}} move='out' />
				</Stage>
				<Emphasis text={"神を見つめ続けた[記録]"} variant="band" />
			</Beat>
		</SceneFrame>
	);
};
