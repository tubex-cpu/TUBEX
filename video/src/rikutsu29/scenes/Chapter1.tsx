// 第1章 C1-00〜C1-20（絵コンテ episodes/rikutsu-029-body-science/05_storyboard_ch0-1.md）
// 動きのきっかけは台本の行（L）と、行の中の言葉の位置（K）から取る。どの場面も2〜4秒ごとに何かが変わる。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import tl1 from '../../../../episodes/rikutsu-029-body-science/video/part1_timeline.json';
import {C, F} from '../theme';
import {Icon, lin, useSec} from '../components/core';
import {ChapterTitle, CountUp, DataChart, MythVsFact, SelfCheckCard, Silhouette, StudyCard} from '../components/parts';
import {FemaleSil, LineFace} from '../components/face';
import {Label, Waves} from './Prologue';

type P = {o: number};
const LINES: Record<string, {start: number; end: number; text: string}> = Object.fromEntries((tl1 as {lines: {id: string; start: number; end: number; text: string}[]}).lines.map((l) => [l.id, l]));
const ln = (n: number) => LINES[String(1000 + n)];
const L = (n: number) => ln(n).start;
const E = (n: number) => ln(n).end;
// 行 n の中で言葉 w が読まれるおおよその時刻
const K = (n: number, w: string) => {
  const l = ln(n);
  const i = l.text.indexOf(w);
  return l.start + (i < 0 ? 0 : i / l.text.length) * (l.end - l.start);
};
const useT = (o: number) => useSec() + o;

const Card: React.FC<{t: number; at: number; until?: number; x: number; y: number; w: number; h?: number; icon?: string; text: string; color?: string; cross?: number; size?: number}> = ({t, at, until, x, y, w, h = 220, icon, text, color = C.cyan, cross, size = 40}) => {
  const k = lin(t, at, at + 0.6) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `2px solid ${xk > 0 ? C.rose : color}`, borderRadius: 16, background: 'rgba(14,12,20,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: k, transform: `translateY(${(1 - k) * 16}px)`}}>
      {icon && <Icon name={icon} size={96} color={xk > 0 ? C.gray : color} draw={k} />}
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, textAlign: 'center', padding: '0 16px', lineHeight: 1.3}}>{text}</div>
      {cross !== undefined && (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M12 12L88 88M88 12L12 88" stroke={C.rose} strokeWidth={2.2} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xk} vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </div>
  );
};

const Bubble: React.FC<{t: number; at: number; until?: number; x: number; y: number; text: string; color?: string}> = ({t, at, until, x, y, text, color = C.rose}) => {
  const k = lin(t, at, at + 0.5) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  return (
    <div style={{position: 'absolute', left: x, top: y, padding: '16px 30px', borderRadius: 30, border: `2px solid ${color}`, background: 'rgba(14,12,20,0.85)', fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, opacity: k, transform: `scale(${0.9 + 0.1 * k})`, whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};

// 小さな火（くすぶり）
const Ember: React.FC<{t: number; at: number; x: number; y: number; r?: number; color?: string; out?: number}> = ({t, at, x, y, r = 14, color = C.rose, out}) => {
  const k = lin(t, at, at + 0.5) * (out !== undefined ? 1 - lin(t, out, out + 0.8) : 1);
  const f = 0.75 + 0.25 * Math.sin(t * 7 + x * 0.05);
  return <circle cx={x} cy={y} r={r * f} fill={color} opacity={0.85 * k} style={{filter: `drop-shadow(0 0 ${r}px ${color})`}} />;
};

// C1-00 章の見出し
export const C1Title: React.FC<P> = () => (
  <AbsoluteFill>
    <ChapterTitle no="CHAPTER 01" title={'すべての元凶「体内炎症」と女性の本能'} at={0.4} />
  </AbsoluteFill>
);

// C1-01 最初に見ているのは「イケメンかどうか」ではなく「病原菌を持っていないか」
export const C1First: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(1)} y={110} size={40} color={C.gray}>女性が男性を見て、一番最初に見ているもの</Label>
      <MythVsFact
        myths={['イケメンかどうか']}
        icons={['face']}
        at={L(1) - o + 0.8}
        crossAt={[K(1, 'ではありません') - o]}
        factAt={L(2) - o}
        fact={<div style={{fontFamily: F.serif, fontWeight: 700, fontSize: 64, color: C.white}}>この男は、<span style={{color: C.rose}}>病原菌</span>を持っていないか</div>}
      />
      <Label t={t} at={L(4)} y={800} size={44} color={C.cyan}>脳に刻み込まれた事実</Label>
    </AbsoluteFill>
  );
};

// C1-02 カロリンスカ研究所の実験（炎症の2時間後の顔写真）
export const C1Karolinska: React.FC<P> = ({o}) => {
  const t = useT(o);
  const hand = lin(t, K(9, '2時間後'), K(9, '2時間後') + 1.6);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(5)} x={100} w={1100} y={110} size={36} color={C.cyan}>スウェーデン・カロリンスカ研究所の実験</Label>
      <StudyCard
        who="カロリンスカ研究所"
        target="健康な男女に細菌の成分を少しだけ投与し、一時的に炎症を起こす"
        found="2時間後の顔写真を見た他人が「具合が悪そう」と高い確率で見抜いた"
        at={L(5) - o}
        rowAt={[L(5) - o + 0.6, L(6) - o, L(11) - o]}
        x={100} y={190} w={1120} size={38}
      />
      <Label t={t} at={L(7)} until={L(9) - 0.4} x={100} w={1120} y={730} size={36} color={C.gray}>風邪ではない。バイ菌と戦うときと同じ状態を人工的に作っただけ</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(9), L(9) + 0.6)}}>
        <circle cx={1560} cy={420} r={170} fill="none" stroke={C.cyan} strokeWidth={4} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
        {Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={1560 + 150 * Math.sin(a)} y1={420 - 150 * Math.cos(a)} x2={1560 + 162 * Math.sin(a)} y2={420 - 162 * Math.cos(a)} stroke={C.gray} strokeWidth={3} />;
        })}
        <line x1={1560} y1={420} x2={1560 + 120 * Math.sin(hand * (Math.PI / 3))} y2={420 - 120 * Math.cos(hand * (Math.PI / 3))} stroke={C.rose} strokeWidth={6} strokeLinecap="round" />
        <path d={`M1560 420L1560 250A170 170 0 0 1 ${1560 + 170 * Math.sin(hand * (Math.PI / 3))} ${420 - 170 * Math.cos(hand * (Math.PI / 3))}Z`} fill={C.roseSoft} />
      </svg>
      <div style={{position: 'absolute', left: 1360, width: 400, top: 620, textAlign: 'center', opacity: lin(t, L(9), L(9) + 0.6)}}>
        <CountUp to={2} at={K(9, '2時間後') - o} dur={1.6} suffix="時間後" size={110} color={C.white} />
      </div>
      <Label t={t} at={K(11, 'たった数秒')} x={1260} w={600} y={790} size={44} color={C.rose}>数秒で見抜く</Label>
    </AbsoluteFill>
  );
};

