import {useVideoConfig} from 'remotion';
import {Beat, captionFrame} from '../components/Beat';
import {Stage} from '../components/Cinema';
import {VerdictBoard} from '../components/VerdictBoard';
import {Emphasis} from '../components/Emphasis';
import {Land} from '../components/SuwaLand';
import {Photo} from '../components/Photo';
import {SceneFrame} from '../components/SceneFrame';
import {summaryCaptions as c} from '../data/captions';

type Row = {q: string; v: 'right' | 'half' | 'wrong'};
const g0: Row[] = [
	{q: '負けて逃げてきた神？', v: 'right'},
	{q: '日本書紀にも書かれている？', v: 'wrong'},
	{q: '逆らった唯一の神？', v: 'half'},
	{q: '出雲大社より古い？', v: 'wrong'},
	{q: '本殿がない？', v: 'half'},
	{q: '神が半年ごとに引っ越す？', v: 'right'},
	{q: '御神体は守屋山？', v: 'half'},
];
const g1: Row[] = [
	{q: '神の体は子どもだった？', v: 'right'},
	{q: '前に別の神がいた？', v: 'half'},
	{q: '洩矢の神の子孫が続く？', v: 'half'},
	{q: 'ミシャグジは縄文から？', v: 'wrong'},
	{q: '縄文の中心地だった？', v: 'right'},
	{q: '75頭の鹿の頭？', v: 'right'},
	{q: '七不思議はいまも？', v: 'half'},
];
const g2: Row[] = [
	{q: '少年がいけにえに？', v: 'wrong'},
	{q: '肉を食べることを許した？', v: 'right'},
	{q: '武士の戦の神になった？', v: 'right'},
	{q: '龍になって元寇へ？', v: 'half'},
	{q: '武士が全国に広めた？', v: 'half'},
	{q: '正体は蛇だった？', v: 'half'},
	{q: '御柱祭は7年に一度？', v: 'half'},
];
const g3: Row[] = [
	{q: '前回は人が曳かなかった？', v: 'right'},
	{q: '個人の森から切り出す？', v: 'right'},
	{q: '説明できない現象？', v: 'wrong'},
	{q: '記録は580年以上？', v: 'half'},
	{q: '8季続けて現れず？', v: 'right'},
	{q: '気候研究に使われた？', v: 'right'},
	{q: '大地が裂けてできた湖？', v: 'right'},
];

// まとめ：28の判決を、7つずつ4つのまとまりで、ナレーションに合わせて1つずつ灯す
export const Summary = () => {
	const {fps} = useVideoConfig();
	const at = (rows: Row[], from: number, first: number) => rows.map((_, i) => captionFrame(c, from, first + i, fps));
	return (
		<SceneFrame captions={c} voice="Summary">
			<Beat name="神話と、神社の姿" captions={c} from={0} to={7}>
				<Stage>
					<VerdictBoard title="神話と、神社の姿" rows={g0} first={1} startAt={at(g0, 0, 1)} />
				</Stage>
			</Beat>
			<Beat name="生き神と、古い神々" captions={c} from={8} to={14}>
				<Stage>
					<VerdictBoard title="生き神と、古い神々" rows={g1} first={8} startAt={at(g1, 8, 8)} />
				</Stage>
			</Beat>
			<Beat name="鹿の祭りと、戦の神" captions={c} from={15} to={21}>
				<Stage>
					<VerdictBoard title="鹿の祭りと、戦の神" rows={g2} first={15} startAt={at(g2, 15, 15)} />
				</Stage>
			</Beat>
			<Beat name="御柱と、湖の記録" captions={c} from={22} to={28}>
				<Stage>
					<VerdictBoard title="御柱と、湖の記録" rows={g3} first={22} startAt={at(g3, 22, 22)} />
				</Stage>
			</Beat>
			<Beat name="一柱の神ではなかった" captions={c} from={29} to={30}>
				<Photo id="end-honmiya-snow" move="in" />
				<Emphasis text={'重ね合わせられた\n[いくつもの神]の姿'} variant="band" delay={20} />
			</Beat>
			<Beat name="本当の話" captions={c} from={31}>
				<Land sky="sunset" sun={[1450, 380]} clouds={4} mtns={[{y: 560, amp: 200, seed: 'sm', snow: true}, {y: 640, amp: 50, seed: 'sm2', n: 28}]} lake={{top: 650}} town={{y: 652, x0: 0, x1: 1100, lights: true}} birds={3} move="out" />
				<Emphasis text={'本当の話は\n作り話に[負けないくらい面白い]'} variant="stamp" delay={20} />
			</Beat>
		</SceneFrame>
	);
};
