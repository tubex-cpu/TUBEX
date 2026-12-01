import {Beat, Shots} from '../components/Beat';
import {TreeRings} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue17Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 五重塔の中心の柱は、焼ける前の木？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue17 = () => (
	<SceneFrame captions={c} voice="Clue17" label="第17の手がかり" title="五重塔の中心の柱は、焼ける前の木？">
			<Beat name="木は、一年ごとに、年輪を一本ずつ" captions={c} from={0} startMs={0} endMs={9811}>
				<Shots>
					<Photo id="tree-rings-2" move="in" />
					<TreeRings />
				</Shots>
				<Emphasis text={"木は一年に[一本]"} variant="slide" />
			</Beat>
			<Beat name="この幅の並びを、時代のわかる木の" captions={c} from={0} startMs={9811} endMs={20926}>
				<Shots>
					<Photo id="tree-rings" move="in" crop={[50, 50, 1.6]} />
					<InkWord word={"年輪年代法"} />
				</Shots>
				<Emphasis text={"年輪で[年]を割り出す"} variant="band" />
			</Beat>
			<Beat name="奈良文化財研究所の光谷拓実は、五" captions={c} from={0} startMs={20926} endMs={29214}>
				<Shots>
					<Scholar name={"光谷拓実"} role={"奈良文化財研究所"} claim={"心柱の根元を切った円盤を調べる"} />
					<InkWord word={"心柱の根元の円盤"} />
				</Shots>
			</Beat>
			<Beat name="数えた年輪は、351本。いちばん" captions={c} from={0} startMs={29214} endMs={36830}>
				<NumberShot to={351} unit={"本"} caption={"数えた年輪"} />
			</Beat>
			<Beat name="その外側にさらに3本の年輪が残っ" captions={c} from={0} startMs={36830} endMs={46761}>
				<Shots>
					<NumberShot to={594} unit={"年"} caption={"この木が切られた年"} from={591} />
					<YearMark year={2001} text={"年輪年代法が割り出す"} from={1990} />
				</Shots>
			</Beat>
			<Beat name="法隆寺が焼けたのは、670年。建" captions={c} from={0} startMs={46761} endMs={56222}>
				<Shots>
					<Photo id="pagoda-tall" move="up" />
					<NumberShot to={76} unit={"年"} caption={"火事より前に、切られていた"} />
				</Shots>
				<Emphasis text={"心柱は[594年]の木"} variant="stamp" />
			</Beat>
			<Beat name="しかも、そのあとの調べで、金堂の" captions={c} from={0} startMs={56222} endMs={68521}>
				<Shots>
					<Quote src={"年輪年代法"} text={"金堂の天井板　667〜669年／五重塔の部材　673年ごろ"} tone="stone" />
					<Photo id="kondo-to-3" move="in" />
				</Shots>
			</Beat>
			<Beat name="塔のほかの木は、焼けたあとに切ら" captions={c} from={0} startMs={68521} endMs={75731}>
				<InkWord word={"心柱だけが、太子の時代の木"} hue="#ff9b5e" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={75731} endMs={80920}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={80920} endMs={95003}>
				<Shots>
					<JudgeTalk shot="court-listen" framing="wide" verdict="proven" />
					<JudgeTalk shot="court-think" framing="face" verdict="proven" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue17} from={12} to={15} card={verdictCards.Clue17[0]} seats={{A: 2, B: 0}} />
			<Beat name="塔の真ん中に立つ、太子の時代の一" captions={c} from={0} startMs={125810} endMs={132114}>
				<Photo id="pagoda-tall" move="in" crop={[50, 30, 2.0]} />
			</Beat>
			<Beat name="では、法隆寺には、太子の最期につ" captions={c} from={0} startMs={132114} endMs={138933}>
				<InkWord word={"太子の最期"} />
			</Beat>
	</SceneFrame>
);
