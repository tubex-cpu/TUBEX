// scripts/build-voice.py で自動生成。字幕・文ごとの話し手（N=ナレーション、判事、A、B）と評決カード
// （これは build-voice.py が書き出すまでの仮のファイル。同じ型で上書きされる）
export const captionSpeakers: Record<string, string[]> = {};
export const subtitleSpeakers: Record<string, string[]> = {};
export type VerdictCard = {startMs: number; endMs: number; items: string[]};
export const verdictCards: Record<string, VerdictCard[]> = {};
