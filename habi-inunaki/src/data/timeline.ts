// scripts/build-voice.py で自動生成。ナレーション音声の長さから決まるシーンの尺（フレーム）
export const TRANSITION_FRAMES = 20;

export const sceneDurations = {
	Intro: 1563,
	JudgeEntrance: 1372,
	Issue1: 16190,
	Issue2: 12627,
	Issue3: 15967,
	Issue4: 6891,
	Closing: 629,
} as const;

export const TOTAL_FRAMES = 55119;
