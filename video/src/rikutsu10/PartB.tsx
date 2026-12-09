// 恋と欲の化学 rikutsu-010「40代が勝てるアプリは2つだけ」パートB（第3章・第4章）。
// 文ごとの時間は episodes/rikutsu-010-app-long-message/video/partB_timeline.json。
// 010 の工夫：スマホのアプリ画面そのものを主役にする（年齢フィルターのつまみで画面から消える、スワイプ、恋愛対象外フォルダ、右上の罠トラッカー）。
// パートBの工夫：「先制パンチ」をグローブの絵で通しの記号にする（リアルでは決まる → アプリでは封鎖 → 数字に止められる → Tinder の画面から飛び出す）。
// 数字は台本にあるものだけ（2,655人・100項目・97の研究・44歳・35歳）。「0.5秒」は出典未確認のため図解・テロップで強調しない。
// 絵はすべて SVG/HTML の自作。アプリ名は文字だけで、ロゴや実際の画面は作らない。人は顔なしのシルエット。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, useFonts, LabBackground, Subs, Line, Sub, TelopWin, out3,
  MAN, WOMAN, COLD, GRAY, Shot, Fig, Bust, Heart, Tag, Stamp, Say, ChapterCard, Dinner, Fork,
  APP, APP2, OK, NG, BigPhone, AppBar, ProfileCard, SwipeFinger, NGFolder, AgeFilter, CountUp, TrapHUD,
} from './Kit10';

export type Body10BProps = {duration: number; lines: Line[]; subs: Sub[]};

// ---------- 小物 ----------
const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIFB}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textShadow: '0 0 18px rgba(0,0,0,0.85)'}}>{text}</div>
  );
/** ボクシンググローブ（右向き）。「先制パンチ」の記号 */
const Glove: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; color?: string}> = ({x, y, s = 1, rot = 0, o = 1, color = C.crimson}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-200} y={-58} width={124} height={116} rx={18} fill="#efe6d6" />
      <rect x={-200} y={-20} width={124} height={14} fill="rgba(0,0,0,0.18)" />
      <path d="M-92,-82 Q-92,-122 -40,-122 L52,-122 Q124,-122 124,-40 L124,38 Q124,98 56,98 L-40,98 Q-92,98 -92,56 Z" fill={color} stroke={C.crimsonHi} strokeWidth={5} style={{filter: `drop-shadow(0 0 18px ${C.crimsonHi}88)`}} />
      <path d="M-62,98 Q-74,36 -8,36 L48,36" fill="none" stroke={C.crimsonHi} strokeWidth={5} strokeLinecap="round" />
      <path d="M-40,-92 Q24,-108 84,-80" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={11} strokeLinecap="round" />
    </g>
  );
/** 南京錠。open：0 閉じる〜1 開く */
const Padlock: React.FC<{x: number; y: number; s?: number; open?: number; o?: number; color?: string}> = ({x, y, s = 1, open = 0, o = 1, color = NG}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} style={{filter: `drop-shadow(0 0 16px ${color}99)`}}>
      <g transform={`translate(${open * 26},${-open * 34}) rotate(${open * 24},40,0)`}>
        <path d="M-40,4 L-40,-48 Q-40,-96 0,-96 Q40,-96 40,-48 L40,4" fill="none" stroke={color} strokeWidth={16} strokeLinecap="round" />
      </g>
      <rect x={-66} y={-10} width={132} height={110} rx={18} fill={color} />
      <circle cx={0} cy={34} r={14} fill="#1a0a10" />
      <rect x={-5} y={38} width={10} height={32} rx={4} fill="#1a0a10" />
    </g>
  );
/** 衝撃の星 */
const Burst: React.FC<{x: number; y: number; r: number; o: number; color?: string}> = ({x, y, r, o, color = C.goldHi}) => {
  if (o <= 0) return null;
  const d = Array.from({length: 24}, (_, i) => {
    const an = (Math.PI * 2 * i) / 24, rr = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'}${rr * Math.cos(an)},${rr * Math.sin(an)}`;
  }).join(' ') + 'Z';
  return <path transform={`translate(${x},${y})`} d={d} fill={color} opacity={o} style={{filter: `drop-shadow(0 0 30px ${color})`}} />;
};
/** 時計（針が回る） */
const Clock: React.FC<{x: number; y: number; r?: number; t: number; speed?: number; o?: number; color?: string}> = ({x, y, r = 90, t, speed = 1, o = 1, color = C.goldHi}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle r={r} fill="rgba(8,10,20,0.8)" stroke={color} strokeWidth={6} style={{filter: `drop-shadow(0 0 14px ${color}88)`}} />
    {Array.from({length: 12}, (_, i) => {
      const an = (Math.PI * 2 * i) / 12;
      return <line key={i} x1={Math.cos(an) * r * 0.78} y1={Math.sin(an) * r * 0.78} x2={Math.cos(an) * r * 0.9} y2={Math.sin(an) * r * 0.9} stroke={color} strokeWidth={4} />;
    })}
    <line x1={0} y1={0} x2={0} y2={-r * 0.72} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 140 * speed})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={color} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 12 * speed})`} />
    <circle r={9} fill={color} />
  </g>
);
/** 砂時計。p：落ちた砂 0〜1 */
const Hourglass: React.FC<{x: number; y: number; s?: number; p: number; t: number; o?: number}> = ({x, y, s = 1, p, t, o = 1}) => {
  const top = 1 - cl(p), bot = cl(p);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-120} y={-200} width={240} height={20} rx={8} fill={C.gold} />
      <rect x={-120} y={180} width={240} height={20} rx={8} fill={C.gold} />
      <path d="M-100,-180 L100,-180 Q100,-60 12,0 Q100,60 100,180 L-100,180 Q-100,60 -12,0 Q-100,-60 -100,-180 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,245,230,0.75)" strokeWidth={4} />
      {top > 0.02 && <path d={`M${-90 * top},${-10 - 150 * top} L${90 * top},${-10 - 150 * top} L0,-8 Z`} fill={C.goldHi} />}
      {bot > 0.02 && <path d={`M-92,176 L92,176 L${60 * (1 - bot)},${176 - 130 * bot} L${-60 * (1 - bot)},${176 - 130 * bot} Z`} fill={C.goldHi} />}
      {top > 0.02 && <line x1={0} y1={0} x2={0} y2={176 - 130 * bot} stroke={C.goldHi} strokeWidth={4} strokeDasharray="6 8" strokeDashoffset={-t * 80} />}
    </g>
  );
};
/** ゴミ箱。lid：ふたが開く 0〜1 */
const Trash: React.FC<{x: number; y: number; s?: number; lid?: number; o?: number}> = ({x, y, s = 1, lid = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-100,-120 L100,-120 L80,120 L-80,120 Z" fill="#232a44" stroke="rgba(255,245,230,0.7)" strokeWidth={5} />
    {[-40, 0, 40].map((xx) => <line key={xx} x1={xx} y1={-90} x2={xx * 0.85} y2={95} stroke="rgba(255,245,230,0.35)" strokeWidth={6} strokeLinecap="round" />)}
    <g transform={`rotate(${-lid * 50},-110,-126)`}>
      <rect x={-115} y={-142} width={230} height={22} rx={8} fill="#2e3656" stroke="rgba(255,245,230,0.7)" strokeWidth={5} />
      <rect x={-28} y={-162} width={56} height={22} rx={6} fill="none" stroke="rgba(255,245,230,0.7)" strokeWidth={5} />
    </g>
  </g>
);
/** 戦車の影 */
const Tank: React.FC<{x: number; y: number; s?: number; t: number; o?: number}> = ({x, y, s = 1, t, o = 1}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 9) * 1.5}) scale(${s})`} opacity={o}>
    <path d="M-260,-20 L240,-20 L280,40 L250,90 L-250,90 L-290,40 Z" fill="#3a4258" stroke="rgba(255,245,230,0.35)" strokeWidth={3} />
    {Array.from({length: 7}, (_, i) => <circle key={i} cx={-210 + i * 70} cy={55} r={26} fill="#252b3c" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />)}
    <path d="M-180,-20 L-150,-110 L140,-110 L180,-20 Z" fill="#485170" />
    <path d="M-110,-110 L-80,-170 L90,-170 L120,-110 Z" fill="#525c7e" />
    <rect x={-480} y={-150} width={400} height={28} rx={8} fill="#525c7e" />
  </g>
);
/** 生年の札が並ぶ小さなカード（アプリの一覧） */
const MiniCard: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; name?: string; age?: string; glow?: number; rot?: number; color?: string}> = ({x, y, w = 200, h = 250, o = 1, name = '', age, glow = 0, rot = 0, color = '#39425e'}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`, borderRadius: 18, overflow: 'hidden', background: '#161c33',
      border: `2px solid ${glow > 0.05 ? C.key : 'rgba(255,255,255,0.15)'}`, boxShadow: glow > 0.05 ? `0 0 ${36 * glow}px rgba(255,90,30,0.8)` : '0 10px 26px rgba(0,0,0,0.55)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h * 0.68, background: `linear-gradient(160deg, ${color}, #1a2036)`}}>
        <svg width={w} height={h * 0.68} style={{position: 'absolute'}}>
          <circle cx={w / 2} cy={h * 0.3} r={w * 0.15} fill={MAN} opacity={0.85} />
          <path d={`M${w * 0.2},${h * 0.68} Q${w * 0.2},${h * 0.44} ${w / 2},${h * 0.44} Q${w * 0.8},${h * 0.44} ${w * 0.8},${h * 0.68} Z`} fill={MAN} opacity={0.85} />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 14, right: 10, bottom: 12, fontFamily: SANS, color: '#fff', fontSize: w * 0.12, whiteSpace: 'nowrap'}}>
        {name} {age && <span style={{color: glow > 0.05 ? C.key : '#fff', fontSize: w * 0.15}}>{age}</span>}
      </div>
    </div>
  );
/** アプリ名の札（文字だけ。ロゴは作らない） */
const AppTile: React.FC<{x: number; y: number; name: string; o?: number; glow?: number; cross?: number; w?: number; h?: number; size?: number; dim?: number}> = ({x, y, name, o = 1, glow = 0, cross = 0, w = 380, h = 170, size = 54, dim = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o * (1 - 0.6 * dim), borderRadius: 30,
      background: glow > 0.05 ? 'linear-gradient(160deg, rgba(255,90,122,0.32), rgba(20,16,36,0.95))' : 'linear-gradient(160deg, rgba(40,46,74,0.95), rgba(12,14,26,0.95))',
      border: `3px solid ${glow > 0.05 ? APP : 'rgba(243,236,224,0.35)'}`, boxShadow: glow > 0.05 ? `0 0 ${60 * glow}px rgba(255,90,122,${0.7 * glow})` : '0 14px 30px rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * glow})`}}>
      <span style={{fontFamily: SANS, fontSize: size, color: '#fff', letterSpacing: 4, whiteSpace: 'nowrap', filter: dim ? `grayscale(${dim})` : undefined}}>{name}</span>
      {cross > 0 && (
        <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={w * 0.25} y1={h * 0.1} x2={w * 0.25 + w * 0.5 * cl(cross * 2)} y2={h * 0.1 + h * 0.8 * cl(cross * 2)} stroke={NG} strokeWidth={14} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${NG})`}} />
          {cross > 0.5 && <line x1={w * 0.75} y1={h * 0.1} x2={w * 0.75 - w * 0.5 * cl(cross * 2 - 1)} y2={h * 0.1 + h * 0.8 * cl(cross * 2 - 1)} stroke={NG} strokeWidth={14} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${NG})`}} />}
        </svg>
      )}
    </div>
  );
