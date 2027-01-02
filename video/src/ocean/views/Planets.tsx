// Planet-scale views: Earth/Mars globes, the "thin ocean" ball model, inner heat, Jezero, Mars water budget, recap.
import React from 'react';
import {Img} from 'remotion';
import {
  ASSET, BoundMark, C, Callout, ColdDot, Fill, FONT, HotArrow, Plate, Question, Stage, Stream, T, Tag,
  bezierPath, clamp, fadeIn, lerp, prog, ramp, rnd, useShot,
} from '../kit';

// ---------- shared ----------
/** Globe image placed by sphere centre and sphere radius (the sphere is 46% of the image). */
const Globe: React.FC<{src: string; cx: number; cy: number; R: number; opacity?: number; bright?: number}> = ({src, cx, cy, R, opacity = 1, bright = 1}) => {
  const s = R / 0.46;
  return <Img src={ASSET(src)} style={{position: 'absolute', left: cx - s / 2, top: cy - s / 2, width: s, height: s, opacity, filter: bright === 1 ? undefined : `brightness(${bright})`}} />;
};
/** Static faint stars (space). No twinkling. */
const Stars: React.FC<{opacity?: number}> = ({opacity = 1}) => (
  <Stage>
    <g opacity={opacity}>
      {Array.from({length: 80}, (_, i) => (
        <circle key={i} cx={rnd(i, 1) * 1920} cy={rnd(i, 2) * 1080} r={0.8 + rnd(i, 3) * 1.3} fill="#DCE8F5" opacity={0.18 + rnd(i, 4) * 0.4} />
      ))}
    </g>
  </Stage>
);
const rad = (deg: number) => (deg * Math.PI) / 180;
/** point at `deg` clockwise from straight up */
const polar = (cx: number, cy: number, r: number, deg: number) => ({x: cx + r * Math.sin(rad(deg)), y: cy - r * Math.cos(rad(deg))});

// ---------- s00c ----------
const EarthQuestion: React.FC = () => {
  const {f, dur, L} = useShot();
  const R = 300 * (1 + 0.03 * ramp(f, 0, dur));
  return (
    <Fill>
      <Stars />
      <Globe src="globe_pacific.png" cx={960} cy={570} R={R} />
      <Question text="なぜ 海は空にならない？" size={90} opacity={fadeIn(f, L(0) + 18, 8)} />
    </Fill>
  );
};

// ---------- s00f ----------
const EarthToMars: React.FC = () => {
  const {f, dur, cue} = useShot();
  const cut = cue('mars', 100);
  const R = 430 * (1 + 0.03 * ramp(f, 0, dur));
  const end = ramp(f, dur - 26, dur - 4);
  return (
    <Fill>
      <Stars />
      {f < cut ? <Globe src="globe_pacific.png" cx={960} cy={540} R={R} /> : <Globe src="globe_mars.png" cx={960} cy={540} R={R} opacity={1 - 0.93 * end} />}
      {end > 0 ? (
        <div style={{position: 'absolute', left: 960 - 170, top: 540 - 170, width: 340, height: 340, borderRadius: '50%', opacity: end, background: 'radial-gradient(circle, rgba(255,240,205,0.95) 0%, rgba(255,205,130,0.6) 9%, rgba(255,160,70,0.22) 30%, rgba(255,145,58,0) 68%)'}} />
      ) : null}
    </Fill>
  );
};

