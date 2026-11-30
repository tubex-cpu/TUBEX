// ヒト図鑑：研究と統計をもとにした架空の2人を、左右の二面対比で追うレイアウト。
// 映像の元データは episodes/<id>/script.json のみ（layout / chapter / left / right / bigNumber / source）。
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Character, EpisodeScript, Scene, SideState} from './types';
import {DiagramView, Timeline} from './HitoDiagrams';
import {ImageScene, PunchTelop, Subtitles} from './Overlays';
import {Illust} from './Illust';
import {HitoFigure} from './HitoFigure';

const font = '"Noto Sans JP", sans-serif';
const c = {
  bg1: '#0e1424',
  bg2: '#1b2540',
  ink: '#ffffff',
  sub: '#c8d0e6',
  gold: '#ffcf4a',
  red: '#b3262d',
  navy: '#1f3f8f',
  warm: '#3a2a1c',
  cool: '#17283f',
  neutralL: '#2a2f45',
  neutralR: '#22283c',
};
const stroke = (w: number, color = '#000') =>
  Array.from({length: 16}, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return `${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${color}`;
  }).join(',');

const FIG = {left: '#3d6fb5', right: '#7a5c9e'};

const sideBg = (ch: Character | undefined, side: 'left' | 'right') => {
  const tone = ch?.tone ?? 'neutral';
  if (tone === 'warm') return c.warm;
  if (tone === 'cool') return c.cool;
  return side === 'left' ? c.neutralL : c.neutralR;
};

// （旧）架空の人物のシンプルな図。2026-11-28 以降は HitoFigure を使う（顔は描き込まない＝特定の人に見せない）
const Person: React.FC<{build?: Character['build']; color: string; t: number; size?: number}> = ({build = 'adult', color, t, size = 420}) => {
  const bob = Math.sin(t / 18) * 4;
  const w = build === 'round' ? 150 : build === 'slim' ? 92 : build === 'child' ? 96 : 112;
  const h = build === 'child' ? 150 : 210;
  const head = build === 'child' ? 52 : 46;
  const top = build === 'child' ? 140 : 70;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400">
      <ellipse cx="200" cy="385" rx={w * 0.9} ry="10" fill="rgba(0,0,0,0.35)" />
      <g transform={`translate(0 ${bob})`}>
        <rect x={200 - w / 2} y={top + head * 2 - 6} width={w} height={h} rx={w / 2.2} fill={color} />
        <circle cx="200" cy={top + head} r={head} fill="#f1d9c4" />
        <path d={`M ${200 - head} ${top + head - 6} Q 200 ${top - head * 0.25} ${200 + head} ${top + head - 6} Q 200 ${top + 8} ${200 - head} ${top + head - 6}`} fill="#2b2622" />
      </g>
    </svg>
  );
};

