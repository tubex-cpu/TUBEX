// 恋と欲の化学 rikutsu-019 本編（パートB＝通説の否定＋第1章、C＝第2章、D＝第3章、E＝第4章、F＝結び）。
// 台本 v5（episodes/rikutsu-019-brain-likes/03_script_narration.txt、社長の確定版）。文ごとの時間は episodes/rikutsu-019-brain-likes/video/part?_timeline.json。
// 冒頭（PartA）と同じ映画の質感（粒・色の階調・レンズの光・バーの場面だけシネスコの黒帯）に、研究室の世界観を重ねる。
// 社長 2026-12-14「画面下段字幕とイラストは被せないように」：絵と文字は y≦880（字幕は y≒950〜1010）。案内役は大きな球の頭の2頭身（フラスコの液体の色）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3, useFonts, Subs, Line, Sub, Fig, Glass, MAN, WOMAN} from '../rikutsu10/Kit10';
import {Shot19, AMBER, TEAL, KEY19, KEY19B, SILVER, LIQ, win, Letterbox, FilmLook, Flare, Super, Bokeh, Flasky, Molecule, Telop19, T19, t19win, FX19} from './Kit19';
import {BarSet} from './PartA';
import {
  FLOOR, Ctx, Lab19, Txt, Count, ChapterCard, SceneCard, HostBoard, StudyTag, Brain, Alarm, Bub, Phone, Versus, Steps, HIM, OTHER, Seats, TwoLines, Weeks, TimeBlocks, SameFace,
  RatioBar, MatchDots, Iceberg, Switch2, Gauge, CalPhone, Bridge, Knob, Rate, Cup, PhotoCard, Scale, Stairs19, Oxytocin,
} from './Scenes19';

