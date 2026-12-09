import {Beat, Shots} from '../components/Beat';
import {MountainWork, OldTunnel, Valley} from '../components/InunakiArt';
import {FearScales} from '../components/InunakiNet';
import {Tableau} from '../components/ShotokuScenes';
import {JudgeTalk} from '../components/ShotokuKit';
import {CourtCrowd, JuryBench, VerdictCard} from '../components/Jury';
import {Emphasis} from '../components/Emphasis';
import {SceneFrame} from '../components/SceneFrame';
import {issue4Captions as c} from '../data/captions';
import {verdictCards} from '../data/speakers';

// 本当の物語・残された謎・最終評議（scripts/gen_scenes_inunaki.py が scripts/inunaki_spec.py から作る。手で直さない）
export const Issue4 = () => (
	<SceneFrame captions={c} voice="Issue4" label="争点4" title="本当の物語・残された謎・最終評議">
			<Beat name="では、手がかりをつないで、二つの" captions={c} from={0} startMs={0} endMs={7187}>
				<Valley era="edo" houses={28} />
			</Beat>
			<Beat name="1691年、福岡藩は犬鳴の深い谷" captions={c} from={0} startMs={7187} endMs={13502}>
				<Tableau set="road" cast={[{k: "soldier", x: 600, s: 0.5, walk: 300}, {k: "soldier", x: 760, s: 0.5, walk: 300}, {k: "woman", x: 940, s: 0.48, walk: 300}]} cam="panR" />
			</Beat>
			<Beat name="彼らは藩の森を守り、炭を焼き、紙" captions={c} from={0} startMs={13502} endMs={22313}>
				<Shots>
					<MountainWork kind="paper" />
					<Tableau set="templein" cast={[{k: "prayer", x: 760, s: 0.6}]} props={[{k: "altar", x: 1200, y: 900, s: 0.8}]} />
				</Shots>
			</Beat>
			<Beat name="幕末、その谷に藩主の逃げ城が築か" captions={c} from={0} startMs={22313} endMs={31347}>
				<Shots>
					<Tableau set="palace" cast={[{k: "warrior", x: 600, s: 0.55}, {k: "warrior", x: 1300, s: 0.55, flip: true}]} />
					<Tableau set="templein" props={[{k: "lantern", x: 760, y: 760, s: 0.6}, {k: "lantern", x: 1160, y: 760, s: 0.6}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="明治、昭和と、村は学校を開き、戦" captions={c} from={0} startMs={31347} endMs={38825}>
				<Valley era="meiji" houses={20} />
			</Beat>
			<Beat name="1949年、峠にトンネルが通った" captions={c} from={0} startMs={38825} endMs={43145}>
				<OldTunnel state="open" extra="opening" cam="pull" />
			</Beat>
			<Beat name="1975年、新しいトンネルができ" captions={c} from={0} startMs={43145} endMs={49897}>
				<OldTunnel />
			</Beat>
			<Beat name="1980年代の半ば、村の人々はダ" captions={c} from={0} startMs={49897} endMs={56659}>
				<Tableau set="road" cast={[{k: "elder", x: 700, s: 0.55, walk: -300}, {k: "woman", x: 860, s: 0.52, walk: -300}, {k: "child", x: 1000, s: 0.38, walk: -300}]} props={[{k: "banner", x: 1300, y: 600, s: 0.6}]} cam="panL" />
			</Beat>
			<Beat name="1988年の冬、取り残された古い" captions={c} from={0} startMs={56659} endMs={64542}>
				<Tableau set="mist" props={[{k: "lantern", x: 960, y: 700, s: 0.8}]} cam="pull" />
			</Beat>
			<Beat name="1992年の暮れ、無人になった村" captions={c} from={0} startMs={64542} endMs={70270}>
				<Valley era="flood" houses={16} />
			</Beat>
			<Beat name="そして1999年の秋、ひとつのテ" captions={c} from={0} startMs={70270} endMs={80627}>
				<Shots>
					<Tableau set="lab" cast={[{k: "person", x: 760, s: 0.6}]} props={[{k: "screen", x: 1250, y: 560, s: 0.8, at: 0.05}]} cam="pull" />
					<Tableau set="night" cast={[{k: "person", x: 960, s: 0.6}]} props={[{k: "lantern", x: 1250, y: 760, s: 0.5}]} />
				</Shots>
			</Beat>
			<Beat name="その文章は掲示板に貼られ、行った" captions={c} from={0} startMs={80627} endMs={89033}>
				<Shots>
					<OldTunnel state="open" extra="ghost" cam="pan" />
					<Tableau set="village" cast={[{k: "youth", x: 700, s: 0.5}, {k: "person", x: 1200, s: 0.5, flip: true}]} props={[{k: "screen", x: 960, y: 560, s: 0.5, at: 0.1}]} />
				</Shots>
			</Beat>
			<Beat name="こうして、実在した足軽の村は、誰" captions={c} from={0} startMs={89033} endMs={96083}>
				<Valley era="empty" houses={31} />
			</Beat>
			<Beat name="同じころ、青森の山の中にも、ひと" captions={c} from={0} startMs={96083} endMs={102665}>
				<Tableau set="mountain" props={[{k: "hall", x: 960, y: 880, s: 0.6}]} cam="pull" />
				<Emphasis text={"記録にない村の[正体]"} variant="stamp" />
			</Beat>
			<Beat name="昭和の大事件の影を部品にして組み" captions={c} from={0} startMs={102665} endMs={107870}>
				<Tableau set="mist" props={[{k: "scroll", x: 760, y: 520, s: 0.8, v: 7, at: 0.05}, {k: "hall", x: 1250, y: 880, s: 0.5}]} />
			</Beat>
			<Beat name="市町村の合併が始まり、ふるさとの" captions={c} from={0} startMs={107870} endMs={119198}>
				<Shots>
					<Tableau set="road" cast={[{k: "elder", x: 960, s: 0.6, walk: 300}]} cam="panR" />
					<Tableau set="night" props={[{k: "hall", x: 960, y: 880, s: 0.6}, {k: "moon", x: 1500, y: 200, s: 1}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="17" captions={c} from={0} startMs={119198} endMs={155753}>
				<CourtCrowd questions={["犬鳴谷村が生まれたのは\n1691年か、1776年か", "旧犬鳴トンネルが\n封じられたのは何年か", "「日本に在って日本でない村」\nと書いたのは誰か", "杉沢村の小杉集落は\nいつ無人になったのか"]} at={[4, 340, 476, 759]} />
			</Beat>
			<Beat name="今夜、最後の問いだ。" captions={c} from={0} startMs={155753} endMs={158057}>
				<CourtCrowd />
			</Beat>
			<Beat name="杉沢村は、村人全員の死、男の自殺" captions={c} from={0} startMs={158057} endMs={167497}>
				<Shots>
					<Tableau set="tombnight" props={[{k: "stele", x: 960, y: 860, s: 0.9}, {k: "mound", x: 1400, y: 880, s: 0.6}]} cam="pull" />
					<Tableau set="mist" cast={[{k: "person", x: 960, s: 0.6, gone: 0.5}]} />
				</Shots>
			</Beat>
			<Beat name="だが、それを支える記録はどこにも" captions={c} from={0} startMs={167497} endMs={170995}>
				<Tableau set="archive" props={[{k: "chest", x: 960, y: 820, s: 0.9}]} />
			</Beat>
			<Beat name="記録が何一つ追いつけない、純粋な" captions={c} from={0} startMs={170995} endMs={175614}>
				<Tableau set="mist" props={[{k: "glow", x: 960, y: 560, s: 1.0}]} cam="pull" />
			</Beat>
			<Beat name="一方の犬鳴村。" captions={c} from={0} startMs={175614} endMs={177566}>
				<Valley era="lake" houses={10} />
			</Beat>
			<Beat name="伝説の村も、立て札も、斧の男たち" captions={c} from={0} startMs={177566} endMs={183059}>
				<Tableau set="mist" props={[{k: "gate", x: 960, y: 860, s: 0.8}]} />
			</Beat>
			<Beat name="だが、記録の中には本物の重さが残" captions={c} from={0} startMs={183059} endMs={187273}>
				<Tableau set="archive" props={[{k: "scroll", x: 960, y: 520, s: 1.0, v: 10, at: 0.05}]} />
			</Beat>
			<Beat name="藩を引き裂いた粛清。" captions={c} from={0} startMs={187273} endMs={189417}>
				<Tableau set="palace" cast={[{k: "warrior", x: 960, s: 0.6}]} />
			</Beat>
			<Beat name="ダムに沈んだ28戸の家。" captions={c} from={0} startMs={189417} endMs={192158}>
				<Valley era="flood" houses={28} />
			</Beat>
			<Beat name="そして1988年の冬、ひとりの若" captions={c} from={0} startMs={192158} endMs={199315}>
				<Tableau set="night" props={[{k: "lantern", x: 960, y: 760, s: 0.7}, {k: "moon", x: 1500, y: 200, s: 1}]} />
			</Beat>
			<Beat name="いまも市はトンネルを封じ、警察は" captions={c} from={0} startMs={199315} endMs={204425}>
				<OldTunnel state="fenced" extra="police" cam="pull" />
			</Beat>
			<Beat name="伝説として恐ろしいのは、杉沢村だ" captions={c} from={0} startMs={204425} endMs={207859}>
				<JudgeTalk shot="court-think" framing="face" />
			</Beat>
			<Beat name="記録に残る恐ろしさは、犬鳴村にあ" captions={c} from={0} startMs={207859} endMs={211433}>
				<JudgeTalk shot="court-verdict" framing="left" />
			</Beat>
			<Beat name="どちらを日本最恐の地とするか。" captions={c} from={0} startMs={211433} endMs={214153}>
				<FearScales />
			</Beat>
			<Beat name="最後の評決は、7人目の裁判員、あ" captions={c} from={0} startMs={214153} endMs={219248}>
				<JudgeTalk shot="court-listen" framing="face" />
			</Beat>
			<Beat name="カード" captions={c} from={0} startMs={219248} endMs={224048}>
				<VerdictCard items={verdictCards.Issue4[0].items} />
			</Beat>
			<Beat name="コメント欄に、選んだ番号と、その" captions={c} from={0} startMs={224178} endMs={229700}>
				<JuryBench highlightEmpty dim={0.4} />
			</Beat>
	</SceneFrame>
);