// C1-03 炎症で変わる顔：まぶた・顔色・口角
export const C1Faces: React.FC<P> = ({o}) => {
  const t = useT(o);
  const d = lin(t, L(12), L(12) + 2.5);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <LineFace t={t} x={300} y={170} scale={1.05} draw={lin(t, o, o + 1.2)} />
        <LineFace t={t} x={1150} y={170} scale={1.05} droop={d} draw={lin(t, o + 0.2, o + 1.4)}
          marks={[{part: 'まぶた', at: K(12, 'まぶた'), label: 'まぶたが重く'}, {part: '顔色', at: K(12, '顔色'), label: '土気色にくすむ'}, {part: '口角', at: K(12, '口角'), label: '口角が下がる'}]} />
      </svg>
      <Label t={t} at={o + 0.4} x={300} w={420} y={110} size={36} color={C.cyan}>健康なとき</Label>
      <Label t={t} at={o + 0.6} x={1150} w={420} y={110} size={36} color={C.rose}>炎症の2時間後</Label>
      <Label t={t} at={L(13)} y={780} size={40} color={C.gray}>本人ですら鏡で気づかない微細な変化</Label>
      <Label t={t} at={L(14)} y={840} size={46} color={C.cyan}>脳は一瞬で読み取る</Label>
    </AbsoluteFill>
  );
};

// C1-04 女性は心配せず、本能で距離を取る
export const C1Distance: React.FC<P> = ({o}) => {
  const t = useT(o);
  const away = lin(t, L(17), L(17) + 2.4);
  const fx = 1080 + away * 360;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Silhouette x={760} y={330} h={460} color={C.rose} glow={0.3} draw={lin(t, o, o + 1.2)} />
        <FemaleSil x={fx} y={330} h={460} color={C.cyan} glow={0.5} draw={lin(t, o + 0.2, o + 1.4)} />
        <g opacity={away}>
          <line x1={870} y1={820} x2={fx - 110} y2={820} stroke={C.rose} strokeWidth={3} strokeDasharray="10 8" />
          <circle cx={870} cy={820} r={6} fill={C.rose} />
          <circle cx={fx - 110} cy={820} r={6} fill={C.rose} />
        </g>
      </svg>
      <Label t={t} at={L(15)} y={110} size={42} color={C.gray}>具合が悪そうな相手に、女性はどう反応する？</Label>
      <Bubble t={t} at={K(16, '大丈夫')} until={L(17) - 0.2} x={1000} y={200} text="大丈夫？ 疲れてるの？" color={C.cyan} />
      <Label t={t} at={K(16, '大間違い')} until={L(17) - 0.2} x={1000} w={520} y={300} size={52} color={C.rose}>大間違い</Label>
      <Label t={t} at={K(17, '近づかない')} x={900} w={900} y={200} size={50} color={C.rose}>「近づかない方がいい」</Label>
    </AbsoluteFill>
  );
};

// C1-05 15歳までに亡くなる子ども：現代は1％未満、江戸時代は約半数
export const C1History: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(18)} until={L(20) - 0.4} y={300} size={60} serif>なぜここまでシビアに避けるのか</Label>
      <Label t={t} at={L(19)} until={L(20) - 0.4} y={420} size={48} color={C.cyan}>答えは人類の歴史</Label>
      <div style={{position: 'absolute', inset: 0, opacity: lin(t, L(20) - 0.3, L(20) + 0.3)}}>
        <Label t={t} at={L(20)} y={110} size={40} color={C.gray}>15歳までに命を落とす子ども</Label>
        <DataChart max={55} x={560} y={200} w={800} h={520}
          bars={[{label: '現代の日本', value: 1.4, display: '1％未満', at: K(20, '1％') - o}, {label: '江戸時代', value: 50, display: '約半数', at: K(22, '約半数') - o, color: C.rose}]} />
        <Label t={t} at={L(21)} until={L(22)} x={1150} w={700} y={480} size={40} color={C.cyan}>歴史上あり得ない奇跡</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-06 徳川家慶の子ども27人のうち、20歳を超えたのは1人
