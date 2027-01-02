// Micro-scale views: pores, pressure balance, crust cracks, the Juína diamond, ringwoodite.
// All figures are original schematics drawn in SVG; state derives from the local frame only.
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {
  ASSET, BoundMark, C, ColdDot, FONT, Fill, H, Legend, Plate, Pt, Question, Stage, T, Tag, W,
  bezierPath, clamp, easeInOut, easeOut, fadeIn, lerp, prog, ramp, rnd, useShot,
} from '../kit';

// ---------------------------------------------------------------- shared bits
const P = (x: number, y: number): Pt => ({x, y});
const tw = (s: string, size: number) => [...s].reduce((a, ch) => a + (ch.charCodeAt(0) < 0x2000 ? 0.58 : 1), 0) * size;

/** Text on a dark rounded backing (for labels that sit on busy figures). (x,y) = text baseline anchor. */
const Chip: React.FC<{x: number; y: number; text: string; size?: number; color?: string; opacity?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number}> = ({x, y, text, size = 38, color = C.text, opacity = 1, anchor = 'middle', weight = 700}) => {
  if (opacity <= 0) return null;
  const w = tw(text, size) + 36;
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'start' ? x : x - w;
  return (
    <g opacity={opacity}>
      <rect x={x0} y={y - size * 1.02} width={w} height={size * 1.5} rx={8} fill="rgba(3,9,18,0.74)" />
      <T x={x0 + 18} y={y} size={size} weight={weight} fill={color}>{text}</T>
    </g>
  );
};

/** Block arrow from (x1,y1) to (x2,y2); `p` grows it from its tail. */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; w?: number; color?: string; opacity?: number; p?: number}> = ({x1, y1, x2, y2, w = 14, color = C.text, opacity = 1, p = 1}) => {
  if (p <= 0.02 || opacity <= 0) return null;
  const L = Math.hypot(x2 - x1, y2 - y1) * clamp(p);
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const hl = Math.min(L, w * 1.9), hw = w * 1.3;
  return (
    <polygon transform={`translate(${x1} ${y1}) rotate(${a})`} points={`0,${-w / 2} ${L - hl},${-w / 2} ${L - hl},${-hw} ${L},0 ${L - hl},${hw} ${L - hl},${w / 2} 0,${w / 2}`}
      fill={color} stroke="rgba(3,9,18,0.65)" strokeWidth={2} strokeLinejoin="round" opacity={opacity} />
  );
};

const TRACER = '#FFE58A';
/** tracer particle: small triangle (different shape AND colour from the water dot) */
const Tri: React.FC<{x: number; y: number; angle?: number; s?: number; opacity?: number}> = ({x, y, angle = Math.PI / 2, s = 13, opacity = 1}) => (
  <polygon points={`${s * 1.15},0 ${-s * 0.75},${-s * 0.9} ${-s * 0.75},${s * 0.9}`} transform={`translate(${x} ${y}) rotate(${(angle * 180) / Math.PI})`} fill={TRACER} stroke="#FFFFFF" strokeWidth={2.5} strokeLinejoin="round" opacity={opacity} />
);

const Layer: React.FC<{opacity: number; children: React.ReactNode}> = ({opacity, children}) =>
  opacity <= 0 ? null : <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;

const RockTex: React.FC<{opacity?: number; tint?: string}> = ({opacity = 1, tint = 'rgba(16,22,30,0.25)'}) => (
  <>
    <Img src={ASSET('tex_rock.jpg')} style={{position: 'absolute', inset: 0, width: W, height: H, objectFit: 'cover', opacity}} />
    <AbsoluteFill style={{background: tint}} />
  </>
);

// ================================================================ s09 SeafloorPores
const chA = bezierPath([[P(430, 200), P(360, 280), P(540, 330), P(480, 450)], [P(480, 450), P(420, 570), P(300, 600), P(380, 720)], [P(380, 720), P(460, 840), P(560, 900), P(500, 1090)]]);
const chB = bezierPath([[P(1000, 200), P(1080, 300), P(900, 360), P(940, 480)], [P(940, 480), P(980, 600), P(1120, 620), P(1080, 740)], [P(1080, 740), P(1040, 860), P(960, 940), P(1000, 1090)]]);
const chC = bezierPath([[P(1540, 200), P(1480, 300), P(1640, 380), P(1580, 500)], [P(1580, 500), P(1520, 620), P(1420, 660), P(1480, 780)], [P(1480, 780), P(1540, 900), P(1600, 980), P(1560, 1090)]]);
const brA = bezierPath([[P(480, 450), P(450, 510), P(600, 500), P(690, 570)]]);
const brC = bezierPath([[P(1580, 500), P(1550, 560), P(1700, 560), P(1750, 640)]]);
const deadA = bezierPath([[P(430, 200), P(360, 280), P(540, 330), P(480, 450)], [P(480, 450), P(450, 510), P(600, 500), P(690, 570)]]);
const deadC = bezierPath([[P(1540, 200), P(1480, 300), P(1640, 380), P(1580, 500)], [P(1580, 500), P(1550, 560), P(1700, 560), P(1750, 640)]]);
const pockets = [{x: 715, y: 592, rx: 56, ry: 42, rot: 20}, {x: 1768, y: 664, rx: 52, ry: 42, rot: -15}];
const channels = [chA, chB, chC];
const isoPores = (() => {
  const samples: Pt[] = [];
  [chA, chB, chC, brA, brC].forEach((p) => { for (let i = 0; i <= 50; i++) samples.push(p.at(i / 50)); });
  pockets.forEach((p) => samples.push(p));
  const out: {x: number; y: number; rx: number; ry: number; rot: number}[] = [];
  let k = 0;
  for (let gy = 0; gy < 7; gy++) for (let gx = 0; gx < 12; gx++) {
    k++;
    const x = 130 + gx * 150 + (rnd(k, 1) - 0.5) * 80, y = 290 + gy * 112 + (rnd(k, 2) - 0.5) * 56;
    if (samples.every((s) => Math.hypot(s.x - x, s.y - y) > 100)) out.push({x, y, rx: 26 + rnd(k, 3) * 24, ry: 17 + rnd(k, 4) * 15, rot: rnd(k, 5) * 180});
  }
  return out;
})();
const chanDots = channels.flatMap((c, ci) => Array.from({length: 11}, (_, i) => { const p = c.at(0.04 + i * 0.09); return {x: p.x + (rnd(i, 11 + ci) - 0.5) * 12, y: p.y}; }));

