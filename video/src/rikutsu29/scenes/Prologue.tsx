// 序章 P01〜P09（絵コンテ episodes/rikutsu-029-body-science/05_storyboard_ch0-1.md）
// 各シーンは自分の開始秒 o を受け取り、台本の読み上げ時刻（絶対秒）から o を引いて動きを合わせる。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F} from '../theme';
import {Icon, lin, Title, useSec} from '../components/core';
import {ChapterTitle, CountUp, MythVsFact, ProtocolList, Silhouette} from '../components/parts';

type P = {o: number};
const useT = (o: number) => useSec() + o; // シーン内でも絶対秒で書く

export const Label: React.FC<{t: number; at: number; until?: number; children: React.ReactNode; color?: string; size?: number; x?: number; y?: number; w?: number; serif?: boolean}> = ({t, at, until, children, color = C.white, size = 44, x = 0, y = 0, w = 1920, serif}) => {
  const k = lin(t, at, at + 0.6) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: F.serif, fontWeight: serif ? 900 : 700, fontSize: size, color, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, letterSpacing: 3, textShadow: '0 0 24px rgba(255,214,150,0.25)'}}>
      {children}
    </div>
  );
};

// 体から出るサイン（ローズの波紋）
export const Waves: React.FC<{t: number; at: number; cx: number; cy: number; r?: number}> = ({t, at, cx, cy, r = 160}) => {
  if (t < at) return null;
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const u = ((t - at) * 0.6 + i / 3) % 1;
        return <circle key={i} cx={cx} cy={cy} r={r * (0.3 + u)} fill="none" stroke={C.rose} strokeWidth={3} opacity={(1 - u) * 0.7 * lin(t, at, at + 0.6)} />;
      })}
    </g>
  );
};

// P01 0〜10.7秒：40代・50代のおよそ2人に1人が、気づかないままサインを出している
export const P01Sign: React.FC<P> = ({o}) => {
  const t = useT(o);
  const xs = Array.from({length: 10}, (_, i) => 330 + i * 140);
  return (
    <AbsoluteFill>
      <Label t={t} at={0.4} y={120} size={40} color={C.gray}>日本の40代・50代男性</Label>
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', opacity: lin(t, 2.2, 2.6)}}>
        <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 56, color: C.white}}>およそ </span>
        <CountUp to={2} at={2.4} dur={0.8} suffix="人に" size={150} color={C.white} />
        <CountUp to={1} at={3.0} dur={0.6} suffix="人" size={150} color={C.rose} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {xs.map((x, i) => {
          const hit = i % 2 === 1;
          const at = 3.6 + i * 0.12;
          return (
            <g key={i}>
              <Silhouette x={x} y={400} h={300} draw={lin(t, 1.2 + i * 0.08, 2.2 + i * 0.08)} color={hit && t > at ? C.rose : C.cyan} glow={hit && t > at ? 1 : 0.4} />
              {hit && <Waves t={t} at={at} cx={x} cy={520} r={110} />}
            </g>
          );
        })}
      </svg>
      <Label t={t} at={5.6} y={760} size={42} color={C.gray}>自分では一切気づかないまま</Label>
      <Label t={t} at={7.4} y={830} size={52} color={C.rose}>女性の本能が最も避けるサイン</Label>
    </AbsoluteFill>
  );
};