const Chapter: React.FC<{text?: string}> = ({text}) =>
  text ? (
    <div style={{position: 'absolute', left: 60, top: 48, display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(0,0,0,0.45)', padding: '10px 26px 10px 18px', borderRadius: 999, border: `3px solid ${c.gold}`}}>
      <svg width="40" height="40" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="17" fill="none" stroke={c.gold} strokeWidth="4" />
        <path d="M20 9 V20 L28 25" stroke={c.gold} strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
      <span style={{fontSize: 44, fontWeight: 900, color: c.gold}}>{text}</span>
    </div>
  ) : null;

// 文字の表示優先順位（社長指示 2026-11-30）：強調テロップ → テロップ → 字幕。同時に出すのは一番上の1つだけ
const PunchActive = React.createContext(false);

const Label: React.FC<{text: string; color: string; size?: number}> = ({text, color, size = 46}) => (
  <div style={{background: color, color: '#fff', fontWeight: 900, fontSize: size, padding: '8px 28px', borderRadius: 10, border: '4px solid #fff', boxShadow: '0 6px 0 rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{text}</div>
);

// 文字幅の目安（全角=1、半角=0.58）。テロップは必ず1行（社長指示 2026-11-30）なので、はみ出す分だけ文字を小さくする
const units = (s: string) => Array.from(s).reduce((n, ch) => n + (ch.charCodeAt(0) < 0x2e80 ? 0.58 : 1), 0);
const fitSize = (s: string, maxW: number, size: number) => Math.min(size, Math.floor(maxW / Math.max(1, units(s))));
const oneLine = (s: string) => s.replace(/\s*\n\s*/g, '');

// *語* を金色で強調
const Rich: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/(\*[^*]+\*)/).map((part, i) =>
      part.startsWith('*') && part.endsWith('*') ? (
        <span key={i} style={{color: c.gold}}>{part.slice(1, -1)}</span>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

// 1行テロップ。beats があれば順番に切り替え、切り替わるたびにポンと出る
const Telop: React.FC<{scene: Scene; t: number; dur: number; size: number; maxW: number; align?: 'center' | 'left'}> = ({scene, t, dur, size, maxW, align = 'center'}) => {
  const {fps} = useVideoConfig();
  const punchOn = React.useContext(PunchActive);
  const strip = (x: string) => oneLine(x).replace(/[*？?！!、。\s]/g, '');
  const punchTexts = (scene.punch ?? []).map((p) => strip(p.text));
  const all = (scene.beats && scene.beats.length ? scene.beats : [scene.headline]).map(oneLine);
  // 強調テロップと同じ内容のテロップは出さない（重複を避ける）
  const kept = all.filter((l) => !punchTexts.includes(strip(l)));
  const lines = kept.length ? kept : all;
  const seg = dur / lines.length;
  const i = Math.min(lines.length - 1, Math.floor(t / seg));
  const local = t - i * seg;
  const pop = spring({frame: local - 4, fps, config: {damping: 11, mass: 0.7}});
  const plain = lines[i].replace(/\*/g, '');
  const fs = fitSize(plain, maxW, size);
  if (punchOn) return null;
  return (
    <div style={{fontWeight: 900, fontSize: fs, lineHeight: 1.2, whiteSpace: 'nowrap', textAlign: align, color: c.ink, textShadow: stroke(Math.max(3, fs / 14)), opacity: Math.min(1, pop * 1.5), transform: `scale(${0.85 + 0.15 * pop})`, transformOrigin: align === 'center' ? 'center' : 'left center'}}>
      <Rich text={lines[i]} />
    </div>
  );
};

// 数字はカウントアップ（例：「約7割」「1.20倍」「16万3,345人」）
const CountUp: React.FC<{text: string; t: number}> = ({text, t}) => {
  const m = text.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!m) return <>{text}</>;
  const raw = m[2].replace(/,/g, '');
  const target = parseFloat(raw);
  const dec = raw.includes('.') ? raw.split('.')[1].length : 0;
  const p = interpolate(t, [8, 38], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const v = (target * p).toFixed(dec);
  const withComma = m[2].includes(',') ? Number(v).toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : v;
  return (
    <>
      {m[1]}
      {withComma}
      {m[3]}
    </>
  );
};

// 人物のまわりの演出
const Fx: React.FC<{fx?: SideState['fx']; t: number}> = ({fx, t}) => {
  if (!fx) return null;
  if (fx === 'shout')
    return (
      <svg width="420" height="300" viewBox="0 0 420 300" style={{position: 'absolute', top: -40, left: '50%', transform: `translateX(-50%) scale(${1 + 0.06 * Math.sin(t / 2)})`}}>
        {Array.from({length: 9}, (_, i) => {
          const a = (-150 + i * 15) * (Math.PI / 180);
          return <path key={i} d={`M ${210 + Math.cos(a) * 110} ${170 + Math.sin(a) * 110} L ${210 + Math.cos(a) * 175} ${170 + Math.sin(a) * 175}`} stroke="#ff5a5a" strokeWidth="10" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t / 3 + i)} />;
        })}
      </svg>
    );
  if (fx === 'gloom')
    return (
      <div style={{position: 'absolute', inset: -60, pointerEvents: 'none'}}>
        {Array.from({length: 14}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: `${(i * 7.3) % 100}%`, top: `${((t * 3 + i * 41) % 120) - 10}%`, width: 4, height: 46, borderRadius: 2, background: 'rgba(140,170,255,0.55)'}} />
        ))}
      </div>
    );
  if (fx === 'sparkle' || fx === 'heart')
    return (
      <div style={{position: 'absolute', inset: -40, pointerEvents: 'none'}}>
        {Array.from({length: 8}, (_, i) => {
          const life = (t + i * 11) % 60;
          return (
            <div key={i} style={{position: 'absolute', left: `${10 + ((i * 23) % 80)}%`, top: `${60 - life}%`, fontSize: 44, opacity: interpolate(life, [0, 10, 50, 60], [0, 1, 1, 0]), color: fx === 'heart' ? '#ff7aa2' : c.gold}}>
              {fx === 'heart' ? '♥' : '✦'}
            </div>
          );
        })}
      </div>
    );
  if (fx === 'sweat')
    return <div style={{position: 'absolute', top: 40 + (t % 30), right: 40, width: 22, height: 32, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: '#8fd0ff', opacity: interpolate(t % 30, [0, 5, 25, 30], [0, 1, 1, 0])}} />;
  return null;
};

