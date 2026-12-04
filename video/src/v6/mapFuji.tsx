// 「もしも富士山が噴火したら」の地図の場面（社長指示 2026-12-01「地図の絵が雑すぎる」で 3D の模式地図から差し替え）。
// 海岸線・都県境は「地球地図日本」（国土地理院、2016）を jpn-atlas（BSD-3-Clause）経由で加工したもの（scripts/make_map_kanto.mjs → mapKanto.json）。
// 出典表示は概要欄に書く。灰の帯・川の流れ・路線図は理解を助けるための模式（数字は付けない）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, ease, lerp, rnd} from './kit';
import {loadV6Fonts} from './fonts';
import G from './mapKanto.json';

loadV6Fonts();
const SANS = 'V6Sans, sans-serif';

type LL = [number, number];
const B = (lon: number, lat: number): [number, number] => [(lon - G.LON0) * G.COS * G.K, -(lat - G.LAT0) * G.K];

// 主な地点（緯度経度）
const P = {
  fuji: [138.727, 35.361] as LL,
  gotemba: [138.935, 35.309] as LL,
  odawara: [139.159, 35.264] as LL,
  yokohama: [139.638, 35.444] as LL,
  shinjuku: [139.703, 35.69] as LL,
  chiba: [140.123, 35.607] as LL,
  hakone: [139.02, 35.23] as LL,
  tanzawa: [139.16, 35.47] as LL,
};
// 灰の帯の芯（富士山から、西風で東へ。丹沢の北を越えて横浜、東京湾、房総へ）。模式
const PLUME: LL[] = [[138.727, 35.361], [138.86, 35.40], [139.0, 35.44], [139.16, 35.47], [139.32, 35.475], [139.48, 35.465], [139.64, 35.455], [139.82, 35.46], [140.0, 35.47], [140.2, 35.48]];
// 酒匂川（御殿場の北から、小山・山北を通って小田原の海へ）。模式
const SAKAWA: LL[] = [[138.93, 35.33], [138.97, 35.36], [139.01, 35.365], [139.05, 35.37], [139.09, 35.36], [139.12, 35.34], [139.135, 35.315], [139.15, 35.29], [139.165, 35.27], [139.178, 35.255]];

type View = {lon: number; lat: number; span: number}; // span＝画面の横幅（経度）
const W = 1920, H = 1080;

const useView = (v0: View, v1: View) => {
  const f = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const u = f / Math.max(1, durationInFrames - 1);
  const e = ease(u);
  const lon = lerp(v0.lon, v1.lon, e), lat = lerp(v0.lat, v1.lat, e), span = lerp(v0.span, v1.span, e);
  const [cx, cy] = B(lon, lat);
  const s = W / (span * G.COS * G.K);
  const S = (ll: LL): [number, number] => {
    const [x, y] = B(ll[0], ll[1]);
    return [(x - cx) * s + W / 2, (y - cy) * s + H / 2];
  };
  return {f, t: f / fps, u, s, cx, cy, S};
};

// 点の列をなめらかな線（Catmull-Rom）に
const smooth = (pts: [number, number][]) => {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
};
// 折れ線の上の、長さの割合 q の点
const along = (pts: [number, number][], q: number): [number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = seg.reduce((a, b) => a + b, 0);
  let r = clamp(q) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (r <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? r / seg[i] : 0;
      return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
    }
    r -= seg[i];
  }
  return pts[pts.length - 1];
};

const Label: React.FC<{x: number; y: number; text: string; size?: number; c?: string; halo?: string; anchor?: 'start' | 'middle' | 'end'; o?: number; weight?: number; ls?: number}> = ({
  x, y, text, size = 34, c = '#1d2228', halo = 'rgba(246,243,236,0.92)', anchor = 'start', o = 1, ls = 0.04,
}) => (
  <text x={x} y={y} fontFamily={SANS} fontSize={size} fill={c} textAnchor={anchor} opacity={o} letterSpacing={`${ls}em`}
    stroke={halo} strokeWidth={size * 0.22} strokeLinejoin="round" paintOrder="stroke">{text}</text>
);

