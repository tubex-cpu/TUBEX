import {Beat, Shots} from '../components/Beat';
import {BanknoteCount} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, YearMark} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue15Captions as c} from '../data/captions';

// お札の聖徳太子の顔は、本人を描いたもの？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue15 = () => (
	<SceneFrame captions={c} voice="Clue15" label="第15の手がかり" title="お札の聖徳太子の顔は、本人を描いたもの？">
			<Beat name="聖徳太子は、1930年から198" captions={c} from={0} startMs={0} endMs={12361}>
				<Shots>
					<BanknoteCount />
					<YearMark year={1930} text={"初めて、お札の顔に"} from={1900} />
				</Shots>
				<Emphasis text={"お札に[7回]"} variant="stamp" />
			</Beat>
			<Beat name="そのもとになったのは、唐本御影と" captions={c} from={0} startMs={12361} endMs={21246}>
				<Shots>
					<Photo id="toubon-miei" move="in" />
					<Photo id="toubon-miei" move="in" crop={[50, 35, 1.8]} />
				</Shots>
			</Beat>
			<Beat name="この絵は、1878年に、法隆寺か" captions={c} from={0} startMs={21246} endMs={29129}>
				<YearMark year={1878} text={"法隆寺から、皇室へ献納"} from={1868} />
			</Beat>
			<Beat name="だが、この絵が描かれた時期には、" captions={c} from={0} startMs={29129} endMs={36787}>
				<Photo id="toubon-miei" move="out" crop={[22, 45, 1.9]} />
			</Beat>
			<Beat name="いちばん早い説でも、太子が亡くな" captions={c} from={0} startMs={36787} endMs={44478}>
				<NumberShot to={60} unit={"年以上"} caption={"太子が亡くなってから"} />
			</Beat>
			<Beat name="1983年には、ある歴史学者が、" captions={c} from={0} startMs={44478} endMs={56467}>
				<Shots>
					<YearMark year={1983} text={"「川原寺」と読める文字？"} from={1960} />
					<InkWord word={"別の人物の絵？"} hue="#ff9b5e" />
				</Shots>
			</Beat>
			<Beat name="だがその後、この文字は、布に織り" captions={c} from={0} startMs={56467} endMs={63646}>
				<Photo id="toubon-miei" move="in" crop={[60, 85, 3.0]} />
				<Emphasis text={"[康]の字の、銀の糸"} variant="type" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={63646} endMs={69304}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={69304} endMs={75678}>
				<JudgeTalk shot="court-listen" framing="face" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子が建てた法隆寺は、太子" captions={c} from={0} startMs={75678} endMs={81466}>
				<InkWord word={"太子の時代のまま？"} />
			</Beat>
	</SceneFrame>
);