/** 大きな×（SVG） */
const XMark: React.FC<{x: number; y: number; p: number; r?: number}> = ({x, y, p, r = 60}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * out3(p)})`} opacity={cl(p * 2)} style={{filter: `drop-shadow(0 0 12px ${NG})`}}>
      <line x1={-r} y1={-r} x2={r} y2={r} stroke={NG} strokeWidth={r * 0.28} strokeLinecap="round" />
      <line x1={r} y1={-r} x2={-r} y2={r} stroke={NG} strokeWidth={r * 0.28} strokeLinecap="round" />
    </g>
  );
/** 順番表の1行 */
const OrderRow: React.FC<{x: number; y: number; w: number; n: number; text: string; p: number; hot?: number; dim?: number; color?: string}> = ({x, y, w, n, text, p, hot = 0, dim = 0, color = C.gold}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 96, opacity: cl(p * 1.6) * (1 - 0.55 * dim), transform: `translateX(${(1 - out3(p)) * 60}px)`, display: 'flex', alignItems: 'center', gap: 22,
      padding: '0 22px', borderRadius: 14, background: hot > 0.05 ? `rgba(255,90,30,${0.12 + 0.12 * hot})` : 'rgba(8,10,20,0.7)', border: `2px solid ${hot > 0.05 ? C.key : color}`, boxShadow: hot > 0.05 ? `0 0 ${34 * hot}px rgba(255,90,30,0.6)` : undefined}}>
      <span style={{width: 54, height: 54, borderRadius: 27, background: hot > 0.05 ? C.key : color, color: '#140c06', fontFamily: SANS, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</span>
      <span style={{fontFamily: SERIFB, fontSize: 40, color: hot > 0.05 ? '#fff' : C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{text}</span>
    </div>
  );

// ---------- 強調テロップ（型を変える。暗い帯・黒枠なし、要の語は赤〜オレンジ） ----------
type TType = 'serif' | 'stamp' | 'warn' | 'title' | 'slam' | 'slam2';
type TT = {a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
const slamLand = (x: TT) => x.parts.filter((p) => p[0] !== '\n').map((_, i) => x.a + 0.14 + i * 0.24);
const TelopB: React.FC<{t: number; x: TT}> = ({t, x}) => {
  const {a, b, parts, type, size = 100} = x;
  const o = fadeWin(t, a, b, 0.25);
  if (o <= 0) return null;
  const base: React.CSSProperties = {fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink, textShadow: '0 0 30px rgba(255,190,120,0.35)', whiteSpace: 'nowrap', lineHeight: 1.35};
  const keyStyle: React.CSSProperties = {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.65)'};
  const lines: [string, boolean][][] = [[]];
  parts.forEach((p) => (p[0] === '\n' ? lines.push([]) : lines[lines.length - 1].push(p)));
  if (type === 'slam' || type === 'slam2') {
    const lands = slamLand(x);
    let k = 0;
    const two = type === 'slam2';
    return (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o}}>
        <div style={{marginTop: -80, textAlign: two ? 'left' : 'center'}}>
          {lines.map((ln, li) => (
            <div key={li} style={{...base, fontSize: size * (two && li === lines.length - 1 ? 1.08 : 1), marginLeft: two ? li * 110 : 0}}>
              {ln.map(([s, kk], i) => {
                const land = lands[k++];
                const p = cl((t - (land - 0.16)) / 0.16);
                const e = p * p;
                return <span key={i} style={{display: 'inline-block', opacity: cl(p * 3), transform: `translateY(${(1 - e) * -340}px) scale(${1 + 0.35 * (1 - e)}) rotate(${two ? (1 - e) * (i % 2 ? 9 : -9) : 0}deg)`, ...(kk ? keyStyle : {})}}>{s}</span>;
              })}
            </div>
          ))}
          {two && <div style={{height: 10, width: 900 * ramp(t, lands[lands.length - 1], lands[lands.length - 1] + 0.3), background: `linear-gradient(90deg, ${C.crimsonHi}, transparent)`, marginTop: 20, marginLeft: 110, boxShadow: `0 0 20px ${C.crimsonHi}`}} />}
        </div>
      </AbsoluteFill>
    );
  }
  const text = (
    <div>
      {lines.map((ln, li) => (
        <div key={li}>{ln.map(([s, kk], i) => <span key={i} style={kk ? keyStyle : undefined}>{s}</span>)}</div>
      ))}
    </div>
  );
  let inner: React.ReactNode;
  if (type === 'stamp')
    inner = <div style={{...base, display: 'inline-block', padding: '18px 56px', border: `8px solid ${C.crimsonHi}`, borderRadius: 18, transform: 'rotate(-4deg)', boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)'}}>{text}</div>;
  else if (type === 'title')
    inner = <div style={{...base, display: 'inline-block', padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)'}}>{text}</div>;
  else if (type === 'warn') {
    const stripes = <div style={{width: 1100, height: 18, margin: '0 auto', background: `repeating-linear-gradient(45deg, ${C.crimsonHi} 0 22px, transparent 22px 44px)`, opacity: 0.85}} />;
    inner = (
      <div style={{display: 'inline-block'}}>
        {stripes}
        <div style={{...base, margin: '30px 0'}}>{text}</div>
        {stripes}
      </div>
    );
  } else inner = <div style={base}>{text}</div>;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o}}>
      <div style={{marginTop: -90, textAlign: 'center'}}>{inner}</div>
    </AbsoluteFill>
  );
};

// ---------- 本体 ----------
const Body10B: React.FC<Body10BProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.3, post = 0.3) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;
  const Q = (id: string, k: number, d = 0.4) => ramp(t, at(id, k), at(id, k) + d);

  // ---- 強調テロップ（約5.6分で14個。言い切り・数字の場面に置き、文言は台本から取る） ----
  const TEL: TT[] = [
    {a: at('309', 0.4), b: E('309') + 0.45, type: 'slam', size: 104, parts: [['年齢をバラす前に、', false], ['\n', false], ['「先制パンチ」', true]]},
    {a: at('317', 0.42), b: E('317') + 0.4, type: 'stamp', size: 110, parts: [['数字のまま', false], ['強制ロック', true]]},
    {a: S('325') - 0.05, b: E('325') + 0.4, type: 'serif', size: 100, parts: [['画面とリアルでは、', false], ['\n', false], ['結果が', false], ['真逆', true]]},
    {a: at('330', 0.3), b: at('330', 0.3) + 2.5, type: 'stamp', size: 104, parts: [['スペック表は', false], ['ゴミ箱行き', true]]},
    {a: at('335', 0.3), b: E('335') + 0.4, type: 'title', size: 76, parts: [['「理想の男」と「本命の男」は、', false], ['\n', false], ['まったくの', false], ['別人', true]]},
    {a: S('342') - 0.05, b: E('342') + 0.55, type: 'slam2', size: 86, parts: [['「年齢の壁」は、', false], ['\n', false], ['会う前の', false], ['頭の中', true], ['にしか', false], ['存在しない', false]]},
    {a: S('346') - 0.05, b: E('346') + 0.35, type: 'warn', size: 96, parts: [['40代は、アプリで', false], ['\n', false], ['とりわけ', false], ['ボロ負け', true]]},
    {a: S('350') - 0.05, b: E('350') + 0.8, type: 'title', size: 92, parts: [['40代は、アプリでも', false], ['\n', false], ['十分に', false], ['勝てます', true]]},
    {a: S('402') + 0.1, b: E('402') + 0.4, type: 'slam', size: 104, parts: [['勝負になるアプリは、', false], ['\n', false], ['たった', false], ['2つ', true]]},
    {a: S('407') - 0.05, b: E('407') + 0.4, type: 'serif', size: 96, parts: [['年上であることを、', false], ['\n', false], ['そのまま', false], ['武器', true], ['にできる', false]]},
    {a: at('415', 0.4), b: E('415') + 0.4, type: 'warn', size: 92, parts: [['竹槍で', false], ['戦車', true], ['に突っ込むようなもの', false]]},
    {a: at('420', 0.55), b: E('420') + 0.9, type: 'slam', size: 130, parts: [['まず', false], ['戦場', true], ['を選ぶ', false]]},
    {a: S('425') - 0.05, b: E('425') + 0.6, type: 'stamp', size: 104, parts: [['1枚目の写真が', false], ['すべて', true]]},
    {a: at('429', 0.05), b: at('429', 0.05) + 3.0, type: 'serif', size: 96, parts: [['戦場によって、', false], ['見せる顔', true], ['が違う', false]]},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.25)));
  const lands = TEL.filter((x) => x.type === 'slam' || x.type === 'slam2').flatMap(slamLand);
  const shake = lands.reduce((s0, l) => s0 + (t >= l ? Math.exp(-(t - l) * 11) : 0), 0);
  const shx = Math.sin(t * 93) * 11 * shake, shy = Math.cos(t * 71) * 8 * shake;
  const telops: TelopWin[] = TEL.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')}));

  // 山場の光（パンチの命中・ポチッ・一括削除・竹槍）
  const kicks = [S('309') + 0.55, at('315', 0.27), at('345', 0.27), S('415') + 0.6];
  const flash = Math.max(0, ...kicks.map((k) => (t >= k ? Math.exp(-(t - k) * 9) : 0)));

  // 学期の初め／終わりの評価（初めは全員が同じ1人を高評価、終わりはバラバラ）
  const grid = useMemo(() => {
    const r = rng(1010);
    const peaks = [4, 0, 5, 1, 3];
    return peaks.map((pk) => Array.from({length: 6}, (_, c) => ({s: c === 2 ? 1 : 0.16 + r() * 0.18, e: c === pk ? 1 : 0.18 + r() * 0.34})));
  }, []);
  const rain = useMemo(() => {
    const r = rng(346);
    return Array.from({length: 16}, () => ({x: 300 + r() * 1320, d: r() * 1.6, s: 0.4 + r() * 0.5, v: 380 + r() * 260}));
  }, []);

  const hud = ramp(t, S('301') - 0.2, S('301') + 0.4) * (1 - ramp(t, E('350') + 0.2, E('350') + 0.8));
  const endFade = 1 - ramp(t, duration - 1.0, duration);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 1300} warm={0.45 + 0.2 * Math.sin(t * 0.05)} />

          <ChapterCard t={t} a={0} b={E('c3') + 0.3} num="3" no="第3章" title={['先制パンチの封鎖。', '年上の男の武器は、会ってからしか発動しない']} size={62} color={APP} />
          <ChapterCard t={t} a={S('c4') - 0.4} b={E('c4') + 0.3} num="4" no="第4章" title={['40代が勝てるアプリは、2つだけ']} size={78} color={C.goldHi} />

          {/* ===== 301：2つ目の罠＝先制パンチが封じられる（グローブに鎖と錠） ===== */}
          <Shot t={t} w={win('301', '301', 0.2, 0.35)} enter="zoom" exit="blur" cam={[1.0, 1.06, 0, 0, 10, -10]}>
            {(() => {
              const lock = Q('301', 0.55, 0.5);
              return (
                <>
                  <Svg>
                    <ellipse cx={960} cy={500} rx={420} ry={260} fill={C.crimsonHi} opacity={0.08 + 0.06 * Math.sin(t * 3)} style={{filter: 'blur(40px)'}} />
                    <Glove x={1000 + Math.sin(t * 2.4) * 10 * (1 - lock)} y={480} s={1.6} rot={-6} />
                    {lock > 0 && [-1, 1].map((k) => (
                      <line key={k} x1={960 - 420 * lock} y1={480 + k * 260 * lock} x2={960 + 420 * lock} y2={480 - k * 260 * lock} stroke="#9aa3b8" strokeWidth={22} strokeDasharray="34 12" strokeLinecap="round" opacity={0.9} />
                    ))}
                    <Padlock x={960} y={500} s={1.1 * out3(Q('301', 0.68, 0.35))} o={Q('301', 0.68, 0.2)} />
                  </Svg>
                  <Label o={P('301', 0.1)} x={960} y={90} text={<span><span style={{color: NG}}>罠②</span>　先制パンチの封鎖</span>} size={60} />
                  <Label o={Q('301', 0.3)} x={960} y={820} text="年上の男の武器" size={44} color={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 302〜304：リアルな出会い（店で向き合う男女） ===== */}
          <Shot t={t} w={win('302', '304', 0.35, 0.3)} enter="iris" exit="whipL" cam={[1.0, 1.08, 0, -30, 10, 0]}>
            <Svg>
              <Dinner t={t} x={960} y={620} s={1.05} lamp={1} />
            </Svg>
            {['職場', '友人の紹介', '行きつけの店'].map((s, i) => (
              <Tag key={s} x={520 + i * 440} y={130} o={Q('303', 0.05 + i * 0.3) * (1 - P('304', 0, 0.4))} text={s} size={40} w={400} />
            ))}
            <Label o={P('304', 0.1)} x={960} y={60} text="女性が最初に受け取るのは" size={46} color={C.goldHi} />
            <Tag x={1250} y={150} o={Q('304', 0.5)} text="あなたの年齢" size={40} w={420} strike={Q('304', 0.72, 0.35)} />
          </Shot>

          {/* ===== 305〜306：受け取る順番（声・間・余裕・態度・清潔感 → ずっとあとに年齢） ===== */}
          <Shot t={t} w={win('305', '306', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04, 20, -20]}>
            {(() => {
              const items = [['低く落ち着いた', '声'], ['慌てない', '間の取り方'], ['話を最後まで', '聞く余裕'], ['店員への', 'スマートな態度'], ['清潔感']];
              const ks = [0.0, 0.18, 0.38, 0.6, 0.86];
              const ageP = P('306', 0.5, 0.5);
              return (
                <>
                  <Svg>
                    <Dinner t={t} x={960} y={760} s={0.72} lamp={0.35} />
                    <line x1={120} y1={395} x2={120 + 1680 * ramp(t, S('305') - 0.2, S('305') + 0.6)} y2={395} stroke={C.gold} strokeWidth={3} opacity={0.6} />
                    <path d="M1790,380 L1820,395 L1790,410" fill="none" stroke={C.gold} strokeWidth={3} opacity={0.6} />
                  </Svg>
                  <Label o={P('305', 0)} x={960} y={30} text="女性が受け取る順番" size={36} color={C.dim} font={SANS} />
                  {items.map((it, i) => {
                    const p = Q('305', ks[i], 0.45);
                    if (p <= 0) return null;
                    const x0 = 680, y0 = 560;
                    const x1 = 200 + i * 290, y1 = 120;
                    const e = out3(p);
                    return (
                      <div key={i} style={{position: 'absolute', left: x0 + (x1 - x0) * e - 130, top: y0 + (y1 - y0) * e, width: 260, height: 220, opacity: cl(p * 2), borderRadius: 18, background: 'rgba(30,24,16,0.88)',
                        border: `2px solid ${C.goldHi}`, boxShadow: `0 0 ${24 + 8 * Math.sin(t * 3 + i)}px rgba(255,190,90,0.35)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
                        <div style={{fontFamily: SANS, fontSize: 26, color: C.gold}}>{i + 1}</div>
                        {it.map((s, k) => <div key={k} style={{fontFamily: SERIFB, fontSize: it.length === 1 ? 46 : 32, color: C.ink, whiteSpace: 'nowrap'}}>{s}</div>)}
                      </div>
                    );
                  })}
                  {ageP > 0 && (
                    <div style={{position: 'absolute', left: 1650 - 110, top: 150, width: 220, height: 160, opacity: ageP * 0.9, borderRadius: 18, border: `2px dashed ${C.dim}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                      <div style={{fontFamily: SANS, fontSize: 24, color: C.dim}}>ずっとあと</div>
                      <div style={{fontFamily: SERIF, fontSize: 56, color: C.ink}}>44歳</div>
                    </div>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 307〜308：「え、44歳なんですか！？」→ もう魅力が刷り込まれている ===== */}
          <Shot t={t} w={win('307', '308', 0.3, 0.3)} enter="zoom" exit="whipR" cam={[1.06, 1.14, 0, -60, 0, 10]}>
            {(() => {
              const soak = Q('308', 0.1, 1.6);
              const chips = ['声', '間', '余裕', '態度', '清潔感'];
              return (
                <>
                  <Svg>
                    <Dinner t={t} x={960} y={640} s={1.1} lamp={1} bow={0.3 * P('307', 0.2)} />
                    <circle cx={1224} cy={470} r={110 + 10 * Math.sin(t * 4)} fill={C.goldHi} opacity={0.18 * soak} style={{filter: 'blur(26px)'}} />
                    {chips.map((s, i) => {
                      const k = cl(soak * 1.4 - i * 0.1);
                      const an = i * 1.26 + t * 0.8;
                      const r0 = 300 * (1 - k);
                      return k > 0 && k < 1 ? (
                        <text key={s} x={1224 + Math.cos(an) * r0} y={470 + Math.sin(an) * r0 * 0.6} textAnchor="middle" fontFamily={SERIFB} fontSize={42} fill={C.goldHi} opacity={Math.sin(Math.PI * k)}>{s}</text>
                      ) : null;
                    })}
                    {soak > 0.6 && [0, 1, 2].map((i) => <Heart key={i} x={1180 + i * 44} y={330 - ((t * 50 + i * 30) % 90)} s={0.6} o={(soak - 0.6) * 2.5 * (1 - ((t * 50 + i * 30) % 90) / 90)} />)}
                  </Svg>
                  <Say x={1260} y={80} p={P('307', 0) * (1 - P('308', 0.2, 0.4))} lines={['え、44歳なんですか！？', '全然見えないです']} size={46} tail="b" />
                  <Label o={Q('308', 0.45)} x={960} y={90} text={<span>もう魅力が<span style={{color: C.key}}>刷り込まれている</span></span>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 309：先制パンチが決まる ===== */}
          <Shot t={t} w={win('309', '309', 0.3, 0.3)} enter="punch" exit="zoomOut" cam={[1.0, 1.05]}>
            {(() => {
              const fly = ramp(t, S('309') + 0.1, S('309') + 0.55);
              const hit = ramp(t, S('309') + 0.55, S('309') + 1.1);
              return (
                <>
                  <Svg>
                    <Fig t={t} x={360} y={900} s={2.3} color={MAN} lean={0.15 * fly} />
                    <Burst x={1500} y={380} r={220 * hit} o={hit * (1 - ramp(t, S('309') + 1.4, S('309') + 2.2))} />
                    <Heart x={1500} y={370} s={2.2 + 0.6 * hit + 0.05 * Math.sin(t * 6)} o={0.85} />
                    <Glove x={300 + 1000 * out3(fly)} y={380} s={1.2} rot={-4} />
                    <Fig t={t} x={1640} y={900} s={2.1} color={WOMAN} female dir={-1} ph={2} lean={-0.2 * hit} />
                  </Svg>
                  <Tag x={760} y={250} o={P('309', 0.3)} text="大人の男の雰囲気" size={40} w={500} color={C.goldHi} />
                  <Tag x={1520} y={160} o={P('309', 0.6) * 0.8} text="年齢はまだ" size={32} w={360} color={GRAY} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 310〜312：アプリでは見せる順番が真逆 ===== */}
          <Shot t={t} w={win('310', '312', 0.3, 0.3)} enter="whipL" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const real = ['声・間・余裕', 'スマートな態度', '清潔感', '44歳'];
              const app = ['44歳', '写真', '趣味と年収', '文章'];
              const appAt = [S('311'), at('312', 0.0), at('312', 0.3), at('312', 0.62)];
              return (
                <>
                  <Label o={P('310', 0)} x={480} y={110} text="リアルの出会い" size={44} color={C.goldHi} />
                  <Label o={P('310', 0.6)} x={1440} y={110} text={<span style={{color: APP2}}>マッチングアプリ</span>} size={44} />
                  {real.map((s, i) => <OrderRow key={s} x={170} y={200 + i * 130} w={620} n={i + 1} text={s} p={P('310', 0.1 + i * 0.15)} dim={i === 3 ? 0 : 0.2} />)}
                  {app.map((s, i) => <OrderRow key={s} x={1130} y={200 + i * 130} w={620} n={i + 1} text={s} p={ramp(t, appAt[i], appAt[i] + 0.4)} hot={i === 0 ? fadeWin(t, S('311'), E('312') + 1, 0.3) : 0} dim={i === 3 ? 0.4 : 0} color={APP} />)}
                  <Svg>
                    {/* 真逆：矢印が入れ替わる */}
                    <g opacity={P('310', 0.9)}>
                      <path d="M860,260 C960,260 960,600 1060,600" fill="none" stroke={C.key} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-t * 40} />
                      <path d="M860,600 C960,600 960,260 1060,260" fill="none" stroke={C.key} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-t * 40} />
                      <text x={960} y={720} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={C.key} style={{filter: `drop-shadow(0 0 16px ${C.key})`}}>真逆</text>
                    </g>
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 313：声も、間も、振る舞いも、画面には映らない ===== */}
          <Shot t={t} w={win('313', '313', 0.3, 0.3)} enter="zoom" exit="fade" cam={[1.0, 1.06]}>
            <BigPhone x={960} y={480} s={0.95}>
              <AppBar />
              <ProfileCard t={t} age="44歳" name="Kさん" lines={['趣味：ゴルフ、料理', '年収：', '自己紹介…']} ageGlow={0.5 + 0.5 * Math.sin(t * 4)} />
            </BigPhone>
            <Svg>
              {[['声', 470, 240, 0.12], ['間', 470, 520, 0.22], ['振る舞い', 1450, 380, 0.32]].map(([s, x, y, k]) => {
                const p = Q('313', k as number);
                const xp = Q('313', 0.55 + (k as number) * 0.3, 0.3);
                return (
                  <g key={s as string} opacity={p}>
                    <circle cx={x as number} cy={y as number} r={110} fill="rgba(8,10,20,0.7)" stroke={C.goldHi} strokeWidth={3} strokeDasharray={xp > 0 ? '10 10' : undefined} />
                    <text x={x as number} y={(y as number) + 18} textAnchor="middle" fontFamily={SERIFB} fontSize={(s as string).length > 2 ? 40 : 60} fill={C.goldHi} opacity={1 - 0.5 * xp}>{s as string}</text>
                    <XMark x={x as number} y={y as number} p={xp} r={70} />
                  </g>
                );
              })}
            </Svg>
            <Label o={Q('313', 0.7)} x={960} y={900} text="画面には1ミリも映らない" size={40} color={C.dim} font={SANS} />
          </Shot>

          {/* ===== 314〜315：年齢の検索フィルター「35歳まで」→ 画面から消える ===== */}
          <Shot t={t} w={win('314', '315', 0.3, 0.3)} enter="whipL" exit="whipL" cam={[1.0, 1.05, 30, -10]}>
            {(() => {
              const tap = at('315', 0.25);
              const slide = ramp(t, tap, tap + 0.45);
              const gone = Q('315', 0.5, 0.7);
              const rows = [['Aさん', ''], ['Bさん', ''], ['Kさん', '44歳'], ['Cさん', '']];
              return (
                <>
                  <BigPhone x={700} y={480} s={0.95} glow={0.3}>
                    <AppBar title="検索条件" />
                    <AgeFilter p={slide} />
                    {/* ポチッ：つまみを押す指の波紋 */}
                    {fadeWin(t, tap - 0.3, tap + 0.6, 0.15) > 0 && (
                      <svg width={390} height={780} style={{position: 'absolute', left: 0, top: 0}}>
                        <circle cx={24 + 342 * (1 - 0.55 * slide)} cy={140} r={20 + 40 * ramp(t, tap, tap + 0.5)} fill="none" stroke="#fff" strokeWidth={3} opacity={fadeWin(t, tap - 0.3, tap + 0.6, 0.15) * (1 - ramp(t, tap, tap + 0.5))} />
                      </svg>
                    )}
                    {rows.map(([n, a], i) => {
                      const me = a !== '';
                      const h = me ? 110 * (1 - gone) : 110;
                      const y = 300 + i * 118 - (i > 2 ? 118 * gone : 0);
                      return (
                        <div key={n} style={{position: 'absolute', left: 24, right: 24, top: y, height: Math.max(0, h - 10), overflow: 'hidden', borderRadius: 16, background: me ? 'rgba(255,90,30,0.15)' : 'rgba(255,255,255,0.06)',
                          border: me ? `2px solid ${C.key}` : '1px solid rgba(255,255,255,0.1)', opacity: me ? 1 - gone : 1, filter: me && gone > 0 ? `blur(${gone * 8}px)` : undefined, display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px'}}>
                          <div style={{width: 70, height: 70, borderRadius: 35, background: 'linear-gradient(160deg,#39425e,#1a2036)', flexShrink: 0}} />
                          <span style={{fontFamily: SANS, fontSize: 30, color: '#fff'}}>{n}</span>
                          {me && <span style={{fontFamily: SANS, fontSize: 36, color: C.key}}>{a}</span>}
                        </div>
                      );
                    })}
                  </BigPhone>
                  <Svg>
                    <Fig t={t} x={1450} y={860} s={2.2} color={MAN} o={1 - 0.85 * gone} droop={gone * 0.5} />
                    {gone > 0 && <path d="M1400,450 L1500,450 L1500,870 L1400,870 Z" fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 10" opacity={gone * 0.6} />}
                  </Svg>
                  <Label o={P('314', 0.2)} x={1450} y={140} text="年齢の検索フィルター" size={44} color={APP2} />
                  <Label o={gone} x={1450} y={220} text={<span>彼女の画面に<span style={{color: C.key}}>存在しない</span></span>} size={42} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 316〜317：2,655人の研究。女性が恋愛対象にする年齢の幅は狭い → 強制ロック ===== */}
          <Shot t={t} w={win('316', '317', 0.3, 0.3)} enter="rise" exit="blur" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const grow = Q('316', 0.55, 0.9);
              const lock = Q('317', 0.12, 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 40}}>
                    <CountUp t={t} a={S('316') + 0.2} to={2655} unit="人" label="フィンランドの研究" style="comma" size={150} />
                  </div>
                  <Svg>
                    {/* 年齢の軸（数字は書かない） */}
                    {[560, 760].map((y) => <line key={y} x1={260} y1={y} x2={1660} y2={y} stroke="rgba(255,245,230,0.25)" strokeWidth={4} />)}
                    <text x={1680} y={770} fontFamily={SANS} fontSize={30} fill={C.dim}>年齢 →</text>
                    <rect x={960 - 520 * grow} y={530} width={1040 * grow} height={60} rx={30} fill={C.gold} opacity={0.85} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                    <rect x={810 - 150 * grow} y={730} width={300 * grow} height={60} rx={30} fill={APP} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${APP})`}} />
                    {lock > 0 && (
                      <g opacity={lock}>
                        <rect x={650 - 40 * (1 - lock)} y={710 - 30 * (1 - lock)} width={320 + 80 * (1 - lock)} height={100 + 60 * (1 - lock)} rx={18} fill="none" stroke={NG} strokeWidth={8} />
                        <Padlock x={1010} y={710} s={0.6} />
                      </g>
                    )}
                  </Svg>
                  <Label o={Q('316', 0.5)} x={960} y={455} text="男性が恋愛対象にする年齢の幅" size={34} color={C.goldHi} font={SANS} />
                  <Label o={Q('316', 0.7)} x={960} y={830} text="女性が恋愛対象にする年齢の幅" size={34} color={APP2} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 318〜319：会えば枠を超えられる。答えは「時間」と「会話」 ===== */}
          <Shot t={t} w={win('318', '318', 0.3, 0.25)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const wide = Q('318', 0.55, 0.9);
              return (
                <>
                  <Svg>
                    <line x1={260} y1={560} x2={1660} y2={560} stroke="rgba(255,245,230,0.25)" strokeWidth={4} />
                    <rect x={660} y={530} width={300 + 420 * wide} height={60} rx={30} fill={APP} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${APP})`}} />
                    <rect x={640} y={500} width={340 + 420 * wide} height={120} rx={18} fill="none" stroke={NG} strokeWidth={8} opacity={1 - wide} />
                    <Padlock x={980 + 420 * wide} y={500} s={0.6} open={wide} o={1 - ramp(t, at('318', 0.9), E('318') + 0.2)} />
                    <Fig t={t} x={1300} y={500} s={1.3} color={C.goldHi} />
                  </Svg>
                  <Label o={P('318', 0.2)} x={960} y={130} text={<span>リアルで会えば、枠を<span style={{color: C.key}}>あっさり超える</span></span>} size={54} />
                </>
              );
            })()}
          </Shot>
          <Shot t={t} w={win('319', '319', 0.25, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.06]}>
            <Svg>
              <g opacity={P('319', 0.1)}>
                <circle cx={620} cy={430} r={230} fill="rgba(8,10,20,0.7)" stroke={C.goldHi} strokeWidth={4} />
                <Clock x={620} y={400} r={110} t={t} speed={3} />
              </g>
              <g opacity={Q('319', 0.5)}>
                <circle cx={1300} cy={430} r={230} fill="rgba(8,10,20,0.7)" stroke={C.goldHi} strokeWidth={4} />
                <path d="M1190,330 Q1190,290 1230,290 L1370,290 Q1410,290 1410,330 L1410,420 Q1410,460 1370,460 L1260,460 L1220,500 L1225,460 Q1190,460 1190,420 Z" fill="none" stroke={C.goldHi} strokeWidth={8} />
                {[0, 1, 2].map((i) => <circle key={i} cx={1255 + i * 45} cy={375} r={11} fill={C.goldHi} opacity={0.4 + 0.6 * ((Math.floor(t * 4) % 3) === i ? 1 : 0)} />)}
              </g>
              <text x={620} y={590} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill={C.ink} opacity={P('319', 0.1)}>時間</text>
              <text x={1300} y={590} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill={C.ink} opacity={Q('319', 0.5)}>会話</text>
            </Svg>
          </Shot>

          {/* ===== 320〜321：話す時間が長いほど、好意が上がる ===== */}
          <Shot t={t} w={win('320', '321', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const up = Q('320', 0.25, 4.5);
              const talk = Math.floor(t * 2.2) % 2;
              return (
                <>
                  <Svg>
                    <Bust t={t} x={500} y={700} s={2.2} color={MAN} />
                    <Bust t={t} x={1060} y={700} s={2.2} color={WOMAN} female ph={2} bow={-0.1} />
                    {[0, 1, 2].map((i) => <circle key={i} cx={(talk ? 640 : 920) + (talk ? 1 : -1) * i * 34} cy={560 - i * 8} r={9 - i * 2} fill={C.goldHi} opacity={0.8} />)}
                    <Clock x={1560} y={240} r={100} t={t} speed={2 + 4 * up} />
                    {/* 好意の目盛り（数字なし） */}
                    <rect x={1510} y={380} width={100} height={440} rx={18} fill="rgba(8,10,20,0.8)" stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <rect x={1520} y={810 - 420 * (0.15 + 0.8 * up)} width={80} height={420 * (0.15 + 0.8 * up)} rx={12} fill={APP} opacity={0.85} style={{filter: `drop-shadow(0 0 12px ${APP})`}} />
                    <path d={`M1680,${760 - 300 * up} L1680,${560 - 300 * up} M1650,${600 - 300 * up} L1680,${560 - 300 * up} L1710,${600 - 300 * up}`} fill="none" stroke={C.key} strokeWidth={10} strokeLinecap="round" opacity={up > 0.05 ? 1 : 0} />
                    <text x={1560} y={870} textAnchor="middle" fontFamily={SANS} fontSize={32} fill={C.ink}>好意</text>
                  </Svg>
                  <Label o={P('320', 0.1) * (1 - P('321', 0, 0.3))} x={780} y={110} text="アメリカの実験：初対面の2人が話す" size={40} color={C.goldHi} font={SANS} />
                  <Say x={720} y={60} p={Q('321', 0.0)} lines={['この人は話を分かってくれる']} size={40} tail="r" />
                  <Say x={900} y={220} p={Q('321', 0.3)} lines={['一緒にいて心地いい']} size={40} tail="b" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 322〜325：画面で読む＝冷める ／ リアルで話す＝惹かれる ===== */}
          <Shot t={t} w={win('322', '325', 0.3, 0.3)} enter="whipL" exit="zoomOut" cam={[1.0, 1.04]}>
            {(() => {
              const cold = Q('323', 0.2, 2.2);
              const warm = Q('324', 0.2, 2.2);
              return (
                <>
                  <Svg>
                    <ellipse cx={480} cy={520} rx={460} ry={420} fill={COLD} opacity={0.1 * cold} style={{filter: 'blur(60px)'}} />
                    <ellipse cx={1440} cy={520} rx={460} ry={420} fill={APP} opacity={0.12 * warm} style={{filter: 'blur(60px)'}} />
                    <line x1={960} y1={90} x2={960} y2={900} stroke={C.gold} strokeWidth={3} opacity={0.6} />
                    {/* 左：スマホで文字を読む */}
                    <Fig t={t} x={430} y={880} s={2.0} color={WOMAN} female droop={0.4} reach={0.6} />
                    <g transform="translate(600,520) rotate(-8)">
                      <rect x={-80} y={-130} width={160} height={260} rx={20} fill="#0f1426" stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-58} y={-100 + i * 36} width={i % 2 ? 90 : 116} height={12} rx={6} fill="rgba(255,255,255,0.5)" />)}
                      {[0, 2, 4].map((i) => <circle key={i} cx={40} cy={-94 + i * 36} r={16} fill="none" stroke={NG} strokeWidth={4} opacity={Q('323', 0.25 + i * 0.08, 0.3)} />)}
                    </g>
                    <path d={`M800,${300} L800,${300 + 260 * cold} M770,${260 + 260 * cold} L800,${300 + 260 * cold} L830,${260 + 260 * cold}`} fill="none" stroke={COLD} strokeWidth={12} strokeLinecap="round" opacity={cold > 0.05 ? 1 : 0} />
                    {/* 右：顔を見て話す */}
                    <Fig t={t} x={1250} y={880} s={2.0} color={MAN} ph={1} lean={0.1} />
                    <Fig t={t} x={1560} y={880} s={2.0} color={WOMAN} female dir={-1} ph={2} lean={0.1 * warm} />
                    {warm > 0.2 && [0, 1, 2].map((i) => <Heart key={i} x={1400 + (i - 1) * 50} y={470 - ((t * 60 + i * 40) % 140)} s={0.7} o={warm * (1 - ((t * 60 + i * 40) % 140) / 140)} />)}
                    <path d={`M1760,${600} L1760,${600 - 260 * warm} M1730,${640 - 260 * warm} L1760,${600 - 260 * warm} L1790,${640 - 260 * warm}`} fill="none" stroke={APP} strokeWidth={12} strokeLinecap="round" opacity={warm > 0.05 ? 1 : 0} />
                  </Svg>
                  <Label o={P('322', 0.2)} x={480} y={100} text={<span style={{color: COLD}}>画面で文字を読む</span>} size={50} />
                  <Label o={P('322', 0.6)} x={1440} y={100} text={<span style={{color: APP2}}>リアルで顔を見て話す</span>} size={50} />
                  <Label o={cold} x={480} y={180} text="アラ探しをして、冷めていく" size={40} color={C.ink} />
                  <Label o={warm} x={1440} y={180} text="相手を理解して、惹かれていく" size={40} color={C.ink} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 326〜327：決定的なデータ。同じ授業を受ける男女（学期の初めと終わり） ===== */}
          <Shot t={t} w={win('326', '327', 0.3, 0.3)} enter="iris" exit="whipL" cam={[1.0, 1.06, 0, 0, 20, -10]}>
            {(() => {
              const seats = Array.from({length: 21}, (_, i) => ({r: Math.floor(i / 7), c: i % 7}));
              return (
                <>
                  <Svg>
                    <rect x={560} y={150} width={800} height={190} rx={10} fill="#16281e" stroke={C.gold} strokeWidth={5} opacity={P('327', 0)} />
                    <text x={960} y={265} textAnchor="middle" fontFamily={SERIFB} fontSize={56} fill="rgba(243,236,224,0.85)" opacity={P('327', 0.2)}>同じ授業</text>
                    {seats.map(({r, c}, i) => (
                      <Bust key={i} t={t} x={420 + c * 180 + (r % 2) * 40} y={520 + r * 130} s={0.55 + r * 0.06} color={i % 2 ? WOMAN : MAN} female={i % 2 === 1} ph={i * 0.7} o={P('327', 0.1 + i * 0.03, 0.3)} />
                    ))}
                  </Svg>
                  <Tag x={960} y={60} o={P('326', 0.1) * (1 - P('327', 0, 0.3))} text="さらに決定的なデータ" size={46} w={700} color={C.key} />
                  <Tag x={420} y={370} o={Q('327', 0.62)} text="学期の初め" size={38} w={360} />
                  <Tag x={1500} y={370} o={Q('327', 0.75)} text="学期の終わり" size={38} w={360} color={APP} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 328〜329：初めは全員が同じ人を高評価 → 終わりはバラバラ ===== */}
          <Shot t={t} w={win('328', '329', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const mix = ramp(t, S('329') + 0.2, S('329') + 1.6);
              return (
                <>
                  <Svg>
                    {Array.from({length: 6}, (_, c) => <Bust key={c} t={t} x={620 + c * 180} y={225} s={0.5} color={c % 2 ? MAN : WOMAN} female={c % 2 === 0} ph={c} />)}
                    {grid.map((row, ri) => (
                      <g key={ri}>
                        <Bust t={t} x={380} y={350 + ri * 112} s={0.38} color={GRAY} ph={ri * 1.3} />
                        {row.map((v, c) => {
                          const h = (v.s + (v.e - v.s) * mix) * 90;
                          const top = v.s + (v.e - v.s) * mix > 0.9;
                          return <rect key={c} x={590 + c * 180} y={380 + ri * 112 - h} width={60} height={h} rx={6} fill={top ? C.key : 'rgba(217,179,106,0.55)'} opacity={P('328', 0.1 + ri * 0.12, 0.3)} style={top ? {filter: `drop-shadow(0 0 10px ${C.key})`} : undefined} />;
                        })}
                      </g>
                    ))}
                    <rect x={2 * 180 + 560} y={170} width={120} height={720} rx={16} fill="none" stroke={C.key} strokeWidth={4} strokeDasharray="12 10" opacity={Q('328', 0.3) * (1 - mix)} />
                  </Svg>
                  <Label o={P('328', 0.1) * (1 - cl(mix * 2))} x={960} y={100} text={<span>学期の初め：評価が<span style={{color: C.key}}>ピタッと揃う</span></span>} size={46} />
                  <Label o={cl(mix * 2 - 1)} x={960} y={100} text={<span>学期の終わり：評価が<span style={{color: C.key}}>バラバラ</span></span>} size={46} />
                  <Tag x={1660} y={140} o={Q('328', 0.6) * (1 - mix)} text="スペック表" size={36} w={300} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 330：スペック表はゴミ箱行き → 「私にとっては、この人がいい」 ===== */}
          <Shot t={t} w={win('330', '330', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const toss = Q('330', 0.15, 0.6);
              const lid = fadeWin(t, at('330', 0.1), at('330', 0.4), 0.15);
              const pair = Q('330', 0.72, 0.5);
              const px = 560 + 360 * out3(toss), py = 380 + 320 * toss * toss;
              return (
                <>
                  <Svg>
                    <Trash x={920} y={800} s={1.0} lid={lid} />
                    <Fig t={t} x={1420} y={880} s={1.9} color={MAN} o={pair} />
                    <Fig t={t} x={1680} y={880} s={1.9} color={WOMAN} female dir={-1} ph={2} o={pair} lean={0.15} />
                    {pair > 0.3 && <Heart x={1550} y={420 + Math.sin(t * 3) * 8} s={1.3} o={pair} />}
                  </Svg>
                  {toss < 1 && (
                    <div style={{position: 'absolute', left: px - 180, top: py - 200, width: 360, padding: '22px 30px', borderRadius: 12, background: 'rgba(243,236,224,0.94)', color: '#2a2016',
                      transform: `rotate(${toss * 200}deg) scale(${1 - 0.75 * toss})`, opacity: 1 - ramp(t, at('330', 0.15) + 0.5, at('330', 0.15) + 0.6)}}>
                      <div style={{fontFamily: SANS, fontSize: 36, letterSpacing: 6, borderBottom: '2px solid #2a2016', paddingBottom: 8}}>スペック表</div>
                      {['顔', '若さ', '年収'].map((s) => <div key={s} style={{fontFamily: SERIFB, fontSize: 34, marginTop: 12}}>□ {s}</div>)}
                    </div>
                  )}
                  <Say x={1550} y={160} p={pair} lines={['私にとっては、', 'この人がいい']} size={40} tail="b" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 331：出会ってすぐ＝見た目がそっくり／時間をかけて＝釣り合いは関係なし ===== */}
          <Shot t={t} w={win('331', '331', 0.3, 0.3)} enter="whipL" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const r = Q('331', 0.45, 0.6);
              const bar = (x: number, h: number, o: number, col: string) => (
                <g opacity={o}>
                  <rect x={x - 22} y={500} width={44} height={300} rx={10} fill="rgba(8,10,20,0.7)" stroke="rgba(255,245,230,0.35)" strokeWidth={2} />
                  <rect x={x - 16} y={794 - 288 * h} width={32} height={288 * h} rx={8} fill={col} />
                </g>
              );
              return (
                <>
                  <Svg>
                    <line x1={960} y1={90} x2={960} y2={900} stroke={C.gold} strokeWidth={3} opacity={0.6} />
                    <Fig t={t} x={400} y={880} s={1.6} color={MAN} o={P('331', 0.1)} />
                    <Fig t={t} x={600} y={880} s={1.6} color={WOMAN} female dir={-1} ph={2} o={P('331', 0.1)} />
                    {bar(250, 0.72, P('331', 0.4), C.gold)}
                    {bar(750, 0.72, P('331', 0.4), C.gold)}
                    <text x={500} y={470} textAnchor="middle" fontFamily={SERIF} fontSize={90} fill={C.goldHi} opacity={P('331', 0.8)}>＝</text>
                    <Fig t={t} x={1340} y={880} s={1.6} color={MAN} o={r} ph={1} />
                    <Fig t={t} x={1540} y={880} s={1.6} color={WOMAN} female dir={-1} ph={3} o={r} lean={0.15} />
                    {bar(1190, 0.85, r, APP)}
                    {bar(1690, 0.4, r, APP)}
                    {r > 0.3 && <Heart x={1440} y={440 + Math.sin(t * 3) * 8} s={1.2} o={r} />}
                  </Svg>
                  <Label o={P('331', 0.1)} x={480} y={90} text="出会ってすぐ付き合った" size={44} color={C.goldHi} />
                  <Label o={P('331', 0.5)} x={480} y={170} text="見た目のレベルがそっくり" size={36} color={C.dim} font={SANS} />
                  <Label o={r} x={1440} y={90} text="友人から時間をかけて付き合った" size={40} color={APP2} />
                  <Label o={Q('331', 0.7)} x={1440} y={170} text="見た目の釣り合いは、ほぼ関係なし" size={36} color={C.ink} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 332：スピードデート ===== */}
          <Shot t={t} w={win('332', '332', 0.3, 0.25)} enter="whipL" exit="fade" cam={[1.0, 1.06]}>
            <Svg>
              {[0, 1, 2].map((i) => (
                <g key={i} opacity={P('332', 0.1 + i * 0.2, 0.3)}>
                  <rect x={300 + i * 480 - 90} y={700} width={180} height={18} rx={6} fill="#2a2234" stroke={C.gold} strokeWidth={2} />
                  <Bust t={t} x={300 + i * 480 - 120} y={640} s={0.8} color={MAN} ph={i} />
                  <Bust t={t} x={300 + i * 480 + 120} y={640} s={0.8} color={WOMAN} female ph={i + 2} />
                </g>
              ))}
              <Clock x={960} y={290} r={110} t={t} speed={8} />
            </Svg>
            <Label o={P('332', 0)} x={960} y={60} text="スピードデートの実験" size={50} color={C.goldHi} />
          </Shot>

          {/* ===== 333：理想の条件100項目以上 → 誰に惹かれるかは予測できない ===== */}
          <Shot t={t} w={win('333', '333', 0.2, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const pick = Q('333', 0.62, 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: 170, top: 70, width: 640, height: 760, borderRadius: 14, background: 'rgba(243,236,224,0.94)', overflow: 'hidden'}}>
                    <div style={{fontFamily: SANS, fontSize: 36, letterSpacing: 6, color: '#2a2016', padding: '24px 34px 10px'}}>理想の条件</div>
                    <div style={{position: 'absolute', left: 34, right: 34, top: 90 - ((t - S('333')) * 70) % 60}}>
                      {Array.from({length: 14}, (_, i) => (
                        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, height: 60}}>
                          <div style={{width: 30, height: 30, border: '3px solid #2a2016', borderRadius: 4, background: (t - S('333')) * 4 > i ? '#2a2016' : undefined}} />
                          <div style={{height: 12, width: 260 + ((i * 97) % 180), borderRadius: 6, background: 'rgba(42,32,22,0.35)'}} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{position: 'absolute', left: 170, width: 640, top: 590}}>
                    <div style={{padding: '10px 0', background: 'rgba(8,10,20,0.85)', borderRadius: 14, border: `2px solid ${C.goldHi}`}}>
                      <CountUp t={t} a={S('333') + 0.3} to={100} unit="項目以上" size={110} />
                    </div>
                  </div>
                  <Svg>
                    {[1180, 1440, 1700].map((x, i) => (
                      <g key={x}>
                        <Fig t={t} x={x} y={860} s={1.6} color={MAN} ph={i * 1.4} o={P('333', 0.2 + i * 0.15)} />
                        <text x={x} y={460} textAnchor="middle" fontFamily={SERIF} fontSize={70} fill={C.goldHi} opacity={P('333', 0.4 + i * 0.15) * (i === 0 && pick > 0 ? 1 - pick : 1)}>？</text>
                      </g>
                    ))}
                    {pick > 0 && <Heart x={1180} y={430 + Math.sin(t * 4) * 6} s={1.1} o={pick} />}
                  </Svg>
                  <Label o={Q('333', 0.75)} x={1440} y={140} text={<span>まったく<span style={{color: C.key}}>予測できない</span></span>} size={50} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 334：97の研究をまとめた分析 ===== */}
          <Shot t={t} w={win('334', '334', 0.25, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const p = out3(cl((t - S('334') - 0.2) / 1.4));
              const n = Math.round(97 * p);
              return (
                <>
                  <Svg>
                    {Array.from({length: 97}, (_, i) => {
                      const c = i % 10, r = Math.floor(i / 10);
                      return <rect key={i} x={1060 + c * 64} y={150 + r * 66} width={50} height={56} rx={4} fill={i < n ? 'rgba(243,236,224,0.9)' : 'rgba(255,255,255,0.06)'} stroke={i < n ? C.gold : 'rgba(255,255,255,0.1)'} strokeWidth={2} />;
                    })}
                  </Svg>
                  <div style={{position: 'absolute', left: 120, width: 820, top: 220}}>
                    <CountUp t={t} a={S('334') + 0.2} to={97} unit="の研究" label="まとめた分析" size={200} />
                  </div>
                  <Tag x={530} y={600} o={Q('334', 0.6)} text="結論は同じ" size={48} w={500} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 335：画面で選ぶ「理想の男」 ≠ リアルで落ちる「本命の男」 ===== */}
          <Shot t={t} w={win('335', '335', 0.3, 0.3)} enter="zoom" exit="iris" cam={[1.0, 1.05]}>
            <BigPhone x={520} y={500} s={0.78}>
              <AppBar />
              <ProfileCard t={t} name="理想の男" hideAge mood="ok" lines={['条件：すべて合格']} />
            </BigPhone>
            <Svg>
              <text x={960} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={180} fill={C.key} opacity={P('335', 0.5)} style={{filter: `drop-shadow(0 0 20px ${C.key})`}}>≠</text>
              <ellipse cx={1420} cy={560} rx={260} ry={340} fill={C.goldHi} opacity={0.12 + 0.04 * Math.sin(t * 3)} style={{filter: 'blur(40px)'}} />
              <Fig t={t} x={1420} y={880} s={2.6} color="#ffe2a8" o={P('335', 0.3)} />
            </Svg>
            <Label o={P('335', 0.1)} x={520} y={100} text="画面で選ぶ「理想の男」" size={40} color={APP2} />
            <Label o={P('335', 0.3)} x={1420} y={100} text="リアルで落ちる「本命の男」" size={40} color={C.goldHi} />
          </Shot>

          {/* ===== 336〜337：このチャンネルの見立て。時間を味方につけた恋 ===== */}
          <Shot t={t} w={win('336', '337', 0.3, 0.3)} enter="iris" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const sand = ramp(t, S('337'), E('337') + 0.3);
              const near = Q('337', 0.2, 3);
              return (
                <>
                  <Svg>
                    <g opacity={P('336', 0) * (1 - P('337', 0, 0.4))}>
                      <circle cx={960} cy={420} r={170} fill="rgba(8,10,20,0.6)" stroke={C.goldHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 24px ${C.gold})`}} />
                      <circle cx={960} cy={420} r={145} fill="none" stroke={C.gold} strokeWidth={2} />
                      <text x={960} y={455} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill={C.goldHi}>見立て</text>
                    </g>
                    <g opacity={P('337', 0, 0.4)}>
                      <Hourglass x={960} y={480} s={1.1} p={sand} t={t} />
                      <Fig t={t} x={460 + 160 * near} y={880} s={1.8} color={MAN} walk={near < 1 ? 0.6 : 0} />
                      <Fig t={t} x={1460 - 160 * near} y={880} s={1.8} color={WOMAN} female dir={-1} ph={2} walk={near < 1 ? 0.6 : 0} />
                    </g>
                  </Svg>
                  <Label o={P('336', 0.2) * (1 - P('337', 0, 0.4))} x={960} y={660} text="このチャンネルの見立て" size={52} color={C.ink} />
                  <Label o={Q('337', 0.45)} x={960} y={60} text={<span>年上の男が勝つ恋＝<span style={{color: C.key}}>「時間」を味方につけた恋</span></span>} size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 338〜339：何度も話す・何度か食事 → 年齢の数字がどうでもよくなる ===== */}
          <Shot t={t} w={win('338', '339', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const panels = [0, 1, 2, 3, 4, 5].map((i) => ({x: 260 + i * 280, work: i < 3, p: i < 3 ? Q('338', 0.05 + i * 0.12) : Q('338', 0.5 + (i - 3) * 0.12)}));
              const fade44 = Q('339', 0.3, 1.4);
              const shine = Q('339', 0.5, 1.2);
              return (
                <>
                  {panels.map((pn, i) => pn.p > 0 && (
                    <div key={i} style={{position: 'absolute', left: pn.x - 120, top: 130, width: 240, height: 170, opacity: pn.p, borderRadius: 16, background: 'rgba(8,10,20,0.75)', border: `2px solid ${pn.work ? C.gold : APP}`,
                      transform: `translateY(${(1 - pn.p) * 30}px)`}}>
                      <svg width={240} height={170} style={{position: 'absolute'}}>
                        {pn.work ? (
                          <g>
                            <rect x={40} y={120} width={160} height={10} fill={C.gold} />
                            <path d="M80,60 Q80,40 100,40 L150,40 Q170,40 170,60 L170,80 Q170,100 150,100 L110,100 L95,115 L98,100 Q80,100 80,80 Z" fill="none" stroke={C.goldHi} strokeWidth={4} />
                          </g>
                        ) : (
                          <g><Fork x={120} y={85} s={1.0} color={APP2} /></g>
                        )}
                      </svg>
                      <div style={{position: 'absolute', right: 12, bottom: 6, fontFamily: SANS, fontSize: 26, color: C.dim}}>{(i % 3) + 1}回目</div>
                    </div>
                  ))}
                  <Label o={Q('338', 0.1)} x={540} y={320} text="職場で何度も話す" size={36} color={C.goldHi} font={SANS} />
                  <Label o={Q('338', 0.55)} x={1380} y={320} text="紹介で何度か食事をする" size={36} color={APP2} font={SANS} />
                  <Svg>
                    <ellipse cx={960} cy={720} rx={220 * (0.5 + shine)} ry={300} fill={C.goldHi} opacity={0.2 * shine} style={{filter: 'blur(40px)'}} />
                    <Fig t={t} x={960} y={930} s={2.0} color={shine > 0.5 ? '#ffe2a8' : MAN} o={P('339', 0)} />
                  </Svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: SERIF, fontSize: 120, color: C.ink, opacity: P('339', 0) * (1 - fade44), filter: `blur(${fade44 * 18}px)`, transform: `scale(${1 + 0.4 * fade44})`}}>44歳</div>
                  <Label o={shine} x={1300} y={480} text={<span>あなたという男の<span style={{color: C.key}}>中身</span></span>} size={44} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 340〜341：「40代は絶対ムリ」→ 会って話した40代にコロッと落ちる ===== */}
          <Shot t={t} w={win('340', '341', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -30]}>
            {(() => {
              const come = Q('340', 0.4, 1.2);
              const fall = Q('340', 0.7, 0.6);
              return (
                <>
                  <Svg>
                    <Fig t={t} x={620} y={900} s={2.2} color={WOMAN} female ph={2} lean={0.2 * fall} />
                    <Fig t={t} x={1500 - 420 * come} y={900} s={2.2} color={MAN} dir={-1} walk={come > 0 && come < 1 ? 0.7 : 0} o={come > 0 ? 1 : 0} />
                    {fall > 0.2 && [0, 1, 2].map((i) => <Heart key={i} x={700 + i * 50} y={420 - ((t * 60 + i * 40) % 140)} s={0.7} o={fall * (1 - ((t * 60 + i * 40) % 140) / 140)} />)}
                  </Svg>
                  <div style={{position: 'absolute', left: 620, top: 150, transform: 'translateX(-50%)'}}>
                    <Say x={0} y={0} p={P('340', 0)} lines={['40代は絶対ムリ']} size={46} think />
                    {fall > 0 && <div style={{position: 'absolute', left: -190, top: 66, width: 380 * fall, height: 8, background: C.crimsonHi, transform: 'rotate(-8deg)', boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
                  </div>
                  <Tag x={1460} y={120} o={P('341', 0.1)} text="珍しいことではない" size={38} w={520} />
                  <Tag x={1460} y={220} o={Q('341', 0.5)} text="女性の嘘でもない" size={38} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 342：年齢の壁は、会う前の頭の中にしかない ===== */}
          <Shot t={t} w={win('342', '342', 0.3, 0.3)} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <Svg>
              <g transform="translate(960,520)">
                <path d="M-160,260 L-160,120 Q-260,60 -250,-60 Q-240,-240 -40,-260 Q160,-270 200,-110 Q215,-60 250,0 L210,20 Q220,90 180,110 L120,110 L120,260 Z" fill="rgba(217,210,195,0.18)" stroke="rgba(243,236,224,0.5)" strokeWidth={4} />
                {Array.from({length: 12}, (_, i) => {
                  const r = Math.floor(i / 4), c = i % 4;
                  return <rect key={i} x={-170 + c * 80 + (r % 2) * 40} y={-150 + r * 50} width={74} height={44} rx={4} fill="#7a3a2a" stroke="#c46a4a" strokeWidth={2} opacity={0.9} />;
                })}
              </g>
            </Svg>
          </Shot>

          {/* ===== 343：アプリは「時間」をゼロにする ===== */}
          <Shot t={t} w={win('343', '343', 0.3, 0.3)} enter="whipL" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const drain = Q('343', 0.45, 1.0);
              return (
                <>
                  <Svg>
                    <rect x={360} y={420} width={1200} height={130} rx={30} fill="rgba(8,10,20,0.8)" stroke="rgba(255,245,230,0.5)" strokeWidth={4} />
                    <rect x={372} y={432} width={1176 * (1 - drain)} height={106} rx={22} fill={C.goldHi} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                    <Clock x={260} y={485} r={80} t={t} speed={2 * (1 - drain)} />
                    <text x={1660} y={520} fontFamily={SERIF} fontSize={110} fill={drain > 0.9 ? C.key : C.dim} opacity={drain}>0</text>
                  </Svg>
                  <Label o={P('343', 0)} x={960} y={250} text={<span>マッチングアプリは「時間」を<span style={{color: C.key}}>ゼロにする場所</span></span>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 344：スペック表で採点されるだけで試合終了のホイッスル ===== */}
          <Shot t={t} w={win('344', '344', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const whistle = Q('344', 0.62, 0.3);
              return (
                <>
                  <div style={{position: 'absolute', left: 260, top: 160, width: 600, padding: '30px 40px', borderRadius: 14, background: 'rgba(243,236,224,0.94)', color: '#2a2016'}}>
                    <div style={{fontFamily: SANS, fontSize: 40, letterSpacing: 8, borderBottom: '3px solid #2a2016', paddingBottom: 12}}>スペック表</div>
                    {['若さ', '見た目'].map((s, i) => (
                      <div key={s} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: SERIFB, fontSize: 52, marginTop: 26}}>
                        <span>{s}</span>
                        <span style={{color: NG, fontSize: 70, opacity: Q('344', 0.3 + i * 0.12, 0.25), transform: `scale(${1 + (1 - Q('344', 0.3 + i * 0.12, 0.25))})`, display: 'inline-block'}}>×</span>
                      </div>
                    ))}
                    <div style={{fontFamily: SANS, fontSize: 30, marginTop: 30, color: '#6a5a46'}}>全員、同じ表で採点</div>
                  </div>
                  <Svg>
                    <g transform={`translate(1360,420) rotate(${-10 + Math.sin(t * 30) * 4 * whistle})`} opacity={P('344', 0.3)}>
                      <path d="M-150,-40 L40,-40 Q120,-40 120,40 Q120,120 40,120 Q-40,120 -40,40 L-150,40 Z" fill="#c9ced8" stroke="#fff" strokeWidth={4} />
                      <circle cx={40} cy={40} r={34} fill="#5a6070" />
                      <circle cx={-172} cy={0} r={24} fill="none" stroke="#fff" strokeWidth={6} />
                    </g>
                    {whistle > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${1520 + i * 40},${300 - i * 30} q${30},${-30} ${60},0`} fill="none" stroke={C.goldHi} strokeWidth={6} opacity={whistle * (0.5 + 0.5 * Math.sin(t * 20 + i))} />)}
                  </Svg>
                  <Stamp x={1360} y={700} p={Q('344', 0.72, 0.3)} text="試合終了" size={80} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 345：同世代フィルターで一括削除 → 先制パンチの前に数字で正体を暴かれる ===== */}
          <Shot t={t} w={win('345', '345', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const del = Q('345', 0.24, 0.5);
              const block = Q('345', 0.62, 0.4);
              const fly = Q('345', 0.5, 0.5);
              return (
                <>
                  {Array.from({length: 6}, (_, i) => {
                    const c = i % 3, r = Math.floor(i / 3);
                    return <MiniCard key={i} x={250 + c * 210 - 900 * del * del} y={340 + r * 280} w={180} h={240} name={i === 4 ? 'Kさん' : ''} age={i === 4 ? '44歳' : undefined} glow={i === 4 ? 0.6 : 0} o={P('345', 0) * (1 - del)} rot={-30 * del} />;
                  })}
                  <Label o={P('345', 0) * (1 - del)} x={460} y={120} text="同世代フィルター" size={40} color={APP2} font={SANS} />
                  <Label o={del * (1 - block)} x={460} y={420} text="一括削除" size={80} color={NG} font={SERIF} />
                  <Svg>
                    <Glove x={900 + 380 * out3(fly) - 60 * block} y={460} s={1.1} o={fly} rot={-4 + 10 * block} />
                    <rect x={1420} y={280} width={330} height={360} rx={24} fill={`rgba(255,90,30,${0.15 * block})`} stroke={C.key} strokeWidth={6} opacity={block} />
                  </Svg>
                  <div style={{position: 'absolute', left: 1585, top: 380, transform: `translateX(-50%) scale(${1.6 - 0.6 * out3(block)})`, fontFamily: SERIF, fontSize: 110, color: C.key, opacity: block, textShadow: '0 0 40px rgba(255,90,30,0.8)', whiteSpace: 'nowrap'}}>44歳</div>
                  <Label o={block} x={1585} y={680} text="数字で正体を暴かれる" size={38} color={C.ink} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 346：だから40代はボロ負け ===== */}
          <Shot t={t} w={win('346', '346', 0.3, 0.3)} enter="fade" exit="fade" cam={[1.0, 1.06]}>
            <Svg>
              <Fig t={t} x={960} y={900} s={2.4} color={MAN} droop={0.9} />
              {rain.map((r, i) => {
                const y = ((t - S('346') + r.d) * r.v) % 900;
                return <XMark key={i} x={r.x} y={y} p={1} r={30 * r.s} />;
              })}
            </Svg>
          </Shot>

          {/* ===== 347〜350：逆に言えば、勝てる条件は3つ ===== */}
          <Shot t={t} w={win('347', '350', 0.3, 0.6)} enter="iris" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const conds = [['年齢の数字より先に、', '「大人の雰囲気」を見せられる'], ['「おじさん」のラベルより先に、', '一人の男として見てもらえる'], ['さっさと', '画面の外へ連れ出せる']];
              const ids = ['347', '348', '349'];
              const win3 = P('350', 0, 0.6);
              return (
                <>
                  <Label o={P('347', 0)} x={960} y={95} text={<span>逆に言えば、<span style={{color: C.key}}>勝てる条件</span>は3つ</span>} size={54} />
                  {conds.map((c, i) => {
                    const p = P(ids[i], 0.1, 0.5);
                    return p > 0 ? (
                      <div key={i} style={{position: 'absolute', left: 300, top: 210 + i * 210, width: 1320, height: 170, opacity: cl(p * 1.6), transform: `translateX(${(1 - out3(p)) * 80}px)`, display: 'flex', alignItems: 'center', gap: 40,
                        padding: '0 44px', borderRadius: 18, background: 'rgba(8,10,20,0.78)', border: `2px solid ${win3 > 0.5 ? C.goldHi : C.gold}`, boxShadow: win3 > 0 ? `0 0 ${30 * win3}px rgba(255,214,150,0.45)` : undefined}}>
                        <svg width={100} height={100}>
                          <circle cx={50} cy={50} r={44} fill="none" stroke={C.goldHi} strokeWidth={5} />
                          <path d="M28,52 L44,68 L74,34" fill="none" stroke={C.key} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - P(ids[i], 0.6, 0.4))} />
                        </svg>
                        <div>
                          <div style={{fontFamily: SANS, fontSize: 32, color: C.dim, whiteSpace: 'nowrap'}}>{c[0]}</div>
                          <div style={{fontFamily: SERIFB, fontSize: 52, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{c[1]}</div>
                        </div>
                      </div>
                    ) : null;
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 401〜402：見立てとして言い切る。勝負になるアプリは2つだけ ===== */}
          <Shot t={t} w={win('401', '402', 0.3, 0.3)} enter="zoom" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const rise = P('402', 0.4, 0.8);
              return (
                <>
                  <Svg>
                    <g opacity={P('401', 0) * (1 - P('402', 0, 0.4))}>
                      <circle cx={960} cy={420} r={170} fill="rgba(8,10,20,0.6)" stroke={C.goldHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 24px ${C.gold})`}} />
                      <text x={960} y={455} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill={C.goldHi}>見立て</text>
                    </g>
                  </Svg>
                  <Label o={P('401', 0.3) * (1 - P('402', 0, 0.4))} x={960} y={660} text="はっきり言い切ります" size={56} />
                  {[0, 1, 2, 3, 4].map((i) => {
                    const two = i === 1 || i === 3;
                    return <AppTile key={i} x={260 + i * 350} y={500 - (two ? 120 * rise : 0)} name="？" w={280} h={200} size={90} o={P('402', 0.1 + i * 0.08)} glow={two ? rise : 0} dim={two ? 0 : rise} />;
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 403：東カレデートと、Tinder ===== */}
          <Shot t={t} w={win('403', '403', 0.3, 0.3)} enter="punch" exit="fade" cam={[1.0, 1.04]}>
            <AppTile x={600} y={460} name="東カレデート" w={560} h={240} size={66} glow={P('403', 0, 0.4)} />
            <AppTile x={1320} y={460} name="Tinder" w={560} h={240} size={72} glow={P('403', 0.6, 0.4)} />
            <Svg>
              {[600, 1320].map((x, i) => <Burst key={x} x={x} y={460} r={340 * P('403', i * 0.6, 0.4)} o={0.15 * (1 - P('403', i * 0.6 + 0.4, 0.6))} />)}
            </Svg>
          </Shot>

          {/* ===== 404〜405：東カレデート＝入会に審査がある場。年上の落ち着き・経済力・余裕を探す女性 ===== */}
          <Shot t={t} w={win('404', '405', 0.3, 0.3)} enter="whipL" exit="whipL" cam={[1.0, 1.05, 0, -40]}>
            {(() => {
              const walk = Q('404', 0.3, 2.6);
              return (
                <>
                  <AppTile x={960} y={110} name="東カレデート" w={440} h={90} size={42} glow={0.5} />
                  <Svg>
                    {/* 審査の門 */}
                    <g opacity={P('404', 0)}>
                      <rect x={540} y={360} width={40} height={540} fill="#3a2e1c" stroke={C.gold} strokeWidth={3} />
                      <rect x={760} y={360} width={40} height={540} fill="#3a2e1c" stroke={C.gold} strokeWidth={3} />
                      <rect x={500} y={300} width={340} height={80} rx={10} fill="#3a2e1c" stroke={C.goldHi} strokeWidth={4} />
                      <text x={670} y={355} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={C.goldHi} letterSpacing={6}>入会審査</text>
                    </g>
                    <Fig t={t} x={360 + 420 * walk} y={900} s={2.0} color={MAN} walk={walk > 0 && walk < 1 ? 0.7 : 0} />
                    {[1260, 1480, 1700].map((x, i) => <Fig key={x} t={t} x={x} y={900} s={1.8} color={WOMAN} female dir={-1} ph={i * 1.7} o={Q('405', 0.0 + i * 0.1)} />)}
                  </Svg>
                  <Stamp x={670} y={540} p={Q('404', 0.65, 0.3)} text="通過" size={60} color={OK} rot={-10} />
                  {['落ち着き', '経済力', '余裕'].map((s, i) => <Tag key={s} x={1260 + i * 220} y={300 + (i % 2) * 90} o={Q('405', 0.35 + i * 0.13)} text={s} size={36} w={220} color={C.goldHi} />)}
                  <Label o={Q('405', 0.75)} x={1480} y={180} text="年上の魅力を探しに来ている" size={38} color={C.ink} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 406〜407：40代が「減点」から「加点」に裏返る ===== */}
          <Shot t={t} w={win('406', '407', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const flip = Q('406', 0.5, 0.6);
              const plus = flip > 0.5;
              const ang = flip * 180;
              return (
                <>
                  <Label o={P('406', 0)} x={960} y={70} text="40代という年齢" size={60} color={C.ink} />
                  <div style={{position: 'absolute', left: 960 - 330, top: 200, width: 660, height: 520, borderRadius: 30, transform: `perspective(1600px) rotateY(${plus ? ang - 180 : ang}deg)`,
                    background: plus ? 'linear-gradient(160deg, rgba(60,44,20,0.95), rgba(16,12,8,0.95))' : 'linear-gradient(160deg, rgba(60,14,20,0.95), rgba(16,8,10,0.95))', border: `4px solid ${plus ? C.goldHi : NG}`,
                    boxShadow: `0 0 60px ${plus ? 'rgba(255,214,150,0.45)' : 'rgba(255,77,77,0.45)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: P('406', 0.1)}}>
                    <div style={{fontFamily: SERIF, fontSize: 260, lineHeight: 1, color: plus ? C.goldHi : NG, textShadow: `0 0 40px ${plus ? C.goldHi : NG}`}}>{plus ? '＋' : '－'}</div>
                    <div style={{fontFamily: SERIFB, fontSize: 46, color: C.ink, marginTop: 30, whiteSpace: 'nowrap'}}>{plus ? '「頼れる大人の男」の加点' : '「おじさん」の減点'}</div>
                  </div>
                  <Svg>
                    {plus && <Fig t={t} x={1580} y={900} s={2.0} color="#ffe2a8" o={flip} />}
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 408〜410：Tinder＝写真を見て直感でスワイプ。絞り込み検索の作りではない ===== */}
          <Shot t={t} w={win('408', '410', 0.3, 0.3)} enter="whipL" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const s1 = Q('409', 0.3, 0.45), s2 = Q('409', 0.55, 0.45);
              return (
                <>
                  <BigPhone x={960} y={480} s={0.95} glow={0.4}>
                    <AppBar title="Tinder" />
                    <ProfileCard t={t} name="Tさん" mood="ok" lines={['写真が主役']} ph={3} hideAge />
                    <ProfileCard t={t} name="Sさん" mood="selfie" lines={['写真が主役']} swipe={-s2} ph={2} hideAge />
                    <ProfileCard t={t} name="Rさん" mood="plain" lines={['写真が主役']} swipe={s1} ph={1} hideAge />
                    <SwipeFinger p={s1} dir={1} />
                    <SwipeFinger p={s2} dir={-1} />
                  </BigPhone>
                  <AppTile x={400} y={140} name="Tinder" w={360} h={130} size={60} glow={P('408', 0, 0.4)} />
                  <Label o={Q('409', 0.1)} x={400} y={300} text="写真を見て、直感で" size={40} />
                  <Svg>
                    <g opacity={Q('409', 0.25)}>
                      <text x={300} y={470} textAnchor="middle" fontFamily={SERIF} fontSize={90} fill={s2 > 0.3 ? NG : C.dim}>←</text>
                      <text x={500} y={470} textAnchor="middle" fontFamily={SERIF} fontSize={90} fill={s1 > 0.3 ? OK : C.dim}>→</text>
                    </g>
                    <g transform="translate(1520,420)" opacity={P('410', 0.1)}>
                      <circle r={150} fill="rgba(8,10,20,0.7)" stroke={C.dim} strokeWidth={3} />
                      {[-50, 0, 50].map((y, i) => (
                        <g key={y}><line x1={-80} y1={y} x2={80} y2={y} stroke={C.ink} strokeWidth={6} strokeLinecap="round" /><circle cx={[-30, 40, -10][i]} cy={y} r={14} fill={C.ink} /></g>
                      ))}
                      <XMark x={0} y={0} p={P('410', 0.8, 0.4)} r={100} />
                    </g>
                  </Svg>
                  <Label o={P('410', 0.3)} x={1520} y={620} text="細かい絞り込み検索" size={36} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 411〜413：年齢の数字ではなく写真の雰囲気 → 年齢はあとから → 画面から先制パンチ ===== */}
          <Shot t={t} w={win('411', '413', 0.3, 0.3)} enter="whipL" exit="zoomOut" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const ageLate = Q('412', 0.75, 0.5);
              const punch = P('413', 0.2, 0.7);
              return (
                <>
                  <BigPhone x={620} y={480} s={0.95} glow={0.3 + 0.5 * punch}>
                    <AppBar title="Tinder" />
                    <ProfileCard t={t} name="Kさん" mood="ok" lines={['写真の雰囲気が先']} ageGlow={0} hideAge={ageLate <= 0} ph={4} />
                    <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 400, borderRadius: 26, boxShadow: `inset 0 0 ${40 + 20 * Math.sin(t * 3)}px rgba(255,214,150,${0.5 * P('411', 0.2)})`}} />
                  </BigPhone>
                  <Tag x={1350} y={150} o={P('411', 0.2)} text="1. 写真の雰囲気" size={52} w={620} color={C.goldHi} />
                  <Tag x={1350} y={290} o={Q('411', 0.3)} text="年齢の数字" size={36} w={400} color={GRAY} strike={Q('411', 0.45, 0.3) * (1 - ageLate)} />
                  {ageLate > 0 && <Tag x={1350} y={290} o={ageLate} text="2. 年齢は、あとから" size={38} w={500} color={C.gold} />}
                  <Svg>
                    <Fig t={t} x={1620} y={900} s={1.7} color={WOMAN} female dir={-1} ph={2} o={P('412', 0)} lean={0.15} />
                    {punch > 0 && <Glove x={700 + 500 * out3(punch)} y={600} s={0.9} o={punch} />}
                    <Burst x={1260} y={600} r={160 * ramp(t, S('413') + 0.8, S('413') + 1.2)} o={ramp(t, S('413') + 0.8, S('413') + 1.0) * (1 - ramp(t, S('413') + 1.4, S('413') + 2.0))} />
                  </Svg>
                  <Say x={1500} y={430} p={P('412', 0.1) * (1 - P('413', 0, 0.3))} lines={['この人、色気があって', 'いいな']} size={36} tail="r" think />
                  <Label o={P('413', 0.6)} x={1350} y={430} text={<span>リアルに近い<span style={{color: C.key}}>「先制パンチ」</span></span>} size={46} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 414〜416：タップル・with・ペアーズ ＝ 竹槍で戦車に突っ込む ===== */}
          <Shot t={t} w={win('414', '416', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const names = ['タップル', 'with', 'ペアーズ'];
              const ks = [0.25, 0.52, 0.7];
              const charge = P('415', 0.1, 3.5);
              return (
                <>
                  {names.map((n, i) => <AppTile key={n} x={480 + i * 480} y={140} name={n} w={360} h={130} size={50} o={Q('414', ks[i])} cross={P('416', 0.1 + i * 0.15, 0.4)} />)}
                  <Svg>
                    <g opacity={P('414', 0.3)}>
                      <line x1={160} y1={880} x2={1800} y2={880} stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                      <g opacity={P('415', 0)}><Tank x={1420} y={760} s={1.1} t={t} /></g>
                      <g transform={`translate(${380 + 360 * charge},0)`}>
                        <Fig t={t} x={0} y={880} s={1.7} color={MAN} walk={charge > 0 && charge < 1 ? 1 : 0} lean={0.3 * P('415', 0)} />
                        <line x1={-40} y1={700} x2={260} y2={600} stroke="#c9b26a" strokeWidth={10} strokeLinecap="round" />
                        <path d="M250,603 L300,586 L262,620 Z" fill="#e8dcc4" />
                      </g>
                    </g>
                  </Svg>
                  <Stamp x={960} y={480} p={P('416', 0.5, 0.3)} text="負け確定" size={100} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 417：若い世代が同年代を条件と価値観で探す場所 ===== */}
          <Shot t={t} w={win('417', '417', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06]}>
            <Svg>
              {[0, 1, 2, 3].map((i) => (
                <g key={i} opacity={P('417', 0.1 + i * 0.15)}>
                  <Fig t={t} x={330 + i * 420} y={880} s={1.5} color={i % 2 ? '#bfe7d8' : '#d6dcff'} ph={i} />
                  <Fig t={t} x={430 + i * 420} y={880} s={1.5} color={WOMAN} female dir={-1} ph={i + 2} />
                </g>
              ))}
            </Svg>
            <Label o={P('417', 0)} x={960} y={80} text={<span>若い世代が、<span style={{color: C.key}}>同年代</span>を探す場所</span>} size={52} />
            {['条件', '価値観'].map((s, i) => <Tag key={s} x={760 + i * 400} y={200} o={Q('417', 0.55 + i * 0.12)} text={s} size={40} w={300} color={APP} />)}
          </Shot>

          {/* ===== 418：最初から「恋愛対象外フォルダ」。課金しても抜け出せない ===== */}
          <Shot t={t} w={win('418', '418', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const suck = Q('418', 0.1, 0.5);
              const lid = Q('418', 0.32, 0.3);
              const coins = Q('418', 0.55, 1.6);
              return (
                <>
                  <Svg>
                    <NGFolder x={960} y={560} s={1.9} fill={0.4 + 0.4 * suck} lid={lid} />
                    {coins > 0 && coins < 1 && [0, 1, 2, 3].map((i) => {
                      const k = cl(coins * 1.3 - i * 0.1);
                      const x = 1600 - 420 * Math.min(k * 2, 1) + 220 * Math.max(0, k * 2 - 1);
                      const y = 300 + 160 * Math.min(k * 2, 1) - 260 * Math.max(0, k * 2 - 1) * (1 - Math.max(0, k * 2 - 1));
                      return k > 0 && k < 1 ? <g key={i} transform={`translate(${x},${y + i * 30})`}><circle r={26} fill={C.gold} stroke={C.goldHi} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={SANS} fontSize={30} fill="#5a3a10">¥</text></g> : null;
                    })}
                  </Svg>
                  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${960 - 300 - 960 * 0 + -660 * (1 - suck)}px, ${-250 * suck}px) scale(${1 - 0.6 * suck})`, transformOrigin: '50% 50%', opacity: 1 - lid, pointerEvents: 'none'}}>
                    <MiniCard x={660} y={540} w={220} h={280} name="Kさん" age="44歳" glow={0.6} rot={-10 * suck} />
                  </div>
                  <Label o={Q('418', 0.6)} x={960} y={150} text={<span>どれだけ課金しても<span style={{color: C.key}}>抜け出せない</span></span>} size={50} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 419〜420：負けが決まる場所と、逆転できる場所 → まず戦場を選ぶ ===== */}
          <Shot t={t} w={win('419', '420', 0.3, 0.3)} enter="iris" exit="whipL" cam={[1.0, 1.05, 0, 0, 10, -10]}>
            {(() => {
              const go = Q('420', 0.2, 2.0);
              return (
                <>
                  <Svg>
                    <path d="M900,900 L1020,900 L960,560 Z" fill="rgba(243,236,224,0.12)" />
                    <path d="M930,600 L420,220 L520,200 L990,580 Z" fill="rgba(255,77,77,0.22)" stroke={NG} strokeWidth={3} />
                    <path d="M930,580 L1400,200 L1500,220 L990,600 Z" fill="rgba(255,214,150,0.22)" stroke={C.goldHi} strokeWidth={3} />
                    <g transform="translate(470,200)" opacity={P('419', 0.1)}>
                      <XMark x={0} y={-40} p={1} r={44} />
                    </g>
                    <g transform="translate(1450,200)" opacity={Q('419', 0.5)}>
                      <line x1={0} y1={0} x2={0} y2={-130} stroke={C.goldHi} strokeWidth={6} />
                      <path d={`M0,-130 L${90 + Math.sin(t * 5) * 8},-105 L0,-80 Z`} fill={C.key} style={{filter: `drop-shadow(0 0 ${10 + 20 * go}px ${C.key})`}} />
                    </g>
                    <Fig t={t} x={960 + 300 * go} y={880 - 360 * go} s={1.8 - 0.8 * go} color={MAN} walk={go > 0 && go < 1 ? 0.7 : 0} />
                  </Svg>
                  <Label o={P('419', 0.1)} x={420} y={300} text="選んだ時点で負けが決まる場所" size={36} color={NG} font={SANS} />
                  <Label o={Q('419', 0.5)} x={1500} y={300} text="選んだ時点で逆転できる場所" size={36} color={C.goldHi} font={SANS} />
                  <Label o={Q('420', 0.05) * (1 - go)} x={560} y={700} text="メッセージを磨く前に" size={40} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 421〜429：2つのアプリの戦い方（左：東カレデート／右：Tinder）。話している側が明るく浮き、反対側は沈む ===== */}
          <Shot t={t} w={win('421', '429', 0.3, 0.4)} enter="whipL" exit="fade" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const lf = ramp(t, S('422') - 0.3, S('422') + 0.3) - ramp(t, S('425') - 0.5, S('425') + 0.1);
              const rf = ramp(t, S('425') - 0.5, S('425') + 0.1) - ramp(t, S('429') - 0.3, S('429') + 0.4);
              const glowAll = P('429', 0.1, 0.6);
              const swipe = ((t - S('426')) % 1.6) / 1.6;
              const inSwipe = t > S('426') && t < E('426') + 0.2;
              const side = (on: number, off: number): React.CSSProperties => ({position: 'absolute', inset: 0, opacity: 1 - 0.55 * off, transform: `scale(${1 + 0.03 * on})`, transformOrigin: on > 0 ? undefined : '50% 50%'});
              return (
                <>
                  <Svg>
                    <ellipse cx={480} cy={520} rx={440} ry={420} fill={C.goldHi} opacity={0.08 * lf + 0.04} style={{filter: 'blur(60px)'}} />
                    <ellipse cx={1440} cy={520} rx={440} ry={420} fill={APP} opacity={0.1 * rf + 0.04} style={{filter: 'blur(60px)'}} />
                    <line x1={960} y1={60} x2={960} y2={920} stroke={C.gold} strokeWidth={3} opacity={0.6} />
                  </Svg>
                  {/* 左：東カレデート */}
                  <div style={{...side(lf, rf), transformOrigin: '25% 50%'}}>
                    <Svg>
                      <Fig t={t} x={280} y={930} s={1.4} color={glowAll > 0 || P('424', 0.6) > 0 ? '#ffe2a8' : MAN} o={P('422', 0)} />
                      <Fig t={t} x={640} y={930} s={1.4} color={WOMAN} female dir={-1} ph={2} o={P('423', 0)} lean={0.12} />
                      {P('423', 0.5) > 0 && <Heart x={460} y={700 + Math.sin(t * 3) * 6} s={0.8} o={P('423', 0.5)} />}
                    </Svg>
                    <AppTile x={480} y={100} name="東カレデート" w={420} h={84} size={40} glow={0.3 + 0.5 * Math.max(lf, glowAll)} o={P('421', 0)} />
                    <Tag x={480} y={170} o={P('422', 0.2)} text="年齢を隠さない" size={40} w={800} color={C.goldHi} />
                    <Tag x={480} y={255} o={P('423', 0.3)} text="求めるのは「同年代のガキにはない余裕」" size={30} w={800} />
                    <Tag x={480} y={335} o={Q('424', 0.05)} text="無理に若作りした写真" size={32} w={800} color={GRAY} strike={Q('424', 0.2, 0.3)} />
                    <Tag x={480} y={410} o={Q('424', 0.15)} text="チャラい自己紹介" size={32} w={800} color={GRAY} strike={Q('424', 0.32, 0.3)} />
                    <Tag x={480} y={490} o={Q('424', 0.55)} text="年相応の上質な大人として堂々と" size={36} w={800} color={C.key} />
                  </div>
                  {/* 右：Tinder */}
                  <div style={{...side(rf, lf), transformOrigin: '75% 50%'}}>
                    <AppTile x={1440} y={100} name="Tinder" w={420} h={84} size={44} glow={0.3 + 0.5 * Math.max(rf, glowAll)} o={P('421', 0.3)} />
                    <BigPhone x={1440} y={540} s={0.62} glow={0.3 + 0.6 * rf}>
                      <AppBar title="Tinder" />
                      <ProfileCard t={t} name="Kさん" mood="ok" lines={['プロフィール文…', '…']} hideAge swipe={inSwipe ? Math.sin(swipe * Math.PI * 2) * 0.12 : 0} ph={5} />
                      <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 400, borderRadius: 26, border: `${4 + 3 * P('425', 0.2)}px solid ${C.goldHi}`, opacity: P('425', 0.2), boxShadow: `0 0 ${30 + 30 * P('428', 0.5)}px ${C.goldHi}`}} />
                      <div style={{position: 'absolute', left: 30, top: 108, padding: '4px 16px', borderRadius: 10, background: C.goldHi, color: '#2a1a08', fontFamily: SANS, fontSize: 26, opacity: P('425', 0.3)}}>1枚目</div>
                    </BigPhone>
                    <Tag x={1440} y={170} o={P('428', 0.1)} text="1枚目の写真に、全神経" size={36} w={700} color={C.key} />
                    <Tag x={1440} y={860} o={P('427', 0.2)} text="プロフィール文は、おまけ" size={34} w={700} color={GRAY} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 430〜432：アプリを変えただけではまだ勝てない。落とし穴は2つ ===== */}
          <Shot t={t} w={[S('430') - 0.3, duration]} enter="iris" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const holes = Q('431', 0.4, 0.6);
              const rev = P('432', 0, 0.4), rev2 = Q('432', 0.55, 0.4);
              return (
                <>
                  <Svg>
                    <path d="M0,760 L1920,760 L1920,900 L0,900 Z" fill="rgba(217,179,106,0.12)" />
                    {[760, 1300].map((x, i) => (
                      <g key={x} opacity={holes}>
                        <ellipse cx={x} cy={800} rx={170 * holes} ry={46 * holes} fill="#05060c" stroke={NG} strokeWidth={4} />
                        <text x={x} y={(i === 0 ? rev : rev2) > 0 ? 680 : 720} textAnchor="middle" fontFamily={SERIF} fontSize={(i === 0 ? rev : rev2) > 0 ? 84 : 70} fill={(i === 0 ? rev : rev2) > 0 ? C.key : C.goldHi}
                          style={(i === 0 ? rev : rev2) > 0 ? {filter: `drop-shadow(0 0 16px ${C.key})`} : undefined}>{(i === 0 ? rev : rev2) > 0 ? (i === 0 ? '写真' : '趣味欄') : '？'}</text>
                      </g>
                    ))}
                    <Fig t={t} x={260 + 180 * P('430', 0, 2.5)} y={780} s={1.8} color={MAN} walk={t < E('430') ? 0.6 : 0} />
                  </Svg>
                  <Label o={P('430', 0.1) * (1 - P('431', 0, 0.3))} x={960} y={140} text={<span>アプリを変えただけでは、<span style={{color: C.key}}>まだ勝てない</span></span>} size={54} />
                  <Label o={P('431', 0.1)} x={960} y={140} text={<span>勝てるアプリの中の<span style={{color: C.key}}>落とし穴</span>が2つ</span>} size={54} />
                  <Label o={Q('431', 0.5)} x={960} y={240} text="自分から「ナシ枠」に飛び込んでしまう" size={38} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          <TrapHUD t={t} o={hud} cur={t >= S('345') ? 3 : 2} />
        </AbsoluteFill>

        {/* 山場の光 */}
        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.35, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        <AbsoluteFill style={{transform: `translate(${shx * 0.5}px,${shy * 0.5}px)`}}>
          {TEL.map((x, i) => <TelopB key={i} t={t} x={x} />)}
        </AbsoluteFill>

        <Subs t={t} subs={subs} telops={telops} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu10B: React.FC<Body10BProps> = (p) => {
  useFonts();
  return <Body10B {...p} />;
};
