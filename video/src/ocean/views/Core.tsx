// Core views: the ridge (short route), the subduction zone (long route) and the two-route summary.
import React from 'react';
import {ASSET, BoundMark, C, Callout, ColdDot, Fill, Legend, Question, Stage, T, clamp, easeInOut, fadeIn, lerp, prog, ramp, rnd, useShot} from '../kit';
import {Arrow, RidgeSection, SLAB_CAM, SlabSection, SvgTag, TwoPathsDiagram} from '../sections';

/** s00d: "実は、海水は今も地下に入っています" – close on the seafloor, blue dots cross it through cracks. */
const SeepIntro: React.FC = () => {
  const {f, cue, dur} = useShot();
  const go = cue('under', 40);
  const cracks = [330, 640, 905, 1210, 1540];
  const freeze = Math.min(f, dur - 24); // hold the last frames still
  return (
    <Fill color={C.deep}>
      <Stage>
        <defs>
          <linearGradient id="si-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F5E94" /><stop offset="1" stopColor={C.deep} /></linearGradient>
          <linearGradient id="si-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(8,12,18,0)" /><stop offset="1" stopColor="rgba(8,12,18,0.8)" /></linearGradient>
        </defs>
        <rect width={1920} height={470} fill="url(#si-sea)" />
        <image href={ASSET('tex_rock.jpg')} x={0} y={460} width={1920} height={1080} preserveAspectRatio="xMidYMid slice" />
        <rect x={0} y={460} width={1920} height={620} fill="url(#si-d)" />
        <path d="M 0 462 C 300 450 520 474 800 462 S 1400 452 1920 466" fill="none" stroke="#A9BACB" strokeWidth={5} />
        {cracks.map((x, i) => (
          <path key={i} d={`M ${x - 10} 460 L ${x - 2 + rnd(i, 1) * 10} ${560 + rnd(i, 2) * 40} L ${x + 8 - rnd(i, 3) * 30} ${660 + rnd(i, 4) * 70} L ${x + 4} ${780}`} fill="none" stroke="#07131F" strokeWidth={14 - i} strokeLinejoin="round" />
        ))}
        {cracks.map((x, i) =>
          [0, 1, 2, 3].map((k) => {
            const t = clamp((freeze - go - i * 2 - k * 5) / 26);
            if (t <= 0) return null;
            const y = lerp(380, 560 + k * 50 - i * 6, easeInOut(t));
            return <ColdDot key={`${i}-${k}`} x={x + (k % 2 ? 4 : -3)} y={y} r={11} />;
          }),
        )}
        <Callout x={905} y={610} tx={1040} ty={300} text="海水 → 海底の下へ" p={ramp(f, go + 14, go + 34)} size={52} color={C.cold} />
        <SvgTag text="模式図" />
      </Stage>
    </Fill>
  );
};

/** s05: where did the warm water come from? sea → inlet → heat → outlet, then "can it go deeper?" */
const RidgeFirst: React.FC = () => {
  const {f, cue, L} = useShot();
  const cIn = cue('in'), cHeat = cue('heat'), cOut = cue('out'), cDeep = cue('deeper');
  let p = 0.12;
  if (f >= cue('sea')) p = 0.2;
  if (f >= cIn) p = lerp(0.2, 0.45, prog(f, cIn, cHeat - cIn - 6));
  if (f >= cHeat) p = lerp(0.45, 0.65, prog(f, cHeat, cOut - cHeat - 6));
  if (f >= cOut) p = lerp(0.65, 1, prog(f, cOut, 70));
  return (
    <Fill color={C.deep}>
      <Stage>
        <RidgeSection progress={p} flow={f / 300} ventOnly={1} seaLabel={prog(f, cue('sea'), 14)} deeper={prog(f, cDeep, 24)} />
      </Stage>
      <Question text="この温かい水は どこから？" pos="tl" size={76} opacity={fadeIn(f, 6, 10) * (1 - fadeIn(f, L(1) - 12, 10))} y={60} />
    </Fill>
  );
};

