// 恋と欲の化学 rikutsu-019「女の脳が勝手に好きになる男の4つの条件」パートA（冒頭 o01〜o39＋タイトル）。
// 台本 v5（episodes/rikutsu-019-brain-likes/03_script_narration.txt、社長の版）。文ごとの時間は episodes/rikutsu-019-brain-likes/video/partA_timeline.json。
// 社長 2026-12-14「今回の動画今までの最高傑作にしたい」：映画のような編集（シネスコの黒帯・粒・色の階調・レンズの光・場所と時刻の字幕）＋
// チャンネルの世界観（研究室の背景・金と赤・化学）を残す。思想の場面（o05〜o11）は所長のキャラクターが語る（口は声の大きさで動く）。
// 物質（ホルモン）は化学構造式で見せる（セロトニン・ドーパミン）。答え（4つの条件の中身・3つの場面・最後に明かす1つ）は冒頭では出さない。
// 絵はすべて SVG/HTML の自作。人影は顔なし。数字は台本にあるものだけ（2万2,000人・約8割・48歳・30代・40代・9時・半年・4つ・3つ）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SANS, SERIF, SERIFB, cl, ramp, useFonts, LabBackground, Subs, Line, Sub, Fig, Glass, MAN, WOMAN, out3} from '../rikutsu10/Kit10';
import {Shot19, AMBER, TEAL, KEY19, KEY19B, SILVER, win, ease, Letterbox, FilmLook, Flare, Super, Bokeh, Director, Molecule, Telop19, T19, t19win} from './Kit19';

export type Body19AProps = {duration: number; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};

const NIGHT = '#0a1220';

// ---------- 背景 ----------
const CityNight: React.FC<{t: number}> = ({t}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <defs>
      <linearGradient id="sky19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050913" /><stop offset="1" stopColor="#132238" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#sky19)" />
    {Array.from({length: 18}, (_, i) => {
      const w = 80 + ((i * 53) % 90), h = 260 + ((i * 97) % 380), x = i * 112 - 40 - (t * 6) % 112;
      return (
        <g key={i}>
          <rect x={x} y={900 - h} width={w} height={h} fill="#0c1526" />
          {Array.from({length: 10}, (_, j) => ((i * 7 + j * 3) % 5 === 0 ? <rect key={j} x={x + 12 + (j % 3) * 22} y={900 - h + 30 + Math.floor(j / 3) * 48} width={10} height={16} fill={AMBER} opacity={0.35} /> : null))}
        </g>
      );
    })}
    <rect y={900} width={1920} height={180} fill="#070b14" />
  </svg>
);
/** バーのカウンター（棚の瓶・ペンダントライト・カウンター） */
const BarSet: React.FC<{t: number; dim?: number; freeze?: number}> = ({t, dim = 0, freeze = 0}) => {
  const tt = t - freeze * (t % 1000);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, filter: dim ? `saturate(${1 - 0.8 * dim}) brightness(${1 - 0.35 * dim})` : undefined}}>
      <defs>
        <linearGradient id="wall19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1009" /><stop offset="1" stopColor="#0b0705" /></linearGradient>
        <linearGradient id="counter19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3418" /><stop offset="0.12" stopColor="#2c170a" /><stop offset="1" stopColor="#120904" /></linearGradient>
        <radialGradient id="lamp19"><stop offset="0" stopColor="#ffcf8a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffcf8a" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#wall19)" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={120} y={190 + r * 150} width={1680} height={8} fill="#3a2414" />
          {Array.from({length: 26}, (_, i) => {
            const h = 70 + ((i * 37 + r * 11) % 50), x = 150 + i * 64 + (r % 2) * 20;
            const col = ['#6b3a1c', '#2d4a3a', '#7a5a22', '#3a2a40', '#8a3a2a'][(i + r) % 5];
            return (
              <g key={i}>
                <rect x={x} y={190 + r * 150 - h} width={30} height={h} rx={6} fill={col} opacity={0.9} />
                <rect x={x + 9} y={190 + r * 150 - h - 22} width={12} height={24} fill={col} />
                <rect x={x + 5} y={190 + r * 150 - h + 10} width={4} height={h - 20} fill="#fff" opacity={0.12} />
              </g>
            );
          })}
        </g>
      ))}
      {[420, 960, 1500].map((x, i) => (
        <g key={i}>
          <line x1={x} y1={0} x2={x} y2={120} stroke="#2a1a10" strokeWidth={3} />
          <path d={`M${x - 40},150 L${x + 40},150 L${x + 24},120 L${x - 24},120 Z`} fill="#3a2414" />
          <ellipse cx={x} cy={152} rx={36} ry={6} fill="#ffe0a8" />
          <ellipse cx={x} cy={420} rx={330} ry={300} fill="url(#lamp19)" opacity={0.85 + 0.05 * Math.sin(tt * 2 + i)} />
        </g>
      ))}
      <rect x={0} y={700} width={1920} height={380} fill="url(#counter19)" />
      <rect x={0} y={700} width={1920} height={6} fill="#c08a52" opacity={0.6} />
    </svg>
  );
};

