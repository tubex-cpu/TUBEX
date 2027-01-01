// 「もしも南海トラフ巨大地震が起きたら」の自作イラスト 14 場面（pilots/moshimo-nankai/08_ai_images.md の番号）
import React from 'react';
import {Boat, Car, clamp, Crowd, DAY, ease, Fall, Ground, Houses, lerp, NIGHT, PAPER, Person, Ridge, rnd, Scene, Sea, Sky, Towers} from './kit';

// 01 静岡の漁港、昼休み
const N01: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.1, x0: -30, x1: 30}} vig={0.4}>
    {(t) => (
      <>
        <Sky id="s1" c0={DAY.sky0} c1={DAY.sky1} />
        <circle cx={1500} cy={170} r={60} fill={DAY.sun} opacity={0.75} />
        <Ridge y={470} amp={170} color={DAY.far} seed={11} n={7} />
        <Ridge y={520} amp={90} color={DAY.mid} seed={23} n={11} />
        <Houses y={540} n={26} seed={5} c="#2a3a47" h={42} x0={-200} x1={1100} />
        <Sea y={540} color={DAY.sea} line={DAY.foam} t={t} op={0.45} />
        {[0, 1, 2, 3].map((i) => <Boat key={i} x={420 + i * 330} y={700 + (i % 2) * 22} w={260 - i * 12} c="#1d2b36" cab="#d9dcd6" t={t} ph={i * 1.7} />)}
        {Array.from({length: 4}).map((_, i) => {
          const x = ((t * 60 + i * 520) % 2300) - 200;
          const y = 220 + i * 40 + Math.sin(t * 2 + i) * 18;
          const fl = Math.sin(t * 9 + i) * 10;
          return <path key={i} d={`M ${x - 22} ${y + fl} Q ${x - 10} ${y - 8} ${x} ${y} Q ${x + 10} ${y - 8} ${x + 22} ${y + fl}`} stroke="#1c2630" strokeWidth={4} fill="none" />;
        })}
        <rect x={-200} y={800} width={2320} height={400} fill="#4b5560" />
        <rect x={-200} y={800} width={2320} height={12} fill="#6c7782" />
        {[300, 520, 760, 1180, 1420].map((x, i) => (
          <g key={i}>
            <Person x={x} y={930 + (i % 2) * 30} h={150} t={t} sit ph={i} c="#141b22" />
            <rect x={x + 30} y={880 + (i % 2) * 30 + Math.sin(t * 2 + i) * 2} width={36} height={18} rx={3} fill="#c94b3a" />
          </g>
        ))}
        <Person x={((t * 70) % 2400) - 100} y={1010} h={200} t={t} walk={0.9} c="#10161c" />
        <Person x={1800 - ((t * 55) % 2200)} y={990} h={185} t={t} walk={0.8} dir={-1} ph={2} c="#10161c" />
      </>
    )}
  </Scene>
);

// 02 避難タワーの階段に人が急ぐ
const N02: React.FC = () => (
  <Scene cam={{z0: 1.02, z1: 1.12, x0: 30, x1: -30, y0: 10, y1: -20}}>
    {(t) => {
      const tx = 960;
      const stairs: [number, number][] = [];
      for (let k = 0; k < 6; k++) {
        const yb = 960 - k * 110;
        stairs.push([k % 2 ? tx + 120 : tx - 120, yb], [k % 2 ? tx - 120 : tx + 120, yb - 110]);
      }
      const pathPos = (s: number) => {
        const seg = Math.floor(s);
        const u = s - seg;
        const k = Math.min(5, seg);
        const yb = 960 - k * 110;
        const xa = k % 2 ? tx + 120 : tx - 120;
        const xb = k % 2 ? tx - 120 : tx + 120;
        return [lerp(xa, xb, u), yb - 110 * u];
      };
      return (
        <>
          <Sky id="s2" c0="#3c4752" c1="#77818a" />
          <Ridge y={560} amp={60} color="#4b5761" seed={3} />
          <Houses y={760} n={18} seed={8} c="#262e36" h={90} />
          <g>
            <line x1={1580} y1={900} x2={1580} y2={420} stroke="#20262c" strokeWidth={10} />
            <polygon points="1580,430 1640,410 1640,460" fill="#20262c" />
            {[0, 1, 2].map((i) => {
              const r = ((t * 70 + i * 50) % 150) + 20;
              return <path key={i} d={`M ${1650 + r * 0.3} ${435 - r * 0.6} Q ${1650 + r} 435 ${1650 + r * 0.3} ${435 + r * 0.6}`} stroke="#d8dde2" strokeWidth={4} fill="none" opacity={1 - r / 170} />;
            })}
          </g>
          <rect x={tx - 190} y={280} width={380} height={30} fill="#1b2128" />
          <line x1={tx - 190} y1={250} x2={tx + 190} y2={250} stroke="#1b2128" strokeWidth={6} />
          {[tx - 170, tx + 170].map((x, i) => <rect key={i} x={x - 12} y={280} width={24} height={720} fill="#1b2128" />)}
          {Array.from({length: 6}).map((_, k) => (
            <g key={k}>
              <line x1={tx - 170} y1={960 - k * 110} x2={tx + 170} y2={850 - k * 110} stroke="#2a323a" strokeWidth={6} />
              <line x1={tx + 170} y1={960 - k * 110} x2={tx - 170} y2={850 - k * 110} stroke="#2a323a" strokeWidth={6} />
            </g>
          ))}
          {stairs.map((p, i) => (i % 2 === 0 ? <line key={i} x1={p[0]} y1={p[1]} x2={stairs[i + 1][0]} y2={stairs[i + 1][1]} stroke="#5d6871" strokeWidth={12} /> : null))}
          {Array.from({length: 14}).map((_, i) => {
            const s = (t * 0.32 + i * 0.42) % 6;
            const [x, y] = pathPos(s);
            const seg = Math.floor(s);
            return <Person key={i} x={x} y={y - 4} h={70} t={t} walk={1.6} ph={i} dir={seg % 2 ? -1 : 1} c="#0a0d10" child={i % 5 === 2} />;
          })}
          <Ground y={980} c="#2b3239" />
          <Crowd n={22} x0={-150} x1={760} y0={990} y1={1080} h0={120} h1={200} t={t} seed={4} walk={1.2} dir={1} c="#0b0e12" />
          <Crowd n={10} x0={1150} x1={2000} y0={995} y1={1070} h0={120} h1={190} t={t} seed={9} walk={1.2} dir={-1} c="#0b0e12" />
        </>
      );
    }}
  </Scene>
);