const SeafloorPores: React.FC = () => {
  const {f, cue} = useShot();
  const tFill = cue('fill'), tAmt = cue('amt'), tConn = cue('conn'), tTr = cue('tracer'), tDead = cue('dead'), tSum = cue('sum');
  const appear = fadeIn(f, 6, 30);
  const wf = prog(f, tFill, 24);
  const amt = fadeIn(f, tAmt, 12), conn = prog(f, tConn, 40);
  const water = '#1E7FB8', empty = '#090E13';
  const poreFill = (i: number) => (wf <= 0 ? empty : wf >= 1 ? water : `rgb(${Math.round(lerp(9, 30, wf))},${Math.round(lerp(14, 127, wf))},${Math.round(lerp(19, 184, wf))})`) + (i < 0 ? '' : '');
  const pf = poreFill(0);
  const deadFinal = [[P(705, 585), P(735, 612), P(690, 612)], [P(1760, 655), P(1790, 682), P(1748, 686)]];
  return (
    <Fill color={C.rockDark}>
      <RockTex opacity={0.9} tint="rgba(20,26,33,0.35)" />
      <Stage>
        <defs>
          <linearGradient id="spSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A3C63" /><stop offset="1" stopColor={C.deep} /></linearGradient>
        </defs>
        <rect x={0} y={0} width={W} height={200} fill="url(#spSea)" />
        <rect x={0} y={196} width={W} height={8} fill="#59677A" />
        <T x={1560} y={160} size={36} weight={500} fill={C.dim} opacity={appear}>海底</T>
        <g opacity={appear}>
          {/* connected-channel highlight (under the pore bodies) */}
          {conn > 0 ? [...channels].map((c, i) => <path key={i} d={c.d} fill="none" stroke="#FFFFFF" strokeWidth={48} strokeLinecap="round" opacity={0.95} {...c.dash(conn)} />) : null}
          {[...channels, brA, brC].map((c, i) => <path key={i} d={c.d} fill="none" stroke="#05080B" strokeWidth={38} strokeLinecap="round" />)}
          {pockets.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx + 4} ry={p.ry + 4} transform={`rotate(${p.rot} ${p.x} ${p.y})`} fill="#05080B" />)}
          {[...channels, brA, brC].map((c, i) => <path key={i} d={c.d} fill="none" stroke={pf} strokeWidth={30} strokeLinecap="round" />)}
          {pockets.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} transform={`rotate(${p.rot} ${p.x} ${p.y})`} fill={pf} />)}
          {isoPores.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} transform={`rotate(${p.rot} ${p.x} ${p.y})`} fill={pf} stroke={amt > 0 ? `rgba(255,255,255,${0.6 * amt})` : '#05080B'} strokeWidth={amt > 0 ? 3 : 4} />)}
        </g>
        {/* static water markers: every pore is already full */}
        <g opacity={wf}>
          {chanDots.map((p, i) => <ColdDot key={i} x={p.x} y={p.y} r={7} />)}
          {isoPores.map((p, i) => <ColdDot key={i} x={p.x} y={p.y} r={7} />)}
          {pockets.map((p, i) => <ColdDot key={i} x={p.x - 24} y={p.y - 12} r={7} />)}
        </g>
        {/* tracers through the connected channels */}
        {f >= tTr ? channels.map((c, ci) => Array.from({length: 4}, (_, i) => {
          const raw = (f - tTr - ci * 9) / 190 - i / 4;
          if (raw < 0) return null;
          const p = c.at(raw % 1);
          return <Tri key={`${ci}-${i}`} x={p.x} y={p.y} angle={p.angle} />;
        })) : null}
        {/* tracers that wander into a dead end and stay */}
        {[deadA, deadC].map((c, ci) => deadFinal[ci].map((fin, j) => {
          const u = ramp(f, tDead - 50 + j * 26 + ci * 12, tDead + 60 + j * 26 + ci * 12);
          if (u <= 0) return null;
          const p = c.at(u), k = easeInOut(clamp((u - 0.8) / 0.2));
          return <Tri key={`${ci}-${j}`} x={lerp(p.x, fin.x, k)} y={lerp(p.y, fin.y, k)} angle={p.angle} />;
        }))}
        {/* legend */}
        <g opacity={wf}><ColdDot x={124} y={70} r={11} /><T x={154} y={83} size={36} weight={500}>冷たい海水</T></g>
        <g opacity={fadeIn(f, tTr, 10)}><Tri x={124} y={126} angle={0} s={12} /><T x={154} y={139} size={36} weight={500}>追跡用の粒子</T></g>
        {/* amount vs connection */}
        <g opacity={amt}>
          <path d="M 150 194 V 180 H 1770 V 194" fill="none" stroke={C.text} strokeWidth={3} />
          <Chip x={960} y={158} text="すき間の量" size={40} />
        </g>
        {conn > 0.5 ? <g opacity={fadeIn(f, tConn + 20, 10)}>
          <line x1={1010} y1={400} x2={1150} y2={400} stroke={C.text} strokeWidth={3} />
          <Chip x={1150} y={413} text="すき間のつながり" size={40} anchor="start" />
        </g> : null}
        <Chip x={715} y={690} text="行き止まり" opacity={fadeIn(f, tDead + 4, 10)} />
        <Chip x={1768} y={760} text="行き止まり" opacity={fadeIn(f, tDead + 40, 10)} anchor="middle" />
        {/* summary */}
        <g opacity={fadeIn(f, tSum, 10)}>
          <rect x={470} y={705} width={980} height={88} rx={10} fill="rgba(3,9,18,0.86)" stroke="rgba(213,226,238,0.4)" strokeWidth={1.5} />
          <T x={700} y={765} size={46} weight={900} anchor="middle" fill={C.cold}>ためられる量</T>
          <T x={960} y={768} size={56} weight={900} anchor="middle" opacity={fadeIn(f, tSum + 14, 8)}>≠</T>
          <T x={1220} y={765} size={46} weight={900} anchor="middle" fill={TRACER} opacity={fadeIn(f, tSum + 22, 10)}>通り抜けやすさ</T>
        </g>
      </Stage>
      <Tag text="模式図（拡大）" />
    </Fill>
  );
};

// ================================================================ s10 PressureQuestion
const pqPores = Array.from({length: 30}, (_, i) => ({x: 90 + (i % 10) * 190 + (rnd(i, 21) - 0.5) * 90, y: 690 + Math.floor(i / 10) * 120 + (rnd(i, 22) - 0.5) * 40, rx: 34 + rnd(i, 23) * 30, ry: 18 + rnd(i, 24) * 12, rot: rnd(i, 25) * 60 - 30}));
const PQ_X = [480, 720, 960, 1200];

const PressureQuestion: React.FC = () => {
  const {f, cue} = useShot();
  const tG = cue('gauge'), tM = cue('mpa'), tF = cue('finger'), tQ = cue('q');
  const gp = ramp(f, tG, tG + 62);
  const yOf = (m: number) => 110 + (m / 4000) * 530;
  const fin = fadeIn(f, tF, 12);
  const up = tQ + 96;
  return (
    <Fill color={C.deep}>
      <Stage>
        <defs>
          <linearGradient id="pqSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.sea} /><stop offset="0.45" stopColor="#0B4673" /><stop offset="1" stopColor="#041C31" /></linearGradient>
          <linearGradient id="pqRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.rockLight} /><stop offset="0.25" stopColor={C.rock} /><stop offset="1" stopColor={C.rockDark} /></linearGradient>
          <linearGradient id="pqSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5E8FB3" /><stop offset="1" stopColor="#A9CCE0" /></linearGradient>
        </defs>
        <rect x={0} y={0} width={W} height={110} fill="url(#pqSky)" />
        <rect x={0} y={110} width={W} height={530} fill="url(#pqSea)" />
        <rect x={0} y={108} width={W} height={5} fill="#D9F1FF" opacity={0.85} />
        <rect x={0} y={640} width={W} height={440} fill="url(#pqRock)" />
        <rect x={0} y={637} width={W} height={7} fill="#6A788A" />
        {pqPores.map((p, i) => (
          <g key={i}>
            <ellipse cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} transform={`rotate(${p.rot} ${p.x} ${p.y})`} fill="#1E7FB8" stroke="#0A1118" strokeWidth={4} />
            <ColdDot x={p.x} y={p.y} r={7} />
          </g>
        ))}
        <Chip x={40} y={712} text="海底の岩" size={36} weight={500} color={C.dim} anchor="start" />
        {/* weight of the ocean */}
        {PQ_X.map((x, i) => (
          <g key={i}>
            <Arrow x1={x} y1={300} x2={x} y2={440} w={34} p={prog(f, 50 + i * 5, 22)} color="rgba(247,250,252,0.92)" />
            <Arrow x1={x} y1={470} x2={x} y2={610} w={34} p={prog(f, 96 + i * 5, 22)} color="rgba(247,250,252,0.92)" />
          </g>
        ))}
        {/* depth scale */}
        <g opacity={fadeIn(f, tG - 6, 8)}>
          <line x1={200} y1={110} x2={200} y2={lerp(110, 640, gp)} stroke={C.text} strokeWidth={4} />
          {[0, 1000, 2000, 3000, 4000].map((m) => gp * 4000 >= m ? (
            <g key={m}>
              <line x1={186} y1={yOf(m)} x2={214} y2={yOf(m)} stroke={C.text} strokeWidth={4} />
              <T x={226} y={yOf(m) + (m === 0 ? 44 : m === 4000 ? -8 : 13)} size={m === 4000 ? 44 : 36} weight={m === 4000 ? 900 : 500}>{m === 0 ? '0 m（海面）' : `${m.toLocaleString('en-US')} m`}</T>
            </g>
          ) : null)}
          <polygon points={`150,${lerp(110, 640, gp) - 16} 182,${lerp(110, 640, gp)} 150,${lerp(110, 640, gp) + 16}`} fill={C.cold} stroke="#E9FAFF" strokeWidth={2} />
        </g>
        {/* pressure readout at the seafloor */}
        <g opacity={fadeIn(f, tM, 8)}>
          <rect x={1430} y={556} width={440} height={76} rx={8} fill="rgba(3,9,18,0.8)" stroke={C.cold} strokeWidth={2} />
          <T x={1650} y={613} size={52} weight={900} anchor="middle">水圧 約40 MPa</T>
          <polygon points="1630,632 1670,632 1650,654" fill={C.cold} />
        </g>
        {/* fingertip inset */}
        <g opacity={fin}>
          <rect x={1430} y={296} width={440} height={240} rx={10} fill="rgba(3,9,18,0.66)" stroke="rgba(213,226,238,0.55)" strokeWidth={1.5} />
          <path d="M 1452 432 H 1600 a 44 44 0 0 1 0 88 H 1452" fill="rgba(226,196,176,0.42)" stroke="#D5E2EE" strokeWidth={3} />
          <path d="M 1585 440 q 40 6 40 36" fill="none" stroke="#D5E2EE" strokeWidth={2} opacity={0.7} />
          <rect x={1532} y={448} width={56} height={56} fill="rgba(88,217,255,0.3)" stroke={C.cold} strokeWidth={3} />
          <g transform={`translate(0 ${lerp(-26, 0, easeOut(ramp(f, tF + 8, tF + 26)))})`} opacity={fadeIn(f, tF + 8, 8)}>
            <polygon points="1512,446 1608,446 1592,366 1528,366" fill="#C3CDD8" stroke="#F7FAFC" strokeWidth={2.5} />
            <circle cx={1560} cy={354} r={12} fill="none" stroke="#C3CDD8" strokeWidth={6} />
            <T x={1650} y={414} size={46} weight={900}>約400 kg</T>
          </g>
          <T x={1668} y={492} size={38} weight={700} fill={C.cold}>1 cm²</T>
        </g>
        {/* the pore water pushes back with the same pressure */}
        {PQ_X.map((x, i) => <Arrow key={i} x1={x} y1={796} x2={x} y2={656} w={34} p={prog(f, up + i * 5, 22)} color="rgba(247,250,252,0.92)" />)}
        <Chip x={1430} y={752} text="地下の水も同じ圧力" anchor="start" size={40} opacity={fadeIn(f, up + 24, 10)} />
      </Stage>
      <Question text={'押す力が大きいのに\nなぜ 下へ流れ続けない？'} size={80} opacity={fadeIn(f, tQ, 10)} />
      <Tag text="模式図・縮尺不同" />
    </Fill>
  );
};

