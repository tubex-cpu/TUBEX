// scripts/build-voice.py で自動生成。ナレーション音声の長さから決まるシーンの尺（フレーム）
export const TRANSITION_FRAMES = 20;

export const sceneDurations = {
	Intro: 3968,
	JudgeEntrance: 1319,
	Clue1: 2823,
	Clue2: 2286,
	Clue3: 2666,
	Clue4: 4834,
	Clue5: 2778,
	Clue6: 4097,
	Clue7: 1961,
	Clue8: 2126,
	Clue9: 4454,
	Clue10: 3395,
	Clue11: 4537,
	Clue12: 5058,
	Clue13: 2135,
	Clue14: 3258,
	Clue15: 2444,
	Clue16: 2613,
	Clue17: 4168,
	Clue18: 4358,
	Clue19: 2332,
	Clue20: 2056,
	Clue21: 4596,
	Clue22: 2325,
	Clue23: 3445,
	Clue24: 1507,
	RootsStory: 3987,
	Summary: 3503,
	FinalDeliberation: 1757,
	Closing: 526,
} as const;

export const TOTAL_FRAMES = 90732;
