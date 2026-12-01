import {Beat, Shots} from '../components/Beat';
import {ClothUnwrap} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, YearMark} from '../components/ShotokuKit';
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
				<Emphasis text={"[八角形]のお堂"} variant="slide" />
			</Beat>
			<Beat name="奈良時代の739年ごろ、行信とい" captions={c} from={0} startMs={7369} endMs={18185}>
				<Shots>
					<YearMark year={739} text={"行信が夢殿を建てる"} sub={"聖徳太子の住まい、斑鳩宮の跡に"} />
					<ReliefMap view="yamato" pins={[{at: P.yumedono, name: "夢殿（斑鳩宮の跡）", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} focus={P.yumedono} zoom={1.35} />
				</Shots>
			</Beat>
			<Beat name="昭和のはじめの修理では、お堂の下" captions={c} from={0} startMs={18185} endMs={27699}>
				<Shots>
					<Photo id="toin-gate" move="in" />
					<Quote src={"昭和の修理"} text={"お堂の下から／飛鳥時代の／柱の跡"} tone="stone" />
				</Shots>
				<Emphasis text={"太子の[宮の跡]"} variant="band" />
			</Beat>
			<Beat name="その夢殿の本尊が、救世観音だ。" captions={c} from={0} startMs={27699} endMs={31155}>
				<Photo id="guze-ogawa" move="in" />
			</Beat>
			<Beat name="飛鳥時代、7世紀につくられた、ク" captions={c} from={0} startMs={31155} endMs={42281}>
				<Shots>
					<Photo id="guze-ogawa" move="up" crop={[50, 30, 1.7]} />
					<Quote src={"寺の伝え"} text={"クスノキの一木から彫り出し／全身に金箔"} tone="gold" />
				</Shots>
				<Emphasis text={"高さ[179センチ]"} variant="stamp" />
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
					<Quote src={"フェノロサの記録"} text={"500ヤードの／木綿の布"} />
				</Shots>
				<Emphasis text={"布の長さ\n[450メートル]"} variant="type" />
			</Beat>
			<Beat name="布をほどき終えたときのことを、フ" captions={c} from={0} startMs={64169} endMs={74579}>
				<Shots>
					<ClothUnwrap />
					<Photo id="guze-ogawa" move="out" crop={[50, 22, 2.2]} />
				</Shots>
				<Emphasis text={"世界にふたつとない[彫像]"} variant="slide" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={74579} endMs={79768}>
				<GavelVerdict verdict="proven" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={79768} endMs={86803}>
				<JudgeTalk shot="court-think" framing="face" verdict="proven" />
			</Beat>
			<Beat name="では、この仏は、いったいどれほど" captions={c} from={0} startMs={86803} endMs={94100}>
				<InkWord word={"何百年？"} sub={"人の目から、隠されていた時間"} />
			</Beat>
	</SceneFrame>
);
