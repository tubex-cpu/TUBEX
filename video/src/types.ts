export type IconName = 'hydra' | 'jellyfish' | 'bird' | 'brain' | 'dna' | 'moon';

export type Layout = 'title' | 'duo' | 'fact' | 'summary' | 'outro' | 'image';

export type SideState = {
  caption?: string;
  face?: 'neutral' | 'happy' | 'worried' | 'surprised' | 'sad';
  fx?: 'shout' | 'gloom' | 'sparkle' | 'sweat' | 'heart'; // 人物のまわりの演出
  bubble?: string; // 吹き出し（セリフ）
};

// 図解（HitoDiagrams.tsx）
export type Diagram =
  | {type: 'bars'; title?: string; unit?: string; max?: number; decimals?: number; items: {label: string; value: number; side?: 'left' | 'right' | 'good' | 'gold' | 'neutral'}[]}
  | {type: 'people'; total: number; highlight: number; label?: string; color?: 'left' | 'right' | 'gold' | 'good'}
  | {type: 'cycle'; steps: string[]; center?: string}
  | {type: 'brain'; regions?: string[]; mode?: 'smaller' | 'larger' | 'highlight'}
  | {type: 'words'; items: string[]; tone?: 'attack' | 'love'}
  | {type: 'globe'; dots?: number; label?: string};

export type Character = {
  name: string;
  label: string;
  tone?: 'warm' | 'cool' | 'neutral';
  build?: 'slim' | 'round' | 'child' | 'adult';
  hair?: 'short' | 'long';
};

export type Scene = {
  id: string;
  seconds: number;
  icon?: IconName;
  layout?: Layout;
  chapter?: string;
  left?: SideState;
  right?: SideState;
  kicker: string;
  headline: string;
  body?: string;
  bigNumber?: string;
  source?: string;
  narration: string;
  audio?: string;
  credit?: string;
  diagram?: Diagram;
  beats?: string[]; // 1行テロップを順番に切り替える（*語* は金色で強調）
  punch?: {text: string; at?: number; dur?: number; style?: 'band' | 'plate' | 'question' | 'stamp' | 'type' | 'versus' | 'number' | 'scroll' | 'neon' | 'newspaper' | 'sticky' | 'shutter' | 'chalk' | 'magnify' | 'speech' | 'warning' | 'spotlight' | 'film'; sub?: string}[]; // 強調テロップ（画面中央に大きく。*語* は赤。at=場面内の位置0〜1、dur=秒）
  image?: {src: string; kind: 'ai' | 'photo'; label?: string; credit?: string}; // 実素材・AI生成素材（layout 'image' の背景）
  illust?: {kind: 'night-room' | 'crib' | 'world' | 'teen-game' | 'ice' | 'mri' | 'cafe' | 'campus' | 'kneel'; until?: number}; // 場面の前半を全画面イラストに（Illust.tsx）。until=切り替える位置0〜1
  voiceSeconds?: number; // ナレーションの実際の長さ（make_audio.py が書く。字幕のタイミングに使う）
};

export type ThumbProp = 'plate-big' | 'plate' | 'toast' | 'coffee' | 'phone' | 'book' | 'shout' | 'talk' | 'family' | 'none';

export type ThumbDraft = {
  id: string;
  line1: string;
  line2?: string;
  highlight?: string; // この語だけ強調色
  highlightColor?: 'red' | 'yellow';
  composition?: 'bottom' | 'center' | 'top';
  badge?: string; // 時計・年齢（例："7:00"、"15歳"）
  leftMood?: 'warm' | 'cool' | 'dim';
  rightMood?: 'warm' | 'cool' | 'dim';
  leftFace?: 'happy' | 'neutral' | 'worried' | 'shocked' | 'sad' | 'proud';
  rightFace?: 'happy' | 'neutral' | 'worried' | 'shocked' | 'sad' | 'proud';
  leftArm?: 'down' | 'hold' | 'raise';
  rightArm?: 'down' | 'hold' | 'raise';
  leftProp?: ThumbProp;
  rightProp?: ThumbProp;
  leftImage?: string; // video/public からの相対パス（画像生成・無料写真。06c_thumbnail_assets.md に記録）
  rightImage?: string;
  note?: string;
  [key: string]: unknown;
};

export type EpisodeScript = {
  episodeId: string;
  fps: number;
  title: string;
  series?: string;
  characters?: {left: Character; right: Character};
  thumbnail: {
    line1: string;
    line2: string;
    sub: string;
    icon: IconName;
  };
  bgm?: string;
  scenes: Scene[];
  thumbnailDrafts?: ThumbDraft[];
  draft?: ThumbDraft;
};

export const theme = {
  bg1: '#0b1030',
  bg2: '#1d2a6b',
  accent: '#ffd23f',
  text: '#ffffff',
  sub: '#c9d1ff',
  pink: '#ff6fae',
};

export const fontBody = '"Noto Sans JP", sans-serif';
export const fontDisplay = '"Dela Gothic One", "Noto Sans JP", sans-serif';
