import {Beat, Shots} from '../components/Beat';
import {LegendSign, OldTunnel, Valley, WarningSigns} from '../components/InunakiArt';
import {AnonWriter, ArchiveStack, AxeMen, BoardScreen, CinemaHall, CoalEscape, LogRuler, LonePass, OstensionLoop, RequestPage, SummerTV, TaxiHaunted, TimeWarp, VanishingNames} from '../components/InunakiNet';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {issue3Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 伝説は、誰がどうやって育てたのか？（scripts/gen_scenes_inunaki.py が scripts/inunaki_spec.py から作る。手で直さない）
export const Issue3 = () => (
	<SceneFrame captions={c} voice="Issue3" label="争点3" title="伝説は、誰がどうやって育てたのか？">
			<Beat name="ここからは、二つの伝説が「誰の手" captions={c} from={0} startMs={0} endMs={8201}>
				<Shots>
					<Photo id="crt" move="in" />
					<Tableau set="lab" cast={[{k: "person", x: 1300, s: 0.6, flip: true}]} props={[{k: "screen", x: 700, y: 560, s: 0.8, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="まず、犬鳴村の代名詞、「この先、" captions={c} from={0} startMs={8201} endMs={15422}>
				<LegendSign text="この先、／日本国憲法／つうじません" />
			</Beat>
			<Beat name="のちに「日本国憲法は通用せず」と" captions={c} from={0} startMs={15422} endMs={23977}>
				<Shots>
					<LegendSign text="この先、／日本国憲法は／通用せず" />
					<Tableau set="mountain" props={[{k: "gate", x: 960, y: 880, s: 0.9}]} />
				</Shots>
			</Beat>
			<Beat name="怪談研究家の吉田悠軌は、2020" captions={c} from={0} startMs={23977} endMs={32841}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholar", x: 1300, s: 0.66, flip: true}]} props={[{k: "paper", x: 600, y: 560, s: 0.7, at: 0.05}]} />
					<Photo id="imac" move="in" />
				</Shots>
			</Beat>
			<Beat name="確かめられる最も古いネットの記録" captions={c} from={0} startMs={32841} endMs={44606}>
				<Shots>
					<Photo id="imac" move="out" crop={[50, 40, 1.5]} />
					<BoardScreen title="犬鳴峠" posts={[["名無しさん", "［1999年10月30日　スレッドが立つ］"], ["名無しさん", "［調査依頼ページの文章を転載］"]]} />
				</Shots>
			</Beat>
			<Beat name="そこには、日本テレビの番組『特命" captions={c} from={0} startMs={44606} endMs={55390}>
				<Shots>
					<RequestPage />
					<Tableau set="lab" cast={[{k: "person", x: 700, s: 0.6}]} props={[{k: "screen", x: 1250, y: 560, s: 0.8, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="依頼者は匿名希望の誰か。" captions={c} from={0} startMs={55390} endMs={58003}>
				<AnonWriter />
			</Beat>
			<Beat name="お題は「日本に在って、日本でない" captions={c} from={0} startMs={58003} endMs={61779}>
				<Tableau set="mist" props={[{k: "gate", x: 960, y: 860, s: 1.0}]} cam="pull" />
			</Beat>
			<Beat name="あぜ道の先に地図にない村があり、" captions={c} from={0} startMs={61779} endMs={70227}>
				<Shots>
					<Tableau set="road" props={[{k: "gate", x: 1300, y: 900, s: 0.6}]} cam="panL" />
					<Tableau set="night" props={[{k: "lantern", x: 960, y: 700, s: 0.8}]} />
				</Shots>
			</Beat>
			<Beat name="知り合いが車で行くと、4、5人の" captions={c} from={0} startMs={70227} endMs={76126}>
				<AxeMen />
			</Beat>
			<Beat name="いまも語り継がれる犬鳴村の要素は" captions={c} from={0} startMs={76126} endMs={82153}>
				<Photo id="crt" move="out" crop={[50, 50, 1.5]} />
			</Beat>
			<Beat name="では、立て札そのものは実在したの" captions={c} from={0} startMs={82153} endMs={85747}>
				<Tableau set="mountain" props={[{k: "gate", x: 960, y: 880, s: 0.7}]} cam="pull" />
				<Emphasis text={"立て札は、[本当]にあったのか"} variant="type" />
			</Beat>
			<Beat name="福岡出身で心霊スポットのサイトを" captions={c} from={0} startMs={85747} endMs={100489}>
				<Shots>
					<OldTunnel state="open" extra="kimodameshi" cam="pan" />
					<Tableau set="study" cast={[{k: "person", x: 700, s: 0.6}]} props={[{k: "screen", x: 1250, y: 560, s: 0.8, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="困った地元の人たちは「監視カメラ" captions={c} from={0} startMs={100489} endMs={111390}>
				<Shots>
					<WarningSigns />
					<Tableau set="village" cast={[{k: "elder", x: 700, s: 0.6}, {k: "person", x: 1250, s: 0.58, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="だが、塚本が現地を訪ねた1996" captions={c} from={0} startMs={111390} endMs={118750}>
				<WarningSigns removed />
			</Beat>
			<Beat name="吉田は、この住民たちの警告看板が" captions={c} from={0} startMs={118750} endMs={126505}>
				<LegendSign text="この先／立入禁止" rumor />
			</Beat>
			<Beat name="さらに2000年9月の読売新聞西" captions={c} from={0} startMs={126505} endMs={142931}>
				<Shots>
					<Tableau set="archive" props={[{k: "paper", x: 960, y: 560, s: 0.8, at: 0.05}]} />
					<Tableau set="mountain" cast={[{k: "person", x: 700, s: 0.5}]} props={[{k: "hall", x: 1250, y: 880, s: 0.6}]} />
					<Tableau set="night" props={[{k: "hall", x: 960, y: 880, s: 0.5}, {k: "lantern", x: 1100, y: 760, s: 0.5}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="しかし、憲法の立て札が実在したこ" captions={c} from={0} startMs={142931} endMs={150633}>
				<Tableau set="archive" props={[{k: "camera", x: 960, y: 560, s: 0.9, at: 0.05}]} cam="pull" />
			</Beat>
			<Beat name="では、たった一つの書き込みから始" captions={c} from={0} startMs={150633} endMs={157971}>
				<Photo id="crt" move="in" crop={[30, 30, 1.6]} />
			</Beat>
			<Beat name="2026年7月4日と5日、京都の" captions={c} from={0} startMs={157971} endMs={166611}>
				<Shots>
					<Photo id="ritsumeikan" move="in" />
					<ReliefMap view="japan2" pins={[{at: P.kyoto, name: "立命館大学（京都）", big: true, t: 12}, {at: P.wakayama, name: "和歌山大学", t: 26}]} zoom={1.6} />
				</Shots>
			</Beat>
			<Beat name="学生研究発表36件の中から最優秀" captions={c} from={0} startMs={166611} endMs={178985}>
				<Shots>
					<Photo id="wakayama-u" move="in" />
					<Tableau set="lab" cast={[{k: "scholarwrite", x: 1300, s: 0.66, flip: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9}]} />
				</Shots>
			</Beat>
			<Beat name="北岡は、2ちゃんねる、現在の5ち" captions={c} from={0} startMs={178985} endMs={190526}>
				<Shots>
					<LogRuler />
					<Photo id="imac" move="in" crop={[60, 50, 1.6]} />
				</Shots>
			</Beat>
			<Beat name="消えたサイトはウェイバックマシン" captions={c} from={0} startMs={190526} endMs={204009}>
				<Shots>
					<ArchiveStack />
					<OstensionLoop />
				</Shots>
			</Beat>
			<Beat name="一つ目は、1999年。" captions={c} from={0} startMs={204009} endMs={207411}>
				<BoardScreen title="犬鳴村" posts={[["名無しさん", "［転載された依頼文］"]]} />
			</Beat>
			<Beat name="『特命リサーチ200X』の文章が" captions={c} from={0} startMs={207411} endMs={216809}>
				<Shots>
					<BoardScreen title="犬鳴村" posts={[["名無しさん", "［転載された依頼文］"], ["名無しさん", "誰か現地へ行ってこい"]]} highlight={1} />
					<Tableau set="road" cast={[{k: "youth", x: 600, s: 0.5, walk: 300}, {k: "youth", x: 760, s: 0.5, walk: 300}]} cam="panR" />
				</Shots>
			</Beat>
			<Beat name="実際に行った人は「日の丸ハウス」" captions={c} from={0} startMs={216809} endMs={229961}>
				<Shots>
					<Tableau set="mountain" props={[{k: "hall", x: 1200, y: 860, s: 0.8}, {k: "banner", x: 1300, y: 600, s: 0.6}]} cam="pull" />
					<BoardScreen title="犬鳴村" posts={[["ホッケウルフ", "［デジカメの写真つきの報告］"]]} highlight={0} />
				</Shots>
			</Beat>
			<Beat name="その報告が、また次の訪問者を生ん" captions={c} from={0} startMs={229961} endMs={233651}>
				<OldTunnel state="open" extra="kimodameshi" cam="pull" />
			</Beat>
			<Beat name="二つ目は、2001年。" captions={c} from={0} startMs={233651} endMs={236169}>
				<BoardScreen title="犬鳴峠（2001年）" posts={[["あてん", "［探索の様子を書き込む］"]]} dark />
			</Beat>
			<Beat name="「あてん」と名乗る人物が、まるで" captions={c} from={0} startMs={236169} endMs={247049}>
				<Shots>
					<BoardScreen title="犬鳴峠（2001年）" posts={[["あてん", "［探索の様子を書き込む］"], ["あてん", "［さらに書き込む］"], ["凡人", "［峠へ向かう］"]]} />
					<LonePass />
				</Shots>
			</Beat>
			<Beat name="ところが、あてんは途中で「ネタで" captions={c} from={0} startMs={247049} endMs={251774}>
				<BoardScreen title="犬鳴峠（2001年）" posts={[["あてん", "［探索の様子を書き込む］"], ["あてん", "ネタでした"]]} highlight={1} />
			</Beat>
			<Beat name="作り話だったのだ。" captions={c} from={0} startMs={251774} endMs={253769}>
				<Tableau set="mist" cast={[{k: "person", x: 960, s: 0.6}]} cam="pull" />
				<Emphasis text={"[作り話]が、人を呼ぶ"} variant="slide" />
			</Beat>
			<Beat name="凡人は峠にひとり取り残されたが、" captions={c} from={0} startMs={253769} endMs={265161}>
				<Shots>
					<LonePass arrive />
					<Tableau set="night" cast={[{k: "youth", x: 600, s: 0.5}, {k: "person", x: 800, s: 0.52}, {k: "youth", x: 1100, s: 0.5, flip: true}, {k: "person", x: 1300, s: 0.52, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="北岡は、現地に行ってもいないのに" captions={c} from={0} startMs={265161} endMs={274974}>
				<Shots>
					<Tableau set="lab" cast={[{k: "scholarwrite", x: 1100, s: 0.7}]} props={[{k: "screen", x: 600, y: 560, s: 0.8, at: 0.05}]} />
					<Tableau set="study" cast={[{k: "person", x: 1300, s: 0.6, flip: true}]} props={[{k: "paper", x: 700, y: 560, s: 0.6, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="三つ目は、2020年から2025" captions={c} from={0} startMs={274974} endMs={278910}>
				<Photo id="imac" move="out" crop={[40, 60, 1.5]} />
			</Beat>
			<Beat name="2020年2月7日、清水崇監督の" captions={c} from={0} startMs={278910} endMs={289321}>
				<Shots>
					<CinemaHall />
					<Tableau set="museum" cast={[{k: "person", x: 700, s: 0.55}, {k: "woman", x: 1250, s: 0.55, flip: true}]} props={[{k: "screen", x: 960, y: 520, s: 1.0}]} />
				</Shots>
			</Beat>
			<Beat name="宮若市は公式ページに「映画『犬鳴" captions={c} from={0} startMs={289321} endMs={299998}>
				<Shots>
					<ReliefMap view="chikuzen" pins={[{at: P.miyawaka, name: "宮若市", big: true, t: 12}, {at: P.oldTunnel, name: "旧犬鳴トンネル", t: 26}]} />
					<Tableau set="study" props={[{k: "screen", x: 960, y: 560, s: 1.0, at: 0.05}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="地元には映画の舞台を巡るタクシー" captions={c} from={0} startMs={299998} endMs={312873}>
				<Shots>
					<TaxiHaunted />
					<OldTunnel state="fenced" extra="ghost" />
				</Shots>
			</Beat>
			<Beat name="動画配信者たちが次々に現地を訪れ" captions={c} from={0} startMs={312873} endMs={327006}>
				<Shots>
					<OldTunnel state="fenced" extra="stickers" />
					<Tableau set="night" cast={[{k: "youth", x: 760, s: 0.55}, {k: "youth", x: 1200, s: 0.55, flip: true}]} props={[{k: "camera", x: 960, y: 700, s: 0.5}]} />
				</Shots>
			</Beat>
			<Beat name="北岡はこう結論づける。" captions={c} from={0} startMs={327006} endMs={329353}>
				<Tableau set="lab" cast={[{k: "scholar", x: 1300, s: 0.66, flip: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9}]} />
			</Beat>
			<Beat name="犬鳴村の伝説は、現地へ行った人だ" captions={c} from={0} startMs={329353} endMs={345609}>
				<Shots>
					<Tableau set="village" cast={[{k: "person", x: 400, s: 0.5}, {k: "youth", x: 700, s: 0.5}, {k: "woman", x: 1000, s: 0.5}, {k: "person", x: 1300, s: 0.5, flip: true}, {k: "youth", x: 1600, s: 0.5, flip: true}]} />
					<Tableau set="study" cast={[{k: "scholarwrite", x: 1300, s: 0.66, flip: true}]} props={[{k: "screen", x: 700, y: 560, s: 0.7, at: 0.05}]} />
					<Tableau set="night" cast={[{k: "person", x: 800, s: 0.55}, {k: "woman", x: 1100, s: 0.55, flip: true}]} props={[{k: "screen", x: 960, y: 560, s: 0.6, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="一方で、立教大学大学院の研究者・" captions={c} from={0} startMs={345609} endMs={363966}>
				<Shots>
					<CoalEscape />
					<Tableau set="burning" props={[{k: "fire", x: 960, y: 860, s: 0.8}]} />
					<Valley era="edo" houses={20} />
				</Shots>
			</Beat>
			<Beat name="では、一方の杉沢村は、どうやって" captions={c} from={0} startMs={363966} endMs={369331}>
				<ReliefMap view="tsugaru" pins={[{at: P.aomoriCity, name: "青森", t: 12}, {at: P.kosugi, name: "小杉", t: 26}, {at: P.hirosaki, name: "弘前", t: 40}]} zoom={1.2} />
			</Beat>
			<Beat name="1997年7月にネット掲示板に書" captions={c} from={0} startMs={369331} endMs={377502}>
				<Shots>
					<BoardScreen title="杉沢村" posts={[["名無しさん", "［1997年7月の書き込み？］"]]} dark />
					<Photo id="imac" move="out" crop={[50, 50, 1.5]} />
				</Shots>
			</Beat>
			<Beat name="全国に広まった決定的なきっかけは" captions={c} from={0} startMs={377502} endMs={382249}>
				<Tableau set="road" cast={[{k: "child", x: 900, s: 0.4}, {k: "woman", x: 1100, s: 0.55}]} cam="panR" />
			</Beat>
			<Beat name="2000年8月、雑誌『ダークサイ" captions={c} from={0} startMs={382249} endMs={390665}>
				<Shots>
					<SummerTV mode="magazine" />
					<Tableau set="study" cast={[{k: "person", x: 1300, s: 0.6, flip: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9}]} />
				</Shots>
			</Beat>
			<Beat name="そして同じ夏、2000年8月24" captions={c} from={0} startMs={390665} endMs={401683}>
				<Shots>
					<Photo id="fuji-tv" move="in" />
					<SummerTV mode="tv" />
				</Shots>
			</Beat>
			<Beat name="番組は何度かにわたって杉沢村を追" captions={c} from={0} startMs={401683} endMs={412147}>
				<Shots>
					<TimeWarp />
					<Tableau set="mist" props={[{k: "hall", x: 960, y: 860, s: 0.7}, {k: "glow", x: 960, y: 600, s: 0.8}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="さらにライターの穂積昭雪は、もう" captions={c} from={0} startMs={412147} endMs={417481}>
				<Tableau set="study" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "paper", x: 1300, y: 560, s: 0.6, at: 0.1}]} />
			</Beat>
			<Beat name="1999年の法改正から全国で進ん" captions={c} from={0} startMs={417481} endMs={424435}>
				<VanishingNames />
			</Beat>
			<Beat name="数多くの村が地図から名前を消して" captions={c} from={0} startMs={424435} endMs={428019}>
				<Tableau set="road" cast={[{k: "elder", x: 960, s: 0.6, walk: -300}]} cam="panL" />
			</Beat>
			<Beat name="杉沢村の伝説が注目を集めたのは、" captions={c} from={0} startMs={428019} endMs={434121}>
				<Tableau set="night" props={[{k: "hall", x: 760, y: 880, s: 0.6}, {k: "hall", x: 1200, y: 880, s: 0.5}]} cam="pull" />
				<Emphasis text={"[消える村]と、生まれる村"} variant="band" />
			</Beat>
			<Beat name="なお、「犬鳴村は杉沢村をまねて作" captions={c} from={0} startMs={434121} endMs={439550}>
				<ReliefMap view="japan2" pins={[{at: P.inunakiJ, name: "犬鳴村", t: 12}, {at: P.kosugi, name: "杉沢村", big: true, t: 26}]} lines={[{pts: [P.kosugi, P.inunakiJ], color: "#f6dea0", t: 20, arrow: true}]} zoom={1.05} />
			</Beat>
			<Beat name="だが、確かめられる記録の上では、" captions={c} from={0} startMs={439550} endMs={452681}>
				<Shots>
					<Tableau set="archive" props={[{k: "scroll", x: 760, y: 520, s: 0.9, v: 5, at: 0.05}, {k: "scroll", x: 1200, y: 520, s: 0.9, v: 8, at: 0.3}]} />
					<Tableau set="study" cast={[{k: "scholar", x: 700, s: 0.64}]} props={[{k: "paper", x: 1250, y: 560, s: 0.6, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="ただし、杉沢村の1997年の書き" captions={c} from={0} startMs={452681} endMs={462259}>
				<Shots>
					<Tableau set="mist" props={[{k: "paper", x: 960, y: 560, s: 0.7, at: 0.05}]} cam="pull" />
					<Tableau set="night" cast={[{k: "person", x: 960, s: 0.55}]} props={[{k: "moon", x: 1500, y: 200, s: 1}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={462259} endMs={473933}>
				<GavelVerdict verdict="proven" strikeAt={85} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={473933} endMs={476862}>
				<JudgeTalk shot="court-think" framing="face" verdict="refuted" />
			</Beat>
			<Beat name="杉沢村が2000年夏の雑誌とテレ" captions={c} from={0} startMs={476862} endMs={482323}>
				<JudgeTalk shot="court-listen" framing="left" verdict="proven" />
			</Beat>
			<Beat name="ただし、憲法の立て札の実在は「証" captions={c} from={0} startMs={482323} endMs={486825}>
				<JudgeTalk shot="court-think" framing="right" verdict="insufficient" />
			</Beat>
			<Beat name="土地の記憶とネットの想像のどちら" captions={c} from={0} startMs={486825} endMs={495227}>
				<Shots>
					<JudgeTalk shot="court-verdict" framing="face" verdict="pending" />
					<JudgeTalk shot="court-listen" framing="right" verdict="pending" />
				</Shots>
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Issue3} from={60} to={65} card={verdictCards.Issue3[0]} />
			<Beat name="これで、すべての手がかりがそろっ" captions={c} from={0} startMs={528359} endMs={532233}>
				<Tableau set="archive" props={[{k: "scroll", x: 960, y: 520, s: 1.1, v: 11, at: 0.05}, {k: "glow", x: 960, y: 500, s: 0.9}]} cam="pull" />
			</Beat>
	</SceneFrame>
);
