import {Beat, Shots} from '../components/Beat';
import {EmptyTomb} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue9Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 聖徳太子が出会った男の墓から、遺体が消えた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue9 = () => (
	<SceneFrame captions={c} voice="Clue9" label="第9の手がかり" title="聖徳太子が出会った男の墓から、遺体が消えた？">
			<Beat name="日本書紀は、613年の冬の出来事" captions={c} from={0} startMs={0} endMs={6377}>
				<Tableau set="road" cast={[{k: "prince", x: 760, s: 0.6, walk: 200}, {k: "envoy", x: 520, s: 0.52, walk: 200}]} props={[{k: "rain", x: 960, y: 900, s: 1}]} cam="panL" tint="#c8d8ff" />
			</Beat>
			<Beat name="太子が、片岡という所を通りかかる" captions={c} from={0} startMs={6377} endMs={15550}>
				<Shots>
					<ReliefMap view="ikaruga" pins={[{at: P.kataoka, name: "片岡", big: true, t: 12}, {at: P.ikaruga, name: "斑鳩", t: 26}]} focus={P.kataoka} zoom={1.3} />
					<EmptyTomb phase="roadside" />
				</Shots>
			</Beat>
			<Beat name="太子は、食べ物と飲み物を与え、自" captions={c} from={0} startMs={15550} endMs={22441}>
				<Tableau set="village" cast={[{k: "prince", x: 760, s: 0.62, pose: 1}, {k: "lying", x: 1180, s: 0.7}]} props={[{k: "bowl", x: 1020, y: 880, s: 1.0}, {k: "robe", x: 1200, y: 830, s: 1.0, at: 0.5, front: true}]} />
			</Beat>
			<Beat name="翌日、使いを見に行かせると、男は" captions={c} from={0} startMs={22441} endMs={30195}>
				<EmptyTomb phase="tomb" />
			</Beat>
			<Beat name="数日後、太子は、こう言った。あれ" captions={c} from={0} startMs={30195} endMs={38867}>
				<Shots>
					<Tableau set="palace" cast={[{k: "prince", x: 760, s: 0.64, lit: true}, {k: "envoybow", x: 1300, s: 0.56, flip: true, pose: 1}]} props={[{k: "lantern", x: 1700, y: 900, s: 1}]} />
					<Tableau set="mist" cast={[{k: "lying", x: 960, s: 0.8, enter: "fade"}]} props={[{k: "glow", x: 960, y: 760, s: 1.0}]} />
				</Shots>
			</Beat>
			<Beat name="太子は、使いに、墓を見に行かせた" captions={c} from={0} startMs={38867} endMs={52595}>
				<Shots>
					<Tableau set="road" cast={[{k: "envoy", x: 600, s: 0.6, walk: 500}]} cam="panR" />
					<Tableau set="tombnight" cast={[{k: "envoy", x: 640, s: 0.58}]} props={[{k: "coffin", x: 1220, y: 860, s: 1.0, at: 0.4}, {k: "mound", x: 1300, y: 900, s: 0.7}]} />
				</Shots>
			</Beat>
			<Beat name="棺の上には、太子がかけてやった衣" captions={c} from={0} startMs={52595} endMs={58718}>
				<Tableau set="mist" props={[{k: "coffin", x: 960, y: 780, s: 1.3}, {k: "robe", x: 960, y: 650, s: 1.4, front: true}]} cam="rise" focus={[960, 650]} />
				<Emphasis text={"[誰]が衣をたたんだのか"} variant="type" />
			</Beat>
			<Beat name="太子は、その衣を持ち帰らせ、もと" captions={c} from={0} startMs={58718} endMs={71283}>
				<Shots>
					<Tableau set="palace" cast={[{k: "prince", x: 960, s: 0.64}, {k: "prayer", x: 520, s: 0.6}, {k: "prayer", x: 1400, s: 0.6, flip: true, pose: 1}]} props={[{k: "robe", x: 960, y: 880, s: 0.9, front: true}]} />
					<Photo id="eden-asa" move="in" />
				</Shots>
			</Beat>
			<Beat name="奈良時代の終わりには、この飢えた" captions={c} from={0} startMs={71283} endMs={84286}>
				<Shots>
					<Photo id="daruma-togan" move="in" />
					<Photo id="darumaji-hondo" move="in" />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={84286} endMs={89944}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={89944} endMs={100966}>
				<Shots>
					<JudgeTalk shot="court-listen" framing="face" verdict="insufficient" />
					<JudgeTalk shot="court-think" framing="left" verdict="insufficient" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Clue9} from={14} to={17} card={verdictCards.Clue9[0]} />
			<Beat name="仙人か。達磨か。それとも、海の向" captions={c} from={0} startMs={134450} endMs={140445}>
				<Photo id="daruma-togan" move="out" crop={[50, 70, 1.1]} />
			</Beat>
			<Beat name="評決は、あなたにゆだねる。" captions={c} from={0} startMs={140445} endMs={148466}>
				<Shots>
					<Tableau set="village" cast={[{k: "prince", x: 960, s: 0.64, lit: true}, {k: "envoy", x: 420, s: 0.54}, {k: "envoy", x: 640, s: 0.52}, {k: "envoy", x: 1300, s: 0.52, flip: true}, {k: "envoy", x: 1520, s: 0.54, flip: true}]} />
					<Photo id="eden-asa" move="in" crop={[40, 40, 1.6]} />
				</Shots>
			</Beat>
	</SceneFrame>
);
