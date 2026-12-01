import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {TimeBar} from '../components/IzumoKit';
import {Relations} from '../components/SokushinArt';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue17BushiCaptions as c} from '../data/captions';

// 負けて逃げた神が、武士の戦の神になった？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue17Bushi = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue17Bushi" label="第17の手がかり" title="負けて逃げた神が、武士の戦の神になった？">
			<Beat name="負けた神が、戦の神に？" captions={c} from={0} to={1}>
				<Photo id="c17-takeda-troops" move="in" />
			</Beat>
			<Beat name="歴代の将軍たち" captions={c} from={2} to={2}>
				<Stage>
					<TimeBar stops={[{label: '源頼朝'}, {label: '北条氏'}, {label: '足利尊氏'}, {label: '武田信玄'}, {label: '徳川家康', accent: true}]} tone='shrine' />
				</Stage>
			</Beat>
			<Beat name="源頼朝" captions={c} from={3} to={3}>
				<Photo id="c17-yoritomo" move="left" />
			</Beat>
			<Beat name="8月27日 御射山の祭り" captions={c} from={4} to={4}>
				<Photo id="c17-misayama-doc" move="out" />
				<Emphasis text={"[8月]27日 御射山の祭り"} variant="stamp" />
			</Beat>
			<Beat name="甲斐の武田信玄" captions={c} from={5} to={5}>
				<Photo id="c17-shingen-portrait" move="right" />
			</Beat>
			<Beat name="旗を先頭に" captions={c} from={6} to={6}>
				<Photo id="c17-furinkazan" move="up" />
				<Emphasis text={"旗を[先頭]に"} variant="type" />
			</Beat>
			<Beat name="諏訪法性の兜" captions={c} from={7} to={7}>
				<Photo id="c17-yaegaki" move="in" />
			</Beat>
			<Beat name="深い結びつき" captions={c} from={8} to={8}>
				<Stage>
					<Relations nodes={[{id: 's', x: 560, y: 660, name: '武田信玄'}, {id: 'm', x: 1360, y: 660, name: '守矢家', sub: '古文書', hot: true}]} edges={[{a: 's', b: 'm', label: '数多くの手紙', red: true}]} />
				</Stage>
			</Beat>
			<Beat name="1608年 家康の寄進" captions={c} from={9} to={9}>
				<Photo id="c17-shikyakumon" move="left" />
				<Emphasis text={"[1608年] 家康の寄進"} variant="slide" />
			</Beat>
			<Beat name="判決" captions={c} from={10} to={12}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 10, 11, fps)} />
			</Beat>
			<Beat name="本当に、戦場に現れたのか" captions={c} from={13}>
				<Photo id="c18-hakozaki-torii" move="out" />
				<Emphasis text={"本当に、[戦場]に現れたのか"} variant="band" />
			</Beat>
		</SceneFrame>
	);
};