// 03 黒い水が堤防を越える（人は描かない）
const N03: React.FC = () => (
  <Scene cam={{z0: 1.04, z1: 1.14, x0: 0, x1: 0, y0: 0, y1: 20, shake: 2}}>
    {(t, u) => {
      const crest = lerp(300, 170, ease(u * 1.3));
      const over = ease((u - 0.2) / 0.6);
      const top = (i: number) => crest + Math.sin(i * 0.8 + t * 2.4) * 22 + rnd(i) * 26;
      const body: string[] = ['-200,600'];
      for (let i = 0; i <= 24; i++) body.push(`${-200 + i * 100},${top(i)}`);
      body.push('2120,600');
      return (
        <>
          <Sky id="s3" c0="#1b2025" c1="#3a4248" />
          <polygon points={body.join(' ')} fill="#1d1a14" />
          {Array.from({length: 30}).map((_, i) => {
            const x = -200 + i * 80 + Math.sin(t + i) * 10;
            return <path key={`st${i}`} d={`M ${x} ${top(i * 0.8) + 30} q ${10 + rnd(i) * 20} 120 ${-10} 260`} stroke="#4b4334" strokeWidth={6 + rnd(i * 3) * 8} fill="none" opacity={0.55} />;
          })}
          {Array.from({length: 24}).map((_, i) => (
            <path key={`c${i}`} d={`M ${-230 + i * 100} ${top(i) + 18} q 40 -46 96 -10 q -26 -4 -36 22`} fill="#d3ccbb" opacity={0.75} />
          ))}
          {Array.from({length: 60}).map((_, i) => {
            const ph = (t * 0.9 + rnd(i * 7)) % 1;
            const x = rnd(i) * 2300 - 200 + ph * 40;
            const y = top(Math.floor((x + 200) / 100)) - ph * 90;
            return <circle key={`sp${i}`} cx={x} cy={y} r={3 + rnd(i * 3) * 6} fill="#e3ddd0" opacity={0.7 * (1 - ph)} />;
          })}
          <rect x={-200} y={560} width={2320} height={100} fill="#6f7377" />
          <rect x={-200} y={560} width={2320} height={14} fill="#8d9195" />
          <polygon
            points={`-200,556 2120,556 ${Array.from({length: 25}).map((_, i) => `${2120 - i * 100},${556 + over * (70 + Math.sin(i * 1.7 + t * 3) * 25 + rnd(i) * 40)}`).join(' ')} -200,556`}
            fill="#1d1a14" opacity={over > 0.02 ? 1 : 0}
          />
          {Array.from({length: 12}).map((_, i) => (
            <path key={`fo${i}`} d={`M ${-150 + i * 180 + Math.sin(t * 2 + i) * 20} 566 q 30 ${30 * over} 10 ${70 * over}`} stroke="#8b8270" strokeWidth={5} fill="none" opacity={0.6 * over} />
          ))}
          <Ground y={660} c="#2c3034" />
          <polygon points={`-200,660 2120,660 2120,${660 + over * 220} -200,${660 + over * 260}`} fill="#1d1a14" opacity={over} />
          {Array.from({length: 18}).map((_, i) => {
            const x = ((rnd(i) * 2300 + t * 160) % 2300) - 200;
            const y = 640 + rnd(i * 3) * 200 * over;
            return <rect key={i} x={x} y={y} width={30 + rnd(i * 7) * 50} height={8 + rnd(i * 5) * 10} fill="#6a5a44" opacity={over} transform={`rotate(${t * 60 + i * 40} ${x} ${y})`} />;
          })}
          <Houses y={930} n={10} seed={31} c="#15181b" h={170} />
          <Car x={600 + over * 180} y={880} w={170} c="#3a4045" rot={over * 18} />
          <Car x={1300 + over * 120} y={900} w={150} c="#31373c" rot={-over * 12} dir={-1} />
          <polygon points={`-200,${1010 - over * 60} 2120,${1010 - over * 80} 2120,1300 -200,1300`} fill="#1d1a14" opacity={0.92 * over} />
        </>
      );
    }}
  </Scene>
);

