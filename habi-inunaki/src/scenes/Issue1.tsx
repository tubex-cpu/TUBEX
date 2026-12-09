import {Beat, Shots} from '../components/Beat';
import {DamReason, HouseCount, LakebedFestival, MenToWar, MountainWork, MovingDown, NameOrigin, Purge, RefugeFort, SnowHamlet, StoneBasin, Valley} from '../components/InunakiArt';
import {MergeLedger, MissingClipping} from '../components/InunakiNet';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {issue1Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 二つの村は、本当に存在し、地図から消されたのか？（scripts/gen_scenes_inunaki.py が scripts/inunaki_spec.py から作る。手で直さない）
export const Issue1 = () => (
	<SceneFrame captions={c} voice="Issue1" label="争点1" title="二つの村は、本当に存在し、地図から消されたのか？">
			<Beat name="まずは、福岡の犬鳴村からだ。" captions={c} from={0} startMs={0} endMs={3507}>
				<Photo id="inunaki-river" move="in" />
			</Beat>
			<Beat name="伝説では、外の世界との関わりを一" captions={c} from={0} startMs={3507} endMs={10430}>
				<Valley era="empty" houses={20} />
			</Beat>
			<Beat name="だが、福岡市の北東、久山町と宮若" captions={c} from={0} startMs={10430} endMs={22067}>
				<Shots>
					<ReliefMap view="chikuzen" pins={[{at: P.fukuokaCity, name: "福岡市", t: 12}, {at: P.hisayama, name: "久山町", t: 26}, {at: P.miyawaka, name: "宮若市", t: 40}, {at: P.inunakiPass, name: "犬鳴峠", big: true, t: 54}]} areas={[{at: P.inunakiDam, r: 30, label: "犬鳴の谷"}]} />
					<Photo id="inunaki-aerial" move="in" />
				</Shots>
			</Beat>
			<Beat name="村に残る篠崎家の墓の文字と、『犬" captions={c} from={0} startMs={22067} endMs={29939}>
				<Shots>
					<Tableau set="tombnight" props={[{k: "stele", x: 960, y: 860, s: 1.0}, {k: "moon", x: 1550, y: 180, s: 1}]} />
					<Tableau set="archive" cast={[{k: "scholarwrite", x: 1300, s: 0.66, flip: true}]} props={[{k: "scroll", x: 700, y: 520, s: 1.0, v: 4, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="1691年、元禄4年。" captions={c} from={0} startMs={29939} endMs={33662}>
				<Photo id="ashigaru" move="in" />
			</Beat>
			<Beat name="福岡藩は、御譜代組と呼ばれる足軽" captions={c} from={0} startMs={33662} endMs={39571}>
				<Tableau set="road" cast={[{k: "soldier", x: 500, s: 0.5, walk: 320}, {k: "soldier", x: 680, s: 0.5, walk: 320}, {k: "person", x: 860, s: 0.48, walk: 320}, {k: "child", x: 980, s: 0.36, walk: 320}]} cam="panL" />
			</Beat>
			<Beat name="最初の庄屋で、足軽の組頭を兼ねた" captions={c} from={0} startMs={39571} endMs={45854}>
				<Tableau set="village" cast={[{k: "elder", x: 960, s: 0.62}, {k: "soldier", x: 520, s: 0.5, pose: 1}, {k: "soldier", x: 1400, s: 0.5, flip: true}]} props={[{k: "scroll", x: 760, y: 560, s: 0.5, at: 0.2, front: true}]} />
			</Beat>
			<Beat name="移住の翌年、1692年には、峠の" captions={c} from={0} startMs={45854} endMs={59849}>
				<Shots>
					<ReliefMap view="chikuzen" pins={[{at: P.inoShrine, name: "伊野天照皇大神宮", big: true, t: 12}, {at: P.inunakiPass, name: "犬鳴峠", t: 26}]} lines={[{pts: [P.inunakiPass, P.inoShrine], color: "#f6dea0", t: 20, arrow: true}]} focus={P.inoShrine} zoom={1.6} />
					<StoneBasin />
				</Shots>
			</Beat>
			<Beat name="300年以上前、足軽たちがこの山" captions={c} from={0} startMs={59849} endMs={66910}>
				<Photo id="ashigaru-2" move="in" />
			</Beat>
			<Beat name="明治のはじめ、1872年にまとめ" captions={c} from={0} startMs={66910} endMs={78302}>
				<Shots>
					<Tableau set="archive" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "books", x: 1400, y: 900, s: 0.9}]} />
					<Valley era="edo" houses={31} />
				</Shots>
			</Beat>
			<Beat name="その内訳は、士族が3戸、もと足軽" captions={c} from={0} startMs={78302} endMs={83550}>
				<HouseCount title="1872年" groups={[{n: 3, color: "#e2bb63", label: "士族"}, {n: 28, color: "#9ab0c8", label: "もと足軽"}]} cols={11} />
			</Beat>
			<Beat name="村のすべての家が、武士と足軽の家" captions={c} from={0} startMs={83550} endMs={87305}>
				<Photo id="ashigaru" move="out" crop={[45, 45, 1.5]} />
			</Beat>
			<Beat name="ただし、『角川日本地名大辞典』は" captions={c} from={0} startMs={87305} endMs={100126}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholarwrite", x: 1300, s: 0.66, flip: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9}, {k: "paper", x: 900, y: 560, s: 0.6, at: 0.1}]} />
					<ReliefMap view="chikuzen" pins={[{at: P.wakita, name: "脇田", t: 12}, {at: P.inunakiDam, name: "犬鳴", big: true, t: 26}]} lines={[{pts: [P.wakita, P.inunakiDam], color: "#f6dea0", t: 20, arrow: true}]} focus={P.inunakiDam} zoom={1.8} />
				</Shots>
				<Emphasis text={"村の始まりは、[いつ]なのか"} variant="type" />
			</Beat>
			<Beat name="犬鳴という不思議な名前にも、いく" captions={c} from={0} startMs={100126} endMs={104691}>
				<Photo id="river-lily-1" move="in" />
			</Beat>
			<Beat name="狼が滝の上に登れず下で鳴いていた" captions={c} from={0} startMs={104691} endMs={109235}>
				<NameOrigin kind="wolf" />
			</Beat>
			<Beat name="猟師の犬が化け物に殺されたから、" captions={c} from={0} startMs={109235} endMs={113278}>
				<NameOrigin kind="hunter" />
			</Beat>
			<Beat name="だが、猟師と犬の話は、大阪府泉佐" captions={c} from={0} startMs={113278} endMs={120190}>
				<ReliefMap view="japan2" pins={[{at: P.inunakiJ, name: "犬鳴（福岡）", big: true, t: 12}, {at: P.izumisano, name: "犬鳴山（大阪）", t: 26}]} zoom={1.3} />
			</Beat>
			<Beat name="一方で、古い時代の役職「稲置」の" captions={c} from={0} startMs={120190} endMs={129278}>
				<Shots>
					<NameOrigin kind="inaki" />
					<Photo id="wolf" move="in" />
				</Shots>
			</Beat>
			<Beat name="筑前の言葉では、犬を「いん」と呼" captions={c} from={0} startMs={129278} endMs={133470}>
				<NameOrigin kind="dialect" />
			</Beat>
			<Beat name="江戸時代の学者・貝原益軒がまとめ" captions={c} from={0} startMs={133470} endMs={146131}>
				<Shots>
					<Photo id="ekiken" move="in" />
					<Tableau set="mountain" props={[{k: "moon", x: 1500, y: 200, s: 1}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="では、足軽たちの村は、外の世界と" captions={c} from={0} startMs={146131} endMs={151614}>
				<Photo id="inunaki-aerial" move="out" crop={[50, 50, 1.5]} />
			</Beat>
			<Beat name="記録に残る姿は、まるで逆だ。" captions={c} from={0} startMs={151614} endMs={154889}>
				<Tableau set="village" cast={[{k: "person", x: 600, s: 0.55, walk: 200}, {k: "woman", x: 1200, s: 0.55, flip: true}, {k: "child", x: 1400, s: 0.4}]} cam="panR" />
			</Beat>
			<Beat name="足軽たちの務めは、藩の森を守り、" captions={c} from={0} startMs={154889} endMs={159966}>
				<MountainWork kind="forest" />
			</Beat>
			<Beat name="村では炭が焼かれ、鞍手紙と呼ばれ" captions={c} from={0} startMs={159966} endMs={164393}>
				<Shots>
					<MountainWork kind="charcoal" />
					<Photo id="washi" move="in" />
				</Shots>
			</Beat>
			<Beat name="1748年には、幕府から下げ渡さ" captions={c} from={0} startMs={164393} endMs={176403}>
				<Shots>
					<Photo id="ginseng" move="in" />
					<MountainWork kind="ginseng" />
				</Shots>
			</Beat>
			<Beat name="幕末の1854年には、藩が山の中" captions={c} from={0} startMs={176403} endMs={182793}>
				<Shots>
					<Photo id="tatara" move="in" />
					<MountainWork kind="tatara" />
				</Shots>
			</Beat>
			<Beat name="明治の西南戦争では、村の成人の男" captions={c} from={0} startMs={182793} endMs={192606}>
				<Shots>
					<Photo id="seinan" move="in" />
					<MenToWar />
					<Valley era="meiji" houses={26} />
				</Shots>
			</Beat>
			<Beat name="1953年には、40戸の家がこの" captions={c} from={0} startMs={192606} endMs={200094}>
				<Shots>
					<Valley era="showa" houses={36} />
					<Photo id="bunko-class" move="in" />
				</Shots>
			</Beat>
			<Beat name="外と断絶した村ではない。" captions={c} from={0} startMs={200094} endMs={202526}>
				<Photo id="bunko-class" move="out" crop={[50, 40, 1.5]} />
			</Beat>
			<Beat name="さらに幕末の1865年、この山奥" captions={c} from={0} startMs={202526} endMs={211849}>
				<Shots>
					<Photo id="gobekkan" move="in" />
					<RefugeFort mode="lord" />
				</Shots>
			</Beat>
			<Beat name="険しい山が天然の砦になる犬鳴の谷" captions={c} from={0} startMs={211849} endMs={219219}>
				<Photo id="kato-shisho" move="in" />
			</Beat>
			<Beat name="いまも大手門や搦手門の跡、高い石" captions={c} from={0} startMs={219219} endMs={229513}>
				<Shots>
					<Photo id="gobekkan" move="out" crop={[40, 60, 1.5]} />
					<RefugeFort mode="plan" />
				</Shots>
			</Beat>
			<Beat name="だが、この逃げ城は完成したその年" captions={c} from={0} startMs={229513} endMs={236009}>
				<Photo id="kuroda" move="in" />
			</Beat>
			<Beat name="対立していた佐幕派が、「加藤司書" captions={c} from={0} startMs={236009} endMs={244435}>
				<Shots>
					<Purge mode="accuse" />
					<Photo id="fukuoka-castle" move="in" />
				</Shots>
			</Beat>
			<Beat name="藩主は勤王派を厳しく処罰した。" captions={c} from={0} startMs={244435} endMs={247454}>
				<Photo id="kuroda-2" move="in" />
			</Beat>
			<Beat name="「乙丑の獄」と呼ばれる大粛清だ。" captions={c} from={0} startMs={247454} endMs={250899}>
				<Photo id="kato-shisho" move="out" crop={[50, 35, 1.5]} />
			</Beat>
			<Beat name="捕らえられた者は140人を超え、" captions={c} from={0} startMs={250899} endMs={260969}>
				<Shots>
					<Purge mode="purge" />
					<Photo id="kato-stele" move="in" />
				</Shots>
			</Beat>
			<Beat name="そんな深い歴史を刻んだ犬鳴谷村が" captions={c} from={0} startMs={260969} endMs={268702}>
				<Photo id="inunaki-dam" move="in" />
			</Beat>
			<Beat name="1953年の豪雨被害と、1966" captions={c} from={0} startMs={268702} endMs={278931}>
				<Shots>
					<DamReason kind="rain" />
					<DamReason kind="drought" />
				</Shots>
			</Beat>
			<Beat name="1983年から翌年にかけて補償が" captions={c} from={0} startMs={278931} endMs={287838}>
				<Shots>
					<MovingDown />
					<Photo id="miyawaka-aerial" move="in" />
				</Shots>
			</Beat>
			<Beat name="補償の中身は、住まいが28戸、神" captions={c} from={0} startMs={287838} endMs={295571}>
				<HouseCount groups={[{n: 28, color: "#9ab0c8", label: "住まい"}, {n: 1, color: "#d9442e", label: "神社", icon: "shrine"}, {n: 1, color: "#e2bb63", label: "公民館", icon: "hall"}, {n: 1, color: "#8fd09a", label: "小学校", icon: "school"}]} cols={11} />
			</Beat>
			<Beat name="総事業費は248億円にのぼる。" captions={c} from={0} startMs={295571} endMs={299113}>
				<Photo id="inunaki-dam-2" move="in" />
			</Beat>
			<Beat name="1703年に建てられた村の守り神" captions={c} from={0} startMs={299113} endMs={306142}>
				<MovingDown shrine />
			</Beat>
			<Beat name="1987年10月から、村人たちが" captions={c} from={0} startMs={306142} endMs={312926}>
				<ReliefMap view="chikuzen" pins={[{at: P.inunakiDam, name: "犬鳴の谷", t: 12}, {at: P.wakita, name: "脇田", big: true, t: 26}]} lines={[{pts: [P.inunakiDam, P.wakita], color: "#e2bb63", t: 20, arrow: true}]} focus={P.wakita} zoom={1.8} />
			</Beat>
			<Beat name="そして1992年8月。" captions={c} from={0} startMs={312926} endMs={316126}>
				<Photo id="river-lily-2" move="in" />
			</Beat>
			<Beat name="水をためる前の空っぽの湖の底で、" captions={c} from={0} startMs={316126} endMs={322718}>
				<LakebedFestival />
			</Beat>
			<Beat name="かつての村の道や家の跡の上を、人" captions={c} from={0} startMs={322718} endMs={327998}>
				<Photo id="shimotani-bridge" move="in" />
			</Beat>
			<Beat name="その4か月後、1992年12月に" captions={c} from={0} startMs={327998} endMs={336606}>
				<Shots>
					<Valley era="flood" houses={24} />
					<Photo id="inunaki-dam" move="out" crop={[60, 50, 1.4]} />
				</Shots>
			</Beat>
			<Beat name="ダム湖には、逃げ城を推し切腹した" captions={c} from={0} startMs={336606} endMs={344201}>
				<Valley era="lake" houses={0} />
			</Beat>
			<Beat name="そして、いまの地図を開いても、宮" captions={c} from={0} startMs={344201} endMs={352041}>
				<ReliefMap view="inunaki" pins={[{at: P.inunakiDam, name: "大字犬鳴", big: true, t: 12}, {at: P.oldTunnel, name: "旧犬鳴トンネル", t: 26}]} zoom={1.15} />
			</Beat>
			<Beat name="犬鳴ダム管理所の住所も、宮若市犬" captions={c} from={0} startMs={352041} endMs={356926}>
				<Photo id="inunaki-dam-2" move="out" crop={[30, 40, 1.5]} />
			</Beat>
			<Beat name="消えたのは、名前ではない。" captions={c} from={0} startMs={356926} endMs={359443}>
				<Valley era="empty" houses={12} />
			</Beat>
			<Beat name="ダムに沈んだ28戸の家々と、人の" captions={c} from={0} startMs={359443} endMs={364105}>
				<Photo id="inunaki-aerial" move="in" crop={[45, 55, 1.6]} />
			</Beat>
			<Beat name="では、一方の青森・杉沢村はどうか" captions={c} from={0} startMs={364105} endMs={368286}>
				<Photo id="abandoned-1" move="in" />
			</Beat>
			<Beat name="伝説では、惨劇のあととなりの村に" captions={c} from={0} startMs={368286} endMs={375689}>
				<Tableau set="mist" props={[{k: "hall", x: 960, y: 860, s: 0.8}]} cam="pull" />
				<Emphasis text={"[誰]が消したのか"} variant="slide" />
			</Beat>
			<Beat name="だが、青森県が公開している市町村" captions={c} from={0} startMs={375689} endMs={384371}>
				<Shots>
					<MergeLedger mode="aomori" />
					<Tableau set="archive" cast={[{k: "scholar", x: 1300, s: 0.62, flip: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9}]} />
				</Shots>
			</Beat>
			<Beat name="青森県内に「杉沢」という地名はい" captions={c} from={0} startMs={384371} endMs={391795}>
				<ReliefMap view="tsugaru" pins={[{at: P.aomoriCity, name: "青森市", t: 12}, {at: P.hirosaki, name: "弘前市", t: 26}]} />
			</Beat>
			<Beat name="ところが、「杉沢村」という名前の" captions={c} from={0} startMs={391795} endMs={397769}>
				<ReliefMap view="japan2" pins={[{at: P.mitsuke, name: "新潟県見附市", big: true, t: 12}, {at: P.kosugi, name: "青森", t: 26}]} />
			</Beat>
			<Beat name="新潟県の南蒲原郡だ。" captions={c} from={0} startMs={397769} endMs={400510}>
				<Photo id="mitsuke" move="in" />
			</Beat>
			<Beat name="1889年に生まれ、1901年に" captions={c} from={0} startMs={400510} endMs={408947}>
				<Shots>
					<MergeLedger mode="niigata" />
					<Tableau set="meiji" cast={[{k: "elder", x: 760, s: 0.62}]} props={[{k: "paper", x: 1200, y: 560, s: 0.6, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="現在の新潟県見附市杉澤町にあたる" captions={c} from={0} startMs={408947} endMs={412574}>
				<Photo id="mitsuke" move="out" crop={[30, 50, 1.6]} />
			</Beat>
			<Beat name="となりの村と合わさって地図から消" captions={c} from={0} startMs={412574} endMs={416265}>
				<Tableau set="night" props={[{k: "hall", x: 960, y: 880, s: 0.7}, {k: "moon", x: 1500, y: 200, s: 1}]} cam="pull" />
			</Beat>
			<Beat name="その姿は伝説と半分だけ重なるが、" captions={c} from={0} startMs={416265} endMs={420947}>
				<Tableau set="mountain" cast={[{k: "person", x: 960, s: 0.5, gone: 0.7}]} />
			</Beat>
			<Beat name="では、青森の杉沢村にモデルはある" captions={c} from={0} startMs={420947} endMs={424883}>
				<Photo id="aomori-airport" move="in" />
			</Beat>
			<Beat name="ネットの記事の多くは、青森空港の" captions={c} from={0} startMs={424883} endMs={434046}>
				<Shots>
					<ReliefMap view="tsugaru" pins={[{at: P.kosugi, name: "小杉", big: true, t: 12}, {at: P.aomoriAirport, name: "青森空港", t: 26}]} focus={P.kosugi} zoom={1.5} />
					<Tableau set="village" cast={[{k: "elder", x: 700, s: 0.6}, {k: "woman", x: 1250, s: 0.58, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="地元の人々がそこへ行くことを「杉" captions={c} from={0} startMs={434046} endMs={441950}>
				<Shots>
					<Tableau set="road" cast={[{k: "person", x: 700, s: 0.55, walk: 300}, {k: "woman", x: 900, s: 0.52, walk: 300}]} cam="panR" />
					<Tableau set="palace" cast={[{k: "elder", x: 960, s: 0.62}]} props={[{k: "scroll", x: 1300, y: 560, s: 0.5, at: 0.2}]} />
				</Shots>
			</Beat>
			<Beat name="戦後も電気が通らず、雪害も重なっ" captions={c} from={0} startMs={441950} endMs={449939}>
				<SnowHamlet />
			</Beat>
			<Beat name="だが、廃村の年は記事によって昭和" captions={c} from={0} startMs={449939} endMs={457310}>
				<Tableau set="study" props={[{k: "paper", x: 760, y: 560, s: 0.7, at: 0.05}, {k: "paper", x: 1160, y: 560, s: 0.7, at: 0.2}]} />
			</Beat>
			<Beat name="2000年9月に地元紙が「杉沢村" captions={c} from={0} startMs={457310} endMs={470697}>
				<Shots>
					<MissingClipping />
					<Photo id="iwaki" move="in" />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={470697} endMs={479384}>
				<GavelVerdict verdict="proven" strikeAt={84} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={479384} endMs={486259}>
				<JudgeTalk shot="court-think" framing="face" verdict="refuted" />
			</Beat>
			<Beat name="一方、青森の杉沢村が地図から消さ" captions={c} from={0} startMs={486259} endMs={491998}>
				<JudgeTalk shot="court-listen" framing="left" verdict="refuted" />
			</Beat>
			<Beat name="はじめから記録に名前がないのだ。" captions={c} from={0} startMs={491998} endMs={494547}>
				<JudgeTalk shot="court-think" framing="right" verdict="refuted" />
			</Beat>
			<Beat name="小杉集落がモデルだという説は「証" captions={c} from={0} startMs={494547} endMs={499345}>
				<JudgeTalk shot="court-verdict" framing="face" verdict="insufficient" />
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Issue1} from={75} to={79} card={verdictCards.Issue1[0]} />
			<Beat name="その「血の匂い」の正体を、次の争" captions={c} from={0} startMs={533405} endMs={539666}>
				<Photo id="abandoned-2" move="in" />
			</Beat>
	</SceneFrame>
);