export const C1Ieyoshi: React.FC<P> = ({o}) => {
  const t = useT(o);
  const vanish0 = K(23, '20歳');
  return (
    <AbsoluteFill>
      <Label t={t} at={L(23)} y={130} size={42} color={C.gray}>12代将軍・徳川家慶の子ども</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 27}, (_, i) => {
          const cx = 360 + (i % 9) * 150, cy = 330 + Math.floor(i / 9) * 140;
          const k = lin(t, L(23) + i * 0.05, L(23) + i * 0.05 + 0.4);
          const keep = i === 13;
          const gone = keep ? 0 : lin(t, vanish0 + (i * 7 % 27) * 0.06, vanish0 + (i * 7 % 27) * 0.06 + 0.5);
          return <circle key={i} cx={cx} cy={cy} r={keep ? 30 + 6 * Math.sin(t * 3) * lin(t, vanish0 + 2, vanish0 + 2.5) : 26} fill={keep ? C.cyan : C.white} opacity={k * (1 - gone * 0.92)} style={{filter: `drop-shadow(0 0 ${keep ? 18 : 6}px ${keep ? C.cyan : C.white})`}} />;
        })}
      </svg>
      <div style={{position: 'absolute', top: 730, width: '100%', textAlign: 'center'}}>
        <CountUp to={27} at={L(23) - o + 0.4} dur={1.4} suffix="人" size={90} color={C.white} />
        <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.gray, margin: '0 30px', opacity: lin(t, vanish0, vanish0 + 0.5)}}>→ 20歳を超えたのは</span>
        <span style={{opacity: lin(t, vanish0 + 1.6, vanish0 + 2.1)}}><CountUp to={1} at={vanish0 + 1.6 - o} dur={0.4} suffix="人" size={90} color={C.cyan} /></span>
      </div>
    </AbsoluteFill>
  );
};

// C1-07 死因のほとんどは感染症 → 脳に組み込まれた「行動免疫システム」
export const C1Shield: React.FC<P> = ({o}) => {
  const t = useT(o);
  const sh = lin(t, K(27, '防衛プログラム'), K(27, '防衛プログラム') + 1.5);
  const phase2 = lin(t, L(26) - 0.3, L(26) + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - phase2}}>
        <Label t={t} at={L(24)} y={130} size={40} color={C.gray}>子どもたちの死因のほとんどは</Label>
        <Card t={t} at={K(24, '怪我')} x={420} y={260} w={480} h={180} text="怪我" size={60} cross={K(24, '戦争') + 0.6} />
        <Card t={t} at={K(24, '戦争')} x={1020} y={260} w={480} h={180} text="戦争" size={60} cross={K(24, 'ありません')} />
        <Label t={t} at={L(25)} y={580} size={90} color={C.rose} serif>感染症</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: phase2}}>
        <Label t={t} at={L(26)} y={110} size={40} color={C.gray}>何十万年も、感染症に命を奪われ続けてきた</Label>
        <div style={{position: 'absolute', left: 260, top: 300, opacity: lin(t, K(27, '病気を持って'), K(27, '病気を持って') + 0.6), textAlign: 'center', width: 360}}>
          <svg width={360} height={300}>
            <Silhouette x={180} y={10} h={280} color={C.rose} glow={0.6} />
            <Waves t={t} at={K(27, '病気を持って')} cx={180} cy={110} r={120} />
          </svg>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white}}>病気を持っていそうな個体</div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={680} y1={450} x2={680 + 420 * lin(t, K(27, '一刻も早く'), K(27, '一刻も早く') + 0.8)} y2={450} stroke={C.cyan} strokeWidth={5} markerEnd="" style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}} />
        </svg>
        <Label t={t} at={K(27, '一刻も早く')} x={640} w={520} y={370} size={44} color={C.cyan}>離れろ</Label>
        <div style={{position: 'absolute', left: 1200, top: 260, width: 420, textAlign: 'center'}}>
          <Icon name="shield" size={300} color={C.cyan} draw={sh} />
        </div>
        <Label t={t} at={L(28)} x={1110} w={600} y={590} size={50} color={C.white} serif>行動免疫システム</Label>
        <Label t={t} at={L(28) + 0.6} x={1110} w={600} y={660} size={32} color={C.gray}>進化心理学</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-08 女性のセンサーは男性より敏感（ロンドン大学・世界約4万人）
