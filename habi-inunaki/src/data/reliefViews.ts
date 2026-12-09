// 地図の下絵（public/maps/*.jpg）が映している範囲（ウェブメルカトル）。scripts/gen_relief.py が作る
export const reliefViews = {
	japan: {lon0: 127.70000, lon1: 142.70000, lat0: 38.38185, lat1: 31.47240},
	eastasia: {lon0: 101.00000, lon1: 143.00000, lat0: 43.20851, lat1: 23.67488},
	yamato: {lon0: 134.99500, lon1: 136.24500, lat0: 35.06825, lat1: 34.49074},
	ikaruga: {lon0: 135.55000, lon1: 135.87000, lat0: 34.67405, lat1: 34.52588},
	chubu: {lon0: 135.70000, lon1: 140.30000, lat0: 36.94103, lat1: 34.84510},
} as const;

export type ReliefView = keyof typeof reliefViews;
