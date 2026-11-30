// 「もしも富士山が噴火したら」の自作イラスト 14 場面（pilots/moshimo-fuji/08_ai_images.md の番号）
import React from 'react';
import {ASH, Car, clamp, Crowd, ease, Fall, Ground, Houses, Lamp, lerp, PAPER, Person, Plane, Plume, Pole, Ridge, rnd, Scene, Sky, Towers, Truck} from './kit';

const Fuji: React.FC<{x: number; y: number; s: number; c: string; snow?: string}> = ({x, y, s, c, snow}) => (
  <g>
    <polygon points={`${x - 520 * s},${y} ${x - 70 * s},${y - 300 * s} ${x + 70 * s},${y - 300 * s} ${x + 520 * s},${y}`} fill={c} />
    {snow ? <polygon points={`${x - 150 * s},${y - 210 * s} ${x - 70 * s},${y - 300 * s} ${x + 70 * s},${y - 300 * s} ${x + 150 * s},${y - 210 * s} ${x + 80 * s},${y - 230 * s} ${x},${y - 205 * s} ${x - 80 * s},${y - 232 * s}`} fill={snow} /> : null}
  </g>
);

// 01 オフィスの窓から見る噴煙
const F01: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.1, x0: -20, x1: 20}} bg="#0e1216">
    {(t, u) => (
      <>
        <Sky id="f1" c0="#7f9bb2" c1="#cfd8dc" />
        <Fuji x={1000} y={700} s={1.0} c="#5d6f80" snow="#e9eef2" />
        <Plume x={1000} y={420} t={t} scale={0.5} c0="#e9e6df" c1="#c9c4bb" grow={0.4 + u * 1.2} lean={1.1} />
        <Towers y={760} n={16} seed={3} c="#3d4a57" h0={80} h1={300} win="#d9e2ea" lit={0.15} />
        <rect x={-200} y={-200} width={2320} height={140} fill="#161c22" />
        <rect x={-200} y={760} width={2320} height={600} fill="#161c22" />
        {[-40, 620, 1280, 1940].map((x) => <rect key={x} x={x - 18} y={-60} width={36} height={840} fill="#161c22" />)}
        <rect x={-200} y={760} width={2320} height={18} fill="#2a323a" />
        {[340, 560, 900, 1500, 1700].map((x, i) => <Person key={i} x={x} y={1080} h={330 + (i % 2) * 30} t={t} ph={i * 1.3} dir={i % 2 ? 1 : -1} arm={i === 2 ? 'up' : undefined} c="#07090b" />)}
      </>
    )}
  </Scene>
);

// 02 町に軽石が降る
const F02: React.FC = () => (
  <Scene cam={{z0: 1.04, z1: 1.12, x0: 20, x1: -20}} bg="#26231f">
    {(t) => (
      <>
        <Sky id="f2" c0="#2a2724" c1="#6f665b" />
        <Plume x={1400} y={500} t={t} scale={1.2} c0="#3b3631" c1="#4a443d" grow={1.4} lean={-0.2} />
        <Ridge y={560} amp={80} color="#2d2a26" seed={7} />
        <Houses y={800} n={14} seed={11} c="#1c1a18" h={170} />
        <Ground y={800} c="#4a4640" />
        <rect x={-200} y={800} width={2320} height={40} fill="#8d867a" opacity={0.5} />
        <Fall n={140} t={t} seed={5} color="#d8d0c0" kind="stone" size={7} speed={420} wind={15} op={0.85} />
        {Array.from({length: 30}).map((_, i) => {
          const ph = (t * 1.6 + rnd(i) * 3) % 1;
          const x = rnd(i * 7) * 2000 - 40;
          return <circle key={i} cx={x + ph * 20} cy={820 + rnd(i * 3) * 200 - Math.sin(ph * Math.PI) * 30} r={5} fill="#cfc6b4" />;
        })}
        <Crowd n={7} x0={100} x1={1700} y0={900} y1={1060} h0={200} h1={280} t={t} seed={12} walk={1.3} c="#0f0d0b" extra={(i) => ({arm: i % 2 ? 'up' : undefined, bag: i % 3 === 0})} />
      </>
    )}
  </Scene>
);

