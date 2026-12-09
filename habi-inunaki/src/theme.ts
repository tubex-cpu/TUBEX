import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// 見出し用（法廷らしい明朝）と字幕用（読みやすいゴシック）
// public/fonts のフォントは scripts/subset-fonts.py で使用文字だけに絞ったもの
export const minchoFamily = 'Shippori Mincho B1';
export const gothicFamily = 'Zen Kaku Gothic New';
// 画面下の字幕用（テレビの大画面でも読みやすい太いゴシック）
export const subtitleFamily = 'Noto Sans JP';

loadFont({family: minchoFamily, url: staticFile('fonts/ShipporiMinchoB1-ExtraBold.woff2'), weight: '800'});
loadFont({family: gothicFamily, url: staticFile('fonts/ZenKakuGothicNew-Bold.woff2'), weight: '700'});
loadFont({family: gothicFamily, url: staticFile('fonts/ZenKakuGothicNew-Black.woff2'), weight: '900'});
loadFont({family: subtitleFamily, url: staticFile('fonts/NotoSansJP-Black.woff2'), weight: '900'});

// 「閉園後の法廷」：夜の藍色、木の法壇、金の装飾、粘土板の土色
export const colors = {
	night: '#0b1222',
	nightLight: '#1a2744',
	wood: '#5a3a24',
	woodLight: '#7d5536',
	gold: '#e2bb63',
	goldSoft: '#f3dc9c',
	clay: '#c98b5a',
	clayDark: '#8d5a36',
	paper: '#f4ecdc',
	ink: '#1b1712',
	text: '#f7f2e6',
	muted: '#a9b3c7',
	reed: '#7fa35b',
	correct: '#e94b3c',
	half: '#f0a830',
	wrong: '#3d8ee8',
	japan: '#e8546b',
	sumer: '#e2bb63',
	// 判決の4つの言葉（証拠の強さ）。夜の法廷に映える落ち着いた色
	proven: '#e2bb63',
	insufficient: '#8fa8c8',
	refuted: '#e0563f',
	pending: '#a98be0',
	// 裁判員の名札の色
	jurorA: '#3fa79a',
	jurorB: '#d9823b',
} as const;

// 判決：立証＝裏の取れた事実／証拠不十分＝書物にはあるが確かめられない／反証あり＝根拠に誤り／審理継続＝答えが出ていない
// （'correct' | 'half' | 'wrong' は以前の回の値。新しい回では使わない）
export type VerdictKind = 'proven' | 'insufficient' | 'refuted' | 'pending' | 'correct' | 'half' | 'wrong';
export const verdictInfo: Record<VerdictKind, {label: string; color: string; dark: boolean}> = {
	proven: {label: '立証', color: colors.proven, dark: true},
	insufficient: {label: '証拠不十分', color: colors.insufficient, dark: true},
	refuted: {label: '反証あり', color: colors.refuted, dark: true},
	pending: {label: '審理継続', color: colors.pending, dark: true},
	correct: {label: '正しい', color: colors.correct, dark: false},
	half: {label: '半分正しい', color: '#d98a12', dark: false},
	wrong: {label: 'まちがい', color: colors.wrong, dark: false},
};

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
