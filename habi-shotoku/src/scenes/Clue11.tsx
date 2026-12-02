import {Beat, Shots} from '../components/Beat';
import {SeventeenArticles} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue11Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 十七条憲法は、聖徳太子がつくった？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue11 = () => (
	<SceneFrame captions={c} voice="Clue11" label="第11の手がかり" title="十七条憲法は、聖徳太子がつくった？">
			<Beat name="604年。日本書紀は、皇太子が、" captions={c} from={0} startMs={0} endMs={8425}>
				<Shots>
					<Tableau set="archive" cast={[{k: "prince", x: 600, s: 0.64}]} props={[{k: "scroll", x: 1180, y: 520, s: 0.95, v: 17, at: 0.1}]} />
					<Tableau set="palace" cast={[{k: "prince", x: 760, s: 0.62}]} props={[{k: "brush", x: 1200, y: 860, s: 1.0}, {k: "paper", x: 1200, y: 560, s: 0.7, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="和をもって貴しとなす、で始まる、" captions={c} from={0} startMs={8425} endMs={13353}>
				<Tableau set="village" cast={[{k: "person", x: 700, s: 0.6}, {k: "person", x: 1220, s: 0.6, flip: true}]} props={[{k: "glow", x: 960, y: 520, s: 0.8}]} cam="pull" />
			</Beat>
			<Beat name="第一条は、人々が和らぎ、争わない" captions={c} from={0} startMs={13353} endMs={20126}>
				<SeventeenArticles />
			</Beat>
			<Beat name="第二条は、あつく三宝を敬え。三宝" captions={c} from={0} startMs={20126} endMs={27689}>
				<Tableau set="templein" cast={[{k: "prince", x: 760, s: 0.62}, {k: "monkpray", x: 1200, s: 0.56}]} props={[{k: "kannon", x: 960, y: 860, s: 0.45}]} />
			</Beat>
			<Beat name="第三条は、天皇の命令を受けたら、" captions={c} from={0} startMs={27689} endMs={33897}>
				<Tableau set="palace" cast={[{k: "empress", x: 960, s: 0.64}, {k: "envoybow", x: 520, s: 0.55, pose: 1}, {k: "envoybow", x: 1400, s: 0.55, flip: true, pose: 1}]} />
			</Beat>
			<Beat name="これは、いまの憲法のような国の決" captions={c} from={0} startMs={33897} endMs={41758}>
				<Tableau set="village" cast={[{k: "envoy", x: 360, s: 0.5}, {k: "envoy", x: 620, s: 0.5}, {k: "envoy", x: 880, s: 0.5}, {k: "envoy", x: 1140, s: 0.5}, {k: "envoy", x: 1400, s: 0.5}]} props={[{k: "scroll", x: 960, y: 300, s: 0.6}]} cam="panL" />
			</Beat>
			<Beat name="その前年、603年には、冠位十二" captions={c} from={0} startMs={41758} endMs={50910}>
				<Shots>
					<Tableau set="sui" cast={[{k: "envoy", x: 520, s: 0.58}, {k: "envoy", x: 1400, s: 0.58, flip: true}]} props={[{k: "caps", x: 960, y: 560, s: 0.9, at: 0.05}]} focus={[960, 560]} />
					<Tableau set="palace" cast={[{k: "empress", x: 960, s: 0.6}, {k: "envoybow", x: 600, s: 0.55, pose: 1}]} props={[{k: "lantern", x: 1500, y: 900, s: 1}]} />
				</Shots>
			</Beat>
			<Beat name="だが、十七条憲法が、本当に太子の" captions={c} from={0} startMs={50910} endMs={59102}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholar", x: 960, s: 0.66}]} props={[{k: "scroll", x: 960, y: 400, s: 0.6}]} cam="pull" />
					<Tableau set="archive" props={[{k: "scroll", x: 960, y: 520, s: 1.1, v: 17}]} cam="panL" />
				</Shots>
			</Beat>
			<Beat name="歴史学者の津田左右吉は、憲法の中" captions={c} from={0} startMs={59102} endMs={69833}>
				<Shots>
					<Photo id="tsuda" move="in" />
					<Tableau set="archive" props={[{k: "paper", x: 960, y: 520, s: 1.1, v: 6, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="これに対して、歴史学者の坂本太郎" captions={c} from={0} startMs={69833} endMs={77897}>
				<Shots>
					<Tableau set="palace" cast={[{k: "envoy", x: 600, s: 0.6}, {k: "person", x: 1300, s: 0.56, flip: true}]} props={[{k: "lantern", x: 1700, y: 900, s: 1}]} />
					<Tableau set="road" cast={[{k: "envoy", x: 600, s: 0.58, walk: 300}, {k: "soldier", x: 380, s: 0.52, walk: 300}]} cam="panL" />
				</Shots>
			</Beat>
			<Beat name="言語学者の森博達は、憲法の漢文の" captions={c} from={0} startMs={77897} endMs={86270}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholar", x: 600, s: 0.68}]} props={[{k: "paper", x: 1200, y: 520, s: 0.9, v: 5, at: 0.05}]} />
					<Tableau set="archive" props={[{k: "books", x: 960, y: 900, s: 1.1, v: 8}]} cam="rise" />
				</Shots>
			</Beat>
			<Beat name="一方で、仏教学者の石井公成は、新" captions={c} from={0} startMs={86270} endMs={97502}>
				<Shots>
					<Tableau set="lab" cast={[{k: "scholar", x: 600, s: 0.68}]} props={[{k: "screen", x: 1200, y: 520, s: 1.0, at: 0.05}]} />
					<Tableau set="meiji" cast={[{k: "scholar", x: 600, s: 0.64}, {k: "scholar", x: 1320, s: 0.64, flip: true}]} props={[{k: "scroll", x: 960, y: 400, s: 0.6}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={97502} endMs={103107}>
				<GavelVerdict verdict="pending" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={103107} endMs={111611}>
				<Shots>
					<JudgeTalk shot="court-think" framing="left" verdict="pending" />
					<JudgeTalk shot="court-listen" framing="face" verdict="pending" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue11} from={15} to={18} card={verdictCards.Clue11[0]} />
			<Beat name="あなたの評決は、何番か。" captions={c} from={0} startMs={140701} endMs={151000}>
				<Shots>
					<Tableau set="sea" props={[{k: "ship", x: 1400, y: 720, s: 0.9, drift: -600}, {k: "moon", x: 300, y: 170, s: 1}]} cam="panR" />
					<Tableau set="sui" cast={[{k: "king", x: 960, s: 0.72}]} props={[{k: "letter", x: 960, y: 520, s: 0.5, at: 0.3}]} />
				</Shots>
			</Beat>
	</SceneFrame>
);