/** s13: the ridge – plates separate, new crust, heat drives circulation. */
const RidgeSpread: React.FC = () => {
  const {f, cue, L} = useShot();
  const cRidge = cue('ridge'), cCold = cue('cold'), cRise = cue('rise'), cDraw = cue('draw'), cAlvin = cue('alvin');
  let p = 0.15;
  if (f >= cCold) p = lerp(0.2, 0.62, prog(f, cCold, cRise - cCold - 4));
  if (f >= cRise) p = lerp(0.62, 1, prog(f, cRise, 90));
  const intro = 1 - fadeIn(f, cRidge - 8, 10);
  return (
    <Fill color={C.deep}>
      <Stage>
        <RidgeSection
          progress={p} flow={f / 300} labels={f >= cCold} tag
          plates={prog(f, cue('apart'), 40) * (1 - 0.6 * prog(f, cCold, 30))}
          stripes={prog(f, cue('newcrust'), 30)} stripePhase={Math.max(0, f - cue('newcrust')) / 110}
          magmaLabel={prog(f, cue('magma'), 24)} recharge={prog(f, cDraw, 120)}
        />
        <Callout x={1290} y={262} tx={1090} ty={150} text="海嶺" p={ramp(f, cRidge, cRidge + 16) * (1 - fadeIn(f, cCold - 10, 10))} size={64} anchor="end" />
        {f >= cue('newcrust') && f < cCold ? <T x={1290} y={420} size={40} anchor="middle" opacity={prog(f, cue('newcrust') + 10, 16)}>新しい海底</T> : null}
        {f >= cRise ? <T x={1370} y={770} size={40} fill={C.hot} opacity={prog(f, cRise + 8, 16) * (1 - fadeIn(f, cAlvin - 8, 8))}>温まる → 軽くなる → 上昇</T> : null}
        {f >= cDraw ? <T x={960} y={980 - 240} size={46} weight={900} anchor="middle" opacity={prog(f, cDraw + 60, 20) * (1 - fadeIn(f, cAlvin - 8, 8))}> </T> : null}
        {f >= cAlvin ? (
          <g opacity={prog(f, cAlvin, 14)}>
            <circle cx={1290} cy={215} r={64} fill="none" stroke="#F7FAFC" strokeWidth={5} />
            <Callout x={1240} y={170} tx={1060} ty={96} text="1977年 アルビン号が見た出口" p={1} size={44} anchor="end" />
          </g>
        ) : null}
      </Stage>
      <Question text="釣り合いが崩れる場所は？" pos="tl" size={76} opacity={fadeIn(f, 4, 10) * intro} y={60} />
      {f >= cDraw ? <Question text="熱が 水を循環させる" pos="tl" size={70} y={60} opacity={prog(f, cDraw + 70, 16) * (1 - fadeIn(f, cAlvin - 8, 8))} /> : null}
      {f < L(1) ? null : null}
    </Fill>
  );
};

const slabShift = (f: number, start: number, speed = 0.55) => Math.max(0, f - start) * speed;

/** s15: until now water moved through still rock – but here the rock itself moves. */
const PivotPlate: React.FC = () => {
  const {f, cue} = useShot();
  const mv = cue('move', 120);
  const pan = prog(f, mv, 90);
  const cam = {x: lerp(-1560, SLAB_CAM.x, pan), y: SLAB_CAM.y, s: SLAB_CAM.s};
  return (
    <Fill color={C.deep}>
      <Stage>
        <SlabSection f={f} cam={cam} shift={slabShift(f, mv, 1.1)} w2={1} labels={false} />
        {pan < 0.5 ? <T x={960} y={170} size={54} weight={900} anchor="middle" opacity={(1 - pan * 2) * fadeIn(f, 8, 10)}>岩は動かず 水だけが通る</T> : null}
        {f >= mv ? <g opacity={prog(f, mv, 12)}><Arrow x1={500} y1={560} x2={500 + 260 * prog(f, mv, 40)} y2={560} w={12} /><T x={520} y={640} size={52} weight={900}>海底ごと 動く</T></g> : null}
      </Stage>
    </Fill>
  );
};