const City: React.FC<{p: [number, number]; text: string; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end'; o?: number; big?: boolean}> = ({p, text, dx = 18, dy = 12, anchor = 'start', o = 1, big}) => (
  <g opacity={o}>
    <circle cx={p[0]} cy={p[1]} r={big ? 11 : 9} fill="#fff" stroke="#1d2228" strokeWidth={4} />
    <Label x={p[0] + dx} y={p[1] + dy} text={text} size={big ? 40 : 34} anchor={anchor} />
  </g>
);

// 富士山の記号（上から見た地図に、小さな立体の山）
const FujiMark: React.FC<{p: [number, number]; s?: number; t: number; erupt?: boolean}> = ({p, s = 1, t, erupt = true}) => {
  const [x, y] = p;
  return (
    <g>
      {erupt
        ? [0, 1, 2].map((k) => {
            const q = ((t * 0.55 + k / 3) % 1);
            return <circle key={k} cx={x} cy={y - 40 * s} r={30 * s + q * 150 * s} fill="none" stroke="#ff5a36" strokeWidth={5 * (1 - q)} opacity={0.8 * (1 - q)} />;
          })
        : null}
      <ellipse cx={x} cy={y + 4 * s} rx={78 * s} ry={16 * s} fill="#000" opacity={0.22} />
      <polygon points={`${x - 76 * s},${y} ${x - 12 * s},${y - 66 * s} ${x + 12 * s},${y - 66 * s} ${x + 76 * s},${y}`} fill="#6b7480" />
      <polygon points={`${x + 4 * s},${y - 66 * s} ${x + 12 * s},${y - 66 * s} ${x + 76 * s},${y} ${x + 22 * s},${y}`} fill="#525a65" />
      <polygon points={`${x - 30 * s},${y - 44 * s} ${x - 12 * s},${y - 66 * s} ${x + 12 * s},${y - 66 * s} ${x + 30 * s},${y - 44 * s} ${x + 14 * s},${y - 50 * s} ${x},${y - 42 * s} ${x - 14 * s},${y - 51 * s}`} fill="#f2f4f6" />
      {erupt ? <ellipse cx={x} cy={y - 66 * s} rx={13 * s} ry={4 * s} fill="#ff6a3a" opacity={0.6 + 0.4 * Math.sin(t * 9)} /> : null}
    </g>
  );
};

// 地図の地（海・陸・都県境・山の陰影・方眼）。g の中は基準座標（mapKanto.json と同じ）
const Base: React.FC<{v: ReturnType<typeof useView>; dim?: number; children?: React.ReactNode}> = ({v, dim = 0, children}) => {
  const {s, cx, cy} = v;
  const tr = `translate(${W / 2} ${H / 2}) scale(${s}) translate(${-cx} ${-cy})`;
  const grid: number[] = [];
  for (let k = -40; k <= 40; k++) grid.push(k * 0.25);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#123150" />
          <stop offset="1" stopColor="#0a1b2f" />
        </linearGradient>
        <filter id="coastGlow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={10 / s} /></filter>
      </defs>
      <rect width={W} height={H} fill="url(#sea)" />
      <g transform={tr}>
        {/* 浅い海の明るみ */}
        <path d={G.land} fill="none" stroke="#2f6d93" strokeWidth={34 / s} opacity={0.35} filter="url(#coastGlow)" />
        <path d={G.land} fill="#d9d3c5" />
        {/* 西の山地（静岡・山梨）を少し沈んだ色に */}
        {['19', '22'].map((k) => <path key={k} d={(G.prefs as Record<string, string>)[k]} fill="#cdc9b8" />)}
        <path d={G.borders} fill="none" stroke="#8f887a" strokeWidth={2.2} strokeDasharray="7 6" vectorEffect="non-scaling-stroke" opacity={0.8} />
        <path d={G.land} fill="none" stroke="#f5f1e8" strokeWidth={2.4} vectorEffect="non-scaling-stroke" />
        {/* うすい方眼（シミュレーションの画面らしく） */}
        <g opacity={0.09} stroke="#ffffff" strokeWidth={1.2} vectorEffect="non-scaling-stroke">
          {grid.map((g) => {
            const [x] = B(G.LON0 + g, G.LAT0);
            const [, y] = B(G.LON0, G.LAT0 + g * 0.8);
            return (
              <g key={g}>
                <line x1={x} y1={-3000} x2={x} y2={3000} vectorEffect="non-scaling-stroke" />
                <line x1={-3000} y1={y} x2={3000} y2={y} vectorEffect="non-scaling-stroke" />
              </g>
            );
          })}
        </g>
      </g>
      {dim > 0 ? <rect width={W} height={H} fill="#0b0d10" opacity={dim} /> : null}
      {children}
    </svg>
  );
};