// 03 昼なのに暗い街：街灯が点き、灰が降る
const F03: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.1, x0: -20, x1: 20}} bg="#121212">
    {(t, u) => (
      <>
        <Sky id="f3" c0="#121110" c1="#3a3632" />
        <Towers y={720} n={10} seed={21} c="#1d1c1b" h0={160} h1={460} win="#e7c98a" lit={0.25} />
        <Ground y={720} c="#3a3732" />
        <polygon points="-200,1300 760,720 1160,720 2120,1300" fill="#2a2825" />
        {Array.from({length: 10}).map((_, i) => <rect key={i} x={955} y={740 + i * i * 6 + i * 14} width={10} height={14 + i * 4} fill="#bdb6a6" opacity={0.6} />)}
        {[0, 1, 2, 3].map((i) => {
          const on = clamp((u * 5 - i * 0.9));
          return (
            <g key={i}>
              <Lamp x={680 - i * 230} y={760 + i * 110} h={300 + i * 60} c="#0c0c0c" on={on * (0.85 + 0.15 * Math.sin(t * 20 + i))} glow="#ffd38a" />
              <g transform={`translate(${1920 - (680 - i * 230)} 0) scale(-1 1)`}>
                <Lamp x={0} y={760 + i * 110} h={300 + i * 60} c="#0c0c0c" on={clamp(u * 5 - i * 0.9 - 0.4)} glow="#ffd38a" />
              </g>
            </g>
          );
        })}
        <Car x={900 - (t * 40) % 300} y={900} w={220} c="#151515" lights="#fff1c2" dir={-1} />
        <Car x={1150 + (t * 30) % 200} y={820} w={140} c="#151515" lights="#fff1c2" />
        <Fall n={260} t={t} seed={9} color="#cfc8b8" size={2.4} speed={90} wind={30} op={0.7} />
        {[260, 1600].map((x, i) => <Person key={i} x={x + (i ? -t * 30 : t * 30)} y={1050} h={300} t={t} walk={0.7} dir={i ? -1 : 1} umb="#2b2b2b" mask="#d9d9d9" c="#0a0a0a" />)}
      </>
    )}
  </Scene>
);

// 04 駅と駅の間で止まった電車（ロゴなし）
const F04: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.1, x0: 30, x1: -30}} bg="#2b2a28">
    {(t) => (
      <>
        <Sky id="f4" c0="#3a3834" c1="#6e6a62" />
        <g transform="translate(0 220)">
        <Towers y={640} n={14} seed={31} c="#4a4842" h0={220} h1={600} win="#d8c79a" lit={0.1} />
        <rect x={-200} y={640} width={2320} height={40} fill="#8a857a" />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={-120 + i * 300} y={680} width={50} height={400} fill="#5b574f" />)}
        <rect x={-200} y={580} width={2320} height={20} fill="#6b665c" />
        <g transform={`translate(0 ${Math.sin(t * 0.8) * 1})`}>
          <rect x={-100} y={380} width={2000} height={200} rx={30} fill="#c9cbc8" />
          <rect x={-100} y={530} width={2000} height={18} fill="#7d8a8e" />
          {Array.from({length: 18}).map((_, i) => <rect key={i} x={-60 + i * 110} y={420} width={74} height={70} rx={8} fill="#2c3338" />)}
          {Array.from({length: 18}).map((_, i) =>
            i % 3 ? (
              <g key={`p${i}`} transform={`translate(${-24 + i * 110} ${492})`}>
                <circle cx={0} cy={-38 + Math.sin(t * 1.2 + i) * 2} r={12} fill="#0b0d0e" />
                <rect x={-14} y={-26} width={28} height={30} rx={8} fill="#0b0d0e" />
              </g>
            ) : null,
          )}
          {[300, 900, 1500].map((x) => <rect key={x} x={x} y={410} width={60} height={150} fill="#9fa4a3" />)}
        </g>
        <rect x={-200} y={575} width={2320} height={8} fill="#b9b3a6" opacity={0.8} />
        </g>
        <Fall n={220} t={t} seed={13} color="#d9d3c6" size={2.2} speed={70} wind={40} op={0.65} />
      </>
    )}
  </Scene>
);

