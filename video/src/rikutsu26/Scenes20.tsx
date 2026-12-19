// rikutsu-020「本当に相性のいい男女に起きること」で新しく足した図解（2026-12-19）
// ・tempo ：返事のテンポ。会話を「彼女」と「あなた」の2本の帯に並べ、
//           fast＝間を空けずにポンポン返る会話（0.25秒未満）／slow＝返事の前に間が空き、秒数が数え上がる会話
//           数字は台本にあるもの（0.25秒未満・数秒）だけを使う
import React from 'react';
import {ramp, out3} from '../rikutsu10/Kit10';
import {V, SANS_C, TextBoard, Halo, Floor} from './Open26';

type C = {t: number; at: (spec: string) => number; a: number; b: number; u: number};
const HER = '#ff8fb0', HIM = '#ffb347';

const Bubble: React.FC<{t: number; a: number; x: number; y: number; w: number; col: string}> = ({t, a, x, y, w, col}) => {
  const e = out3(ramp(t, a, a + 0.3));
  if (e <= 0) return null;
  return (
    <group position={[x + w / 2, y, 0]} scale={[e, e, 1]}>
      <mesh><boxGeometry args={[w, 0.62, 0.25]} /><meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.55} roughness={0.35} /></mesh>
      <Halo p={V(0, 0, 0.2)} col={col} r={0.7} o={0.35 * e} />
    </group>
  );
};

export const TempoScene: React.FC<{c: C; mode: 'fast' | 'slow'; at?: string; word?: {s: string; at: string}; label?: string; delay?: string}> = ({c, mode, at, word, label, delay}) => {
  const {t} = c;
  const a = at ? c.at(at) : c.a + 0.6;
  const yHer = 2.3, yHim = 0.9, x0 = -3.6, xL = -4.9, yLab = 3.55;
  const lanes = (
    <>
      <TextBoard s="彼女" o={{size: 90, font: SANS_C, col: '#ffd6e2'}} p={V(xL, yHer, 0)} hgt={0.42} />
      <TextBoard s="あなた" o={{size: 90, font: SANS_C, col: '#ffe2bd'}} p={V(xL, yHim, 0)} hgt={0.42} />
      {[yHer, yHim].map((y) => <mesh key={y} position={[0, y, -0.2]}><boxGeometry args={[8.6, 0.02, 0.02]} /><meshBasicMaterial color="#5a6070" transparent opacity={0.5} /></mesh>)}
    </>
  );
  let body: React.ReactNode;
  if (mode === 'fast') {
    // 間を空けずに交互に返る：吹き出しが隙間なく並ぶ
    const n = 8, w = 0.86, step = 0.92;
    body = (
      <>
        {Array.from({length: n}, (_, k) => <Bubble key={k} t={t} a={a + k * 0.42} x={x0 + k * step} y={k % 2 === 0 ? yHer : yHim} w={w} col={k % 2 === 0 ? HER : HIM} />)}
        <TextBoard s={label ?? '返事の間 0.25秒未満'} o={{size: 100, font: SANS_C, col: '#d8ffe8', glow: '#2ad08a'}} p={V(0, yLab, 0.3)} hgt={0.56} op={ramp(t, a + n * 0.42, a + n * 0.42 + 0.5)} />
      </>
    );
  } else {
    // 彼女が話し終えてから、あなたが返すまでに間が空く：赤い帯が伸び、秒数が数え上がる
    const gap0 = x0 + 1.4, gap1 = 2.4, dur = 3.2;
    const g = ramp(t, a + 0.5, a + 0.5 + dur);
    const sec = Math.min(3, Math.floor(g * 3.4));
    const gx = gap0 + (gap1 - gap0) * g;
    body = (
      <>
        <Bubble t={t} a={a} x={x0} y={yHer} w={1.3} col={HER} />
        {g > 0 && (
          <group>
            <mesh position={[(gap0 + gx) / 2, (yHer + yHim) / 2, 0]}><boxGeometry args={[Math.max(0.01, gx - gap0), 0.16, 0.1]} /><meshBasicMaterial color="#ff3a4a" toneMapped={false} /></mesh>
            <TextBoard s={delay ?? (sec > 0 ? `${sec}秒…` : '…')} o={{size: 100, font: SANS_C, col: '#ffd0d0', glow: '#ff3a4a'}} p={V(gx, (yHer + yHim) / 2 + 0.5, 0.2)} hgt={0.45} />
          </group>
        )}
        <Bubble t={t} a={a + 0.6 + dur} x={gap1 + 0.2} y={yHim} w={1.3} col={HIM} />
        <TextBoard s={label ?? '数秒の間が空く'} o={{size: 100, font: SANS_C, col: '#ffd8d8', glow: '#ff3a4a'}} p={V(0, yLab, 0.3)} hgt={0.56} op={ramp(t, a + 0.6 + dur, a + 1.1 + dur)} />
      </>
    );
  }
  return (
    <>
      <ambientLight intensity={0.35} />
      <spotLight position={[0, 9, 7]} angle={0.7} penumbra={1} intensity={30} color="#e8eeff" />
      <Floor c={V(0, -0.6, 0)} pool={0.4} />
      {lanes}
      {body}
      {word && <TextBoard s={word.s} o={{size: 110, font: '"Noto Serif CJK JP", serif', col: '#fff3e0', glow: '#ff9a3a'}} p={V(0, 4.35, 0)} hgt={0.62} op={ramp(t, c.at(word.at) - 0.1, c.at(word.at) + 0.5)} />}
    </>
  );
};