export type Body19Props = {duration: number; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
type Beat = {from: string; v: (c: Ctx) => React.ReactNode; en?: Enter; ex?: Exit; cam?: [number, number, number?, number?, number?, number?]; bar?: boolean};
type Cfg = {beats: Beat[]; tel: (c: Ctx) => T19[]; flare?: string[]};

const FXS: FX19[] = ['etch', 'flare', 'rack', 'bond', 'shutter', 'cine'];
const tl = (a: number, b: number, rows: T19['rows'], i: number, size = 104, text?: string): T19 => ({a, b, rows, fx: FXS[i % FXS.length], size, text});
const svg = (children: React.ReactNode) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const step3 = (c: Ctx, a: number, on: number, items: string[], title = 'やるべき行動') => <Steps t={c.t} a={a} title={title} items={items} on={on} />;

/** バーの舞台（シネスコの黒帯の場面） */
const Bar: React.FC<{t: number; children?: React.ReactNode; dim?: number}> = ({t, children, dim = 0}) => (
  <>
    <BarSet t={t} dim={dim} />
    <Bokeh t={t} seed={19} o={0.8} y0={60} y1={500} />
    {children}
  </>
);

// ======================================================================
// パートB：通説の否定＋第1章（条件1）
// ======================================================================
const B: Cfg = {
  flare: ['c0', 'c1', 'c1-19', 'c1-27', 'c1-35'],
  beats: [
    {from: 'c0', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c0') - 0.6} label="通説の否定" title={['顔がいい男がモテるのは事実', 'ただし、効くのは第一印象だけ']} />},
    {from: 'c0-01', en: 'blur', ex: 'whipL', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.15} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="耳の痛い現実" gesture={win(c.t, c.S('c0-02'), c.E('c0-02'))} items={[{at: c.kw('c0-02', '顔がいい'), text: '顔がいい男はモテる', hot: true, sub: 'まぎれもない事実'}]} size={66} />
      </>
    )},
    {from: 'c0-03', en: 'whipL', ex: 'fade', cam: [1.0, 1.05], v: (c) => {
      const {t, S, kw} = c;
      const pairs = [0, 1, 2, 3];
      const lot = ramp(t, kw('c0-04', 'くじ引き'), kw('c0-04', 'くじ引き') + 0.8);
      const score = ramp(t, kw('c0-05', '点数'), kw('c0-05', '点数') + 0.8);
      const pick = ramp(t, kw('c0-06', '選ばれた'), kw('c0-06', '選ばれた') + 0.8);
      const sc = [0.85, 0.4, 0.55, 0.3, 0.45, 0.9, 0.35, 0.6];
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          <StudyTag t={t} a={S('c0-03')} place="アメリカ・1960年代" title="大学の新入生のダンスパーティー" />
          <Count t={t} a={kw('c0-03', '750人')} to={750} suf="人以上" x={960} y={250} size={80} />
          {svg(
            <>
              {pairs.map((i) => {
                const mx = 300 + i * 380, wx = mx + 120;
                const hi = pick * (i === 0 ? 1 : 0);
                return (
                  <g key={i}>
                    <ellipse cx={mx + 60} cy={FLOOR - 220} rx={190} ry={260} fill={AMBER} opacity={0.3 * hi} style={{filter: 'blur(30px)'}} />
                    <Fig t={t + i} x={mx} y={FLOOR} s={1.45} color={MAN} ph={i} />
                    <Fig t={t + i + 0.5} x={wx} y={FLOOR} s={1.4} color={WOMAN} female dir={-1} ph={i + 0.5} />
                    <path d={`M${mx},${FLOOR - 340} Q${mx + 60},${FLOOR - 420} ${wx},${FLOOR - 340}`} stroke={C.goldHi} strokeWidth={4} strokeDasharray="8 8" fill="none" opacity={lot} />
                    {[mx, wx].map((x, k) => (
                      <g key={k} opacity={score}>
                        <rect x={x - 50} y={FLOOR - 470} width={100} height={16} rx={6} fill="rgba(216,221,232,0.2)" />
                        <rect x={x - 50} y={FLOOR - 470} width={100 * sc[i * 2 + k] * score} height={16} rx={6} fill={sc[i * 2 + k] > 0.8 ? AMBER : '#8a93a8'} />
                      </g>
                    ))}
                  </g>
                );
              })}
              <text x={960} y={FLOOR - 500} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER} opacity={lot * (1 - score)}>コンピューターが選んだ……実はくじ引き</text>
              <text x={960} y={FLOOR - 500} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER} opacity={score * (1 - pick)}>入口で、係員が顔にこっそり点数</text>
            </>,
          )}
          <Txt x={960} y={FLOOR - 510} size={44} o={pick} hot>また会いたい相手＝顔の点数が高い相手</Txt>
        </>
      );
    }},
    {from: 'c0-07', en: 'fade', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.05} dark={0.6} />
        {svg(<Fig t={c.t} x={960} y={FLOOR} s={2.4} color="#8a93a8" droop={0.8} />)}
        <Bub t={c.t} at={c.kw('c0-07', 'ほら') - 0.1} x={960} y={300} text="ほら、やっぱり顔じゃないか" think />
      </>
    )},
    {from: 'c0-08', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const p = ramp(t, S('c0-08'), S('c0-08') + 1.4);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          {svg(
            <g>
              <line x1={160} y1={520} x2={1760} y2={520} stroke="rgba(216,221,232,0.3)" strokeWidth={6} />
              <rect x={160} y={490} width={120 * p} height={60} rx={10} fill={AMBER} />
              <text x={220} y={460} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={AMBER} opacity={p}>初対面</text>
              <text x={1760} y={600} textAnchor="end" fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER} opacity={p}>恋の長い時間</text>
              <text x={220} y={620} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={28} fill={SILVER} opacity={ramp(t, kw('c0-08', '18歳'), kw('c0-08', '18歳') + 0.4)}>18歳前後・数時間</text>
            </g>,
          )}
          <Txt x={960} y={300} size={70} o={ramp(t, kw('c0-09', '初対面'), kw('c0-09', '初対面') + 0.4)} hot>顔が効くのは、初対面の第一印象だけ</Txt>
        </>
      );
    }},
    {from: 'c0-10', en: 'iris', ex: 'fade', cam: [1.0, 1.04], v: (c) => {
      const {t, S, kw} = c;
      const p = out3(ramp(t, kw('c0-10', '3分の2') - 0.2, kw('c0-10', '3分の2') + 1));
      const p7 = out3(ramp(t, kw('c0-11', '7割'), kw('c0-11', '7割') + 1));
      const sw = ramp(t, S('c0-13'), S('c0-13') + 0.8);
      const r = 200, ang = p * (2 / 3) * Math.PI * 2;
      const x1 = 560 + r * Math.sin(ang), y1 = 520 - r * Math.cos(ang);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('c0-10')} place="カナダ" title="恋愛の始まり方の大規模な調査" />
          {svg(
            <>
              <circle cx={560} cy={520} r={r} fill="rgba(216,221,232,0.12)" />
              {p > 0.01 && <path d={`M560,520 L560,${520 - r} A${r},${r} 0 ${ang > Math.PI ? 1 : 0} 1 ${x1},${y1} Z`} fill={AMBER} />}
              <text x={560} y={800} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER}>付き合う前は友達だった</text>
              <g opacity={ramp(t, S('c0-11') - 0.2, S('c0-11') + 0.3)}>
                <rect x={1000} y={440} width={700} height={70} rx={12} fill="rgba(216,221,232,0.12)" />
                <rect x={1000} y={440} width={700 * 0.7 * p7} height={70} rx={12} fill={KEY19B} />
                <text x={1350} y={600} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER}>そのうち、知り合ったとき恋愛感情ゼロ</text>
              </g>
            </>,
          )}
          <Txt x={560} y={520} size={60} o={p} col="#fff">約3分の2</Txt>
          <Txt x={1350} y={380} size={64} o={p7} col={KEY19B}>7割</Txt>
          <Txt x={960} y={290} size={50} o={win(t, S('c0-12'), S('c0-13') + 0.2)} col={SILVER}>恋のいちばん多い始まり方は、一目惚れではない</Txt>
          <Txt x={960} y={290} size={52} o={sw} hot>ある日から、急に「男」として見始める</Txt>
        </>
      );
    }},
    {from: 'c0-14', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const lock = ramp(t, kw('c0-16', '4つの条件') - 0.2, kw('c0-16', '4つの条件') + 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <div style={{position: 'absolute', left: 520, top: 480, transform: 'translate(-50%,-50%)', opacity: win(t, S('c0-14') - 0.2, S('c0-16') + 0.2), width: 360, height: 520, borderRadius: 40, background: '#0c111d', border: '8px solid #2a3042', overflow: 'hidden'}}>
            <div style={{margin: 30, height: 300, borderRadius: 16, background: 'linear-gradient(180deg,#2c3346,#1a2030)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
              <div style={{width: 140, height: 160, borderRadius: '70px 70px 0 0', background: '#7a8399'}} />
            </div>
            <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 30, color: SILVER}}>写真1枚の勝負</div>
          </div>
          <Txt x={1300} y={380} size={52} o={win(t, S('c0-14'), S('c0-16') + 0.2)} col={SILVER}>写真の勝負＝顔と若さ</Txt>
          <Txt x={1300} y={500} size={58} o={win(t, S('c0-15'), S('c0-16') + 0.2)} hot>勝負は、初対面の先</Txt>
          <div style={{position: 'absolute', left: 960, top: 520, transform: 'translate(-50%,-50%)', display: 'flex', gap: 40, opacity: lock}}>
            {[1, 2, 3, 4].map((n, i) => (
              <div key={n} style={{width: 260, height: 300, borderRadius: 22, background: 'rgba(40,24,12,0.7)', border: `3px solid ${C.goldHi}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, transform: `translateY(${(1 - out3(cl(lock * 2 - i * 0.25))) * 60}px)`}}>
                <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 6}}>条件{n}</div>
                <div style={{width: 70, height: 60, borderRadius: 12, border: `5px solid ${C.goldHi}`, borderTopLeftRadius: 40, borderTopRightRadius: 40}} />
              </div>
            ))}
          </div>
        </>
      );
    }},
    {from: 'c0-17', en: 'fade', ex: 'zoom', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.15} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="今回の前提" gesture={win(c.t, c.S('c0-20'), c.E('c0-20'))} size={50} items={[
          {at: c.kw('c0-18', '不潔'), text: '不潔・身だしなみがボロボロ', sub: 'スタートラインの前で減点'},
          {at: c.kw('c0-19', '今回の動画'), text: '見た目の減点対策', sub: '今回は扱わない（別の動画で）', strike: c.kw('c0-19', '触れません')},
          {at: c.kw('c0-20', '顔や若さ'), text: '顔と若さをひっくり返す4つの条件', hot: true},
        ]} />
      </>
    )},
    {from: 'c0-21', en: 'zoom', ex: 'blur', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.3} />
        <Txt x={960} y={480} size={96} font={SERIF} o={ramp(c.t, c.S('c0-21'), c.S('c0-21') + 0.5)} hot>条件1へ</Txt>
      </>
    )},
    // ---------- 第1章 ----------
    {from: 'c1', en: 'blur', ex: 'whipL', v: (c) => <ChapterCard t={c.t} a={c.S('c1') - 0.6} label="条件1" title={['警戒アラームを止める', '「接触のルール」']} />},
    {from: 'c1-01', en: 'whipL', ex: 'fade', cam: [1.0, 1.08], v: (c) => {
      const {t, S, kw} = c;
      const al = ramp(t, S('c1-04') - 0.2, S('c1-04') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.5} />
          {svg(
            <>
              <Brain t={t} x={760} y={540} s={1.25} amy={ramp(t, kw('c1-02', '見張り番'), kw('c1-02', '見張り番') + 0.6)} alarm={Math.max(ramp(t, kw('c1-03', '危なくない'), kw('c1-03', '危なくない') + 0.4), al)} />
              <Alarm t={t} x={1500} y={330} on={al} label="警戒アラーム" />
            </>,
          )}
          <Txt x={760} y={180} size={46} o={ramp(t, kw('c1-02', '見張り番'), kw('c1-02', '見張り番') + 0.5)} col={SILVER}>知らない男を前にすると、休まず起きている見張り番</Txt>
          <Bub t={t} at={kw('c1-03', '危なくない')} to={S('c1-04')} x={1450} y={560} text="この男は危なくないか" think size={36} />
          <div style={{position: 'absolute', left: 1500, top: 520, transform: 'translateX(-50%)', opacity: ramp(t, kw('c1-04', '優しく'), kw('c1-04', '優しく') + 0.4)}}>
            {[['優しくしても', kw('c1-04', '優しく')], ['高い店をおごっても', kw('c1-04', 'おごって')]].map(([s, a], i) => (
              <div key={i} style={{position: 'relative', fontFamily: SERIFB, fontSize: 44, color: SILVER, whiteSpace: 'nowrap', marginBottom: 20, opacity: ramp(t, a as number, (a as number) + 0.3)}}>
                {s as string}
                <div style={{position: 'absolute', left: -6, top: '50%', height: 5, background: KEY19, width: `${ramp(t, (a as number) + 0.5, (a as number) + 0.9) * 104}%`}} />
              </div>
            ))}
            <div style={{fontFamily: SERIF, fontSize: 56, color: KEY19, opacity: ramp(t, kw('c1-04', '1ミリ'), kw('c1-04', '1ミリ') + 0.4)}}>恋愛モード 0</div>
          </div>
        </>
      );
    }},
    {from: 'c1-05', en: 'flip', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('c1-05')} place="心理学" title="単純接触効果・近接効果" />
          <Txt x={960} y={270} size={40} o={ramp(t, kw('c1-05', '何度も'), kw('c1-05', '何度も') + 0.4)} col={SILVER}>何度も顔を合わせるだけで、好感度が上がる</Txt>
          {svg(<Seats t={t} a={S('c1-06') - 0.3} p={ramp(t, kw('c1-06', '出席回数'), kw('c1-06', '出席回数') + 2)} x={400} y={380} />)}
        </>
      );
    }},
    {from: 'c1-07', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.55} />
          <Txt x={960} y={200} size={56} o={ramp(t, kw('c1-07', '落とし穴'), kw('c1-07', '落とし穴') + 0.4)} hot>残酷な落とし穴</Txt>
          {svg(<TwoLines t={t} a={S('c1-07') + 0.4} good={ramp(t, S('c1-07') + 0.6, S('c1-07') + 2)} bad={ramp(t, S('c1-09') - 0.3, S('c1-09') + 1.6)} x={480} y={380} />)}
          <Bub t={t} at={kw('c1-08', 'なんかイヤ')} to={S('c1-09') + 0.2} x={1500} y={300} text="なんかイヤだな" think size={36} />
        </>
      );
    }},
    {from: 'c1-10', en: 'iris', ex: 'fade', bar: true, cam: [1.0, 1.05], v: (c) => {
      const {t, S, kw} = c;
      const cut = ramp(t, S('c1-11'), S('c1-11') + 1.2);
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={1000} y={790} s={1.95} color={WOMAN} female dir={-1} ph={1.6} />
              <Fig t={t} x={1720 - 470 * cut} y={790} s={2.0} color={OTHER} walk={cut > 0 && cut < 1 ? 1 : 0} dir={-1} />
              <Fig t={t} x={360} y={790} s={2.0} color={HIM} ph={0.4} />
              <Glass x={460} y={700} s={0.85} />
            </>,
          )}
          <Super t={t} a={S('c1-10') + 0.2} b={S('c1-12') + 0.1} rows={['金曜 21:00', 'もう1人の常連']} x={210} y={250} />
          <Txt x={1300} y={260} size={44} o={ramp(t, S('c1-11') + 0.6, S('c1-11') + 1)} col={KEY19B}>必ず隣の席に割り込む</Txt>
        </Bar>
      );
    }},
    {from: 'c1-12', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const a0 = S('c1-12');
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.55} />
          <Phone t={t} x={600} y={470} title="もう1人の常連" msgs={[
            {at: a0 + 0.2, text: 'おはよう！今日もがんばってね', me: true, read: false},
            {at: a0 + 0.8, text: 'お昼なに食べた？', me: true, read: false},
            {at: a0 + 1.4, text: '今週末、ごはんどう？', me: true, read: false},
            {at: a0 + 2.0, text: 'おーい', me: true, read: false},
            {at: a0 + 2.6, text: '来週はどう？', me: true, read: false},
          ]} />
          <Txt x={1340} y={330} size={48} o={ramp(t, kw('c1-12', '追い'), kw('c1-12', '追い') + 0.4)} col={SILVER}>追いLINE・毎週食事に誘う</Txt>
          <Txt x={1340} y={470} size={44} o={ramp(t, S('c1-13'), S('c1-13') + 0.4)} col={SILVER}>本人は「距離を縮めているつもり」</Txt>
          <Txt x={1340} y={610} size={54} o={ramp(t, S('c1-14'), S('c1-14') + 0.4)} hot>脳内では、まったく逆</Txt>
        </>
      );
    }},
    {from: 'c1-15', en: 'fade', ex: 'drop', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const fold = ramp(t, kw('c1-16', 'フォルダ') - 0.6, kw('c1-16', 'フォルダ') + 0.3);
      return (
        <Bar t={t} dim={0.3}>
          {svg(
            <>
              <Fig t={t} x={760} y={790} s={2.0} color={OTHER} lean={0.15} />
              <Fig t={t} x={1150} y={790} s={1.95} color={WOMAN} female dir={-1} lean={-0.1} />
              <Alarm t={t} x={900} y={330} on={ramp(t, S('c1-16'), S('c1-16') + 0.4)} s={0.7} />
              <g opacity={fold} transform={`translate(1600,${640 + (1 - fold) * -100})`}>
                <path d="M-150,-90 L-40,-90 L-10,-120 L150,-120 L150,120 L-150,120 Z" fill="#3a2a2a" stroke={KEY19} strokeWidth={4} />
                <text x={0} y={20} textAnchor="middle" fontFamily="RSerif, serif" fontSize={40} fill={C.ink}>恋愛対象外</text>
              </g>
            </>,
          )}
          <Bub t={t} at={kw('c1-15', 'また来た')} x={1300} y={250} text="また来た" think size={38} />
          <Bub t={t} at={kw('c1-15', 'なんだか')} x={1560} y={350} text="なんだか必死で怖い" think size={38} />
          <Bub t={t} at={kw('c1-15', '断りづらい')} x={1320} y={450} text="断りづらいな" think size={38} />
        </Bar>
      );
    }},
    {from: 'c1-17', en: 'rise', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.2} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="見張り番を眠らせる3つの行動" gesture={win(c.t, c.S('c1-18'), c.E('c1-18') + 0.5)} items={[
          {at: c.S('c1-18') + 0.3, text: '口説かない期間を作る'},
          {at: c.S('c1-18') + 0.6, text: '接触は「回数×短さ」'},
          {at: c.S('c1-18') + 0.9, text: '彼女以外の人への態度'},
        ]} />
      </>
    )},
    {from: 'c1-19', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const loop = ramp(t, S('c1-21'), S('c1-21') + 0.5);
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          {step3(c, S('c1-19'), 0, ['口説かない', '回数×短さ', '他の人への態度'])}
          <Txt x={960} y={230} size={64} o={ramp(t, S('c1-19'), S('c1-19') + 0.4)} hot>「口説かない期間」を作る</Txt>
          {svg(
            <g opacity={win(t, S('c1-20'), S('c1-22') + 0.3)}>
              <rect x={460} y={460} width={260} height={200} rx={20} fill="rgba(216,221,232,0.12)" stroke={SILVER} strokeWidth={3} />
              <text x={590} y={575} textAnchor="middle" fontFamily="RSerif, serif" fontSize={48} fill={C.ink}>家</text>
              <rect x={1200} y={460} width={260} height={200} rx={20} fill="rgba(216,221,232,0.12)" stroke={SILVER} strokeWidth={3} />
              <text x={1330} y={575} textAnchor="middle" fontFamily="RSerif, serif" fontSize={48} fill={C.ink}>職場</text>
              <path d="M740,520 L1180,520" stroke={SILVER} strokeWidth={5} markerEnd="" strokeDasharray="14 12" strokeDashoffset={-t * 60} opacity={loop} />
              <path d="M1180,600 L740,600" stroke={SILVER} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 60} opacity={loop} />
              <Fig t={t} x={740 + ((t * 120) % 440)} y={510} s={0.7} color={MAN} walk={1} />
              <text x={960} y={760} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill={KEY19B} opacity={ramp(t, kw('c1-21', '視界'), kw('c1-21', '視界') + 0.4)}>女性の視界に入る場所がない</text>
            </g>,
          )}
        </>
      );
    }},
    {from: 'c1-22', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const places = [['行きつけのバー', 'バー'], ['毎週通うカフェ', 'カフェ'], ['ジム', 'ジム'], ['趣味のコミュニティ', 'コミュニティ']] as const;
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          {step3(c, S('c1-19'), 0, ['口説かない', '回数×短さ', '他の人への態度'])}
          <Txt x={960} y={220} size={54} o={ramp(t, S('c1-22'), S('c1-22') + 0.4)} col={C.goldHi}>同じ曜日に、同じ場所に顔を出す</Txt>
          {svg(<Weeks t={t} a={S('c1-22') + 0.3} x={150} y={360} />)}
          <div style={{position: 'absolute', left: 1000, top: 330}}>
            {places.map(([s, k], i) => (
              <div key={s} style={{marginBottom: 26, padding: '16px 30px', borderRadius: 18, background: 'rgba(40,24,12,0.6)', border: `2px solid ${AMBER}`, fontFamily: SERIFB, fontSize: 42, color: C.ink, whiteSpace: 'nowrap', opacity: ramp(t, kw('c1-23', k), kw('c1-23', k) + 0.3), width: 560}}>{s}</div>
            ))}
          </div>
        </>
      );
    }},
    {from: 'c1-24', en: 'iris', ex: 'fade', bar: true, cam: [1.0, 1.06], v: (c) => {
      const {t, S, kw} = c;
      const down = ramp(t, kw('c1-26', '1段階'), kw('c1-26', '1段階') + 0.8);
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={420} y={790} s={1.9} color="#b9a890" dir={1} ph={0.2} />
              <Fig t={t} x={760} y={790} s={2.0} color={HIM} dir={-1} ph={0.4} lean={0.05 * Math.sin(t * 3)} />
              <Glass x={860} y={700} s={0.85} />
              <Fig t={t} x={1450} y={790} s={1.9} color={WOMAN} female dir={-1} ph={1.2} />
              <text x={420} y={330} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER}>マスター</text>
              <g transform="translate(1450,260)" opacity={ramp(t, S('c1-26') - 0.2, S('c1-26') + 0.3)}>
                <rect x={-140} y={-30} width={280} height={30} rx={10} fill="rgba(216,221,232,0.2)" />
                <rect x={-140} y={-30} width={280 * (0.8 - 0.25 * down)} height={30} rx={10} fill={KEY19} />
                <text x={0} y={40} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={30} fill={SILVER}>警戒心</text>
              </g>
            </>,
          )}
          <Bub t={t} at={S('c1-24') + 0.3} to={S('c1-25') + 0.4} x={600} y={240} text="ははは" size={34} />
          <Txt x={960} y={230} size={46} o={ramp(t, kw('c1-25', '日常の景色'), kw('c1-25', '日常の景色') + 0.4)} col={C.goldHi}>口説きに来た男ではなく、日常の景色の一部</Txt>
        </Bar>
      );
    }},
    {from: 'c1-27', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          {step3(c, S('c1-27'), 1, ['口説かない', '回数×短さ', '他の人への態度'])}
          <Txt x={960} y={230} size={64} o={ramp(t, S('c1-27'), S('c1-27') + 0.4)} hot>接触は「回数×短さ」</Txt>
          <Txt x={960} y={320} size={40} o={ramp(t, kw('c1-28', '印象の質'), kw('c1-28', '印象の質') + 0.4)} col={SILVER}>大事なのは長さではなく、会うたびに残す印象の質</Txt>
          {svg(<TimeBlocks t={t} a={kw('c1-29', '2時間')} b={kw('c1-29', '5分')} x={470} y={470} />)}
          <Bub t={t} at={kw('c1-30', '今日は')} x={700} y={820} text="今日は仕事どうでした？" size={34} />
          <Bub t={t} at={kw('c1-30', 'お疲れ')} x={1260} y={820} text="お疲れ様です、お先に" size={34} />
        </>
      );
    }},
    {from: 'c1-32', en: 'iris', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={600} y={790} s={2.0} color={HIM} ph={0.4} />
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} ph={1.6} />
              <Brain t={t} x={1500} y={330} s={0.55} labels={false} amy={1} alarm={0} sleep={ramp(t, kw('c1-34', '安全'), kw('c1-34', '安全') + 0.8)} />
            </>,
          )}
          <Super t={t} a={S('c1-32') + 0.2} b={S('c1-34')} rows={['48歳の彼', '半年、一度も誘っていない']} x={210} y={250} />
          <Bub t={t} at={kw('c1-33', '感じのいい')} to={S('c1-34') + 0.4} x={1150} y={300} text="感じのいい人だな" think size={36} />
          <Txt x={1500} y={600} size={48} o={ramp(t, kw('c1-34', '安全'), kw('c1-34', '安全') + 0.4)} col={C.goldHi}>「この人は安全だ」</Txt>
        </Bar>
      );
    }},
    {from: 'c1-35', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const hold = ramp(t, kw('c1-36', '夫の手'), kw('c1-36', '夫の手') + 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.5} />
          {step3(c, S('c1-35'), 2, ['口説かない', '回数×短さ', '他の人への態度'])}
          <Txt x={960} y={220} size={58} o={win(t, S('c1-35'), S('c1-36') + 0.3)} hot>「彼女以外の人」への態度</Txt>
          <StudyTag t={t} a={S('c1-36') + 0.1} place="アメリカ" title="電気ショックの予告と、手を握る実験" y={200} />
          {svg(
            <>
              <Brain t={t} x={700} y={560} s={1} amy={1} alarm={1 - hold} sleep={hold * 0.85} />
              <g transform="translate(1380,560)" opacity={ramp(t, S('c1-36') + 0.5, S('c1-36') + 1)}>
                <path d="M-40,-200 L10,-90 L-20,-90 L30,20" stroke={KEY19} strokeWidth={12} fill="none" opacity={1 - hold} />
                <path d="M-160,120 Q-80,60 -10,100" stroke={WOMAN} strokeWidth={46} strokeLinecap="round" fill="none" opacity={hold} />
                <path d="M160,120 Q80,60 10,100" stroke={MAN} strokeWidth={46} strokeLinecap="round" fill="none" opacity={hold} />
                <text x={0} y={220} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER} opacity={hold}>関係の良い夫の手</text>
              </g>
            </>,
          )}
          <Txt x={960} y={330} size={50} o={ramp(t, kw('c1-37', '確信'), kw('c1-37', '確信') + 0.4)} hot>眠らせるのは「この人は信用できる」という確信</Txt>
        </>
      );
    }},
    {from: 'c1-38', en: 'fade', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const trash = ramp(t, kw('c1-42', 'ゴミ箱'), kw('c1-42', 'ゴミ箱') + 0.6);
      return (
        <Bar t={t} dim={0.25 * ramp(t, S('c1-40'), S('c1-40') + 0.6)}>
          {svg(<SameFace t={t} a={S('c1-38') - 0.2} good={false} />)}
          <Txt x={960} y={230} size={42} o={win(t, S('c1-38'), S('c1-39') + 0.2)} col={SILVER}>女性は「自分以外の誰かに向けている態度」を見ている</Txt>
          <Bub t={t} at={kw('c1-39', 'ため口')} to={S('c1-41')} x={760} y={300} text="これ、早くして" size={34} />
          <Bub t={t} at={S('c1-41')} x={1300} y={300} text="付き合ったら、私にもあの顔を見せるんだな" think size={34} />
          <Txt x={960} y={420} size={56} o={trash} hot>それまでの優しさは、すべてゴミ箱行き</Txt>
        </Bar>
      );
    }},
    {from: 'c1-43', en: 'iris', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      return (
        <Bar t={t}>
          {svg(
            <>
              <SameFace t={t} a={S('c1-43') - 0.2} good />
              <Brain t={t} x={1640} y={330} s={0.45} labels={false} amy={ramp(t, S('c1-46') - 0.3, S('c1-46'))} sleep={ramp(t, kw('c1-46', '目を閉じ') - 0.2, kw('c1-46', '目を閉じ') + 0.6)} />
            </>,
          )}
          <Txt x={960} y={230} size={44} o={ramp(t, S('c1-43') + 0.3, S('c1-43') + 0.8)} col={C.goldHi}>マスターにも、店員にも、彼女にも、同じ温度</Txt>
        </Bar>
      );
    }},
    {from: 'c1-47', en: 'rise', ex: 'blur', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.3} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="条件1" gesture={win(c.t, c.S('c1-48'), c.E('c1-48') + 0.5)} items={[
          {at: c.kw('c1-47', '口説かない'), text: 'まずは口説かない'},
          {at: c.kw('c1-47', '短く'), text: '短く、いい印象を積む'},
          {at: c.kw('c1-47', '誰の前'), text: '誰の前でも顔を変えない'},
          {at: c.kw('c1-48', '無傷'), text: '無傷で通過して、次のステップへ', hot: true},
        ]} />
      </>
    )},
  ],
  tel: (c) => [
    tl(c.kw('c0-12', '一目惚れ') - 0.1, c.E('c0-12') + 0.4, [[['一目惚れ', true], ['ではありません', false]]], 0, 104, '一目惚れではありません'),
    tl(c.S('c1-09') - 0.05, c.E('c1-09') + 0.4, [[['会うほど', false]], [['嫌いになる', true]]], 1, 108, 'どんどん嫌いになっていくのです'),
    tl(c.kw('c1-16', '恋愛対象外') - 0.1, c.E('c1-16') + 0.4, [[['恋愛対象外フォルダ', true]]], 2, 110),
    tl(c.kw('c1-25', '日常') - 0.1, c.E('c1-25') + 0.4, [[['日常の景色の', false], ['一部', true]]], 3, 104),
    tl(c.kw('c1-46', '正体') - 0.1, c.E('c1-46') + 0.3, [[['正体が読めた男', true]]], 4, 110),
  ],
};

// ======================================================================
// パートC：第2章（条件2）
// ======================================================================
const Cc: Cfg = {
  flare: ['c2', 'c2-23', 'c2-34', 'c2-43', 'c2-56'],
  beats: [
    {from: 'c2', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c2') - 0.6} label="条件2" title={['女の脳に「ご褒美」を刷り込む', '「会話の設計」']} />},
    {from: 'c2-01', en: 'blur', ex: 'fade', cam: [1.04, 1.0], v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          {svg(
            <>
              <Brain t={t} x={600} y={560} s={1.1} rew={ramp(t, kw('c2-02', 'ご褒美'), kw('c2-02', 'ご褒美') + 0.6)} />
              <Molecule kind="dopamine" t={t} x={1400} y={470} s={1.05} p={ramp(t, kw('c2-03', 'ドーパミン') - 0.6, kw('c2-03', 'ドーパミン') + 1.6)} col={KEY19B} name="ドーパミン" sub="快楽と執着を生む" />
            </>,
          )}
          <Txt x={960} y={200} size={50} o={win(t, S('c2-01'), S('c2-02') + 0.4)} hot>「この男と話すと気持ちいい」</Txt>
        </>
      );
    }},
    {from: 'c2-04', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Txt x={960} y={230} size={50} o={ramp(t, S('c2-04'), S('c2-04') + 0.4)} col={SILVER}>いちばん強くドーパミンを出させるものは？</Txt>
          <div style={{position: 'absolute', left: 960, top: 380, transform: 'translateX(-50%)', display: 'flex', gap: 50}}>
            {[['面白いトーク', kw('c2-05', '面白い')], ['あなたの自慢話', kw('c2-05', '自慢話')]].map(([s, a], i) => (
              <div key={i} style={{position: 'relative', padding: '24px 40px', borderRadius: 20, border: '2px solid rgba(216,221,232,0.4)', fontFamily: SERIFB, fontSize: 48, color: SILVER, opacity: ramp(t, a as number, (a as number) + 0.3), whiteSpace: 'nowrap'}}>
                {s as string}
                <div style={{position: 'absolute', left: 20, right: 20, top: '50%', height: 6, background: KEY19, transform: `scaleX(${ramp(t, (a as number) + 0.4, (a as number) + 0.8)})`, transformOrigin: 'left'}} />
              </div>
            ))}
          </div>
          <Txt x={960} y={680} size={96} font={SERIF} o={ramp(t, S('c2-06'), S('c2-06') + 0.4)} hot>女性自身の話</Txt>
        </>
      );
    }},
    {from: 'c2-07', en: 'flip', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const coin = ramp(t, kw('c2-08', '2割'), kw('c2-08', '2割') + 1);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('c2-07')} place="ハーバード大学" title="自分のことを話しているときの脳" />
          {svg(
            <>
              <Brain t={t} x={560} y={560} s={0.95} rew={ramp(t, kw('c2-07', 'ご褒美'), kw('c2-07', 'ご褒美') + 0.6)} />
              <g transform="translate(1350,560)" opacity={ramp(t, S('c2-08') - 0.2, S('c2-08') + 0.3)}>
                {Array.from({length: 10}, (_, i) => {
                  const lost = i >= 8;
                  return <ellipse key={i} cx={-200 + (i % 5) * 100} cy={Math.floor(i / 5) * 90 - 60 + (lost ? coin * 260 : 0)} rx={40} ry={40} fill={C.goldHi} opacity={lost ? 1 - coin * 0.8 : 1} stroke="#7a5a22" strokeWidth={4} />;
                })}
                <text x={0} y={-150} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER}>もらえるお金</text>
              </g>
            </>,
          )}
          <Txt x={1350} y={810} size={46} o={coin} col={KEY19B}>2割近く減っても「自分の話」を選ぶ</Txt>
          <Txt x={960} y={290} size={48} o={ramp(t, S('c2-09'), S('c2-09') + 0.4)} hot>お金を手放してでも欲しい、最高のご褒美</Txt>
        </>
      );
    }},
    {from: 'c2-10', en: 'iris', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const glow = ramp(t, kw('c2-13', 'ドーパミン'), kw('c2-13', 'ドーパミン') + 0.6);
      const tired = ramp(t, S('c2-14'), S('c2-14') + 0.8);
      return (
        <Bar t={t}>
          {svg(
            <>
              <ellipse cx={620} cy={560} rx={240} ry={300} fill={AMBER} opacity={0.35 * glow} style={{filter: 'blur(30px)'}} />
              <Fig t={t} x={620} y={790} s={2.05} color={OTHER} lean={0.08 * Math.sin(t * 4)} />
              <Fig t={t} x={1240} y={790} s={1.95 - 0.1 * tired} color={WOMAN} female dir={-1} droop={tired} />
            </>,
          )}
          <Bub t={t} at={kw('c2-11', '仕事')} x={420} y={250} text="仕事の話" size={34} />
          <Bub t={t} at={kw('c2-11', '趣味')} x={700} y={320} text="趣味の話" size={34} />
          <Bub t={t} at={kw('c2-11', '武勇伝')} x={460} y={400} text="昔の武勇伝" size={34} />
          <Bub t={t} at={kw('c2-12', 'わかる')} x={800} y={480} text="わかる、俺も昔さ" size={38} gold />
          <Txt x={620} y={240} size={38} o={glow * (1 - win(t, kw('c2-13', '気持ちよく') - 0.1, c.E('c2-13') + 0.3, 0.1))} col={AMBER}>気持ちよくなっていたのは、しゃべっている男だけ</Txt>
          <Bub t={t} at={kw('c2-14', 'もう次は')} x={1400} y={320} text="もう次はいいかな" think size={36} />
        </Bar>
      );
    }},
    {from: 'c2-15', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.5} />
          <Txt x={960} y={180} size={52} o={ramp(t, S('c2-15'), S('c2-15') + 0.4)} col={KEY19B}>会話の地雷、あと2つ</Txt>
          {svg(<Fig t={t} x={420} y={FLOOR} s={2.1} color={OTHER} />)}
          <Bub t={t} at={kw('c2-16', '俺もそれ')} x={640} y={320} text="俺もそれ好き！" size={40} tail="l" />
          <Bub t={t} at={kw('c2-17', '今日も')} x={660} y={460} text="今日もかわいいね" size={40} tail="l" />
          <Bub t={t} at={kw('c2-17', '若いね')} x={600} y={590} text="若いね" size={40} tail="l" />
          {svg(<Fig t={t} x={1500} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} droop={0.3 * ramp(t, S('c2-19'), S('c2-19') + 1)} />)}
          <Bub t={t} at={kw('c2-19', '自分の意見')} x={1360} y={260} text="この人、自分の意見がないな" think size={32} />
          <Bub t={t} at={kw('c2-19', '誰にでも')} x={1380} y={370} text="誰にでも同じこと言ってるんだろうな" think size={32} />
          <Bub t={t} at={kw('c2-19', '下心')} x={1360} y={480} text="下心が見え透いてる" think size={32} />
          {[['つまらないおじさん', kw('c2-20', 'つまらない'), 1000, 690], ['軽いおじさん', kw('c2-20', '軽い'), 1000, 790]].map(([s, a, x, y], i) => (
            <div key={i} style={{position: 'absolute', left: x as number, top: y as number, transform: `translate(-50%,-50%) rotate(-6deg) scale(${1.6 - 0.6 * out3(ramp(t, a as number, (a as number) + 0.25))})`, opacity: ramp(t, a as number, (a as number) + 0.2), padding: '8px 26px', border: `5px solid ${KEY19}`, borderRadius: 12, fontFamily: SERIFB, fontSize: 44, color: KEY19, whiteSpace: 'nowrap'}}>{s as string}</div>
          ))}
        </>
      );
    }},
    {from: 'c2-21', en: 'rise', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.25} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="ドーパミンを出させる会話の型" gesture={win(c.t, c.S('c2-22'), c.E('c2-22') + 0.5)} items={[
          {at: c.S('c2-22') + 0.3, text: '女性7、男3の「1問深掘り」'},
          {at: c.S('c2-22') + 0.6, text: '合わせるのは「価値観」'},
          {at: c.S('c2-22') + 0.9, text: '褒めるのは「中身と記憶」'},
        ]} />
      </>
    )},
    {from: 'c2-23', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          {step3(c, S('c2-23'), 0, ['1問深掘り', '価値観で重なる', '中身と記憶を褒める'], '会話の型')}
          <Txt x={960} y={230} size={60} o={ramp(t, S('c2-23'), S('c2-23') + 0.4)} hot>「女性7、男3」の1問深掘り</Txt>
          {svg(<RatioBar t={t} a={kw('c2-23', '女性7')} x={410} y={330} />)}
          <div style={{position: 'absolute', left: 960, top: 560, transform: 'translateX(-50%)', display: 'flex', gap: 40}}>
            {['アドバイス', '解決策', '自分語り'].map((s, i) => {
              const a = kw('c2-24', s);
              return (
                <div key={s} style={{position: 'relative', padding: '18px 34px', borderRadius: 18, border: '2px solid rgba(216,221,232,0.4)', fontFamily: SERIFB, fontSize: 44, color: SILVER, opacity: ramp(t, a, a + 0.3)}}>
                  {s}
                  <div style={{position: 'absolute', left: 16, right: 16, top: '50%', height: 6, background: KEY19, transform: `scaleX(${ramp(t, kw('c2-24', '封印'), kw('c2-24', '封印') + 0.4)})`, transformOrigin: 'left'}} />
                </div>
              );
            })}
          </div>
          <Txt x={960} y={760} size={44} o={ramp(t, kw('c2-24', '封印'), kw('c2-24', '封印') + 0.4)} col={KEY19B}>すべて封印</Txt>
        </>
      );
    }},
    {from: 'c2-25', en: 'fade', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const good = ramp(t, S('c2-26'), S('c2-26') + 0.4);
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={620} y={790} s={2.0} color={good > 0.5 ? HIM : OTHER} />
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Bub t={t} at={S('c2-25') + 0.2} x={1250} y={250} text="最近、今の仕事ちょっと向いてない気がして" size={34} tail="r" />
          <Bub t={t} at={kw('c2-25', 'いや')} to={S('c2-26')} x={560} y={360} text="いや、続けるべきだよ" size={36} tail="l" />
          <Bub t={t} at={kw('c2-25', '俺も昔')} to={S('c2-26')} x={600} y={460} text="俺も昔はさ" size={36} tail="l" />
          <Bub t={t} at={S('c2-27')} x={600} y={360} text="へえ、なんでそう思ったの？" size={38} gold tail="l" />
          <Bub t={t} at={S('c2-28')} x={600} y={470} text="それ、昔から感じてたの？" size={38} gold tail="l" />
        </Bar>
      );
    }},
    {from: 'c2-29', en: 'fade', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const talk = ramp(t, S('c2-30'), S('c2-30') + 2);
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={620} y={790} s={2.0} color={HIM} lean={0.06 * Math.max(0, Math.sin(t * 2.4))} />
              <ellipse cx={1250} cy={560} rx={240} ry={300} fill={AMBER} opacity={0.35 * talk} style={{filter: 'blur(30px)'}} />
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} />
              {Array.from({length: 6}, (_, i) => <rect key={i} x={1040 - i * 40} y={240 + i * 60} width={120 + i * 30} height={40} rx={20} fill="rgba(243,201,194,0.35)" opacity={cl(talk * 6 - i)} />)}
            </>,
          )}
          <Txt x={960} y={230} size={42} o={win(t, S('c2-29'), S('c2-31'))} col={SILVER}>否定せず、うなずきながら黙って聞く</Txt>
          <Bub t={t} at={kw('c2-31', 'なんで')} x={1350} y={250} text="なんであんなに話しちゃったんだろう" think size={32} />
          <Bub t={t} at={kw('c2-31', 'スッキリ')} x={1420} y={350} text="でも、なんかスッキリした" think size={34} gold />
        </Bar>
      );
    }},
    {from: 'c2-32', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {svg(<Molecule kind="dopamine" t={t} x={560} y={430} s={1.0} p={ramp(t, S('c2-32'), S('c2-32') + 1.6)} col={KEY19B} name="ドーパミン" sub="「スッキリした」の正体" />)}
          <Txt x={1320} y={380} size={44} o={ramp(t, S('c2-33'), S('c2-33') + 0.4)} col={SILVER}>次に会いたくなるのは</Txt>
          <Txt x={1320} y={470} size={44} o={ramp(t, kw('c2-33', '面白い'), kw('c2-33', '面白い') + 0.4)} col="#8a93a8">面白い話をしてくれた男 ではなく</Txt>
          <Txt x={1320} y={580} size={54} o={ramp(t, kw('c2-33', '自分に'), kw('c2-33', '自分に') + 0.4)} hot>気持ちよく話させてくれた男</Txt>
        </>
      );
    }},
    {from: 'c2-34', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          {step3(c, S('c2-34'), 1, ['1問深掘り', '価値観で重なる', '中身と記憶を褒める'], '会話の型')}
          <Txt x={960} y={220} size={54} o={win(t, S('c2-34'), S('c2-35') + 0.2)} hot>合わせる場所を「趣味」から「価値観」へ</Txt>
          <Txt x={960} y={220} size={50} o={ramp(t, S('c2-35') + 0.2, S('c2-35') + 0.6)} col={C.goldHi}>好意を決めるのは、一致の「数」ではなく「割合」</Txt>
          {svg(<MatchDots t={t} a={kw('c2-36', '20個')} b={kw('c2-36', '10個話して')} />)}
        </>
      );
    }},
    {from: 'c2-37', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          {svg(<Iceberg t={t} a={S('c2-37')} b={kw('c2-40', '人をどう')} deep={['人をどう扱うか', '何に腹を立てるか', '何を大事にしているか']} />)}
          <Txt x={960} y={170} size={44} o={win(t, S('c2-37'), S('c2-38') + 0.4)} col={SILVER}>趣味まで嘘で合わせると、すぐ見抜かれる</Txt>
          <Bub t={t} at={kw('c2-38', 'どこが')} to={S('c2-39')} x={460} y={300} text="それ、どこがおいしいの？" size={34} />
          <Bub t={t} at={kw('c2-41', 'それは腹立つ')} x={480} y={300} text="それは腹立つね、俺もそういうの許せないな" size={32} gold />
          <Txt x={960} y={170} size={48} o={ramp(t, S('c2-42'), S('c2-42') + 0.4)} hot>芯の部分で「この人とは分かり合える」</Txt>
        </>
      );
    }},
    {from: 'c2-43', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const cards = [
        {s: '顔・若さ', ok: false, a: kw('c2-43', '顔')},
        {s: '能力・気配り', ok: true, a: kw('c2-43', '能力')},
        {s: '記憶', ok: true, a: kw('c2-43', '記憶')},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          {step3(c, S('c2-43'), 2, ['1問深掘り', '価値観で重なる', '中身と記憶を褒める'], '会話の型')}
          <Txt x={960} y={220} size={54} o={ramp(t, S('c2-43'), S('c2-43') + 0.4)} hot>褒める対象を変える</Txt>
          <div style={{position: 'absolute', left: 960, top: 300, transform: 'translateX(-50%)', display: 'flex', gap: 46}}>
            {cards.map((k, i) => (
              <div key={i} style={{width: 380, height: 300, borderRadius: 22, background: k.ok ? 'rgba(60,32,10,0.6)' : 'rgba(18,22,36,0.7)', border: `3px solid ${k.ok ? AMBER : 'rgba(150,160,185,0.4)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, opacity: ramp(t, k.a, k.a + 0.3)}}>
                <div style={{fontFamily: SANS, fontSize: 80, color: k.ok ? AMBER : KEY19}}>{k.ok ? '○' : '×'}</div>
                <div style={{fontFamily: SERIFB, fontSize: 48, color: C.ink}}>{k.s}</div>
              </div>
            ))}
          </div>
          <Txt x={960} y={720} size={44} o={ramp(t, kw('c2-44', '好意の返報性'), kw('c2-44', '好意の返報性') + 0.4)} col={C.goldHi}>好意の返報性：好いてくれる相手を好きになる</Txt>
          <Txt x={960} y={810} size={40} o={ramp(t, kw('c2-46', '値踏み'), kw('c2-46', '値踏み') + 0.4)} col={SILVER}>外見や年齢で値踏みされてきた女性ほど、下心に敏感</Txt>
        </>
      );
    }},
    {from: 'c2-47', en: 'fade', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const glow = ramp(t, S('c2-53') + 1, S('c2-53') + 2);
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={600} y={790} s={2.0} color={HIM} />
              <ellipse cx={1250} cy={540} rx={240} ry={300} fill={AMBER} opacity={0.35 * glow} style={{filter: 'blur(30px)'}} />
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Bub t={t} at={S('c2-48')} to={S('c2-50')} x={640} y={270} text="そこまで先回りして動けるの、すごいね" size={32} gold tail="l" />
          <Bub t={t} at={S('c2-49')} to={S('c2-50')} x={600} y={370} text="その気配り、なかなかできることじゃないよ" size={32} gold tail="l" />
          <Bub t={t} at={S('c2-51')} x={700} y={300} text="そういえば、3週間前に言ってた異動の件、うまくいった？" size={30} gold tail="l" />
          <Txt x={1250} y={420} size={40} o={win(t, S('c2-52'), S('c2-53') + 1)} col={SILVER}>「好きだ」とは一言も言っていない</Txt>
          <Bub t={t} at={kw('c2-53', 'ちゃんと')} x={1300} y={300} text="この人は、ちゃんと私の中身を見ている" think size={32} />
        </Bar>
      );
    }},
    {from: 'c2-54', en: 'rise', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.3} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="条件2" items={[
          {at: c.kw('c2-54', '気持ちよく'), text: '気持ちよく話させる'},
          {at: c.kw('c2-54', '価値観'), text: '大事な価値観で重なる'},
          {at: c.kw('c2-54', '中身'), text: '外見ではなく中身と記憶で好意を伝える'},
          {at: c.kw('c2-55', '安心'), text: '安心できて、一緒にいると気持ちいい人', hot: true},
        ]} size={50} />
      </>
    )},
    {from: 'c2-56', en: 'punch', ex: 'iris', cam: [1.0, 1.06], v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.55} />
          {svg(<Switch2 t={t} a={S('c2-57') - 0.2} good={ramp(t, kw('c2-57', '1つ目'), kw('c2-57', '1つ目') + 0.3)} eros={0} dust={ramp(t, S('c2-58'), S('c2-58') + 1)} />)}
          <Txt x={960} y={150} size={50} o={ramp(t, S('c2-56'), S('c2-56') + 0.4)} col={KEY19B}>残酷な現実</Txt>
              <Txt x={960} y={840} size={40} o={ramp(t, S('c2-59'), S('c2-59') + 0.4)} col={C.goldHi}>第3章：女の脳が恋に切り替わる「3つの場面」</Txt>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.S('c2-06') - 0.05, c.E('c2-06') + 0.6, [[['女性自身の話', true]]], 5, 120),
    tl(c.kw('c2-13', '気持ちよく') - 0.1, c.E('c2-13') + 0.3, [[['気持ちよくなっていたのは', false]], [['しゃべっている男だけ', true]]], 0, 96, 'その2時間、ドーパミンが出て気持ちよくなっていたのは、しゃべっている男の方だけです'),
    tl(c.kw('c2-35', '数') - 0.1, c.E('c2-35') + 0.3, [[['数', false], ['ではなく', false], ['割合', true]]], 1, 116, '一致した数ではなく一致した割合'),
    tl(c.kw('c2-58', '圏外') - 0.1, c.E('c2-58') + 0.5, [[['恋愛の相手としては', false]], [['圏外のまま', true]]], 2, 108),
  ],
};