/** small inset: serpentinite sample (drawn) → lattice where free water becomes part of the crystal */
const SerpInset: React.FC<{f: number; show: number; pct: number; lattice: number}> = ({f, show, pct, lattice}) => {
  if (show <= 0) return null;
  const cx = 300, cy = 590, R = 195;
  return (
    <g opacity={show}>
      <defs>
        <clipPath id="serp-clip"><circle cx={cx} cy={cy} r={R} /></clipPath>
        <radialGradient id="serp-g" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#6FA27E" /><stop offset="0.6" stopColor="#2F6148" /><stop offset="1" stopColor="#173526" /></radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={R + 6} fill="#07131F" stroke="#D5E2EE" strokeWidth={4} />
      <g clipPath="url(#serp-clip)">
        <rect x={cx - R} y={cy - R} width={2 * R} height={2 * R} fill="url(#serp-g)" />
        {/* mottled serpentinite texture (drawn) */}
        {Array.from({length: 26}, (_, i) => (
          <path key={i} d={`M ${cx - R + rnd(i, 51) * 2 * R} ${cy - R + rnd(i, 52) * 2 * R} q ${40 + rnd(i, 53) * 60} ${-30 + rnd(i, 54) * 60} ${90 + rnd(i, 55) * 80} ${rnd(i, 56) * 50 - 25}`} fill="none" stroke={i % 3 ? '#9CCBA6' : '#10281C'} strokeWidth={3 + rnd(i, 57) * 7} opacity={0.35 * (1 - lattice * 0.8)} strokeLinecap="round" />
        ))}
        {/* crystal framework: bound water sits on lattice sites and never moves relative to it */}
        {lattice > 0 ? (
          <g opacity={lattice}>
            <rect x={cx - R} y={cy - R} width={2 * R} height={2 * R} fill="rgba(6,20,14,0.55)" />
            {Array.from({length: 7}, (_, r) => Array.from({length: 7}, (_, c) => {
              const x = cx - 180 + c * 60 + (r % 2) * 30, y = cy - 170 + r * 56;
              return (
                <g key={`${r}-${c}`}>
                  <polygon points={`${x},${y - 24} ${x + 26},${y + 18} ${x - 26},${y + 18}`} fill="none" stroke="#CFE8D8" strokeWidth={2.5} opacity={0.8} />
                  {(r + c) % 2 === 0 ? <BoundMark x={x} y={y + 4} s={8} /> : null}
                </g>
              );
            }))}
          </g>
        ) : null}
        {/* a free water dot enters and is converted into a bound mark */}
        {lattice > 0 && lattice < 1 ? <ColdDot x={lerp(cx - 230, cx - 120, lattice)} y={cy - 2} r={11} opacity={1 - lattice} /> : null}
      </g>
      <T x={cx} y={cy - R - 26} size={46} weight={900} anchor="middle">蛇紋岩</T>
      <T x={cx + R * 0.8} y={cy - R * 0.8} size={32} weight={500} fill="#D5E2EE">イラスト</T>
      {pct > 0 ? <T x={cx + R + 26} y={cy - 40} size={42} fill={C.bound} opacity={pct}>多いもので 重さの1割あまりが</T> : null}
      {pct > 0 ? <T x={cx + R + 26} y={cy + 14} size={42} fill={C.bound} opacity={pct}>水に由来する成分</T> : null}
      {lattice > 0.6 ? <T x={cx + R + 26} y={cy + 100} size={40} opacity={clamp((lattice - 0.6) * 3)}>結晶の骨組みの一部（液体ではない）</T> : null}
      {f < 0 ? null : null}
    </g>
  );
};

/** s17: three kinds of water ride down with the plate. */
const SlabWater: React.FC = () => {
  const {f, cue} = useShot();
  const cSerp = cue('serp'), cCarry = cue('carry');
  const inset = prog(f, cSerp, 14) * (1 - prog(f, cCarry - 6, 12));
  const moving = f < cSerp ? slabShift(f, 0, 0.5) : slabShift(cSerp, 0, 0.5) + slabShift(f, cCarry, 1.3);
  return (
    <Fill color={C.deep}>
      <Stage>
        <SlabSection f={f} shift={moving} w1={prog(f, cue('w1'), 16)} w2={prog(f, cue('w2'), 16)} w3={prog(f, cue('w3'), 20)} leftRight={1 - inset} plateLabel={1 - prog(f, cue('w1') - 10, 10)} />
        <g opacity={1 - inset}>
          {f >= cue('w1') ? <Callout x={587} y={408} tx={150} ty={580} text="① 堆積物のすき間の水" p={ramp(f, cue('w1'), cue('w1') + 18)} size={42} color={C.cold} /> : null}
          {f >= cue('w2') ? <Callout x={647} y={432} tx={150} ty={650} text="② 岩の割れ目の水" p={ramp(f, cue('w2'), cue('w2') + 18)} size={42} color={C.cold} /> : null}
          {f >= cue('w3') ? <Callout x={733} y={468} tx={150} ty={720} text="③ 鉱物に組み込まれた水" p={ramp(f, cue('w3'), cue('w3') + 18)} size={42} color={C.bound} /> : null}
        </g>
        <SerpInset f={f} show={inset} pct={prog(f, cue('pct'), 14)} lattice={prog(f, cue('lattice'), 50)} />
        {f >= cCarry ? <T x={1180} y={420} size={54} weight={900} fill={C.bound} opacity={prog(f, cCarry + 6, 14)}>岩が沈めば 水も沈む</T> : null}
      </Stage>
    </Fill>
  );
};