// P02 10.7〜25.7秒：同じ条件の2人。片方は「また会いたい男」、もう片方は「生理的に無理」
export const P02TwoMen: React.FC<P> = ({o}) => {
  const t = useT(o);
  const split = lin(t, 18.6, 19.4);
  const dimR = lin(t, 22.4, 23.4);
  const rows: [string, string, number][] = [['face', '顔立ち', 11.0], ['yen', '年収', 13.0]];
  const stamp = lin(t, 22.8, 23.2);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Silhouette x={620} y={330} h={520} draw={lin(t, 10.7, 11.8)} color={C.cyan} glow={0.4 + split * 0.9} />
        <Silhouette x={1300} y={330} h={520} draw={lin(t, 10.9, 12.0)} color={dimR > 0 ? C.rose : C.cyan} glow={0.4 * (1 - dimR)} dim={dimR} />
        <text x={960} y={560} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={120} fill={C.gray} opacity={lin(t, 15.9, 16.5) * (1 - split)}>＝</text>
      </svg>
      {rows.map(([ic, lb, at], i) => (
        <React.Fragment key={lb}>
          {[620, 1300].map((cx) => (
            <div key={cx} style={{position: 'absolute', left: cx - 170 + (i === 0 ? -60 : 60) * 0, top: 140 + i * 0, display: 'flex', alignItems: 'center', gap: 12, opacity: lin(t, at, at + 0.5) * (1 - split), transform: `translateX(${i === 0 ? -110 : 110}px)`}}>
              <Icon name={ic} size={72} color={C.cyan} draw={lin(t, at, at + 0.9)} />
              <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white}}>{lb}</span>
              <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.cyan}}>✓</span>
            </div>
          ))}
        </React.Fragment>
      ))}
      <Label t={t} at={16.0} until={18.4} y={240} size={44} color={C.gray}>同じくらいの条件</Label>
      <Label t={t} at={19.2} x={370} w={500} y={150} size={52} color={C.cyan}>「触れたい男」</Label>
      <Label t={t} at={20.6} x={370} w={500} y={225} size={52} color={C.cyan}>「また会いたい男」</Label>
      <div style={{position: 'absolute', left: 1050, width: 500, top: 215, textAlign: 'center', opacity: stamp, transform: `scale(${1.4 - 0.4 * stamp}) rotate(-6deg)`}}>
        <span style={{display: 'inline-block', padding: '10px 30px', border: `4px solid ${C.rose}`, borderRadius: 10, fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.rose}}>生理的に無理</span>
      </div>
      <Label t={t} at={21.5} until={25.2} x={1050} w={500} y={140} size={36} color={C.gray}>出会って数秒</Label>
      {/* 2026-12-21 台本修正：「後者は第一印象で、男としてナシと一瞬で判定され、女性から入場券も渡してもらえないんです。」 */}
      <Label t={t} at={25.6} x={1050} w={500} y={140} size={36} color={C.gray}>第一印象で</Label>
      <Label t={t} at={27.9} x={1480} w={400} y={430} size={32} color={C.gray}>一瞬で判定</Label>
      <div style={{position: 'absolute', left: 1480, width: 400, top: 480, textAlign: 'center', opacity: lin(t, 26.6, 27.0), transform: `scale(${1.3 - 0.3 * lin(t, 26.6, 27.0)})`}}>
        <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 60, color: C.rose, letterSpacing: 4, borderBottom: `3px solid ${C.rose}`, paddingBottom: 6}}>男としてナシ</span>
      </div>
      {(() => {
        const come = lin(t, 29.3, 30.0);
        const deny = lin(t, 30.4, 30.8);
        const back = lin(t, 31.0, 31.6);
        const x = 950 + 30 * come - 80 * back;
        return (
          <div style={{position: 'absolute', left: x - 140, top: 520, width: 280, height: 150, opacity: come * (1 - back * 0.85), transform: `rotate(${-4 + 4 * come}deg)`}}>
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `3px dashed ${C.gold}`, borderRadius: 14, background: 'rgba(255,200,120,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
              <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 22, letterSpacing: 6, color: C.gold}}>ADMISSION</span>
              <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 52, color: C.white, letterSpacing: 6}}>入場券</span>
            </div>
            <svg width={280} height={150} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={40} y1={20} x2={40 + 200 * deny} y2={20 + 110 * deny} stroke={C.rose} strokeWidth={10} strokeLinecap="round" />
              <line x1={240} y1={20} x2={240 - 200 * lin(t, 30.6, 31.0)} y2={20 + 110 * lin(t, 30.6, 31.0)} stroke={C.rose} strokeWidth={10} strokeLinecap="round" />
            </svg>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