const SeaLabel: React.FC<{p: [number, number]; text: string; o?: number}> = ({p, text, o = 1}) => (
  <Label x={p[0]} y={p[1]} text={text} size={36} c="#8fb4cf" halo="rgba(10,27,47,0.0)" anchor="middle" o={o} ls={0.3} />
);
const PrefLabel: React.FC<{p: [number, number]; text: string; o?: number}> = ({p, text, o = 0.75}) => (
  <Label x={p[0]} y={p[1]} text={text} size={28} c="#7b7466" halo="rgba(217,211,197,0.0)" anchor="middle" o={o} ls={0.35} />
);

// 灰の帯：芯にそって、ぼかした円を並べる。head は帯の先の割合（0〜1）
const AshBand: React.FC<{v: ReturnType<typeof useView>; head: number; t: number}> = ({v, head, t}) => {
  const pts = PLUME.map((ll) => v.S(ll));
  const N = 90;
  const blobs = [];
  for (let i = 0; i < N; i++) {
    const q = (i / (N - 1)) * head;
    const [x, y] = along(pts, q);
    const w = (0.03 + q * 0.11) * v.s * G.K; // 東へ行くほど広がる
    const wob = Math.sin(t * 0.8 + i * 0.7) * w * 0.12;
    const edge = clamp((head - q) / 0.06); // 先は薄く
    blobs.push(<ellipse key={i} cx={x} cy={y + wob} rx={w * 1.25} ry={w} fill="#55524d" opacity={0.17 * edge} />);
  }
  // 風に流れる灰の粒
  const parts = [];
  for (let i = 0; i < 140; i++) {
    const q0 = rnd(i * 3.1);
    const q = (q0 + t * 0.035 * (0.6 + rnd(i))) % 1;
    if (q > head) continue;
    const [x, y] = along(pts, q);
    const w = (0.03 + q * 0.11) * v.s * G.K;
    const off = (rnd(i * 7.7) - 0.5) * 1.6 * w;
    parts.push(<circle key={i} cx={x} cy={y + off} r={2.2 + rnd(i * 5) * 2.2} fill="#e8e4da" opacity={0.55 * clamp((head - q) / 0.05)} />);
  }
  return (
    <g>
      <defs><filter id="ashBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={16} /></filter></defs>
      <g filter="url(#ashBlur)">{blobs}</g>
      <g>{parts}</g>
    </g>
  );
};

