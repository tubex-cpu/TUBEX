// 地図の下絵（public/maps/*.jpg）が映している範囲（ウェブメルカトル）。scripts/gen_relief.py が作る
export const reliefViews = {
	japan2: {lon0: 125.50000, lon1: 145.50000, lat0: 41.26393, lat1: 32.27152},
	chikuzen: {lon0: 130.33000, lon1: 130.83000, lat0: 33.77697, lat1: 33.54287},
	inunaki: {lon0: 130.51350, lon1: 130.59850, lat0: 33.70389, lat1: 33.66411},
	tsugaru: {lon0: 140.30000, lon1: 140.90000, lat0: 40.84777, lat1: 40.59198},
} as const;

export type ReliefView = keyof typeof reliefViews;
