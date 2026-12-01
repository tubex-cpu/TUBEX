import {Beat} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {BigYears} from '../components/SokushinArt';
import {GodAtLakeshore, GodCrossingIce, PowerContest, PriestAtDawn, Takeminakata} from '../components/SuwaFigures';
import {IceRidgeRise, Land} from '../components/SuwaLand';
import {ChildGod, IconCount} from '../components/SuwaStory';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {introCaptions as c} from '../data/captions';

// Intro（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Intro = () => {
	return (
		<SceneFrame captions={c} voice="Intro" >
			<Beat name="本殿が、ない" captions={c} from={0} to={0}>
				<Photo id="open-honmiya-heihaiden" move="in" />
			</Beat>
			<Beat name="神の体とされたのは？" captions={c} from={1} to={1}>
				<Stage>
					<ChildGod variant='night' />
				</Stage>
			</Beat>
			<Beat name="75頭分の鹿の頭" captions={c} from={2} to={2}>
				<Stage>
					<IconCount n={75} kind='deer' unit='頭分' label='春の祭りに供えられた鹿の頭' />
				</Stage>
			</Beat>
			<Beat name="何が祀られてきたのか" captions={c} from={3} to={3}>
				<Stage>
					<Land sky='morning' clouds={4} mtns={[{y: 560, amp: 180, seed: 'lm'}, {y: 610, amp: 40, seed: 'lm2', n: 26}]} lake={{top: 612}} shrine={{x: 1560, y: 900, s: 0.8}} shore='right' fog birds={6} move='left' />
				</Stage>
				<Emphasis text={"いったい諏訪には\n[何が]祀られてきたのか"} variant="band" />
			</Beat>
			<Beat name="諏訪大社に祀られる神" captions={c} from={4} to={4}>
				<Stage>
					<Takeminakata />
				</Stage>
			</Beat>
			<Beat name="1300年前の古事記" captions={c} from={5} to={5}>
				<Stage>
					<BigYears value={1300} unit='年前' caption='古事記が書かれたのは712年' tone='ink' />
				</Stage>
			</Beat>
			<Beat name="負けて逃げてきた神？" captions={c} from={6} to={6}>
				<Stage>
					<PowerContest />
				</Stage>
				<Emphasis text={"負けて[逃げてきた]神？"} variant="slide" delay={196} />
			</Beat>
			<Beat name="その神が、戦の神に？" captions={c} from={7} to={7}>
				<Photo id="open-shingen-print" move="up" />
			</Beat>
			<Beat name="全国に" captions={c} from={8} to={8}>
				<Stage>
					<Figures figs={[{value: '約1万社', label: '諏訪の神を祀る神社', accent: true}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="同じ国譲りの話なのに" captions={c} from={9} to={9}>
				<Stage>
					<Cards cards={[{head: '古事記', body: '国譲りに\n登場する'}, {head: '日本書紀', body: '名前が\n一度も出てこない？', tone: 'red'}]} tone='night' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="2026年2月4日 立春の朝" captions={c} from={10} to={10}>
				<Stage>
					<Land sky='dawn' sun={[1300, 400]} clouds={3} mtns={[{y: 600, amp: 230, seed: 'yt', snow: true}, {y: 660, amp: 50, seed: 'yt2', n: 30}]} lake={{top: 660, frozen: true}} town={{y: 664, x0: 0, x1: 820, lights: true}} move='in' />
				</Stage>
			</Beat>
			<Beat name="湖のほとりの宮司" captions={c} from={11} to={11}>
				<Stage>
					<PriestAtDawn />
				</Stage>
			</Beat>
			<Beat name="今年も、現れなかった" captions={c} from={12} to={12}>
				<Stage>
					<Land sky='snowy' mtns={[{y: 520, amp: 170, seed: 'aw', snow: true}]} lake={{top: 540, frozen: true, ridge: 'ghost', path: 1}} snow={90} shore='full' move='out' />
				</Stage>
				<Emphasis text={"今年も[御神渡り]は\n現れなかった"} variant="slide" />
			</Beat>
			<Beat name="御神渡り" captions={c} from={13} to={13}>
				<Stage>
					<IceRidgeRise sky='overcast' seed='op' />
				</Stage>
			</Beat>
			<Beat name="湖を渡る神" captions={c} from={14} to={14}>
				<Stage>
					<GodCrossingIce />
				</Stage>
			</Beat>
			<Beat name="室町時代の記録に並んだ" captions={c} from={15} to={15}>
				<Stage>
					<BigYears value={8} unit='季' caption='御神渡りが現れない冬' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="渡れなくなった神とは" captions={c} from={16} to={16}>
				<Stage>
					<GodAtLakeshore />
				</Stage>
				<Emphasis text={"湖を渡れなくなった神は\n[何者]なのか"} variant="type" delay={30} />
			</Beat>
			<Beat name="手がかりは、湖そのものに" captions={c} from={17} to={17}>
				<Stage>
					<Land sky='night' moon={[1500, 180]} stars mtns={[{y: 560, amp: 150, seed: 'nl'}]} lake={{top: 600, frozen: true, ridge: 'crack', path: 2}} town={{y: 602, x0: 200, x1: 1700, lights: true}} move='in' />
				</Stage>
			</Beat>
			<Beat name="室町時代からの記録" captions={c} from={18} to={18}>
				<Stage>
					<TimeBar stops={[{label: '1443年', sub: '書き継がれた記録'}, {label: '580年あまり', sub: '神職たちが残す'}, {label: '2026年', sub: '8季続けて現れず', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="浮かび上がった結果は？" captions={c} from={19} to={19}>
				<Stage>
					<Cards cards={[{head: '統計の手法', body: '海外の\n科学者たちが分析'}, {head: '世界的な科学誌', body: '2016年に\n発表', tone: 'red'}]} tone='night' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="出雲から逃げてきた神は、何者だったのか" captions={c} from={20}>
				<Stage>
					<Land sky='dusk' mtns={[{y: 640, amp: 300, seed: 'yr', snow: true, n: 10}, {y: 820, amp: 80, seed: 'yr2'}]} figs={[{kind: 'deity', x: 960, y: 1010, s: 0.55}]} shore='full' snow={40} move='up' />
				</Stage>
			</Beat>
		</SceneFrame>
	);
};