// ================================================================ s11 WaterCube
const wcCrack = (() => {
  const l: string[] = [], r: string[] = [];
  for (let y = 170; y <= 1090; y += 40) {
    const wob = Math.sin(y / 130) * 16 + (rnd(y, 31) - 0.5) * 10;
    l.push(`${905 + wob + (rnd(y, 32) - 0.5) * 12},${y}`);
    r.unshift(`${1015 + wob + (rnd(y, 33) - 0.5) * 12},${y}`);
  }
  return [...l, ...r].join(' ');
})();
const wcDots = Array.from({length: 30}, (_, i) => ({x: 925 + rnd(i, 34) * 70, y: 200 + i * 21 + rnd(i, 35) * 10})).filter((d) => d.y < 285 || (d.y > 690 && d.y < 810) || (d.y > 478 && d.y < 484));
const wcStill = Array.from({length: 40}, (_, i) => ({x: 90 + (i % 10) * 185 + rnd(i, 36) * 110, y: 300 + Math.floor(i / 10) * 135 + rnd(i, 37) * 80})).filter((d) => !(d.x > 930 && d.x < 1290 && d.y > 280 && d.y < 760));
const wcBranch = bezierPath([[P(1010, 585), P(1110, 600), P(1200, 560), P(1290, 590)], [P(1290, 590), P(1360, 612), P(1420, 600), P(1470, 610)]]);

