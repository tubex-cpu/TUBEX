import {Beat, Shots} from '../components/Beat';
import {EmptySeatQuestion} from '../components/ShotokuArt';
import {Tableau} from '../components/ShotokuScenes';
import {P, ReliefMap} from '../components/IzumoMap';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {rootsStoryCaptions as c} from '../data/captions';

// RootsStory（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const RootsStory = () => (
	<SceneFrame captions={c} voice="RootsStory">
			<Beat name="では、手がかりをつないで、聖徳太" captions={c} from={0} startMs={0} endMs={5641}>
				<Photo id="nandaimon" move="in" />
			</Beat>
			<Beat name="574年。厩戸という名の皇子が生" captions={c} from={0} startMs={5641} endMs={14025}>
				<Shots>
					<Tableau set="village" cast={[{k: "womankneel", x: 760, s: 0.66}]} props={[{k: "gate", x: 1120, y: 900, s: 0.9}, {k: "moon", x: 1600, y: 180, s: 1}]} />
					<Tableau set="night" cast={[{k: "baby", x: 960, s: 1.4, y: 760}]} props={[{k: "glow", x: 960, y: 720, s: 0.6}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="皇子は、斑鳩に宮を構え、蘇我氏と" captions={c} from={0} startMs={14025} endMs={24819}>
				<Shots>
					<Photo id="asukadera-2" move="in" />
					<Tableau set="sea" props={[{k: "ship", x: 1400, y: 720, s: 0.9, drift: -500}]} cam="panR" />
				</Shots>
			</Beat>
			<Beat name="だが、隋の記録に残ったのは、皇子" captions={c} from={0} startMs={24819} endMs={32478}>
				<Tableau set="sui" cast={[{k: "king", x: 960, s: 0.72, enter: "fade"}]} props={[{k: "scroll", x: 960, y: 340, s: 0.55}]} />
			</Beat>
			<Beat name="622年の2月。母と、妃と、皇子" captions={c} from={0} startMs={32478} endMs={43379}>
				<Shots>
					<Tableau set="palace" cast={[{k: "lying", x: 600, s: 0.6}, {k: "lying", x: 1300, s: 0.6}]} props={[{k: "bed", x: 600, y: 900, s: 0.8}, {k: "bed", x: 1300, y: 900, s: 0.8}, {k: "lantern", x: 960, y: 900, s: 1}]} />
					<Tableau set="night" props={[{k: "altar", x: 960, y: 900, s: 1.0}, {k: "smoke", x: 960, y: 820, s: 1}]} />
				</Shots>
			</Beat>
			<Beat name="20年後、皇子の一族は滅び、皇子" captions={c} from={0} startMs={43379} endMs={50238}>
				<Tableau set="burning" cast={[{k: "soldier", x: 500, s: 0.5}, {k: "soldier", x: 700, s: 0.5}, {k: "soldier", x: 1300, s: 0.5}]} props={[{k: "pagoda", x: 960, y: 900, s: 0.7}]} />
			</Beat>
			<Beat name="寺は、別の場所に建て直された。そ" captions={c} from={0} startMs={50238} endMs={58131}>
				<Photo id="kondo-to" move="in" />
			</Beat>
			<Beat name="皇子が亡くなってから、およそ10" captions={c} from={0} startMs={58131} endMs={69619}>
				<Shots>
					<Photo id="tamamushi-interior" move="in" />
					<Tableau set="archive" cast={[{k: "envoy", x: 600, s: 0.6}]} props={[{k: "scroll", x: 1200, y: 520, s: 0.9, at: 0.1, v: 14}]} />
				</Shots>
			</Beat>
			<Beat name="そして、聖徳という呼び名が贈られ" captions={c} from={0} startMs={69619} endMs={73011}>
				<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.7}]} props={[{k: "glow", x: 960, y: 420, s: 0.8}]} cam="rise" />
			</Beat>
			<Beat name="さらに時がたつと、人々は、皇子を" captions={c} from={0} startMs={73011} endMs={82195}>
				<Shots>
					<Photo id="kurokoma-tanzan" move="in" />
					<Tableau set="fuji" cast={[{k: "horse", x: 1300, s: 0.6, y: 520, pose: 1, walk: -500}]} cam="panL" />
				</Shots>
			</Beat>
			<Beat name="皇子の宮の跡には夢殿が建ち、その" captions={c} from={0} startMs={82195} endMs={90686}>
				<Shots>
					<Photo id="yumedono-pano" move="in" />
					<Tableau set="templein" props={[{k: "cocoon", x: 960, y: 880, s: 0.7}, {k: "smoke", x: 520, y: 900, s: 1}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="聖徳太子とは、何者だったのか。" captions={c} from={0} startMs={90686} endMs={93993}>
				<Tableau set="night" cast={[{k: "prince", x: 960, s: 0.66, enter: "fade"}]} cam="pull" />
			</Beat>
			<Beat name="手がかりから言えるのは、斑鳩に宮" captions={c} from={0} startMs={93993} endMs={104169}>
				<Shots>
					<ReliefMap view="yamato" pins={[{at: P.ikaruga, name: "斑鳩宮", big: true, t: 12}, {at: P.asuka, name: "飛鳥", t: 26}]} focus={P.ikaruga} zoom={1.25} />
					<Tableau set="palace" cast={[{k: "prince", x: 960, s: 0.62}, {k: "king", x: 560, s: 0.6}]} props={[{k: "kannon", x: 1400, y: 860, s: 0.4}]} />
				</Shots>
			</Beat>
			<Beat name="ここまでが、手がかりから言えるこ" captions={c} from={0} startMs={104169} endMs={112222}>
				<Shots>
					<Tableau set="road" cast={[{k: "prince", x: 960, s: 0.6, walk: 200}]} cam="panL" />
					<Tableau set="mist" cast={[{k: "prince", x: 960, s: 0.66, gone: 0.6}]} cam="pull" />
				</Shots>
			</Beat>
			<Beat name="15" captions={c} from={0} startMs={112222} endMs={132900}>
				<EmptySeatQuestion />
			</Beat>
	</SceneFrame>
);
