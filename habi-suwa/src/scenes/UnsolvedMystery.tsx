import {Beat} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Cards, TimeBar} from '../components/IzumoKit';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {unsolvedMysteryCaptions as c} from '../data/captions';

// まだ解けていない謎（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const UnsolvedMystery = () => {
	return (
		<SceneFrame captions={c} voice="UnsolvedMystery" >
			<Beat name="まだ解けていない謎" captions={c} from={0} to={0}>
				<Photo id="end-tateishi-panorama" move="in" label="まだ解けていない謎" />
			</Beat>
			<Beat name="残された謎" captions={c} from={1} to={4}>
				<Stage label="残された謎">
					<Cards cards={[{head: '日本書紀', body: 'なぜ\n登場しない？'}, {head: 'もとからいた神', body: '洩矢の神と\nミシャグジ'}, {head: '室町の記録', body: '8季連続は\n本当か'}, {head: '2027年の冬', body: '神の道は\n現れるか', tone: 'red'}]} tone='night' size={40} height={340} top={360} />
				</Stage>
			</Beat>
			<Beat name="これからの諏訪" captions={c} from={5} to={5}>
				<Stage label="これからの諏訪">
					<TimeBar stops={[{label: '2027年8月', sub: '映画の完成を目指す'}, {label: '2028年春', sub: '12年ぶりに人が曳く山出し', accent: true}]} tone='moss' />
				</Stage>
			</Beat>
			<Beat name="書き続けられる物語" captions={c} from={6}>
				<Photo id="end-kurumayama-pano" move="left" label="書き続けられる物語" />
			</Beat>
		</SceneFrame>
	);
};