// ---------- s06 ----------
const EarthBall: React.FC = () => {
  const {f, cue, L} = useShot();
  const cx = 960, cy = 470, R = 300;
  const tDepth = cue('depth', 178), tDiam = cue('diam', 294), tBall = cue('ball', 393), tLens = cue('lens', 497);
  const isBall = f >= tBall;
  const Rnow = isBall ? R : R * (0.97 + 0.03 * prog(f, 0, 150));
  const pDepth = isBall ? 0 : fadeIn(f, tDepth, 10);
  const pDiam = prog(f, tDiam, 22);
  const pLens = prog(f, tLens, 22);
  const lx = 1530, ly = 440, lr = 230;
  const src = polar(cx, cy, R, 0); // top of the ball
  const sr = 26;
  const rimP = prog(f, L(3) + 6, 70);
  const sweep = ramp(f, L(4) + 14, L(4) + 74);
  const rimPt = polar(cx, cy, R, 62);
  return (
    <Fill>
      <Stars />
      {!isBall ? <Globe src="globe_pacific.png" cx={cx} cy={cy} R={Rnow} /> : null}
      <Stage>
        <defs>
          <radialGradient id="eb-ball" cx="66%" cy="30%" r="82%">
            <stop offset="0" stopColor="#B9C9D8" />
            <stop offset="0.35" stopColor="#8298AC" />
            <stop offset="0.75" stopColor="#465A6E" />
            <stop offset="1" stopColor="#1C2836" />
          </radialGradient>
          <linearGradient id="eb-mat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9FB3C6" />
            <stop offset="1" stopColor="#5D7388" />
          </linearGradient>
          <clipPath id="eb-lens"><circle cx={lx} cy={ly} r={lr} /></clipPath>
        </defs>
        {isBall ? (
          <g>
            <ellipse cx={cx} cy={cy} rx={R} ry={R} fill="url(#eb-ball)" />
            {/* matte model: a faint seam so it reads as an object, not a planet */}
            <path d={`M ${cx - R} ${cy} A ${R} ${R * 0.22} 0 0 0 ${cx + R} ${cy}`} fill="none" stroke="#25323F" strokeWidth={2.5} opacity={0.55} />
            {rimP > 0 ? (
              <circle cx={cx} cy={cy} r={R + 1} fill="none" stroke={C.cold} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - rimP} transform={`rotate(-90 ${cx} ${cy})`} opacity={0.95} />
            ) : null}
          </g>
        ) : null}

        {/* depth figure (Earth only) */}
        {pDepth > 0 ? (
          <g opacity={pDepth}>
            <line x1={rimPt.x} y1={rimPt.y} x2={1340} y2={rimPt.y} stroke={C.cold} strokeWidth={3} />
            <circle cx={rimPt.x} cy={rimPt.y} r={6} fill={C.cold} />
            <T x={1356} y={rimPt.y - 14} size={40} weight={500}>海の平均の深さ</T>
            <T x={1356} y={rimPt.y + 62} size={72} weight={900} fill={C.cold}>約3,700 m</T>
          </g>
        ) : null}

        {/* diameter line: stays on the ball */}
        {pDiam > 0 ? (
          <g>
            <line x1={cx - R * pDiam} y1={cy} x2={cx + R * pDiam} y2={cy} stroke={C.text} strokeWidth={4} />
            <line x1={cx - R * pDiam} y1={cy - 18} x2={cx - R * pDiam} y2={cy + 18} stroke={C.text} strokeWidth={4} />
            <line x1={cx + R * pDiam} y1={cy - 18} x2={cx + R * pDiam} y2={cy + 18} stroke={C.text} strokeWidth={4} />
            {!isBall ? (
              <g opacity={clamp(pDiam * 2 - 1)}>
                <T x={620} y={cy - 24} size={40} weight={500} anchor="end">地球の直径</T>
                <T x={620} y={cy + 56} size={72} weight={900} anchor="end">約12,700 km</T>
              </g>
            ) : (
              <T x={620} y={cy + 18} size={52} weight={900} anchor="end">直径24cmの模型</T>
            )}
          </g>
        ) : null}

        {/* magnifier on the rim */}
        {pLens > 0 ? (
          <g opacity={clamp(pLens * 3)}>
            <circle cx={src.x} cy={src.y} r={sr} fill="none" stroke={C.text} strokeWidth={3} />
            <line x1={src.x + 8} y1={src.y - sr + 1} x2={lerp(src.x, lx - 60, pLens)} y2={lerp(src.y - sr, ly - lr + 8, pLens)} stroke={C.text} strokeWidth={2} opacity={0.6} />
            <line x1={src.x + 12} y1={src.y + sr - 2} x2={lerp(src.x, lx - lr + 10, pLens)} y2={lerp(src.y + sr, ly + 60, pLens)} stroke={C.text} strokeWidth={2} opacity={0.6} />
            <g transform={`translate(${lx} ${ly}) scale(${0.3 + 0.7 * pLens}) translate(${-lx} ${-ly})`}>
              <circle cx={lx} cy={ly} r={lr} fill={C.space} />
              <g clipPath="url(#eb-lens)">
                {/* ball material */}
                <path d={`M ${lx - lr - 10} ${ly + 96} Q ${lx} ${ly + 70} ${lx + lr + 10} ${ly + 96} L ${lx + lr + 10} ${ly + lr + 10} L ${lx - lr - 10} ${ly + lr + 10} Z`} fill="url(#eb-mat)" />
                {/* thin water film */}
                <path d={`M ${lx - lr - 10} ${ly + 88} Q ${lx} ${ly + 62} ${lx + lr + 10} ${ly + 88}`} fill="none" stroke={C.cold} strokeWidth={16} opacity={0.9} />
                {sweep > 0 && sweep < 1 ? (
                  <path d={`M ${lx - lr - 10} ${ly + 88} Q ${lx} ${ly + 62} ${lx + lr + 10} ${ly + 88}`} fill="none" stroke="#FFFFFF" strokeWidth={18} pathLength={1} strokeDasharray="0.22 2" strokeDashoffset={0.22 - sweep * 1.22} opacity={0.95} />
                ) : null}
                <text x={lx} y={ly + 172} fontFamily={FONT} fontSize={38} fontWeight={700} fill="#16202B" textAnchor="middle">模型の表面</text>
              </g>
              {/* dimension across the film */}
              <g stroke={C.text} strokeWidth={3} fill={C.text}>
                <line x1={lx - 90} y1={ly + 30} x2={lx - 90} y2={ly + 58} />
                <polygon points={`${lx - 90},${ly + 66} ${lx - 99},${ly + 50} ${lx - 81},${ly + 50}`} stroke="none" />
                <line x1={lx - 90} y1={ly + 112} x2={lx - 90} y2={ly + 90} />
                <polygon points={`${lx - 90},${ly + 82} ${lx - 99},${ly + 98} ${lx - 81},${ly + 98}`} stroke="none" />
              </g>
              <T x={lx} y={ly - 92} size={42} weight={500} anchor="middle">海の厚さ</T>
              <T x={lx} y={ly - 14} size={68} weight={900} fill={C.cold} anchor="middle">約0.07 mm</T>
              <circle cx={lx} cy={ly} r={lr} fill="none" stroke={C.text} strokeWidth={5} />
            </g>
            <T x={lx} y={ly + lr + 58} size={36} weight={500} fill="#D5E2EE" anchor="middle" opacity={clamp(pLens * 2 - 1)}>厚さを強調</T>
          </g>
        ) : null}
      </Stage>
    </Fill>
  );
};

