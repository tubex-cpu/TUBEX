// 固定のオープニング（題字）とエンディング。形は 031・033 と同じ（社長 2026-12-21「固定演出は必ず使って」）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C as K, SANS, SERIF, ramp, out3, cl} from '../rikutsu10/Kit10';
import {KEY19, KEY19B, Flasky, win} from '../rikutsu19/Kit19';
import {FLOOR, Lab19} from '../rikutsu19/Scenes19';
const svg = (c: React.ReactNode) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{c}</svg>;
const ROWS: [string, boolean][] = [['男を破滅させる「サゲマン地雷女」', false], ['人生が跳ねる', true], ['「アゲマン女」との致命的な違い', false]];
export const Title38: React.FC<{t: number; o: number}> = ({t, o}) => { if (t < o - 0.1) return null; const a = o + 0.3, p = ramp(t, a + 0.1, a + 1.2);
  return <AbsoluteFill style={{opacity: ramp(t, o - 0.1, o + 0.4)}}><Lab19 t={t} warm={0.45} dark={0.6} /><AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(80,20,40,0.35), rgba(0,0,0,0.75))'}} />
    {svg(<Flasky t={t} x={170} y={FLOOR - 40} s={0.8} id="ti38" amp={0} wave={0} o={ramp(t, a + 1.2, a + 2)} />)}
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><div style={{fontFamily: SANS, fontSize: 34, color: K.goldHi, letterSpacing: 18, opacity: ramp(t, a + 1, a + 1.8), marginBottom: 24}}>恋と欲の化学</div>
      {ROWS.map(([s, hot], i) => <div key={i} style={{fontFamily: SERIF, fontSize: hot ? 150 : 84, letterSpacing: 10, lineHeight: 1.25, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`, ...(hot ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: K.ink}), filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.8))'}}>{s}</div>)}
      <div style={{marginTop: 22, height: 3, width: 900 * out3(p), background: `linear-gradient(90deg, rgba(0,0,0,0), ${K.goldHi}, rgba(0,0,0,0))`}} /></AbsoluteFill></AbsoluteFill>; };
export const End38: React.FC<{t: number; o: number; s1: number; s2: number; d: number}> = ({t, o, s1, s2, d}) => { if (t < o - 0.1) return null; const p = ramp(t, o + 0.2, o + 1);
  return <AbsoluteFill style={{opacity: ramp(t, o - 0.1, o + 0.4)}}><Lab19 t={t} warm={0.4} dark={0.5} />{svg(<Flasky t={t} x={960} y={FLOOR - 50} s={0.95} id="end38" amp={win(t, o, d - 4) * (0.35 + 0.25 * Math.sin(t * 9))} gesture={win(t, s1, s2 + 2)} wave={1} />)}
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 168}}><div style={{fontFamily: SANS, fontSize: 34, color: K.goldHi, letterSpacing: 18, opacity: p}}>恋と欲の化学</div><div style={{fontFamily: SERIF, fontSize: 80, letterSpacing: 8, marginTop: 12, color: K.ink, opacity: p, whiteSpace: 'nowrap'}}>恋にも欲にも、理屈がある</div>
      <div style={{display: 'flex', gap: 30, marginTop: 30}}>{['高評価', 'チャンネル登録'].map((s, i) => <div key={s} style={{padding: '14px 34px', borderRadius: 40, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: '#ffffff', background: i ? '#d8242f' : '#c25a12', opacity: ramp(t, i ? s2 : s1, (i ? s2 : s1) + 0.4)}}>{s}</div>)}</div></AbsoluteFill></AbsoluteFill>; };