// 05 滑走路に灰、止まった飛行機（ロゴなし）
const F05: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: -25, x1: 25}} bg="#4a4844">
    {(t) => (
      <>
        <Sky id="f5" c0="#57544e" c1="#9a958b" />
        <Towers y={560} n={6} seed={41} c="#6b685f" h0={40} h1={120} x0={200} x1={1000} />
        <rect x={1300} y={380} width={40} height={180} fill="#6b685f" />
        <rect x={1270} y={360} width={100} height={40} rx={6} fill="#6b685f" />
        <Ground y={560} c="#8a857a" />
        <polygon points="-200,1300 700,560 1200,560 2120,1300" fill="#575550" />
        {Array.from({length: 9}).map((_, i) => <rect key={i} x={945} y={580 + i * i * 7 + i * 16} width={30} height={12 + i * 6} fill="#efeae0" opacity={0.25} />)}
        <polygon points="-200,1300 700,560 1200,560 2120,1300" fill="#c7c1b4" opacity={0.45} />
        <Plane x={420} y={720} w={520} c="#e4e3df" />
        <Plane x={1500} y={650} w={380} c="#dddcd7" dir={-1} />
        <Plane x={1820} y={840} w={600} c="#e8e7e3" dir={-1} />
        {[0, 1].map((i) => <Truck key={i} x={700 + i * 520 + Math.sin(t * 0.5 + i) * 30} y={980} w={160} c="#3d3b37" wheel={t * 120} lights="#ffeec0" />)}
        <Fall n={240} t={t} seed={17} color="#e6e0d2" size={2.2} speed={60} wind={50} op={0.6} />
      </>
    )}
  </Scene>
);

// 06 歩いて帰る人の列（傘とマスク）
const F06: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: 25, x1: -25}} bg="#3a3834">
    {(t) => (
      <>
        <Sky id="f6" c0="#3c3935" c1="#77716a" />
        <Towers y={520} n={16} seed={51} c="#55524c" h0={60} h1={260} />
        <rect x={-200} y={520} width={2320} height={30} fill="#7b766c" />
        <rect x={-200} y={550} width={2320} height={180} fill="#5e5a53" />
        {Array.from({length: 8}).map((_, i) => <Car key={i} x={-100 + i * 280} y={640 + (i % 2) * 70} w={200} c="#2d2b28" />)}
        <rect x={-200} y={730} width={2320} height={22} fill="#a29c90" />
        <rect x={-200} y={752} width={2320} height={600} fill="#6e6a62" />
        <rect x={-200} y={752} width={2320} height={600} fill="#c9c3b6" opacity={0.25} />
        <Crowd n={30} x0={-260} x1={2000} y0={860} y1={1060} h0={170} h1={250} t={t} seed={61} walk={1.0} dir={1} c="#0f0e0d"
          extra={(i) => ({umb: i % 3 === 0 ? ['#2d4a6b', '#5a2e2e', '#2b2b2b'][i % 3 === 0 ? (i % 9) / 3 : 2] : undefined, mask: i % 2 ? '#e2e2e2' : undefined, bag: i % 4 === 1})} />
        <Fall n={200} t={t} seed={19} color="#ddd6c8" size={2.2} speed={70} wind={35} op={0.6} />
      </>
    )}
  </Scene>
);

