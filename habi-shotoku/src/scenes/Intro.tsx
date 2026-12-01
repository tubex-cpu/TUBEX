import {Beat, Shots} from '../components/Beat';
import {HiddenRecordsGap, MonksFear} from '../components/ShotokuArt';
import {InkWord, NumberShot, Quote, YearMark} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {introCaptions as c} from '../data/captions';

// Intro（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Intro = () => (
	<SceneFrame captions={c} voice="Intro">
			<Beat name="明治17年、1884年の夏。奈良" captions={c} from={0} startMs={0} endMs={6889}>
				<YearMark year={1884} text={"奈良・斑鳩の法隆寺"} sub={"明治17年の夏"} />
			</Beat>
			<Beat name="八角形のお堂、夢殿の扉の前で、僧" captions={c} from={0} startMs={6889} endMs={12809}>
				<Photo id="yumedono-1" move="in" />
				<Emphasis text={"扉の奥に、[何]が？"} variant="stamp" />
			</Beat>
			<Beat name="この扉を開ければ、災いが起こる。" captions={c} from={0} startMs={12809} endMs={18505}>
				<MonksFear />
				<Emphasis text={"開ければ[災い]が起こる"} variant="type" />
			</Beat>
			<Beat name="それでも、国から調査を頼まれてい" captions={c} from={0} startMs={18505} endMs={26931}>
				<Shots>
					<Photo id="fenollosa" move="in" />
					<Photo id="okakura" move="in" />
				</Shots>
			</Beat>
			<Beat name="中にあったのは、白い木綿の布で、" captions={c} from={0} startMs={26931} endMs={33438}>
				<Quote src={"フェノロサの記録"} text={"白い木綿の布で／ぐるぐると巻かれた／人の背丈ほどの何か"} />
			</Beat>
			<Beat name="布の長さは、およそ450メートル" captions={c} from={0} startMs={33438} endMs={40617}>
				<NumberShot to={450} unit={"メートル"} caption={"仏を巻いていた布の長さ"} />
			</Beat>
			<Beat name="飛鳥時代の仏像、救世観音。法隆寺" captions={c} from={0} startMs={40617} endMs={49150}>
				<Shots>
					<Photo id="guze-1910-2" move="up" />
					<Photo id="guze-1910-2" move="in" crop={[50, 20, 1.15]} />
				</Shots>
			</Beat>
			<Beat name="いま、この仏像は、日本に実在する" captions={c} from={0} startMs={49150} endMs={55838}>
				<InkWord word={"特級呪物"} sub={"日本に実在する？"} hue="#ff9b5e" />
			</Beat>
			<Beat name="なぜ人々は、この仏を布で巻き、封" captions={c} from={0} startMs={55838} endMs={63881}>
				<Shots>
					<HiddenRecordsGap />
					<InkWord word={"理由を書いた記録は、ない"} />
				</Shots>
				<Emphasis text={"なぜ[封じた]のか"} variant="slide" />
			</Beat>
			<Beat name="そして、この仏の姿のもとになった" captions={c} from={0} startMs={63881} endMs={69737}>
				<Photo id="toubon-kano" move="in" />
			</Beat>
			<Beat name="1万円札の顔として、誰もが知って" captions={c} from={0} startMs={69737} endMs={74355}>
				<InkWord word={"一万円札の顔"} />
			</Beat>
			<Beat name="ところが、生きていたころ、聖徳太" captions={c} from={0} startMs={74355} endMs={80051}>
				<InkWord word={"聖徳太子"} sub={"生きていたころの記録に、この名はない"} vertical />
			</Beat>
			<Beat name="中国の歴史書は、このころの倭の王" captions={c} from={0} startMs={80051} endMs={89801}>
				<Shots>
					<Quote src={"隋書"} text={"倭の王には／妻がいる"} tone="stone" />
					<ReliefMap view="eastasia" pins={[{at: P.choan, name: "隋", big: true, t: 12}, {at: P.asuka, name: "倭", t: 26}]} />
				</Shots>
			</Beat>
			<Beat name="日本書紀は、太子が出会った不思議" captions={c} from={0} startMs={89801} endMs={98334}>
				<Shots>
					<Quote src={"日本書紀"} text={"墓を開くと／遺体は消えていた"} />
					<InkWord word={"衣だけが、残っていた"} />
				</Shots>
			</Beat>
			<Beat name="そして、建て直されたはずの法隆寺" captions={c} from={0} startMs={98334} endMs={107507}>
				<Shots>
					<Photo id="chumon-pagoda" move="in" />
					<NumberShot to={76} unit={"年前"} caption={"寺が焼ける前に切られた木"} />
				</Shots>
				<Emphasis text={"焼ける[76年]も前の木"} variant="band" />
			</Beat>
			<Beat name="それを明らかにしたのは、木の年輪" captions={c} from={0} startMs={107507} endMs={114046}>
				<InkWord word={"年輪"} sub={"切られた年を、1年単位で割り出す"} />
			</Beat>
			<Beat name="さらに2026年。焼けた法隆寺の" captions={c} from={0} startMs={114046} endMs={123390}>
				<Shots>
					<YearMark year={2026} text={"焼けた壁画の色が、よみがえる"} from={1935} />
					<InkWord word={"90年前の、ガラスの写真"} />
				</Shots>
			</Beat>
			<Beat name="封印された仏と、1万円札の偉人。" captions={c} from={0} startMs={123390} endMs={132166}>
				<Shots>
					<Photo id="guze-1910-2" move="out" crop={[50, 57, 1.1]} />
					<Photo id="toubon-kano" move="in" crop={[55, 0, 1.2]} />
				</Shots>
				<Emphasis text={"[最新の技術]が残した手がかり"} variant="stamp" />
			</Beat>
	</SceneFrame>
);
