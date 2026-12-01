// 地図の下絵（public/maps/*.jpg）が映している範囲（ウェブメルカトル）。scripts/gen_relief.py が作る
export const reliefViews = {
	honshu: {lon0: 129.10000, lon1: 142.10000, lat0: 38.61331, lat1: 32.67624},
	chubu: {lon0: 135.70000, lon1: 140.30000, lat0: 36.94103, lat1: 34.84510},
	suwa: {lon0: 137.73000, lon1: 138.53000, lat0: 36.19279, lat1: 35.82879},
} as const;

export type ReliefView = keyof typeof reliefViews;
