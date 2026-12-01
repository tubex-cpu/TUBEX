// 実写・AI画像の代わりに、Remotion（SVG）で描く場面イラスト（社長指示 2026-11-30）。
// 映画のような光と影のフラットイラスト。人物はシルエットだけ（特定の人に見せない）。どのチャンネルでも使える汎用の場面。
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

export type IllustKind = 'night-room' | 'crib' | 'world' | 'teen-game' | 'ice' | 'mri' | 'cafe' | 'campus' | 'kneel';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// 人のシルエット（立ち・座り・しゃがみ）。x,y は足元
const Person: React.FC<{x: number; y: number; h: number; pose?: 'stand' | 'sit' | 'kneel' | 'hug'; color?: string; flip?: boolean; sway?: number}> = ({x, y, h, pose = 'stand', color = '#0a0d18', flip, sway = 0}) => {
  const s = h / 300;
  const body =
    pose === 'sit'
      ? 'M -46 -175 Q -50 -200 -8 -200 Q 34 -200 30 -168 L 26 -70 L 92 -64 Q 112 -60 112 -36 L 112 0 L 80 0 L 80 -32 L -6 -32 Q -52 -32 -52 -76 Z'
      : pose === 'kneel'
        ? 'M -38 -190 Q -46 -110 -30 -80 L 10 -80 Q 40 -78 40 -40 L 40 0 L 0 0 L 0 -35 L -30 -35 Q -60 -40 -55 -90 Q -52 -160 -38 -190 Z'
        : 'M -40 -210 Q -50 -120 -36 -100 L -30 0 L -6 0 L -2 -90 L 4 -90 L 8 0 L 32 0 L 38 -100 Q 52 -120 42 -210 Q 38 -232 0 -234 Q -36 -232 -40 -210 Z';
  const headY = pose === 'sit' ? -236 : pose === 'kneel' ? -225 : -262;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${sway})`}>
      <path d={body} fill={color} />
      <circle cx="0" cy={headY} r="30" fill={color} />
    </g>
  );
};

const Room: React.FC<{wall: [string, string]; floor: string}> = ({wall, floor}) => (
  <>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={wall[0]} />
        <stop offset="1" stopColor={wall[1]} />
      </linearGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#wall)" />
    <rect y="760" width="1920" height="320" fill={floor} />
    <rect y="756" width="1920" height="8" fill="rgba(0,0,0,0.35)" />
  </>
);

const Light: React.FC<{x: number; y: number; r: number; color: string; o: number}> = ({x, y, r, color, o}) => (
  <>
    <defs>
      <radialGradient id={`lg${x}${y}`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor={color} stopOpacity={o} />
        <stop offset="1" stopColor={color} stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#lg${x}${y})`} />
  </>
);

const Dust: React.FC<{t: number; n?: number; color?: string}> = ({t, n = 26, color = '#ffe2a8'}) => (
  <>
    {Array.from({length: n}, (_, i) => {
      const x = (i * 263) % 1920;
      const y = (((i * 151) % 900) - t * (0.4 + (i % 5) * 0.12) + 1080) % 1000;
      return <circle key={i} cx={x + Math.sin((t + i * 20) / 30) * 20} cy={y} r={2 + (i % 3)} fill={color} opacity={0.35} />;
    })}
  </>
);

