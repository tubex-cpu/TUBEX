import {Beat, Shots} from '../components/Beat';
import {TreeRings} from '../components/ShotokuArt';
import {GapYears, Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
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
			</Beat>
			<Beat name="この幅の並びを、時代のわかる木の" captions={c} from={0} startMs={9811} endMs={20926}>
				<Shots>
					<Photo id="tree-rings" move="in" crop={[50, 50, 1.6]} />
					<Tableau set="lab" cast={[{k: "scholar", x: 500, s: 0.66}]} props={[{k: "screen", x: 1200, y: 520, s: 1.0, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="奈良文化財研究所の光谷拓実は、五" captions={c} from={0} startMs={20926} endMs={29214}>
				<Shots>
					<Tableau set="templein" cast={[{k: "scholar", x: 600, s: 0.64}, {k: "craftsman", x: 1400, s: 0.6, flip: true}]} props={[{k: "disc", x: 960, y: 700, s: 0.6, at: 0.1}]} />
					<Photo id="tree-rings-2" move="in" crop={[40, 50, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="数えた年輪は、351本。いちばん" captions={c} from={0} startMs={29214} endMs={36830}>
				<Tableau set="lab" cast={[{k: "scholar", x: 500, s: 0.66, pose: 1}]} props={[{k: "disc", x: 1100, y: 540, s: 1.0, at: 0.02}]} />
			</Beat>
			<Beat name="その外側にさらに3本の年輪が残っ" captions={c} from={0} startMs={36830} endMs={46761}>
				<Shots>
					<Photo id="tree-rings" move="in" crop={[85, 50, 2.4]} />
					<Tableau set="museum" props={[{k: "screen", x: 960, y: 540, s: 1.2, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="法隆寺が焼けたのは、670年。建" captions={c} from={0} startMs={46761} endMs={56222}>
				<Shots>
					<Photo id="pagoda-tall" move="up" />
					<GapYears to={670} from={594} label="火事より前に切られていた" />
				</Shots>
			</Beat>
			<Beat name="しかも、そのあとの調べで、金堂の" captions={c} from={0} startMs={56222} endMs={68521}>
				<Shots>
					<Tableau set="road" cast={[{k: "craftsman", x: 500, s: 0.6}, {k: "craftsman", x: 760, s: 0.58}]} props={[{k: "hall", x: 1340, y: 900, s: 0.8, at: 0.2}]} />
					<Photo id="kondo-to-3" move="in" />
				</Shots>
			</Beat>
			<Beat name="塔のほかの木は、焼けたあとに切ら" captions={c} from={0} startMs={68521} endMs={75731}>
				<Tableau set="night" props={[{k: "pagoda", x: 960, y: 900, s: 1.2}, {k: "glow", x: 960, y: 420, s: 0.5}]} cam="rise" focus={[960, 360]} />
				<Emphasis text={"なぜ[一本だけ]古いのか"} variant="stamp" />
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
			<Deliberation captions={c} speakers={captionSpeakers.Clue17} from={12} to={15} card={verdictCards.Clue17[0]} />
			<Beat name="塔の真ん中に立つ、太子の時代の一" captions={c} from={0} startMs={125810} endMs={132114}>
				<Photo id="pagoda-tall" move="in" crop={[50, 30, 2.0]} />
			</Beat>
			<Beat name="では、法隆寺には、太子の最期につ" captions={c} from={0} startMs={132114} endMs={138933}>
				<Tableau set="templein" props={[{k: "altar", x: 960, y: 900, s: 1.0}, {k: "smoke", x: 960, y: 760, s: 1}]} />
			</Beat>
	</SceneFrame>
);