// 07 江戸の町に灰が降る（絵巻風）
const F07: React.FC = () => (
  <Scene cam={{z0: 1.02, z1: 1.08, x0: -20, x1: 20}} bg={PAPER.paper} grain={0.04} vig={0.35} paper>
    {(t, u) => (
      <>
        <rect x={-200} y={-200} width={2320} height={1500} fill={PAPER.paper} />
        <rect x={-200} y={-200} width={2320} height={1500} fill="#7d7468" opacity={0.15 + u * 0.15} />
        <g opacity={0.55}>
          <Fuji x={1500} y={430} s={0.55} c={PAPER.ink2} />
          <Plume x={1500} y={270} t={t} scale={0.45} c0="#8a7f70" c1="#6d6253" grow={1.2} lean={-1.2} />
        </g>
        {[250, 380].map((y, i) => <path key={i} d={`M ${-200 + i * 500} ${y} h 1000 q 50 0 50 34 h -900 q -70 0 -150 -34 Z`} fill={PAPER.gold} opacity={0.5} />)}
        {Array.from({length: 6}).map((_, i) => {
          const x = -100 + i * 360;
          const y = 640 + (i % 2) * 30;
          return (
            <g key={i}>
              <rect x={x} y={y} width={300} height={200} fill={PAPER.paper2} stroke={PAPER.ink} strokeWidth={4} />
              <polygon points={`${x - 30},${y} ${x + 40},${y - 90} ${x + 260},${y - 90} ${x + 330},${y}`} fill="#5e5448" stroke={PAPER.ink} strokeWidth={4} />
              {Array.from({length: 8}).map((_, k) => <line key={k} x1={x - 20 + k * 44} y1={y - 4} x2={x + 46 + k * 28} y2={y - 86} stroke={PAPER.ink} strokeWidth={2} opacity={0.5} />)}
              {Array.from({length: 5}).map((_, k) => <line key={`v${k}`} x1={x + 30 + k * 60} y1={y + 30} x2={x + 30 + k * 60} y2={y + 200} stroke={PAPER.ink} strokeWidth={3} />)}
              <rect x={x - 30} y={y - 8} width={360} height={10} fill="#d8d2c6" opacity={0.4 + u * 0.4} />
            </g>
          );
        })}
        <Ground y={880} c="#cbb990" />
        <rect x={-200} y={880} width={2320} height={400} fill="#9a9488" opacity={0.2 + u * 0.3} />
        {Array.from({length: 7}).map((_, i) => {
          const d = i % 2 ? -1 : 1;
          const x = ((rnd(i) * 2200 + d * t * 45) % 2300 + 2300) % 2300 - 200;
          return <Person key={i} x={x} y={960 + (i % 3) * 40} h={200} t={t} walk={0.8} ph={i} dir={d} c={PAPER.ink} umb={i % 2 ? '#8b5a3c' : '#6d6a3f'} />;
        })}
        <Fall n={180} t={t} seed={23} color="#6b6458" size={2.2} speed={60} wind={20} op={0.55} />
      </>
    )}
  </Scene>
);

// 08 雨の住宅街：がいしに火花、明かりがひと区画ずつ消える
const F08: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: 20, x1: -20}} bg="#06080b" vig={0.65}>
    {(t, u) => (
      <>
        <Sky id="f8" c0="#05070a" c1="#151a20" />
        {[0, 1, 2, 3].map((b) => (
          <Houses key={b} y={720} n={6} seed={31 + b * 3} c="#07090c" win="#ffcf7a" lit={0.9} h={150} x0={-200 + b * 580} x1={-200 + (b + 1) * 580} t={t}
            off={() => clamp(1 - (u * 4.6 - (3 - b) * 1.0) * 3)} />
        ))}
        <Ground y={720} c="#0d1116" />
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={-200 + i * 170} y={760 + (i % 3) * 60} width={120} height={4} fill="#7f93a8" opacity={0.25} />)}
        <line x1={-200} y1={300} x2={2120} y2={330} stroke="#090b0e" strokeWidth={3} />
        <line x1={-200} y1={320} x2={2120} y2={360} stroke="#090b0e" strokeWidth={3} />
        {[260, 1100, 1800].map((x, i) => <Pole key={i} x={x} y={760} h={520} c="#090b0e" spark={Math.max(0, Math.sin(t * (7 + i * 3) + i * 2) - 0.75) * 4} />)}
        <Fall n={240} t={t} seed={29} color="#a7b7c7" kind="rain" size={3} speed={900} wind={15} op={0.45} />
        <Person x={600 + t * 20} y={1020} h={260} t={t} walk={0.6} umb="#20262d" c="#030405" />
      </>
    )}
  </Scene>
);

