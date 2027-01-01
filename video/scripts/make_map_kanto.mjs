// 関東・静岡・山梨の地図データ（src/v6/mapKanto.json）を作る。社長指示 2026-12-01「地図の絵が雑すぎる」。
// 元データ：国土地理院「地球地図日本」（2016）を jpn-atlas@1.0.2（BSD-3-Clause）が TopoJSON にしたもの（japan/japan.json、方位正積図法で投影済み）。
// 使い方（リポジトリの外の作業フォルダで）：npm pack jpn-atlas@1.0.2 → 展開、npm i d3-geo@3.1.1 topojson-client@3.1.0
//   node make_map_kanto.mjs japan.json mapKanto.json
// 出力の座標：x=(経度-139.25)×cos35.4°×1000、y=-(緯度-35.4)×1000（mapFuji.tsx の B() と同じ）
import fs from 'node:fs';
import * as d3 from 'd3-geo';
import * as topo from 'topojson-client';
const j = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const src = d3.geoAzimuthalEqualArea().center([138.5, 36 - 18 / 60]).rotate([-138.5, -36 + 18 / 60]).scale(1700).translate([2500, -1930]);
const LON0 = 139.25, LAT0 = 35.4, K = 1000, COS = Math.cos(LAT0 * Math.PI / 180);
const conv = (p) => { const [lo, la] = src.invert(p); return [(lo - LON0) * COS * K, -(la - LAT0) * K]; };
const mapc = (g) => {
  const m = (c) => typeof c[0] === 'number' ? conv(c) : c.map(m);
  if (g.type === 'FeatureCollection') return {...g, features: g.features.map(mapc)};
  if (g.type === 'Feature') return {...g, geometry: mapc(g.geometry)};
  return {...g, coordinates: m(g.coordinates)};
};
const path = d3.geoPath(d3.geoIdentity().clipExtent([[-1800, -1150], [1800, 1150]])).digits(1);
const land = mapc(topo.feature(j, j.objects.country));
const borders = mapc(topo.mesh(j, j.objects.prefectures, (a, b) => a !== b));
// 都県ごとの塗り（山梨19・静岡22・神奈川14・東京13・千葉12・埼玉11）
const prefs = {};
for (const g of j.objects.prefectures.geometries) if (['11','12','13','14','19','22'].includes(g.id)) prefs[g.id] = path(mapc(topo.feature(j, g)));
const out = {LON0, LAT0, K, COS, land: path(land), borders: path(borders), prefs};
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log('land', out.land.length, 'borders', out.borders.length, Object.fromEntries(Object.entries(prefs).map(([k,v])=>[k,v.length])));
// 検算：富士山の位置付近の点
console.log('check src(Fuji)', src([138.727, 35.361]), 'inv', src.invert(src([138.727, 35.361])));
