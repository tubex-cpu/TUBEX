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
	'guze-ogawa': {file: 'guze-ogawa.jpg', credit: 'Yumedono Kannon.jpg Ogawa Kazumasa / Public domain / Wikimedia Commons', fit: 'contain'},
	'yumedono-1': {file: 'yumedono-1.jpg', credit: 'Horyu-ji36s3200.jpg 663highland / CC BY 2.5 / Wikimedia Commons'},
	'yumedono-2': {file: 'yumedono-2.jpg', credit: 'Horyu-ji33s3200.jpg 663highland / CC BY 2.5 / Wikimedia Commons'},
	'yumedono-3': {file: 'yumedono-3.jpg', credit: 'HoryujiYumedono0363edit4.jpg Fg2 (Frank J. Gualtieri Jr.) / Public domain / Wikimedia Commons'},
	'yumedono-4': {file: 'yumedono-4.jpg', credit: 'Horyu-ji (5243256870).jpg KimonBerlin / CC BY-SA 2.0 / Wikimedia Commons'},
	'yumedono-pano': {file: 'yumedono-pano.jpg', credit: 'Horyu-ji temple , 法隆寺 夢殿 - panoramio (1).jpg z tanuki / CC BY 3.0 / Wikimedia Commons'},
	'yumedono-gate': {file: 'yumedono-gate.jpg', credit: 'Yumedono gate - Ikaruga, Nara, Japan - DSC07606.jpg Daderot / CC0 / Wikimedia Commons'},
	'saiin-1': {file: 'saiin-1.jpg', credit: 'Nara - Nara7620.jpg lumoplank / CC0 / Wikimedia Commons'},
	'saiin-2': {file: 'saiin-2.jpg', credit: 'Horyu-ji Kondo and Five-story Pagoda 2022.jpg ONO Masanobu / CC0 / Wikimedia Commons'},
	'kondo-to': {file: 'kondo-to.jpg', credit: 'Horyu-ji, kondou and tou.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'kondo-to-2': {file: 'kondo-to-2.jpg', credit: 'Nara - Nara7615.jpg lumoplank / CC0 / Wikimedia Commons'},
	'kondo-to-3': {file: 'kondo-to-3.jpg', credit: 'Horyu-ji, November 2016.jpg Martin Falbisoner / CC BY-SA 4.0 / Wikimedia Commons'},
	'pagoda-tall': {file: 'pagoda-tall.jpg', credit: 'Five-storied Pagoda - Hōryū-ji - Ikaruga, Nara, Japan - DSC07559.jpg Daderot / CC0 / Wikimedia Commons', fit: 'contain'},
	'pagoda-wide': {file: 'pagoda-wide.jpg', credit: 'The Pagoda of HORYU-JI Temple, Nara - panoramio.jpg Hikomi Moneru / CC BY 3.0 / Wikimedia Commons'},
	'chumon-pagoda': {file: 'chumon-pagoda.jpg', credit: 'Horyu-ji10s3200.jpg 663highland / CC BY 2.5 / Wikimedia Commons'},
	'chumon': {file: 'chumon.jpg', credit: 'Horyu-ji03s3200.jpg 663highland / CC BY 2.5 / Wikimedia Commons'},
	'saiin-pano': {file: 'saiin-pano.jpg', credit: 'Horyuji Temple 01 b.jpg by Reggaeman (Edited by 663h) / CC BY-SA 3.0 / Wikimedia Commons'},
	'nandaimon': {file: 'nandaimon.jpg', credit: 'Nandaimon - Hōryū-ji - Ikaruga, Nara, Japan - DSC07553.jpg Daderot / CC0 / Wikimedia Commons'},
	'nandaimon-2': {file: 'nandaimon-2.jpg', credit: '202505 Nandaimon, Horyu-ji (法隆寺南大門).jpg Jonashtand / CC BY-SA 4.0 / Wikimedia Commons'},
	'shaka-1910': {file: 'shaka-1910.jpg', credit: '『Japanese Temples and Their Treasures』止利仏師《釈迦如来および両脇侍像（釈迦三尊像）》623年、飛鳥時代、法隆寺（金堂所在）、奈良.jpg Unknown authorUnknown author / Public domain / Wikimedia Commons', fit: 'contain'},
	'shaka-ogawa': {file: 'shaka-ogawa.jpg', credit: 'Horyuji Shaka Triad.jpg Ogawa Kzaumasa / Public domain / Wikimedia Commons'},
	'shaka-inscription': {file: 'shaka-inscription.jpg', credit: 'Inscription on the halo of the statue of Shakyamuni Buddha Triad photo.jpg Tokyo Bijutsu Gakko(Tokyo Fine Arts School and Tokyo Music S / Public domain / Wikimedia Commons'},
	'toubon-miei': {file: 'toubon-miei.jpg', credit: 'Portrait of Prince Shōtoku and Two Princes.jpg 伝・阿佐太子 (Prince Asa) / Public domain / Wikimedia Commons', fit: 'contain'},
	'toubon-kano': {file: 'toubon-kano.jpg', credit: 'Prince Shotoku with Two Princes by Kano Osanobu 1842.png Kano Osanobu (August 18, 1796 - June 12, 1846) / Public domain / Wikimedia Commons', fit: 'contain'},
	'tamamushi-interior': {file: 'tamamushi-interior.jpg', credit: 'Tamamushi Shrine (interior).jpg 東京美術学校 / Public domain / Wikimedia Commons'},
	'tamamushi-detail': {file: 'tamamushi-detail.jpg', credit: 'Tamamushi Shrine (architectural detail).jpg 東京美術学校 / Public domain / Wikimedia Commons'},
	'tamamushi-tigress': {file: 'tamamushi-tigress.jpg', credit: 'Horyuji Monastery Painting on the Tamamushi Shrine (Feeding the Tigress) (197).jpg Imperial Japanese Commission to the Panama-Pacific Internati / Public domain / Wikimedia Commons', fit: 'contain'},
	'tamamushi': {file: 'tamamushi.jpg', credit: 'Tamamushi Shrine.JPG Tokyo Fine Arts School and Tokyo Music School]] / Public domain / Wikimedia Commons', fit: 'contain'},
	'tenjukoku': {file: 'tenjukoku.jpg', credit: 'Tenjyukoku embroidery.jpg TOKYODO / Public domain / Wikimedia Commons', fit: 'contain'},
	'tenjukoku-man': {file: 'tenjukoku-man.jpg', credit: 'Tenjyukoku embroidery man.jpg Unknown authorUnknown author / Public domain / Wikimedia Commons'},
	'wakakusa-shinso': {file: 'wakakusa-shinso.jpg', credit: 'Wakakusa Garan, toushinso.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'wakakusa-site': {file: 'wakakusa-site.jpg', credit: 'Wakakusa Garan, gaikan.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'wakakusa-2024': {file: 'wakakusa-2024.jpg', credit: 'Wakakusa Garan excavated in 20240303.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'wakakusa-1939': {file: 'wakakusa-1939.jpg', credit: '法隆寺若草伽藍址発掘現状.jpg 石田茂作 / Public domain / Wikimedia Commons'},
	'shoki-670': {file: 'shoki-670.jpg', credit: '一屋無余大雨雷震.jpg 舎人親王 et.al. / Public domain / Wikimedia Commons', fit: 'contain'},
	'kondo-1949': {file: 'kondo-1949.jpg', credit: 'Horyuji Kondo 1949-01-26.jpg Unknown photographer / Public domain / Wikimedia Commons', fit: 'contain'},
	'mural6-after': {file: 'mural6-after.jpg', credit: 'Horyuji Wall Painting 6th panel detail after Fire 1949.jpg Unknown authorUnknown author / Public domain / Wikimedia Commons', fit: 'contain'},
	'mural6': {file: 'mural6.jpg', credit: 'Amidhaba Paradise Mural No.6 of the Golden Hall Horyu-ji.jpg BENRIDO / Public domain / Wikimedia Commons', fit: 'contain'},
	'mural6-top': {file: 'mural6-top.jpg', credit: 'Amidhaba paradise Horyuji Mural.JPG BENRIDO / Public domain / Wikimedia Commons'},
	'mural-apsara': {file: 'mural-apsara.jpg', credit: 'Apsara Horyuji1.JPG BENRIDO / Public domain / Wikimedia Commons'},
	'mural-wada': {file: 'mural-wada.jpg', credit: 'Copy of the Horyuji Kondo Murals by Wada Eisaku (Tokyo National Museum).jpg Wada Eisaku 和田英作 (1874-1959) / Public domain / Wikimedia Commons', fit: 'contain'},
	'fenollosa': {file: 'fenollosa.jpg', credit: 'Fenollosa.jpg Unknown authorUnknown author / Public domain / Wikimedia Commons', fit: 'contain'},
	'fenollosa-2': {file: 'fenollosa-2.jpg', credit: 'Ernest Fenollosa.jpg Unknown authorUnknown author / Public domain / Wikimedia Commons', fit: 'contain'},
	'okakura': {file: 'okakura.jpg', credit: 'Okakura Kakuzo Portrait c1905.png Unknown / Public domain / Wikimedia Commons', fit: 'contain'},
	'okakura-2': {file: 'okakura-2.jpg', credit: 'Picture of Okakura Kakuzō.jpg not stated / Public domain / Wikimedia Commons', fit: 'contain'},
	'nihonshoki': {file: 'nihonshoki.jpg', credit: 'Nihon Shoki 15 April 683.jpg PHGCOM / CC BY-SA 3.0 / Wikimedia Commons', fit: 'contain'},
	'shitennoji': {file: 'shitennoji.jpg', credit: 'Shitennoji-pagoda.jpg Pufacz / CC0 / Wikimedia Commons', fit: 'contain'},
	'shitennoji-2': {file: 'shitennoji-2.jpg', credit: 'Shi Tennō-ji pagode 9290.jpg Hyppolyte de Saint-Rambert / CC BY-SA 4.0 / Wikimedia Commons'},
	'eifukuji-haisho': {file: 'eifukuji-haisho.jpg', credit: 'Eifukuji Kita Kofun, haisho-1.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'eifukuji': {file: 'eifukuji.jpg', credit: 'Ekifukuji (Taishi) kondou and Eifukuji Kita Kofun.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'eifukuji-funkyu': {file: 'eifukuji-funkyu.jpg', credit: 'Eifukuji Kita Kofun, funkyu.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'chuguji': {file: 'chuguji.jpg', credit: 'Chugu-ji01 2000.jpg 663highland / CC BY 2.5 / Wikimedia Commons'},
	'chuguji-2': {file: 'chuguji-2.jpg', credit: 'Horyu-ji (5243254470).jpg KimonBerlin / CC BY-SA 2.0 / Wikimedia Commons'},
	'hokkiji-to': {file: 'hokkiji-to.jpg', credit: 'Hokki-ji, tou.jpg Saigen Jiro / CC0 / Wikimedia Commons', fit: 'contain'},
	'hokkiji': {file: 'hokkiji.jpg', credit: 'Hokiji02ds1920.jpg 663highland / CC BY 2.5 / Wikimedia Commons'},
	'hokkiji-far': {file: 'hokkiji-far.jpg', credit: 'Hokki-ji, enkei.jpg Saigen Jiro / CC0 / Wikimedia Commons'},
	'eden-1': {file: 'eden-1.jpg', credit: 'Illustrated Biography of Prince Shōtoku 1.jpg Hata no Chitei (秦致貞) / Public domain / Wikimedia Commons'},
	'eden-asa': {file: 'eden-asa.jpg', credit: 'Painting-of-Prince-Asa-of-Baekje-bowing-to-Prince-Shotoku.jpg 秦致貞 (Hata no Chitei) / Public domain / Wikimedia Commons'},
	'eden-met': {file: 'eden-met.jpg', credit: 'Anonymous - Illustrated Biography of Prince Shōtoku (Shōtoku Taishi e-den) - 29.100.470 - Metropolitan Museum of Art.jpg anonymous / Public domain / Wikimedia Commons', fit: 'contain'},
	'eden-nara': {file: 'eden-nara.jpg', credit: 'Pictorial Biography of Shotoku Taishi (Okuraji Nara National Museum)1.jpg Kamakura-period artist / Public domain / Wikimedia Commons', fit: 'contain'},
};