// P03 25.7〜38.6秒：差を分けるのは努力の量でも高級な美容でもない。体の内側の「ある異変」
export const P03Myth: React.FC<P> = ({o}) => {
  const t = useT(o);
  const loc = t - o;
  const pulse = t > 36.6 ? 1 + 0.06 * Math.sin((t - 36.6) * 6) * lin(t, 36.6, 37.0) : 1;
  return (
    <AbsoluteFill>
      <Label t={t} at={25.9} y={110} size={40} color={C.gray}>この残酷な差を分けているのは</Label>
      <div style={{position: 'absolute', inset: 0}}>
        <MythVsFact
          myths={['必死な努力の量', 'お金をかけた高級な美容']}
          icons={['run', 'yen']}
          at={0}
          appearAt={[27.0 - o, 28.8 - o]}
          crossAt={[28.4 - o, 30.6 - o]}
          factAt={32.2 - o}
          fact={
            <div style={{display: 'flex', alignItems: 'center', gap: 30, transform: `scale(${pulse})`}}>
              <svg width={110} height={110}>
                <circle cx={55} cy={55} r={40 + 6 * Math.sin(loc * 3)} fill={C.roseSoft} stroke={C.rose} strokeWidth={3} />
                <text x={55} y={74} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={54} fill={C.white}>？</text>
              </svg>
              <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 64, color: C.white}}>体の内側の<span style={{color: C.rose}}>「ある異変」</span></div>
            </div>
          }
        />
      </div>
      <Label t={t} at={36.6} y={800} size={46} color={C.cyan}>気づいているかどうか</Label>
    </AbsoluteFill>
  );
};

// P04 38.6〜55.0秒：「年だから仕方ない」と流し、その場しのぎで済ませる
export const P04Patch: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', opacity: lin(t, 39.2, 39.8) * (1 - lin(t, 44.6, 45.2) * 0.6)}}>
        <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 64, color: C.white}}>「まあ年だから仕方ない」</span>
      </div>
      <Label t={t} at={42.6} y={210} size={36} color={C.gray}>疲れやすさ・見た目の変化を流してしまう</Label>
      <div style={{position: 'absolute', inset: 0, top: 120}}>
        <MythVsFact
          myths={['昼まで寝だめ', '食事を抜く', '香水・ミントでごまかす']}
          icons={['clock', 'plate', 'perfume']}
          at={0}
          appearAt={[45.6 - o, 48.0 - o, 50.4 - o]}
          crossAt={[52.6 - o, 53.0 - o, 53.4 - o]}
        />
      </div>
      <Label t={t} at={52.4} y={790} size={56} color={C.rose}>その場しのぎ</Label>
    </AbsoluteFill>
  );
};

// P05 55.0〜78.8秒：バラバラの「点の努力」はドブに捨てる結果に。むしろサインを強める
export const P05Dots: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pts: [string, string, number, number, number][] = [
    ['run', '毎日走ろう', 420, 380, 56.6],
    ['bottle', '高い化粧水', 860, 560, 59.2],
    ['dropper', '育毛剤だけ', 1300, 360, 61.4],
  ];
  const drop = lin(t, 66.0, 68.4);
  const sign = lin(t, 71.0, 72.2);
  return (
    <AbsoluteFill>
      <Label t={t} at={55.3} until={63.6} y={140} size={40} color={C.gray}>少し意識が高い人でも</Label>
      {pts.map(([ic, lb, x, y, at], i) => {
        const k = lin(t, at, at + 0.7);
        const fall = drop * (90 + i * 30);
        return (
          <div key={lb} style={{position: 'absolute', left: x, top: y + fall, width: 260, textAlign: 'center', opacity: k * (1 - drop)}}>
            <Icon name={ic} size={150} color={drop > 0.05 ? C.gray : C.cyan} draw={k} />
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, marginTop: 6}}>「{lb}」</div>
          </div>
        );
      })}
      <Label t={t} at={64.2} until={70.6} y={300} size={80} serif>「点の努力」</Label>
      <Label t={t} at={66.4} until={70.6} y={480} size={52} color={C.gray}>時間とお金をドブに捨てる</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: sign}}>
        <Silhouette x={960} y={300} h={400} color={C.rose} glow={1} draw={sign} />
        <Waves t={t} at={72.0} cx={960} cy={470} r={200 + lin(t, 74.0, 77.0) * 80} />
      </svg>
      <Label t={t} at={69.9} y={150} size={40} color={C.cyan}>最新の科学から見ると</Label>
      <Label t={t} at={74.2} y={790} size={56} color={C.rose}>良かれと思った対処が　サインを逆に強める</Label>
    </AbsoluteFill>
  );
};

