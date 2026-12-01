import {Beat, Shots} from '../components/Beat';
import {EmptyTomb} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, Quote, YearMark} from '../components/ShotokuKit';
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
				<YearMark year={613} text={"冬、片岡で"} from={600} />
			</Beat>
			<Beat name="太子が、片岡という所を通りかかる" captions={c} from={0} startMs={6377} endMs={15550}>
				<Shots>
					<ReliefMap view="yamato" pins={[{at: P.kataoka, name: "片岡", big: true, t: 12}, {at: P.ikaruga, name: "斑鳩", t: 26}]} focus={P.kataoka} zoom={1.5} />
					<EmptyTomb phase="roadside" />
				</Shots>
			</Beat>
			<Beat name="太子は、食べ物と飲み物を与え、自" captions={c} from={0} startMs={15550} endMs={22441}>
				<Quote src={"日本書紀"} text={"飲食を与へ／衣裳を脱きて覆ひたまふ"} />
			</Beat>
			<Beat name="翌日、使いを見に行かせると、男は" captions={c} from={0} startMs={22441} endMs={30195}>
				<EmptyTomb phase="tomb" />
				<Emphasis text={"翌日、男は[死んでいた]"} variant="slide" />
			</Beat>
			<Beat name="数日後、太子は、こう言った。あれ" captions={c} from={0} startMs={30195} endMs={38867}>
				<Shots>
					<Quote src={"日本書紀"} text={"彼の飢者は／凡人に非じ"} tone="gold" />
					<InkWord word={"真人"} sub={"ひじり＝聖人"} vertical />
				</Shots>
			</Beat>
			<Beat name="太子は、使いに、墓を見に行かせた" captions={c} from={0} startMs={38867} endMs={52595}>
				<Shots>
					<InkWord word={"墓を、見に行かせた"} />
					<Quote src={"使いの報告"} text={"墓は動かされていない／開けると／遺体は骨さえ消えていた"} tone="stone" />
				</Shots>
			</Beat>
			<Beat name="棺の上には、太子がかけてやった衣" captions={c} from={0} startMs={52595} endMs={58718}>
				<InkWord word={"衣だけが、棺の上に"} />
				<Emphasis text={"[衣だけ]が残っていた"} variant="band" />
			</Beat>
			<Beat name="太子は、その衣を持ち帰らせ、もと" captions={c} from={0} startMs={58718} endMs={71283}>
				<Shots>
					<Quote src={"日本書紀"} text={"聖の聖を知ること／其れ実なるかな"} tone="gold" />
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
			<Deliberation captions={c} speakers={captionSpeakers.Clue9} from={14} to={17} card={verdictCards.Clue9[0]} seats={{A: 4, B: 1}} />
			<Beat name="仙人か。達磨か。それとも、海の向" captions={c} from={0} startMs={134450} endMs={140445}>
				<Photo id="daruma-togan" move="out" crop={[50, 25, 2.0]} />
			</Beat>
			<Beat name="評決は、あなたにゆだねる。" captions={c} from={0} startMs={140445} endMs={148466}>
				<Shots>
					<InkWord word={"評決は、あなたに"} />
					<InkWord word={"太子のまわりの人々"} />
				</Shots>
			</Beat>
	</SceneFrame>
);
