import {Beat, Shots} from '../components/Beat';
import {InkWord} from '../components/ShotokuKit';
import {CourtCrowd, JuryBench, VerdictCard} from '../components/Jury';
import {SceneFrame} from '../components/SceneFrame';
import {finalDeliberationCaptions as c} from '../data/captions';
import {verdictCards} from '../data/speakers';

// FinalDeliberation（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const FinalDeliberation = () => (
	<SceneFrame captions={c} voice="FinalDeliberation">
			<Beat name="閉廷の時間だ。だが、傍聴席のざわ" captions={c} from={0} startMs={0} endMs={11091}>
				<Shots>
					<CourtCrowd />
					<JuryBench highlightEmpty dim={0.2} />
				</Shots>
			</Beat>
			<Beat name="2" captions={c} from={0} startMs={11091} endMs={40000}>
				<CourtCrowd questions={["救世観音は、なぜ\n450メートルの布で巻かれたのか", "隋に手紙を送った男の王\n多利思北孤とは、誰か", "建て直された塔の中心に\nなぜ太子の時代の木が", "母と妃と太子は\nなぜ2か月で相次いで亡くなったのか"]} at={[4, 202, 385, 613]} />
			</Beat>
			<Beat name="カード" captions={c} from={0} startMs={40000} endMs={44900}>
				<VerdictCard items={verdictCards.FinalDeliberation[0].items} />
			</Beat>
			<Beat name="この法廷の判決は、ここまでだ。最" captions={c} from={0} startMs={45010} endMs={52765}>
				<InkWord word={"最後の評決は、あなたが"} hue="#f3d58a" />
			</Beat>
			<Beat name="コメント欄に、問いの番号と、あな" captions={c} from={0} startMs={52765} endMs={58566}>
				<InkWord word={"コメント欄に、問いの番号を"} />
			</Beat>
	</SceneFrame>
);