// 09 公園の給水車に長い列
const F09: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: -25, x1: 25}} bg="#6a665e">
    {(t) => (
      <>
        <Sky id="f9" c0="#8b877d" c1="#c4beb1" />
        {Array.from({length: 7}).map((_, i) => (
          <g key={i}>
            <rect x={-100 + i * 320} y={380} width={20} height={200} fill="#4a443c" />
            <circle cx={-90 + i * 320} cy={360} r={110} fill="#6f6c5e" />
            <circle cx={-90 + i * 320} cy={340} r={90} fill="#8b8778" opacity={0.6} />
          </g>
        ))}
        <Ground y={580} c="#a39d90" />
        <Truck x={1500} y={760} w={480} c="#3c4146" tank="#d9dbd8" />
        {[0, 1].map((k) => <rect key={k} x={1290 + k * 70} y={640} width={14} height={80} fill="#2f6fb2" />)}
        {Array.from({length: 16}).map((_, i) => {
          const s = i / 15;
          const x = lerp(1250, -150, s) + Math.sin(t * 0.5 + i) * 6;
          const y = lerp(800, 1060, s);
          return (
            <g key={i}>
              <Person x={x} y={y} h={lerp(170, 290, s)} t={t} ph={i} walk={i === 0 ? 0.5 : 0} c="#1b1a18" mask={i % 3 ? '#e5e5e5' : undefined} />
              <rect x={x + 18} y={y - lerp(60, 100, s)} width={lerp(30, 50, s)} height={lerp(36, 60, s)} rx={4} fill={i % 2 ? '#e8e2d0' : '#3f7cb8'} />
            </g>
          );
        })}
        <Fall n={80} t={t} seed={33} color="#e9e3d6" size={1.8} speed={40} wind={30} op={0.45} />
      </>
    )}
  </Scene>
);

// 10 灰の泥で動けない車
const F10: React.FC = () => (
  <Scene cam={{z0: 1.04, z1: 1.1, x0: 0, x1: 0, shake: 1}} bg="#2c2a27">
    {(t) => (
      <>
        <Sky id="f10" c0="#2d2b28" c1="#55514a" />
        <Houses y={540} n={12} seed={41} c="#22201d" h={150} />
        <polygon points="-200,640 2120,420 2120,1300 -200,1300" fill="#5d5850" />
        <polygon points="-200,640 2120,420 2120,1300 -200,1300" fill="#7a7468" opacity={0.6} />
        <Fall n={200} t={t} seed={37} color="#b8b2a6" kind="rain" size={3} speed={800} wind={10} op={0.35} />
        {[0, 1, 2].map((i) => {
          const x = 380 + i * 560;
          const y = 760 - i * 105;
          const rot = -6.5;
          const sp = Math.sin(t * 3 + i) * 3;
          return (
            <g key={i}>
              <Car x={x + sp} y={y} w={300} c={['#2c2f33', '#3a3530', '#25292d'][i]} rot={rot} wheel={t * 900} lights="#ffeec0" />
              {Array.from({length: 7}).map((_, k) => {
                const ph = (t * 2.4 + k / 7 + i * 0.3) % 1;
                return <circle key={k} cx={x - 100 - ph * 140} cy={y + 4 - Math.sin(ph * Math.PI) * 70} r={8 - ph * 5} fill="#4e4940" opacity={1 - ph} />;
              })}
            </g>
          );
        })}
        <Person x={1600 - t * 10} y={1040} h={300} t={t} walk={0.3} umb="#2a2a2a" mask="#dddddd" dir={-1} c="#0c0b0a" />
      </>
    )}
  </Scene>
);

// 11 公園に積み上がる灰の土のう袋とブルーシート
const F11: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.1, x0: 25, x1: -25}} bg="#76726a">
    {(t) => (
      <>
        <Sky id="f11" c0="#9a958a" c1="#d6d0c2" />
        {Array.from({length: 6}).map((_, i) => (
          <g key={i}>
            <rect x={-60 + i * 380} y={360} width={22} height={220} fill="#4b463e" />
            <circle cx={-50 + i * 380} cy={330} r={120} fill="#7f7b6c" />
          </g>
        ))}
        <Ground y={580} c="#aaa497" />
        {[[500, 860, 1.0], [1250, 820, 0.85], [1750, 760, 0.6], [150, 760, 0.55]].map(([cx, cy, s], m) => (
          <g key={m}>
            {Array.from({length: 6}).map((_, r) =>
              Array.from({length: 8 - r}).map((__, k) => {
                const w = 90 * s;
                const x = cx - ((8 - r) * w) / 2 + k * w + (r % 2) * w * 0.1;
                const y = cy - r * 46 * s;
                return <rect key={`${r}-${k}`} x={x} y={y - 46 * s} width={w - 4} height={46 * s} rx={16 * s} fill={['#d9d4c6', '#cdc7b7', '#e4dfd2'][(r + k) % 3]} stroke="#8d877a" strokeWidth={2} />;
              }),
            )}
            <path d={`M ${cx - 150 * s} ${cy - 270 * s} Q ${cx} ${cy - 330 * s + Math.sin(t * 1.5 + m) * 10 * s} ${cx + 160 * s} ${cy - 250 * s} L ${cx + 200 * s} ${cy - 120 * s} L ${cx - 190 * s} ${cy - 140 * s} Z`} fill="#2f6fb2" opacity={0.92} />
          </g>
        ))}
        {Array.from({length: 4}).map((_, i) => {
          const d = i % 2 ? -1 : 1;
          const x = ((i * 520 + d * t * 50) % 2300 + 2300) % 2300 - 200;
          return <Person key={i} x={x} y={1000 + (i % 2) * 50} h={250} t={t} walk={0.8} dir={d} arm="carry" mask="#e5e5e5" c="#1a1917" bag={i % 2 === 0} />;
        })}
      </>
    )}
  </Scene>
);