/** s20: deeper than thought – in what form? */
const DeepQuestion: React.FC = () => {
  const {f, cue, dur} = useShot();
  const cDrop = cue('drop', 90);
  const cam = {x: lerp(SLAB_CAM.x, 420, prog(f, 0, 110)), y: lerp(SLAB_CAM.y, 200, prog(f, 0, 110)), s: 0.8};
  const drop = fadeIn(f, cDrop + 40, 8) * (1 - fadeIn(f, cDrop + 86, 14));
  const stone = fadeIn(f, dur - 16, 8);
  return (
    <Fill color="#1a1114">
      <Stage>
        <SlabSection f={f} cam={cam} shift={slabShift(f, 0, 0.8)} w3={1} labels={false} tag="模式図・縮尺不同" hot={0.6} />
        <rect width={1920} height={1080} fill="rgba(3,6,12,0.45)" opacity={prog(f, 40, 60)} />
        <g opacity={drop} transform="translate(1180 470)">
          <path d="M 0 -78 C 44 -20 62 10 62 40 A 62 62 0 0 1 -62 40 C -62 10 -44 -20 0 -78 Z" fill={C.cold} opacity={0.85} stroke="#E9FAFF" strokeWidth={4} />
          <T x={0} y={62} size={84} weight={900} anchor="middle" fill="#062945">？</T>
          <T x={96} y={30} size={40} weight={500}>液体の水？</T>
        </g>
        {/* the next clue appears slightly before it is named */}
        <g opacity={stone} transform="translate(960 470)">
          <polygon points="-46,-18 -10,-52 38,-36 58,6 26,48 -30,44 -60,10" fill="#7A5A3C" stroke="#D9C4A4" strokeWidth={3} />
          <polygon points="-10,-52 6,-6 38,-36" fill="#A98B64" opacity={0.8} /><polygon points="6,-6 58,6 26,48" fill="#5C4129" opacity={0.8} />
        </g>
      </Stage>
      <Question text={'深い場所で\n水は どんな姿？'} pos="tl" size={84} opacity={fadeIn(f, cDrop, 10)} />
    </Fill>
  );
};

/** s24: dehydration → fluid into the wedge → partial melting. */
const SlabDehydrate: React.FC = () => {
  const {f, cue} = useShot();
  return (
    <Fill color={C.deep}>
      <Stage>
        <SlabSection f={f} shift={slabShift(f, 0, 0.55)} w3={1} hot={prog(f, cue('hot'), 40)} release={prog(f, cue('release'), 40)} deep={prog(f, cue('deep'), 20)} wedge={prog(f, cue('wedge'), 50)} melt={prog(f, cue('melt'), 60)} leftRight={1 - prog(f, cue('hot'), 20)} />
        <Legend x={70} y={640} items={['bound', 'cold']} opacity={prog(f, cue('release'), 16)} />
        {f >= cue('release') ? <T x={100} y={775} size={32} weight={500} fill="#D5E2EE" opacity={prog(f, cue('release'), 16)}>（丸＝放出された水）</T> : null}
      </Stage>
    </Fill>
  );
};

/** s25: magma → volcano (away from the trench) → gas → cloud → rain. */
const VolcanoGas: React.FC = () => {
  const {f, cue} = useShot();
  const cRain = cue('rain');
  const cam = {x: lerp(SLAB_CAM.x, SLAB_CAM.x - 60, prog(f, cue('gas'), 40)), y: lerp(SLAB_CAM.y, SLAB_CAM.y - 260, prog(f, cue('gas'), 40)), s: SLAB_CAM.s};
  return (
    <Fill color={C.deep}>
      <Stage>
        <SlabSection f={f} cam={cam} shift={slabShift(f, 0, 0.55) + 550} w3={1} hot={1} release={1} deep={1} wedge={1} melt={1}
          magma={prog(f, cue('magma'), 70)} offset={prog(f, cue('offset'), 20) * (1 - prog(f, cue('gas') - 10, 12))}
          gas={prog(f, cue('gas'), 20)} clear={prog(f, cue('clear'), 16)} white={prog(f, cue('white'), 40)} rain={prog(f, cRain, 150)} />
      </Stage>
    </Fill>
  );
};

/** s26: both routes on one sheet. */
const TwoPaths: React.FC = () => {
  const {f, cue} = useShot();
  return (
    <Fill color={C.deep}>
      <Stage>
        <TwoPathsDiagram f={f} short={prog(f, cue('short'), 120)} long={prog(f, cue('long'), 150)} back={prog(f, cue('back'), 150)} remain={prog(f, cue('remain'), 24)} balance={prog(f, cue('balance'), 16)} />
      </Stage>
    </Fill>
  );
};

export const views: Record<string, React.FC> = {SeepIntro, RidgeFirst, RidgeSpread, PivotPlate, SlabWater, DeepQuestion, SlabDehydrate, VolcanoGas, TwoPaths};