const Bubble: React.FC<{text: string; t: number; side: 'left' | 'right'}> = ({text, t, side}) => {
  const {fps} = useVideoConfig();
  const pop = spring({frame: t - 10, fps, config: {damping: 10, mass: 0.6}});
  const fs = fitSize(text, 780, 46);
  return (
    <div style={{position: 'absolute', top: 250, left: '50%', marginLeft: side === 'left' ? -40 : 40, transform: `translateX(-50%) scale(${pop})`, transformOrigin: 'bottom center', zIndex: 5, background: '#fff', color: '#111', fontWeight: 900, fontSize: fs, padding: '14px 28px', borderRadius: 26, whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,0.45)'}}>
      {text}
      <div style={{position: 'absolute', bottom: -22, left: '50%', marginLeft: -18, width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderTop: '24px solid #fff'}} />
    </div>
  );
};

const Duo: React.FC<{scene: Scene; chars: EpisodeScript['characters']; t: number; dur: number; enter: number; textIn: number}> = ({scene, chars, t, dur, enter, textIn}) => {
  const sides = (['left', 'right'] as const).map((side) => {
    const ch = chars?.[side];
    const st = scene[side];
    const slide = (1 - enter) * (side === 'left' ? -260 : 260);
    const shake = st?.fx === 'shout' ? Math.sin(t / 1.6) * 5 : 0;
    return (
      <div key={side} style={{flex: 1, position: 'relative', background: sideBg(ch, side), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 150, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, background: st?.fx === 'gloom' ? 'radial-gradient(circle at 50% 40%, rgba(120,150,255,0.10), rgba(0,0,0,0.5) 70%)' : 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.16), rgba(0,0,0,0.25) 70%)'}} />
        {st?.bubble ? <Bubble text={st.bubble} t={t} side={side} /> : null}
        <div style={{position: 'relative', marginTop: 40}}>
          <Label text={ch?.label ?? ''} color={side === 'left' ? c.red : c.navy} />
        </div>
        <div style={{position: 'relative', marginTop: st?.bubble ? 140 : 0, transform: `translateX(${slide + shake}px) scale(${0.85 + 0.15 * enter})`}}>
          <Fx fx={st?.fx} t={t} />
          <HitoFigure ch={ch} main={FIG[side]} face={st?.face} t={t + (side === 'left' ? 0 : 9)} size={st?.bubble ? 380 : 440} />
        </div>
        <div style={{position: 'relative', fontSize: 40, fontWeight: 900, color: c.ink, textShadow: stroke(3)}}>{ch?.name}</div>
        {st?.caption ? (
          <div style={{position: 'relative', marginTop: 8, fontSize: 36, fontWeight: 700, color: c.sub, background: 'rgba(0,0,0,0.45)', padding: '6px 20px', borderRadius: 8, opacity: textIn, whiteSpace: 'nowrap'}}>{st.caption}</div>
        ) : null}
      </div>
    );
  });
  return (
    <AbsoluteFill>
      <div style={{display: 'flex', width: '100%', height: '100%'}}>
        {sides[0]}
        <div style={{width: 10, background: '#fff', boxShadow: '0 0 30px rgba(255,255,255,0.6)'}} />
        {sides[1]}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: 'linear-gradient(transparent, rgba(0,0,0,0.75))'}} />
    </AbsoluteFill>
  );
};