// ======================================================================
// パートD：第3章（条件3）と3つの場面
// ======================================================================
const D: Cfg = {
  flare: ['c3', 's1', 's2', 's3'],
  beats: [
    {from: 'c3', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c3') - 0.6} label="条件3" title={['いい人止まりの男が', '急に異性として意識される「3つの場面」']} />},
    {from: 'c3-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const wv = ramp(t, kw('c3-02', '揺れ'), kw('c3-02', '揺れ') + 0.8);
      const d = Array.from({length: 61}, (_, i) => {
        const x = 160 + i * 26.6;
        const y = 560 + Math.sin(i * 0.5 - t * 3) * 120 * wv * Math.sin((i / 60) * Math.PI);
        return `${i ? 'L' : 'M'}${x},${y}`;
      }).join(' ');
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          {svg(<path d={d} stroke={wv > 0.1 ? KEY19B : SILVER} strokeWidth={8} fill="none" style={{filter: wv > 0.1 ? `drop-shadow(0 0 12px ${KEY19B})` : undefined}} />)}
          <Txt x={960} y={250} size={52} o={ramp(t, S('c3-01'), S('c3-01') + 0.4)} col={SILVER}>いい人止まりの男に足りないもの</Txt>
          <Txt x={960} y={800} size={44} o={ramp(t, kw('c3-04', 'いつも同じ'), kw('c3-04', 'いつも同じ') + 0.4)} col={SILVER}>便利で安全。でも、ドキドキしない・考えない</Txt>
        </>
      );
    }},
    {from: 'c3-05', en: 'fade', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.2} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="恋愛だけの話ではない" gesture={win(c.t, c.S('c3-07'), c.E('c3-07'))} size={48} items={[
          {at: c.kw('c3-06', '孤独感'), text: '孤独と幸福度の低下に苦しむ男ほど', sub: '「自分の人生の楽しみ」を失っている'},
          {at: c.kw('c3-06', '役割の顔'), text: '「役割の顔」だけで毎日を過ごす'},
          {at: c.kw('c3-07', '自分の人生'), text: '自分の人生を取り戻す', hot: true, sub: '幸せに生きる道と、恋に切り替える道は同じ'},
        ]} />
      </>
    )},
    {from: 'c3-08', en: 'zoom', ex: 'blur', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          <div style={{position: 'absolute', left: 960, top: 480, transform: 'translate(-50%,-50%)', display: 'flex', gap: 50}}>
            {['場面1', '場面2', '場面3'].map((s, i) => (
              <div key={s} style={{width: 340, height: 220, borderRadius: 22, border: `3px solid ${KEY19B}`, background: 'rgba(40,20,10,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 64, color: KEY19B, letterSpacing: 6, opacity: ramp(t, S('c3-08') + 0.3 + i * 0.35, S('c3-08') + 0.7 + i * 0.35), transform: `translateY(${(1 - out3(ramp(t, S('c3-08') + 0.3 + i * 0.35, S('c3-08') + 0.9 + i * 0.35))) * 60}px)`}}>{s}</div>
            ))}
          </div>
        </>
      );
    }},
    // ---------- 場面1 ----------
    {from: 's1', en: 'blur', ex: 'whipL', v: (c) => <SceneCard t={c.t} a={c.S('s1') - 0.6} n={1} label="場面1" title={['会えない時間に', '「自分の世界」が見えたとき']} />},
    {from: 's1-01', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const drop = ramp(t, kw('s1-02', '大きく下がって'), kw('s1-02', '大きく下がって') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('s1-02')} place="イタリア" title="恋の始まりにいる人の脳" />
          {svg(
            <>
              <Molecule kind="serotonin" t={t} x={560} y={440} s={1.0} p={ramp(t, kw('s1-02', 'セロトニン') - 0.6, kw('s1-02', 'セロトニン') + 1.6)} col={TEAL} name="セロトニン" sub="気持ちを抑えるブレーキ" />
              <Gauge t={t} x={1350} y={520} v={0.85 - 0.6 * drop} label="ブレーキ" o={ramp(t, kw('s1-02', 'ブレーキ'), kw('s1-02', 'ブレーキ') + 0.4)} />
            </>,
          )}
          <Txt x={1350} y={760} size={46} o={ramp(t, S('s1-03'), S('s1-03') + 0.4)} hot>1人の相手を、何度も考えてしまう</Txt>
        </>
      );
    }},
    {from: 's1-04', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const a0 = kw('s1-06', '即レス');
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.5} />
          <Txt x={960} y={180} size={52} o={win(t, S('s1-04'), S('s1-05') + 0.3)} hot>考えるには「考える隙間」が必要</Txt>
          <Txt x={960} y={180} size={48} o={ramp(t, S('s1-05') + 0.3, S('s1-05') + 0.7)} col={SILVER}>優しい男は、隙間を自分で全部埋める</Txt>
          <Phone t={t} x={600} y={540} title="トーク" s={0.85} msgs={[
            {at: a0 - 0.6, text: '今度の土曜、空いてる？'},
            {at: a0 - 0.3, text: 'いつでも空いてるよ！', me: true, read: true},
            {at: a0 + 0.2, text: 'じゃあ、また連絡するね'},
            {at: a0 + 0.4, text: '了解！待ってる！', me: true, read: true},
          ]} />
          <div style={{position: 'absolute', left: 1060, top: 380}}>
            {[['休日はいつでも空いている', kw('s1-06', '休日')], ['LINEは数分で即レス', kw('s1-06', 'LINE')], ['SNSには毎回いいね', kw('s1-06', 'SNS')]].map(([s, a], i) => (
              <div key={i} style={{fontFamily: SERIFB, fontSize: 42, color: SILVER, marginBottom: 30, whiteSpace: 'nowrap', opacity: ramp(t, a as number, (a as number) + 0.3)}}>・{s as string}</div>
            ))}
            <div style={{fontFamily: SERIF, fontSize: 48, color: KEY19B, opacity: ramp(t, S('s1-07'), S('s1-07') + 0.4), whiteSpace: 'nowrap'}}>わざわざ考えようとしない</div>
          </div>
        </>
      );
    }},
    {from: 's1-08', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const role = ramp(t, S('s1-09'), S('s1-09') + 0.4), man = ramp(t, S('s1-10'), S('s1-10') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Txt x={960} y={170} size={46} o={ramp(t, S('s1-08'), S('s1-08') + 0.4)} col={SILVER}>女性は無意識に、2つの顔を見分けている</Txt>
          {svg(
            <>
              <g opacity={role}>
                <Fig t={t} x={600} y={780} s={2.0} color="#8a93a8" />
                <rect x={560} y={540} width={80} height={50} rx={6} fill="#d8dde8" />
                <path d="M600,470 L585,540 L600,600 L615,540 Z" fill="#3a4a6a" />
                <text x={600} y={850} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill="#9aa3b8">役割の顔</text>
              </g>
              <g opacity={man}>
                <ellipse cx={1320} cy={560} rx={220} ry={280} fill={AMBER} opacity={0.25} style={{filter: 'blur(30px)'}} />
                <Fig t={t} x={1320} y={780} s={2.0} color={HIM} />
                <text x={1320} y={850} textAnchor="middle" fontFamily="RSerif, serif" fontSize={44} fill={AMBER}>男としての顔</text>
              </g>
            </>,
          )}
          <Bub t={t} at={kw('s1-11', '疲れて')} x={600} y={280} text="いやあ、疲れて寝てるだけ" size={34} />
          <Bub t={t} at={kw('s1-11', '腰が')} x={600} y={380} text="最近腰が痛くて、もう年だよ" size={34} />
        </>
      );
    }},
    {from: 's1-12', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          <Txt x={960} y={150} size={52} o={ramp(t, S('s1-12'), S('s1-12') + 0.4)} hot>誘われる前に「自分のためだけの予定」を入れる</Txt>
          <CalPhone t={t} a={S('s1-13')} x={560} y={560} items={[{at: kw('s1-13', '予定'), day: '土', text: '1人でカフェ・読書'}, {at: S('s1-15') + 0.2, day: '日', text: '温泉までドライブ'}]} />
          <Bub t={t} at={S('s1-14')} x={1300} y={380} text="土曜の朝は、1人でカフェに行って本を読むのが好きで" size={30} gold />
          <Bub t={t} at={S('s1-15')} x={1300} y={500} text="今週末は、少し遠くの温泉までドライブしてくるよ" size={30} gold />
          <Txt x={1300} y={680} size={42} o={ramp(t, S('s1-16'), S('s1-16') + 0.4)} col={SILVER}>無視はしない。返すときは普通に返す</Txt>
          <Txt x={1300} y={770} size={42} o={ramp(t, kw('s1-16', 'ただ'), kw('s1-16', 'ただ') + 0.4)} col={C.goldHi}>ただ、自分の毎日を空けない</Txt>
        </>
      );
    }},
    {from: 's1-17', en: 'iris', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const turn = ramp(t, S('s1-19'), S('s1-19') + 1);
      return (
        <>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 60%, #1c1a2a, #06070d)'}} />
          {svg(
            <>
              <rect x={240} y={260} width={360} height={300} rx={8} fill="#0d1a2c" stroke="#3a4a6a" strokeWidth={6} />
              {Array.from({length: 18}, (_, i) => <circle key={i} cx={260 + ((i * 53) % 320)} cy={280 + ((i * 37) % 260)} r={2} fill="#fff" opacity={0.6} />)}
              <Fig t={t} x={760} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} />
              <g opacity={turn}>
                <ellipse cx={1400} cy={380} rx={300} ry={200} fill="rgba(255,214,150,0.12)" stroke={C.goldHi} strokeWidth={3} strokeDasharray="12 10" />
                <Fig t={t} x={1400} y={520} s={1.1} color={HIM} walk={0.6} />
              </g>
            </>,
          )}
          <Bub t={t} at={kw('s1-18', '今ごろ')} x={1260} y={640} text="今ごろ何してるんだろう" think size={34} />
          <Bub t={t} at={kw('s1-18', '私といない')} x={1380} y={760} text="私といないとき、どんな顔してるんだろう" think size={32} />
          <Txt x={960} y={150} size={46} o={ramp(t, S('s1-17'), S('s1-17') + 0.4)} col={SILVER}>会えない週末、頭の中に自然と隙間が生まれる</Txt>
        </>
      );
    }},
    // ---------- 場面2 ----------
    {from: 's2', en: 'blur', ex: 'whipL', v: (c) => <SceneCard t={c.t} a={c.S('s2') - 0.6} n={2} label="場面2" title={['「2人とも初めて」の', 'ドキドキを一緒に味わったとき']} />},
    {from: 's2-01', en: 'whipL', ex: 'fade', cam: [1.0, 1.05], v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <AbsoluteFill style={{background: 'linear-gradient(180deg,#0c1626,#1a2a2a)'}} />
          <StudyTag t={t} a={S('s2-02')} place="有名な実験" title="吊り橋効果" />
          {svg(
            <>
              <Bridge t={t} a={S('s2-02')} x={460} y={460} sway={1} />
              <Fig t={t} x={760 + Math.sin(t * 2.2) * 8} y={600} s={1.0} color={MAN} walk={0.4} />
              <Fig t={t} x={1150} y={590} s={1.0} color={WOMAN} female dir={-1} o={ramp(t, kw('s2-03', '声をかけて'), kw('s2-03', '声をかけて') + 0.4)} />
            </>,
          )}
          <Txt x={960} y={290} size={44} o={ramp(t, kw('s2-03', '電話'), kw('s2-03', '電話') + 0.4)} col={C.goldHi}>安全な橋より、電話をかける確率がはるかに高い</Txt>
        </>
      );
    }},
    {from: 's2-04', en: 'flip', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const run = win(t, S('s2-05'), kw('s2-05', '女性の映像') + 0.2);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('s2-05')} place="別の実験" title="走って心臓がバクバクしたあとの評価" />
          {svg(
            <>
              <g opacity={run}>
                <Fig t={t} x={960} y={720} s={1.8} color={MAN} walk={2.2} />
                <path d="M1100,380 C1100,340 1160,340 1160,380 C1160,340 1220,340 1220,380 C1220,430 1160,460 1160,480 C1160,460 1100,430 1100,380 Z" fill={KEY19} transform={`translate(1160,410) scale(${1 + 0.15 * Math.abs(Math.sin(t * 8))}) translate(-1160,-410)`} />
              </g>
              <Rate t={t} a={kw('s2-05', 'より魅力的')} x={660} y={720} up label="もともと魅力的な女性" />
              <Rate t={t} a={kw('s2-06', 'より魅力がない')} x={1260} y={720} up={false} label="魅力的ではない女性" />
            </>,
          )}
        </>
      );
    }},
    {from: 's2-07', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const neg = win(t, S('s2-09'), S('s2-10'), 0.4);
      const pos = ramp(t, S('s2-10') + 0.3, S('s2-10') + 1.6);
      const v = 0.5 + 0.35 * Math.sin(t * 1.8) * win(t, S('s2-08'), S('s2-09'), 0.4) + 0.4 * neg + 0.45 * pos;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Txt x={960} y={170} size={50} o={win(t, S('s2-07'), S('s2-08') + 0.4)} col={SILVER}>ドキドキは、好きをゼロから作るスイッチではない</Txt>
          {svg(<Knob t={t} x={960} y={520} v={Math.min(1, v)} plus={neg < 0.5} o={ramp(t, kw('s2-08', '音量'), kw('s2-08', '音量') + 0.4)} />)}
          <Txt x={420} y={520} size={46} o={neg} col={KEY19}>印象がマイナス</Txt>
          <Txt x={420} y={600} size={36} o={neg} col={SILVER}>→ 気持ち悪さが大音量</Txt>
          <Txt x={1500} y={520} size={46} o={pos} col={AMBER}>いい印象を積んだ男</Txt>
          <Txt x={1500} y={600} size={36} o={pos} col={SILVER}>→ 最強の追い風</Txt>
        </>
      );
    }},
    {from: 's2-11', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const walk = ramp(t, S('s2-13'), S('s2-14') + 2);
      return (
        <>
          <AbsoluteFill style={{background: 'linear-gradient(180deg,#140c10,#24140e)'}} />
          {svg(
            <>
              {Array.from({length: 6}, (_, i) => (
                <g key={i}>
                  <rect x={100 + i * 300} y={180} width={220} height={560} fill="#1a1110" stroke="#2c1d14" strokeWidth={3} />
                  <ellipse cx={210 + i * 300} cy={260} rx={26} ry={36} fill={AMBER} opacity={0.75 + 0.2 * Math.sin(t * 3 + i)} style={{filter: `drop-shadow(0 0 20px ${AMBER})`}} />
                </g>
              ))}
              <Fig t={t} x={500 + walk * 500} y={FLOOR} s={1.7} color={HIM} walk={1} />
              <Fig t={t + 0.4} x={640 + walk * 500} y={FLOOR} s={1.65} color={WOMAN} female walk={1} />
            </>,
          )}
          <div style={{position: 'absolute', left: 960, top: 140, transform: 'translateX(-50%)'}}>
            <div style={{position: 'relative', fontFamily: SERIFB, fontSize: 46, color: SILVER, opacity: win(t, S('s2-11'), S('s2-12') + 0.2), whiteSpace: 'nowrap'}}>
              ジェットコースター
              <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 6, background: KEY19, transform: `scaleX(${ramp(t, kw('s2-11', 'ありません') - 0.2, kw('s2-11', 'ありません') + 0.2)})`, transformOrigin: 'left'}} />
            </div>
          </div>
          <Txt x={960} y={160} size={56} o={ramp(t, S('s2-12'), S('s2-12') + 0.4)} hot>2人とも行ったことがない店や場所</Txt>
          <div style={{position: 'absolute', left: 960, top: 300, transform: 'translateX(-50%)', display: 'flex', gap: 30}}>
            {[['初めて入る路地裏の店', '路地裏'], ['初めて食べる料理', '料理'], ['知らない街の散歩', '散歩']].map(([s, k]) => (
              <div key={s} style={{padding: '14px 28px', borderRadius: 16, background: 'rgba(40,24,12,0.7)', border: `2px solid ${AMBER}`, fontFamily: SERIFB, fontSize: 38, color: C.ink, whiteSpace: 'nowrap', opacity: ramp(t, kw('s2-13', k), kw('s2-13', k) + 0.3)}}>{s}</div>
            ))}
          </div>
          <Txt x={960} y={470} size={42} o={win(t, S('s2-15'), S('s2-16') + 0.1)} col={SILVER}>いつもの店では、一生「安心できるおじさん」</Txt>
          <Txt x={960} y={470} size={46} o={ramp(t, S('s2-16'), S('s2-16') + 0.4)} col={C.goldHi}>初めての場所で、音量のつまみが上がる</Txt>
        </>
      );
    }},
    // ---------- 場面3 ----------
    {from: 's3', en: 'blur', ex: 'whipL', v: (c) => <SceneCard t={c.t} a={c.S('s3') - 0.6} n={3} label="場面3" title={['普段は頼れる男が', 'ふと「隙」を見せて小さく頼ってきたとき']} />},
    {from: 's3-01', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const sp = ramp(t, kw('s3-03', 'こぼして'), kw('s3-03', 'こぼして') + 0.6);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Txt x={960} y={160} size={46} o={win(t, S('s3-01'), S('s3-02'))} hot>いちばんズルくて、女の脳を一撃でひっくり返す一手</Txt>
          <StudyTag t={t} a={S('s3-02')} place="アメリカ" title="クイズの録音と、コーヒーの実験" />
          {svg(
            <>
              <g transform="translate(560,0)" opacity={ramp(t, kw('s3-02', '優秀'), kw('s3-02', '優秀') + 0.4)}>
                <rect x={-230} y={300} width={460} height={460} rx={22} fill="rgba(60,32,10,0.5)" stroke={AMBER} strokeWidth={3} />
                <text x={0} y={360} textAnchor="middle" fontFamily="RSerif, serif" fontSize={40} fill={C.goldHi}>ほぼ全問正解</text>
                <Cup t={t} x={-80} y={500} spill={sp} />
                <Rate t={t} a={kw('s3-03', 'いちばん好かれた')} x={110} y={700} up label="好感" />
              </g>
              <g transform="translate(1360,0)" opacity={ramp(t, kw('s3-02', '平均'), kw('s3-02', '平均') + 0.4)}>
                <rect x={-230} y={300} width={460} height={460} rx={22} fill="rgba(18,22,36,0.7)" stroke="rgba(150,160,185,0.45)" strokeWidth={3} />
                <text x={0} y={360} textAnchor="middle" fontFamily="RSerif, serif" fontSize={40} fill="#9aa3b8">平均的な人</text>
                <Cup t={t} x={-80} y={500} spill={ramp(t, S('s3-04'), S('s3-04') + 0.6)} />
                <Rate t={t} a={kw('s3-04', 'ガクン')} x={110} y={700} up={false} label="好感" />
              </g>
            </>,
          )}
        </>
      );
    }},
    {from: 's3-05', en: 'fade', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.2} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="隙が武器になる条件" gesture={win(c.t, c.S('s3-07'), c.E('s3-07'))} size={48} items={[
          {at: c.kw('s3-05', '普段は'), text: '普段は落ち着いて頼りになる男だけ', hot: true},
          {at: c.kw('s3-06', '完璧'), text: '完璧を装う男の前では、ずっと気を張る'},
          {at: c.kw('s3-07', '方向音痴'), text: '「実はひどい方向音痴で」', sub: '笑って弱みを見せる'},
        ]} />
      </>
    )},
    {from: 's3-08', en: 'flip', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const h1 = ramp(t, kw('s3-09', '助けてくれた'), kw('s3-09', '助けてくれた') + 0.5);
      const h2 = ramp(t, kw('s3-09', '自分が手間'), kw('s3-09', '自分が手間') + 0.8);
      const heart = (x: number, sc: number, col: string, o: number) => (
        <path d="M0,-30 C0,-70 60,-70 60,-30 C60,10 0,40 0,60 C0,40 -60,10 -60,-30 C-60,-70 0,-70 0,-30 Z" fill={col} opacity={o} transform={`translate(${x},460) scale(${sc})`} style={{filter: `drop-shadow(0 0 16px ${col})`}} />
      );
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('s3-08')} place="心理学" title="認知的不協和" />
          {svg(
            <>
              {heart(560, 1.2, '#8a93a8', h1)}
              {heart(1360, 1.2 + 1.2 * h2, KEY19B, h2)}
              <text x={560} y={680} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill={SILVER} opacity={h1}>助けてくれた人</text>
              <text x={1360} y={720} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill={AMBER} opacity={h2}>自分が手間をかけて助けた人</text>
            </>,
          )}
          <Bub t={t} at={kw('s3-10', '案外好き')} x={960} y={810} text="私、この人のこと案外好きなのかも" think size={36} />
        </>
      );
    }},
    {from: 's3-11', en: 'iris', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={620} y={790} s={2.0} color={HIM} />
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Txt x={960} y={240} size={42} o={win(t, S('s3-11'), S('s3-13') + 0.2)} col={C.goldHi}>苦手なことだけ笑ってさらけ出し、3分で終わる小さな頼み事</Txt>
          <Bub t={t} at={S('s3-13')} to={S('s3-14')} x={640} y={340} text="〇〇さん、ワイン詳しいよね" size={34} gold tail="l" />
          <Bub t={t} at={kw('s3-13', '俺さっぱり')} to={S('s3-14')} x={700} y={440} text="次どれ頼めばいいか選んでくれない？" size={32} gold tail="l" />
          <Bub t={t} at={S('s3-14')} x={760} y={360} text="この辺のお店詳しいよね、おすすめの1軒だけ教えてくれない？" size={30} gold tail="l" />
        </Bar>
      );
    }},
    {from: 's3-15', en: 'fade', ex: 'iris', v: (c) => {
      const {t, S, kw} = c;
      const sw = ramp(t, kw('s3-16', '放っておけない'), kw('s3-16', '放っておけない') + 0.5);
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          {svg(<Switch2 t={t} a={S('s3-18') - 0.4} good={1} eros={ramp(t, kw('s3-18', '手放せなく'), kw('s3-18', '手放せなく') + 0.3)} />)}
          <div style={{position: 'absolute', left: 960, top: 420, transform: 'translate(-50%,-50%)', opacity: win(t, S('s3-15'), S('s3-18') - 0.2), display: 'flex', alignItems: 'center', gap: 40, whiteSpace: 'nowrap'}}>
            <div style={{fontFamily: SERIFB, fontSize: 64, color: '#8a93a8', opacity: 1 - 0.6 * sw, textDecoration: sw > 0.5 ? 'line-through' : undefined}}>すごいおじさん</div>
            <div style={{fontFamily: SANS, fontSize: 56, color: C.goldHi, opacity: sw}}>→</div>
            <div style={{fontFamily: SERIF, fontSize: 72, opacity: sw, ...{background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}}>放っておけない男</div>
          </div>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c3-02', '揺れ') - 0.3, c.E('c3-02') + 0.6, [[['安心のあとに来る', false], ['「揺れ」', true]]], 3, 108, '安心のあとに来る揺れ'),
    tl(c.kw('s1-19', '気になる男') - 0.2, c.E('s1-19') + 0.5, [[['ただの優しいおじさんから', false]], [['気になる男へ', true]]], 4, 100),
    tl(c.kw('s2-08', '音量') - 0.1, c.E('s2-08') + 0.3, [[['音量調節の', false], ['つまみ', true]]], 5, 110),
    tl(c.kw('s3-17', 'ズルい') - 0.6, c.E('s3-17') + 0.4, [[['これほど', false], ['ズルい男', true], ['はいない', false]]], 0, 104, 'これほどズルい男はいません'),
  ],
};

// ======================================================================
// パートE：第4章（条件4）
// ======================================================================
const E4: Cfg = {
  flare: ['c4', 'c4-21', 'c4-27', 'c4-38'],
  beats: [
    {from: 'c4', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c4') - 0.6} label="条件4" title={['理性を飛ばし', '「時間」で顔を上書きする']} sub="負けない立ち回り" />},
    {from: 'c4-01', en: 'blur', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.25} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="最後の条件" gesture={win(c.t, c.S('c4-02'), c.E('c4-02'))} size={50} items={[
          {at: c.kw('c4-01', '時間'), text: '時間を味方につける'},
          {at: c.kw('c4-01', 'ハンデ'), text: '顔と若さのハンデをひっくり返す'},
          {at: c.kw('c4-01', '疑う回路'), text: '女性の脳の「疑う回路」を閉じる', hot: true},
        ]} />
      </>
    )},
    {from: 'c4-03', en: 'flip', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('c4-03')} place="アメリカ" title="顔写真の点数と、性格の情報" />
          {svg(
            <>
              <PhotoCard t={t} a={S('c4-03') + 0.3} b={kw('c4-03', '正直で親切') + 0.2} x={640} y={520} good />
              <PhotoCard t={t} a={S('c4-03') + 0.5} b={kw('c4-03', '失礼') + 0.2} x={1280} y={520} good={false} />
            </>,
          )}
          <Txt x={960} y={820} size={46} o={ramp(t, S('c4-05'), S('c4-05') + 0.4)} hot>内面を知るほど、顔の見え方そのものが変わる</Txt>
        </>
      );
    }},
    {from: 'c4-06', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('c4-06')} place="研究" title="カップルと夫婦の見た目の釣り合い" />
          <Count t={t} a={kw('c4-06', '167組')} to={167} suf="組" x={960} y={280} size={90} />
          {svg(
            <>
              <Scale t={t} x={600} y={700} tilt={0} label="知り合って1ヶ月以内" o={ramp(t, S('c4-07'), S('c4-07') + 0.4)} col={SILVER} />
              <Scale t={t} x={1320} y={700} tilt={-14 * ramp(t, kw('c4-08', '消えて'), kw('c4-08', '消えて') + 0.8)} label="9ヶ月以上知り合ってから" o={ramp(t, S('c4-08'), S('c4-08') + 0.4)} />
            </>,
          )}
          <Txt x={600} y={380} size={40} o={ramp(t, kw('c4-07', '釣り合って'), kw('c4-07', '釣り合って') + 0.4)} col={SILVER}>見た目がはっきり釣り合う</Txt>
          <Txt x={1320} y={380} size={40} o={ramp(t, kw('c4-08', '消えて'), kw('c4-08', '消えて') + 0.4)} col={AMBER}>釣り合いが、きれいに消える</Txt>
        </>
      );
    }},
    {from: 'c4-09', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const lp = ramp(t, kw('c4-10', '長期戦'), kw('c4-10', '長期戦') + 1.4);
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {svg(
            <>
              <g opacity={ramp(t, kw('c4-10', '短期戦'), kw('c4-10', '短期戦') + 0.4)}>
                <text x={300} y={430} fontFamily="RSans, sans-serif" fontSize={36} fill="#9aa3b8">短期戦</text>
                <rect x={300} y={460} width={260} height={60} rx={10} fill="#5d6680" />
                <text x={600} y={505} fontFamily="RSerif, serif" fontSize={36} fill="#9aa3b8">若いイケメンに勝てない</text>
              </g>
              <g opacity={ramp(t, kw('c4-10', '長期戦'), kw('c4-10', '長期戦') + 0.4)}>
                <text x={300} y={640} fontFamily="RSans, sans-serif" fontSize={36} fill={AMBER}>長期戦</text>
                <rect x={300} y={670} width={1320 * lp} height={60} rx={10} fill={AMBER} />
                <text x={300 + 1320 * lp - 20} y={790} textAnchor="end" fontFamily="RSerif, serif" fontSize={36} fill={AMBER} opacity={lp}>見た目のハンデが消えていく</text>
              </g>
            </>,
          )}
          <Txt x={960} y={230} size={72} font={SERIF} o={ramp(t, S('c4-09'), S('c4-09') + 0.4)} hot>顔でも若さでもない</Txt>
        </>
      );
    }},
    {from: 'c4-11', en: 'iris', ex: 'fade', cam: [1.0, 1.06], v: (c) => {
      const {t, S, kw} = c;
      const low = ramp(t, kw('c4-12', 'むしろ下がって') - 0.4, kw('c4-12', 'むしろ下がって') + 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.25} dark={0.5} />
          <StudyTag t={t} a={S('c4-12')} place="ロンドン大学" title="深く愛している相手の写真を見る脳" />
          {svg(<Brain t={t} x={860} y={560} s={1.25} amy={ramp(t, kw('c4-12', '扁桃体'), kw('c4-12', '扁桃体') + 0.4)} alarm={0} sleep={low} pfc={ramp(t, kw('c4-12', '前頭前野'), kw('c4-12', '前頭前野') + 0.4)} pfcLow={low} />)}
          <Txt x={1520} y={420} size={44} o={ramp(t, kw('c4-12', '前頭前野'), kw('c4-12', '前頭前野') + 0.4)} col={TEAL}>疑う・評価する</Txt>
          <Txt x={1520} y={500} size={44} o={ramp(t, kw('c4-12', '扁桃体'), kw('c4-12', '扁桃体') + 0.4)} col={SILVER}>見張り番</Txt>
          <Txt x={1520} y={600} size={54} o={low} hot>どちらも静かになる</Txt>
          <Txt x={960} y={820} size={46} o={ramp(t, S('c4-13'), S('c4-13') + 0.4)} col={C.goldHi}>「この人はもう疑わなくていい」</Txt>
        </>
      );
    }},
    {from: 'c4-14', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const step = Math.min(4, ramp(t, S('c4-14'), S('c4-14') + 4) * 4);
      const reset = ramp(t, kw('c4-18', '一番上'), kw('c4-18', '一番上') + 0.5);
      const al = ramp(t, S('c4-19'), S('c4-19') + 0.3);
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.5} />
          {svg(
            <>
              <Stairs19 t={t} x={260} y={340} step={step} reset={reset} />
              <Alarm t={t} x={1500} y={300} on={al} label="警戒アラーム" />
            </>,
          )}
          <Txt x={1420} y={460} size={64} font={SERIF} o={ramp(t, S('c4-15'), S('c4-15') + 0.3)} hot>焦り</Txt>
          <div style={{position: 'absolute', left: 1420, top: 540, transform: 'translateX(-50%)'}}>
            {[['断られて、急に冷たくなる', kw('c4-16', '冷たく')], ['気まずくて店に行かなくなる', kw('c4-16', '気まずく')]].map(([s, a], i) => (
              <div key={i} style={{fontFamily: SERIFB, fontSize: 38, color: SILVER, whiteSpace: 'nowrap', marginBottom: 18, opacity: ramp(t, a as number, (a as number) + 0.3)}}>・{s as string}</div>
            ))}
          </div>
          <Bub t={t} at={kw('c4-17', '今日うち')} to={S('c4-19')} x={1420} y={720} text="今日うち来る？ 何もしないから" size={34} />
          <Bub t={t} at={kw('c4-19', 'やっぱり')} x={1300} y={720} text="やっぱりこの人も下心だけだった" think size={34} />
        </>
      );
    }},
    {from: 'c4-20', en: 'rise', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.3} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="「疑う回路」を閉じる3つの立ち回り" gesture={win(c.t, c.S('c4-20'), c.E('c4-20') + 0.4)} items={[
          {at: c.kw('c4-20', '3つ'), text: '小さな約束を100パーセント回収'},
          {at: c.kw('c4-20', '3つ') + 0.3, text: '断られたときの返しと、次の日の態度'},
          {at: c.kw('c4-20', '3つ') + 0.6, text: '意外な一面を「小出し」にする'},
        ]} size={50} />
      </>
    )},
    {from: 'c4-21', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const rows = [
        {say: '今度その店、調べて送るね', done: '翌日に送った', a: S('c4-24'), d: kw('c4-24', '翌日')},
        {say: 'その本、面白いから今度貸すよ', done: '次に会うとき持ってきた', a: S('c4-25'), d: kw('c4-25', '忘れず')},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          {step3(c, S('c4-21'), 0, ['小さな約束', '断られたとき', '小出し'], '立ち回り')}
          <Txt x={960} y={220} size={56} o={win(t, S('c4-21'), S('c4-22') + 0.2)} hot>「小さな約束」を100パーセント回収</Txt>
          <Txt x={960} y={220} size={50} o={ramp(t, S('c4-23'), S('c4-23') + 0.4)} col={C.goldHi}>言ったことと、やることが完全に一致</Txt>
          <div style={{position: 'absolute', left: 960, top: 340, transform: 'translateX(-50%)'}}>
            {rows.map((r, i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 40, opacity: ramp(t, r.a, r.a + 0.3), whiteSpace: 'nowrap'}}>
                <div style={{width: 60, height: 60, borderRadius: 12, border: `4px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 48, color: AMBER}}>{t > r.d + 0.3 ? '✓' : ''}</div>
                <div style={{fontFamily: SERIFB, fontSize: 42, color: C.ink}}>「{r.say}」</div>
                <div style={{fontFamily: SANS, fontSize: 34, color: AMBER, opacity: ramp(t, r.d, r.d + 0.4)}}>→ {r.done}</div>
              </div>
            ))}
          </div>
          <Txt x={960} y={780} size={46} o={ramp(t, S('c4-26'), S('c4-26') + 0.4)} hot>黙って全部守る男は、それだけで異常に目立つ</Txt>
        </>
      );
    }},
    {from: 'c4-27', en: 'iris', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const gone = ramp(t, kw('c4-29', '姿を見せなく'), kw('c4-29', '姿を見せなく') + 0.8);
      return (
        <Bar t={t} dim={0.3 * gone}>
          {step3(c, S('c4-27'), 1, ['小さな約束', '断られたとき', '小出し'], '立ち回り')}
          {svg(
            <>
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} />
              <Fig t={t} x={680} y={790} s={2.0} color={OTHER} o={1 - gone} />
            </>,
          )}
          <Txt x={960} y={230} size={46} o={win(t, S('c4-27'), S('c4-29'))} col={C.goldHi}>断られたときの「返し」と、次の日の態度</Txt>
          <Txt x={960} y={230} size={42} o={win(t, S('c4-29'), S('c4-30') + 0.3)} col={SILVER}>翌週から、金曜のバーに来なくなった</Txt>
          <Txt x={680} y={480} size={40} o={gone} col={KEY19B}>チャンスをドブに捨てた</Txt>
        </Bar>
      );
    }},
    {from: 'c4-31', en: 'fade', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      return (
        <Bar t={t}>
          {svg(
            <>
              <Fig t={t} x={620} y={790} s={2.0} color={HIM} />
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Bub t={t} at={S('c4-32')} to={S('c4-33') + 0.5} x={760} y={320} text="そっか、了解。じゃあまた今度タイミング合うときにね" size={32} gold tail="l" />
          <Super t={t} a={S('c4-33') + 0.2} b={S('c4-35')} rows={['次に会った日', '同じ笑顔、同じ温度']} x={210} y={250} />
          <Bub t={t} at={S('c4-36')} x={1300} y={320} text="この人は、断っても形が変わらない" think size={34} />
        </Bar>
      );
    }},
    {from: 'c4-37', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          {svg(<Oxytocin t={t} x={1380} y={380} s={0.85} p={ramp(t, kw('c4-37', 'オキシトシン') - 0.8, kw('c4-37', 'オキシトシン') + 2)} />)}
          <Txt x={400} y={300} size={44} o={ramp(t, S('c4-37'), S('c4-37') + 0.4)} col={SILVER}>揺れない余裕が</Txt>
          <Txt x={400} y={380} size={44} o={ramp(t, kw('c4-37', '疑う回路'), kw('c4-37', '疑う回路') + 0.4)} col={TEAL}>疑う回路を消す</Txt>
          <Txt x={400} y={460} size={44} o={ramp(t, kw('c4-37', '安心'), kw('c4-37', '安心') + 0.4)} col={AMBER}>安心とつながりのホルモン</Txt>
          <Txt x={400} y={640} size={54} o={ramp(t, kw('c4-37', 'この人なら'), kw('c4-37', 'この人なら') + 0.4)} hot>「この人なら大丈夫」</Txt>
        </>
      );
    }},
    {from: 'c4-38', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const cards = [
        {s: '実は料理がうまい', a: kw('c4-41', '料理')},
        {s: '昔バンドをやっていた', a: kw('c4-42', 'バンド')},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {step3(c, S('c4-38'), 2, ['小さな約束', '断られたとき', '小出し'], '立ち回り')}
          <Txt x={960} y={220} size={56} o={win(t, S('c4-38'), S('c4-41'))} hot>意外な一面を「小出し」にする</Txt>
          <Txt x={960} y={330} size={42} o={win(t, S('c4-39'), S('c4-41'))} col={SILVER}>最初の食事で全部しゃべり尽くすと、次の楽しみが残らない</Txt>
          <div style={{position: 'absolute', left: 960, top: 520, transform: 'translate(-50%,-50%)', display: 'flex', gap: 60, perspective: 1200}}>
            {cards.map((k, i) => {
              const q = ramp(t, k.a, k.a + 0.6);
              return (
                <div key={i} style={{width: 520, height: 260, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotateY(${(1 - q) * 180}deg)`, background: q > 0.5 ? 'rgba(60,32,10,0.7)' : 'rgba(30,36,56,0.9)', border: `3px solid ${q > 0.5 ? AMBER : 'rgba(150,160,185,0.4)'}`, fontFamily: SERIFB, fontSize: 46, color: C.ink, opacity: ramp(t, S('c4-41') - 0.4, S('c4-41'))}}>
                  <span style={{transform: q > 0.5 ? undefined : 'scaleX(-1)', opacity: q > 0.5 ? 1 : 0}}>{k.s}</span>
                </div>
              );
            })}
          </div>
          <Txt x={960} y={780} size={46} o={ramp(t, S('c4-43'), S('c4-43') + 0.4)} col={C.goldHi}>会うたびに、印象がアップデートされ続ける</Txt>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c4-13', '理性が飛ぶ') - 0.2, c.E('c4-13') + 0.4, [[['理性が飛ぶほど', true]]], 1, 118),
    tl(c.kw('c4-14', '試合終了') - 0.3, c.E('c4-14') + 0.3, [[['自ら', false], ['試合終了', true]]], 2, 112),
    tl(c.S('c4-36') - 0.05, c.E('c4-36') + 0.4, [[['断っても', false]], [['形が変わらない', true]]], 3, 108),
    tl(c.kw('c4-44', '知るほど') - 0.1, c.E('c4-44') + 0.6, [[['知るほど面白い男', true]]], 4, 112),
  ],
};

