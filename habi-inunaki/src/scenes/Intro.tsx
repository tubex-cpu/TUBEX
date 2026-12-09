import {Beat, Shots} from '../components/Beat';
import {LegendSign, OldTunnel, Valley} from '../components/InunakiArt';
import {Tableau} from '../components/ShotokuScenes';
import {P, ReliefMap} from '../components/IzumoMap';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {introCaptions as c} from '../data/captions';

// Intro（scripts/gen_scenes_inunaki.py が scripts/inunaki_spec.py から作る。手で直さない）
export const Intro = () => (
	<SceneFrame captions={c} voice="Intro">
			<Beat name="福岡県宮若市の山あい。" captions={c} from={0} startMs={0} endMs={2942}>
				<ReliefMap view="chikuzen" pins={[{at: P.miyawaka, name: "宮若市", t: 12}, {at: P.inunakiPass, name: "犬鳴峠", big: true, t: 26}, {at: P.hisayama, name: "久山町", t: 40}]} focus={P.inunakiPass} zoom={1.3} />
			</Beat>
			<Beat name="鉄の柵とコンクリートブロックで完" captions={c} from={0} startMs={2942} endMs={8542}>
				<OldTunnel state="fenced" />
			</Beat>
			<Beat name="その先には「この先、日本国憲法つ" captions={c} from={0} startMs={8542} endMs={17331}>
				<Shots>
					<LegendSign text="この先、／日本国憲法／つうじません" rumor />
					<Valley era="empty" houses={18} />
				</Shots>
			</Beat>
			<Beat name="一方、遠く離れた青森の山の中にも" captions={c} from={0} startMs={17331} endMs={24393}>
				<ReliefMap view="japan2" pins={[{at: P.inunakiJ, name: "福岡・犬鳴", t: 12}, {at: P.kosugi, name: "青森", big: true, t: 26}]} lines={[{pts: [P.inunakiJ, P.kosugi], color: "#ff8f74", t: 20, arrow: true}]} />
			</Beat>
			<Beat name="昭和のはじめ、ひとりの村人が村人" captions={c} from={0} startMs={24393} endMs={33065}>
				<Shots>
					<Tableau set="burning" cast={[{k: "person", x: 960, s: 0.6, enter: "fade"}]} props={[{k: "smoke", x: 520, y: 900, s: 1}, {k: "smoke", x: 1400, y: 900, s: 1}]} />
					<Photo id="hakkoda-winter" move="in" />
				</Shots>
			</Beat>
			<Beat name="四半世紀以上、日本最恐の都市伝説" captions={c} from={0} startMs={33065} endMs={39486}>
				<Photo id="village-map" move="in" />
				<Emphasis text={"本当に、[村]はあったのか"} variant="stamp" />
			</Beat>
			<Beat name="だが、残された一次資料と、202" captions={c} from={0} startMs={39486} endMs={52100}>
				<Shots>
					<Tableau set="archive" props={[{k: "scroll", x: 960, y: 520, s: 1.2, v: 3, at: 0.05}]} />
					<Tableau set="lab" cast={[{k: "scholarwrite", x: 760, s: 0.7}]} props={[{k: "books", x: 1400, y: 900, s: 0.9}]} />
				</Shots>
			</Beat>
	</SceneFrame>
);
