import {Beat, Shots} from '../components/Beat';
import {InkWord, JudgeTalk, NumberShot, Quote} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue20Captions as c} from '../data/captions';

// 聖徳太子の墓には、3人が眠っている？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue20 = () => (
	<SceneFrame captions={c} voice="Clue20" label="第20の手がかり" title="聖徳太子の墓には、3人が眠っている？">
			<Beat name="大阪府の南部、その名も太子町に、" captions={c} from={0} startMs={0} endMs={5577}>
				<ReliefMap view="yamato" pins={[{at: P.eifukuji, name: "叡福寺（太子町）", big: true, t: 12}, {at: P.shitennoji, name: "四天王寺", t: 26}, {at: P.horyuji, name: "法隆寺", t: 40}]} focus={P.eifukuji} zoom={1.3} />
			</Beat>
			<Beat name="その境内にある丸い墓が、宮内庁が" captions={c} from={0} startMs={5577} endMs={12585}>
				<Photo id="eifukuji-funkyu" move="in" />
				<Emphasis text={"宮内庁が管理する[墓]"} variant="stamp" />
			</Beat>
			<Beat name="この墓には、太子と、母と、妃の3" captions={c} from={0} startMs={12585} endMs={21726}>
				<Shots>
					<InkWord word={"三骨一廟"} vertical />
					<Photo id="eifukuji-gobyo" move="in" />
				</Shots>
			</Beat>
			<Beat name="2か月のうちに亡くなった、母、妃" captions={c} from={0} startMs={21726} endMs={30313}>
				<Shots>
					<NumberShot to={3} unit={"人"} caption={"ひとつの墓に眠る？"} />
					<InkWord word={"母、妃、そして太子"} />
				</Shots>
				<Emphasis text={"母、妃、太子が\n[ひとつの墓]に"} variant="type" />
			</Beat>
			<Beat name="だが、墓に誰が葬られているのかに" captions={c} from={0} startMs={30313} endMs={40019}>
				<Shots>
					<Photo id="eifukuji-haisho" move="in" />
					<InkWord word={"中を、調べることはできない"} />
				</Shots>
			</Beat>
			<Beat name="鎌倉時代には、この墓に、空海、親" captions={c} from={0} startMs={40019} endMs={51102}>
				<Shots>
					<Photo id="eifukuji-gobyo-2" move="in" />
					<Quote src={"寺の伝え"} text={"空海／親鸞／日蓮"} tone="stone" />
				</Shots>
				<Emphasis text={"[空海・親鸞・日蓮]"} variant="slide" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={51102} endMs={56760}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={56760} endMs={61939}>
				<JudgeTalk shot="court-listen" framing="right" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子は、死んだあとの時代に" captions={c} from={0} startMs={61939} endMs={68533}>
				<InkWord word={"死んだあとの時代へ"} />
			</Beat>
	</SceneFrame>
);
