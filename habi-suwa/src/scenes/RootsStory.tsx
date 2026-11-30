import {Beat} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards} from '../components/IzumoKit';
import {MixStream} from '../components/JomonArt';
import {BigYears, Flow} from '../components/SokushinArt';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {rootsStoryCaptions as c} from '../data/captions';

// 本当の物語（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const RootsStory = () => {
	return (
		<SceneFrame captions={c} voice="RootsStory" >
			<Beat name="本当の物語" captions={c} from={0} to={0}>
				<Photo id="end-kirigamine-autumn" move="in" label="本当の物語" />
			</Beat>
			<Beat name="大地が裂けてできた湖" captions={c} from={1} to={1}>
				<Photo id="end-yatsugatake-sunrise" move="left" label="大地が裂けてできた湖" />
			</Beat>
			<Beat name="石や木に降りる神" captions={c} from={2} to={2}>
				<Photo id="spare-mask-goddess" move="out" label="石や木に降りる神" />
			</Beat>
			<Beat name="逃げ込んだ場所として" captions={c} from={3} to={3}>
				<Photo id="end-yatsugatake-winter" move="right" label="逃げ込んだ場所として" />
			</Beat>
			<Beat name="体のない神" captions={c} from={4} to={5}>
				<Photo id="end-lake-dusk-ryokan" move="up" label="体のない神" />
			</Beat>
			<Beat name="狩りの恵み" captions={c} from={6} to={6}>
				<Stage label="狩りの恵み">
					<Cards cards={[{head: '春の祭り', body: '鹿の頭を並べる'}, {head: '肉食が罪の時代', body: '鹿を食べることを\n許す', tone: 'gold'}]} tone='ember' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="頼朝、信玄、家康" captions={c} from={7} to={7}>
				<Photo id="c17-ieyasu" move="in" label="頼朝、信玄、家康" />
			</Beat>
			<Beat name="広がった神" captions={c} from={8} to={8}>
				<Stage label="広がった神">
					<Flow steps={[{head: '武将たち', body: '分霊を領地へ'}, {head: '神人たち', body: '物語を語り歩く'}, {head: '全国の神社へ', hot: true}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="何者だったのか" captions={c} from={9} to={10}>
				<Photo id="end-akimiya-torii" move="left" label="何者だったのか" />
			</Beat>
			<Beat name="いくつもの神の姿" captions={c} from={11} to={11}>
				<Stage label="いくつもの神の姿">
					<MixStream a='外から来た神' b='もとからいた神' out='諏訪の神' tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="冬ごとに湖を渡った神" captions={c} from={12} to={12}>
				<Stage label="冬ごとに湖を渡った神">
					<BigYears value={580} unit='年あまり' caption='人々が書き残した神の道' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="神を見つめ続けた記録" captions={c} from={13}>
				<Photo id="spare-ice-ridges-3" move="out" label="神を見つめ続けた記録" />
			</Beat>
		</SceneFrame>
	);
};