// ======================================================================
// パートF：結び
// ======================================================================
const F: Cfg = {
  flare: ['c9', 'c9-09', 'c9-24', 'c9-35'],
  beats: [
    {from: 'c9', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c9') - 0.6} label="結び" title={['あの夜、彼がしたこと']} />},
    {from: 'c9-01', en: 'iris', ex: 'fade', bar: true, cam: [1.0, 1.07], v: (c) => {
      const {t, S, kw} = c;
      const pick = ramp(t, kw('c9-04', '選んで'), kw('c9-04', '選んで') + 0.6);
      const clink = ramp(t, kw('c9-04', '乾杯') - 0.3, kw('c9-04', '乾杯') + 0.2);
      const book = ramp(t, kw('c9-05', '本'), kw('c9-05', '本') + 0.6);
      const give = ramp(t, S('c9-07') - 0.2, S('c9-07') + 0.6);
      const leave = ramp(t, kw('c9-07', 'さらっと'), kw('c9-07', 'さらっと') + 2.2);
      const glow = ramp(t, S('c9-08'), S('c9-08') + 1.5);
      return (
        <Bar t={t}>
          <Super t={t} a={S('c9-01') + 0.2} b={S('c9-03')} rows={['金曜 21:00', '駅裏の小さなバー']} x={210} y={250} />
          {svg(
            <>
              <ellipse cx={1250} cy={540} rx={240} ry={300} fill={AMBER} opacity={0.3 * glow} style={{filter: 'blur(30px)'}} />
              <Fig t={t} x={640 - leave * 900} y={790} s={2.0} color={HIM} walk={leave > 0.02 && leave < 0.98 ? 1 : 0} dir={leave > 0.02 ? -1 : 1} />
              <Fig t={t} x={1250} y={790} s={1.95} color={WOMAN} female dir={-1} />
              <g transform={`translate(${880 + clink * 60},0)`}><Glass x={0} y={700} s={0.9} tilt={clink * -12} /></g>
              <g transform={`translate(${1040 - clink * 60},0)`} opacity={pick}><Glass x={0} y={700} s={0.9} tilt={clink * 12} /></g>
              {clink > 0.9 && clink < 1 && <circle cx={960} cy={640} r={30} fill="#fff" opacity={0.5} />}
              <g opacity={book * (1 - leave)} transform={`translate(${760 + give * 300},${560 - give * 40})`}>
                <rect x={-40} y={-56} width={80} height={110} rx={6} fill={LIQ[1]} />
                <rect x={-30} y={-46} width={60} height={4} fill={C.goldHi} />
              </g>
            </>,
          )}
          <Bub t={t} at={S('c9-03')} to={S('c9-04') + 0.5} x={600} y={300} text="実はワインのこと、全然わからなくてさ" size={32} gold tail="l" />
          <Bub t={t} at={kw('c9-03', '俺に合い')} to={S('c9-04') + 0.5} x={640} y={400} text="俺に合いそうなの、1杯選んでくれない？" size={32} gold tail="l" />
          <Bub t={t} at={S('c9-06')} to={S('c9-07') + 0.4} x={640} y={320} text="先週、読みたいって言ってたやつ。よかったら" size={32} gold tail="l" />
          <Bub t={t} at={kw('c9-07', '明日')} to={c.E('c9-07') + 0.3} x={600} y={400} text="明日、朝早いから。お先に" size={32} tail="l" />
          <Txt x={1250} y={260} size={46} o={ramp(t, S('c9-08'), S('c9-08') + 0.4)} col={C.goldHi}>彼女が見たのは、それだけ</Txt>
        </Bar>
      );
    }},
    {from: 'c9-09', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const rows = [
        {n: '条件1', s: '同じ場所で口説かず、誰にも同じ顔', id: 'c9-10'},
        {n: '条件2', s: '価値観で重なり、中身と前の会話を覚えていた', id: 'c9-11'},
        {n: '条件3', s: '自分の予定で余白を作り、苦手を笑って小さく頼った', id: 'c9-12'},
        {n: '条件4', s: '先週の小さな約束を、黙って守った', id: 'c9-13'},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          <Txt x={960} y={150} size={48} o={ramp(t, S('c9-09'), S('c9-09') + 0.4)} col={C.goldHi}>その夜には、すべてがそろっていた</Txt>
          <div style={{position: 'absolute', left: 200, top: 250}}>
            {rows.map((r, i) => {
              const q = ramp(t, S(r.id), S(r.id) + 0.4);
              const on = t >= S(r.id) && (i === 3 || t < S(rows[i + 1].id));
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 34, marginBottom: 34, opacity: 0.25 + 0.75 * q}}>
                  <div style={{padding: '12px 26px', borderRadius: 14, fontFamily: SANS, fontSize: 36, letterSpacing: 4, color: q > 0.5 ? '#1a1006' : SILVER, background: q > 0.5 ? C.goldHi : 'rgba(40,46,66,0.6)', boxShadow: on ? `0 0 30px ${AMBER}` : undefined}}>{r.n}</div>
                  <div style={{fontFamily: SERIFB, fontSize: 46, color: C.ink, whiteSpace: 'nowrap', opacity: q}}>{r.s}</div>
                </div>
              );
            })}
          </div>
        </>
      );
    }},
    {from: 'c9-14', en: 'fade', ex: 'fade', cam: [1.0, 1.06], v: (c) => {
      const {t, S, kw} = c;
      const fit = ramp(t, kw('c9-14', '最後のピース') - 0.2, kw('c9-14', '最後のピース') + 0.6);
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          {svg(
            <>
              {[0, 1, 2].map((i) => <rect key={i} x={560 + i * 270} y={560} width={250} height={170} rx={12} fill="rgba(255,179,92,0.25)" stroke={AMBER} strokeWidth={3} opacity={win(t, S('c9-14'), S('c9-15') + 0.2)} />)}
              <rect x={695} y={380 - (1 - fit) * 200} width={530} height={170} rx={12} fill={AMBER} opacity={win(t, S('c9-14'), S('c9-15') + 0.2) * fit} />
              <Switch2 t={t} a={S('c9-15') - 0.2} good={1} eros={ramp(t, kw('c9-15', '男'), kw('c9-15', '男') + 0.3)} />
            </>,
          )}
          <Txt x={960} y={840} size={42} o={ramp(t, S('c9-16'), S('c9-16') + 0.4)} col={SILVER}>あの「……あれ？」は、奇跡の一瞬ではない</Txt>
        </>
      );
    }},
    {from: 'c9-18', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Versus t={t} a={S('c9-18')} left={{title: 'もう1人の常連', items: [
            {at: kw('c9-20', '警戒'), text: '警戒が解ける前に距離を詰めた'},
            {at: kw('c9-20', '自分の軸'), text: '自分の軸を消して話を合わせた'},
            {at: kw('c9-20', '人によって'), text: '人によって態度を変えた'},
            {at: kw('c9-20', '断られて'), text: '断られて姿を消した'},
          ]}} right={{title: '女がハマるおじさん', items: [
            {at: kw('c9-23', '警戒を解き'), text: '警戒を解く'},
            {at: kw('c9-23', 'ご褒美'), text: 'ご褒美を渡す'},
            {at: kw('c9-23', '隙で'), text: '自分の人生と隙で揺らす'},
            {at: kw('c9-23', '断られても'), text: '断られても揺れない余裕'},
          ]}} />
          <Txt x={540} y={130} size={40} o={win(t, S('c9-19'), S('c9-20'))} col={SILVER}>優しかった。おごった。褒めた。話を合わせた。</Txt>
          <Txt x={960} y={130} size={50} o={ramp(t, S('c9-21'), S('c9-21') + 0.4)} hot>違いは、順番</Txt>
        </>
      );
    }},
    {from: 'c9-24', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const rows = [
        {id: 'c9-25', s: '行きつけを1つ作り、口説かず、誰にも同じ顔'},
        {id: 'c9-26', s: '「なんでそう思ったの？」と1問深掘り'},
        {id: 'c9-27', s: '週末は自分の予定を先に。3分の小さなお願い'},
        {id: 'c9-28', s: '小さな約束は100パーセント。断られても変わらない'},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          <Txt x={960} y={170} size={54} o={ramp(t, S('c9-24'), S('c9-24') + 0.4)} col={C.goldHi}>明日からやることは、たった4つ</Txt>
          <div style={{position: 'absolute', left: 230, top: 280}}>
            {rows.map((r, i) => {
              const q = ramp(t, S(r.id), S(r.id) + 0.4);
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 40, opacity: q, transform: `translateX(${(1 - q) * 40}px)`}}>
                  <div style={{width: 64, height: 64, borderRadius: 14, border: `4px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 48, color: AMBER}}>{t > S(r.id) + 1.2 ? '✓' : ''}</div>
                  <div style={{fontFamily: SERIFB, fontSize: 46, color: C.ink, whiteSpace: 'nowrap'}}>{r.s}</div>
                </div>
              );
            })}
          </div>
        </>
      );
    }},
    {from: 'c9-29', en: 'fade', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.4} />
        <HostBoard t={c.t} amp={c.amp(c.t)} title="最後に、もう一度だけ" gesture={Math.max(win(c.t, c.S('c9-32'), c.E('c9-32')), win(c.t, c.S('c9-34'), c.E('c9-34')))} size={48} items={[
          {at: c.S('c9-30') + 0.2, text: '恋愛は、若い人だけの娯楽ではない'},
          {at: c.kw('c9-32', '相手が1人'), text: '笑い合える相手が1人いるだけで', sub: '男の人生の幸福度は劇的に変わる'},
          {at: c.kw('c9-33', '4つの条件'), text: 'あきらめた男ほど、4つの条件が丸ごと残っている'},
          {at: c.kw('c9-34', 'まずは今週'), text: '今週、自分の予定を1つ。行きつけを1つ', hot: true},
        ]} />
      </>
    )},
    {from: 'c9-35', en: 'iris', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const p = ramp(t, S('c9-35'), S('c9-35') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.45} dark={0.35} />
          {svg(
            <>
              <Molecule kind="serotonin" t={t} x={260} y={520} s={0.7} p={p} col={TEAL} name="" o={0.4} />
              <Molecule kind="dopamine" t={t} x={1660} y={520} s={0.7} p={p} col={KEY19B} name="" o={0.4} />
              <Flasky t={t} x={960} y={FLOOR} s={0.95} id="end" amp={c.amp(t)} gesture={win(t, S('c9-36'), S('c9-37') + 2)} wave={1} />
            </>,
          )}
          <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
            <div style={{fontFamily: SANS, fontSize: 36, color: C.goldHi, letterSpacing: 18, opacity: p}}>恋と欲の化学</div>
            <div style={{fontFamily: SERIF, fontSize: 84, letterSpacing: 8, marginTop: 18, color: C.ink, opacity: p, whiteSpace: 'nowrap'}}>恋にも欲にも、理屈がある</div>
            <div style={{display: 'flex', gap: 30, marginTop: 40, opacity: ramp(t, S('c9-36'), S('c9-36') + 0.5)}}>
              {['高評価', 'ハイプ', 'チャンネル登録'].map((s, i) => (
                <div key={s} style={{padding: '14px 34px', borderRadius: 40, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: '#1a1006', background: i === 2 ? KEY19B : C.goldHi, opacity: ramp(t, (i === 2 ? S('c9-37') : S('c9-36')) + i * 0.2, (i === 2 ? S('c9-37') : S('c9-36')) + 0.4 + i * 0.2)}}>{s}</div>
              ))}
            </div>
          </AbsoluteFill>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c9-15', '一晩') - 0.2, c.E('c9-15') + 0.5, [[['一晩で', false], ['「男」に', true], ['変わった', false]]], 5, 108, '一晩で男に変わりました'),
    tl(c.S('c9-21') - 0.05, c.E('c9-21') + 0.4, [[['順番を', false], ['間違えている', true]]], 0, 112),
    tl(c.kw('c9-33', 'まだ使って') - 0.1, c.E('c9-33') + 0.3, [[['4つの条件が', false]], [['丸ごと残っている', true]]], 1, 104, 'まだ使っていない4つの条件が丸ごと残っています'),
  ],
};

// ======================================================================
const Body: React.FC<Body19Props & {cfg: Cfg}> = ({lines, subs, amp, duration, cfg}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => {
    const l = lines.find((x) => x.id === id);
    if (!l) throw new Error(`line ${id} not found`);
    return l;
  };
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const kw = (id: string, w: string) => {
    const l = L(id), j = l.text.indexOf(w);
    return j < 0 ? l.start : l.start + ((l.end - l.start) * j) / l.text.length;
  };
  const ampF = (tt: number) => {
    const i = Math.floor((tt - amp.start) * amp.fps);
    return i < 0 || i >= amp.v.length ? 0 : amp.v[i];
  };
  const c: Ctx = {t, S, E, kw, amp: ampF};
  const bs = cfg.beats;
  const wins = bs.map((b, i) => {
    const a = i === 0 ? 0 : S(b.from) - 0.45;
    const e = i + 1 < bs.length ? S(bs[i + 1].from) + 0.15 : duration + 0.1;
    return [a, e] as const;
  });
  const TEL = cfg.tel(c);
  const lb = Math.max(0, ...bs.map((b, i) => (b.bar ? win(t, wins[i][0], wins[i][1], 0.8) : 0)));
  const warm = cl(0.2 + 0.4 * lb);
  return (
    <AbsoluteFill style={{background: '#05060b'}}>
      {bs.map((b, i) => (t >= wins[i][0] && t <= wins[i][1] ? (
        <Shot19 key={i} t={t} w={wins[i]} enter={b.en ?? 'fade'} exit={b.ex ?? 'fade'} cam={b.cam ?? [1.0, 1.04]}>{b.v(c)}</Shot19>
      ) : null))}
      {(cfg.flare ?? []).map((id, i) => <Flare key={i} t={t} at={S(id) - 0.4} y={460 + (i % 3) * 60} col={i % 2 ? TEAL : AMBER} />)}
      <FilmLook f={f} warm={warm} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(0,0,0,0.72), rgba(0,0,0,0.35))', opacity: Math.max(0, ...TEL.map((x) => win(t, x.a - 0.1, x.b + 0.1, 0.3)))}} />
      {TEL.map((x, i) => <Telop19 key={i} t={t} x={x} />)}
      <Letterbox k={lb} />
      <Subs t={t} subs={subs} telops={TEL.map(t19win)} quoteColor={KEY19B} />
      <AbsoluteFill style={{background: '#000', opacity: (1 - ramp(t, 0, 0.5)) * 0.9 + (cfg === F ? ramp(t, duration - 2.5, duration) : 0), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

const mk = (cfg: Cfg): React.FC<Body19Props> => (p) => {
  useFonts();
  return <Body {...p} cfg={cfg} />;
};
export const Rikutsu19B = mk(B);
export const Rikutsu19C = mk(Cc);
export const Rikutsu19D = mk(D);
export const Rikutsu19E = mk(E4);
export const Rikutsu19F = mk(F);
