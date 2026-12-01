import {Beat, Shots} from '../components/Beat';
import {EmptySeatQuestion} from '../components/ShotokuArt';
import {InkWord, Quote, YearMark} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {rootsStoryCaptions as c} from '../data/captions';

// RootsStory（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const RootsStory = () => (
	<SceneFrame captions={c} voice="RootsStory">
			<Beat name="では、手がかりをつないで、聖徳太" captions={c} from={0} startMs={0} endMs={5641}>
				<Photo id="nandaimon" move="in" />
				<Emphasis text={"[手がかり]をつなぐ"} variant="band" />
			</Beat>
			<Beat name="574年。厩戸という名の皇子が生" captions={c} from={0} startMs={5641} endMs={14025}>
				<Shots>
					<YearMark year={574} text={"厩戸という名の皇子"} from={560} />
					<InkWord word={"馬小屋の戸の前で"} />
				</Shots>
			</Beat>
			<Beat name="皇子は、斑鳩に宮を構え、蘇我氏と" captions={c} from={0} startMs={14025} endMs={24819}>
				<Shots>
					<Photo id="asukadera-2" move="in" />
					<ReliefMap view="eastasia" pins={[{at: P.ikaruga, name: "斑鳩", big: true, t: 12}, {at: P.choan, name: "隋", t: 26}]} lines={[{pts: [P.ikaruga, P.choan], t: 20, arrow: true}]} />
				</Shots>
				<Emphasis text={"[仏教]の国づくり"} variant="stamp" />
			</Beat>
			<Beat name="だが、隋の記録に残ったのは、皇子" captions={c} from={0} startMs={24819} endMs={32478}>
				<InkWord word={"多利思北孤"} sub={"隋の記録に残った、男の王の名"} hue="#ff9b5e" />
			</Beat>
			<Beat name="622年の2月。母と、妃と、皇子" captions={c} from={0} startMs={32478} endMs={43379}>
				<Shots>
					<YearMark year={622} text={"母と、妃と、皇子"} sub={"2か月のうちに"} from={574} />
					<InkWord word={"何の病だったのか"} />
				</Shots>
			</Beat>
			<Beat name="20年後、皇子の一族は滅び、皇子" captions={c} from={0} startMs={43379} endMs={50238}>
				<YearMark year={670} text={"寺が焼ける"} sub={"一族が滅んで、27年後"} from={643} />
			</Beat>
			<Beat name="寺は、別の場所に建て直された。そ" captions={c} from={0} startMs={50238} endMs={58131}>
				<Photo id="kondo-to" move="in" />
				<Emphasis text={"塔の中心に\n[太子の時代の木]"} variant="type" />
			</Beat>
			<Beat name="皇子が亡くなってから、およそ10" captions={c} from={0} startMs={58131} endMs={69619}>
				<Shots>
					<Photo id="tamamushi-interior" move="in" />
					<Quote src={"日本書紀が描いた皇子"} text={"十人の訴えを聞き分け／未来を知り／聖人を見抜く"} tone="gold" />
				</Shots>
				<Emphasis text={"[聖人]として描かれた"} variant="slide" />
			</Beat>
			<Beat name="そして、聖徳という呼び名が贈られ" captions={c} from={0} startMs={69619} endMs={73011}>
				<InkWord word={"聖徳"} vertical hue="#f3d58a" />
			</Beat>
			<Beat name="さらに時がたつと、人々は、皇子を" captions={c} from={0} startMs={73011} endMs={82195}>
				<Shots>
					<Photo id="kurokoma-tanzan" move="in" />
					<InkWord word={"観音の化身・空飛ぶ馬・予言"} />
				</Shots>
				<Emphasis text={"[伝説]が重なる"} variant="band" />
			</Beat>
			<Beat name="皇子の宮の跡には夢殿が建ち、その" captions={c} from={0} startMs={82195} endMs={90601}>
				<Shots>
					<Photo id="yumedono-pano" move="in" />
					<InkWord word={"布に巻かれて、眠り続けた"} />
				</Shots>
				<Emphasis text={"[何百年]も眠り続けた"} variant="stamp" />
			</Beat>
			<Beat name="聖徳太子とは、何者だったのか。" captions={c} from={0} startMs={90601} endMs={93907}>
				<InkWord word={"聖徳太子とは、何者だったのか"} hue="#f3d58a" />
			</Beat>
			<Beat name="手がかりから言えるのは、斑鳩に宮" captions={c} from={0} startMs={93907} endMs={104083}>
				<Shots>
					<ReliefMap view="yamato" pins={[{at: P.ikaruga, name: "斑鳩宮", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} focus={P.ikaruga} zoom={1.25} />
					<InkWord word={"厩戸という皇子は、確かにいた"} hue="#f3d58a" />
				</Shots>
			</Beat>
			<Beat name="ここまでが、手がかりから言えるこ" captions={c} from={0} startMs={104083} endMs={112137}>
				<Shots>
					<InkWord word={"ここまでが、言えること"} />
					<InkWord word={"その先は、読み方しだい"} />
				</Shots>
			</Beat>
			<Beat name="15" captions={c} from={0} startMs={112137} endMs={132800}>
				<EmptySeatQuestion />
			</Beat>
	</SceneFrame>
);