// 西からの風の流れ（白い細い矢じりが東へ流れる）
const Wind: React.FC<{v: ReturnType<typeof useView>; t: number; o?: number}> = ({v, t, o = 1}) => {
  const rows: LL[][] = [
    [[138.75, 35.72], [139.1, 35.76], [139.42, 35.76]],
    [[138.5, 35.24], [138.82, 35.22], [139.05, 35.16]],
  ];
  return (
    <g opacity={0.55 * o}>
      {rows.map((r, i) => {
        const pts = r.map((ll) => v.S(ll));
        const d = smooth(pts);
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" strokeDasharray="60 46" strokeDashoffset={-t * 120 - i * 40} />
            {(() => {
              const [x, y] = pts[pts.length - 1];
              return <path d={`M ${x - 26} ${y - 18} L ${x} ${y} L ${x - 26} ${y + 18}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />;
            })()}
          </g>
        );
      })}
    </g>
  );
};

// 1. 噴煙は西からの風に乗り、神奈川の山を越えて東へ
const FM1: React.FC = () => {
  const v = useView({lon: 139.2, lat: 35.42, span: 1.8}, {lon: 139.26, lat: 35.44, span: 1.62});
  const head = lerp(0.03, 0.5, ease(clamp(v.u * 1.1)));
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1b2f'}}>
      <Base v={v}>
        <PrefLabel p={v.S([138.62, 35.6])} text="山梨県" />
        <PrefLabel p={v.S([138.55, 35.12])} text="静岡県" />
        <PrefLabel p={v.S([139.3, 35.58])} text="神奈川県" o={0.6} />
        <PrefLabel p={v.S([139.5, 35.78])} text="東京都" o={0.6} />
        <SeaLabel p={v.S([139.35, 35.08])} text="相模湾" />
        <SeaLabel p={v.S([138.7, 34.95])} text="駿河湾" />
        <SeaLabel p={v.S([139.84, 35.47])} text="東京湾" />
        <Wind v={v} t={v.t} />
        <AshBand v={v} head={head} t={v.t} />
        <City p={v.S(P.gotemba)} text="御殿場" dy={42} dx={10} />
        <City p={v.S(P.odawara)} text="小田原" />
        <City p={v.S(P.yokohama)} text="横浜" />
        <City p={v.S(P.shinjuku)} text="東京・新宿" big />
        <FujiMark p={v.S(P.fuji)} s={1.1} t={v.t} />
        <Label x={v.S(P.fuji)[0]} y={v.S(P.fuji)[1] + 56} text="富士山" size={40} anchor="middle" />
      </Base>
    </AbsoluteFill>
  );
};

// 2. やがて、横浜の空に、灰色の帯がかかり始める（東京の空はまだ青い）
const FM2: React.FC = () => {
  const v = useView({lon: 139.36, lat: 35.5, span: 1.15}, {lon: 139.48, lat: 35.545, span: 0.98});
  const head = lerp(0.46, 0.63, ease(clamp(v.u * 1.15)));
  const yk = v.S(P.yokohama);
  const reach = clamp((v.u - 0.45) / 0.3);
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1b2f'}}>
      <Base v={v}>
        <PrefLabel p={v.S([139.28, 35.6])} text="神奈川県" o={0.6} />
        <PrefLabel p={v.S([139.42, 35.76])} text="東京都" o={0.6} />
        <PrefLabel p={v.S([140.1, 35.42])} text="千葉県" o={0.6} />
        <SeaLabel p={v.S([139.4, 35.25])} text="相模湾" />
        <SeaLabel p={v.S([139.86, 35.5])} text="東京湾" />
        <Wind v={v} t={v.t} o={0.6} />
        <AshBand v={v} head={head} t={v.t} />
        {/* 横浜に帯がかかる瞬間の輪 */}
        {[0, 1].map((k) => {
          const q = clamp(reach * 1.4 - k * 0.3);
          return q > 0 && q < 1 ? <circle key={k} cx={yk[0]} cy={yk[1]} r={20 + q * 110} fill="none" stroke="#d8d2c4" strokeWidth={5 * (1 - q)} opacity={0.9 * (1 - q)} /> : null;
        })}
        <City p={v.S(P.odawara)} text="小田原" />
        <City p={yk} text="横浜" big />
        <City p={v.S(P.shinjuku)} text="東京・新宿" big />
        <City p={v.S(P.chiba)} text="千葉" />
      </Base>
    </AbsoluteFill>
  );
};

// 3. 噴火が止まった後も、雨が降るたびに、この流れ（酒匂川の泥）は何度もやってくる
const FM3: React.FC = () => {
  const v = useView({lon: 138.96, lat: 35.31, span: 0.68}, {lon: 138.99, lat: 35.305, span: 0.6});
  const riv = SAKAWA.map((ll) => v.S(ll));
  const d = smooth(riv);
  const T = useVideoConfig().durationInFrames / useVideoConfig().fps;
  // 3回の泥の流れ（雨のたびに）
  const pulses = [0.05, 0.38, 0.7].map((a) => (v.t / T - a) / 0.28);
  const rain = pulses.some((p) => p > -0.25 && p < 0.55);
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1b2f'}}>
      <Base v={v} dim={rain ? 0.12 : 0}>
        <SeaLabel p={v.S([139.22, 35.2])} text="相模湾" />
        <Label x={v.S([139.1, 35.3])[0]} y={v.S([139.1, 35.3])[1]} text="足柄平野" size={30} c="#7b7466" halo="rgba(0,0,0,0)" anchor="middle" o={0.85} ls={0.3} />
        <path d={d} fill="none" stroke="#f5f1e8" strokeWidth={16} strokeLinecap="round" opacity={0.9} />
        <path d={d} fill="none" stroke="#4f9fd1" strokeWidth={9} strokeLinecap="round" />
        {pulses.map((p, k) => {
          if (p <= 0 || p > 1.6) return null;
          const len = 1000;
          const o = p > 1 ? clamp(1 - (p - 1) / 0.6) : 1;
          const mouth = v.S(SAKAWA[SAKAWA.length - 1]);
          const fan = clamp((p - 0.85) / 0.5);
          return (
            <g key={k} opacity={o}>
              <path d={d} pathLength={len} fill="none" stroke="#8a6a44" strokeWidth={22} strokeLinecap="round" strokeDasharray={`${clamp(p) * len} ${len}`} />
              <path d={d} pathLength={len} fill="none" stroke="#b58c5a" strokeWidth={10} strokeLinecap="round" strokeDasharray={`${clamp(p) * len} ${len}`} />
              {fan > 0 ? <ellipse cx={mouth[0] + 10} cy={mouth[1] + 40 * fan} rx={30 + 110 * fan} ry={16 + 50 * fan} fill="#9a7a50" opacity={0.55 * (1 - fan * 0.4)} /> : null}
            </g>
          );
        })}
        {rain
          ? Array.from({length: 120}).map((_, i) => {
              const x = rnd(i) * W;
              const y = ((rnd(i * 2.3) * H + v.t * 900 * (0.8 + rnd(i * 5) * 0.4)) % (H + 80)) - 40;
              return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 34} stroke="#cfe0ee" strokeWidth={2.4} opacity={0.45} />;
            })
          : null}
        <Label x={riv[4][0] + 6} y={riv[4][1] - 30} text="酒匂川" size={36} c="#1d4f73" anchor="middle" />
        <City p={v.S(P.gotemba)} text="御殿場" dy={44} dx={-10} anchor="end" />
        <City p={v.S([139.06, 35.36])} text="山北" dy={48} dx={0} anchor="middle" o={0.9} />
        <City p={v.S(P.odawara)} text="小田原" dx={-20} dy={50} anchor="end" />
        <FujiMark p={v.S(P.fuji)} s={1.15} t={v.t} erupt={false} />
        <Label x={v.S(P.fuji)[0]} y={v.S(P.fuji)[1] + 58} text="富士山" size={40} anchor="middle" />
      </Base>
    </AbsoluteFill>
  );
};

// 4. 中央線も、京浜東北線も、地上を走る電車は、次々に止まる（路線の模式図。駅の位置は大まか）
const FM4: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = f / fps, u = f / (durationInFrames - 1);
  const z = lerp(1.0, 1.06, ease(u));
  // 模式の座標（画面）
  const LC = 480; // 下の字幕と駅名が重ならないよう、少し上に
  const loop = (a: number): [number, number] => [960 + 330 * Math.cos(a), LC + 270 * Math.sin(a)];
  const loopD = smooth(Array.from({length: 41}).map((_, k) => loop((2 * Math.PI * k) / 40)));
  const ST: [string, number][] = [['新宿', Math.PI], ['池袋', Math.PI * 1.32], ['上野', Math.PI * 1.75], ['東京', 0.05], ['品川', Math.PI * 0.55], ['渋谷', Math.PI * 0.82]];
  const chuo: [number, number][] = [[-80, 500], [300, 487], [630, 480], [960, 472], [1290, 470]];
  const keihin: [number, number][] = [[1170, -60], [1222, 270], [1322, 470], [1258, 680], [1040, 780], [960, 1150]];
  const lines = [
    {d: loopD, c: '#7cc242', name: '山手線', stop: 0.12, lab: [960, 184] as [number, number]},
    {d: smooth(chuo), c: '#f26b2a', name: '中央線', stop: 0.36, lab: [250, 452] as [number, number]},
    {d: smooth(keihin), c: '#19a9e1', name: '京浜東北線', stop: 0.6, lab: [1430, 380] as [number, number]},
  ];
  const haze = 0.1 + 0.25 * ease(u);
  return (
    <AbsoluteFill style={{backgroundColor: '#e9e6df'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="ashv" cx="50%" cy="50%" r="70%">
            <stop offset="0.4" stopColor="#57544e" stopOpacity={0} />
            <stop offset="1" stopColor="#3a3833" stopOpacity={0.55} />
          </radialGradient>
        </defs>
        <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
          <rect x={-100} y={-100} width={2120} height={1280} fill="#e9e6df" />
          {Array.from({length: 30}).map((_, i) => <line key={`v${i}`} x1={i * 80} y1={-100} x2={i * 80} y2={1200} stroke="#d6d2c8" strokeWidth={2} />)}
          {Array.from({length: 18}).map((_, i) => <line key={`h${i}`} x1={-100} y1={i * 80} x2={2100} y2={i * 80} stroke="#d6d2c8" strokeWidth={2} />)}
          {lines.map((l, i) => {
            const k = clamp((u - l.stop) / 0.08);
            return (
              <g key={i}>
                <path d={l.d} fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
                <path d={l.d} fill="none" stroke={l.c} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity={1 - 0.75 * k} />
                <path d={l.d} fill="none" stroke="#8b8b8b" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity={0.85 * k} />
                <Label x={l.lab[0]} y={l.lab[1]} text={l.name} size={38} c={k > 0.5 ? '#7a7a7a' : l.c} anchor="middle" />
              </g>
            );
          })}
          {/* 走る電車 → 止まる */}
          {lines.map((l, i) => {
            const pts = i === 0 ? Array.from({length: 41}).map((_, k) => loop((2 * Math.PI * k) / 40)) : i === 1 ? chuo : keihin;
            const tStop = l.stop * (durationInFrames - 1) / fps;
            const q = ([0.15, 0.6, 0.22][i] + Math.min(t, tStop) * 0.05) % 1;
            const [x, y] = along(pts, q);
            const stopped = t > tStop;
            return (
              <g key={`tr${i}`}>
                <rect x={x - 26} y={y - 15} width={52} height={30} rx={8} fill="#ffffff" stroke="#1d2228" strokeWidth={4} />
                <rect x={x - 18} y={y - 8} width={14} height={10} fill="#1d2228" />
                <rect x={x + 4} y={y - 8} width={14} height={10} fill="#1d2228" />
                {stopped ? (
                  <g opacity={clamp((t - tStop) / 0.25)}>
                    <circle cx={x} cy={y - 58} r={26} fill="#e8412c" stroke="#fff" strokeWidth={5} />
                    <rect x={x - 14} y={y - 62} width={28} height={8} fill="#fff" />
                  </g>
                ) : null}
              </g>
            );
          })}
          {ST.map(([nm, a], i) => {
            const [x, y] = loop(a);
            const out = [x + (x - 960) * 0.16, y + (y - LC) * 0.16];
            return (
              <g key={nm}>
                <circle cx={x} cy={y} r={15} fill="#fff" stroke="#1d2228" strokeWidth={5} />
                <Label x={out[0]} y={out[1] + 12} text={nm} size={34} anchor={x < 900 ? 'end' : x > 1020 ? 'start' : 'middle'} />
              </g>
            );
          })}
        </g>
        {/* 灰で、画面がだんだんかすむ */}
        <rect width={W} height={H} fill="#8a857c" opacity={haze * 0.5} />
        <rect width={W} height={H} fill="url(#ashv)" />
        {Array.from({length: 160}).map((_, i) => {
          const x = (rnd(i) * W + t * 40 * (0.5 + rnd(i * 3))) % W;
          const y = (rnd(i * 2.1) * H + t * 60 * (0.6 + rnd(i * 7))) % H;
          return <circle key={i} cx={x} cy={y} r={1.6 + rnd(i * 9) * 2} fill="#f2efe8" opacity={0.5 * haze * 2} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const FUJI_MAP: Record<string, React.FC> = {fm1: FM1, fm2: FM2, fm3: FM3, fm4: FM4};