// P06 78.8〜88.0秒：「全部我慢して完璧な管理？」→ 安心してください
export const P06Relief: React.FC<P> = ({o}) => {
  const t = useT(o);
  const x = lin(t, 84.6, 85.1);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 260, top: 300, width: 1400, padding: '48px 40px', borderRadius: 22, border: `2px solid ${x > 0 ? C.rose : C.line}`, background: 'rgba(14,12,20,0.6)', textAlign: 'center', opacity: lin(t, 79.0, 79.6) * (1 - x * 0.5)}}>
        <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 58, color: C.white, lineHeight: 1.6}}>今の生活をすべて我慢して<br />ストイックに完璧な管理？</div>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M10 12L90 88M90 12L10 88" stroke={C.rose} strokeWidth={2.2} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <Label t={t} at={85.6} y={700} size={76} color={C.cyan} serif>安心してください</Label>
    </AbsoluteFill>
  );
};

// P07 88.0〜114.3秒：臭い・睡眠・食事・運動・毛髪は「たった1つの原因」でつながる。正しい順番で芋づる式に変わる
export const P07OneCause: React.FC<P> = ({o}) => {
  const t = useT(o);
  const items: [string, string, number][] = [['nose', '臭い', 88.1], ['moon', '睡眠', 89.0], ['plate', '食事', 89.8], ['dumbbell', '運動', 90.5], ['hair', '毛髪', 91.3]];
  const cx = 960, cy = 540, R = 290;
  const conv = lin(t, 94.6, 96.2);
  const order = t >= 102.6;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {items.map((_, i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a) * 0.78;
          const chain = lin(t, 107.6 + i * 0.7, 108.2 + i * 0.7);
          return <line key={i} x1={x} y1={y} x2={x + (cx - x) * conv} y2={y + (cy - y) * conv} stroke={chain > 0 ? C.cyan : C.rose} strokeWidth={3 + chain * 2} opacity={0.75} style={{filter: `drop-shadow(0 0 8px ${chain > 0 ? C.cyan : C.rose})`}} />;
        })}
        <circle cx={cx} cy={cy} r={86 + 6 * Math.sin(t * 3)} fill={order ? C.cyanSoft : C.roseSoft} stroke={order ? C.cyan : C.rose} strokeWidth={4} opacity={lin(t, 95.4, 96.0)} style={{filter: `drop-shadow(0 0 18px ${order ? C.cyan : C.rose})`}} />
        <text x={cx} y={cy + 30} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={order ? 40 : 84} fill={C.white} opacity={lin(t, 95.6, 96.2)}>{order ? '正しい順番' : '？'}</text>
      </svg>
      {items.map(([ic, lb, at], i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a) * 0.78;
        const k = lin(t, at, at + 0.6);
        const chain = lin(t, 107.6 + i * 0.7, 108.2 + i * 0.7);
        return (
          <div key={lb} style={{position: 'absolute', left: x - 90, top: y - 95, width: 180, textAlign: 'center', opacity: k, transform: `scale(${0.85 + 0.15 * k + chain * 0.08})`}}>
            <div style={{width: 130, height: 130, margin: '0 auto', borderRadius: 65, border: `2px solid ${chain > 0 ? C.cyan : C.line}`, background: C.bg0, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: chain > 0 ? `0 0 30px ${C.cyan}` : 'none'}}>
              <Icon name={ic} size={90} color={chain > 0 ? C.white : C.cyan} draw={k} />
            </div>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38, color: C.white, marginTop: 6}}>{lb}</div>
          </div>
        );
      })}
      <Label t={t} at={96.4} until={110.2} y={80} size={50} color={C.rose} serif>体の中の「たった1つの原因」</Label>
      <Label t={t} at={99.0} until={110.2} y={150} size={38} color={C.gray}>すべてを完璧にこなす必要はない</Label>
      <div style={{position: 'absolute', top: 100, width: '100%', textAlign: 'center', opacity: lin(t, 110.7, 111.3)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.cyan}}>顔つき・空気感・女性の反応が　芋づる式に変わる</span>
      </div>
    </AbsoluteFill>
  );
};

