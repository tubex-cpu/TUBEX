import {Beat} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {BigYears} from '../components/SokushinArt';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {introCaptions as c} from '../data/captions';

// Intro（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Intro = () => {
	return (
		<SceneFrame captions={c} voice="Intro" >
			<Beat name="2026年2月4日 立春の朝" captions={c} from={0} to={0}>
				<Photo id="open-sunrise-yatsugatake" move="in" label="2026年2月4日 立春の朝" />
			</Beat>
			<Beat name="長野県 諏訪湖" captions={c} from={1} to={1}>
				<Photo id="open-frozen-lake" move="left" label="長野県 諏訪湖" />
			</Beat>
			<Beat name="今年も、現れなかった" captions={c} from={2} to={2}>
				<Photo id="open-aerial-winter" move="out" label="今年も、現れなかった" />
			</Beat>
			<Beat name="御神渡り" captions={c} from={3} to={3}>
				<Photo id="open-omiwatari-03" move="right" label="御神渡り" />
			</Beat>
			<Beat name="湖を渡る神" captions={c} from={4} to={4}>
				<Stage label="湖を渡る神" labelBottom>
					<ReliefMap view='suwa' zoom={1.05} pins={[{at: P.honmiya, name: '上社', sub: '男の神', big: true, t: 6}, {at: P.akimiya, name: '下社', sub: '女の神', big: true, t: 30}]} lines={[{pts: [P.honmiya, P.akimiya], t: 50, len: 60, color: '#bfe8ff', dash: true, arrow: true, bend: 0.12, label: '神の通い路'}]} />
				</Stage>
			</Beat>
			<Beat name="室町時代の記録に並んだ" captions={c} from={5} to={5}>
				<Stage label="室町時代の記録に並んだ">
					<BigYears value={8} unit='季' caption='御神渡りが現れない冬' tone='sea' />
				</Stage>
			</Beat>
			<Beat name="渡れなくなった神とは" captions={c} from={6} to={6}>
				<Photo id="spare-kamisuwa-lakeside" move="up" label="渡れなくなった神とは" />
			</Beat>
			<Beat name="諏訪大社に祀られる神" captions={c} from={7} to={7}>
				<Photo id="spare-nunobashi" move="in" label="諏訪大社に祀られる神" />
			</Beat>
			<Beat name="1300年前の古事記" captions={c} from={8} to={8}>
				<Photo id="open-kojiki" move="left" label="1300年前の古事記" />
			</Beat>
			<Beat name="負けて逃げてきた神？" captions={c} from={9} to={9}>
				<Stage label="負けて逃げてきた神？">
					<Cards cards={[{head: '出雲の国譲り', body: '力くらべに\n投げ飛ばされる'}, {head: '諏訪の湖', body: '追いつめられ\n命ごい', tone: 'red'}]} tone='ink' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="その神が、戦の神に？" captions={c} from={10} to={10}>
				<Photo id="open-shingen-print" move="out" label="その神が、戦の神に？" />
			</Beat>
			<Beat name="全国に" captions={c} from={11} to={11}>
				<Stage label="全国に">
					<Figures figs={[{value: '約1万社', label: '諏訪の神を祀る神社', accent: true}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="同じ国譲りの話なのに" captions={c} from={12} to={12}>
				<Stage label="同じ国譲りの話なのに">
					<Cards cards={[{head: '古事記', body: '国譲りに\n登場する'}, {head: '日本書紀', body: '名前が\n一度も出てこない？', tone: 'red'}]} tone='night' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="本殿が、ない" captions={c} from={13} to={13}>
				<Photo id="open-honmiya-heihaiden" move="right" label="本殿が、ない" />
			</Beat>
			<Beat name="神の体とされたのは？" captions={c} from={14} to={14}>
				<Photo id="spare-nunobashi-inside" move="up" label="神の体とされたのは？" />
			</Beat>
			<Beat name="75頭分の鹿の頭" captions={c} from={15} to={15}>
				<Photo id="open-sika-deer" move="in" label="75頭分の鹿の頭" />
			</Beat>
			<Beat name="何が祀られてきたのか" captions={c} from={16} to={16}>
				<Photo id="spare-lake-morning" move="left" label="何が祀られてきたのか" />
			</Beat>
			<Beat name="手がかりは、湖そのものに" captions={c} from={17} to={17}>
				<Photo id="end-night-lake" move="out" label="手がかりは、湖そのものに" />
			</Beat>
			<Beat name="室町時代からの記録" captions={c} from={18} to={18}>
				<Stage label="室町時代からの記録">
					<TimeBar stops={[{label: '1443年', sub: '書き継がれた記録'}, {label: '580年あまり', sub: '神職たちが残す'}, {label: '2026年', sub: '8季続けて現れず', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="浮かび上がった結果は？" captions={c} from={19} to={19}>
				<Stage label="浮かび上がった結果は？">
					<Cards cards={[{head: '統計の手法', body: '海外の\n科学者たちが分析'}, {head: '世界的な科学誌', body: '2016年に\n発表', tone: 'red'}]} tone='night' size={48} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="出雲から逃げてきた神は、何者だったのか" captions={c} from={20}>
				<Photo id="spare-yatsugatake-ridge" move="right" label="出雲から逃げてきた神は、何者だったのか" />
			</Beat>
		</SceneFrame>
	);
};
