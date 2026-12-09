import {Beat, Shots} from '../components/Beat';
import {CurveSkid, Incident, OldTunnel, TwinTunnels} from '../components/InunakiArt';
import {AppleYears, Award, Court1956, LegendParts, SnowStorehouse} from '../components/InunakiNet';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {Deliberation} from '../components/Jury';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {issue2Captions as c} from '../data/captions';
import {captionSpeakers, verdictCards} from '../data/speakers';

// 語られる惨劇と事件は、どこまでが本当なのか？（scripts/gen_scenes_inunaki.py が scripts/inunaki_spec.py から作る。手で直さない）
export const Issue2 = () => (
	<SceneFrame captions={c} voice="Issue2" label="争点2" title="語られる惨劇と事件は、どこまでが本当なのか？">
			<Beat name="二つの村が日本最恐と呼ばれる最大" captions={c} from={0} startMs={0} endMs={7091}>
				<Photo id="old-tunnel-2" move="in" />
			</Beat>
			<Beat name="まず、犬鳴の旧トンネルへ向かおう" captions={c} from={0} startMs={7091} endMs={10387}>
				<ReliefMap view="inunaki" pins={[{at: P.oldTunnel, name: "旧犬鳴トンネル", big: true, t: 12}]} focus={P.oldTunnel} zoom={1.4} />
			</Beat>
			<Beat name="犬鳴峠を越える道は、明治の昔から" captions={c} from={0} startMs={10387} endMs={15326}>
				<Tableau set="meiji" cast={[{k: "elder", x: 700, s: 0.62}, {k: "person", x: 1200, s: 0.58, flip: true}]} props={[{k: "paper", x: 960, y: 560, s: 0.5, at: 0.2}]} />
			</Beat>
			<Beat name="一度は技術と費用の壁で頓挫したも" captions={c} from={0} startMs={15326} endMs={24691}>
				<Shots>
					<OldTunnel state="open" extra="opening" />
					<Photo id="old-tunnel" move="in" crop={[50, 50, 1.5]} />
				</Shots>
			</Beat>
			<Beat name="翌年には国鉄のバスも走り始めたが" captions={c} from={0} startMs={24691} endMs={32009}>
				<OldTunnel state="open" extra="bus" />
			</Beat>
			<Beat name="ところが1975年、そのすぐ下に" captions={c} from={0} startMs={32009} endMs={40414}>
				<Shots>
					<TwinTunnels />
					<Photo id="shin-tunnel" move="in" />
				</Shots>
			</Beat>
			<Beat name="車は新しいトンネルを通るようにな" captions={c} from={0} startMs={40414} endMs={46942}>
				<OldTunnel state="open" cam="pull" />
			</Beat>
			<Beat name="人が通らなくなった素掘りのトンネ" captions={c} from={0} startMs={46942} endMs={55326}>
				<Shots>
					<OldTunnel state="open" extra="ghost" />
					<Tableau set="mountain" cast={[{k: "person", x: 700, s: 0.5}, {k: "youth", x: 1200, s: 0.5, flip: true}]} cam="pull" />
				</Shots>
				<Emphasis text={"[誰]が言い出したのか"} variant="band" />
			</Beat>
			<Beat name="さらに1979年、10キロほど離" captions={c} from={0} startMs={55326} endMs={68574}>
				<Shots>
					<ReliefMap view="chikuzen" pins={[{at: P.rikimaru, name: "力丸ダム", big: true, t: 12}, {at: P.oldTunnel, name: "旧犬鳴トンネル", t: 26}]} lines={[{pts: [P.rikimaru, P.oldTunnel], color: "#ff8f74", t: 20, arrow: true}]} zoom={1.5} />
					<Tableau set="tombnight" props={[{k: "moon", x: 1500, y: 200, s: 1}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="そして、1988年、昭和63年の" captions={c} from={0} startMs={68574} endMs={74921}>
				<Incident mode="night" />
			</Beat>
			<Beat name="伝説ではない、本当の事件が起きる" captions={c} from={0} startMs={74921} endMs={78398}>
				<Tableau set="night" cast={[{k: "person", x: 960, s: 0.6}]} props={[{k: "moon", x: 1400, y: 220, s: 0.9}]} />
			</Beat>
			<Beat name="福岡県田川市で、16歳から19歳" captions={c} from={0} startMs={78398} endMs={87923}>
				<Shots>
					<ReliefMap view="chikuzen" pins={[{at: P.tagawa, name: "田川市", big: true, t: 12}, {at: P.oldTunnel, name: "旧犬鳴トンネル", t: 26}]} lines={[{pts: [P.tagawa, P.oldTunnel], color: "#ff8f74", t: 20, arrow: true}]} />
					<Tableau set="night" cast={[{k: "youth", x: 600, s: 0.55}, {k: "youth", x: 760, s: 0.55}, {k: "person", x: 1300, s: 0.58, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="男性が断ると、少年たちは男性を車" captions={c} from={0} startMs={87923} endMs={98633}>
				<Shots>
					<Tableau set="mountain" props={[{k: "moon", x: 420, y: 220, s: 0.8}]} cam="pull" />
					<OldTunnel state="open" cam="pan" />
				</Shots>
			</Beat>
			<Beat name="そこで手足を縛り、ガソリンをかけ" captions={c} from={0} startMs={98633} endMs={104041}>
				<Tableau set="mist" props={[{k: "smoke", x: 960, y: 900, s: 1}]} cam="pull" />
			</Beat>
			<Beat name="3日後、福岡県警は少年5人を逮捕" captions={c} from={0} startMs={104041} endMs={114099}>
				<Shots>
					<Incident mode="arrest" />
					<Tableau set="archive" props={[{k: "paper", x: 960, y: 560, s: 0.7, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="亡くなった男性は、トンネルの噂と" captions={c} from={0} startMs={114099} endMs={121257}>
				<Incident mode="flowers" />
			</Beat>
			<Beat name="吉田悠軌は、この事件こそが旧犬鳴" captions={c} from={0} startMs={121257} endMs={128627}>
				<Tableau set="study" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "books", x: 1400, y: 900, s: 0.9}]} />
			</Beat>
			<Beat name="その後も、肝だめしに来た若者たち" captions={c} from={0} startMs={128627} endMs={136990}>
				<Shots>
					<OldTunnel state="open" extra="kimodameshi" />
					<CurveSkid />
				</Shots>
			</Beat>
			<Beat name="現在、旧犬鳴トンネルの入口はコン" captions={c} from={0} startMs={136990} endMs={149246}>
				<Shots>
					<OldTunnel state="blocked" />
					<OldTunnel state="fenced" cam="pan" />
				</Shots>
			</Beat>
			<Beat name="宮若市は公式ページで、柵から先は" captions={c} from={0} startMs={149246} endMs={157833}>
				<Shots>
					<Photo id="old-tunnel-2" move="out" crop={[50, 50, 1.5]} />
					<OldTunnel state="fenced" cam="pull" />
				</Shots>
			</Beat>
			<Beat name="それでも夜になると人がやって来る" captions={c} from={0} startMs={157833} endMs={165843}>
				<Shots>
					<OldTunnel state="fenced" extra="police" />
					<Tableau set="night" cast={[{k: "youth", x: 700, s: 0.55}, {k: "youth", x: 900, s: 0.55}]} props={[{k: "lantern", x: 1300, y: 760, s: 0.5}]} />
				</Shots>
			</Beat>
			<Beat name="ただし、トンネルがいつ、何のきっ" captions={c} from={0} startMs={165843} endMs={174153}>
				<Shots>
					<OldTunnel state="blocked" cam="pull" />
					<Tableau set="archive" props={[{k: "paper", x: 760, y: 560, s: 0.7, at: 0.05}, {k: "scroll", x: 1250, y: 520, s: 0.8, v: 5, at: 0.2}]} />
				</Shots>
			</Beat>
			<Beat name="では、一方の杉沢村の惨劇はどうか" captions={c} from={0} startMs={174153} endMs={178089}>
				<Photo id="apple-iwaki" move="in" />
			</Beat>
			<Beat name="「昭和のはじめ、ひとりの村人が突" captions={c} from={0} startMs={178089} endMs={185705}>
				<Tableau set="tombnight" props={[{k: "mound", x: 960, y: 860, s: 1.0}]} cam="pull" />
			</Beat>
			<Beat name="この伝説のもとになった事件として" captions={c} from={0} startMs={185705} endMs={194931}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholar", x: 600, s: 0.66}]} props={[{k: "books", x: 1400, y: 900, s: 0.9}]} />
					<Tableau set="archive" cast={[{k: "scholarwrite", x: 1300, s: 0.66, flip: true}]} />
				</Shots>
			</Beat>
			<Beat name="1953年、昭和28年の12月1" captions={c} from={0} startMs={194931} endMs={201619}>
				<SnowStorehouse />
			</Beat>
			<Beat name="青森県中津軽郡の新和村、いまの弘" captions={c} from={0} startMs={201619} endMs={206867}>
				<ReliefMap view="tsugaru" pins={[{at: P.shinwa, name: "新和村（いまの弘前市）", big: true, t: 12}, {at: P.hirosaki, name: "弘前", t: 26}]} focus={P.shinwa} zoom={1.4} />
			</Beat>
			<Beat name="24歳の男が実家の蔵に入りこみ、" captions={c} from={0} startMs={206867} endMs={214067}>
				<Tableau set="archive" props={[{k: "chest", x: 960, y: 820, s: 1.0}]} cam="pull" />
			</Beat>
			<Beat name="家は燃え、幼い子どもも亡くなり、" captions={c} from={0} startMs={214067} endMs={219145}>
				<SnowStorehouse fire />
			</Beat>
			<Beat name="ところが、記録が語るその後の展開" captions={c} from={0} startMs={219145} endMs={224489}>
				<Tableau set="road" cast={[{k: "person", x: 960, s: 0.6, walk: -200}]} cam="panL" />
			</Beat>
			<Beat name="男は、自ら命を絶ってはいない。" captions={c} from={0} startMs={224489} endMs={227795}>
				<Photo id="apple" move="in" />
			</Beat>
			<Beat name="検察は無期懲役を求めたが、195" captions={c} from={0} startMs={227795} endMs={242174}>
				<Shots>
					<Court1956 />
					<Tableau set="meiji" cast={[{k: "scholar", x: 960, s: 0.62}]} props={[{k: "paper", x: 1300, y: 560, s: 0.5, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="有罪になったのは住居侵入の罪だけ" captions={c} from={0} startMs={242174} endMs={248617}>
				<Tableau set="study" props={[{k: "paper", x: 960, y: 560, s: 0.8, at: 0.05}]} />
			</Beat>
			<Beat name="1958年に判決は確定した。" captions={c} from={0} startMs={248617} endMs={252307}>
				<Tableau set="archive" props={[{k: "scroll", x: 960, y: 520, s: 1.0, v: 6, at: 0.05}]} />
			</Beat>
			<Beat name="男は村に戻った。" captions={c} from={0} startMs={252307} endMs={254355}>
				<Tableau set="village" cast={[{k: "person", x: 1300, s: 0.58, walk: -300}]} cam="panL" />
			</Beat>
			<Beat name="結婚し、りんご農家として働き、地" captions={c} from={0} startMs={254355} endMs={259753}>
				<AppleYears />
			</Beat>
			<Beat name="そして2001年12月、72歳の" captions={c} from={0} startMs={259753} endMs={265737}>
				<Tableau set="mist" cast={[{k: "person", x: 960, s: 0.6, gone: 0.6}]} cam="pull" />
			</Beat>
			<Beat name="杉沢村の伝説が全国に広まった20" captions={c} from={0} startMs={265737} endMs={273001}>
				<Photo id="apple-iwaki" move="out" crop={[50, 50, 1.4]} />
				<Emphasis text={"男は、[伝説]を知っていたのか"} variant="stamp" />
			</Beat>
			<Beat name="2026年7月31日、ライターの" captions={c} from={0} startMs={273001} endMs={284937}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholarwrite", x: 1300, s: 0.66, flip: true}]} props={[{k: "paper", x: 700, y: 560, s: 0.7, at: 0.1}]} />
					<Tableau set="lab" cast={[{k: "scholar", x: 700, s: 0.66}]} props={[{k: "screen", x: 1250, y: 560, s: 0.8, at: 0.05}]} />
				</Shots>
			</Beat>
			<Beat name="穂積は『青森県警察史』などの記録" captions={c} from={0} startMs={284937} endMs={292265}>
				<Tableau set="archive" props={[{k: "books", x: 960, y: 900, s: 1.1}]} cam="pull" />
			</Beat>
			<Beat name="「青森県」「昭和のはじめ」「正気" captions={c} from={0} startMs={292265} endMs={299870}>
				<LegendParts step={1} />
			</Beat>
			<Beat name="これらを実際の事件と照らし合わせ" captions={c} from={0} startMs={299870} endMs={317225}>
				<Shots>
					<LegendParts step={2} />
					<Photo id="tsuyama-aerial" move="in" />
					<ReliefMap view="japan2" pins={[{at: P.tsuyama, name: "津山（岡山）", big: true, t: 12}, {at: P.shinwa, name: "新和村（青森）", big: true, t: 26}]} />
				</Shots>
			</Beat>
			<Beat name="ひとりの男が一晩のうちに30人の" captions={c} from={0} startMs={317225} endMs={323923}>
				<Tableau set="tombnight" props={[{k: "mound", x: 700, y: 860, s: 0.8}, {k: "mound", x: 1250, y: 880, s: 0.7}]} />
			</Beat>
			<Beat name="新和村の事件は「青森県」と「心神" captions={c} from={0} startMs={323923} endMs={331689}>
				<Tableau set="mist" props={[{k: "scroll", x: 960, y: 520, s: 0.9, v: 2, at: 0.05}]} />
			</Beat>
			<Beat name="津山事件は「村人の大量殺害」と「" captions={c} from={0} startMs={331689} endMs={339806}>
				<Shots>
					<Tableau set="night" props={[{k: "moon", x: 1500, y: 200, s: 1}, {k: "smoke", x: 960, y: 900, s: 1}]} cam="pull" />
					<Tableau set="archive" cast={[{k: "scholar", x: 700, s: 0.62}]} props={[{k: "scroll", x: 1250, y: 520, s: 0.8, v: 7, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="作家の並木伸一郎も指摘していたよ" captions={c} from={0} startMs={339806} endMs={355614}>
				<Shots>
					<Tableau set="study" cast={[{k: "scholar", x: 1300, s: 0.62, flip: true}]} props={[{k: "books", x: 600, y: 900, s: 0.9}]} />
					<Tableau set="archive" props={[{k: "scroll", x: 760, y: 520, s: 0.9, v: 9, at: 0.05}, {k: "paper", x: 1250, y: 560, s: 0.6, at: 0.3}]} />
				</Shots>
			</Beat>
			<Beat name="判決" captions={c} from={0} startMs={355614} endMs={365667}>
				<GavelVerdict verdict="proven" strikeAt={82} />
			</Beat>
			<Beat name="判決の説明" captions={c} from={0} startMs={365667} endMs={368371}>
				<JudgeTalk shot="court-think" framing="face" verdict="pending" />
			</Beat>
			<Beat name="一方、杉沢村のもとになった事件の" captions={c} from={0} startMs={368371} endMs={374697}>
				<JudgeTalk shot="court-listen" framing="left" verdict="refuted" />
			</Beat>
			<Beat name="二つの昭和の事件がどのように混ざ" captions={c} from={0} startMs={374697} endMs={379825}>
				<JudgeTalk shot="court-verdict" framing="right" verdict="pending" />
			</Beat>
			<Deliberation captions={c} speakers={captionSpeakers.Issue2} from={51} to={56} card={verdictCards.Issue2[0]} />
			<Beat name="次の争点では、2026年7月に最" captions={c} from={0} startMs={408189} endMs={420900}>
				<Shots>
					<Award />
					<Tableau set="lab" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "screen", x: 1300, y: 560, s: 0.8, at: 0.05}]} />
				</Shots>
			</Beat>
	</SceneFrame>
);