// ---------- s27 ----------
const InnerHeat: React.FC = () => {
  const {f, cue} = useShot();
  const cx = 960, cy = 470, R = 320;
  const tOther = cue('other', 340);
  const pull = prog(f, tOther, 34);
  const s = lerp(1, 0.62, pull), dx = lerp(0, -380, pull);
  const open = prog(f, 0, 26);
  const ang = 90 * open;
  const e = polar(cx, cy, R, ang);
  const sector = `M ${cx} ${cy} L ${cx} ${cy - R} A ${R} ${R} 0 0 1 ${e.x} ${e.y} Z`;
  const rays = [12, 29, 45, 61, 78];
  const words: [string, number, string][] = [['w1', 12, '海底をつくる'], ['w2', 38, '岩を動かす'], ['w3', 64, '水を運ぶ'], ['w4', 90, '地表へ戻す']];
  const wordsFade = 1 - ramp(f, tOther, tOther + 12);
  return (
    <Fill>
      <Stars />
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${dx}px, 0px) scale(${s})`}}>
        <Globe src="globe_pacific.png" cx={cx} cy={cy} R={R} />
        <Stage>
          <defs>
            <radialGradient id="ih-core" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={R}>
              <stop offset="0" stopColor="#FFF3C9" />
              <stop offset="0.19" stopColor="#FFD069" />
              <stop offset="0.191" stopColor="#FF9F3C" />
              <stop offset="0.546" stopColor="#E9622A" />
              <stop offset="0.547" stopColor="#A63A22" />
              <stop offset="0.8" stopColor="#5E2B24" />
              <stop offset="0.975" stopColor="#3A2A2C" />
              <stop offset="1" stopColor="#343E49" />
            </radialGradient>
            <linearGradient id="ih-edge" gradientUnits="userSpaceOnUse" x1={cx} y1={0} x2={cx + 46} y2={0}>
              <stop offset="0" stopColor="#000" stopOpacity={0.5} />
              <stop offset="1" stopColor="#000" stopOpacity={0} />
            </linearGradient>
            <clipPath id="ih-sector"><path d={sector} /></clipPath>
          </defs>
          {open > 0.02 ? (
            <g>
              <g clipPath="url(#ih-sector)">
                <circle cx={cx} cy={cy} r={R} fill="url(#ih-core)" />
                <circle cx={cx} cy={cy} r={R * 0.19} fill="none" stroke="#FFF6D8" strokeWidth={2} opacity={0.7} />
                <circle cx={cx} cy={cy} r={R * 0.546} fill="none" stroke="#FFD2A0" strokeWidth={2} opacity={0.55} />
                <circle cx={cx} cy={cy} r={R - 3} fill="none" stroke={C.rockLight} strokeWidth={6} />
                <rect x={cx} y={cy - R} width={46} height={R} fill="url(#ih-edge)" />
                {/* slow heat arrows rising toward the surface */}
                {rays.map((a, ri) => Array.from({length: 3}, (_, k) => {
                  const u = ((f / 170 + k / 3 + rnd(ri, 7)) % 1 + 1) % 1;
                  const p = polar(cx, cy, lerp(0.24, 0.95, u) * R, a);
                  const o = clamp(Math.sin(Math.PI * u) * 2.2) * fadeIn(f, 14, 16);
                  return <HotArrow key={`${ri}-${k}`} x={p.x} y={p.y} angle={rad(a - 90)} s={13} opacity={o} />;
                }))}
              </g>
              <path d={sector} fill="none" stroke="#10161C" strokeWidth={3} />
            </g>
          ) : null}
          {/* what the heat does, around the surface */}
          {words.map(([c, a, txt]) => {
            const t0 = cue(c, 150);
            const o = fadeIn(f, t0, 8) * wordsFade;
            if (o <= 0) return null;
            const p0 = polar(cx, cy, R + 8, a), p1 = polar(cx, cy, R + 30, a), pt = polar(cx, cy, R + 40, a);
            return (
              <g key={c} opacity={o}>
                <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={C.hot} strokeWidth={4} />
                <T x={pt.x + 8} y={pt.y + 12} size={40}>{txt}</T>
              </g>
            );
          })}
        </Stage>
      </div>
      {pull > 0 ? <Globe src="globe_mars.png" cx={1590} cy={cy} R={105} opacity={fadeIn(f, tOther + 14, 14)} /> : null}
      <Question text="地球内部の熱" pos="tl" size={80} opacity={fadeIn(f, 22, 10)} />
      <Tag text="模式図・縮尺不同" />
    </Fill>
  );
};

// ---------- s28 ----------
const JZ = {cx: 1120, cy: 460, floor: 300, crest: 334, apron: 376};
const jzApex = {x: JZ.cx - 322, y: JZ.cy + 8};
const jzFront = Array.from({length: 41}, (_, i) => {
  const a = lerp(-60, 60, i / 40);
  const r = 190 * (1 + 0.05 * Math.sin(i * 0.9) + 0.03 * Math.sin(i * 2.3 + 1)) * (0.8 + 0.2 * Math.cos(rad(a * 1.25)));
  return {x: jzApex.x + r * Math.cos(rad(a)), y: jzApex.y + r * Math.sin(rad(a))};
});
const jzFanD = `M ${jzApex.x} ${jzApex.y} L ${jzFront[0].x.toFixed(1)} ${jzFront[0].y.toFixed(1)} ` + jzFront.slice(1, -1).map((p, i) => {
  const n = jzFront[i + 2];
  return `Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${((p.x + n.x) / 2).toFixed(1)} ${((p.y + n.y) / 2).toFixed(1)}`;
}).join(' ') + ` L ${jzFront[40].x.toFixed(1)} ${jzFront[40].y.toFixed(1)} Z`;
const jzInlet = 'M -20 610 C 120 560 170 650 300 590 C 420 535 450 610 560 540 C 640 490 700 500 ' + `${jzApex.x + 6} ${jzApex.y}`;
const jzOutlet = `M ${JZ.cx + 290} ${JZ.cy - 70} C ${JZ.cx + 380} ${JZ.cy - 110} ${JZ.cx + 430} ${JZ.cy - 60} ${JZ.cx + 520} ${JZ.cy - 120} C ${JZ.cx + 620} ${JZ.cy - 185} ${JZ.cx + 700} ${JZ.cy - 130} ${JZ.cx + 830} ${JZ.cy - 200}`;

const MarsJezero: React.FC = () => {
  const {f, cue} = useShot();
  const tJ = cue('jezero', 39), tD = cue('delta', 258), tL = cue('lake', 463), tN = cue('now', 592);
  const ter = ramp(f, tJ, tJ + 10);
  const push = 1 + 0.04 * ramp(f, tJ + 10, tD);
  const trace = prog(f, tD, 50);
  const lake = prog(f, tL, 34) * (1 - prog(f, tN, 30));
  const {cx, cy, floor, crest, apron} = JZ;
  return (
    <Fill>
      {ter < 1 ? (
        <>
          <Stars />
          <Globe src="globe_mars.png" cx={960} cy={500} R={380} />
          <Plate name="火星" opacity={fadeIn(f, 2, 6)} />
        </>
      ) : null}
      {ter > 0 ? (
        <Fill color="#8C5A3E" style={{opacity: ter}}>
          <Img src={ASSET('tex_rock.jpg')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover', opacity: 0.5, mixBlendMode: 'multiply', transform: `scale(${push})`}} />
          <Stage style={{transform: `scale(${push})`, transformOrigin: '960px 540px'}}>
            <defs>
              <radialGradient id="jz-floor" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#6A4331" />
                <stop offset="0.8" stopColor="#5B3828" />
                <stop offset="1" stopColor="#4A2D21" />
              </radialGradient>
              <linearGradient id="jz-wall" x1="0.15" y1="0.15" x2="0.85" y2="0.85">
                <stop offset="0" stopColor="#2E1A13" />
                <stop offset="0.5" stopColor="#6B4330" />
                <stop offset="1" stopColor="#C89A74" />
              </linearGradient>
              <linearGradient id="jz-apron" x1="0.15" y1="0.15" x2="0.85" y2="0.85">
                <stop offset="0" stopColor="#D2A47C" />
                <stop offset="0.5" stopColor="#9A6A4A" />
                <stop offset="1" stopColor="#58382A" />
              </linearGradient>
              <radialGradient id="jz-vig" cx="50%" cy="45%" r="75%">
                <stop offset="0.55" stopColor="#000" stopOpacity={0} />
                <stop offset="1" stopColor="#000" stopOpacity={0.5} />
              </radialGradient>
              <radialGradient id="jz-fan" gradientUnits="userSpaceOnUse" cx={jzApex.x} cy={jzApex.y} r={200}>
                <stop offset="0" stopColor="#B48A68" />
                <stop offset="0.75" stopColor="#9A7154" />
                <stop offset="1" stopColor="#84604A" />
              </radialGradient>
              <clipPath id="jz-floorclip"><circle cx={cx} cy={cy} r={floor + 6} /></clipPath>
            </defs>
            {/* small craters on the plain */}
            {Array.from({length: 11}, (_, i) => {
              const x = rnd(i, 21) * 1920, y = rnd(i, 22) * 820 + 20, r = 10 + rnd(i, 23) * 22;
              if (Math.hypot(x - cx, y - cy) < apron + 40) return null;
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={r} fill="#5E3B2B" />
                  <circle cx={x} cy={y} r={r} fill="none" stroke="url(#jz-wall)" strokeWidth={r * 0.32} />
                </g>
              );
            })}
            {/* outer apron, rim and inner wall */}
            <circle cx={cx} cy={cy} r={(crest + apron) / 2} fill="none" stroke="url(#jz-apron)" strokeWidth={apron - crest} opacity={0.85} />
            <circle cx={cx} cy={cy} r={floor} fill="url(#jz-floor)" />
            <circle cx={cx} cy={cy} r={(floor + crest) / 2} fill="none" stroke="url(#jz-wall)" strokeWidth={crest - floor + 2} />
            <circle cx={cx} cy={cy} r={crest} fill="none" stroke="#E3BC97" strokeWidth={2.5} opacity={0.6} />
            {/* inflow valley (west) and outflow channel (east) */}
            <path d={jzInlet} fill="none" stroke="#3B2219" strokeWidth={34} strokeLinecap="round" />
            <path d={jzInlet} fill="none" stroke="#6A4432" strokeWidth={18} strokeLinecap="round" />
            <path d={jzInlet} fill="none" stroke="#B88B68" strokeWidth={2} opacity={0.55} transform="translate(5 14)" />
            <path d={jzOutlet} fill="none" stroke="#3B2219" strokeWidth={28} strokeLinecap="round" />
            <path d={jzOutlet} fill="none" stroke="#654030" strokeWidth={14} strokeLinecap="round" />
            {/* reconstructed lake */}
            {lake > 0 ? (
              <g clipPath="url(#jz-floorclip)" opacity={lake}>
                <circle cx={cx} cy={cy} r={floor + 4} fill="#2F97D8" opacity={0.58} />
                <circle cx={cx} cy={cy} r={floor + 2} fill="none" stroke="#9FDCFF" strokeWidth={5} opacity={0.7} />
              </g>
            ) : null}
            {/* delta fan */}
            <g clipPath="url(#jz-floorclip)">
              <path d={jzFanD} fill="#3A2218" opacity={0.55} transform="translate(7 9)" />
              <path d={jzFanD} fill="url(#jz-fan)" />
              {jzFront.filter((_, i) => i % 5 === 2).map((p, i) => (
                <path key={i} d={`M ${jzApex.x + 8} ${jzApex.y} Q ${lerp(jzApex.x, p.x, 0.5) + 6 * Math.sin(i * 2.1)} ${lerp(jzApex.y, p.y, 0.5) + 12 * Math.cos(i * 1.3)} ${lerp(jzApex.x, p.x, 0.94)} ${lerp(jzApex.y, p.y, 0.94)}`} fill="none" stroke="#D9B590" strokeWidth={2.5} opacity={0.6} />
              ))}
            </g>
            <rect x={-60} y={-60} width={2040} height={1200} fill="url(#jz-vig)" />
            {/* outline of the fan, traced once */}
            {trace > 0 ? <path d={jzFanD} fill="none" stroke="#FFF4E2" strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - trace} /> : null}
            <Callout x={jzFront[8].x - 2} y={jzFront[8].y} tx={650} ty={252} text="扇形の堆積地形（デルタ）" p={prog(f, tD + 30, 24)} anchor="end" size={40} />
            <T x={cx + 14} y={cy + 196} size={40} anchor="middle" opacity={lake > 0.5 ? clamp(lake * 2 - 1) : 0}>復元イメージ：かつての湖</T>
          </Stage>
          <Plate name="ジェゼロ・クレーター" note="2021年2月 探査車パーサヴィアランスが着陸" opacity={fadeIn(f, tJ + 6, 10)} />
          <Tag text="模式図（ジェゼロ・クレーターの地形をもとに作図）" opacity={fadeIn(f, tJ + 6, 10)} />
          <Question text="水は どこへ？" pos="tl" size={88} opacity={fadeIn(f, cue('where', tN + 130), 10)} />
        </Fill>
      ) : null}
    </Fill>
  );
};

// ---------- s29 ----------
const MW = {cx: 400, cy: 430, R: 260, px: 800, py: 130, pw: 540, ph: 290, bx: 800, bw: 1000, by: 562, bh: 60};
const mwGrains = (() => {
  const nx = 7, ny = 4, {px, py, pw, ph} = MW;
  const v = (i: number, j: number) => ({
    x: px + (i / nx) * pw + (i === 0 || i === nx ? 0 : (rnd(i * 13 + j, 31) - 0.5) * 44),
    y: py + (j / ny) * ph + (j === 0 || j === ny ? 0 : (rnd(i * 13 + j, 32) - 0.5) * 40),
  });
  const tones = ['#6B4636', '#7D5541', '#5C3D33', '#8A634C', '#52393A', '#74503A'];
  const cells: {d: string; fill: string; cx: number; cy: number}[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const q = [v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)];
    cells.push({d: `M ${q.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')} Z`, fill: tones[Math.floor(rnd(i + j * 7, 33) * tones.length)], cx: (q[0].x + q[1].x + q[2].x + q[3].x) / 4, cy: (q[0].y + q[1].y + q[2].y + q[3].y) / 4});
  }
  return cells;
})();
const mwMarked = [1, 3, 5, 7, 9, 11, 13, 15, 16, 18, 20, 22, 24, 26];
const mwLoop = bezierPath([
  [{x: 1098, y: 309}, {x: 1055, y: 335}, {x: 1000, y: 340}, {x: 988, y: 295}],
  [{x: 988, y: 295}, {x: 980, y: 250}, {x: 1015, y: 215}, {x: 1044, y: 178}],
  [{x: 1044, y: 178}, {x: 1058, y: 160}, {x: 1072, y: 142}, {x: 1086, y: 124}],
]);