const Scene: React.FC<{kind: IllustKind; t: number}> = ({kind, t}) => {
  const flick = 0.85 + 0.15 * Math.sin(t / 3) * Math.sin(t / 7);
  if (kind === 'night-room')
    return (
      <>
        <Room wall={['#1a1420', '#2a1d18']} floor="#1a120e" />
        <rect x="1300" y="170" width="300" height="360" rx="8" fill="#0d1a33" stroke="#3a2c24" strokeWidth="18" />
        <circle cx="1480" cy="270" r="44" fill="#e8ecff" opacity="0.85" />
        <Light x={700} y={300} r={700} color="#ffb259" o={0.55 * flick} />
        <path d="M 640 120 L 760 120 L 790 200 L 610 200 Z" fill="#c98a3c" />
        <rect x="696" y="40" width="8" height="80" fill="#222" />
        <rect x="900" y="600" width="520" height="170" rx="40" fill="#3b2a22" />
        <rect x="880" y="560" width="560" height="80" rx="30" fill="#4a352a" />
        {[[420, 820, '#d9534f'], [520, 860, '#4f8fd9'], [610, 830, '#e8c14a'], [760, 880, '#5cb85c'], [330, 890, '#d98a4f']].map(([x, y, c], i) => (
          <rect key={i} x={Number(x)} y={Number(y)} width="46" height="46" rx="6" fill={String(c)} transform={`rotate(${i * 23 - 30} ${Number(x) + 23} ${Number(y) + 23})`} opacity="0.85" />
        ))}
        <Person x={520} y={770} h={430} color="#0b0a10" />
        <Person x={1480} y={780} h={190} pose="kneel" color="#07070c" flip />
      </>
    );
  if (kind === 'crib') {
    const argue = Math.sin(t / 4) * 4;
    return (
      <>
        <Room wall={['#0b1230', '#101a3a']} floor="#0a0f22" />
        <rect x="1100" y="120" width="380" height="640" fill="#05070f" />
        <path d={`M 1100 120 L ${1100 + 260 + 20 * flick} 120 L ${1100 + 260 + 20 * flick} 760 L 1100 760 Z`} fill="#ffd28a" opacity={0.9} />
        <path d="M 1100 760 L 1360 760 L 1700 1080 L 900 1080 Z" fill="#ffd28a" opacity={0.18 * flick} />
        <Person x={1190} y={760} h={420} color="#3a2412" sway={argue} />
        <Person x={1300} y={760} h={400} color="#3a2412" flip sway={-argue} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${1245 - 30 - i * 26} ${300 - i * 22} q 30 -30 60 0`} stroke="#fff6d8" strokeWidth="6" fill="none" opacity={0.5 + 0.5 * Math.sin(t / 3 + i)} />
        ))}
        <rect x="260" y="560" width="620" height="300" rx="20" fill="#1c2a55" />
        {Array.from({length: 11}, (_, i) => (
          <rect key={i} x={280 + i * 56} y="520" width="14" height="300" fill="#2c3f7a" />
        ))}
        <rect x="250" y="500" width="640" height="26" rx="12" fill="#2c3f7a" />
        <ellipse cx="560" cy="650" rx="140" ry="50" fill="#e9eefc" />
        <circle cx="460" cy="630" r="42" fill="#f4d3b8" />
        <path d="M 440 630 q 10 6 20 0" stroke="#5a3a2a" strokeWidth="4" fill="none" />
        <text x="620" y={470 - (t % 60)} fontSize="54" fill="#cfd8ff" opacity={interpolate(t % 60, [0, 10, 50, 60], [0, 0.8, 0.8, 0])} fontFamily="sans-serif">z</text>
      </>
    );
  }
  if (kind === 'world')
    return (
      <>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2a6a" />
            <stop offset="0.6" stopColor="#ff8a5a" />
            <stop offset="1" stopColor="#ffd18a" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#sky)" />
        <circle cx="960" cy="760" r="160" fill="#fff2c4" opacity="0.9" />
        <ellipse cx="960" cy="1700" rx="1700" ry="900" fill="#1b1730" />
        {Array.from({length: 14}, (_, i) => {
          const x = 140 + i * 125;
          const jump = Math.max(0, Math.sin((t + i * 9) / 7)) * 30;
          return <Person key={i} x={x} y={860 - (i % 3) * 10 - jump} h={150 + (i % 4) * 14} color="#14102a" flip={i % 2 === 0} />;
        })}
      </>
    );
  if (kind === 'teen-game')
    return (
      <>
        <Room wall={['#070b18', '#0d1324']} floor="#080b14" />
        <rect x="200" y="300" width="560" height="330" rx="10" fill="#4aa8ff" opacity={0.75 * flick} />
        <rect x="200" y="300" width="560" height="330" rx="10" fill="none" stroke="#111" strokeWidth="16" />
        <Light x={480} y={470} r={760} color="#3d8bff" o={0.45 * flick} />
        <Person x={760} y={900} h={300} pose="sit" color="#04060c" />
        <rect x="1500" y="140" width="260" height="620" fill="#05070f" />
        <path d={`M 1500 140 L 1580 140 L 1580 760 L 1500 760 Z`} fill="#ffcf8a" opacity="0.8" />
        <path d="M 1500 760 L 1580 760 L 1640 1080 L 1380 1080 Z" fill="#ffcf8a" opacity="0.15" />
        <Person x={1540} y={760} h={430} color="#1a120a" />
      </>
    );
  if (kind === 'ice')
    return (
      <>
        <Room wall={['#12161f', '#1b1f2a']} floor="#11131a" />
        <Light x={960} y={250} r={650} color="#ffe0b0" o={0.4} />
        <rect x="1380" y="160" width="300" height="600" fill="#0a0c12" />
        <rect x="1380" y="752" width="300" height="10" fill="#ffd28a" opacity={0.7 * flick} />
        <rect x="300" y="640" width="1000" height="40" rx="10" fill="#3a2b22" />
        <rect x="360" y="680" width="30" height="320" fill="#2c2019" />
        <rect x="1210" y="680" width="30" height="320" fill="#2c2019" />
        {[620, 860].map((x, i) => (
          <g key={x}>
            <path d={`M ${x - 70} 560 L ${x + 70} 560 L ${x + 55} 640 L ${x - 55} 640 Z`} fill={i ? '#d8e6ff' : '#ffe8d8'} />
            <ellipse cx={x} cy="560" rx="72" ry="16" fill="#f5f5f5" />
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M ${x - 30 + k * 30} ${530 - ((t + k * 15) % 40)} q 10 -15 0 -30`} stroke="#ffffff" strokeWidth="4" fill="none" opacity={interpolate((t + k * 15) % 40, [0, 20, 40], [0, 0.5, 0])} />
            ))}
          </g>
        ))}
      </>
    );
  if (kind === 'mri') {
    const scan = interpolate(Math.sin(t / 12), [-1, 1], [380, 700]);
    return (
      <>
        <Room wall={['#0c1a2a', '#10243a']} floor="#0b1622" />
        <Light x={960} y={520} r={800} color="#5ab0ff" o={0.35} />
        <circle cx="960" cy="520" r="300" fill="#e8eef6" />
        <circle cx="960" cy="520" r="160" fill="#0b1622" />
        <circle cx="960" cy="520" r="230" fill="none" stroke="#5ab0ff" strokeWidth="10" opacity={0.6 * flick} />
        <rect x="560" y="640" width="800" height="60" rx="20" fill="#cfd8e4" />
        <rect x={scan + 460} y="300" width="8" height="440" fill="#7fd0ff" opacity="0.7" />
        <rect x="800" y="860" width="320" height="120" rx="14" fill="#e8eef6" opacity="0.4" />
      </>
    );
  }
  if (kind === 'cafe')
    return (
      <>
        <Room wall={['#1d140f', '#2b1e16']} floor="#1a120d" />
        <Light x={1400} y={260} r={700} color="#ffb870" o={0.4 * flick} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={160} y={220 + i * 120} width="520" height="16" fill="#3e2c20" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={190 + i * 95} y={160 + (i % 2) * 120} width="60" height="60" rx="8" fill="#5a4030" />
        ))}
        <g style={{filter: 'blur(6px)'}}>
          <Person x={1450} y={780} h={440} color="#2a1a10" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${1360 - i * 30} ${380 - i * 20} l -40 -10`} stroke="#ffd9a0" strokeWidth="8" opacity={0.4 + 0.4 * Math.sin(t / 3 + i)} />
          ))}
        </g>
        <Person x={860} y={820} h={470} color="#07050a" sway={Math.sin(t / 30) * 1.5} />
        <path d="M 830 470 L 890 470 L 900 620 L 820 620 Z" fill="#3a2a1e" opacity="0.8" />
      </>
    );
  if (kind === 'campus')
    return (
      <>
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b3266" />
            <stop offset="1" stopColor="#ffb07a" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#sky2)" />
        <rect x="300" y="160" width="1320" height="380" fill="#2a2240" />
        {Array.from({length: 9}, (_, i) => (
          <rect key={i} x={360 + i * 140} y="210" width="80" height="120" fill="#ffd79a" opacity={0.5 + 0.3 * Math.sin(t / 20 + i)} />
        ))}
        {Array.from({length: 6}, (_, i) => (
          <rect key={i} x="0" y={540 + i * 90} width="1920" height="90" fill={i % 2 ? '#2a2034' : '#30263c'} />
        ))}
        {[[400, 720], [620, 810], [900, 720], [1180, 900], [1420, 810], [1650, 720]].map(([x, y], i) => (
          <Person key={i} x={x} y={y} h={260} pose="sit" color="#120d1c" flip={i % 2 === 1} />
        ))}
      </>
    );
  // kneel
  return (
    <>
      <Room wall={['#f3e1c4', '#e9cfa8']} floor="#c9a77c" />
      <rect x="1250" y="140" width="420" height="480" fill="#fff6e0" stroke="#d7b98e" strokeWidth="16" />
      {Array.from({length: 6}, (_, i) => (
        <path key={i} d={`M ${1300 + i * 60} 620 L ${700 + i * 90} 1080`} stroke="#fff3cc" strokeWidth="40" opacity={0.18 + 0.06 * Math.sin(t / 15 + i)} />
      ))}
      <Person x={760} y={860} h={420} pose="kneel" color="#5a4636" />
      <Person x={1040} y={860} h={300} color="#6b5444" flip />
      {Array.from({length: 5}, (_, i) => {
        const life = (t + i * 18) % 90;
        return (
          <text key={i} x={880 + i * 30} y={520 - life * 2} fontSize="46" fill="#ff8aa8" opacity={interpolate(life, [0, 15, 70, 90], [0, 0.9, 0.9, 0])}>
            ♥
          </text>
        );
      })}
    </>
  );
};

export const Illust: React.FC<{kind: IllustKind; t: number; dur: number}> = ({kind, t, dur}) => {
  const z = interpolate(t, [0, dur], [1.0, 1.08], clamp);
  const x = interpolate(t, [0, dur], [10, -10], clamp);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{transform: `scale(${z}) translateX(${x}px)`}}>
        <Scene kind={kind} t={t} />
        <Dust t={t} />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, transparent 55%, rgba(0,0,0,0.55))'}} />
    </AbsoluteFill>
  );
};