// ---------- 小物 ----------
const Signal: React.FC<{x: number; y: number; bars: number; o: number; label?: string}> = ({x, y, bars, o, label}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 22} y={-18 - i * 14} width={16} height={18 + i * 14} rx={3} fill={i < bars ? AMBER : 'rgba(255,255,255,0.18)'} style={{filter: i < bars ? `drop-shadow(0 0 8px ${AMBER})` : undefined}} />)}
      {label && <text x={40} y={34} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={bars ? AMBER : '#9aa'} letterSpacing={4}>{label}</text>}
    </g>
  );
const People100: React.FC<{t: number; a: number; x: number; y: number; lit: number}> = ({t, a, x, y, lit}) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({length: 100}, (_, i) => {
      const cx = (i % 10) * 46, cy = Math.floor(i / 10) * 44;
      const on = i < lit;
      const q = cl((t - a - i * 0.012) / 0.3);
      return (
        <g key={i} transform={`translate(${cx},${cy})`} opacity={q}>
          <circle cx={0} cy={-14} r={8} fill={on ? AMBER : 'rgba(216,221,232,0.35)'} />
          <rect x={-9} y={-4} width={18} height={24} rx={7} fill={on ? AMBER : 'rgba(216,221,232,0.35)'} />
        </g>
      );
    })}
  </g>
);
const Switch: React.FC<{x: number; y: number; label: string; on: number; press: number; dust?: number; col: string}> = ({x, y, label, on, press, dust = 0, col}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-170} y={-230} width={340} height={460} rx={34} fill="#141a2c" stroke="rgba(255,255,255,0.15)" strokeWidth={3} />
    <circle cx={0} cy={-150} r={34} fill={on ? col : '#2a3046'} style={{filter: on ? `drop-shadow(0 0 ${20 + 20 * on}px ${col})` : undefined}} opacity={0.4 + 0.6 * on} />
    <rect x={-80} y={-70 + press * 22} width={160} height={150} rx={22} fill={on ? '#2e3654' : '#232a40'} stroke={on ? col : 'rgba(255,255,255,0.2)'} strokeWidth={4} />
    <rect x={-80} y={70} width={160} height={14} rx={6} fill="#0b0f1c" opacity={0.6} />
    {dust > 0 && Array.from({length: 14}, (_, i) => <circle key={i} cx={-60 + (i * 37) % 120} cy={-50 + (i * 23) % 110} r={3 + (i % 3)} fill="#8a8f9e" opacity={0.5 * dust} />)}
    {dust > 0 && <path d="M-80,-70 L80,80 M80,-70 L-80,80" stroke="rgba(180,190,210,0.18)" strokeWidth={2} opacity={dust} />}
    <text x={0} y={180} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill={on ? col : '#aab'} letterSpacing={4}>{label}</text>
  </g>
);
const LockCard: React.FC<{x: number; y: number; n: string; p: number; t: number; ph: number}> = ({x, y, n, p, t, ph}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y + Math.sin(t * 1.2 + ph) * 6, transform: `translate(-50%,-50%) perspective(1200px) rotateY(${(1 - out3(p)) * 70}deg)`, opacity: cl(p * 1.5)}}>
      <div style={{width: 300, height: 400, borderRadius: 22, background: 'linear-gradient(160deg, #1c2440, #0d1222)', border: `3px solid ${C.gold}`, boxShadow: `0 0 40px ${C.gold}33`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: SERIFB, fontSize: 40, color: C.goldHi, letterSpacing: 6}}>{n}</div>
        <div style={{fontFamily: SERIF, fontSize: 150, color: 'rgba(243,236,224,0.85)', lineHeight: 1.1}}>？</div>
        <svg width={60} height={70} viewBox="-30 -35 60 70"><path d="M-16,-6 L-16,-16 Q-16,-30 0,-30 Q16,-30 16,-16 L16,-6" stroke={C.gold} strokeWidth={6} fill="none" /><rect x={-22} y={-8} width={44} height={38} rx={8} fill={C.gold} /></svg>
      </div>
    </div>
  );
const Stairs: React.FC<{t: number; p: number; skip: number; x: number; y: number}> = ({t, p, skip, x, y}) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({length: 5}, (_, i) => {
      const q = cl(p * 6 - i);
      return <rect key={i} x={i * 120} y={i * 70} width={130} height={18} rx={6} fill={C.gold} opacity={q * (0.5 + 0.1 * i)} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />;
    })}
    {/* 段を飛ばして落ちる男の影 */}
    {skip > 0 && <g transform={`translate(${40 + skip * 480},${-60 + skip * skip * 330})`} opacity={cl(skip * 3) * (1 - cl((skip - 0.9) * 10))}><Fig t={t} x={0} y={0} s={0.55} color={MAN} lean={0.4} /></g>}
  </g>
);