const WaterCube: React.FC = () => {
  const {f, cue, L} = useShot();
  const tCube = cue('cube'), tPress = cue('press'), tUp = cue('up'), tW = cue('weight'), tZ = cue('zero'), tRock = cue('rock');
  const tDown = cue('down'), tBack = cue('back'), tNo = cue('noflow'), tLast = L(5);
  const rv = fadeIn(f, tRock, 10), pv = 1 - rv;
  const cubeP = prog(f, tCube, 26);
  const netMode = fadeIn(f, tUp, 12);
  const pressOp = lerp(1, 0.32, netMode);
  const barP = prog(f, L(2), 30);
  const cx = 1100, cy = 520, s = 115;
  const mv = prog(f, tZ, 26);
  const upCol = C.cold, wCol = '#F4CF86';
  const heat = fadeIn(f, tLast + 8, 30);
  const mvDot = wcBranch.at(lerp(0.12, 0.62, easeInOut(ramp(f, tLast + 40, tLast + 125))));
  return (
    <Fill color={C.deep}>
      <Layer opacity={pv}>
        <AbsoluteFill style={{background: 'linear-gradient(to bottom, #0C4D7E 0%, #083557 45%, #041C31 100%)'}} />
        <Stage>
          <defs>
            <linearGradient id="wcBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(247,250,252,0.18)" /><stop offset="1" stopColor="rgba(247,250,252,0.95)" /></linearGradient>
          </defs>
          {wcStill.map((d, i) => <ColdDot key={i} x={d.x} y={d.y} r={7} opacity={0.5 * fadeIn(f, 60 + i, 24)} />)}
          {/* depth → pressure bar */}
          <g opacity={fadeIn(f, L(2), 10)}>
            <rect x={150} y={300} width={34} height={460 * barP} fill="url(#wcBar)" stroke="rgba(247,250,252,0.6)" strokeWidth={1.5} />
            <T x={204} y={330} size={36} weight={500}>浅い：水圧 小</T>
            <T x={204} y={758} size={36} weight={700} opacity={fadeIn(f, L(2) + 28, 10)}>深い：水圧 大</T>
          </g>
          {/* the imagined cube of water */}
          <g opacity={cubeP}>
            <polygon points={`${cx - s},${cy - s} ${cx - s + 56},${cy - s - 44} ${cx + s + 56},${cy - s - 44} ${cx + s},${cy - s}`} fill="rgba(88,217,255,0.20)" stroke="#CFF3FF" strokeWidth={3} strokeLinejoin="round" />
            <polygon points={`${cx + s},${cy - s} ${cx + s + 56},${cy - s - 44} ${cx + s + 56},${cy + s - 44} ${cx + s},${cy + s}`} fill="rgba(88,217,255,0.08)" stroke="#CFF3FF" strokeWidth={3} strokeLinejoin="round" />
            <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} fill="rgba(88,217,255,0.13)" stroke="#CFF3FF" strokeWidth={3.5} strokeLinejoin="round" />
          </g>
          {/* pressure on top (short) and bottom (longer) faces */}
          {[-70, 0, 70].map((dx, i) => (
            <g key={i} opacity={pressOp}>
              <Arrow x1={cx + dx + 28} y1={cy - s - 22 - 72} x2={cx + dx + 28} y2={cy - s - 22} w={18} p={prog(f, tPress + i * 3, 18)} />
              <Arrow x1={cx + dx} y1={cy + s + 104} x2={cx + dx} y2={cy + s + 2} w={18} p={prog(f, tPress + 60 + i * 3, 18)} />
            </g>
          ))}
          {/* the extra length of the lower arrows = the difference */}
          {[-70, 0, 70].map((dx, i) => <rect key={i} x={cx + dx - 9} y={cy + s + 74} width={18} height={30} fill={upCol} opacity={fadeIn(f, tUp - 2, 8) * lerp(1, 0.55, fadeIn(f, tUp + 30, 12))} />)}
          <T x={1300} y={cy - s - 50} size={38} opacity={fadeIn(f, tPress + 6, 10) * lerp(1, 0.6, netMode)}>上の面を押す力</T>
          <T x={1300} y={cy + s + 72} size={38} opacity={fadeIn(f, tPress + 66, 10) * lerp(1, 0.6, netMode)}>下の面を押す力（少し大きい）</T>
          {/* net upward force and weight */}
          <Arrow x1={cx} y1={cy - 4} x2={cx} y2={cy - 106} w={26} color={upCol} p={prog(f, tUp + 8, 20)} />
          <Arrow x1={cx} y1={cy + 4} x2={cx} y2={cy + 106} w={26} color={wCol} p={prog(f, tW, 20)} />
          <g opacity={fadeIn(f, tUp + 14, 10)}>
            <line x1={cx - 20} y1={cy - 58} x2={958} y2={cy - 58} stroke={upCol} strokeWidth={3} />
            <T x={948} y={cy - 45} size={38} anchor="end" fill={upCol}>圧力の差＝上向きの力</T>
          </g>
          <g opacity={fadeIn(f, tW + 6, 10)}>
            <line x1={cx - 20} y1={cy + 58} x2={958} y2={cy + 58} stroke={wCol} strokeWidth={3} />
            <T x={948} y={cy + 71} size={38} anchor="end" fill={wCol}>水の重さ</T>
          </g>
          {/* balance readout */}
          <g opacity={fadeIn(f, tZ - 2, 10)}>
            <rect x={1340} y={430} width={470} height={180} rx={10} fill="rgba(3,9,18,0.62)" stroke="rgba(213,226,238,0.55)" strokeWidth={1.5} />
            <line x1={1370} y1={468} x2={1530} y2={468} stroke={C.dim} strokeWidth={2} strokeDasharray="8 8" />
            <line x1={1370} y1={572} x2={1530} y2={572} stroke={C.dim} strokeWidth={2} strokeDasharray="8 8" />
            <T x={1680} y={540} size={56} weight={900} anchor="middle" opacity={fadeIn(f, tZ + 26, 10)}>合力 0</T>
          </g>
          {mv > 0 ? <g>
            <Arrow x1={lerp(cx, 1415, mv)} y1={lerp(cy - 4, 572, mv)} x2={lerp(cx, 1415, mv)} y2={lerp(cy - 106, 468, mv)} w={26} color={upCol} />
            <Arrow x1={lerp(cx, 1485, mv)} y1={lerp(cy + 4, 468, mv)} x2={lerp(cx, 1485, mv)} y2={lerp(cy + 106, 572, mv)} w={26} color={wCol} />
          </g> : null}
          {/* reference line: the cube has not moved */}
          <g opacity={fadeIn(f, tZ + 50, 12)}>
            <line x1={860} y1={cy - s} x2={1290} y2={cy - s} stroke={C.text} strokeWidth={2.5} strokeDasharray="12 9" />
            <T x={850} y={cy - s + 13} size={38} anchor="end">静止</T>
          </g>
        </Stage>
        <Question text={'水圧の大きさだけでは\n水は動かない'} pos="tl" size={70} y={60} opacity={fadeIn(f, 10, 12)} />
      </Layer>
      <Layer opacity={rv}>
        <AbsoluteFill style={{background: C.rockDark}} />
        <RockTex opacity={0.95} />
        <Stage>
          <defs>
            <linearGradient id="wcSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A3C63" /><stop offset="1" stopColor={C.deep} /></linearGradient>
            <radialGradient id="wcHeat"><stop offset="0" stopColor={C.hot} stopOpacity={0.75} /><stop offset="0.5" stopColor={C.hot} stopOpacity={0.28} /><stop offset="1" stopColor={C.hot} stopOpacity={0} /></radialGradient>
          </defs>
          <circle cx={1500} cy={640} r={300} fill="url(#wcHeat)" opacity={heat} />
          <rect x={0} y={0} width={W} height={170} fill="url(#wcSea)" />
          <rect x={0} y={166} width={W} height={8} fill="#59677A" />
          <T x={110} y={120} size={36} weight={500} fill={C.dim}>海</T>
          <T x={110} y={232} size={36} weight={500} fill={C.dim}>海底の岩</T>
          <path d={wcBranch.d} fill="none" stroke="#05080B" strokeWidth={34} strokeLinecap="round" />
          <polygon points={wcCrack} fill="#1E7FB8" stroke="#05080B" strokeWidth={5} strokeLinejoin="round" />
          <path d={wcBranch.d} fill="none" stroke="#1E7FB8" strokeWidth={25} strokeLinecap="round" />
          {wcDots.map((d, i) => <ColdDot key={i} x={d.x} y={d.y} r={8} />)}
          <ColdDot x={mvDot.x} y={mvDot.y} r={10} />
          {/* the same balanced pair inside the crack water */}
          <Arrow x1={960} y1={300} x2={960} y2={474} w={30} p={prog(f, tDown, 20)} />
          <Arrow x1={960} y1={664} x2={960} y2={490} w={30} p={prog(f, tBack, 20)} />
          <g opacity={fadeIn(f, tDown + 6, 10)}><line x1={940} y1={385} x2={862} y2={385} stroke={C.text} strokeWidth={3} /><T x={852} y={398} size={40} anchor="end">上から押す力</T></g>
          <g opacity={fadeIn(f, tBack + 6, 10)}><line x1={940} y1={580} x2={862} y2={580} stroke={C.text} strokeWidth={3} /><T x={852} y={593} size={40} anchor="end">下から押し返す力</T></g>
          <Chip x={500} y={730} text="つり合い → 流れない" size={50} weight={900} opacity={fadeIn(f, tNo, 10)} />
          <g opacity={fadeIn(f, tLast + 30, 12)}>
            <line x1={1440} y1={575} x2={1500} y2={470} stroke={C.hot} strokeWidth={3} />
            <Chip x={1500} y={448} text="つり合いが崩れた場所" size={40} color="#FFD2A6" />
          </g>
        </Stage>
      </Layer>
      <Tag text="模式図" />
    </Fill>
  );
};

// ================================================================ s12 CrustCracks
type Crack = {x: number; w0: number; end: number; plug?: number; ph: number};
const CRACKS: Crack[] = [
  {x: 430, w0: 15, end: 560, ph: 0.3}, {x: 580, w0: 18, end: 1000, plug: 610, ph: 1.7}, {x: 730, w0: 14, end: 470, ph: 2.9},
  {x: 880, w0: 19, end: 900, ph: 4.1}, {x: 1030, w0: 16, end: 700, plug: 430, ph: 5.2}, {x: 1180, w0: 17, end: 820, ph: 0.9}, {x: 1330, w0: 15, end: 640, plug: 540, ph: 2.2},
];
const SF = 180;
const crX = (c: Crack, y: number) => c.x + Math.sin((y - SF) / 95 + c.ph) * 17 * clamp((y - SF) / 80) + Math.sin(y / 33 + c.ph * 2) * 5 * clamp((y - SF) / 80);
const crHW = (c: Crack, y: number) => c.w0 * (1 - Math.pow(clamp((y - SF) / (c.end - SF)), 1.4));
const crPoly = CRACKS.map((c) => {
  const l: string[] = [], r: string[] = [];
  for (let y = SF; y <= c.end; y += 16) { const x = crX(c, y), hw = crHW(c, y); l.push(`${(x - hw).toFixed(1)},${y}`); r.unshift(`${(x + hw).toFixed(1)},${y}`); }
  l.push(`${crX(c, c.end).toFixed(1)},${c.end}`);
  return [...l, ...r].join(' ');
});
const crStop = CRACKS.map((c) => c.plug ? c.plug - 22 : SF + (c.end - SF) * Math.pow(1 - 6 / c.w0, 1 / 1.4));
const crLinks = [[0, 250, 1, 300], [1, 240, 2, 215], [2, 330, 3, 290], [3, 235, 4, 270], [4, 340, 5, 300], [5, 230, 6, 262], [1, 370, 2, 350], [5, 380, 6, 345]].map(([a, ya, b, yb]) => {
  const x1 = crX(CRACKS[a], ya), x2 = crX(CRACKS[b], yb), mx = (x1 + x2) / 2;
  return `M ${x1} ${ya} Q ${mx} ${(ya + yb) / 2 + (a % 2 ? 26 : -22)} ${x2} ${yb}`;
});
const crFiss = Array.from({length: 18}, (_, i) => { const x = 330 + i * 64 + rnd(i, 41) * 30, len = 50 + rnd(i, 42) * 90, lean = (rnd(i, 43) - 0.5) * 50; return `M ${x} ${SF} q ${lean * 0.7} ${len * 0.5} ${lean} ${len}`; });
const CRW = '#2A9AD4';