export const C1London: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(30) - 0.3, L(30) + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Silhouette x={680} y={330} h={440} color={C.cyan} glow={0.4} />
          <FemaleSil x={1240} y={330} h={440} color={C.rose} glow={0.8} />
          <Waves t={t} at={K(29, 'センサー')} cx={680} cy={460} r={110} />
          <Waves t={t} at={K(29, 'センサー')} cx={1240} cy={460} r={240} />
        </svg>
        <Label t={t} at={L(29)} y={120} size={40} color={C.gray}>次の世代を守る役割を背負ってきた女性</Label>
        <Label t={t} at={K(29, 'はるかに')} y={800} size={50} color={C.rose}>センサーが男性よりはるかに敏感</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <StudyCard who="ロンドン大学" target="世界 約4万人" found="病気を連想させる7枚の画像すべてで、女性の嫌悪感が男性より強かった" at={L(30) - o} rowAt={[L(30) - o + 0.3, K(30, '約4万人') - o, K(30, '7枚すべて') - o]} x={260} y={130} w={1400} size={40} />
        <div style={{position: 'absolute', left: 260, top: 560, width: 1400, display: 'flex', justifyContent: 'space-between'}}>
          {Array.from({length: 7}, (_, i) => {
            const at = K(30, '7枚の画像') + i * 0.35;
            const win = lin(t, K(30, '7枚すべて') + i * 0.25, K(30, '7枚すべて') + i * 0.25 + 0.4);
            return (
              <div key={i} style={{width: 186, height: 150, borderRadius: 12, border: `2px solid ${win > 0 ? C.rose : C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: lin(t, at, at + 0.4), background: 'rgba(14,12,20,0.6)'}}>
                <div style={{fontFamily: F.sans, fontSize: 26, color: C.gray}}>画像 {i + 1}</div>
                <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 28, color: C.rose, opacity: win, whiteSpace: 'nowrap'}}>女性＞男性</div>
              </div>
            );
          })}
        </div>
        <Label t={t} at={L(31)} y={780} size={50} color={C.rose}>本能レベルで「命に関わる危険」と同じ扱い</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-09 センサーは「本物の感染症」と「肥満・老化・寝不足」を区別しない
export const C1Lamp: React.FC<P> = ({o}) => {
  const t = useT(o);
  const ins: [string, string][] = [['本物の感染症', '本物の感染症'], ['肥満', '肥満'], ['老化', '老化'], ['寝不足', '寝不足']];
  const lit = lin(t, K(33, '区別しません'), K(33, '区別しません') + 0.6);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(32)} until={L(33) - 0.2} y={380} size={46} color={C.gray}>40代・50代の男性にとって</Label>
      <Label t={t} at={K(32, '一番残酷')} until={L(33) - 0.2} y={460} size={64} color={C.rose} serif>一番残酷な話</Label>
      <div style={{position: 'absolute', inset: 0, opacity: lin(t, L(33) - 0.2, L(33) + 0.3)}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {ins.map(([w], i) => {
            const at = K(33, w);
            const y = 200 + i * 150;
            const g = lin(t, at + 0.3, at + 1.1);
            return <line key={w} x1={760} y1={y + 50} x2={760 + (1240 - 760) * g} y2={y + 50 + (500 - y - 50) * g} stroke={i === 0 ? C.rose : C.gray} strokeWidth={3} opacity={0.8} />;
          })}
          <circle cx={1330} cy={500} r={90} fill={lit > 0 ? C.roseSoft : 'none'} stroke={C.rose} strokeWidth={4} opacity={0.4 + 0.6 * lit} style={{filter: `drop-shadow(0 0 ${30 * lit}px ${C.rose})`}} />
        </svg>
        {ins.map(([w, lb], i) => (
          <Card key={w} t={t} at={K(33, w)} x={340} y={200 + i * 150} w={420} h={100} text={lb} color={i === 0 ? C.rose : C.gray} size={36} />
        ))}
        <div style={{position: 'absolute', left: 1240, top: 410, width: 180, textAlign: 'center', opacity: 0.4 + 0.6 * lit}}>
          <Icon name="lamp" size={180} color={C.rose} draw={1} />
        </div>
        <Label t={t} at={K(33, '区別しません')} x={1130} w={400} y={620} size={40} color={C.rose}>同じ警報</Label>
        <Label t={t} at={L(34)} y={830} size={38} color={C.gray}>太った体や老けた顔も、無意識に「病気」と結びつけて処理</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-10 体の中の慢性炎症が、顔・肌・臭いとして漏れ出し、0.2秒で判定される
export const C1Leak: React.FC<P> = ({o}) => {
  const t = useT(o);
  const fire = lin(t, K(36, '慢性炎症'), K(36, '慢性炎症') + 1);
  const outs: [string, number, number][] = [['顔つき', 1180, 300], ['肌の色', 1180, 450], ['臭い', 1180, 600]];
  const p2 = lin(t, L(37) - 0.3, L(37) + 0.3);
  const fadeMan = lin(t, K(39, 'フェードアウト'), K(39, 'フェードアウト') + 1.5);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(36)} until={L(37) - 0.3} y={110} size={40} color={C.gray}>「俺は健康だ、風邪も引いていない」と思っていても</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={1 - fadeMan * 0.85}>
          <Silhouette x={700} y={260} h={520} color={C.cyan} glow={0.4} draw={lin(t, o, o + 1)} />
          {[[700, 560], [660, 620], [740, 600], [700, 680], [680, 500]].map(([x, y], i) => (
            <Ember key={i} t={t} at={K(36, 'じわじわ') + i * 0.3} x={x} y={y} r={10 + (i % 2) * 6} />
          ))}
        </g>
        <g opacity={1 - p2}>
          {outs.map(([w, x, y]) => {
            const g = lin(t, K(36, w), K(36, w) + 0.8);
            return <path key={w} d={w === '臭い' ? `M790 ${y + 20}q40-30 80 0t80 0t80 0t80 0` : `M790 ${y + 20}L${790 + 330 * g} ${y + 20}`} fill="none" stroke={C.rose} strokeWidth={3} opacity={g} />;
          })}
        </g>
        {p2 > 0 && <rect x={0} y={250 + ((t - L(37)) % 2) * 300} width={1920} height={3} fill={C.cyan} opacity={0.5 * p2 * (1 - lin(t, K(37, '理屈'), K(37, '理屈') + 0.4))} />}
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: (1 - p2) * fire}}>
        {outs.map(([w, x, y]) => (
          <Label key={w} t={t} at={K(36, w)} x={x} w={360} y={y - 6} size={46} color={C.white}>{w}</Label>
        ))}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <div style={{position: 'absolute', left: 1080, top: 150, width: 640, textAlign: 'center'}}>
          <span style={{fontFamily: F.sans, fontSize: 36, color: C.gray}}>女性の脳のスキャン </span>
          <CountUp to={0.2} decimals={1} at={L(37) - o} dur={1.2} suffix="秒" size={110} color={C.cyan} />
        </div>
        <Bubble t={t} at={K(37, 'なんか無理')} until={L(38)} x={1120} y={380} text="なんか無理" />
        <Bubble t={t} at={K(37, 'この人の隣')} until={L(38)} x={1120} y={490} text="この人の隣には座りたくない" />
        <Label t={t} at={L(38)} until={L(39)} x={1000} w={800} y={430} size={40} color={C.gray}>女性自身も、なぜ無理なのか気づいていない</Label>
        <Bubble t={t} at={K(39, '話が合わなかった')} x={1120} y={360} text="話が合わなかったから" color={C.gray} />
        <Bubble t={t} at={K(39, 'タイプじゃなかった')} x={1120} y={470} text="タイプじゃなかったから" color={C.gray} />
        <Label t={t} at={K(39, 'もっともらしい')} x={1000} w={800} y={600} size={44} color={C.rose}>＝後付けの理由</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-11 顔の「5つの部位」
export const C1FiveParts: React.FC<P> = ({o}) => {
  const t = useT(o);
  const items: [string, string, number][] = [['まぶた', 'まぶたの重み', 43], ['白目', '白目の濁り', 44], ['クマ', '目の下のクマと口角の影', 45], ['あごと首', 'あごと首の境目のたるみ', 46], ['唇', '唇の乾きと血色の悪さ', 47]];
  const p2 = lin(t, L(43) - 0.4, L(43) + 0.2);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(40)} y={200} size={56} serif>顔のどこを見て「炎症」と判定しているのか</Label>
        <Card t={t} at={L(41)} x={560} y={330} w={800} h={220} icon="face" text="鼻の高さ・目の大きさ" cross={K(41, 'ではありません')} />
        <Label t={t} at={L(42)} y={600} size={80} color={C.rose} serif>5つの部位</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <LineFace t={t} x={260} y={130} scale={1.25} droop={0.7} marks={items.map(([part, , n]) => ({part, at: L(n)}))} />
        </svg>
        <div style={{position: 'absolute', left: 900, top: 160, width: 900}}>
          {items.map(([, lb, n], i) => {
            const k = lin(t, L(n), L(n) + 0.5);
            const cur = t >= L(n) && (i === 4 || t < L(items[i + 1][2]));
            const lips = i === 4 && t >= L(48);
            return (
              <div key={lb} style={{display: 'flex', alignItems: 'center', gap: 24, margin: '22px 0', opacity: k * (cur || t > E(48) - 1 ? 1 : 0.5), transform: `translateX(${(1 - k) * 20}px)`}}>
                <div style={{width: 64, height: 64, borderRadius: 32, border: `3px solid ${cur ? C.rose : C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 32, color: C.white}}>{i + 1}</div>
                <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 42, color: C.white}}>{lb}</div>
                {lips && <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 32, color: C.rose, opacity: lin(t, K(48, 'キス'), K(48, 'キス') + 0.5)}}>「キスしたくない」</div>}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C1-12 セルフチェック①：朝イチ無表情カメラ
export const C1Check: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(50)} y={95} size={36} color={C.cyan}>明日の朝・内カメラ・笑顔を作らず無表情で撮る</Label>
      <SelfCheckCard no={1} title="朝イチ無表情カメラ" at={L(49) - o}
        items={['まぶたが重く垂れている', '口角がへの字に下がっている', '顔全体が土気色にくすんでいる']}
        itemAt={[K(51, 'まぶた') - o, K(51, '口角') - o, K(51, '顔全体') - o]}
        verdict="2つ以上 → 慢性炎症が顔に滲み出ている" verdictAt={L(52) - o} />
    </AbsoluteFill>
  );
};

