import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {Figures} from '../components/IzumoKit';
import {P, ReliefMap} from '../components/IzumoMap';
import {BigYears} from '../components/SokushinArt';
import {Land, PullApartBasin} from '../components/SuwaLand';
import {GavelVerdict} from '../components/GavelVerdict';
import {Emphasis} from '../components/Emphasis';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {clue28LakeCaptions as c} from '../data/captions';

// 諏訪湖は、大地が裂けてできた湖？（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）
export const Clue28Lake = () => {
	const {fps} = useVideoConfig();
	return (
		<SceneFrame captions={c} voice="Clue28Lake" label="第28の手がかり" title="諏訪湖は、大地が裂けてできた湖？">
			<Beat name="日本を東西に分ける断層" captions={c} from={0} to={1}>
				<Stage>
					<ReliefMap view='chubu' zoom={1.02} pins={[{at: P.suwaLake, name: '諏訪湖', big: true, t: 30, dx: -140}]} lines={[{pts: [[137.86, 37.04], [137.9, 36.6], [137.97, 36.24], [138.06, 36.07], [138.16, 35.93], [138.3, 35.72], [138.42, 35.45], [138.38, 34.98]], t: 6, len: 60, color: '#ff8f80', width: 7, label: '糸魚川・静岡構造線'}]} />
				</Stage>
			</Beat>
			<Beat name="1991年の論文" captions={c} from={2} to={3}>
				<Stage>
					<PullApartBasin />
				</Stage>
			</Beat>
			<Beat name="大地が少しずつ開く" captions={c} from={4} to={4}>
				<Stage>
					<BigYears value={150} unit='万年前' caption='盆地ができ始めた（約120万〜150万年前）' tone='ink' />
				</Stage>
			</Beat>
			<Beat name="400メートル以上の土砂" captions={c} from={5} to={5}>
				<Photo id="c28-aerial-1975" move="left" />
				<Emphasis text={"[400メートル]以上の土砂"} variant="slide" />
			</Beat>
			<Beat name="浅い湖" captions={c} from={6} to={7}>
				<Stage>
					<Figures figs={[{value: '759メートル', label: '湖面の標高'}, {value: '7.6メートル', label: 'いちばん深い所', accent: true}]} tone='sea' />
				</Stage>
			</Beat>
			<Beat name="断ち切られた中央構造線" captions={c} from={8} to={9}>
				<Stage>
					<ReliefMap view='chubu' zoom={1.02} pins={[{at: P.suwaLake, name: '諏訪湖', big: true, t: 4, dx: -140}]} lines={[{pts: [[137.86, 37.04], [137.9, 36.6], [137.97, 36.24], [138.06, 36.07], [138.16, 35.93], [138.3, 35.72], [138.42, 35.45], [138.38, 34.98]], t: 8, len: 30, color: '#ff8f80', width: 6, label: '糸魚川・静岡構造線'}, {pts: [[138.14, 35.93], [138.12, 35.72], [137.95, 35.45], [137.82, 35.21], [137.6, 35.0], [137.38, 34.86]], t: 40, len: 40, color: '#ffd27a', width: 6, dash: true, label: '中央構造線'}]} />
				</Stage>
			</Beat>
			<Beat name="湖をつくったのは" captions={c} from={10} to={10}>
				<Stage>
					<Land sky='overcast' mtns={[{y: 500, amp: 220, seed: 'mt1'}, {y: 700, amp: 200, seed: 'mt2'}, {y: 900, amp: 120, seed: 'mt3'}]} fog move='right' />
				</Stage>
				<Emphasis text={"[湖]をつくったのは"} variant="band" />
			</Beat>
			<Beat name="湖の底から" captions={c} from={11} to={12}>
				<Stage>
					<ReliefMap view='suwa' zoom={2.6} focus={P.kamaana} pins={[{at: P.kamaana, name: '釜穴（七ッ釜）', sub: '冬でも凍らない', big: true, t: 10}]} areas={[{at: P.kamaana, r: 26, t: 6, color: '#ffb070'}]} />
				</Stage>
			</Beat>
			<Beat name="判決" captions={c} from={13} to={15}>
				<GavelVerdict verdict="correct" strikeAt={captionFrame(c, 13, 14, fps)} />
			</Beat>
			<Beat name="すべての手がかりがそろった" captions={c} from={16}>
				<Stage>
					<Land sky='sunset' sun={[960, 420]} mtns={[{y: 600, amp: 200, seed: 'fm', snow: true}]} lake={{top: 640}} torii={{x: 960, y: 900, s: 0.6}} move='out' />
				</Stage>
				<Emphasis text={"すべての[手がかり]がそろった"} variant="stamp" />
			</Beat>
		</SceneFrame>
	);
};
