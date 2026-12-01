import {Beat, Shots} from '../components/Beat';
import {ScholarDebate, UmeharaClaims} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, Scholar, YearMark} from '../components/ShotokuKit';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue4Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 法隆寺は、聖徳太子の怨霊を封じる寺？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue4 = () => (
	<SceneFrame captions={c} voice="Clue4" label="第4の手がかり" title="法隆寺は、聖徳太子の怨霊を封じる寺？">
			<Beat name="1972年、ひとりの哲学者が、法" captions={c} from={0} startMs={0} endMs={8115}>
				<Shots>
					<YearMark year={1972} text={"ひとりの哲学者の説"} from={1950} />
					<InkWord word={"衝撃的な説"} hue="#ff9b5e" />
				</Shots>
			</Beat>
			<Beat name="梅原猛の、隠された十字架だ。この" captions={c} from={0} startMs={8115} endMs={15273}>
				<Scholar name={"梅原猛"} role={"哲学者"} claim={"法隆寺は、太子の怨霊を封じる寺だ"} year={"1972年『隠された十字架』"} />
			</Beat>
			<Beat name="梅原は、こう唱えた。法隆寺は、一" captions={c} from={0} startMs={15273} endMs={24393}>
				<Shots>
					<Photo id="saiin-1" move="in" />
					<InkWord word={"怨霊を封じる寺？"} hue="#ff9b5e" />
				</Shots>
				<Emphasis text={"[怨霊]を封じる寺？"} variant="slide" />
			</Beat>
			<Beat name="そして、救世観音を、秘められた呪" captions={c} from={0} startMs={24393} endMs={29235}>
				<Photo id="guze-1910" move="in" crop={[50, 22, 2.0]} />
				<Emphasis text={"[呪いの人形]？"} variant="band" />
			</Beat>
			<Beat name="梅原は、根拠をいくつもあげた。" captions={c} from={0} startMs={29235} endMs={41811}>
				<Shots>
					<UmeharaClaims step={1} />
					<Photo id="chumon" move="in" />
				</Shots>
				<Emphasis text={"入り口の[真ん中]に柱"} variant="stamp" />
			</Beat>
			<Beat name="救世観音の背中は空洞で、人の形を" captions={c} from={0} startMs={41811} endMs={47091}>
				<UmeharaClaims step={2} />
				<Emphasis text={"背中は[空洞]？"} variant="type" />
			</Beat>
			<Beat name="光背が、頭の後ろに、太い釘で打ち" captions={c} from={0} startMs={47091} endMs={54483}>
				<UmeharaClaims step={3} />
				<Emphasis text={"頭の後ろに[太い釘]"} variant="slide" />
			</Beat>
			<Beat name="だが、これらの根拠には、のちに多" captions={c} from={0} startMs={54483} endMs={59134}>
				<ScholarDebate left="梅原猛" right="反論した研究者" />
			</Beat>
			<Beat name="救世観音の背中は、空洞ではない。" captions={c} from={0} startMs={59134} endMs={70323}>
				<Shots>
					<UmeharaClaims step={2} rebut />
					<Photo id="guze-1910" move="up" />
				</Shots>
				<Emphasis text={"背中は[空洞ではない]"} variant="band" />
			</Beat>
			<Beat name="頭の後ろの釘は、光背を取りつける" captions={c} from={0} startMs={70323} endMs={79433}>
				<Shots>
					<Photo id="guze-halo-1910" move="in" />
					<UmeharaClaims step={3} rebut />
				</Shots>
			</Beat>
			<Beat name="歴史学者の坂本太郎は、怨霊を恐れ" captions={c} from={0} startMs={79433} endMs={90601}>
				<Shots>
					<Scholar name={"坂本太郎"} role={"歴史学者"} claim={"怨霊を恐れて寺を建てる考えは、奈良時代の終わりから"} side="right" hue="#8fb8ff" />
					<Quote src={"坂本太郎の批判"} text={"飛鳥時代の法隆寺とは／時代が合わない"} tone="stone" />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={90601} endMs={95992}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={95992} endMs={112198}>
				<Shots>
					<JudgeTalk shot="court-think" framing="face" verdict="refuted" />
					<JudgeTalk shot="court-listen" framing="left" verdict="refuted" />
					<Photo id="guze-1910" move="in" crop={[50, 15, 2.8]} />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue4} from={17} to={20} card={verdictCards.Clue4[0]} seats={{A: 2, B: 5}} />
			<Beat name="敬いか。守りか。それとも、封印か" captions={c} from={0} startMs={142578} endMs={146802}>
				<Photo id="guze-halo-1910" move="out" crop={[50, 40, 1.5]} />
			</Beat>
			<Beat name="7人目の裁判員として、あなたの評" captions={c} from={0} startMs={146802} endMs={153170}>
				<InkWord word={"7人目の裁判員として"} sub={"あなたの評決を、番号で"} />
			</Beat>
			<Beat name="では、封じられた仏のモデルになっ" captions={c} from={0} startMs={153170} endMs={160866}>
				<InkWord word={"生きていたころの名は？"} />
			</Beat>
	</SceneFrame>
);