const MarsWater: React.FC = () => {
  const {f, cue} = useShot();
  const {cx, cy, R, px, py, pw, ph, bx, bw, by, bh} = MW;
  const tC = cue('crust', 289), tB = cue('bound', 465), tR = cue('range', 649), tBand = cue('band', 745), tW = cue('wide', 871), tI = cue('ice', 989), tE = cue('earth', 1108);
  const halo = lerp(1, 0.5, ramp(f, 150, 280));
  const pPanel = prog(f, tC, 24) * (1 - ramp(f, tE, tE + 12));
  const pEarth = ramp(f, tE + 6, tE + 18);
  const pRange = fadeIn(f, tR, 12);
  const band = prog(f, tBand + 6, 90);
  const x30 = bx + bw * 0.3, x99 = bx + bw * 0.99;
  const xBand = lerp(x30, x99, band);
  const pWide = prog(f, tW, 20);
  const pIce = prog(f, tI, 20);
  const esc = [-118, -84, -52, -22, 8, 36];
  const zb = polar(cx, cy, R * 0.8, 62);
  return (
    <Fill>
      <Stars />
      {/* thin atmosphere */}
      <div style={{position: 'absolute', left: cx - R - 40, top: cy - R - 40, width: 2 * R + 80, height: 2 * R + 80, borderRadius: '50%', opacity: halo, background: `radial-gradient(circle, rgba(255,190,150,0) ${(R / (R + 40)) * 70 - 1}%, rgba(255,196,160,0.42) ${(R / (R + 40)) * 70}%, rgba(255,196,160,0) 70%)`}} />
      <Globe src="globe_mars.png" cx={cx} cy={cy} R={R} />
      <Stage>
        <defs>
          <pattern id="mw-hatch" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={7} height={16} fill={C.bound} />
          </pattern>
          <linearGradient id="mw-fade" gradientUnits="userSpaceOnUse" x1={x30} y1={0} x2={x99} y2={0}>
            <stop offset="0" stopColor={C.bound} stopOpacity={0.12} />
            <stop offset="0.5" stopColor={C.bound} stopOpacity={0.5} />
            <stop offset="1" stopColor={C.bound} stopOpacity={0.12} />
          </linearGradient>
          <clipPath id="mw-band"><rect x={x30} y={by} width={Math.max(0, xBand - x30)} height={bh} /></clipPath>
          <clipPath id="mw-panel"><rect x={px} y={py} width={pw} height={ph} rx={10} /></clipPath>
          <radialGradient id="mw-ice" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.95} />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* gas escaping to space: neutral white dots */}
        {esc.map((a, i) => Array.from({length: 4}, (_, k) => {
          const u = ((f / 200 + k / 4 + rnd(i, 41)) % 1 + 1) % 1;
          const p = polar(cx, cy, R + 16 + u * 170, a + u * 10);
          const o = clamp(Math.sin(Math.PI * u) * 1.6) * fadeIn(f, 0, 14);
          return <circle key={`${i}-${k}`} cx={p.x} cy={p.y} r={4.5 - u * 1.5} fill="#FFFFFF" opacity={o * 0.9} />;
        }))}
        <T x={cx} y={772} size={42} anchor="middle" opacity={fadeIn(f, 8, 10)}>宇宙へ逃げた水</T>

        {/* polar ice */}
        {pIce > 0 ? (
          <g>
            <ellipse cx={cx + 2} cy={cy - R + 16} rx={92} ry={30} fill="url(#mw-ice)" opacity={pIce} />
            <Callout x={cx + 34} y={cy - R + 12} tx={500} ty={88} text="極地・地下の氷" p={pIce} size={40} />
          </g>
        ) : null}

        {/* crust cut-out */}
        {pPanel > 0 ? (
          <g opacity={pPanel}>
            <rect x={zb.x - 18} y={zb.y - 18} width={36} height={36} fill="none" stroke={C.text} strokeWidth={3} />
            <line x1={zb.x + 18} y1={zb.y - 18} x2={px} y2={py} stroke={C.text} strokeWidth={2} opacity={0.5} />
            <line x1={zb.x + 18} y1={zb.y + 18} x2={px} y2={py + ph} stroke={C.text} strokeWidth={2} opacity={0.5} />
            <g clipPath="url(#mw-panel)">
              {mwGrains.map((g, i) => <path key={i} d={g.d} fill={g.fill} stroke="#2A1B17" strokeWidth={3} />)}
              {mwMarked.map((ci, k) => {
                const g = mwGrains[ci];
                const o = fadeIn(f, tB + k * 9, 10);
                return o > 0 ? <BoundMark key={ci} x={g.cx} y={g.cy} s={13} opacity={o} rot={(rnd(ci, 44) - 0.5) * 30} /> : null;
              })}
            </g>
            <rect x={px} y={py} width={pw} height={ph} rx={10} fill="none" stroke={C.text} strokeWidth={3} />
            <T x={px + pw + 30} y={py + 60} size={36} weight={500} fill="#D5E2EE">2021年の研究</T>
            <g opacity={fadeIn(f, tB, 10)}>
              <BoundMark x={px + pw + 46} y={py + 142} s={13} />
              <T x={px + pw + 74} y={py + 156} size={40}>地殻の鉱物に</T>
              <T x={px + pw + 74} y={py + 212} size={40}>取り込まれた水</T>
            </g>
            <T x={px + 16} y={py + ph - 18} size={36} weight={500}>火星の地殻（模式図）</T>
          </g>
        ) : null}

        {/* Earth inset: the return path */}
        {pEarth > 0 ? (
          <g opacity={pEarth}>
            <T x={1180} y={222} size={52} weight={900}>地球</T>
            <T x={1180} y={296} size={42}>火山を通って</T>
            <T x={1180} y={354} size={42}>地表へ戻る経路</T>
          </g>
        ) : null}

        {/* range bar */}
        {pRange > 0 ? (
          <g opacity={pRange}>
            <T x={bx} y={by - 70} size={36} weight={500}>かつての水のうち 地殻に取り込まれた割合</T>
            <rect x={bx} y={by} width={bw} height={bh} fill="#121C28" stroke="#9FB2C4" strokeWidth={2} />
            <g clipPath="url(#mw-band)">
              <rect x={x30} y={by} width={x99 - x30} height={bh} fill="url(#mw-fade)" />
              <rect x={x30} y={by} width={x99 - x30} height={bh} fill="url(#mw-hatch)" opacity={0.6} />
            </g>
            {band > 0 ? (
              <g>
                <line x1={x30} y1={by - 8} x2={x30} y2={by + bh + 8} stroke={C.bound} strokeWidth={4} />
                <T x={x30} y={by - 20} size={46} weight={900} fill={C.bound} anchor="middle">30 %</T>
              </g>
            ) : null}
            {band > 0.97 ? (
              <g>
                <line x1={x99} y1={by - 8} x2={x99} y2={by + bh + 8} stroke={C.bound} strokeWidth={4} />
                <T x={x99 + 6} y={by - 20} size={46} weight={900} fill={C.bound} anchor="end">99 %</T>
              </g>
            ) : null}
            <T x={bx} y={by + bh + 46} size={36} weight={500} fill="#D5E2EE">0 %</T>
            <T x={bx + bw} y={by + bh + 46} size={36} weight={500} fill="#D5E2EE" anchor="end">100 %</T>
            <T x={bx + bw / 2} y={by + bh + 46} size={36} weight={500} fill="#D5E2EE" anchor="middle">モデル推定（Scheller ほか 2021）</T>
          </g>
        ) : null}
        {pWide > 0 ? (
          <g opacity={clamp(pWide * 2)}>
            {(() => {
              const mid = (x30 + x99) / 2, y = by + bh + 72, hw = ((x99 - x30) / 2) * pWide;
              return (
                <g stroke={C.text} strokeWidth={3} fill="none">
                  <path d={`M ${mid - hw} ${y - 10} L ${mid - hw} ${y} L ${mid + hw} ${y} L ${mid + hw} ${y - 10}`} />
                  <line x1={mid} y1={y} x2={mid} y2={y + 12} />
                </g>
              );
            })()}
            <T x={(x30 + x99) / 2} y={by + bh + 132} size={42} weight={900} anchor="middle" opacity={clamp(pWide * 2 - 1)}>幅が大きい＝まだ一つの説</T>
          </g>
        ) : null}
      </Stage>
      {pEarth > 0 ? <Globe src="globe_pacific.png" cx={960} cy={285} R={140} opacity={pEarth} /> : null}
      {/* the loop must sit above the inset globe: redraw it on a top stage */}
      {pEarth > 0 ? (
        <Stage>
          <g opacity={pEarth}>
            <polygon points="1022,196 1052,140 1082,196" fill="#7A675A" stroke="#1B1410" strokeWidth={2.5} transform="rotate(38 1052 190)" />
            <path d={mwLoop.d} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="9 8" opacity={0.9} />
            <polygon points="1097,110 1076,122 1090,134" fill={C.text} />
            {Array.from({length: 6}, (_, k) => {
              const u = ((f / 160 + k / 6) % 1 + 1) % 1;
              const p = mwLoop.at(u);
              const o = clamp(Math.sin(Math.PI * u) * 3);
              return u < 0.5 ? <BoundMark key={k} x={p.x} y={p.y} s={10} opacity={o} /> : <circle key={k} cx={p.x} cy={p.y} r={6} fill="#FFFFFF" opacity={o} />;
            })}
          </g>
        </Stage>
      ) : null}
      <Tag text="模式図" />
    </Fill>
  );
};

