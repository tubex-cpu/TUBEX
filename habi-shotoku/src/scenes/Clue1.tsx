import {Beat, Shots} from '../components/Beat';
import {ClothUnwrap} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue1Captions as c} from '../data/captions';

// 救世観音は、布で巻かれて封印されていた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue1 = () => (
	<SceneFrame captions={c} voice="Clue1" label="第1の手がかり" title="救世観音は、布で巻かれて封印されていた？">
			<Beat name="夢殿は、法隆寺の東の奥に建つ、八" captions={c} from={0} startMs={0} endMs={7369}>
				<Photo id="yumedono-2" move="in" />
			</Beat>
			<Beat name="奈良時代の739年ごろ、行信とい" captions={c} from={0} startMs={7369} endMs={18185}>
				<Shots>
					<Tableau set="road" cast={[{k: "monk", x: 600, s: 0.6, walk: 300}, {k: "craftsman", x: 1300, s: 0.56, flip: true}]} props={[{k: "hall", x: 1320, y: 900, s: 0.6, at: 0.3}]} />
					<ReliefMap view="yamato" pins={[{at: P.yumedono, name: "夢殿（斑鳩宮の跡）", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} focus={P.yumedono} zoom={1.35} />
				</Shots>
			</Beat>
			<Beat name="昭和のはじめの修理では、お堂の下" captions={c} from={0} startMs={18185} endMs={27699}>
				<Shots>
					<Photo id="toin-gate" move="in" />
					<Tableau set="lab" cast={[{k: "craftsman", x: 600, s: 0.6}, {k: "scholar", x: 1300, s: 0.6, flip: true}]} props={[{k: "glow", x: 960, y: 860, s: 0.8}]} focus={[960, 700]} />
				</Shots>
			</Beat>
			<Beat name="その夢殿の本尊が、救世観音だ。" captions={c} from={0} startMs={27699} endMs={31155}>
				<Photo id="guze-ogawa" move="in" />
			</Beat>
			<Beat name="飛鳥時代、7世紀につくられた、ク" captions={c} from={0} startMs={31155} endMs={42281}>
				<Shots>
					<Photo id="guze-ogawa" move="up" crop={[50, 59, 1.15]} />
					<Tableau set="templein" cast={[{k: "craftsman", x: 640, s: 0.62}, {k: "craftsman", x: 1300, s: 0.6, flip: true}]} props={[{k: "kannon", x: 960, y: 860, s: 0.45, at: 0.3}, {k: "glow", x: 960, y: 560, s: 0.9}]} />
				</Shots>
			</Beat>
			<Beat name="国の観光の解説文は、1884年に" captions={c} from={0} startMs={42281} endMs={54505}>
				<Shots>
					<Photo id="fenollosa-2" move="in" />
					<Photo id="okakura-2" move="in" />
				</Shots>
			</Beat>
			<Beat name="フェノロサが書き残したところによ" captions={c} from={0} startMs={54505} endMs={64169}>
				<Shots>
					<ClothUnwrap reveal={false} />
					<Tableau set="meiji" cast={[{k: "westerner", x: 520, s: 0.64}]} props={[{k: "paper", x: 1180, y: 560, s: 0.7, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="布をほどき終えたときのことを、フ" captions={c} from={0} startMs={64169} endMs={74579}>
				<Shots>
					<ClothUnwrap />
					<Photo id="guze-ogawa" move="out" crop={[50, 75, 1.1]} />
				</Shots>
				<Emphasis text={"巻いた[理由]は、どこにも書かれていない"} variant="band" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={74579} endMs={79768}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={79768} endMs={86803}>
				<JudgeTalk shot="court-think" framing="face" verdict="proven" />
			</Beat>
			<Beat name="では、この仏は、いったいどれほど" captions={c} from={0} startMs={86803} endMs={94100}>
				<Tableau set="templein" props={[{k: "cocoon", x: 960, y: 880, s: 0.7}, {k: "smoke", x: 520, y: 900, s: 1}, {k: "smoke", x: 1400, y: 900, s: 1}]} cam="pull" />
			</Beat>
	</SceneFrame>
);