// 04 高層ビルのオフィス、椅子が滑る
const N04: React.FC = () => (
  <Scene cam={{z0: 1.06, z1: 1.12, x0: -20, x1: 20, shake: 5}} bg="#0e141b">
    {(t) => {
      const swing = Math.sin(t * 1.3) * 120;
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#1b232c" />
          <rect x={200} y={120} width={1520} height={480} fill="#5a6e80" />
          <g transform={`translate(${1200 + Math.sin(t * 1.3 - 0.6) * 18} 600) skewX(${Math.sin(t * 1.3) * 2.5})`}>
            <rect x={0} y={-460} width={300} height={460} fill="#2f3d4a" />
            {Array.from({length: 14}).map((_, r) => Array.from({length: 9}).map((__, k) => <rect key={`${r}${k}`} x={14 + k * 32} y={-446 + r * 32} width={16} height={18} fill="#8fa3b5" opacity={0.5} />))}
          </g>
          <Towers y={600} n={6} seed={41} c="#3c4b59" h0={120} h1={300} x0={200} x1={1150} />
          {[200, 580, 960, 1340, 1720].map((x) => <rect key={x} x={x - 10} y={120} width={20} height={480} fill="#141a20" />)}
          <polygon points="-200,600 2120,600 2120,1300 -200,1300" fill="#2a3138" />
          {Array.from({length: 9}).map((_, i) => <line key={i} x1={960 + (i - 4) * 140} y1={600} x2={960 + (i - 4) * 560} y2={1080} stroke="#353d45" strokeWidth={3} />)}
          <g transform={`rotate(${4 + Math.sin(t * 1.3) * 3} 1780 600)`}>
            <rect x={1700} y={330} width={160} height={270} fill="#3b434c" />
            {[0, 1, 2].map((k) => <rect key={k} x={1712} y={350 + k * 80} width={136} height={8} fill="#1f252b" />)}
            {[0, 1, 2, 3].map((k) => <rect key={k} x={1716 + k * 32 + Math.sin(t * 1.3) * 10} y={360 + (k % 2) * 80} width={22} height={60} fill={['#7d6a52', '#55636f', '#6b5d4a', '#4d5a66'][k]} />)}
          </g>
          <rect x={300} y={700} width={520} height={30} fill="#46505a" />
          <rect x={320} y={730} width={20} height={150} fill="#3a434c" />
          <rect x={780} y={730} width={20} height={150} fill="#3a434c" />
          <Person x={560} y={880} h={160} t={t} crouch ph={1} c="#0b0f13" />
          <rect x={1100} y={760} width={600} height={30} fill="#46505a" />
          <rect x={1120} y={790} width={20} height={190} fill="#3a434c" />
          <rect x={1660} y={790} width={20} height={190} fill="#3a434c" />
          <Person x={1400} y={980} h={170} t={t} crouch ph={3} dir={-1} c="#0b0f13" />
          {[0, 1].map((i) => {
            const x = 900 + swing * (i ? -1.2 : 1) + i * 120;
            const y = 960 + i * 70;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.6 + i) * 6})`}>
                <rect x={-50} y={-150} width={100} height={90} rx={14} fill="#11161b" />
                <rect x={-60} y={-70} width={120} height={22} rx={8} fill="#11161b" />
                <line x1={0} y1={-48} x2={0} y2={-12} stroke="#11161b" strokeWidth={10} />
                <line x1={-50} y1={-10} x2={50} y2={-10} stroke="#11161b" strokeWidth={8} />
                {[-46, 0, 46].map((d) => <circle key={d} cx={d} cy={0} r={9} fill="#11161b" />)}
              </g>
            );
          })}
        </>
      );
    }}
  </Scene>
);

// 05 トンネルの中で止まった列車の車内（ロゴ・塗装なし）
const N05: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: 0, x1: 0}} bg="#05070a" vig={0.7}>
    {(t) => {
      const fl = 0.75 + 0.25 * (Math.sin(t * 13) > 0.85 ? 0.3 : 1);
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#0a0d11" />
          <polygon points="0,0 1920,0 1240,380 680,380" fill="#121820" />
          <polygon points="680,380 1240,380 1240,640 680,640" fill="#0d1116" />
          <rect x={760} y={430} width={400} height={150} fill="#16201a" opacity={0.6 * fl} />
          <rect x={900} y={455} width={120} height={36} fill="#3ad07a" opacity={0.75 * fl} />
          <polygon points="0,0 680,380 680,640 0,1080" fill="#0e1318" />
          <polygon points="1920,0 1240,380 1240,640 1920,1080" fill="#0e1318" />
          {[0, 1, 2, 3].map((k) => {
            const a = 1 - k * 0.22;
            const x0 = lerp(0, 680, k / 4);
            const x1 = lerp(0, 680, (k + 0.7) / 4);
            const y0 = lerp(140, 400, k / 4);
            const y1 = lerp(560, 600, k / 4);
            return (
              <g key={k}>
                <polygon points={`${x0},${y0} ${x1},${y0 + 60 * a} ${x1},${y1 - 40 * a} ${x0},${y1}`} fill="#030405" />
                <polygon points={`${1920 - x0},${y0} ${1920 - x1},${y0 + 60 * a} ${1920 - x1},${y1 - 40 * a} ${1920 - x0},${y1}`} fill="#030405" />
              </g>
            );
          })}
          <polygon points="0,1080 680,640 1240,640 1920,1080" fill="#151a20" />
          {Array.from({length: 5}).map((_, k) => {
            const s = 1 - k * 0.17;
            const y = 1080 - k * 95;
            const xl = lerp(0, 680, k / 5.5);
            return (
              <g key={k}>
                {[xl + 40 * s, 1920 - xl - 300 * s].map((x, j) => (
                  <g key={j}>
                    <rect x={x} y={y - 330 * s} width={260 * s} height={240 * s} rx={26 * s} fill="#1d252e" />
                    {k < 4 ? (
                      <g transform={`translate(${x + 80 * s + Math.sin(t * 0.9 + k + j) * 4} ${y - 300 * s}) rotate(${Math.sin(t * 0.7 + k * 2 + j) * 4})`}>
                        <circle cx={0} cy={0} r={36 * s} fill="#06080a" />
                        <rect x={-50 * s} y={20 * s} width={100 * s} height={60 * s} rx={20 * s} fill="#06080a" />
                      </g>
                    ) : null}
                  </g>
                ))}
              </g>
            );
          })}
          <rect x={-200} y={-200} width={2320} height={1500} fill="#3ad07a" opacity={0.04 * fl} />
        </>
      );
    }}
  </Scene>
);

// 06 地下街の階段に水が流れ込む（下から見上げる）
const N06: React.FC = () => (
  <Scene cam={{z0: 1.04, z1: 1.12, x0: 10, x1: -10, y0: 10, y1: -10}} bg="#0b0d0f">
    {(t) => (
      <>
        <rect x={-200} y={-200} width={2320} height={1500} fill="#15191d" />
        <rect x={640} y={0} width={640} height={250} fill="#6b7680" />
        <Fall n={60} t={t} seed={3} color="#9fb0bf" kind="rain" size={4} speed={600} wind={10} op={0.5} y0={0} y1={250} />
        {Array.from({length: 13}).map((_, k) => {
          const y = 250 + k * k * 4.6 + k * 22;
          const half = 330 + k * 46;
          return <rect key={k} x={960 - half} y={y} width={half * 2} height={10 + k * 2.4} fill={k % 2 ? '#2c3237' : '#353c42'} />;
        })}
        <polygon points="630,250 1290,250 1900,1080 20,1080" fill="#5b4a33" opacity={0.55} />
        {Array.from({length: 40}).map((_, i) => {
          const lane = rnd(i) * 2 - 1;
          const s = (t * 0.9 + rnd(i * 3)) % 1;
          const y = 250 + s * s * 830;
          const x = 960 + lane * (320 + s * 600);
          return <line key={i} x1={x} y1={y} x2={x + lane * 20} y2={y + 30 + s * 90} stroke="#c9b48e" strokeWidth={2 + s * 5} opacity={0.6} strokeLinecap="round" />;
        })}
        <line x1={600} y1={250} x2={150} y2={1080} stroke="#8a949c" strokeWidth={14} />
        <line x1={1320} y1={250} x2={1770} y2={1080} stroke="#8a949c" strokeWidth={14} />
        <Person x={lerp(460, 520, (t % 6) / 6)} y={lerp(760, 690, (t % 6) / 6)} h={260} t={t} walk={0.5} arm="rail" dir={-1} c="#0a0c0e" />
        <Person x={1260} y={900} h={300} t={t} walk={0.45} arm="rail" ph={2} c="#0a0c0e" />
        <rect x={-200} y={-200} width={2320} height={180} fill="#0b0d0f" />
      </>
    )}
  </Scene>
);

// 07 改札の前にあふれる人
const N07: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.1, x0: -25, x1: 25}} bg="#101418">
    {(t) => (
      <>
        <rect x={-200} y={-200} width={2320} height={1500} fill="#1c232a" />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={-150 + i * 300} y={60} width={200} height={14} rx={7} fill="#e8eef2" opacity={0.75} />)}
        <rect x={300} y={160} width={520} height={90} rx={8} fill="#0f1418" />
        <rect x={320} y={180} width={480} height={50} rx={4} fill="#d9a33a" opacity={0.25 + 0.1 * Math.sin(t * 3)} />
        <rect x={1100} y={160} width={520} height={90} rx={8} fill="#0f1418" />
        <rect x={1120} y={180} width={480} height={50} rx={4} fill="#d9a33a" opacity={0.25 + 0.1 * Math.sin(t * 3 + 1)} />
        <rect x={-200} y={480} width={2320} height={900} fill="#2c343b" />
        {Array.from({length: 9}).map((_, i) => (
          <g key={i}>
            <rect x={60 + i * 210} y={420} width={60} height={160} rx={6} fill="#5a646d" />
            <rect x={120 + i * 210} y={470} width={50} height={14} fill="#c43a2e" opacity={0.85} />
          </g>
        ))}
        <Crowd n={46} x0={-150} x1={2070} y0={560} y1={1000} h0={150} h1={360} t={t} seed={17} c={(i) => (i % 4 ? '#0b0f13' : '#141a20')}
          extra={(i) => ({walk: i % 7 === 0 ? 0.6 : 0, sit: i % 11 === 3, bag: i % 5 === 1})} />
        {Array.from({length: 7}).map((_, i) => {
          const x = 200 + i * 260 + rnd(i) * 80;
          const y = 700 + rnd(i * 3) * 220;
          return <rect key={i} x={x} y={y} width={22} height={34} rx={4} fill="#a8d4ff" opacity={0.6 + 0.3 * Math.sin(t * 2 + i)} />;
        })}
      </>
    )}
  </Scene>
);

// 08 夜、まだ揺れていない海沿いの町（静か）
const N08: React.FC = () => (
  <Scene cam={{z0: 1.02, z1: 1.07, x0: -15, x1: 15}} bg={NIGHT.sky0} grain={0.05}>
    {(t) => (
      <>
        <Sky id="s8" c0="#060b14" c1="#18263a" />
        {Array.from({length: 90}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i * 3) * 420} r={rnd(i * 5) * 1.8 + 0.4} fill="#dfe8ff" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
        <circle cx={1450} cy={190} r={46} fill="#f4ecd2" />
        <Ridge y={520} amp={150} color="#0d1622" seed={51} n={8} />
        <Houses y={640} n={30} seed={13} c="#070b11" win={NIGHT.lamp} lit={0.75} h={70} t={t} />
        <rect x={-200} y={640} width={2320} height={700} fill="#0c1726" />
        {Array.from({length: 12}).map((_, i) => (
          <rect key={i} x={1420 + Math.sin(t * 0.8 + i) * 18 - (i * 3)} y={660 + i * 30} width={60 + i * 8} height={4} fill="#f4ecd2" opacity={0.5 - i * 0.03} />
        ))}
        {Array.from({length: 30}).map((_, i) => (
          <rect key={`r${i}`} x={rnd(i) * 1900} y={660 + rnd(i * 2) * 40} width={8} height={30 + rnd(i) * 40} fill={NIGHT.lamp} opacity={0.18 * (0.7 + 0.3 * Math.sin(t + i))} />
        ))}
        <Sea y={760} color="#0c1726" line="#2e4560" t={t} speed={0.4} op={0.6} />
        <Person x={300 + t * 12} y={1000} h={200} t={t} walk={0.35} c="#03060a" />
      </>
    )}
  </Scene>
);

// 09 真っ暗な坂道を懐中電灯で駆け上がる（後ろに白い波の線）
const N09: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.11, x0: 20, x1: -20, y0: 0, y1: -15}} bg="#05080d" vig={0.65}>
    {(t, u) => (
      <>
        <Sky id="s9" c0="#04070c" c1="#0e1724" />
        <Ridge y={360} amp={200} color="#0a1018" seed={61} n={6} />
        <rect x={-200} y={720} width={2320} height={600} fill="#0b1520" />
        <path d={`M -200 ${800 - u * 30} ${Array.from({length: 25}).map((_, i) => `L ${-200 + i * 100} ${800 - u * 30 + Math.sin(i + t * 2) * 6}`).join(' ')}`} stroke="#e8f2f8" strokeWidth={6} fill="none" opacity={0.85} />
        <Houses y={760} n={20} seed={71} c="#05080c" h={60} />
        <polygon points="-200,1300 -200,900 600,700 1400,520 2120,380 2120,1300" fill="#0b0f15" />
        <path d="M -100 1080 Q 500 860 900 760 T 2000 430" stroke="#1d242e" strokeWidth={70} fill="none" />
        {Array.from({length: 11}).map((_, i) => {
          const s = clamp(((t * 0.06 + i * 0.085) % 0.95));
          const x = lerp(-60, 1950, s);
          const y = lerp(1060, 440, Math.pow(s, 0.9)) + Math.sin(s * 6) * 20;
          const h = lerp(190, 60, s);
          return <Person key={i} x={x} y={y} h={h} t={t} walk={1.8} ph={i} c="#020305" light="#fff1b8" child={i % 4 === 1} />;
        })}
      </>
    )}
  </Scene>
);

// 10 体育館の避難所（段ボールとブルーシート）
const N10: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: -25, x1: 25}} bg="#141210">
    {(t) => (
      <>
        <rect x={-200} y={-200} width={2320} height={1500} fill="#2a2621" />
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={-100 + i * 300} y={60} width={160} height={110} fill="#8c96a0" opacity={0.6} />)}
        {Array.from({length: 7}).map((_, i) => <rect key={`l${i}`} x={-40 + i * 300} y={20} width={40} height={10} fill="#f1e9d6" opacity={0.8} />)}
        <rect x={880} y={200} width={160} height={110} fill="none" stroke="#5d5650" strokeWidth={6} />
        <rect x={-200} y={430} width={2320} height={900} fill="#7b5f3f" />
        {Array.from({length: 14}).map((_, i) => <line key={i} x1={-200} y1={430 + i * i * 4 + i * 10} x2={2120} y2={430 + i * i * 4 + i * 10} stroke="#6a5035" strokeWidth={2} />)}
        {Array.from({length: 4}).map((_, r) =>
          Array.from({length: 6 - (r > 1 ? 1 : 0)}).map((__, k) => {
            const s = 0.55 + r * 0.22;
            const w = 300 * s;
            const x = 960 + (k - 2.5) * w * 1.18;
            const y = 470 + r * r * 42 + r * 70;
            return (
              <g key={`${r}-${k}`}>
                <rect x={x - w / 2} y={y} width={w} height={w * 0.5} fill="#2f6fb2" />
                <rect x={x - w / 2} y={y - 40 * s} width={w} height={40 * s} fill="#b78b57" />
                <rect x={x - w / 2} y={y - 40 * s} width={10 * s} height={40 * s + w * 0.5} fill="#a07848" />
                <rect x={x - w * 0.3} y={y + w * 0.15} width={w * 0.45} height={w * 0.2} rx={10 * s} fill="#8f9aa6" />
                {(r + k) % 3 === 0 ? <Person x={x + w * 0.2} y={y + w * 0.42} h={120 * s} t={t} sit ph={r + k} c="#14110e" /> : null}
              </g>
            );
          }),
        )}
        <Person x={((t * 50) % 2200) - 100} y={1060} h={260} t={t} walk={0.7} c="#100d0b" bag />
        <Person x={1700 - ((t * 40) % 1900)} y={1030} h={230} t={t} walk={0.6} dir={-1} ph={2} c="#100d0b" />
      </>
    )}
  </Scene>
);

// 11 崩れた斜面が高速道路・国道・線路を埋める（人・車なし）
const N11: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.12, x0: -20, x1: 20}}>
    {(t, u) => {
      const slide = ease(u * 1.3);
      return (
        <>
          <Sky id="s11" c0="#5c666f" c1="#a3a9ad" />
          <Ridge y={430} amp={260} color="#3f4d43" seed={81} n={6} />
          <polygon points="300,120 1100,100 1500,700 200,760" fill="#40503f" />
          <polygon points={`${640 - 20},${180} ${1020},${170} ${1040 + slide * 260},${700 + slide * 260} ${520 - slide * 220},${720 + slide * 260}`} fill="#7a5c3c" />
          {Array.from({length: 26}).map((_, i) => {
            const s = clamp(slide - rnd(i) * 0.4);
            const x = lerp(700 + rnd(i * 3) * 300, 400 + rnd(i * 5) * 900, s);
            const y = lerp(250, 840 + rnd(i * 7) * 160, s);
            return <circle key={i} cx={x} cy={y} r={10 + rnd(i * 9) * 26} fill="#5a4229" />;
          })}
          <rect x={-200} y={640} width={2320} height={40} fill="#8a9096" />
          {Array.from({length: 12}).map((_, i) => <rect key={i} x={-150 + i * 200} y={680} width={30} height={140} fill="#6c7277" />)}
          <rect x={-200} y={820} width={2320} height={60} fill="#3c4044" />
          {Array.from({length: 24}).map((_, i) => <rect key={i} x={-200 + i * 100} y={848} width={50} height={5} fill="#c9c9c0" />)}
          <rect x={-200} y={940} width={2320} height={8} fill="#757b80" />
          <rect x={-200} y={970} width={2320} height={8} fill="#757b80" />
          {Array.from({length: 48}).map((_, i) => <rect key={i} x={-200 + i * 50} y={936} width={12} height={46} fill="#4c4237" />)}
          <path d={`M ${420 - slide * 120} 1300 L ${420 - slide * 120} ${640 - slide * 40} Q 800 ${560 - slide * 30} ${1180 + slide * 160} ${640 - slide * 20} L ${1180 + slide * 160} 1300 Z`} fill="#6d5034" opacity={slide} />
          {Array.from({length: 12}).map((_, i) => (
            <circle key={i} cx={500 + i * 70 + Math.sin(t + i) * 10} cy={600 - ((t * 30 + i * 40) % 200)} r={40 + i * 3} fill="#a08a70" opacity={0.18 * slide} />
          ))}
        </>
      );
    }}
  </Scene>
);

// 12 スーパーの棚がスカスカ
const N12: React.FC = () => (
  <Scene cam={{z0: 1.04, z1: 1.12, x0: 0, x1: 0, y0: 10, y1: -10}} bg="#15191c">
    {(t) => {
      const fl = Math.sin(t * 17) > 0.92 ? 0.6 : 1;
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#262c31" />
          {Array.from({length: 6}).map((_, i) => <rect key={i} x={960 - (420 - i * 60)} y={40 + i * 40} width={(420 - i * 60) * 2} height={10} fill="#f2f6f8" opacity={0.9 * fl} />)}
          <polygon points="-200,1080 820,560 1100,560 2120,1080" fill="#4a4f53" />
          {[-1, 1].map((sd) =>
            Array.from({length: 5}).map((_, k) => {
              const yTop = 160 + k * 100;
              const xNear = sd < 0 ? -200 : 2120;
              const xFar = sd < 0 ? 820 : 1100;
              const yNearTop = 120 + k * 190;
              return (
                <g key={`${sd}-${k}`}>
                  <polygon points={`${xNear},${yNearTop} ${xFar},${yTop + k * 4} ${xFar},${yTop + k * 4 + 10} ${xNear},${yNearTop + 30}`} fill="#9aa3a9" />
                  {Array.from({length: 3}).map((__, j) => {
                    if (rnd(k * 10 + j + (sd > 0 ? 50 : 0)) > 0.35) return null;
                    const s = 0.2 + rnd(k + j * 3) * 0.6;
                    const x = lerp(xNear, xFar, s);
                    const y = lerp(yNearTop, yTop, s);
                    const hh = lerp(80, 16, s);
                    return <rect key={j} x={x - hh * 0.4} y={y - hh} width={hh * 0.8} height={hh} fill={['#c04a3a', '#d9b44a', '#4a8bc0'][j]} />;
                  })}
                </g>
              );
            }),
          )}
          <polygon points="820,160 1100,160 1100,560 820,560" fill="#1a1e21" />
          <Person x={lerp(860, 1000, (t % 8) / 8)} y={560} h={90} t={t} walk={0.7} c="#0d1013" bag />
          <Person x={1300} y={1060} h={330} t={t} walk={0.5} ph={2} c="#0b0e10" arm="carry" />
          <rect x={1170} y={830} width={110} height={70} rx={8} fill="none" stroke="#0b0e10" strokeWidth={10} />
        </>
      );
    }}
  </Scene>
);

// 13 稲むらの火（絵巻風）
const N13: React.FC = () => (
  <Scene cam={{z0: 1.02, z1: 1.09, x0: 20, x1: -20}} bg={PAPER.paper} grain={0.04} vig={0.35} paper>
    {(t) => (
      <>
        <rect x={-200} y={-200} width={2320} height={1500} fill={PAPER.paper} />
        {[180, 330].map((y, i) => (
          <path key={i} d={`M ${-200 + i * 300 + Math.sin(t * 0.3) * 20} ${y} h 900 q 40 0 40 30 h -800 q -60 0 -140 -30 Z`} fill={PAPER.gold} opacity={0.55} />
        ))}
        <path d="M -200 1300 L -200 560 Q 300 380 760 360 Q 1100 360 1300 520 L 1300 1300 Z" fill={PAPER.paper2} stroke={PAPER.ink} strokeWidth={5} />
        {Array.from({length: 7}).map((_, i) => {
          const x = 200 + i * 120;
          const y = 430 - Math.sin(i / 6 * Math.PI) * 50;
          const fire = i < 2 + Math.floor(t * 0.8);
          return (
            <g key={i}>
              <polygon points={`${x - 30},${y + 40} ${x},${y - 30} ${x + 30},${y + 40}`} fill="#b8944e" stroke={PAPER.ink} strokeWidth={3} />
              {fire ? (
                <g>
                  {[0, 1, 2].map((k) => (
                    <path key={k} d={`M ${x - 26 + k * 10} ${y + 10} Q ${x - 30 + k * 18 + Math.sin(t * 8 + i + k) * 10} ${y - 60 - k * 20} ${x + Math.sin(t * 6 + k) * 14} ${y - 110 - k * 26 - Math.sin(t * 9 + i) * 14} Q ${x + 30 - k * 8} ${y - 50} ${x + 26 - k * 10} ${y + 10} Z`}
                      fill={k === 2 ? '#f0b13c' : PAPER.red} opacity={0.9} />
                  ))}
                  <path d={`M ${x} ${y - 120} q ${20 + Math.sin(t + i) * 30} -80 ${-10} -170`} stroke={PAPER.ink2} strokeWidth={10} fill="none" opacity={0.35} />
                </g>
              ) : null}
            </g>
          );
        })}
        <path d="M 1300 1300 L 1300 520 Q 1500 640 2120 600 L 2120 1300 Z" fill={PAPER.sea} opacity={0.85} />
        {Array.from({length: 6}).map((_, i) => (
          <path key={i} d={`M ${1380 + i * 120 + Math.sin(t + i) * 10} ${700 + i * 50} q 30 -40 70 -10 q -30 -10 -40 20`} stroke={PAPER.paper} strokeWidth={5} fill="none" />
        ))}
        <path d="M 1300 1080 Q 1100 860 900 700 Q 700 560 560 470" stroke={PAPER.ink2} strokeWidth={34} fill="none" opacity={0.35} />
        {Array.from({length: 12}).map((_, i) => {
          const s = (t * 0.07 + i * 0.08) % 0.95;
          const x = lerp(1300, 560, s);
          const y = lerp(1080, 470, Math.pow(s, 0.85));
          const h = lerp(150, 60, s);
          return <Person key={i} x={x} y={y} h={h} t={t} walk={1.5} ph={i} dir={-1} c={PAPER.ink} child={i % 5 === 3} />;
        })}
        <Person x={620} y={455} h={80} t={t} arm="up" c={PAPER.ink} />
      </>
    )}
  </Scene>
);

// 14 高台の空き地で仮設住宅のための測量
const N14: React.FC = () => (
  <Scene cam={{z0: 1.03, z1: 1.09, x0: -20, x1: 20}} vig={0.4}>
    {(t) => (
      <>
        <Sky id="s14" c0="#8ea3b3" c1="#e4d7bf" />
        <Ridge y={500} amp={120} color="#7d8f95" seed={91} n={8} op={0.8} />
        <rect x={-200} y={520} width={2320} height={60} fill="#6f8ea0" />
        <Houses y={600} n={34} seed={93} c="#5f6a6e" h={36} />
        <polygon points="-200,1300 -200,640 2120,600 2120,1300" fill="#8b7d5e" />
        {Array.from({length: 5}).map((_, i) => <line key={i} x1={300 + i * 300} y1={700 + i * 20} x2={200 + i * 380} y2={1080} stroke="#e9e2cf" strokeWidth={3} opacity={0.8} />)}
        {Array.from({length: 10}).map((_, i) => <rect key={i} x={260 + i * 160} y={720 + (i % 3) * 90} width={10} height={40} fill="#e9e2cf" />)}
        <g transform="translate(820 900)">
          <line x1={0} y1={0} x2={-50} y2={160} stroke="#2b2620" strokeWidth={7} />
          <line x1={0} y1={0} x2={50} y2={160} stroke="#2b2620" strokeWidth={7} />
          <line x1={0} y1={0} x2={10} y2={170} stroke="#2b2620" strokeWidth={7} />
          <rect x={-26} y={-44} width={52} height={44} rx={6} fill="#d5b23f" />
        </g>
        <Person x={760} y={1070} h={240} t={t} ph={1} c="#1e1a15" />
        <g transform={`translate(${1450 + Math.sin(t * 0.5) * 30} 860)`}>
          <rect x={-6} y={-230} width={12} height={230} fill="#e9e2cf" />
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-6} y={-230 + k * 46} width={12} height={23} fill="#c8462b" />)}
        </g>
        <Person x={1490 + Math.sin(t * 0.5) * 30} y={870} h={190} t={t} arm="rail" ph={3} dir={-1} c="#1e1a15" />
        <Person x={300 + t * 25} y={960} h={170} t={t} walk={0.6} c="#1e1a15" bag />
      </>
    )}
  </Scene>
);

export const NANKAI: Record<string, React.FC> = {n01: N01, n02: N02, n03: N03, n04: N04, n05: N05, n06: N06, n07: N07, n08: N08, n09: N09, n10: N10, n11: N11, n12: N12, n13: N13, n14: N14};