const CrustCracks: React.FC = () => {
  const {f, cue, L} = useShot();
  const tSh = cue('shallow'), tNa = cue('narrow'), tSe = cue('seal'), tGo = cue('go'), tSt = cue('stop'), tL4 = L(4);
  const clipY = f < tNa ? lerp(SF, 400, prog(f, tSh, 36)) : lerp(400, 1090, prog(f, tNa, 120));
  const sq = prog(f, tNa + 66, 24);
  const seal = (i: number) => easeOut(ramp(f, tSe + i * 14, tSe + 18 + i * 14));
  const bar = prog(f, tL4 + 130, 40);
  const head = fadeIn(f, 8, 12);
  const order = [2, 4, 0, 6, 1, 5, 3];
  return (
    <Fill color={C.rockDark}>
      <RockTex opacity={0.95} tint="rgba(14,19,26,0.3)" />
      <Stage>
        <defs>
          <linearGradient id="ccSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A3C63" /><stop offset="1" stopColor={C.deep} /></linearGradient>
          <linearGradient id="ccBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.cold} /><stop offset="1" stopColor="#14232F" /></linearGradient>
          <clipPath id="ccClip"><rect x={0} y={0} width={W} height={clipY} /></clipPath>
        </defs>
        <rect x={0} y={0} width={W} height={SF} fill="url(#ccSea)" />
        <rect x={0} y={SF - 4} width={W} height={8} fill="#59677A" />
        {/* heading + rule */}
        <g opacity={head}>
          <T x={110} y={98} size={60} weight={900}>海底の岩の中</T>
          <line x1={110} y1={128} x2={110 + 1500 * prog(f, 8, 30)} y2={128} stroke={C.text} strokeWidth={2.5} />
        </g>
        {/* relative depth scale */}
        <g opacity={fadeIn(f, 30, 14)}>
          <line x1={110} y1={SF} x2={110} y2={lerp(SF, 780, prog(f, 30, 50))} stroke={C.text} strokeWidth={3.5} />
          {Array.from({length: 7}, (_, i) => <line key={i} x1={98} y1={SF + i * 100} x2={122} y2={SF + i * 100} stroke={C.text} strokeWidth={3.5} opacity={fadeIn(f, 34 + i * 7, 6)} />)}
          <polygon points="98,776 122,776 110,798" fill={C.text} opacity={fadeIn(f, 78, 6)} />
          <T x={136} y={228} size={38}>浅い</T>
          <T x={136} y={278} size={36} weight={500} fill={C.dim}>深さは</T>
          <T x={136} y={322} size={36} weight={500} fill={C.dim}>海底から</T>
          <T x={136} y={782} size={38} opacity={fadeIn(f, 78, 8)}>深い</T>
        </g>
        {/* cracks */}
        <g clipPath="url(#ccClip)">
          {crFiss.map((d, i) => <path key={i} d={d} fill="none" stroke={CRW} strokeWidth={5 + (i % 3) * 2} strokeLinecap="round" />)}
          {crLinks.map((d, i) => <path key={i} d={d} fill="none" stroke={CRW} strokeWidth={8} strokeLinecap="round" />)}
          {crPoly.map((pts, i) => <polygon key={i} points={pts} fill={CRW} stroke="#0A1118" strokeWidth={2} strokeLinejoin="round" />)}
          {CRACKS.map((c, i) => <line key={i} x1={crX(c, c.end)} y1={c.end} x2={crX(c, c.end)} y2={c.end + 1} stroke={CRW} strokeWidth={2} />)}
        </g>
        {/* rock weight squeezing the deeper cracks */}
        {[[1, 500], [3, 600], [5, 560], [3, 430]].map(([ci, y], i) => {
          const c = CRACKS[ci], x = crX(c, y), hw = crHW(c, y);
          return (
            <g key={i}>
              <Arrow x1={x - hw - 12 - 58} y1={y} x2={x - hw - 8} y2={y} w={12} p={sq} />
              <Arrow x1={x + hw + 12 + 58} y1={y} x2={x + hw + 8} y2={y} w={12} p={sq} />
            </g>
          );
        })}
        <T x={crX(CRACKS[3], 600) - 100} y={613} size={38} anchor="end" opacity={fadeIn(f, tNa + 80, 10)}>岩の重み</T>
        {/* mineral fillings */}
        {CRACKS.map((c, i) => c.plug ? (
          <g key={i} opacity={seal(i)}>
            <ellipse cx={crX(c, c.plug)} cy={c.plug} rx={crHW(c, c.plug) + 5} ry={15} fill="#EFE7CC" stroke="#FFFFFF" strokeWidth={2.5} />
            <ellipse cx={crX(c, c.plug) - 2} cy={c.plug - 4} rx={crHW(c, c.plug) * 0.5} ry={5} fill="#FFFFFF" opacity={0.7} />
          </g>
        ) : null)}
        <g opacity={fadeIn(f, tSe + 10, 10)}>
          <line x1={crX(CRACKS[1], 610) + 14} y1={618} x2={640} y2={668} stroke="#EFE7CC" strokeWidth={3} />
          <T x={648} y={690} size={38} fill="#EFE7CC">鉱物でふさがる</T>
        </g>
        {/* water advancing, then halting at each crack's own limit */}
        {f >= tGo ? CRACKS.map((c, i) => Array.from({length: 3}, (_, k) => {
          const t0 = tGo + k * 16, t1 = tSt + 4 + order.indexOf(i) * 7 + k * 8;
          if (f < t0) return null;
          const u = ramp(f, t0, t1), e = 1 - Math.pow(1 - u, 1.8);
          const y = lerp(SF + 8, crStop[i] - k * 26, e);
          return <ColdDot key={`${i}-${k}`} x={crX(c, y)} y={y} r={9} />;
        })) : null}
        {CRACKS.map((c, i) => {
          const o = fadeIn(f, tSt + 12 + order.indexOf(i) * 7, 10);
          return <line key={i} x1={crX(c, crStop[i]) - 26} y1={crStop[i] + 15} x2={crX(c, crStop[i]) + 26} y2={crStop[i] + 15} stroke={C.text} strokeWidth={4} strokeLinecap="round" opacity={o} />;
        })}
        {/* permeability bar */}
        <T x={1578} y={540} size={36} opacity={fadeIn(f, tL4 + 40, 10)}>場所によって違う</T>
        <g opacity={fadeIn(f, tL4 + 126, 10)}>
          <rect x={1520} y={210} width={38} height={560 * bar} fill="url(#ccBar)" stroke="rgba(247,250,252,0.7)" strokeWidth={2} />
          <T x={1578} y={246} size={38}>水の通りやすさ</T>
          <T x={1578} y={298} size={38} fill={C.cold}>高い</T>
          <T x={1578} y={768} size={38} fill={C.dim} opacity={fadeIn(f, tL4 + 160, 10)}>低い</T>
        </g>
      </Stage>
      <Tag text="模式図" />
    </Fill>
  );
};

// ================================================================ s21 BrazilStone
const MAP_PPD = 32, MAP_LON0 = 272, MAP_LAT0 = 8;
const mapXY = (lat: number, lonW: number) => ({x: (360 - lonW - MAP_LON0) * MAP_PPD, y: (MAP_LAT0 - lat) * MAP_PPD});
const STONE: [number, number][] = [[-158, -18], [-112, -112], [-8, -150], [104, -122], [172, -30], [138, 88], [52, 138], [-96, 112]];
const STONE_IN: [number, number][] = [[-88, -30], [-22, -88], [62, -58], [96, 18], [14, 62], [-72, 48]];
const HEX: [number, number][] = [[0, -1], [0.8, -0.28], [0.8, 0.28], [0, 1], [-0.8, 0.28], [-0.8, -0.28]];
const GRAIN: [number, number][] = [[-1, -0.3], [-0.35, -1], [0.6, -0.8], [1, 0.1], [0.45, 0.95], [-0.6, 0.8]];
const grainPts = (cx: number, cy: number, r: number) => GRAIN.map(([x, y]) => `${cx + x * r},${cy + y * r}`).join(' ');
const GRAIN_BLUE = '#4C72D8';
const ambient = [[1290, 250, 60], [1480, 640, 80], [1650, 330, 50], [330, 300, 70], [250, 620, 55], [1230, 760, 45], [480, 780, 50], [1750, 760, 60]];