// P08 114.3〜148.0秒：最新研究から作った全設計図。前半と後半の地図
export const P08Map: React.FC<P> = ({o}) => {
  const t = useT(o);
  const steps = [
    {label: '本能の仕組み', sub: '第1章', at: 126.0},
    {label: '臭い', sub: '0.2秒の勝負', at: 129.6},
    {label: '睡眠', sub: 'すべての土台', at: 132.4},
    {label: '食事と腸内環境', sub: '自炊ゼロ', at: 139.2, accent: true},
    {label: '運動', sub: '週8分', at: 141.6, accent: true},
    {label: '毛髪', sub: '視覚の最終関門', at: 144.8, accent: true},
  ];
  const head = 1 - lin(t, 124.4, 125.2) * 0.3;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', transform: `scale(${head}) translateY(${(1 - head) * -120}px)`, transformOrigin: '50% 0'}}>
        <Label t={t} at={116.0} y={0} size={34} color={C.cyan}>2025〜2026年の最新研究</Label>
        <Label t={t} at={118.6} y={60} size={72} serif>「何歳になっても選ばれる体」</Label>
        <Label t={t} at={121.4} y={170} size={50} color={C.gray} serif>全設計図</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, top: 120, opacity: lin(t, 125.0, 125.6)}}>
        <ProtocolList mode="timeline" steps={steps.map((s) => ({...s, at: s.at - o}))} y={170} />
      </div>
      <Label t={t} at={125.2} x={150} w={810} y={810} size={40} color={C.cyan}>前半</Label>
      <Label t={t} at={136.4} x={960} w={810} y={810} size={40} color={C.rose}>後半</Label>
    </AbsoluteFill>
  );
};

// P09 148.0〜163.0秒：1本で完結する保存版 → 第1章「本能の審査」へ
export const P09Save: React.FC<P> = ({o}) => {
  const t = useT(o);
  const out = lin(t, 154.6, 155.4);
  const fade = 1 - lin(t, 161.6, 163.0);
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <div style={{position: 'absolute', top: 260, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, opacity: lin(t, 148.3, 148.9)}}>
          <Icon name="radio" size={170} color={C.cyan} draw={lin(t, 148.3, 149.5)} />
          <div style={{padding: '18px 48px', border: `3px solid ${C.cyan}`, borderRadius: 16, fontFamily: F.serif, fontWeight: 900, fontSize: 90, color: C.white, boxShadow: `0 0 40px rgba(255,217,138,0.3)`}}>保存版</div>
        </div>
        <Label t={t} at={150.6} y={560} size={44} color={C.gray}>移動中・作業の合間に</Label>
        <Label t={t} at={151.8} y={640} size={56} color={C.cyan}>ラジオ感覚で</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: out}}>
        <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center'}}>
          <Icon name="eye" size={220} color={C.rose} draw={lin(t, 155.0, 156.6)} />
        </div>
        <div style={{position: 'absolute', top: 500, width: '100%'}}>
          <Title size={70} k={lin(t, 156.4, 157.2)} style={{textAlign: 'center'}}>顔を見た瞬間の<span style={{color: C.rose}}>「本能の審査」</span></Title>
        </div>
        <div style={{position: 'absolute', top: 640, left: 0, right: 0, height: 200}}>
          <ChapterTitle no="NEXT ─ CHAPTER 01" title="" at={158.6 - o} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 2026-12-21 台本修正で 0004 の1文が増え、P03 以降の音声が 6.76 秒後ろへずれた。P03〜P09 は元の秒のまま書いてあるので、o を戻して渡す
const SHIFT = 6.76;
const shifted = (Comp: React.FC<P>): React.FC<P> => ({o}) => <Comp o={o - SHIFT} />;
export const PROLOGUE_SCENES: Record<string, React.FC<P>> = {P01Sign, P02TwoMen, P03Myth: shifted(P03Myth), P04Patch: shifted(P04Patch), P05Dots: shifted(P05Dots), P06Relief: shifted(P06Relief), P07OneCause: shifted(P07OneCause), P08Map: shifted(P08Map), P09Save: shifted(P09Save)};
