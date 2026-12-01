// scripts/build-voice.py で自動生成。ナレーション音声の長さから決まるシーンの尺（フレーム）
export const TRANSITION_FRAMES = 20;

export const sceneDurations = {
	Intro: 3965,
	JudgeEntrance: 1315,
	Clue1: 2823,
	Clue2: 2286,
	Clue3: 2417,
	Clue4: 4826,
	Clue5: 2778,
	Clue6: 4097,
	Clue7: 1960,
	Clue8: 2126,
	Clue9: 4454,
	Clue10: 3395,
	Clue11: 4530,
	Clue12: 5058,
	Clue13: 2135,
	Clue14: 3258,
	Clue15: 2444,
	Clue16: 2613,
	Clue17: 4168,
	Clue18: 4358,
	Clue19: 2332,
	Clue20: 2056,
	Clue21: 4597,
	Clue22: 2325,
	Clue23: 3442,
	Clue24: 1504,
	RootsStory: 3581,
	Summary: 3503,
	FinalDeliberation: 1757,
	Closing: 526,
} as const;

export const TOTAL_FRAMES = 90049;