const BrazilStone: React.FC = () => {
  const {f, cue, L} = useShot();
  const tMap = cue('map'), tJ = cue('juina'), tS = cue('stone'), tIn = cue('inner'), tCap = cue('capsule'), tWord = cue('word');
  const stoneV = fadeIn(f, tS, 10), capV = fadeIn(f, tCap, 10);
  const j = mapXY(-11.4, 58.7), br = mapXY(-8.5, 48);
  const push = prog(f, tIn, 140);
  const SX = 992, SY = 452;
  const sc = lerp(1.3, 4.2, push), ax = lerp(960, SX, push), ay = lerp(540, SY, push), tx = 960, ty = lerp(500, 470, push);
  const flaws = lerp(0.35, 1, prog(f, L(2), 50));
  const grow = lerp(0.16, 1, easeInOut(ramp(f, tCap + 8, tWord - 14)));
  const HC = {x: 820, y: 480}, HR = 290;
  const hex = (k: number) => HEX.map(([x, y]) => `${HC.x + x * HR * k},${HC.y + y * HR * k}`).join(' ');
  const layers = [0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.88].filter((k) => k < grow - 0.03);
  const GX = 955, GY = 522;
  return (
    <Fill color="#0E1013">
      {/* --- map --- */}
      <Layer opacity={1 - stoneV}>
        <AbsoluteFill style={{transform: `scale(${1 + 0.03 * ramp(f, 0, tS)})`, transformOrigin: `${j.x}px ${j.y}px`}}>
          <Img src={ASSET('map_pacific.jpg')} style={{position: 'absolute', width: 5760 * MAP_PPD / 24, height: 2976 * MAP_PPD / 24, left: -(MAP_LON0 - 95) * MAP_PPD, top: -(62 - MAP_LAT0) * MAP_PPD, maxWidth: 'none'}} />
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 52% 52%, rgba(3,9,18,0) 30%, rgba(3,9,18,0.55) 100%)'}} />
        <Stage>
          <T x={br.x} y={br.y} size={68} weight={900} anchor="middle" opacity={fadeIn(f, tMap, 10)}>ブラジル</T>
          <g opacity={fadeIn(f, tJ, 8)}>
            <circle cx={j.x} cy={j.y} r={lerp(46, 22, prog(f, tJ, 18))} fill="none" stroke={C.text} strokeWidth={4} />
            <circle cx={j.x} cy={j.y} r={9} fill={C.hot} stroke="#FFFFFF" strokeWidth={3} />
            <line x1={j.x - 18} y1={j.y + 14} x2={j.x - 70} y2={j.y + 70} stroke={C.text} strokeWidth={3} />
            <Chip x={j.x - 60} y={j.y + 118} text="ジュイーナ（マットグロッソ州）" size={42} anchor="end" />
          </g>
        </Stage>
      </Layer>
      {/* --- the stone on a tabletop --- */}
      <Layer opacity={stoneV * (1 - capV)}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 46% 40%, #3A3D42 0%, #1D1F23 48%, #0C0D10 100%)'}} />
        <Stage>
          <defs>
            <linearGradient id="bsStone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B9A58C" /><stop offset="0.5" stopColor="#8A7560" /><stop offset="1" stopColor="#5A4B3F" /></linearGradient>
            <radialGradient id="bsShadow"><stop offset="0" stopColor="#000" stopOpacity={0.7} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
          </defs>
          <g transform={`translate(${tx} ${ty}) scale(${sc}) translate(${-ax} ${-ay})`}>
            {/* ruler */}
            <g>
              <rect x={540} y={664} width={840} height={74} rx={4} fill="#AEB6BD" />
              <rect x={540} y={664} width={840} height={6} fill="#D9DFE4" />
              {Array.from({length: 23}, (_, i) => <line key={i} x1={575 + i * 35} y1={664} x2={575 + i * 35} y2={664 + (i % 2 === 0 ? 34 : 19)} stroke="#1B2026" strokeWidth={i % 2 === 0 ? 3.5 : 2.5} />)}
              <text x={1368} y={730} fontFamily={FONT} fontSize={36} fontWeight={700} fill="#1B2026" textAnchor="end">目盛りはイメージ</text>
            </g>
            <ellipse cx={975} cy={600} rx={210} ry={44} fill="url(#bsShadow)" />
            <g transform="translate(960 470)">
              <polygon points={STONE.map((p) => p.join(',')).join(' ')} fill="url(#bsStone)" opacity={0.82} stroke="#D8CBB8" strokeWidth={2.5} strokeLinejoin="round" />
              {STONE.map((p, i) => { const q = STONE_IN[Math.floor((i * 6) / 8)], n = STONE[(i + 1) % 8]; return <polygon key={i} points={`${p.join(',')} ${n.join(',')} ${q.join(',')}`} fill={i % 3 === 0 ? 'rgba(255,248,235,0.20)' : i % 3 === 1 ? 'rgba(40,28,20,0.22)' : 'rgba(255,255,255,0.05)'} stroke="rgba(235,225,210,0.35)" strokeWidth={1.2} strokeLinejoin="round" />; })}
              <polygon points={STONE_IN.map((p) => p.join(',')).join(' ')} fill="rgba(70,55,45,0.28)" stroke="rgba(235,225,210,0.4)" strokeWidth={1.2} strokeLinejoin="round" />
              {/* cloudy flaws */}
              <g opacity={flaws}>
                {[[-55, 10, 38, 18, -20], [40, 45, 30, 14, 30], [-20, -50, 26, 12, 10], [75, -10, 22, 12, 60], [-85, 55, 20, 10, -40]].map(([x, y, rx, ry, r], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${r} ${x} ${y})`} fill="rgba(245,238,225,0.30)" style={{filter: 'blur(5px)'}} />)}
                {[[-30, 28, 12, 34], [52, -58, -18, 26], [96, 40, 8, 22]].map(([x, y, a, l], i) => <line key={i} x1={x} y1={y} x2={x + a} y2={y + l} stroke="rgba(255,250,240,0.45)" strokeWidth={1.4} />)}
              </g>
              <polygon points="-105,-95 -20,-128 -40,-100" fill="rgba(255,255,255,0.35)" />
              {/* the dark speck */}
              <polygon points={grainPts(SX - 960, SY - 470, 6.5)} fill="#1A2450" stroke={GRAIN_BLUE} strokeWidth={0.8} strokeLinejoin="round" />
              <circle cx={SX - 960 - 1.5} cy={SY - 470 - 2} r={1.3} fill="#9FB6FF" opacity={0.9} />
            </g>
          </g>
          <Chip x={960} y={188} text="石の中の、さらに小さな石" size={46} weight={900} opacity={fadeIn(f, tIn + 70, 12)} />
        </Stage>
        <Plate note="ブラジル産" name="ダイヤモンド" opacity={fadeIn(f, tS + 16, 12) * (1 - fadeIn(f, tIn, 14))} />
      </Layer>
      {/* --- how a growing diamond traps a neighbour --- */}
      <Layer opacity={capV}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 43% 45%, #2A2320 0%, #17130F 60%, #0B0908 100%)'}} />
        <Stage>
          {ambient.map(([x, y, r], i) => <polygon key={i} points={grainPts(x, y, r)} fill="#4A413A" stroke="#6E645B" strokeWidth={2} opacity={0.55} transform={`rotate(${i * 47} ${x} ${y})`} />)}
          <polygon points={hex(grow)} fill="rgba(214,232,245,0.24)" stroke="#E6F1F8" strokeWidth={4} strokeLinejoin="round" />
          {layers.map((k) => <polygon key={k} points={hex(k)} fill="none" stroke="rgba(230,241,248,0.28)" strokeWidth={2} strokeLinejoin="round" />)}
          <polygon points={grainPts(GX, GY, 30)} fill={GRAIN_BLUE} stroke="#C9D6FF" strokeWidth={3} strokeLinejoin="round" />
          <T x={HC.x} y={150} size={38} weight={500} anchor="middle" fill={C.dim} opacity={fadeIn(f, tCap + 24, 12)}>成長するダイヤモンド</T>
          <Chip x={1300} y={640} text="まわりの鉱物" size={36} weight={500} color={C.dim} opacity={fadeIn(f, tCap + 60, 12)} />
          <g opacity={fadeIn(f, tWord, 10)}>
            <line x1={GX + 34} y1={GY - 14} x2={1170} y2={418} stroke={C.text} strokeWidth={3} />
            <T x={1184} y={436} size={76} weight={900}>包有物</T>
            <T x={1188} y={500} size={40} weight={500} opacity={fadeIn(f, tWord + 50, 12)}>深部からのカプセル</T>
          </g>
        </Stage>
      </Layer>
      <Tag text={f < tCap + 5 ? 'イラスト（実物の写真ではありません）' : '模式図'} opacity={f < tCap + 5 ? stoneV : 1} />
    </Fill>
  );
};

// ================================================================ s22 Ringwoodite
const ER = 1100, ECX = 960, ECY = 1330;
const erR = (depthKm: number) => ER * (1 - depthKm / 6371);
const LAT = (() => {
  const nodes: {x: number; y: number; r: number; c: number}[] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) nodes.push({x: 230 + c * 130 + (r % 2) * 65, y: 335 + r * 113, r, c});
  const at = (r: number, c: number) => nodes[r * 7 + c];
  const up: string[] = [], marks: Pt[] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    const a = at(r, c), b = at(r, c + 1), d = at(r + 1, r % 2 ? c + 1 : c);
    up.push(`${a.x},${a.y} ${b.x},${b.y} ${d.x},${d.y}`);
    const e = at(r + 1, r % 2 ? c : c + 1) ?? d;
    if ((r * 6 + c) % 3 === 1 && c < 5) { const o = r % 2 ? at(r + 1, c + 1) : at(r + 1, c); const o2 = r % 2 ? at(r + 1, c + 2) : at(r + 1, c + 1); marks.push({x: (b.x + o.x + o2.x) / 3, y: (b.y + o.y + o2.y) / 3}); }
    void e;
  }
  const bonds: string[] = [];
  nodes.forEach((n) => {
    if (n.c < 6) { const b = at(n.r, n.c + 1); bonds.push(`M ${n.x} ${n.y} L ${b.x} ${b.y}`); }
    if (n.r < 3) {
      const c0 = n.r % 2 ? n.c : n.c - 1, c1 = n.r % 2 ? n.c + 1 : n.c;
      [c0, c1].forEach((cc) => { if (cc >= 0 && cc < 7) { const b = at(n.r + 1, cc); bonds.push(`M ${n.x} ${n.y} L ${b.x} ${b.y}`); } });
    }
  });
  return {nodes, up, marks, bonds: bonds.join(' ')};
})();
const drops = Array.from({length: 8}, (_, i) => ({x: 1300 + rnd(i, 61) * 460, y: 560 + rnd(i, 62) * 160, ax: 40 + rnd(i, 63) * 50, ay: 24 + rnd(i, 64) * 30, sx: 0.018 + rnd(i, 65) * 0.02, sy: 0.022 + rnd(i, 66) * 0.02, ph: rnd(i, 67) * 6.28}));

const Ringwoodite: React.FC = () => {
  const {f, cue, dur} = useShot();
  const tName = cue('name'), tZone = cue('zone'), tCr = cue('crystal'), tPct = cue('pct'), tOh = cue('oh');
  const zV = fadeIn(f, tZone, 10), cV = fadeIn(f, tCr, 10);
  const band = prog(f, tZone + 40, 30);
  const rot = lerp(-1.6, 1.6, ramp(f, tCr, dur));
  const rO = erR(410), rI = erR(660), rC = erR(2891);
  const arcY = (x: number, r: number) => ECY - Math.sqrt(r * r - (x - ECX) * (x - ECX));
  return (
    <Fill color="#0D1017">
      {/* --- the inclusion, magnified --- */}
      <Layer opacity={1 - zV}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 48%, #2B3038 0%, #171A20 55%, #0B0C10 100%)'}} />
        <Stage>
          <defs>
            <radialGradient id="rwGrain" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#7E9BF0" /><stop offset="0.55" stopColor={GRAIN_BLUE} /><stop offset="1" stopColor="#1F2E78" /></radialGradient>
          </defs>
          <g transform={`translate(1150 520) scale(${1 + 0.045 * ramp(f, 0, tZone)}) translate(-1150 -520)`}>
            <polygon points="420,1080 760,240 1500,120 1920,520 1920,1080" fill="rgba(214,232,245,0.05)" />
            <polygon points="760,240 1150,520 1500,120" fill="rgba(214,232,245,0.07)" stroke="rgba(230,241,248,0.16)" strokeWidth={2} />
            <polygon points="760,240 1150,520 420,1080" fill="rgba(20,16,12,0.18)" stroke="rgba(230,241,248,0.16)" strokeWidth={2} />
            <polygon points={grainPts(1150, 520, 190)} fill="url(#rwGrain)" stroke="#C9D6FF" strokeWidth={4} strokeLinejoin="round" />
            <polygon points={`${1150 - 66},${520 - 190} ${1150 + 114},${520 - 152} 1150,520`} fill="rgba(255,255,255,0.10)" />
            <polygon points={`${1150 + 190},${520 + 19} ${1150 + 85},${520 + 180} 1150,520`} fill="rgba(10,14,50,0.22)" />
          </g>
          <T x={1150} y={775} size={38} weight={500} anchor="middle" fill={C.dim}>ダイヤモンドの中の包有物</T>
        </Stage>
      </Layer>
      {/* --- where it forms: Earth slice, radial proportions to scale --- */}
      <Layer opacity={zV * (1 - cV)}>
        <AbsoluteFill style={{background: C.space}} />
        <Stage>
          <circle cx={ECX} cy={ECY} r={ER} fill="#3B3632" />
          <circle cx={ECX} cy={ECY} r={rO} fill={C.bound} opacity={lerp(0.18, 0.95, band)} />
          <circle cx={ECX} cy={ECY} r={rO} fill="none" stroke={C.bound} strokeWidth={3} opacity={band} />
          <circle cx={ECX} cy={ECY} r={rI} fill="#2B2623" stroke={C.bound} strokeWidth={3 * band} />
          <circle cx={ECX} cy={ECY} r={rC} fill="#4B3421" stroke="#7A5A3A" strokeWidth={2} />
          <circle cx={ECX} cy={ECY} r={ER} fill="none" stroke="#8C99A8" strokeWidth={4} />
          <T x={ECX} y={arcY(ECX, ER) - 14} size={36} weight={500} anchor="middle" fill={C.dim}>地表</T>
          <line x1={420} y1={arcY(420, (ER + rO) / 2)} x2={330} y2={340} stroke={C.dim} strokeWidth={2.5} />
          <T x={110} y={340} size={36} weight={500} fill={C.dim}>上部マントル</T>
          <T x={ECX} y={560} size={36} weight={500} anchor="middle" fill={C.dim}>下部マントル</T>
          <T x={ECX} y={790} size={36} weight={500} anchor="middle" fill={C.dim}>核</T>
          <g opacity={fadeIn(f, tZone + 50, 12)}>
            <line x1={1080} y1={arcY(1080, (rO + rI) / 2)} x2={1140} y2={172} stroke={C.bound} strokeWidth={3} />
            <circle cx={1080} cy={arcY(1080, (rO + rI) / 2)} r={7} fill={C.bound} stroke="#0D1017" strokeWidth={2} />
            <T x={1152} y={170} size={46} weight={900} fill={C.bound}>マントル遷移層</T>
            <T x={1152} y={228} size={44} weight={900} fill={C.bound}>410〜660 km</T>
            <T x={1500} y={168} size={36} weight={500} fill={C.dim}>深さは地表から</T>
          </g>
        </Stage>
      </Layer>
      {/* --- water held in the crystal framework --- */}
      <Layer opacity={cV}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 35% 48%, #18233A 0%, #0D1524 60%, #070B14 100%)'}} />
        <Stage>
          <g transform={`rotate(${rot} 640 505)`}>
            {LAT.up.map((p, i) => <polygon key={i} points={p} fill={i % 2 ? 'rgba(110,140,225,0.26)' : 'rgba(110,140,225,0.16)'} />)}
            <path d={LAT.bonds} fill="none" stroke="#8FA6E6" strokeWidth={3} opacity={0.8} />
            {LAT.nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={10} fill="#C4D2F7" stroke="#0D1524" strokeWidth={2} />)}
            {LAT.marks.map((m, i) => <BoundMark key={i} x={m.x} y={m.y} s={13} opacity={fadeIn(f, tCr + 14 + i * 4, 10)} />)}
          </g>
          <T x={230} y={785} size={36} weight={500} fill={C.dim} opacity={fadeIn(f, tCr + 20, 12)}>結晶の骨組み（模式図）</T>
          <g opacity={fadeIn(f, tCr + 40, 12)}><BoundMark x={700} y={772} s={12} /><T x={726} y={785} size={36} weight={500}>鉱物に組み込まれた水</T></g>
          <g opacity={fadeIn(f, tPct, 8)}>
            <T x={1250} y={330} size={66} weight={900} fill={C.bound}>水 約1.5 重量%</T>
            <T x={1254} y={388} size={36} weight={500} fill={C.dim} opacity={fadeIn(f, tPct + 30, 10)}>分析した一粒の値</T>
          </g>
          <g opacity={fadeIn(f, tOh, 12)}>
            <rect x={1250} y={450} width={590} height={320} rx={10} fill="rgba(6,41,69,0.55)" stroke="rgba(213,226,238,0.6)" strokeWidth={2} strokeDasharray="14 9" />
            <T x={1274} y={506} size={38}>液体の水：自由に動く</T>
            {drops.map((d, i) => <ColdDot key={i} x={clamp(d.x + Math.sin(f * d.sx + d.ph) * d.ax + Math.sin(f * d.sx * 2.3 + d.ph * 2) * 14, 1276, 1814)} y={clamp(d.y + Math.cos(f * d.sy + d.ph * 1.7) * d.ay, 540, 748)} r={10} />)}
          </g>
          <T x={230} y={290} size={40} fill={C.bound} opacity={fadeIn(f, tOh + 70, 12)}>結晶の中：骨組みに固定</T>
        </Stage>
      </Layer>
      <div style={{position: 'absolute', left: 112, top: 56, fontFamily: FONT, fontSize: 38, fontWeight: 500, color: '#D5E2EE', textShadow: '0 3px 14px rgba(0,0,0,0.85)', opacity: fadeIn(f, 8, 12)}}>2014年 報告</div>
      <Question text="リングウッダイト" pos="tl" size={84} y={104} opacity={fadeIn(f, tName, 8)} />
      <Tag text={f < tZone + 5 ? 'イラスト' : '模式図'} />
    </Fill>
  );
};

// ================================================================ s23 OneGrain
const MiniGlobe: React.FC<{cx: number; cy: number; mode: 'all' | 'few'; label: string; opacity: number}> = ({cx, cy, mode, label, opacity}) => (
  <g opacity={opacity}>
    <circle cx={cx} cy={cy} r={84} fill="#2E2A27" stroke="#8C99A8" strokeWidth={2.5} />
    <circle cx={cx} cy={cy} r={70} fill="none" stroke={mode === 'all' ? C.bound : '#7C8792'} strokeWidth={13} />
    {mode === 'few' ? [200, 320, 75].map((a) => { const r = (a * Math.PI) / 180; return <BoundMark key={a} x={cx + Math.cos(r) * 70} y={cy + Math.sin(r) * 70} s={9} />; }) : null}
    <circle cx={cx} cy={cy} r={63} fill="#24201E" />
    <circle cx={cx} cy={cy} r={38} fill="#3B2A1C" />
    <T x={cx} y={cy + 136} size={38} anchor="middle">{label}</T>
  </g>
);

const OneGrain: React.FC = () => {
  const {f, cue, L} = useShot();
  const tLit = cue('lit'), tGrey = cue('grey'), tQ = cue('q'), tL2 = L(2);
  const gx = 1100, gy = 540, R = 250, rb = 226;
  const gV = fadeIn(f, tLit - 6, 12);
  const ang = (-145 * Math.PI) / 180;
  const px = gx + Math.cos(ang) * rb, py = gy + Math.sin(ang) * rb;
  const lit = prog(f, tLit + 14, 16);
  const pulse = 1 + 0.25 * Math.sin(clamp((f - tLit - 14) / 50) * Math.PI);
  const qAngles = [10, 55, 120, 165];
  const gp = {x: gx + Math.cos((-32 * Math.PI) / 180) * rb, y: gy + Math.sin((-32 * Math.PI) / 180) * rb};
  return (
    <Fill color={C.space}>
      <Stage>
        {/* crossed-out "underground sea" pictogram */}
        <g opacity={fadeIn(f, 14, 12)}>
          <rect x={114} y={212} width={290} height={176} rx={8} fill="#2E2A27" stroke="#8C99A8" strokeWidth={2.5} />
          <rect x={114} y={212} width={290} height={22} rx={8} fill="#5A6573" />
          <ellipse cx={259} cy={318} rx={112} ry={42} fill={C.sea} stroke={C.cold} strokeWidth={3} />
          <path d="M 175 312 q 20 -12 40 0 t 40 0 t 40 0 t 40 0" fill="none" stroke="#CFF3FF" strokeWidth={3} />
          <g opacity={fadeIn(f, 52, 8)}>
            <line x1={134} y1={232} x2={134 + 250 * prog(f, 52, 10)} y2={232 + 138 * prog(f, 52, 10)} stroke="#FF6B5E" strokeWidth={12} strokeLinecap="round" />
            <line x1={384} y1={232} x2={384 - 250 * prog(f, 60, 10)} y2={232 + 138 * prog(f, 60, 10)} stroke="#FF6B5E" strokeWidth={12} strokeLinecap="round" opacity={fadeIn(f, 60, 4)} />
          </g>
        </g>
        {/* globe cross-section */}
        <g opacity={gV}>
          <circle cx={gx} cy={gy} r={R} fill="#332E2A" stroke="#8C99A8" strokeWidth={3} />
          <circle cx={gx} cy={gy} r={rb} fill="none" stroke="#7C8792" strokeWidth={20} />
          <circle cx={gx} cy={gy} r={rb - 10} fill="#24201E" />
          <circle cx={gx} cy={gy} r={R * 0.546} fill="#3B2A1C" />
          <circle cx={gx} cy={gy} r={R * 0.192} fill="#4A3726" />
          <T x={gx} y={gy - 150} size={36} weight={500} anchor="middle" fill={C.dim}>マントル</T>
          <T x={gx} y={gy + 14} size={36} weight={500} anchor="middle" fill={C.dim}>核</T>
        </g>
        {/* the one analysed grain */}
        {lit > 0 ? <g opacity={lit}>
          <circle cx={px} cy={py} r={30 * pulse} fill={C.bound} opacity={0.25} />
          <BoundMark x={px} y={py} s={13} />
          <line x1={px - 16} y1={py - 6} x2={838} y2={444} stroke={C.bound} strokeWidth={3} />
          <T x={828} y={458} size={40} anchor="end" fill={C.bound} opacity={fadeIn(f, tLit + 26, 10)}>分析できたのは この一粒</T>
        </g> : null}
        {/* everything else: unknown */}
        <g opacity={fadeIn(f, tGrey, 10)}>
          {qAngles.map((a, i) => { const r = (a * Math.PI) / 180; return <T key={a} x={gx + Math.cos(r) * (R + 34)} y={gy + Math.sin(r) * (R + 34) + 15} size={44} weight={900} anchor="middle" fill="#B9C4CF" opacity={fadeIn(f, tGrey + 8 + i * 8, 8)}>?</T>; })}
          <line x1={gp.x + 10} y1={gp.y} x2={1420} y2={430} stroke="#B9C4CF" strokeWidth={3} />
          <T x={1432} y={425} size={40} fill="#D5DEE6">ほかの場所は</T>
          <T x={1432} y={477} size={40} fill="#D5DEE6">まだ分からない</T>
        </g>
        <g opacity={fadeIn(f, tGrey + 30, 10)}>
          <line x1={gx + 173} y1={gy + 145} x2={1410} y2={690} stroke="#B9C4CF" strokeWidth={3} />
          <T x={1422} y={703} size={38} weight={500} fill="#D5DEE6">遷移層</T>
        </g>
        {/* two possibilities */}
        <MiniGlobe cx={250} cy={620} mode="all" label="どこにでも？" opacity={fadeIn(f, tL2 + 10, 12)} />
        <MiniGlobe cx={590} cy={620} mode="few" label="ごく一部だけ？" opacity={fadeIn(f, tL2 + 110, 12)} />
      </Stage>
      <Question text="地下に海がある、ではない" pos="tl" size={76} y={64} opacity={fadeIn(f, 4, 10) * (1 - fadeIn(f, tQ - 8, 8))} />
      <Question text={'深くへ運ばれた水は\n永久に閉じ込められる？'} size={80} y={56} opacity={fadeIn(f, tQ, 10)} />
      <Tag text="模式図・層の厚さを強調" opacity={gV} />
    </Fill>
  );
};

export const views: Record<string, React.FC> = {SeafloorPores, PressureQuestion, WaterCube, CrustCracks, BrazilStone, Ringwoodite, OneGrain};
