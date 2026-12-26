// 恋と欲の化学の固定のオープニング（題字）とエンディング（社長 2026-12-21「オープニングとエンディングの固定演出は必ず使って」）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SANS, SERIF, ramp, out3, cl, useFonts} from '../../rikutsu10/Kit10';
import {KEY19, KEY19B, Flasky, win} from '../../rikutsu19/Kit19';
import {FLOOR, Lab19} from '../../rikutsu19/Scenes19';
import {P, TLS, useT} from '../core';

const svg = (c: React.ReactNode) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{c}</svg>;
const ROWS: [string, boolean][] = [['女性が2人きりの食事をOKする', false], ['本当の心理', true], ['様子見から「次も会いたい異性」に変わる逆転設計', false]];
const Title: React.FC<P> = ({o}) => {
  useFonts(); const t = useT(o), a = o + 0.3, p = ramp(t, a + 0.1, a + 1.2);
  return <AbsoluteFill>
    <Lab19 t={t} warm={0.45} dark={0.6} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(80,20,40,0.35), rgba(0,0,0,0.75))'}} />
    {svg(<Flasky t={t} x={170} y={FLOOR} s={0.8} id="ti28" amp={0} wave={0} o={ramp(t, a + 1.2, a + 2)} />)}
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 18, opacity: ramp(t, a + 1, a + 1.8), marginBottom: 30}}>恋と欲の化学</div>
      {ROWS.map(([s, hot], i) => <div key={i} style={{fontFamily: SERIF, fontSize: hot ? 170 : i === 2 ? 48 : 84, letterSpacing: i === 2 ? 4 : 10, lineHeight: 1.25, whiteSpace: 'nowrap', marginTop: i === 2 ? 18 : 0, clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`,
        ...(hot ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: i === 2 ? 'rgba(243,236,224,0.85)' : C.ink}), filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.8))'}}>{s}</div>)}
      <div style={{marginTop: 26, height: 3, width: 900 * out3(p), background: `linear-gradient(90deg, rgba(0,0,0,0), ${C.goldHi}, rgba(0,0,0,0))`}} />
    </AbsoluteFill>
  </AbsoluteFill>;
};
/** エンディング：終章の「少しでも参考になったと感じたら…」の行から最後まで */
const End: React.FC<P> = ({o}) => {
  useFonts(); const t = useT(o), ls = TLS[6].lines, l = ls.find((x) => x.text.includes('チャンネル登録で応援'))!, d = TLS[6].duration;
  const s1 = l.start + (l.end - l.start) * 0.42, s2 = l.start + (l.end - l.start) * 0.55, p = ramp(t, o + 0.2, o + 1);
  return <AbsoluteFill>
    <Lab19 t={t} warm={0.4} dark={0.5} />
    {svg(<Flasky t={t} x={960} y={FLOOR} s={0.95} id="end28" amp={win(t, o, d - 4) * (0.35 + 0.25 * Math.sin(t * 9))} gesture={win(t, s1, s2 + 2)} wave={1} />)}
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
      <div style={{fontFamily: SANS, fontSize: 36, color: C.goldHi, letterSpacing: 18, opacity: p}}>恋と欲の化学</div>
      <div style={{fontFamily: SERIF, fontSize: 84, letterSpacing: 8, marginTop: 18, color: C.ink, opacity: p, whiteSpace: 'nowrap'}}>恋にも欲にも、理屈がある</div>
      <div style={{display: 'flex', gap: 30, marginTop: 40}}>{['高評価', 'チャンネル登録'].map((s, i) => <div key={s} style={{padding: '14px 34px', borderRadius: 40, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: '#1a1006', background: i ? KEY19B : C.goldHi, opacity: ramp(t, i ? s2 : s1, (i ? s2 : s1) + 0.4)}}>{s}</div>)}</div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
export const FIXED = {Title, End};
