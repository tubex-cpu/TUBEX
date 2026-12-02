import {Beat, Shots} from '../components/Beat';
import {MonksFear} from '../components/ShotokuArt';
import {ClothLength, CursedRelic, Tableau, YenNote} from '../components/ShotokuScenes';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {introCaptions as c} from '../data/captions';

// Intro（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Intro = () => (
	<SceneFrame captions={c} voice="Intro">
			<Beat name="明治17年、1884年の夏。奈良" captions={c} from={0} startMs={0} endMs={6889}>
				<Tableau set="night" cast={[{k: "westerner", x: 520, s: 0.62, enter: "left", walk: 260}, {k: "youth", x: 340, s: 0.55, enter: "left", at: 0.1, walk: 260}]} props={[{k: "hall", x: 1400, y: 900, s: 1.15}, {k: "moon", x: 1650, y: 160, s: 1}]} cam="panL" />
			</Beat>
			<Beat name="八角形のお堂、夢殿の扉の前で、僧" captions={c} from={0} startMs={6889} endMs={12809}>
				<Photo id="yumedono-1" move="in" />
				<Emphasis text={"扉の奥に、[何]が？"} variant="stamp" />
			</Beat>
			<Beat name="この扉を開ければ、災いが起こる。" captions={c} from={0} startMs={12809} endMs={18505}>
				<MonksFear />
			</Beat>
			<Beat name="それでも、国から調査を頼まれてい" captions={c} from={0} startMs={18505} endMs={26931}>
				<Shots>
					<Photo id="fenollosa" move="in" />
					<Photo id="okakura" move="in" />
				</Shots>
			</Beat>
			<Beat name="中にあったのは、白い木綿の布で、" captions={c} from={0} startMs={26931} endMs={33438}>
				<Tableau set="templein" cast={[{k: "monk", x: 380, s: 0.6, pose: 0.8}, {k: "westerner", x: 1560, s: 0.62, flip: true, pose: 0.6}]} props={[{k: "cocoon", x: 960, y: 880, s: 0.72}, {k: "glow", x: 960, y: 520, s: 1.2}]} focus={[960, 500]} />
			</Beat>
			<Beat name="布の長さは、およそ450メートル" captions={c} from={0} startMs={33438} endMs={40617}>
				<ClothLength />
			</Beat>
			<Beat name="飛鳥時代の仏像、救世観音。法隆寺" captions={c} from={0} startMs={40617} endMs={49150}>
				<Shots>
					<Photo id="guze-1910-2" move="up" />
					<Photo id="guze-1910-2" move="in" crop={[50, 20, 1.15]} />
				</Shots>
			</Beat>
			<Beat name="いま、この仏像は、日本に実在する" captions={c} from={0} startMs={49150} endMs={55838}>
				<CursedRelic />
			</Beat>
			<Beat name="なぜ人々は、この仏を布で巻き、封" captions={c} from={0} startMs={55838} endMs={63881}>
				<Shots>
					<Tableau set="mist" props={[{k: "scroll", x: 960, y: 520, s: 1.0, v: 1, at: 0.05}]} cam="pull" />
					<Tableau set="archive" cast={[{k: "monkpray", x: 960, s: 0.55}]} props={[{k: "smoke", x: 1300, y: 900, s: 1}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="そして、この仏の姿のもとになった" captions={c} from={0} startMs={63881} endMs={69737}>
				<Photo id="toubon-kano" move="in" />
			</Beat>
			<Beat name="1万円札の顔として、誰もが知って" captions={c} from={0} startMs={69737} endMs={74355}>
				<YenNote />
			</Beat>
			<Beat name="ところが、生きていたころ、聖徳太" captions={c} from={0} startMs={74355} endMs={80051}>
				<Tableau set="village" cast={[{k: "prince", x: 980, s: 0.62, walk: -200}, {k: "prayer", x: 520, s: 0.6}, {k: "prayer", x: 1500, s: 0.6, flip: true, pose: 1}]} cam="panR" />
				<Emphasis text={"生前の名は[厩戸]"} variant="type" />
			</Beat>
			<Beat name="中国の歴史書は、このころの倭の王" captions={c} from={0} startMs={80051} endMs={89801}>
				<Shots>
					<Tableau set="sui" cast={[{k: "king", x: 960, s: 0.72}, {k: "envoybow", x: 520, s: 0.55, pose: 1}, {k: "soldier", x: 1560, s: 0.6, flip: true}]} props={[{k: "letter", x: 740, y: 560, s: 0.4, front: true, at: 0.2}]} />
					<Photo id="suiko-2" move="in" />
				</Shots>
			</Beat>
			<Beat name="日本書紀は、太子が出会った不思議" captions={c} from={0} startMs={89801} endMs={98334}>
				<Shots>
					<Tableau set="tombnight" cast={[{k: "person", x: 640, s: 0.6, enter: "left"}]} props={[{k: "mound", x: 1220, y: 820, s: 1}]} />
					<Tableau set="mist" props={[{k: "coffin", x: 960, y: 760, s: 1.2, at: 0.1}, {k: "robe", x: 960, y: 640, s: 1.2, front: true}]} focus={[960, 680]} />
				</Shots>
			</Beat>
			<Beat name="そして、建て直されたはずの法隆寺" captions={c} from={0} startMs={98334} endMs={107507}>
				<Shots>
					<Photo id="chumon-pagoda" move="in" />
					<Tableau set="night" props={[{k: "pagoda", x: 960, y: 900, s: 1.15}, {k: "glow", x: 960, y: 560, s: 0.7}]} cam="rise" focus={[960, 400]} />
				</Shots>
			</Beat>
			<Beat name="それを明らかにしたのは、木の年輪" captions={c} from={0} startMs={107507} endMs={114046}>
				<Tableau set="lab" cast={[{k: "scholar", x: 520, s: 0.7, pose: 1}]} props={[{k: "disc", x: 1080, y: 560, s: 0.95, at: 0.1}]} />
			</Beat>
			<Beat name="さらに2026年。焼けた法隆寺の" captions={c} from={0} startMs={114046} endMs={123390}>
				<Shots>
					<Tableau set="meiji" cast={[{k: "scholar", x: 1300, s: 0.66, flip: true}]} props={[{k: "camera", x: 760, y: 560, s: 0.9, at: 0.05}]} />
					<Tableau set="museum" props={[{k: "plates", x: 960, y: 640, s: 1.3, v: 7, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="封印された仏と、1万円札の偉人。" captions={c} from={0} startMs={123390} endMs={132266}>
				<Shots>
					<Photo id="guze-1910-2" move="out" crop={[50, 57, 1.1]} />
					<Photo id="toubon-kano" move="in" crop={[55, 0, 1.2]} />
				</Shots>
				<Emphasis text={"仏と太子は、[同じ人]なのか"} variant="slide" />
			</Beat>
	</SceneFrame>
);