// C1-13 痛みも熱もない「終わりなきボヤ騒ぎ」が24時間365日
export const C1Boya: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(55) - 0.3, L(55) + 0.3);
  const embers = [[960, 470], [900, 560], [1020, 540], [960, 640], [930, 720], [990, 760], [880, 660], [1040, 650]];
  return (
    <AbsoluteFill>
      <Label t={t} at={L(53)} until={L(54) - 0.2} y={360} size={48} color={C.gray}>なぜ40代・50代になると</Label>
      <Label t={t} at={K(53, '病気でもない')} until={L(54) - 0.2} y={440} size={60} serif>病気でもないのに「慢性炎症」が起きるのか</Label>
      <div style={{position: 'absolute', inset: 0, opacity: lin(t, L(54) - 0.2, L(54) + 0.3) * (1 - p2)}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Ember t={t} at={L(54)} x={960} y={460} r={60} color={C.cyan} out={K(54, '引いて')} />
        </svg>
        <Label t={t} at={L(54)} y={640} size={44} color={C.cyan}>普通の怪我や風邪：数日で炎症は引く</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Silhouette x={960} y={250} h={560} color={C.gray} glow={0.2} />
          {embers.map(([x, y], i) => <Ember key={i} t={t} at={L(55) + 0.5 + i * 0.35} x={x} y={y} r={9 + (i % 3) * 4} />)}
        </svg>
        <Label t={t} at={K(55, '痛みも熱も')} x={80} w={700} y={300} size={40} color={C.gray}>痛みも熱もない</Label>
        <Label t={t} at={K(55, '終わりなき')} x={80} w={700} y={380} size={60} color={C.rose} serif>終わりなきボヤ騒ぎ</Label>
        <div style={{position: 'absolute', left: 1240, top: 320, width: 560, textAlign: 'center', opacity: lin(t, K(56, '24時間'), K(56, '24時間') + 0.4)}}>
          <CountUp to={24} at={K(56, '24時間') - o} dur={1} suffix="時間" size={110} />
          <div style={{height: 20}} />
          <CountUp to={365} at={K(56, '365日') - o} dur={1.2} suffix="日" size={110} color={C.rose} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C1-14 最大の着火剤は内臓脂肪：170cmなら72kg超で肥満、40〜50代の2人に1人がメタボと予備軍
export const C1Fat: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(59) - 0.3, L(59) + 0.3);
  const p3 = lin(t, L(60) - 0.3, L(60) + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center'}}><Icon name="fire" size={200} color={C.rose} draw={lin(t, o, o + 1.2)} /></div>
        <Label t={t} at={K(57, '最大の着火剤')} y={500} size={44} color={C.gray}>ボヤ騒ぎの最大の着火剤</Label>
        <Label t={t} at={K(57, '内臓脂肪')} y={570} size={80} color={C.rose} serif>内臓脂肪</Label>
        <Label t={t} at={L(58)} y={720} size={44} color={C.white}>「40代なら普通でしょ」</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Silhouette x={620} y={260} h={560} color={C.cyan} glow={0.4} />
          <line x1={420} y1={260} x2={420} y2={820} stroke={C.gray} strokeWidth={2} />
          <line x1={400} y1={260} x2={440} y2={260} stroke={C.gray} strokeWidth={2} />
          <line x1={400} y1={820} x2={440} y2={820} stroke={C.gray} strokeWidth={2} />
        </svg>
        <Label t={t} at={K(59, '身長')} x={200} w={220} y={510} size={40} color={C.white}>170cm</Label>
        <div style={{position: 'absolute', left: 1000, top: 300, width: 700, textAlign: 'center'}}>
          <div style={{fontFamily: F.sans, fontSize: 38, color: C.gray, opacity: lin(t, K(59, '体重'), K(59, '体重') + 0.4)}}>体重が約</div>
          <CountUp to={72} at={K(59, '体重') - o} dur={1.6} suffix="キロ" size={170} color={C.rose} />
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 52, color: C.rose, opacity: lin(t, K(59, '肥満'), K(59, '肥満') + 0.4)}}>を超えたら肥満</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3}}>
        <Label t={t} at={L(60)} y={140} size={40} color={C.gray}>40代・50代の男性</Label>
        <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center'}}>
          <CountUp to={2} at={K(60, '2人') - o} dur={0.6} suffix="人に" size={150} />
          <CountUp to={1} at={K(60, '1人') - o} dur={0.5} suffix="人" size={150} color={C.rose} />
        </div>
        <Label t={t} at={K(60, 'メタボ')} y={420} size={50} color={C.white}>メタボとその予備軍</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 10}, (_, i) => {
            const hit = i % 2 === 1 && t > L(61) + i * 0.1;
            return <Silhouette key={i} x={330 + i * 140} y={540} h={230} color={hit ? C.rose : C.cyan} glow={hit ? 1 : 0.3} draw={lin(t, L(61) - 0.6, L(61) + 0.4)} />;
          })}
        </svg>
        <Label t={t} at={K(61, '正体')} y={810} size={46} color={C.rose}>冒頭の「2人に1人」の正体</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-15 脂肪細胞のSOSと、終わらない免疫細胞の攻撃