// ---------- s30 ----------
const RW = 520, RH = 156;
const reLoop = bezierPath([
  [{x: 120, y: 14}, {x: 120, y: 40}, {x: 118, y: 70}, {x: 130, y: 100}],
  [{x: 130, y: 100}, {x: 145, y: 132}, {x: 235, y: 136}, {x: 252, y: 100}],
  [{x: 252, y: 100}, {x: 262, y: 76}, {x: 262, y: 40}, {x: 262, y: 6}],
]);
const reSlab = bezierPath([
  [{x: 10, y: 50}, {x: 90, y: 50}, {x: 170, y: 50}, {x: 235, y: 52}],
  [{x: 235, y: 52}, {x: 320, y: 58}, {x: 400, y: 100}, {x: 480, y: 150}],
]);

const MiniPores: React.FC<{p: number}> = ({p}) => (
  <g>
    <defs>
      <linearGradient id="re-rock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4A5663" />
        <stop offset="1" stopColor="#1D242C" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={RW} height={30} fill={C.sea} />
    <rect x={0} y={30} width={RW} height={RH - 30} fill="url(#re-rock)" />
    {[[58, 7, 10], [92, 5, 8], [124, 3, 6]].map(([y, n, r], row) => Array.from({length: n}, (_, i) => {
      const x = 26 + (i + 0.5) * (220 / n) + (rnd(i, 50 + row) - 0.5) * 10;
      return (
        <g key={`${row}-${i}`}>
          <circle cx={x} cy={y} r={r} fill="#0B1A28" stroke="#6B7986" strokeWidth={1.5} />
          <ColdDot x={x} y={y} r={r * 0.62} opacity={clamp(p * 3 - row * 0.5)} />
        </g>
      );
    }))}
    {[308, 362, 416, 470].map((x, i) => {
      const len = (96 - i * 6) * clamp(p * 1.6 - 0.3);
      return <polygon key={x} points={`${x - 8},30 ${x + 8},30 ${x + 0.8},${30 + len} ${x - 0.8},${30 + len}`} fill={C.cold} opacity={0.95} />;
    })}
    <line x1={266} y1={38} x2={266} y2={RH - 8} stroke="#9FB2C4" strokeWidth={1.5} strokeDasharray="5 6" opacity={0.6} />
  </g>
);
const MiniRidge: React.FC<{p: number; f: number}> = ({p, f}) => (
  <g>
    <defs>
      <radialGradient id="re-heat" gradientUnits="userSpaceOnUse" cx={260} cy={RH + 10} r={150}>
        <stop offset="0" stopColor="#FFB45C" stopOpacity={0.95} />
        <stop offset="0.5" stopColor="#FF6A2B" stopOpacity={0.55} />
        <stop offset="1" stopColor="#FF6A2B" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={RW} height={60} fill={C.deep} />
    <polygon points={`0,54 190,48 240,36 260,30 280,36 330,48 ${RW},54 ${RW},${RH} 0,${RH}`} fill="url(#re-rock)" />
    <rect x={0} y={30} width={RW} height={RH - 30} fill="url(#re-heat)" />
    <path d={reLoop.d} fill="none" stroke={C.text} strokeWidth={2} strokeDasharray="6 7" opacity={0.45 * p} />
    <Stream path={reLoop} count={9} phase={f / 150} head={clamp(p * 1.4)} kind={(u) => (u < 0.55 ? 'cold' : 'hot')} r={6.5} />
  </g>
);
const MiniSlab: React.FC<{p: number; f: number}> = ({p, f}) => (
  <g>
    <rect x={0} y={0} width={RW} height={RH} fill="#3A2622" />
    <rect x={0} y={12} width={250} height={24} fill={C.sea} />
    {/* overriding plate */}
    <polygon points={`236,34 250,26 ${RW},26 ${RW},${RH} 500,${RH} 400,92 320,52`} fill="#55616E" />
    {/* sinking plate */}
    <path d={`M 0 34 L 235 34 C 320 40 410 86 500 ${RH} L 446 ${RH} C 380 112 310 76 235 70 L 0 68 Z`} fill="#2B333C" stroke="#6B7986" strokeWidth={1.5} />
    {/* volcano */}
    <polygon points="372,26 400,4 428,26" fill="#6B5A4E" stroke="#1B1410" strokeWidth={1.5} />
    {Array.from({length: 5}, (_, k) => {
      const u = ((f / 220 + k / 5) % 1 + 1) % 1;
      const q = reSlab.at(u);
      return <BoundMark key={k} x={q.x} y={q.y} s={7} opacity={clamp(Math.sin(Math.PI * u) * 3) * clamp(p * 2)} rot={(q.angle * 180) / Math.PI} />;
    })}
    {/* part of it returns through the volcano */}
    <g opacity={clamp(p * 2 - 0.8)}>
      <line x1={398} y1={96} x2={400} y2={30} stroke={C.text} strokeWidth={3} strokeDasharray="7 6" />
      <polygon points="400,14 391,32 409,32" fill={C.text} />
      <ellipse cx={398} cy={100} rx={10} ry={13} fill={C.hot} />
    </g>
  </g>
);

