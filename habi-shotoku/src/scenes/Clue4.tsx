import {Beat, Shots} from '../components/Beat';
import {ScholarDebate, UmeharaClaims} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {Deliberation, JuryBench} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue4Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 法隆寺は、聖徳太子の怨霊を封じる寺？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue4 = () => (
	<SceneFrame captions={c} voice="Clue4" label="第4の手がかり" title="法隆寺は、聖徳太子の怨霊を封じる寺？">
			<Beat name="1972年、ひとりの哲学者が、法" captions={c} from={0} startMs={0} endMs={8115}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholarwrite", x: 620, s: 0.7}]} props={[{k: "paper", x: 620, y: 540, s: 0.55, front: true, at: 0.1}, {k: "lantern", x: 1500, y: 900, s: 1}]} />
					<Photo id="guze-1910" move="in" crop={[50, 50, 1.3]} />
				</Shots>
			</Beat>
			<Beat name="梅原猛の、隠された十字架だ。この" captions={c} from={0} startMs={8115} endMs={15273}>
				<Tableau set="museum" cast={[{k: "scholar", x: 960, s: 0.7, lit: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9, v: 5}, {k: "books", x: 1320, y: 900, s: 0.9, v: 7}]} />
			</Beat>
			<Beat name="梅原は、こう唱えた。法隆寺は、一" captions={c} from={0} startMs={15273} endMs={24393}>
				<Shots>
					<Photo id="saiin-1" move="in" />
					<Tableau set="tombnight" cast={[{k: "prince", x: 960, s: 0.62, enter: "fade", rim: "#9fe0c0"}]} props={[{k: "hall", x: 960, y: 900, s: 1.2, front: true}, {k: "smoke", x: 960, y: 900, s: 1}]} tint="#2a6a4a" />
				</Shots>
			</Beat>
			<Beat name="そして、救世観音を、秘められた呪" captions={c} from={0} startMs={24393} endMs={29235}>
				<Photo id="guze-1910" move="in" crop={[25, 0, 1.8]} />
			</Beat>
			<Beat name="梅原は、根拠をいくつもあげた。" captions={c} from={0} startMs={29235} endMs={41811}>
				<Shots>
					<UmeharaClaims step={1} />
					<Photo id="chumon" move="in" />
				</Shots>
			</Beat>
			<Beat name="救世観音の背中は空洞で、人の形を" captions={c} from={0} startMs={41811} endMs={47091}>
				<UmeharaClaims step={2} />
			</Beat>
			<Beat name="光背が、頭の後ろに、太い釘で打ち" captions={c} from={0} startMs={47091} endMs={54483}>
				<UmeharaClaims step={3} />
			</Beat>
			<Beat name="だが、これらの根拠には、のちに多" captions={c} from={0} startMs={54483} endMs={59134}>
				<ScholarDebate left="梅原猛" right="反論した研究者" />
			</Beat>
			<Beat name="救世観音の背中は、空洞ではない。" captions={c} from={0} startMs={59134} endMs={70323}>
				<Shots>
					<UmeharaClaims step={2} rebut />
					<Photo id="guze-1910" move="up" />
				</Shots>
			</Beat>
			<Beat name="頭の後ろの釘は、光背を取りつける" captions={c} from={0} startMs={70323} endMs={79433}>
				<Shots>
					<Photo id="guze-halo-1910" move="in" />
					<UmeharaClaims step={3} rebut />
				</Shots>
			</Beat>
			<Beat name="歴史学者の坂本太郎は、怨霊を恐れ" captions={c} from={0} startMs={79433} endMs={90601}>
				<Shots>
					<Tableau set="village" cast={[{k: "craftsman", x: 560, s: 0.58}, {k: "craftsman", x: 1400, s: 0.58, flip: true}]} props={[{k: "hall", x: 960, y: 900, s: 0.9, at: 0.1}]} />
					<Tableau set="study" cast={[{k: "scholar", x: 1300, s: 0.68, flip: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9, v: 7}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={90601} endMs={95992}>
				<GavelVerdict verdict="refuted" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={95992} endMs={112326}>
				<Shots>
					<JudgeTalk shot="court-think" framing="face" verdict="refuted" />
					<JudgeTalk shot="court-listen" framing="left" verdict="refuted" />
					<Photo id="guze-1910" move="in" crop={[80, 8, 1.5]} />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue4} from={17} to={20} card={verdictCards.Clue4[0]} />
			<Beat name="敬いか。守りか。それとも、封印か" captions={c} from={0} startMs={142706} endMs={146930}>
				<Photo id="guze-halo-1910" move="out" crop={[50, 40, 1.5]} />
			</Beat>
			<Beat name="7人目の裁判員として、あなたの評" captions={c} from={0} startMs={146930} endMs={153298}>
				<JuryBench highlightEmpty dim={0.3} />
			</Beat>
			<Beat name="では、封じられた仏のモデルになっ" captions={c} from={0} startMs={153298} endMs={161133}>
				<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.66, lit: true}, {k: "envoybow", x: 520, s: 0.52, pose: 1}, {k: "envoybow", x: 1400, s: 0.52, flip: true, pose: 1}]} focus={[960, 520]} />
			</Beat>
	</SceneFrame>
);