// チャンネルの案内役キャラ（社長提供の画像 public/hito/mascot.png）。画面の下端から上半身をのぞかせる。
const Mascot: React.FC<{t: number; height: number; right?: number; left?: number; enter: number}> = ({t, height, right, left, enter}) => {
  const bob = Math.sin(t / 22) * 6;
  const tilt = Math.sin(t / 37) * 2;
  return (
    <div style={{position: 'absolute', bottom: -height * 0.06, right, left, height, transform: `translateY(${(1 - enter) * height * 0.6 + bob}px) rotate(${tilt}deg)`, transformOrigin: 'bottom center', filter: 'drop-shadow(0 0 40px rgba(170,190,255,0.25))'}}>
      <Img src={staticFile('hito/mascot.png')} style={{height: '100%'}} />
    </div>
  );
};

const KidsPair: React.FC<{chars: NonNullable<EpisodeScript['characters']>; t: number; enter: number}> = ({chars, t, enter}) => (
  <div style={{display: 'flex', gap: 10, opacity: 0.95 * enter}}>
    {(['left', 'right'] as const).map((side) => (
      <div key={side} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{fontSize: 30, fontWeight: 900, color: '#fff', background: side === 'left' ? c.red : c.navy, padding: '4px 16px', borderRadius: 8, whiteSpace: 'nowrap'}}>{chars[side].label}</div>
        <HitoFigure ch={chars[side]} main={FIG[side]} t={t + (side === 'left' ? 0 : 9)} size={300} />
        <div style={{fontSize: 30, fontWeight: 900, textShadow: stroke(3)}}>{chars[side].name}</div>
      </div>
    ))}
  </div>
);