const ReturnEarth: React.FC = () => {
  const {f, cue, L} = useShot();
  const tT = cue('title', 52), tBut = cue('but', 139), tA = cue('a', 303), tB = cue('b', 460), tC = cue('c', 569), tAll = L(4);
  const mv = prog(f, tA - 4, 26);
  const gx = lerp(960, 390, mv), gy = lerp(620, 575, mv), gR = lerp(300, 225, mv) * (1 + 0.02 * ramp(f, 22, tA));
  const isRed = f < 22;
  const all = prog(f, tAll, 16);
  const rows: {t: number; y: number; lines: string[]}[] = [
    {t: tA + 16, y: 292, lines: ['すき間には限りがある', '深いほど閉じる']},
    {t: tB, y: 462, lines: ['海嶺：熱水になって戻る']},
    {t: tC, y: 632, lines: ['海溝：一部は火山から戻る']},
  ];
  const nextT = [tB, tC, 1e9];
  return (
    <Fill>
      <Stars />
      <Globe src={isRed ? 'globe_mars.png' : 'globe_pacific.png'} cx={gx} cy={gy} R={gR} />
      <Question text="海底に 通り道はある。" size={80} y={56} opacity={fadeIn(f, tT, 8)} />
      <Question text="でも 空の排水管はない。" size={80} y={156} opacity={fadeIn(f, tBut, 8)} />
      <Stage>
        <defs>
          {rows.map((r, i) => <clipPath key={i} id={`re-clip${i}`}><rect x={0} y={0} width={RW} height={RH} rx={8} /></clipPath>)}
        </defs>
        {/* one shared vertical axis */}
        <line x1={782} y1={292} x2={782} y2={lerp(292, 788, prog(f, tA + 10, 30))} stroke={C.text} strokeWidth={3} opacity={f >= tA + 10 ? 0.55 + 0.45 * all : 0} />
        {rows.map((r, i) => {
          const p = prog(f, r.t, 40);
          if (p <= 0) return null;
          const dim = lerp(1, 0.55, prog(f, nextT[i], 14));
          const o = clamp(p * 3) * lerp(dim, 1, all);
          return (
            <g key={i} opacity={o}>
              <circle cx={782} cy={r.y + RH / 2} r={8} fill={C.text} />
              <line x1={782} y1={r.y + RH / 2} x2={806} y2={r.y + RH / 2} stroke={C.text} strokeWidth={3} />
              <g transform={`translate(806 ${r.y})`}>
                <g clipPath={`url(#re-clip${i})`}>
                  {i === 0 ? <MiniPores p={p} /> : i === 1 ? <MiniRidge p={p} f={f} /> : <MiniSlab p={p} f={f} />}
                </g>
                <rect x={0} y={0} width={RW} height={RH} rx={8} fill="none" stroke={C.text} strokeWidth={lerp(2, 4, all)} opacity={lerp(0.5, 1, all)} />
              </g>
              {r.lines.map((s, k) => (
                <T key={k} x={1350} y={r.y + RH / 2 + 14 + (k - (r.lines.length - 1) / 2) * 54} size={40}>{s}</T>
              ))}
            </g>
          );
        })}
      </Stage>
      <Tag text="模式図" opacity={fadeIn(f, tA + 16, 10)} />
    </Fill>
  );
};

export const views: Record<string, React.FC> = {EarthQuestion, EarthToMars, EarthBall, InnerHeat, MarsJezero, MarsWater, ReturnEarth};
