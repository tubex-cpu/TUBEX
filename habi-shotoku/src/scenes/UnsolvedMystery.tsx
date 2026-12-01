import {Beat} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, TimeBar} from '../components/IzumoKit';
import {Land} from '../components/SuwaLand';
import {Emphasis} from '../components/Emphasis';
import {SceneFrame} from '../components/SceneFrame';
import {unsolvedMysteryCaptions as c} from '../data/captions';

// まだ解けていない謎（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const UnsolvedMystery = () => {
	return (
		<SceneFrame captions={c} voice="UnsolvedMystery" >
			<Beat name="まだ解けていない謎" captions={c} from={0} to={0}>
				<Stage>
					<Land sky='dusk' mtns={[{y: 520, amp: 180, seed: 'tp'}, {y: 640, amp: 60, seed: 'tp2', n: 26}]} lake={{top: 660}} town={{y: 662, x0: 0, x1: 1920, lights: true}} fog move='right' />
				</Stage>
			</Beat>
			<Beat name="残された謎" captions={c} from={1} to={4}>
				<Stage>
					<Cards cards={[{head: '日本書紀', body: 'なぜ\n登場しない？'}, {head: 'もとからいた神', body: '洩矢の神と\nミシャグジ'}, {head: '室町の記録', body: '8季連続は\n本当か'}, {head: '2027年の冬', body: '神の道は\n現れるか', tone: 'red'}]} tone='night' size={40} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="これからの諏訪" captions={c} from={5} to={5}>
				<Stage>
					<TimeBar stops={[{label: '2027年8月', sub: '映画の完成を目指す'}, {label: '2028年春', sub: '12年ぶりに人が曳く山出し', accent: true}]} tone='moss' />
				</Stage>
			</Beat>
			<Beat name="書き続けられる物語" captions={c} from={6}>
				<Stage>
					<Land sky='sunset' sun={[1600, 380]} clouds={5} mtns={[{y: 540, amp: 140, seed: 'kr', snow: true}, {y: 760, amp: 70, seed: 'kr2', color: '#5a4030'}]} birds={4} move='out' />
				</Stage>
				<Emphasis text={"書き続けられる[物語]"} variant="stamp" />
			</Beat>
		</SceneFrame>
	);
};
