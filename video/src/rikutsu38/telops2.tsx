// 038 の強調テロップの追加分。1文字ずつの動きと、文字列全体の動きだけで作る
import type React from 'react';
import {back, cl, mix, out3, rnd, rp, sm} from '../rikutsu37/kit';
type C = {c: string; hot: boolean; i: number; n: number; r: number; j: number; m: number};
type Q = {ch?: (c: C, s: number) => React.CSSProperties; bx?: (s: number) => React.CSSProperties; rw?: (r: number, s: number) => React.CSSProperties};
const ea = (c: C, s: number, d = 0.05, l = 0.45) => rp(s, c.i * d, c.i * d + l);
export const EX: Record<string, Q> = {
  rise9: {ch: (c, s) => { const k = out3(ea(c, s, 0.06, 0.6)); return {opacity: k > 0 ? 1 : 0, transformOrigin: '50% 100%', transform: `perspective(700px) translateY(${(1 - k) * 120}px) rotateX(${(1 - k) * -95}deg)`}; }},
  flip10: {bx: (s) => ({transform: `perspective(1200px) rotateX(${mix(-88, 0, sm(rp(s, 0.05, 0.55)))}deg)`, opacity: rp(s, 0.05, 0.12)})},
  breath: {ch: (c, s) => { const u = 0.5 + 0.5 * Math.cos(s * 2.4), d = c.j - (c.m - 1) / 2; return {opacity: rp(s, 0, 0.6), transform: `translateX(${d * 26 * (1 - u) * rp(s, 0, 0.6)}px)`}; }},
  stamp10: {bx: (s) => { const k = out3(rp(s, 0, 0.22)), w = Math.exp(-Math.max(0, s - 0.22) * 9) * (s > 0.22 ? 1 : 0); return {opacity: rp(s, 0, 0.1), transform: `translate(${26 * w * Math.sin(s * 70)}px,${16 * w * Math.cos(s * 90)}px) scale(${mix(5, 1, k)})`}; }},
  line10: {bx: (s) => ({clipPath: `inset(-30% ${50 - 65 * sm(rp(s, 0.25, 0.9))}% -30% ${50 - 65 * sm(rp(s, 0.25, 0.9))}%)`, borderLeft: '0'}), ch: (c, s) => ({transform: `translateX(${(c.j < c.m / 2 ? 1 : -1) * 150 * (1 - out3(rp(s, 0.25, 0.9)))}px)`})},
  crack10: {ch: (c, s) => { const g = Math.exp(-Math.max(0, s - 0.5) * 1.8) * (s > 0.5 ? 1 : 0); return {opacity: rp(s, 0, 0.15), transform: `translate(${(rnd(c.i) - 0.5) * 90 * g}px,${(rnd(c.i + 3) - 0.5) * 110 * g}px) rotate(${(rnd(c.i + 6) - 0.5) * 46 * g}deg)`}; }},
  poof: {ch: (c, s) => { const k = out3(rp(s, rnd(c.i) * 0.3, rnd(c.i) * 0.3 + 0.7)); return {opacity: k, filter: `blur(${(1 - k) * 34}px)`, transform: `scale(${mix(2.2, 1, k)}) translateY(${(1 - k) * -60}px)`}; }},
  team: {ch: (c, s) => { const l = c.j < c.m / 2 ? -1 : 1, k = rp(s, 0, 0.45), h = Math.exp(-Math.max(0, s - 0.45) * 7) * (s > 0.45 ? 1 : 0); return {opacity: rp(s, 0, 0.1), transform: `translateX(${l * (900 * (1 - k * k) + 44 * h * Math.abs(Math.cos(s * 16)))}px)`}; }},
  slope11: {ch: (c, s) => { const k = out3(rp(s, (c.m - c.j) * 0.05, (c.m - c.j) * 0.05 + 0.7)), g = 1 - sm(rp(s, 1.0, 1.7)); return {opacity: cl(k * 2), transform: `translate(${(1 - k) * -160}px,${(1 - k) * -60 - (c.j - c.m / 2) * 9 * g}px) rotate(${-5 * g}deg)`}; }},
  drop11: {bx: (s) => { const k = rp(s, 0, 0.3), a = Math.max(0, s - 0.3); return {transformOrigin: '0 50%', transform: `translateY(${-640 * (1 - k * k)}px) rotate(${s < 0.3 ? 14 : 14 * Math.exp(-a * 3) * Math.cos(a * 12)}deg)`}; }},
  gold: {ch: (c, s) => { const k = back(rp(s, Math.abs(c.j - (c.m - 1) / 2) * 0.07, Math.abs(c.j - (c.m - 1) / 2) * 0.07 + 0.45)); return {opacity: cl(k * 2), transform: `scale(${k}) rotate(${(1 - k) * 180}deg)`, ...(c.hot ? {backgroundImage: `linear-gradient(110deg,#ffb52a ${s * 70 - 60}%,#fffbe0 ${s * 70 - 35}%,#ff7a1a ${s * 70}%)`} : {})}; }},
  orbit: {ch: (c, s) => { const k = out3(ea(c, s, 0.04, 0.9)), a = (1 - k) * 5 + c.i; return {opacity: cl(k * 2), transform: `translate(${Math.cos(a) * 420 * (1 - k)}px,${Math.sin(a) * 260 * (1 - k)}px)`}; }},
  curtain: {rw: (r, s) => ({clipPath: `inset(-20% ${50 - 62 * out3(rp(s, r * 0.25, r * 0.25 + 0.6))}% -20% ${50 - 62 * out3(rp(s, r * 0.25, r * 0.25 + 0.6))}%)`})},
  type13: {ch: (c, s) => ({opacity: s > c.i * 0.085 ? 1 : 0, transform: `scale(${1 + 0.5 * Math.exp(-Math.max(0, s - c.i * 0.085) * 14)})`})},
  tilt13: {ch: (c, s) => { const k = out3(ea(c, s, 0.05, 0.5)); return {opacity: k, transform: `skewX(${(1 - k) * -60}deg) translateX(${(1 - k) * 200}px)`}; }},
  lift13: {rw: (r, s) => { const k = back(rp(s, r * 0.28, r * 0.28 + 0.55)); return {opacity: cl(k * 2), transform: `translateY(${(1 - k) * 200}px) scaleX(${mix(1.5, 1, k)})`}; }},
  swap13: {ch: (c, s) => { const k = sm(rp(s, 0.35, 1.0)); return {opacity: rp(s, 0, 0.2), transform: `translateX(${(1 - k) * ((c.m - 1) - 2 * c.j) * 130}px) translateY(${-90 * Math.sin(Math.PI * k) * (c.j % 2 ? 1 : -1)}px)`}; }},
  plus13: {bx: (s) => ({transform: `rotate(${mix(-90, 0, out3(rp(s, 0, 0.6)))}deg) scale(${mix(0.2, 1, back(rp(s, 0, 0.65)))})`, opacity: rp(s, 0, 0.15)})},
  leave13: {ch: (c, s) => { const k = out3(ea(c, s, 0.05, 0.8)); return {opacity: k, transform: `translateY(${(1 - k) * -320}px) translateX(${Math.sin((1 - k) * 9 + c.i) * 90 * (1 - k)}px) rotate(${Math.sin((1 - k) * 7 + c.i) * 60 * (1 - k)}deg)`}; }},
  jump13: {ch: (c, s) => { const k = rp(s, c.i * 0.04, c.i * 0.04 + 0.6), y = -420 * Math.sin(Math.PI * k) * (1 - k) + (1 - k) * 420; return {opacity: k > 0 ? 1 : 0, transform: `translateY(${y}px) scale(${1 + 0.4 * Math.sin(Math.PI * k)})`}; }},
};