// 12 谷を駆け下りる泥流（人なし）
const F12: React.FC = () => (
  <Scene cam={{z0: 1.04, z1: 1.13, x0: -20, x1: 20, y0: -10, y1: 15}} bg="#3a3833">
    {(t) => (
      <>
        <Sky id="f12" c0="#48463f" c1="#7c776d" />
        <polygon points="-200,1300 -200,200 700,120 900,1300" fill="#4d4a42" />
        <polygon points="2120,1300 2120,180 1200,140 1020,1300" fill="#57534a" />
        <polygon points="-200,200 700,120 820,520 -200,700" fill="#8b867a" opacity={0.5} />
        {Array.from({length: 22}).map((_, i) => {
          const left = i % 2 === 0;
          const x = left ? lerp(-150, 700, rnd(i)) : lerp(1150, 2050, rnd(i));
          const y = lerp(260, 1000, rnd(i * 3));
          const h = 60 + rnd(i * 5) * 60;
          return <polygon key={`t${i}`} points={`${x - h * 0.3},${y} ${x},${y - h} ${x + h * 0.3},${y}`} fill="#2c2f27" opacity={0.85} />;
        })}
        <path d="M 780 120 Q 900 500 860 760 Q 820 960 600 1300 L 1400 1300 Q 1100 980 1080 760 Q 1060 500 1140 120 Z" fill="#5c4a35" />
        {Array.from({length: 34}).map((_, i) => {
          const s = (t * 0.28 + rnd(i)) % 1;
          const x = lerp(960 + (rnd(i * 3) - 0.5) * 200, 980 + (rnd(i * 5) - 0.5) * 700, s);
          const y = lerp(140, 1240, s);
          return <ellipse key={i} cx={x} cy={y} rx={8 + s * 40} ry={4 + s * 14} fill={i % 3 ? '#7a6346' : '#3c3024'} />;
        })}
        {Array.from({length: 14}).map((_, i) => {
          const s = (t * 0.32 + rnd(i * 11)) % 1;
          const x = lerp(950, 900 + rnd(i * 13) * 300, s);
          const y = lerp(160, 1200, s);
          return <polygon key={`r${i}`} transform={`rotate(${t * 200 + i * 40} ${x} ${y})`} points={`${x - 14 - s * 20},${y} ${x},${y - 10 - s * 16} ${x + 16 + s * 18},${y + 2} ${x},${y + 12 + s * 14}`} fill="#2a2520" />;
        })}
        <path d="M 600 1300 Q 960 1180 1400 1300" stroke="#a89377" strokeWidth={10} fill="none" opacity={0.5} />
        <rect x={-200} y={1150} width={2320} height={200} fill="#4a5a5e" opacity={0.7} />
        <rect x={-200} y={1150} width={2320} height={200} fill="#6b5640" opacity={0.6 + 0.1 * Math.sin(t)} />
      </>
    )}
  </Scene>
);

