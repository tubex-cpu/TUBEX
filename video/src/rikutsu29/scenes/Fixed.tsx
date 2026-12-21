// 恋と欲の化学の固定演出（社長 2026-12-21「恋と科学のオープニングとエンディングの固定演出は必ず使って」）。
// 020（rikutsu20/Flat20.tsx の 'title'／'end'）・022（rikutsu22/Parts22.tsx）と同じ作り：
//   オープニング＝序章の最後の 7.5 秒、実験室の背景＋フラスコのキャラ＋「恋と欲の化学」＋題字が左から現れる
//   エンディング＝実験室の背景＋手を振るフラスコ＋「恋と欲の化学」「恋にも欲にも、理屈がある」＋高評価／チャンネル登録
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SANS, SERIF, cl, ramp, out3, useFonts} from '../../rikutsu10/Kit10';
import {KEY19, KEY19B, Flasky, win} from '../../rikutsu19/Kit19';
import {FLOOR, Lab19} from '../../rikutsu19/Scenes19';
import {useSec} from '../components/core';
import {CHAPTERS} from '../data';

const svg = (children: React.ReactNode) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
type P = {o: number};
const useT = (o: number) => useSec() + o;

// 題字（3行目は小さめの副題）
const ROWS: [string, boolean][] = [['40代・50代が', false], ['選ばれる体を作る科学', true], ['臭い・炎症・睡眠・食事・運動・毛髪', false]];

export const P10Title: React.FC<P> = ({o}) => {
  useFonts();
  const t = useT(o);
  const a = o + 0.3;
  const p = ramp(t, a + 0.1, a + 1.2);
  return (
    <AbsoluteFill>
      <Lab19 t={t} warm={0.45} dark={0.6} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(80,20,40,0.35), rgba(0,0,0,0.75))'}} />
      {svg(<Flasky t={t} x={170} y={FLOOR} s={0.8} id="ti29" amp={0} wave={0} o={ramp(t, a + 1.2, a + 2)} />)}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 18, opacity: ramp(t, a + 1.0, a + 1.8), marginBottom: 30}}>恋と欲の化学</div>
        {ROWS.map(([s, hot], i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: hot ? Math.min(128, Math.floor(1600 / s.length)) : i === 2 ? 46 : Math.min(76, Math.floor(1500 / s.length)), letterSpacing: i === 2 ? 6 : 10, lineHeight: 1.25, whiteSpace: 'nowrap', marginTop: i === 2 ? 14 : 0,
            clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`,
            ...(hot ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: i === 2 ? 'rgba(243,236,224,0.82)' : C.ink}),
            filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.8))'}}>{s}</div>
        ))}
        <div style={{marginTop: 26, height: 3, width: 900 * out3(p), background: `linear-gradient(90deg, rgba(0,0,0,0), ${C.goldHi}, rgba(0,0,0,0))`}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// エンディング：最終章の固定の締め（id 7901＝恋にも欲にも／7902＝高評価／7903＝チャンネル登録）の上に出す
export const EndFixed: React.FC<P> = ({o}) => {
  useFonts();
  const t = useT(o);
  const tl = CHAPTERS[CHAPTERS.length - 1].tl;
  const at = (id: string, d: number) => tl.lines.find((l) => l.id === id)?.start ?? o + d;
  const s1 = at('7902', 4), s2 = at('7903', 8);
  const p = ramp(t, o + 0.2, o + 1.0);
  const amp = win(t, o, s2 + 6) * (0.35 + 0.25 * Math.sin(t * 9));
  return (
    <AbsoluteFill>
      <Lab19 t={t} warm={0.4} dark={0.5} />
      {svg(<Flasky t={t} x={960} y={FLOOR} s={0.95} id="end29" amp={amp} gesture={win(t, s1, s2 + 2)} wave={1} />)}
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
        <div style={{fontFamily: SANS, fontSize: 36, color: C.goldHi, letterSpacing: 18, opacity: p}}>恋と欲の化学</div>
        <div style={{fontFamily: SERIF, fontSize: 84, letterSpacing: 8, marginTop: 18, color: C.ink, opacity: p, whiteSpace: 'nowrap'}}>恋にも欲にも、理屈がある</div>
        <div style={{display: 'flex', gap: 30, marginTop: 40}}>
          {['高評価', 'チャンネル登録'].map((s, i) => (
            <div key={s} style={{padding: '14px 34px', borderRadius: 40, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: '#1a1006', background: i === 1 ? KEY19B : C.goldHi, opacity: ramp(t, i ? s2 : s1, (i ? s2 : s1) + 0.4)}}>{s}</div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const FIXED_SCENES: Record<string, React.FC<P>> = {P10Title, EndFixed};
