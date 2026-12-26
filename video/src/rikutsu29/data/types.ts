// ナレーション・秒数・出典・使う部品は data/ にまとめる（指示書）
export type Line = {id: string; text: string; start: number; end: number};
export type Sub = {text: string; start: number; end: number};
export type Timeline = {duration: number; chapter: string; lines: Line[]; subs: Sub[]};

export type Part =
  | 'HormoneBadge' | 'BrainMap' | 'StudyCard' | 'DataChart' | 'MythVsFact'
  | 'ChapterTitle' | 'SelfCheckCard' | 'ProtocolList' | 'BodyScanMap';

// 1シーン＝1コンポーネント。from〜to はナレーションの行 ID（その行の頭から、次のシーンの頭まで）
export type SceneSpec = {
  id: string;
  from: string; // 始まりの行
  scene: string; // scenes/ のコンポーネント名
  parts: Part[]; // 使う部品（確認用）
  source?: string; // 右下の出典（研究名。根拠のないシーンは空）
  transition?: 'fade' | 'slide';
};

export type ChapterSpec = {
  key: string; // '0'〜'7'
  label: string; // 左上のチャプター表示
  scenes: SceneSpec[];
};