// 13 片側だけ灰を取った大通り（トラックと土のう袋）
const F13: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: -20, x1: 20}} bg="#5c5850">
    {(t) => (
      <>
        <Sky id="f13" c0="#7e796f" c1="#bdb6a8" />
        <Towers y={560} n={12} seed={61} c="#6a665d" h0={80} h1={320} />
        <Ground y={560} c="#c9c3b5" />
        <polygon points="-200,1300 760,560 1160,560 2120,1300" fill="#c9c3b5" />
        <polygon points="200,1300 860,560 1000,560 1300,1300" fill="#3a3936" />
        {Array.from({length: 9}).map((_, i) => <rect key={i} x={928} y={580 + i * i * 7 + i * 16} width={8} height={12 + i * 5} fill="#e9e5da" opacity={0.6} />)}
        {Array.from({length: 7}).map((_, i) => {
          const s = i / 6;
          const x = lerp(1180, 1800, s);
          const y = lerp(600, 1000, s);
          return (
            <g key={i}>
              {[0, 1, 2].map((k) => <rect key={k} x={x - 30 * (0.4 + s) + k * 30 * (0.4 + s)} y={y - 20 * (0.4 + s)} width={28 * (0.4 + s)} height={20 * (0.4 + s)} rx={6} fill="#e4dfd2" stroke="#8d877a" />)}
              <rect x={x - 15 * (0.4 + s)} y={y - 40 * (0.4 + s)} width={28 * (0.4 + s)} height={20 * (0.4 + s)} rx={6} fill="#dad4c6" stroke="#8d877a" />
            </g>
          );
        })}
        <Truck x={lerp(640, 900, ((t * 0.05) % 1))} y={lerp(1150, 780, ((t * 0.05) % 1))} w={lerp(420, 260, (t * 0.05) % 1)} c="#2c2b29" bed="#cfc9bb" wheel={t * 200} lights="#ffeec0" />
        <Truck x={lerp(980, 1150, ((t * 0.06 + 0.3) % 1))} y={lerp(640, 900, ((t * 0.06 + 0.3) % 1))} w={lerp(140, 300, (t * 0.06 + 0.3) % 1)} c="#2c2b29" bed="#a69f90" wheel={-t * 200} />
        {[0, 1, 2].map((i) => <Person key={i} x={1500 + i * 140} y={980 + i * 30} h={230} t={t} walk={0} arm="carry" ph={i * 2} mask="#e5e5e5" dir={-1} c="#1f1d1a" />)}
        <Fall n={60} t={t} seed={41} color="#efeae0" size={1.6} speed={40} wind={30} op={0.4} />
      </>
    )}
  </Scene>
);

// 14 宝永の火口の斜面を転がる小石
const F14: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.1, x0: 20, x1: -20, y0: 10, y1: -10}} vig={0.45}>
    {(t) => (
      <>
        <Sky id="f14" c0="#4f7aa3" c1="#c9d6df" />
        <polygon points="-200,1300 -200,700 500,260 1000,60 1500,200 2120,640 2120,1300" fill="#5b4a44" />
        <ellipse cx={1050} cy={420} rx={420} ry={230} fill="#3c302b" />
        <ellipse cx={1060} cy={450} rx={330} ry={160} fill="#2c2420" />
        <path d="M 630 420 Q 1050 120 1470 420" stroke="#7a6559" strokeWidth={16} fill="none" />
        {Array.from({length: 20}).map((_, i) => <line key={i} x1={rnd(i) * 1920} y1={700 + rnd(i * 3) * 300} x2={rnd(i) * 1920 + 60} y2={760 + rnd(i * 3) * 300} stroke="#6f5d54" strokeWidth={4} />)}
        <polygon points="-200,1300 -200,860 600,760 1300,800 2120,900 2120,1300" fill="#6e5b51" />
        {Array.from({length: 12}).map((_, i) => {
          const s = (t * 0.18 + rnd(i)) % 1;
          const x = lerp(700 + rnd(i * 5) * 700, 400 + rnd(i * 7) * 1300, s);
          const y = lerp(560, 1060, s) - Math.abs(Math.sin(s * 18 + i)) * 26;
          const r = 6 + rnd(i * 9) * 12;
          return <polygon key={i} transform={`rotate(${s * 900} ${x} ${y})`} points={`${x - r},${y} ${x},${y - r} ${x + r},${y + r * 0.2} ${x},${y + r}`} fill="#2c2420" />;
        })}
        <Person x={240 + t * 15} y={1000} h={150} t={t} walk={0.5} c="#1a1513" bag />
      </>
    )}
  </Scene>
);

export const FUJI: Record<string, React.FC> = {f01: F01, f02: F02, f03: F03, f04: F04, f05: F05, f06: F06, f07: F07, f08: F08, f09: F09, f10: F10, f11: F11, f12: F12, f13: F13, f14: F14};