export const C1Cell: React.FC<P> = ({o}) => {
  const t = useT(o);
  const swell = lin(t, L(62), K(62, '悲鳴'));
  const sos = lin(t, K(62, 'SOS'), K(62, 'SOS') + 0.6);
  const gather = lin(t, K(63, '免疫細胞'), K(63, '攻撃'));
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={960} cy={480} r={120 + 90 * swell} fill={C.roseSoft} stroke={C.rose} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${20 * sos}px ${C.rose})`}} />
        {sos > 0 && [0, 1, 2].map((i) => {
          const u = ((t - K(62, 'SOS')) * 0.7 + i / 3) % 1;
          return <circle key={i} cx={960} cy={480} r={(210 + 160 * u)} fill="none" stroke={C.rose} strokeWidth={2} opacity={(1 - u) * 0.6 * sos} />;
        })}
        {Array.from({length: 14}, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const r = 560 - 300 * gather;
          const jit = 8 * Math.sin(t * 4 + i);
          return <circle key={i} cx={960 + (r + jit) * Math.cos(a)} cy={480 + (r + jit) * Math.sin(a) * 0.7} r={16} fill={C.cyan} opacity={lin(t, L(63), L(63) + 0.6)} style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}} />;
        })}
      </svg>
      <Label t={t} at={L(62)} y={110} size={40} color={C.gray}>パンパンに膨れた脂肪細胞</Label>
      <Label t={t} at={K(62, 'SOS')} x={760} w={400} y={450} size={60} color={C.white}>SOS</Label>
      <Label t={t} at={K(63, '免疫細胞')} x={1380} w={500} y={300} size={40} color={C.cyan}>免疫細胞が攻撃</Label>
      <Label t={t} at={K(63, '一生終わりません')} y={820} size={48} color={C.rose}>脂肪が減らない限り、戦いは一生終わらない</Label>
    </AbsoluteFill>
  );
};

// C1-16 アメリカ1万6,000人以上：肥満が進むと炎症の数値が約2倍
export const C1Nhanes: React.FC<P> = ({o}) => {
  const t = useT(o);
  const g = lin(t, K(64, '少し太り'), K(64, '跳ね上がって'));
  const pts: [number, number][] = [[620, 760], [980, 700], [1340, 520]];
  const px = (u: number) => {
    const seg = u * 2;
    const i = Math.min(1, Math.floor(seg));
    const f = seg - i;
    return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
  };
  const [ex, ey] = px(g);
  return (
    <AbsoluteFill>
      <StudyCard who="アメリカ" target="1万6,000人以上の血液データ" found="少し太り始めた段階から炎症の数値が上がる" at={L(64) - o} rowAt={[L(64) - o + 0.2, K(64, '1万') - o, K(64, '少し太り') - o]} x={260} y={110} w={1400} size={38} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(64, '少し太り'), K(64, '少し太り') + 0.4)}}>
        <line x1={560} y1={800} x2={1460} y2={800} stroke={C.gray} strokeWidth={2} />
        <path d={`M${pts[0][0]} ${pts[0][1]}L${g > 0.5 ? `${pts[1][0]} ${pts[1][1]}L` : ''}${ex} ${ey}`} fill="none" stroke={C.rose} strokeWidth={5} style={{filter: `drop-shadow(0 0 8px ${C.rose})`}} />
        <circle cx={ex} cy={ey} r={10} fill={C.rose} />
        {['標準', '少し太り始め', '肥満'].map((s, i) => <text key={s} x={pts[i][0]} y={850} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>{s}</text>)}
      </svg>
      <div style={{position: 'absolute', left: 1420, top: 420, opacity: lin(t, K(64, '約2倍'), K(64, '約2倍') + 0.4)}}>
        <span style={{fontFamily: F.sans, fontSize: 40, color: C.gray}}>約</span>
        <CountUp to={2} at={K(64, '約2倍') - o} dur={1} suffix="倍" size={130} color={C.rose} />
      </div>
      <Label t={t} at={L(65)} x={0} w={1920} y={880 - 60} size={40} color={C.white}>太っていること自体が「ずっと風邪を引いている状態」</Label>
    </AbsoluteFill>
  );
};

// C1-17 もう一つの着火剤は喫煙。加熱式も電子タバコも同じ
export const C1Smoke: React.FC<P> = ({o}) => {
  const t = useT(o);
  const xAll = K(70, '共通して');
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - lin(t, L(68) - 0.3, L(68) + 0.3)}}><Ember t={t} at={K(66, '巨大な')} x={960} y={620} r={50} /></svg>
      <Label t={t} at={L(66)} until={L(68) - 0.3} y={230} size={40} color={C.gray}>慢性炎症と老化を一気に加速させる</Label>
      <Label t={t} at={K(66, '巨大な')} until={L(68) - 0.3} y={290} size={48} color={C.white}>もう一つの巨大な着火剤</Label>
      <Label t={t} at={L(67)} until={L(68) - 0.3} y={700} size={100} color={C.rose} serif>喫煙</Label>
      <div style={{position: 'absolute', inset: 0, opacity: lin(t, L(68) - 0.3, L(68) + 0.3)}}>
        <Card t={t} at={K(68, '紙タバコ')} x={240} y={200} w={440} icon="cig" text="紙タバコ" cross={K(68, 'やめて')} />
        <Card t={t} at={K(68, '加熱式')} x={740} y={200} w={440} icon="heat" text="加熱式タバコ" cross={xAll} />
        <Card t={t} at={K(68, '電子タバコ')} x={1240} y={200} w={440} icon="vape" text="電子タバコ" cross={xAll + 0.5} />
        <Bubble t={t} at={K(68, '変えたから')} until={xAll} x={700} y={480} text="変えたから大丈夫" color={C.gray} />
        <Label t={t} at={L(69)} until={xAll} y={600} size={40} color={C.cyan}>2025〜2026年の最新研究で否定</Label>
        <Label t={t} at={xAll + 0.6} y={520} size={56} color={C.rose} serif>全身でボヤ騒ぎ、血管はボロボロ</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-18 加熱式2本で血管の機能が低下／約700人の調査で肌質が劣化
export const C1Vessel: React.FC<P> = ({o}) => {
  const t = useT(o);
  const thin = lin(t, K(71, '血管の機能'), K(71, '血管の機能') + 2);
  const p2 = lin(t, L(72) - 0.3, L(72) + 0.3);
  const p3 = lin(t, L(74) - 0.3, L(74) + 0.3);
  const wv = 60 - 34 * thin;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(71)} y={130} size={40} color={C.gray}>加熱式タバコを連続で吸った直後</Label>
        <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center'}}><CountUp to={2} at={K(71, '2本') - o} dur={0.6} suffix="本" size={120} color={C.rose} /></div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d={`M200 ${560 - wv}C700 ${500 - wv} 1200 ${620 - wv} 1720 ${560 - wv}`} fill="none" stroke={thin > 0.5 ? C.rose : C.cyan} strokeWidth={5} />
          <path d={`M200 ${560 + wv}C700 ${500 + wv} 1200 ${620 + wv} 1720 ${560 + wv}`} fill="none" stroke={thin > 0.5 ? C.rose : C.cyan} strokeWidth={5} />
          {Array.from({length: 9}, (_, i) => {
            const x = 260 + ((t * 120 + i * 180) % 1460);
            const hurt = lin(t, K(71, '傷つく'), K(71, '傷つく') + 0.6);
            return <ellipse key={i} cx={x} cy={560 + 8 * Math.sin(i)} rx={22 - 6 * hurt} ry={14 - 4 * hurt} fill={C.rose} opacity={0.7 - 0.3 * hurt} />;
          })}
        </svg>
        <Label t={t} at={K(71, '血管の機能')} y={740} size={46} color={C.white}>血管の機能が低下し、血液の細胞が傷つく</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <LineFace t={t} x={300} y={120} scale={1.2} droop={0.4} marks={[{part: '額', at: K(72, '額'), label: '額'}, {part: '目元', at: K(72, '目元'), label: '目元'}, {part: '口元', at: K(72, '口元'), label: '口元'}, {part: '首', at: K(72, '首'), label: '首', side: 'r'}]} />
        </svg>
        <div style={{position: 'absolute', left: 1080, top: 200, width: 700}}>
          <div style={{fontFamily: F.sans, fontSize: 38, color: C.gray, opacity: lin(t, L(72), L(72) + 0.4)}}>男女 約700人の調査</div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.white, marginTop: 14, opacity: lin(t, K(72, '電子タバコ'), K(72, '電子タバコ') + 0.4)}}>電子タバコの使用者でも</div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: C.rose, marginTop: 10, opacity: lin(t, K(72, '肌質'), K(72, '肌質') + 0.4)}}>肌質が明らかに劣化</div>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.cyan, marginTop: 40, opacity: lin(t, L(73), L(73) + 0.4)}}>ニコチン → 毛細血管を締め上げる</div>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.cyan, marginTop: 10, opacity: lin(t, K(73, 'コラーゲン'), K(73, 'コラーゲン') + 0.4)}}>ハリを作るコラーゲンを壊す</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3}}>
        <Bubble t={t} at={K(74, '煙が出ない')} x={360} y={180} text="煙が出ないから" color={C.gray} />
        <Bubble t={t} at={K(74, 'タールが')} x={1060} y={180} text="タールが少ないから" color={C.gray} />
        <Label t={t} at={K(74, '絶対に')} y={300} size={50} color={C.rose}>炎症も老け込みも、絶対に止まらない</Label>
        {[['nose', '臭い'], ['moon', '睡眠'], ['hair', '毛髪']].map(([ic, lb], i) => {
          const at = K(75, lb);
          return <Card key={lb} t={t} at={at} x={360 + i * 440} y={460} w={380} h={240} icon={ic} text={lb} color={C.rose} />;
        })}
        <Label t={t} at={K(75, '直撃')} y={760} size={44} color={C.white}>喫煙のダメージは、すべてを直撃する</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-19 高級スキンケアは「燃えている家の外壁にペンキ」。角質層は0.02ミリ
export const C1Paint: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(79) - 0.3, L(79) + 0.3);
  const p3 = lin(t, L(80) - 0.3, L(80) + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(76)} y={150} size={48} serif>美意識の高い人ほどハマる落とし穴</Label>
        <Card t={t} at={K(77, '化粧水')} x={420} y={300} w={500} icon="bottle" text="1本1万円の化粧水・美容液" size={34} />
        <Card t={t} at={K(77, 'メンズエステ')} x={1000} y={300} w={500} icon="clinic" text="メンズエステ" size={34} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
        <div style={{position: 'absolute', left: 560, top: 200, width: 400, textAlign: 'center'}}>
          <Icon name="house" size={380} color={C.cyan} draw={lin(t, L(79), L(79) + 1)} />
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {[[760, 520], [720, 560], [800, 560], [760, 600]].map(([x, y], i) => <Ember key={i} t={t} at={K(79, '中が燃えて') + i * 0.2} x={x} y={y} r={14} />)}
        </svg>
        <div style={{position: 'absolute', left: 1000, top: 300, opacity: lin(t, K(79, 'ペンキ'), K(79, 'ペンキ') + 0.5), transform: `translateY(${Math.sin(t * 3) * 10}px)`}}>
          <Icon name="brush" size={200} color={C.white} draw={1} />
        </div>
        <Label t={t} at={K(79, '外壁')} x={900} w={800} y={560} size={44} color={C.white}>燃えている家の外壁に、高いペンキ</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {[['角質層', 300, C.cyan, L(80)], ['血管', 420, C.rose, K(82, '血管')], ['コラーゲン', 560, C.rose, K(82, 'コラーゲン')]].map(([lb, y, col, at]) => (
            <g key={lb as string} opacity={lin(t, at as number, (at as number) + 0.5)}>
              <path d={`M200 ${y}C600 ${(y as number) - 20} 1000 ${(y as number) + 20} 1400 ${y}`} fill="none" stroke={col as string} strokeWidth={lb === '角質層' ? 3 : 6} strokeDasharray={lb === 'コラーゲン' ? '18 10' : undefined} />
              <text x={1440} y={(y as number) + 12} fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={36}>{lb as string}</text>
            </g>
          ))}
        </svg>
        <div style={{position: 'absolute', left: 300, top: 150, opacity: lin(t, L(80), L(80) + 0.4)}}>
          <span style={{fontFamily: F.sans, fontSize: 38, color: C.gray}}>肌の表面の角質層は わずか </span>
          <CountUp to={0.02} decimals={2} at={K(80, '0.02') - o} dur={1} suffix="ミリ" size={90} color={C.cyan} />
        </div>
        <Label t={t} at={L(81)} x={300} w={700} y={330} size={36} color={C.gray}>＝ラップと同じ薄さ</Label>
        <Label t={t} at={K(82, '濁り')} x={1440} w={460} y={460} size={30} color={C.rose}>炎症で濁る</Label>
        <Label t={t} at={K(82, '焦げて')} x={1440} w={460} y={600} size={30} color={C.rose}>糖化で焦げる</Label>
        <Label t={t} at={K(82, '1ミリも')} y={760} size={50} color={C.white}>外から塗っても「元気のない老け顔」は1ミリも隠せない</Label>
      </div>
    </AbsoluteFill>
  );
};

// C1-20 慢性炎症の「2つの出口」：視覚と嗅覚 → 第2章へ
export const C1Exits: React.FC<P> = ({o}) => {
  const t = useT(o);
  const words = ['まぶたの重み', '白目の濁り', '目の下のクマ', '肌のくすみ', '輪郭のたるみ'];
  const nose = lin(t, L(88), L(88) + 0.8);
  const next = lin(t, L(90) + 2, L(90) + 2.8);
  const fade = 1 - lin(t, E(90) + 0.6, E(90) + 2);
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - next}}>
        <Label t={t} at={L(83)} y={110} size={44} serif>慢性炎症が外へ漏れ出す「2つの出口」</Label>
        <div style={{position: 'absolute', left: 260, top: 220, width: 620, height: 560, borderRadius: 20, border: `2px solid ${C.cyan}`, opacity: lin(t, L(84), L(84) + 0.5) * (1 - nose * 0.5), padding: 30, textAlign: 'center'}}>
          <div style={{fontFamily: F.sans, fontSize: 30, color: C.cyan, letterSpacing: 4}}>EXIT 1</div>
          <Icon name="eye" size={150} color={C.cyan} draw={lin(t, L(84), L(84) + 1)} />
          <div style={{fontFamily: F.serif, fontWeight: 700, fontSize: 52, color: C.white}}>視覚の出口</div>
          {words.map((w, i) => (
            <span key={w} style={{display: 'inline-block', margin: '10px 10px 0', fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray, opacity: lin(t, K(85, w), K(85, w) + 0.4)}}>{w}</span>
          ))}
        </div>
        <div style={{position: 'absolute', left: 1040, top: 220, width: 620, height: 560, borderRadius: 20, border: `${2 + 2 * nose}px solid ${C.rose}`, opacity: lin(t, L(87), L(87) + 0.5), padding: 30, textAlign: 'center', boxShadow: `0 0 ${60 * nose}px rgba(255,59,85,0.45)`}}>
          <div style={{fontFamily: F.sans, fontSize: 30, color: C.rose, letterSpacing: 4}}>EXIT 2</div>
          <Icon name="nose" size={150} color={C.rose} draw={lin(t, L(87), L(87) + 1)} />
          <div style={{fontFamily: F.serif, fontWeight: 700, fontSize: 52, color: C.white}}>嗅覚の出口</div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.rose, marginTop: 20, opacity: nose}}>顔より早く本能に刺さる</div>
        </div>
        <Label t={t} at={K(89, '一瞬で')} y={810} size={44} color={C.white}>高い服も化粧水も、2つの出口から漏れれば一瞬で弾かれる</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: next}}>
        <ChapterTitle no="NEXT ─ CHAPTER 02" title={'0.2秒の嗅覚の科学'} at={L(90) + 2 - o} />
      </div>
    </AbsoluteFill>
  );
};

export const CH1_SCENES: Record<string, React.FC<P>> = {C1Title, C1First, C1Karolinska, C1Faces, C1Distance, C1History, C1Ieyoshi, C1Shield, C1London, C1Lamp, C1Leak, C1FiveParts, C1Check, C1Boya, C1Fat, C1Cell, C1Nhanes, C1Smoke, C1Vessel, C1Paint, C1Exits};
