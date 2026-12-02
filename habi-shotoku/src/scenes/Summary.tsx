import {Beat} from '../components/Beat';
import {RecapCard} from '../components/ShotokuKit';
import {CourtWithJury} from '../components/Jury';
import {SceneFrame} from '../components/SceneFrame';
import {summaryCaptions as c} from '../data/captions';

// Summary（scripts/gen_scenes_shotoku.py が scripts/shotoku_spec.py から作る。手で直さない）
export const Summary = () => (
	<SceneFrame captions={c} voice="Summary">
			<Beat name="では、今夜の判決を振り返ろう。" captions={c} from={0} startMs={0} endMs={3422}>
				<CourtWithJury pullBack={[0, 90]} />
			</Beat>
			<Beat name="救世観音は、布で巻かれて封印され" captions={c} from={0} startMs={3422} endMs={7838}>
				<RecapCard n={1} q="救世観音は、布で巻かれて封印されていた" v="proven" />
			</Beat>
			<Beat name="200年誰も見ていなかったという" captions={c} from={0} startMs={7838} endMs={13865}>
				<RecapCard n={2} q="200年、誰も見ていなかった" v="insufficient" />
			</Beat>
			<Beat name="救世観音は、太子の等身の像。証拠" captions={c} from={0} startMs={13865} endMs={18334}>
				<RecapCard n={3} q="救世観音は、太子の等身の像" v="insufficient" />
			</Beat>
			<Beat name="法隆寺は、太子の怨霊を封じる寺。" captions={c} from={0} startMs={18334} endMs={22761}>
				<RecapCard n={4} q="法隆寺は、太子の怨霊を封じる寺" v="refuted" />
			</Beat>
			<Beat name="聖徳太子は、生きていたころから、" captions={c} from={0} startMs={22761} endMs={28297}>
				<RecapCard n={5} q="生きていたころから、聖徳太子と呼ばれた" v="refuted" />
			</Beat>
			<Beat name="太子は、キリストと同じように、馬" captions={c} from={0} startMs={28297} endMs={33801}>
				<RecapCard n={6} q="キリストと同じく、馬小屋で生まれた" v="insufficient" />
			</Beat>
			<Beat name="太子は、10人の話を聞き分けた。" captions={c} from={0} startMs={33801} endMs={38227}>
				<RecapCard n={7} q="10人の話を聞き分けた" v="insufficient" />
			</Beat>
			<Beat name="太子は、黒駒で富士山を越えた。証" captions={c} from={0} startMs={38227} endMs={42633}>
				<RecapCard n={8} q="黒駒で富士山を越えた" v="insufficient" />
			</Beat>
			<Beat name="太子が出会った男の墓から、遺体が" captions={c} from={0} startMs={42633} endMs={47433}>
				<RecapCard n={9} q="男の墓から、遺体が消えた" v="insufficient" />
			</Beat>
			<Beat name="秦氏は、ユダヤから来た。反証あり" captions={c} from={0} startMs={47433} endMs={50995}>
				<RecapCard n={10} q="秦氏は、ユダヤから来た" v="refuted" />
			</Beat>
			<Beat name="十七条憲法は、太子がつくった。審" captions={c} from={0} startMs={50995} endMs={55347}>
				<RecapCard n={11} q="十七条憲法は、太子がつくった" v="pending" />
			</Beat>
			<Beat name="日出づる処の天子の手紙は、太子が" captions={c} from={0} startMs={55347} endMs={60222}>
				<RecapCard n={12} q="日出づる処の手紙は、太子が書いた" v="pending" />
			</Beat>
			<Beat name="太子と馬子は、日本の歴史書をつく" captions={c} from={0} startMs={60222} endMs={64691}>
				<RecapCard n={13} q="太子と馬子は、歴史書をつくった" v="insufficient" />
			</Beat>
			<Beat name="聖徳太子は、実在しなかった。反証" captions={c} from={0} startMs={64691} endMs={68745}>
				<RecapCard n={14} q="聖徳太子は、実在しなかった" v="refuted" />
			</Beat>
			<Beat name="お札の顔は、太子本人を描いたもの" captions={c} from={0} startMs={68745} endMs={73385}>
				<RecapCard n={15} q="お札の顔は、太子本人" v="insufficient" />
			</Beat>
			<Beat name="法隆寺は、太子が建てたままの寺。" captions={c} from={0} startMs={73385} endMs={77513}>
				<RecapCard n={16} q="法隆寺は、太子が建てたまま" v="refuted" />
			</Beat>
			<Beat name="五重塔の心柱は、焼ける前の木。立" captions={c} from={0} startMs={77513} endMs={81833}>
				<RecapCard n={17} q="心柱は、焼ける前の木" v="proven" />
			</Beat>
			<Beat name="母と妃と太子は、2か月のうちに相" captions={c} from={0} startMs={81833} endMs={87219}>
				<RecapCard n={18} q="母と妃と太子が、相次いで亡くなった" v="pending" />
			</Beat>
			<Beat name="太子の一族は、20年ほどで滅んだ" captions={c} from={0} startMs={87219} endMs={91475}>
				<RecapCard n={19} q="太子の一族は、20年ほどで滅んだ" v="proven" />
			</Beat>
			<Beat name="太子の墓には、3人が眠っている。" captions={c} from={0} startMs={91475} endMs={95977}>
				<RecapCard n={20} q="太子の墓には、3人が眠る" v="insufficient" />
			</Beat>
			<Beat name="太子は、未来を予言していた。証拠" captions={c} from={0} startMs={95977} endMs={99998}>
				<RecapCard n={21} q="太子は、未来を予言していた" v="insufficient" />
			</Beat>
			<Beat name="太子は、亡くなってすぐ、観音の化" captions={c} from={0} startMs={99998} endMs={105395}>
				<RecapCard n={22} q="亡くなってすぐ、観音の化身に" v="refuted" />
			</Beat>
			<Beat name="金堂の壁画は、火事で失われ、20" captions={c} from={0} startMs={105395} endMs={111849}>
				<RecapCard n={23} q="金堂の壁画は、火事で失われた" v="proven" />
			</Beat>
			<Beat name="聖徳太子は、いまも祈られている。" captions={c} from={0} startMs={111849} endMs={116766}>
				<RecapCard n={24} q="聖徳太子は、いまも祈られている" v="proven" />
			</Beat>
	</SceneFrame>
);