const Fact: React.FC<{scene: Scene; chars: EpisodeScript['characters']; t: number; dur: number; enter: number; numberPop: number}> = ({scene, chars, t, dur, enter, numberPop}) => {
  const {fps} = useVideoConfig();
  const hasDiagram = Boolean(scene.diagram);
  const leftW = hasDiagram ? 900 : 1150;
  return (
    <AbsoluteFill style={{padding: '150px 90px 90px 120px'}}>
      {!hasDiagram ? <Mascot t={t} height={330} right={60} enter={enter} /> : null}
      <div style={{position: 'absolute', right: hasDiagram ? 70 : 330, top: hasDiagram ? 150 : 300, bottom: hasDiagram ? 90 : undefined, width: hasDiagram ? 860 : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: enter, transform: `translateX(${(1 - enter) * 200}px)`}}>
        {scene.diagram ? <DiagramView d={scene.diagram} t={t} fps={fps} /> : chars ? <KidsPair chars={chars} t={t} enter={enter} /> : null}
      </div>
      <div style={{alignSelf: 'flex-start', background: c.gold, color: c.bg1, fontWeight: 900, fontSize: 38, padding: '8px 26px', borderRadius: 999, transform: `translateX(${(1 - enter) * -200}px)`, display: 'inline-block', whiteSpace: 'nowrap'}}>{scene.kicker}</div>
      <div style={{position: 'absolute', left: 120, top: 260, bottom: 120, width: leftW, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26}}>
        {scene.bigNumber ? (
          <div style={{fontWeight: 900, fontSize: fitSize(scene.bigNumber, leftW, 180), color: c.gold, lineHeight: 1.05, textShadow: stroke(6), transform: `scale(${numberPop})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>
            <CountUp text={scene.bigNumber} t={t} />
          </div>
        ) : null}
        <Telop scene={scene} t={t} dur={dur} size={scene.bigNumber ? 70 : 84} maxW={leftW} align="left" />
      </div>
    </AbsoluteFill>
  );
};

const TitleCard: React.FC<{scene: Scene; chars: EpisodeScript['characters']; t: number; dur: number; enter: number}> = ({scene, chars, t, dur, enter}) => (
  <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{display: 'flex', gap: 220, alignItems: 'flex-end'}}>
      {(['left', 'right'] as const).map((side) => (
        <div key={side} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `translateX(${(1 - enter) * (side === 'left' ? -400 : 400)}px)`}}>
          <Label text={chars?.[side].label ?? ''} color={side === 'left' ? c.red : c.navy} />
          <HitoFigure ch={chars?.[side]} main={FIG[side]} face={scene[side]?.face} t={t + (side === 'left' ? 0 : 9)} size={400} />
          <div style={{fontSize: 40, fontWeight: 900, textShadow: stroke(3)}}>{chars?.[side].name}</div>
        </div>
      ))}
    </div>
    <div style={{marginTop: 30, padding: '0 80px'}}>
      <Telop scene={scene} t={t} dur={dur} size={80} maxW={1760} />
    </div>
  </AbsoluteFill>
);

const Plain: React.FC<{scene: Scene; t: number; dur: number; enter: number}> = ({scene, t, dur, enter}) => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '120px 560px 120px 100px'}}>
      <Mascot t={t} height={640} right={40} enter={enter} />
      <div style={{background: c.gold, color: c.bg1, fontWeight: 900, fontSize: 38, padding: '8px 26px', borderRadius: 999, marginBottom: 36, whiteSpace: 'nowrap'}}>{scene.kicker}</div>
      {scene.diagram ? <div style={{marginBottom: 30}}><DiagramView d={scene.diagram} t={t} fps={fps} /></div> : null}
      <Telop scene={scene} t={t} dur={dur} size={86} maxW={1240} />
      {scene.credit ? <div style={{position: 'absolute', top: 60, right: 60, fontSize: 22, color: c.sub, opacity: 0.8}}>{scene.credit}</div> : null}
    </AbsoluteFill>
  );
};

// 章（年齢）が変わる最初の場面で、年齢のものさしが進む演出を1.6秒だけ重ねる
const AgeCard: React.FC<{ages: number[]; current: number; t: number}> = ({ages, current, t}) => {
  const o = interpolate(t, [0, 6, 42, 52], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{background: `rgba(8,12,26,${0.82 * o})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 50, opacity: o}}>
      <div style={{fontSize: 170, fontWeight: 900, color: c.gold, textShadow: stroke(6), transform: `scale(${interpolate(t, [0, 14], [1.4, 1], {extrapolateRight: 'clamp'})})`}}>{current}歳</div>
      <Timeline ages={ages} current={current} t={t} />
    </AbsoluteFill>
  );
};

const HitoScene: React.FC<{scene: Scene; chars: EpisodeScript['characters']; durationInFrames: number; ages: number[]; chapterStart: boolean}> = ({scene, chars, durationInFrames, ages, chapterStart}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14}});
  const numberPop = spring({frame: frame - 10, fps, config: {damping: 9, mass: 0.8}});
  const textIn = interpolate(frame, [6, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const fade = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fadeIn = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.05]);
  const layout = scene.layout ?? 'fact';
  const age = scene.chapter?.match(/^(\d+)歳$/);
  // 年齢の演出が出ている間は本体の動きを止めておき、明けてから始める
  const delay = chapterStart && age ? 44 : 0;
  const t = Math.max(0, frame - delay);
  const enter2 = delay ? spring({frame: t, fps, config: {damping: 14}}) : enter;
  const dur = durationInFrames - delay;
  const punchOn = (scene.punch ?? []).some((it) => {
    const at = Math.round((it.at ?? 0.08) * dur);
    return t >= at && t <= at + Math.round((it.dur ?? 3.2) * fps);
  });
  // テロップがある画面（タイトル・数字・まとめ）では字幕を出さない
  const illustEnd = scene.illust ? Math.round((scene.illust.until ?? 0.45) * durationInFrames) : 0;
  const illustOn = frame < illustEnd;
  const illustFade = scene.illust ? interpolate(frame, [illustEnd - 10, illustEnd], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const hasTelop = !illustOn && (layout === 'title' || layout === 'fact' || layout === 'summary' || layout === 'outro');
  return (
    <PunchActive.Provider value={punchOn}>
    <AbsoluteFill style={{opacity: Math.min(fade, fadeIn), fontFamily: font, color: c.ink}}>
      <AbsoluteFill style={{transform: `scale(${zoom}) translateX(${(1 - fadeIn) * 60}px)`}}>
        {layout === 'duo' ? <Duo scene={scene} chars={chars} t={t} dur={dur} enter={enter2} textIn={delay ? interpolate(t, [6, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : textIn} /> : null}
        {layout === 'fact' ? <Fact scene={scene} chars={chars} t={t} dur={dur} enter={enter2} numberPop={delay ? spring({frame: t - 10, fps, config: {damping: 9, mass: 0.8}}) : numberPop} /> : null}
        {layout === 'title' ? <TitleCard scene={scene} chars={chars} t={t} dur={dur} enter={enter2} /> : null}
        {layout === 'summary' || layout === 'outro' ? <Plain scene={scene} t={t} dur={dur} enter={enter2} /> : null}
        {layout === 'image' && scene.image ? <ImageScene image={scene.image} t={frame} dur={durationInFrames} /> : null}
      </AbsoluteFill>
      {scene.illust && illustFade > 0 ? (
        <AbsoluteFill style={{opacity: illustFade}}>
          <Illust kind={scene.illust.kind} t={frame} dur={illustEnd} />
        </AbsoluteFill>
      ) : null}
      {scene.punch ? <PunchTelop items={scene.punch} t={t} dur={dur} /> : null}
      {punchOn || hasTelop ? null : (
        <Subtitles narration={scene.narration} t={frame} start={Math.round(0.4 * fps)} voice={Math.round((scene.voiceSeconds ?? Math.max(1, scene.seconds - 1.4)) * fps)} />
      )}
      <Chapter text={scene.chapter} />
      {chapterStart && age ? <AgeCard ages={ages} current={Number(age[1])} t={frame} /> : null}
    </AbsoluteFill>
    </PunchActive.Provider>
  );
};

const NARRATION_LEAD_IN = 0.4; // keep in sync with LEAD_IN in scripts/make_audio.py

export const HitoEpisode: React.FC<EpisodeScript> = (props) => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const total = props.scenes.reduce((s, sc) => s + Math.round(sc.seconds * fps), 0);
  let from = 0;
  const ages = Array.from(new Set(props.scenes.map((sc) => sc.chapter?.match(/^(\d+)歳$/)?.[1]).filter(Boolean).map(Number)));
  let prevChapter: string | undefined;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, ${c.bg2}, ${c.bg1} 75%)`}}>
      {props.scenes.map((scene) => {
        const d = Math.round(scene.seconds * fps);
        const chapterStart = scene.chapter !== prevChapter;
        prevChapter = scene.chapter;
        const seq = (
          <Sequence key={scene.id} from={from} durationInFrames={d} name={scene.id}>
            <HitoScene scene={scene} chars={props.characters} durationInFrames={d} ages={ages} chapterStart={chapterStart} />
            {scene.audio ? (
              <Sequence from={Math.round(NARRATION_LEAD_IN * fps)} name={`${scene.id}-voice`}>
                <Audio src={staticFile(scene.audio)} />
              </Sequence>
            ) : null}
          </Sequence>
        );
        from += d;
        return seq;
      })}
      {props.bgm ? <Audio src={staticFile(props.bgm)} volume={0.12} /> : null}
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${(frame / Math.max(1, total)) * 100}%`, background: c.gold}} />
    </AbsoluteFill>
  );
};
