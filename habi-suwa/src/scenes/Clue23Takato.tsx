import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, Figures, TimeBar} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {BigYears, Flow} from '../components/SokushinArt';
import {Land} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue23TakatoCaptions as c} from '../data/captions';

// 次の御柱は、初めて個人の森から切り出される？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue23Takato = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue23Takato" label="第23の手がかり" title="次の御柱は、初めて個人の森から切り出される？">
			<Beat name="次の御柱祭" captions={c} from={0} to={0}>
				<Stage>
					<TimeBar stops={[{label: '2027年5月', sub: '本見立て・伐採'}, {label: '2028年4月1日', sub: '上社の山出し', accent: true}, {label: '4月8日', sub: '下社の山出し'}]} tone='moss' />
				</Stage>
			</Beat>
			<Beat name="どこから切り出す？" captions={c} from={1} to={3}>
				<Stage>
					<ReliefMap view='chubu' zoom={2.3} focus={[138.12, 35.93]} pins={[{at: P.suwaLake, name: '諏訪湖', t: 4, dx: -110}, {at: P.okoya, name: '御小屋山', sub: '神社の山', t: 16, dx: 130}, {at: P.takato, name: '伊那市高遠町', sub: '2028年の上社の御柱', big: true, t: 40, dy: 80}]} />
				</Stage>
			</Beat>
			<Beat name="記録が残る明治以降で初めて" captions={c} from={4} to={4}>
				<Stage>
					<Land sky='autumn' mtns={[{y: 560, amp: 200, seed: 'tt'}]} forest={{y: 820, n: 24, size: 180, color: '#7a4a2a'}} town={{y: 980, x0: 200, x1: 1700}} shore='full' move='left' />
				</Stage>
				<Emphasis text={"記録が残る[明治以降]で初めて"} variant="band" />
			</Beat>
			<Beat name="伊那市からは初めて" captions={c} from={5} to={5}>
				<Stage>
					<Land sky='dusk' mtns={[{y: 520, amp: 220, seed: 'tv', snow: true}, {y: 760, amp: 120, seed: 'tv2'}]} river town={{y: 860, x0: 500, x1: 1500, lights: true}} move='right' />
				</Stage>
			</Beat>
			<Beat name="御小屋山を休ませる" captions={c} from={6} to={6}>
				<Photo id="c23-sika-fawn" move="out" />
				<Emphasis text={"[御小屋山]を休ませる"} variant="stamp" />
			</Beat>
			<Beat name="鹿と森" captions={c} from={7} to={7}>
				<Stage>
					<Cards cards={[{head: 'かつて', body: '神に捧げられた鹿'}, {head: 'いま', body: '神の柱を育てる森を\n傷つける鹿', tone: 'red'}]} tone='moss' size={46} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="モミの若木10本" captions={c} from={8} to={8}>
				<Photo id="c23-momi-shrine" move="right" />
				<Emphasis text={"モミの若木[10本]"} variant="type" />
			</Beat>
			<Beat name="2026年5月18日" captions={c} from={9} to={10}>
				<Stage>
					<Figures figs={[{value: '約120人', label: '仮見立てに集まった氏子'}, {value: '8本', label: '候補のモミ', accent: true}]} tone='moss' />
				</Stage>
			</Beat>
			<Beat name="下社の本見立て" captions={c} from={11} to={11}>
				<Stage>
					<Figures figs={[{value: '3メートル15センチ', label: '最も太い木の幹回り'}, {value: '約22メートル', label: '高さ', accent: true}]} tone='night' />
				</Stage>
			</Beat>
			<Beat name="人の力で" captions={c} from={12} to={13}>
				<Stage>
					<Flow steps={[{head: '本見立て', body: '2027年5月17日\n鎌を打ちこむ'}, {head: '伐採', body: '5月24日\n斧と手引きのこぎり', hot: true}]} tone='ember' />
				</Stage>
			</Beat>
			<Beat name="御柱古道の補修も" captions={c} from={14} to={15}>
				<Stage>
					<BigYears value={12} unit='年ぶり' caption='人が曳く山出し' tone='moss' />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={16} to={18}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 16, 17, fps)} />
			</Beat>
			<Beat name="もう一つの神の道" captions={c} from={19}>
				<Stage>
					<Land sky='night' moon={[300, 160]} stars mtns={[{y: 560, amp: 120, seed: 'o1'}]} lake={{top: 580, frozen: true, ridge: 'line', path: 3}} shrine={{x: 1650, y: 600, s: 0.25}} move='out' />
				</Stage>
				<Emphasis text={"もう一つの[神の道]"} variant="slide" />
			</Beat>
		</SceneFrame>
	);
};
