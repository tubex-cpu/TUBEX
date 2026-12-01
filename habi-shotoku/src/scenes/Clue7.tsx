import {Beat, Shots} from '../components/Beat';
import {TenVoices} from '../components/ShotokuArt';
import {InkWord, JudgeTalk, NumberShot, Quote} from '../components/ShotokuKit';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {SceneFrame} from '../components/SceneFrame';
import {clue7Captions as c} from '../data/captions';

// 聖徳太子は、一度に10人の話を聞き分けた？（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Clue7 = () => (
	<SceneFrame captions={c} voice="Clue7" label="第7の手がかり" title="聖徳太子は、一度に10人の話を聞き分けた？">
			<Beat name="聖徳太子といえば、一度に10人の" captions={c} from={0} startMs={0} endMs={6227}>
				<TenVoices />
				<Emphasis text={"一度に[10人]"} variant="slide" />
			</Beat>
			<Beat name="この話は、日本書紀にたしかに書か" captions={c} from={0} startMs={6227} endMs={9939}>
				<InkWord word={"日本書紀に、たしかに"} />
			</Beat>
			<Beat name="日本書紀は、太子について、生まれ" captions={c} from={0} startMs={9939} endMs={17694}>
				<Quote src={"日本書紀"} text={"生れましながら能く言ふ／聖の智有り"} />
			</Beat>
			<Beat name="そして、大人になると、一度に10" captions={c} from={0} startMs={17694} endMs={30046}>
				<Shots>
					<Quote src={"日本書紀"} text={"一に十人の訴を聞きたまひて／失ちたまはずして能く弁へたまふ"} tone="gold" />
					<InkWord word={"豊聡耳"} sub={"よく聞こえる耳の皇子"} vertical />
				</Shots>
			</Beat>
			<Beat name="さらに日本書紀は、太子が、まだ起" captions={c} from={0} startMs={30046} endMs={36361}>
				<Quote src={"日本書紀"} text={"兼ねて未然を知ろしめす"} tone="stone" />
				<Emphasis text={"[未来]まで知っていた？"} variant="band" />
			</Beat>
			<Beat name="ところが、ほかの書物では、人数が" captions={c} from={0} startMs={36361} endMs={40265}>
				<NumberShot to={10} unit={"人"} caption={"日本書紀"} />
			</Beat>
			<Beat name="平安時代の上宮聖徳法王帝説や、聖" captions={c} from={0} startMs={40265} endMs={47571}>
				<NumberShot to={8} unit={"人"} caption={"上宮聖徳法王帝説・聖徳太子伝暦"} from={10} hue="#ff9b5e" />
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={47571} endMs={53229}>
				<GavelVerdict verdict="insufficient" strikeAt={62} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={53229} endMs={60222}>
				<JudgeTalk shot="court-listen" framing="right" verdict="insufficient" />
			</Beat>
			<Beat name="では、太子の不思議な話は、ほかに" captions={c} from={0} startMs={60222} endMs={65333}>
				<InkWord word={"不思議な話は、まだある"} />
			</Beat>
	</SceneFrame>
);
