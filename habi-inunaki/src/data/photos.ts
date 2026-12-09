// 写真の一覧（scripts/gen_photos.py が credits.json から作る）
export type PhotoInfo = {
	readonly file: string;
	readonly credit: string;
	readonly position?: string;
	readonly fit?: 'cover' | 'contain';
	// 人物の顔が上にある写真は、テロップを下に置く
	readonly labelBottom?: boolean;
	// 色の調整（明るい地図を夜の色にするなど）
	readonly filter?: string;
};

export const photos: Record<string, PhotoInfo> = {
	'inunaki-aerial': {file: 'inunaki-aerial.jpg', credit: '犬鳴の航空写真（国土地理院） 国土地理院 / Attribution / Wikimedia Commons', fit: 'contain'},
	'inunaki-dam': {file: 'inunaki-dam.jpg', credit: '犬鳴ダム KEIY.jp / CC BY-SA 3.0 / Wikimedia Commons'},
	'inunaki-dam-2': {file: 'inunaki-dam-2.jpg', credit: '犬鳴ダム 河川一等兵 / Public domain / Wikimedia Commons'},
	'old-tunnel': {file: 'old-tunnel.jpg', credit: '旧犬鳴トンネル Pontafon / CC BY-SA 4.0 / Wikimedia Commons'},
	'old-tunnel-2': {file: 'old-tunnel-2.jpg', credit: '旧犬鳴トンネル Unknown authorUnknown author / CC BY 4.0 / Wikimedia Commons'},
	'shin-tunnel': {file: 'shin-tunnel.jpg', credit: '新犬鳴トンネル KEIY.jp / CC BY-SA 3.0 / Wikimedia Commons'},
	'gobekkan': {file: 'gobekkan.jpg', credit: '犬鳴御別館跡 郵便振替 / CC BY-SA 4.0 / Wikimedia Commons'},
	'village-map': {file: 'village-map.jpg', credit: '犬鳴谷村の地図 Inglid / CC BY-SA 4.0 / Wikimedia Commons', fit: 'contain'},
	'bunko-class': {file: 'bunko-class.jpg', credit: '犬鳴分校の集合写真 Unknown authorUnknown author / Public domain / Wikimedia Commons', labelBottom: true},
	'shimotani-bridge': {file: 'shimotani-bridge.jpg', credit: '犬鳴谷村の下谷橋跡 Inglid / CC BY-SA 4.0 / Wikimedia Commons'},
	'river-lily-1': {file: 'river-lily-1.jpg', credit: '犬鳴川と彼岸花 水だらけのプール / CC0 / Wikimedia Commons'},
	'river-lily-2': {file: 'river-lily-2.jpg', credit: '犬鳴川と彼岸花 水だらけのプール / CC0 / Wikimedia Commons'},
	'inunaki-river': {file: 'inunaki-river.jpg', credit: '犬鳴川 Inglid / CC BY-SA 4.0 / Wikimedia Commons', fit: 'contain'},
	'kato-shisho': {file: 'kato-shisho.jpg', credit: '加藤司書 不明 / Public domain / Wikimedia Commons', fit: 'contain', labelBottom: true},
	'kato-stele': {file: 'kato-stele.jpg', credit: '加藤司書の碑（西公園） そらみみ (Soramimi) / CC BY-SA 4.0 / Wikimedia Commons'},
	'kuroda': {file: 'kuroda.jpg', credit: '黒田長溥 Unknown authorUnknown author / Public domain / Wikimedia Commons', fit: 'contain', labelBottom: true},
	'kuroda-2': {file: 'kuroda-2.jpg', credit: '黒田長溥 作者不明 / Public domain / Wikimedia Commons', fit: 'contain', labelBottom: true},
	'ekiken': {file: 'ekiken.jpg', credit: '貝原益軒 Unknown authorUnknown author / Public domain / Wikimedia Commons', fit: 'contain', labelBottom: true},
	'ginseng': {file: 'ginseng.jpg', credit: '朝鮮人参 Ginsenosideforbrain / CC BY-SA 3.0 / Wikimedia Commons', fit: 'contain'},
	'ginseng-2': {file: 'ginseng-2.jpg', credit: '朝鮮人参 국립국어원 / CC BY-SA 2.0 kr / Wikimedia Commons'},
	'tatara': {file: 'tatara.jpg', credit: 'たたら製鉄の炉 nachgezeichnet durch A. Ledebur / Public domain / Wikimedia Commons'},
	'tatara-2': {file: 'tatara-2.jpg', credit: 'たたら製鉄 Toby Manzanares / CC BY-SA 4.0 / Wikimedia Commons'},
	'ashigaru': {file: 'ashigaru.jpg', credit: '足軽の版画 ryochiji / CC BY 2.0 / Wikimedia Commons', fit: 'contain'},
	'ashigaru-2': {file: 'ashigaru-2.jpg', credit: '足軽の陣笠 Samuraiantiqueworld / CC BY-SA 3.0 / Wikimedia Commons'},
	'charcoal': {file: 'charcoal.jpg', credit: '炭焼き窯 タクナワン / CC BY-SA 3.0 / Wikimedia Commons'},
	'washi': {file: 'washi.jpg', credit: '江戸時代の紙すき Utagawa Sadahide / Public domain / Wikimedia Commons', fit: 'contain'},
	'seinan': {file: 'seinan.jpg', credit: '西南戦争の錦絵 Hayakawa Shōzan / Public domain / Wikimedia Commons'},
	'fukuoka-castle': {file: 'fukuoka-castle.jpg', credit: '福岡城 Pontafon / CC BY-SA 3.0 / Wikimedia Commons'},
	'wolf': {file: 'wolf.jpg', credit: 'ニホンオオカミの剥製 Momotarou2012 / CC BY-SA 3.0 / Wikimedia Commons'},
	'miyawaka-aerial': {file: 'miyawaka-aerial.jpg', credit: '宮若市の航空写真 国土地理院 / Attribution / Wikimedia Commons'},
	'aomori-airport': {file: 'aomori-airport.jpg', credit: '青森空港の航空写真 国土地理院 / Attribution / Wikimedia Commons'},
	'hakkoda-winter': {file: 'hakkoda-winter.jpg', credit: '冬の八甲田山 Brandon / CC BY 2.0 / Wikimedia Commons'},
	'abandoned-1': {file: 'abandoned-1.jpg', credit: '廃村 Yuhei Mukoyama / CC BY-SA 3.0 / Wikimedia Commons'},
	'abandoned-2': {file: 'abandoned-2.jpg', credit: '廃屋 Yuhei Mukoyama / CC BY-SA 3.0 / Wikimedia Commons'},
	'apple-iwaki': {file: 'apple-iwaki.jpg', credit: 'りんご畑と岩木山 掬茶 / CC BY-SA 4.0 / Wikimedia Commons'},
	'apple': {file: 'apple.jpg', credit: '弘前のりんご あおもりくま,Aomorikuma / CC BY-SA 4.0 / Wikimedia Commons'},
	'mitsuke': {file: 'mitsuke.jpg', credit: '見附市 Purorinn / Public domain / Wikimedia Commons'},
	'tsuyama-aerial': {file: 'tsuyama-aerial.jpg', credit: '津山の航空写真 国土交通省 / Attribution / Wikimedia Commons', fit: 'contain'},
	'fuji-tv': {file: 'fuji-tv.jpg', credit: 'フジテレビ本社 作者不明 / CC BY 2.5 / Wikimedia Commons'},
	'crt': {file: 'crt.jpg', credit: 'ブラウン管テレビ ProtoKiwi / CC BY 4.0 / Wikimedia Commons', fit: 'contain'},
	'imac': {file: 'imac.jpg', credit: 'iMac G3 Hanul / CC BY 2.0 / Wikimedia Commons'},
	'ritsumeikan': {file: 'ritsumeikan.jpg', credit: '立命館大学 Asturio Cantabrio / CC BY-SA 4.0 / Wikimedia Commons'},
	'wakayama-u': {file: 'wakayama-u.jpg', credit: '和歌山大学 Dminor / Public domain / Wikimedia Commons'},
	'iwaki': {file: 'iwaki.jpg', credit: '岩木山 ak15 / CC BY 3.0 / Wikimedia Commons'},
};