// ---------- 本体 ----------
const Body19A: React.FC<Body19AProps> = ({lines, subs, amp, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const kw = (id: string, w: string) => {
    const l = L(id), j = l.text.indexOf(w);
    return j < 0 ? l.start : l.start + ((l.end - l.start) * j) / l.text.length;
  };
  const ampAt = (tt: number) => {
    const i = Math.floor((tt - amp.start) * amp.fps);
    return i < 0 || i >= amp.v.length ? 0 : amp.v[i];
  };
  const TI = L('title');

  const TEL: T19[] = [
    {a: S('o03') - 0.1, b: E('o03') + 0.6, rows: [[['結局、', false], ['顔と若さ', true], ['だろう', false]]], fx: 'etch', size: 112},
    {a: S('o08') + 0.2, b: E('o08') + 0.3, rows: [[['幸福度の', false]], [['著しい低下', true]]], fx: 'flare', size: 116},
    {a: S('o10') - 0.05, b: kw('o10', '恋愛') + 0.1, rows: [[['どうせ俺なんて', false]], [['もう遅い', true]]], fx: 'rack', size: 112},
    {a: kw('o11', 'ここで'), b: E('o11') + 1.2, rows: [[['ここで', false], ['終わらせてほしい', true]]], fx: 'bond', size: 104},
    {a: S('o19') - 0.05, b: S('o19') + 1.9, rows: [[['……あれ？', true]]], fx: 'shutter', size: 130},
    {a: S('o26') + 0.3, b: E('o26') + 0.7, rows: [[['「男」として見る夜は', false]], [['一度も来ない', true]]], fx: 'etch', size: 100, text: '男として見る夜は一度も来ませんでした'},
    {a: kw('o34', '4つの条件') - 0.1, b: E('o34') + 0.4, rows: [[['4つの条件', true]]], fx: 'cine', size: 150},
    {a: S('o38') - 0.05, b: E('o38') + 0.5, rows: [[['顔でも', false], ['若さでもない', true]]], fx: 'flare', size: 112, text: '顔でも若さでもありません'},
  ];

  // 黒帯：物語の場面（バー）だけシネスコ
  const lb = Math.max(win(t, S('o12') - 0.2, E('o26') + 0.6, 0.9), win(t, TI.start - 0.3, duration + 1, 0.6));
  const warm = cl(win(t, S('o12'), E('o26') + 0.5, 1.2) + 0.25 * win(t, S('o05'), E('o11'), 1));

  // 場面の時間
  const W1 = [0, S('o05') - 0.3] as const;
  const W2 = [S('o05') - 0.6, S('o12') + 0.2] as const;
  const W3 = [S('o12') - 0.2, S('o23') - 0.1] as const;
  const W4 = [S('o23') - 0.5, S('o27') + 0.1] as const;
  const W5 = [S('o27') - 0.4, S('o30') + 0.1] as const;
  const W6 = [S('o30') - 0.4, S('o34') + 0.1] as const;
  const W7 = [S('o34') - 0.4, S('o36') + 0.1] as const;
  const W8 = [S('o36') - 0.4, TI.start + 0.2] as const;
  const W9 = [TI.start - 0.1, duration + 0.1] as const;

  // 思想の場面：右側のパネル
  const dataO = win(t, S('o07') - 0.2, E('o07') + 0.6);
  const loopO = win(t, S('o09') - 0.2, E('o09') + 0.3);
  const gaugeO = win(t, S('o10') - 0.1, E('o10') + 0.4);
  const lonelyO = win(t, S('o06') - 0.3, E('o06') + 0.2);
  const freeze = ramp(t, S('o19') - 0.3, S('o19')) * (1 - ramp(t, E('o19') + 0.9, E('o19') + 1.4));

  return (
    <AbsoluteFill style={{background: NIGHT, overflow: 'hidden'}}>
      {/* S1 視聴者の痛み：夜の街、女性の視線が男を素通りしていく */}
      <Shot19 t={t} w={W1} enter="blur" exit="fade" cam={[1.12, 1.0, 0, 0, -20, 0]}>
        <CityNight t={t} />
        <Bokeh t={t} seed={3} col={[TEAL, '#9fc4ff', AMBER]} o={0.8} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          {/* 歩く人たち（女性） */}
          {[0, 1, 2, 3].map((i) => {
            const x = ((t * 70 + i * 520) % 2300) - 200;
            return <Fig key={i} t={t} x={x} y={930} s={1.55} color={WOMAN} female walk={1} ph={i * 1.3} o={0.75} />;
          })}
          {/* 視線のビーム：男の前を素通りする */}
          {[0, 1, 2, 3].map((i) => {
            const x = ((t * 70 + i * 520) % 2300) - 200;
            const o = win(t, S('o02') - 0.2, E('o04'), 0.5) * 0.5;
            return <line key={i} x1={x + 10} y1={770} x2={x + 600} y2={720} stroke={WOMAN} strokeWidth={3} opacity={o} strokeDasharray="10 14" />;
          })}
          <Fig t={t} x={960} y={950} s={2.3} color={MAN} droop={0.5 + 0.3 * ramp(t, S('o03'), E('o04'))} />
          <ellipse cx={960} cy={960} rx={150} ry={20} fill="#000" opacity={0.5} />
        </svg>
        {/* o04 年代：3つの札が順に灯って消える */}
        {['40代', '50代', '60代'].map((s, i) => {
          const a = kw('o04', s);
          const o = win(t, a - 0.1, E('o04') + 0.6, 0.35);
          return o > 0 ? <div key={s} style={{position: 'absolute', left: 560 + i * 400, top: 170, transform: 'translateX(-50%)', opacity: o, fontFamily: SERIF, fontSize: 84, color: SILVER, letterSpacing: 8, textShadow: `0 0 30px ${TEAL}`}}>{s}</div> : null;
        })}
      </Shot19>

      {/* S2 所長が語る：研究室の暗がりに1つのスポットライト */}
      <Shot19 t={t} w={W2} enter="fade" exit="fade" cam={[1.0, 1.08, 0, -40, 0, 0]}>
        <LabBackground t={t} warm={0.25} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 34% 60% at 30% 52%, rgba(255,200,130,0.22) 0%, rgba(0,0,0,0) 70%), rgba(0,0,0,0.35)'}} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <Director t={t} x={540} y={500} s={1.05} amp={ampAt(t)} gesture={Math.max(win(t, S('o05'), E('o05') + 0.2, 0.5) * 0.8, win(t, S('o11') - 0.2, E('o11') + 0.6, 0.5))} look={0.25 * Math.sin(t * 0.3)} serious={ramp(t, S('o06'), S('o06') + 1)} />
        </svg>
        {/* o06 一人の部屋の窓 */}
        {lonelyO > 0 && (
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: lonelyO}}>
            <rect x={1110} y={250} width={580} height={420} rx={10} fill="#0d1424" stroke="rgba(255,255,255,0.2)" strokeWidth={4} />
            <rect x={1130} y={270} width={540} height={380} fill="#121c30" />
            <rect x={1380} y={270} width={6} height={380} fill="rgba(255,255,255,0.15)" />
            <circle cx={1500} cy={300} r={60} fill={AMBER} opacity={0.18} />
            <Fig t={t} x={1260} y={640} s={1.25} color="#7f8aa3" droop={0.8} />
            <rect x={1450} y={560} width={160} height={80} rx={6} fill="#1b2438" />
          </svg>
        )}
        {/* o07 データ：100人のうち約8割が男性 */}
        {dataO > 0 && (
          <div style={{position: 'absolute', left: 1010, top: 190, width: 720, opacity: dataO}}>
            <div style={{fontFamily: SANS, fontSize: 30, color: 'rgba(243,236,224,0.7)', letterSpacing: 4}}>国の推計</div>
            <div style={{fontFamily: SERIFB, fontSize: 40, color: C.ink, letterSpacing: 3, marginTop: 6, whiteSpace: 'nowrap'}}>亡くなってから8日以上</div>
            <div style={{fontFamily: SERIFB, fontSize: 40, color: C.ink, letterSpacing: 3, whiteSpace: 'nowrap'}}>誰にも見つけてもらえなかった人</div>
            <div style={{fontFamily: SANS, fontSize: 96, color: AMBER, letterSpacing: 2, marginTop: 4, whiteSpace: 'nowrap', opacity: ramp(t, kw('o07', '1年で') - 0.2, kw('o07', '1年で') + 0.1)}}>
              1年で {Math.round(22000 * out3(cl((t - kw('o07', '1年で')) / 1.4))).toLocaleString('ja-JP')}<span style={{fontSize: 52}}>人超</span>
            </div>
            <svg width={800} height={470} style={{marginTop: 0}}>
              <People100 t={t} a={kw('o07', '約8割') - 0.6} x={40} y={34} lit={Math.round(80 * ramp(t, kw('o07', '約8割'), kw('o07', '約8割') + 1.0))} />
              <text x={528} y={300} textAnchor="start" fontFamily="RSans, sans-serif" fontSize={40} fill={AMBER} opacity={ramp(t, kw('o07', '約8割'), kw('o07', '約8割') + 0.6)} letterSpacing={6}>約8割が男性</text>
            </svg>
          </div>
        )}
        {/* o09 仕事と家の往復 */}
        {loopO > 0 && (
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: loopO}}>
            <g transform="translate(1180,520)">
              <rect x={-80} y={-130} width={160} height={200} rx={8} fill="#1d2640" stroke={SILVER} strokeWidth={3} />
              {Array.from({length: 9}, (_, i) => <rect key={i} x={-56 + (i % 3) * 42} y={-110 + Math.floor(i / 3) * 50} width={26} height={30} fill={SILVER} opacity={0.3} />)}
              <text x={0} y={120} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill={SILVER}>仕事</text>
            </g>
            <g transform="translate(1640,520)">
              <path d="M-90,-20 L0,-110 L90,-20 L90,70 L-90,70 Z" fill="#1d2640" stroke={SILVER} strokeWidth={3} />
              <rect x={-20} y={10} width={40} height={60} fill={SILVER} opacity={0.3} />
              <text x={0} y={120} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill={SILVER}>家</text>
            </g>
            <path d="M1270,470 Q1410,380 1550,470" stroke={SILVER} strokeWidth={3} fill="none" strokeDasharray="8 10" opacity={0.6} />
            <path d="M1550,560 Q1410,650 1270,560" stroke={SILVER} strokeWidth={3} fill="none" strokeDasharray="8 10" opacity={0.6} />
            {(() => {
              const q = (t * 0.7) % 2, u = q < 1 ? q : 2 - q;
              const x = 1270 + 280 * u, y = q < 1 ? 470 - 90 * Math.sin(Math.PI * u) * 0.9 : 560 + 90 * Math.sin(Math.PI * u) * 0.9;
              return <circle cx={x} cy={y} r={14} fill={AMBER} style={{filter: `drop-shadow(0 0 10px ${AMBER})`}} />;
            })()}
            <text x={1410} y={760} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill="rgba(243,236,224,0.6)" letterSpacing={6}>
              {Array.from({length: 1 + Math.floor(ramp(t, S('o09'), E('o09')) * 5)}, () => '・').join('')}
            </text>
          </svg>
        )}
        {/* o10 幸福度のゲージが静かに削られていく */}
        {gaugeO > 0 && (
          <div style={{position: 'absolute', left: 1180, top: 320, width: 520, opacity: gaugeO}}>
            <div style={{fontFamily: SERIFB, fontSize: 46, color: SILVER, letterSpacing: 6, marginBottom: 16}}>幸福度</div>
            <div style={{height: 46, borderRadius: 23, border: `3px solid ${SILVER}`, padding: 5}}>
              <div style={{height: '100%', borderRadius: 18, width: `${92 - 74 * ease(ramp(t, kw('o10', '瞬間'), E('o10') + 0.4))}%`, background: `linear-gradient(90deg, ${KEY19}, ${KEY19B})`, boxShadow: `0 0 20px ${KEY19}`}} />
            </div>
          </div>
        )}
      </Shot19>

      {/* S3 金曜の夜のバー */}
      <Shot19 t={t} w={W3} enter="fade" exit="fade" cam={[1.0, 1.14, 0, -80, 0, -10]}>
        <BarSet t={t} dim={freeze} />
        <Bokeh t={t * (1 - freeze)} seed={12} o={0.9 * (1 - 0.6 * freeze)} y0={60} y1={500} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          {/* 48歳の男（カウンターの端）と、30代の女性の常連 */}
          {(() => {
            const turn = ramp(t, kw('o18', '隣の彼'), kw('o18', '隣の彼') + 0.7);
            const stand = ramp(t, kw('o18', '帰り支度'), kw('o18', '帰り支度') + 1.0);
            const glow = ramp(t, S('o20'), S('o20') + 1.5) * (1 - ramp(t, E('o22'), E('o22') + 0.6));
            const tf = t * (1 - freeze) + freeze * S('o19');
            return (
              <>
                <ellipse cx={560} cy={700} rx={220} ry={300} fill={AMBER} opacity={0.22 * glow} style={{filter: 'blur(30px)'}} />
                <Fig t={tf} x={560} y={790} s={2.05} color={MAN} ph={0.3} />
                <Glass x={700} y={700} s={0.9} />
                <Fig t={tf} x={1330 - stand * 40} y={790 - stand * 30} s={1.95} color={WOMAN} female dir={turn > 0.5 ? -1 : 1} ph={1.1} />
                <Glass x={1210} y={700} s={0.9} />
                {/* 圏外 → 電波が立つ */}
                <g transform="translate(470,330) scale(1.8)"><Signal x={0} y={0} bars={Math.round(4 * ramp(t, kw('o20', '急に'), kw('o20', '急に') + 1.0))} o={win(t, S('o20') - 0.2, E('o20') + 0.4)} label={ramp(t, kw('o20', '急に'), kw('o20', '急に') + 1.0) > 0.5 ? '男' : '圏外'} /></g>
              </>
            );
          })()}
        </svg>
        <Super t={t} a={S('o13') - 0.1} b={E('o14') + 0.4} rows={['金曜 21:00', '駅裏の小さなバー']} x={180} y={200} />
        {/* 半年：会釈と世間話だけ */}
        {win(t, S('o17') - 0.1, E('o17') + 0.3) > 0 && <div style={{position: 'absolute', left: 960, top: 180, transform: 'translateX(-50%)', opacity: win(t, S('o17') - 0.1, E('o17') + 0.3), fontFamily: SERIF, fontSize: 66, color: 'rgba(243,236,224,0.85)', letterSpacing: 12}}>半年</div>}
        {/* たった1つ（裏返しのカード）・最後に明かす */}
        {win(t, S('o21'), E('o22') + 0.7) > 0 && (
          <div style={{position: 'absolute', left: 960, top: 300, transform: `translate(-50%,0) rotateY(${(1 - out3(ramp(t, S('o21'), S('o21') + 0.7))) * 80}deg)`, opacity: win(t, S('o21'), E('o22') + 0.7)}}>
            <div style={{width: 260, height: 340, borderRadius: 20, background: 'linear-gradient(160deg, #3a220e, #160c04)', border: `3px solid ${AMBER}`, boxShadow: `0 0 50px ${AMBER}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 150, color: AMBER}}>？</div>
            <div style={{textAlign: 'center', marginTop: 14, fontFamily: SANS, fontSize: 32, color: AMBER, letterSpacing: 6, opacity: ramp(t, S('o22'), S('o22') + 0.5)}}>最後に明かします</div>
          </div>
        )}
      </Shot19>

      {/* S4 もう1人の常連（40代）：優しいのに、男として見られない */}
      <Shot19 t={t} w={W4} enter="whipL" exit="fade" cam={[1.06, 1.0, 40, 0, 0, 0]}>
        <BarSet t={t} />
        <Bokeh t={t} seed={21} o={0.8} y0={60} y1={500} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, filter: `saturate(${1 - 0.7 * ramp(t, S('o26'), S('o26') + 1)})`}}>
          <Fig t={t} x={760} y={790} s={2.0} color="#b9c2d8" ph={0.8} lean={0.12 * win(t, S('o24'), E('o24'), 0.3)} />
          <Fig t={t} x={1200} y={790} s={1.95} color={WOMAN} female dir={-1} ph={1.6} />
          <g transform={`translate(${1100 - 180 * (1 - ramp(t, kw('o24', '一杯'), kw('o24', '一杯') + 0.6))},0)`} opacity={ramp(t, kw('o24', '一杯') - 0.2, kw('o24', '一杯'))}><Glass x={0} y={700} s={0.95} /></g>
        </svg>
        {[['今日もかわいいね', kw('o24', '今日も')], ['わかる、俺も', kw('o24', 'わかる')]].map(([s, a], i) => {
          const o = win(t, (a as number) - 0.1, E('o24') + 0.5, 0.3);
          return o > 0 ? (
            <div key={i} style={{position: 'absolute', left: 520 + i * 80, top: 250 + i * 120, opacity: o, transform: `scale(${0.85 + 0.15 * out3(o)})`, transformOrigin: '0% 100%'}}>
              <div style={{padding: '18px 34px', borderRadius: 30, background: 'rgba(26,32,58,0.9)', border: '2px solid rgba(255,245,230,0.6)', fontFamily: SERIFB, fontSize: 46, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 3}}>{s as string}</div>
            </div>
          ) : null;
        })}
        {win(t, S('o25') - 0.1, E('o25') + 0.5) > 0 && <div style={{position: 'absolute', left: 760, top: 160, transform: 'translateX(-50%)', opacity: win(t, S('o25') - 0.1, E('o25') + 0.5), fontFamily: SERIF, fontSize: 70, color: C.goldHi, letterSpacing: 10}}>優しい男</div>}
      </Shot19>

      {/* S5 2つのスイッチ：いい人スイッチは連打、異性スイッチはほこりをかぶったまま */}
      <Shot19 t={t} w={W5} enter="punch" exit="fade" cam={[1.0, 1.06]}>
        <LabBackground t={t} warm={0.1} />
        <AbsoluteFill style={{background: 'rgba(0,0,0,0.3)'}} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <defs><radialGradient id="brainglow19"><stop offset="0" stopColor={TEAL} stopOpacity={0.25} /><stop offset="1" stopColor={TEAL} stopOpacity={0} /></radialGradient></defs>
          <ellipse cx={960} cy={520} rx={760} ry={420} fill="url(#brainglow19)" opacity={ramp(t, S('o28'), S('o28') + 1)} />
          {(() => {
            const sh = ramp(t, S('o28') - 0.2, S('o28') + 0.6);
            const ca = kw('o29', '連打');
            const pr = [0, 1, 2].reduce((m, q) => Math.max(m, Math.max(0, 1 - Math.abs(t - (ca + q * 0.17)) / 0.07)), 0) + (t > ca + 0.6 ? 0.3 * Math.max(0, Math.sin(t * 9)) * win(t, ca + 0.6, E('o29') + 0.4) : 0);
            return (
              <g opacity={sh} transform={`translate(0,${(1 - sh) * 40})`}>
                <Switch x={620} y={520} label="いい人スイッチ" on={ramp(t, kw('o29', 'いい人'), kw('o29', 'いい人') + 0.4)} press={pr} col={AMBER} />
                <Switch x={1300} y={520} label="異性スイッチ" on={0} press={0} dust={ramp(t, kw('o29', '異性'), kw('o29', '異性') + 0.6)} col={KEY19} />
                <text x={620} y={180} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={SILVER} letterSpacing={4} opacity={ramp(t, kw('o28', '人として'), kw('o28', '人として') + 0.4)}>人として好き</text>
                <text x={1300} y={180} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={SILVER} letterSpacing={4} opacity={ramp(t, kw('o28', '異性として'), kw('o28', '異性として') + 0.4)}>異性として好き</text>
              </g>
            );
          })()}
        </svg>
      </Shot19>

      {/* S6 ホルモンと回路：化学構造式と、順番に降りる階段 */}
      <Shot19 t={t} w={W6} enter="fade" exit="blur" cam={[1.08, 1.0, 0, 0, 20, 0]}>
        <LabBackground t={t} warm={0.05} />
        <AbsoluteFill style={{background: 'rgba(3,6,14,0.45)'}} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <Molecule kind="dopamine" t={t} x={500} y={380} s={1.05} p={ramp(t, kw('o31', 'ホルモン') - 0.3, kw('o31', 'ホルモン') + 1.8)} col={KEY19B} name="ドーパミン" o={1 - ramp(t, S('o32'), S('o32') + 0.6) * 0.75} />
          <Molecule kind="serotonin" t={t} x={1400} y={380} s={1.05} p={ramp(t, kw('o31', 'ホルモン') + 0.4, kw('o31', 'ホルモン') + 2.4)} col={TEAL} name="セロトニン" o={1 - ramp(t, S('o32'), S('o32') + 0.6) * 0.75} />
          <Stairs t={t} p={ramp(t, kw('o31', '順番'), kw('o31', '順番') + 1.4)} skip={ramp(t, kw('o32', 'すっ飛ばし'), kw('o32', 'すっ飛ばし') + 1.1)} x={660} y={620} />
          {/* o33 警戒のランプと、いい人止まりの標識 */}
          <g opacity={win(t, S('o33') - 0.1, E('o33') + 0.6)}>
            <circle cx={420} cy={820} r={44} fill={KEY19} opacity={0.5 + 0.5 * Math.max(0, Math.sin(t * 10))} style={{filter: `drop-shadow(0 0 24px ${KEY19})`}} />
            <text x={420} y={910} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill={KEY19} letterSpacing={4}>警戒中</text>
            <g opacity={ramp(t, kw('o33', 'いい人止まり') - 0.2, kw('o33', 'いい人止まり') + 0.3)}>
              <rect x={1380} y={760} width={360} height={110} rx={14} fill="#2a1418" stroke={KEY19} strokeWidth={4} />
              <text x={1560} y={832} textAnchor="middle" fontFamily="RSerif, serif" fontSize={48} fill={C.ink} letterSpacing={4}>いい人止まり</text>
            </g>
          </g>
        </svg>
      </Shot19>

      {/* S7 4つの条件（中身は伏せる）と、第3章の3つの場面 */}
      <Shot19 t={t} w={W7} enter="iris" exit="fade" cam={[1.0, 1.05]}>
        <LabBackground t={t} warm={0.2} />
        <Bokeh t={t} seed={33} col={[C.goldHi, AMBER]} o={0.6} />
        {(() => {
          const o = win(t, S('o34') - 0.2, kw('o34', '4つの条件') + 0.3, 0.4);
          return o > 0 ? (
            <>
              <div style={{position: 'absolute', left: 960, top: 120, transform: 'translateX(-50%)', opacity: o, fontFamily: SERIFB, fontSize: 44, color: C.goldHi, letterSpacing: 8, whiteSpace: 'nowrap'}}>半世紀以上の心理学と脳科学</div>
              <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
                <ellipse cx={1320} cy={620} rx={260} ry={330} fill={AMBER} opacity={0.25 * ramp(t, kw('o34', '女性の脳'), kw('o34', '女性の脳') + 0.8)} style={{filter: 'blur(40px)'}} />
                <Fig t={t} x={600} y={860} s={2.3} color="#7f8aa3" droop={0.4} o={ramp(t, kw('o34', 'いい人'), kw('o34', 'いい人') + 0.5)} />
                <Fig t={t} x={1320} y={860} s={2.3} color={MAN} o={ramp(t, kw('o34', '女性の脳'), kw('o34', '女性の脳') + 0.5)} />
                <text x={600} y={940} textAnchor="middle" fontFamily="RSerif, serif" fontSize={42} fill="#9aa3b8" letterSpacing={4} opacity={ramp(t, kw('o34', 'いい人'), kw('o34', 'いい人') + 0.5)}>いい人で終わる男</text>
                <text x={1320} y={940} textAnchor="middle" fontFamily="RSerif, serif" fontSize={42} fill={AMBER} letterSpacing={4} opacity={ramp(t, kw('o34', '女性の脳'), kw('o34', '女性の脳') + 0.5)}>勝手に好きになる男</text>
                <text x={960} y={620} textAnchor="middle" fontFamily="RSerif, serif" fontSize={90} fill={C.goldHi} opacity={ramp(t, kw('o34', '差'), kw('o34', '差') + 0.4)}>⇔</text>
              </svg>
            </>
          ) : null;
        })()}
        {['条件1', '条件2', '条件3', '条件4'].map((n, i) => (
          <LockCard key={n} x={420 + i * 360} y={500 - (i === 2 ? 30 * ramp(t, S('o35'), S('o35') + 0.6) : 0)} n={n} p={ramp(t, kw('o34', '4つ') + 0.6 + i * 0.25, kw('o34', '4つ') + 1.2 + i * 0.25)} t={t} ph={i} />
        ))}
        {win(t, S('o35'), E('o35') + 0.4) > 0 && (
          <div style={{position: 'absolute', left: 1140, top: 760, transform: 'translateX(-50%)', opacity: win(t, S('o35'), E('o35') + 0.4), display: 'flex', gap: 22}}>
            {['場面1', '場面2', '場面3'].map((s, i) => (
              <div key={s} style={{width: 200, height: 110, borderRadius: 14, border: `2px solid ${KEY19B}`, background: 'rgba(40,20,10,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIFB, fontSize: 36, color: KEY19B, letterSpacing: 4, opacity: ramp(t, kw('o35', '3つの場面') + i * 0.25, kw('o35', '3つの場面') + 0.5 + i * 0.25), filter: 'blur(0.4px)'}}>{s}</div>
            ))}
          </div>
        )}
        {win(t, S('o35'), E('o35') + 0.4) > 0 && <div style={{position: 'absolute', left: 1140, top: 700, transform: 'translateX(-50%)', opacity: win(t, S('o35'), E('o35') + 0.4), fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 6}}>第3章</div>}
      </Shot19>

      {/* S8 減点表と、明日からの動き → 顔でも若さでもない → おじさんの正体（逆光） */}
      <Shot19 t={t} w={W8} enter="fade" exit="fade" cam={[1.0, 1.1, 0, 0, 0, -20]}>
        <LabBackground t={t} warm={0.35} />
        <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <g opacity={win(t, S('o36') - 0.2, E('o37') + 0.3)}>
            <Fig t={t} x={520} y={860} s={2.1} color={WOMAN} female dir={1} ph={0.6} />
            <rect x={760} y={260} width={520} height={460} rx={18} fill="#141a2c" stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
            <text x={1020} y={330} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill={SILVER} letterSpacing={6}>心の中の採点表</text>
            {[0, 1, 2, 3].map((i) => {
              const a = kw('o37', '減点') - 0.2 + i * 0.35;
              return (
                <g key={i} opacity={ramp(t, a, a + 0.3)}>
                  <rect x={800} y={380 + i * 80} width={300} height={24} rx={8} fill="rgba(216,221,232,0.18)" />
                  <text x={1210} y={402 + i * 80} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={46} fill={KEY19}>−1</text>
                </g>
              );
            })}
            <g opacity={ramp(t, kw('o37', '明日から') - 0.1, kw('o37', '明日から') + 0.4)}>
              <rect x={1360} y={300} width={300} height={320} rx={14} fill="#1d2640" stroke={AMBER} strokeWidth={4} />
              <rect x={1360} y={300} width={300} height={70} rx={14} fill={AMBER} />
              <text x={1510} y={350} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={40} fill="#1a1006" letterSpacing={4}>明日から</text>
              {[0, 1, 2].map((i) => <path key={i} d={`M1400,${430 + i * 60} l18,18 l34,-36`} stroke={AMBER} strokeWidth={6} fill="none" opacity={ramp(t, kw('o37', '何を言えば') + i * 0.25, kw('o37', '何を言えば') + 0.3 + i * 0.25)} />)}
              {[0, 1, 2].map((i) => <rect key={i} x={1470} y={430 + i * 60} width={150} height={16} rx={6} fill="rgba(216,221,232,0.25)" />)}
            </g>
          </g>
          {/* o39 逆光の中に立つ男の影：正体は最後まで見せない */}
          {(() => {
            const o = ramp(t, S('o39') - 0.3, S('o39') + 0.8);
            return o > 0 ? (
              <g opacity={o}>
                <ellipse cx={960} cy={600} rx={420} ry={460} fill={AMBER} opacity={0.35 + 0.15 * ramp(t, S('o39'), E('o39'))} style={{filter: 'blur(50px)'}} />
                {Array.from({length: 14}, (_, i) => <line key={i} x1={960} y1={560} x2={960 + Math.cos((i / 14) * Math.PI * 2) * 900} y2={560 + Math.sin((i / 14) * Math.PI * 2) * 900} stroke={AMBER} strokeWidth={30} opacity={0.05} />)}
                <Fig t={t} x={960} y={900} s={2.8} color="#0a0806" />
              </g>
            ) : null;
          })()}
        </svg>
      </Shot19>

      {/* S9 タイトル：化学構造式が奥に浮かび、タイトルが光の線から現れる */}
      <Shot19 t={t} w={W9} enter="fade" exit="fade" cam={[1.06, 1.0]}>
        <LabBackground t={t} warm={0.4} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(80,20,10,0.35), rgba(0,0,0,0.75))'}} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <Molecule kind="serotonin" t={t} x={230} y={830} s={0.75} p={ramp(t, TI.start, TI.start + 2.5)} col={TEAL} name="" o={0.35} />
          <Molecule kind="dopamine" t={t} x={1720} y={830} s={0.75} p={ramp(t, TI.start + 0.3, TI.start + 2.8)} col={KEY19B} name="" o={0.35} />
        </svg>
        {(() => {
          const p = ramp(t, TI.start + 0.1, TI.start + 1.2);
          const rows = [['女の脳が', false], ['勝手に好きになる', true], ['男の4つの条件', false]] as [string, boolean][];
          return (
            <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 18, opacity: ramp(t, TI.start + 1.0, TI.start + 1.8), marginBottom: 30}}>恋と欲の化学</div>
              {rows.map(([s, k], i) => (
                <div key={i} style={{fontFamily: SERIF, fontSize: i === 1 ? 128 : 92, letterSpacing: 10, lineHeight: 1.25, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`,
                  ...(k ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: C.ink}), filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.8))'}}>{s}</div>
              ))}
              <div style={{marginTop: 26, height: 3, width: 900 * out3(p), background: `linear-gradient(90deg, rgba(0,0,0,0), ${C.goldHi}, rgba(0,0,0,0))`}} />
            </AbsoluteFill>
          );
        })()}
      </Shot19>

      {/* 映画の質感（全体） */}
      <Flare t={t} at={S('o05') - 0.5} col={AMBER} />
      <Flare t={t} at={S('o12') - 0.1} y={480} col={AMBER} />
      <Flare t={t} at={S('o27') - 0.3} y={600} />
      <Flare t={t} at={S('o34') - 0.3} y={520} col={C.goldHi} />
      <Flare t={t} at={TI.start + 0.05} y={540} col={AMBER} />
      <FilmLook f={f} warm={warm} />
      {freeze > 0 && <AbsoluteFill style={{boxShadow: `inset 0 0 ${200 * freeze}px rgba(0,0,0,0.9)`}} />}
      {TEL.map((x, i) => <Telop19 key={i} t={t} x={x} />)}
      <Letterbox k={lb} />
      <Subs t={t} subs={subs} telops={TEL.map(t19win)} quoteColor={KEY19B} />
      {/* 最初の1秒：黒からのフェード */}
      <AbsoluteFill style={{background: '#000', opacity: 1 - ramp(t, 0.1, 1.0), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

export const Rikutsu19A: React.FC<Body19AProps> = (p) => {
  useFonts();
  return <Body19A {...p} />;
};
