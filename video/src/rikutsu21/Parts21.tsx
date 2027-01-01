// 恋と欲の化学 rikutsu-021「「ご飯行こう」より女が食いつく誘い方」全編（A＝冒頭＋タイトル、B〜F＝第1〜5章、G＝結び）。
// 台本 v2.1（episodes/rikutsu-021-invitation/03_script_narration.txt、社長の Google ドキュメントの最新版）。文ごとの時間は episodes/rikutsu-021-invitation/video/part?_timeline.json。
// 019 の編集スタイル（映画の質感・場面ごとの入り方の違い・強調テロップ・フラスコ色の案内役）を土台に、021 の新しい演出（加点・減点のスコア、客観カメラ、判子テロップ）を足す。
// 絵と文字は y≦880（字幕の帯と重ねない。社長 2026-12-14）。数字は台本にあるものだけ（1ミリ・3つ・4つ・2回・1行・1時間・30分・1軒）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {HIDE21} from './hideSubs21';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3, useFonts, Subs, Line, Sub, Fig, MAN, WOMAN} from '../rikutsu10/Kit10';
import {Shot19, AMBER, TEAL, KEY19, KEY19B, SILVER, win, Letterbox, FilmLook, Flare, Flasky, t19win, FX19} from '../rikutsu19/Kit19';
import {FLOOR, Ctx, Lab19, Txt, ChapterCard, HostBoard, StudyTag, Bub, Phone, Versus, Steps, Gauge} from '../rikutsu19/Scenes19';
import {Office, Izakaya, ScoreHUD, ScorePop, Jar, MetaCam, Stamp, Exam, Folder, Clock21, SideEye, MoodLine, Say, Mark, Telop21, T21, RED21, GOOD21, COOL21} from './Kit21';

export type Body21Props = {duration: number; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
type C21 = Ctx & {f: number};
type Beat = {from: string; v: (c: C21) => React.ReactNode; en?: Enter; ex?: Exit; cam?: [number, number, number?, number?, number?, number?]; bar?: boolean};
type Cfg = {beats: Beat[]; tel: (c: C21) => T21[]; flare?: string[]; end?: boolean};

const FXS: FX19[] = ['etch', 'flare', 'rack', 'bond', 'shutter', 'cine'];
const tl = (a: number, b: number, rows: T21['rows'], i: number, size = 104, text?: string): T21 => ({a, b, rows, fx: FXS[i % FXS.length], size, text});
const st = (a: number, b: number, text: string, size = 150): T21 => ({a, b, rows: [[[text, true]]], fx: 'shutter', size, stamp: true});
const svg = (children: React.ReactNode, o = 1) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>{children}</svg>;
const up = (c: C21, id: string, w?: string, d = 0.5) => { const a = w ? c.kw(id, w) : c.S(id); return out3(ramp(c.t, a, a + d)); };
const host = (c: C21, title: string | undefined, items: {at: number; text: string; hot?: boolean; strike?: number; sub?: string}[], gesture = 0, size = 58) => (
  <>
    <Lab19 t={c.t} warm={0.2} />
    <HostBoard t={c.t} amp={c.amp(c.t)} title={title} items={items} gesture={gesture} size={size} />
  </>
);

// ======================================================================
// パートA：冒頭＋タイトル
// ======================================================================
const A: Cfg = {
  flare: ['o05', 'o09', 'o12', 'title'],
  beats: [
    // o01：甘い「魔法の誘い方」の看板。スマホに「ご飯行こう」と打ち込む指
    {from: 'o01', en: 'fade', ex: 'fade', cam: [1.12, 1.0], v: (c) => {
      const {t, S} = c;
      const typed = '今度ご飯行こう'.slice(0, Math.floor(cl((t - S('o01') + 0.6) / 1.6) * 7));
      return (
        <>
          <Lab19 t={t} warm={0.45} dark={0.5} seed={21} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 45% at 50% 40%, rgba(255,90,140,0.25), rgba(0,0,0,0))'}} />
          <Phone t={t} x={1420} y={500} s={0.95} title="トーク" msgs={[]} />
          <div style={{position: 'absolute', left: 1420, top: 760, transform: 'translateX(-50%)', width: 380, padding: '14px 18px', borderRadius: 18, background: '#1c2335', fontFamily: SANS, fontSize: 30, color: C.ink, whiteSpace: 'nowrap'}}>{typed}<span style={{opacity: Math.floor(t * 3) % 2}}>｜</span></div>
          <Txt x={660} y={360} size={62} col="#ffd1e0" o={up(c, 'o01', undefined, 0.6)}>「ご飯行こう」より</Txt>
          <Txt x={660} y={470} size={84} hot o={up(c, 'o01', '女が', 0.6)}>女が食いつく</Txt>
          <Txt x={660} y={580} size={74} col="#ffd1e0" o={up(c, 'o01', '魔法', 0.6)}>魔法の誘い方</Txt>
          {svg(Array.from({length: 10}, (_, i) => <circle key={i} cx={360 + i * 64} cy={290 + Math.sin(t * 3 + i) * 30} r={4 + (i % 3) * 2} fill="#ffe4ee" opacity={0.5 + 0.5 * Math.sin(t * 5 + i)} />))}
        </>
      );
    }},
    // o02：その看板がひび割れて砕ける
    {from: 'o02', en: 'fade', ex: 'punch', v: (c) => {
      const {t, kw} = c;
      const br = ramp(t, kw('o02', 'ぶち壊') - 0.1, kw('o02', 'ぶち壊') + 0.5);
      return (
        <>
          <Lab19 t={t} warm={0.3} dark={0.55} />
          <div style={{position: 'absolute', left: 960, top: 450, transform: `translate(-50%,-50%) rotate(${br * -4}deg)`, opacity: 1 - ramp(t, kw('o02', 'ぶち壊') + 0.6, kw('o02', 'ぶち壊') + 1.2)}}>
            <div style={{padding: '40px 70px', borderRadius: 30, border: '4px solid #ffb6cd', background: 'rgba(60,10,30,0.6)', fontFamily: SERIFB, fontSize: 80, color: '#ffd1e0', whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.3}}>
              <div style={{fontSize: 40, fontFamily: SANS, letterSpacing: 8, color: '#ffb6cd'}}>小手先のフレーズ・LINE術</div>魔法の誘い方
            </div>
          </div>
          {svg(
            <g stroke="#fff" strokeWidth={5} fill="none" opacity={br}>
              <path d={`M960,450 L${960 - 300 * br},${300} M960,450 L${960 + 340 * br},${280} M960,450 L${960 + 280 * br},${640} M960,450 L${960 - 360 * br},${620} M960,450 L${960 - 60 * br},${700}`} />
            </g>,
          )}
          <Txt x={960} y={780} size={56} hot o={ramp(t, kw('o02', '幻想'), kw('o02', '幻想') + 0.4)}>その幻想、最初にぶち壊します</Txt>
        </>
      );
    }},
    // o03：文面を何度直しても、好感度の針は動かない
    {from: 'o03', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, E, kw} = c;
      const drafts = ['今度ご飯でもどう？', 'よかったらご飯行かない？', 'お食事いかがですか？', '美味しいお店見つけたので…'];
      const k = Math.min(drafts.length - 1, Math.floor(cl((t - S('o03')) / (E('o03') - S('o03'))) * drafts.length * 1.2));
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Phone t={t} x={560} y={480} s={0.95} title="下書き" msgs={[{at: S('o03'), text: drafts[k], me: true}]} />
          <Txt x={560} y={110} size={40} col={SILVER} font={SANS}>{`書き直し ${k + 1}回目`}</Txt>
          {svg(<Gauge t={t} x={1340} y={560} v={0.02 + Math.sin(t * 9) * 0.012 * ramp(t, kw('o03', '好感度'), kw('o03', '好感度') + 0.3)} label="女性の好感度" />)}
          <Txt x={1340} y={330} size={64} hot o={ramp(t, kw('o03', '1ミリ'), kw('o03', '1ミリ') + 0.4)}>1ミリも上がらない</Txt>
        </>
      );
    }},
    // o04〜o05：点数板。減点を防ぐだけ、加点はゼロ
    {from: 'o04', en: 'zoom', ex: 'blur', v: (c) => {
      const {t, S, kw} = c;
      const minus = 0.8 * (1 - out3(ramp(t, kw('o04', '防ぐ'), kw('o04', '防ぐ') + 0.8)));
      const zero = ramp(t, S('o05') - 0.1, S('o05') + 0.2);
      return (
        <>
          <AbsoluteFill style={{background: '#04060c'}} />
          <div style={{position: 'absolute', left: 960, top: 420, transform: 'translate(-50%,-50%) scale(1.9)'}}>
            <ScoreHUD t={t} plus={0} minus={minus} x={-235} y={-70} label={zero > 0.5 ? '誘い方でできるのは、ここまで' : '誘い方のテクニック'} />
          </div>
          <Txt x={960} y={730} size={54} col={SILVER} o={ramp(t, kw('o04', '減点'), kw('o04', '減点') + 0.4) * (1 - zero)}>できるのは「減点を防ぐこと」だけ</Txt>
        </>
      );
    }},
    // o06〜o07：世の中のテクニック動画の札が、薄っぺらく潰れる
    {from: 'o06', en: 'whipR', ex: 'fade', cam: [1.0, 1.05], v: (c) => {
      const {t, S, kw} = c;
      const flat = out3(ramp(t, kw('o07', '薄っぺら'), kw('o07', '薄っぺら') + 0.6));
      const cards = ['こう送ればOK', 'この一言で食いつく', '既読から脈あり判定', 'モテるLINE術', '断られない誘い方', '最強の口説き文句'];
      return (
        <>
          <Lab19 t={t} warm={0.2} dark={0.5} />
          {cards.map((s, i) => {
            const q = out3(ramp(t, S('o06') + i * 0.35, S('o06') + i * 0.35 + 0.5));
            const x = 330 + (i % 3) * 630, y = 300 + Math.floor(i / 3) * 290;
            return (
              <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${(i % 2 ? 4 : -4)}deg) scale(${q}, ${q * (1 - flat * 0.94)})`, padding: '30px 40px', borderRadius: 18, background: 'rgba(255,240,180,0.12)', border: '3px solid rgba(255,214,120,0.6)', fontFamily: SERIFB, fontSize: 46, color: '#ffe7a8', whiteSpace: 'nowrap'}}>{s}</div>
            );
          })}
          <Txt x={960} y={790} size={58} hot o={flat}>テンプレ論は、話さない</Txt>
        </>
      );
    }},
    // o08：根拠と土台
    {from: 'o08', en: 'blur', ex: 'whipL', v: (c) => host(c, 'このチャンネルの作り方', [
      {at: c.kw('o08', '心理学'), text: '心理学の研究データ', sub: '＝根拠として使う'},
      {at: c.kw('o08', '土台'), text: '現場の人間関係と経験則', hot: true, sub: '＝恋愛の土台'},
    ], win(c.t, c.kw('o08', '土台'), c.E('o08')))},
    // o09：では、何で決まるのか
    {from: 'o09', en: 'punch', ex: 'fade', v: (c) => (
      <>
        <AbsoluteFill style={{background: '#030409'}} />
        <Txt x={960} y={450} size={110} o={up(c, 'o09')}>では、何で決まるのか</Txt>
      </>
    )},
    // o10〜o11：声をかけるずっと前。まだ話していない段階で、もう点数が入っている
    {from: 'o10', en: 'iris', ex: 'fade', cam: [1.15, 1.0], v: (c) => {
      const {t, S, kw} = c;
      const rew = out3(ramp(t, kw('o10', 'ずっと前'), kw('o10', 'ずっと前') + 1.2));
      const fill = out3(ramp(t, kw('o11', '勝負'), kw('o11', '勝負') + 1.0));
      return (
        <>
          <Office t={t} dim={0.3} />
          {svg(
            <>
              <Fig t={t} x={620 - rew * 260} y={FLOOR} s={2} color={MAN} walk={1 - rew} />
              <Fig t={t + 1} x={1320} y={FLOOR} s={1.9} color={WOMAN} female dir={-1} />
              <g opacity={rew}>
                <line x1={260} y1={210} x2={1660} y2={210} stroke="rgba(216,221,232,0.4)" strokeWidth={6} />
                {[['まだ話していない', 300], ['普段の時間', 900], ['声をかける', 1600]].map(([s, x], i) => (
                  <g key={i}>
                    <circle cx={x as number} cy={210} r={14} fill={i === 2 ? KEY19B : GOOD21} />
                    <text x={x as number} y={175} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={32} fill={SILVER}>{s}</text>
                  </g>
                ))}
                <rect x={300} y={196} width={1300 * fill} height={28} rx={14} fill={GOOD21} opacity={0.5} />
              </g>
            </>,
          )}
          <Say t={t} at={S('o10')} to={kw('o10', 'ずっと前')} x={720} y={440} text="ご飯行こう" />
          <Txt x={960} y={330} size={58} hot o={fill}>勝負は、ほとんど決まっている</Txt>
        </>
      );
    }},
    // o12〜o13：今日の3つ
    {from: 'o12', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const items = [
        {at: kw('o12', '普段'), n: '1', s: '食いつかれる男が', b: '普段していること', col: GOOD21},
        {at: kw('o13', '自爆'), n: '2', s: '評価を吹き飛ばす', b: '自爆の誘い方', col: RED21},
        {at: kw('o13', '仕上げ'), n: '3', s: '減点ゼロで着地させる', b: '最後の仕上げ', col: AMBER},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          <Txt x={960} y={150} size={44} col={C.goldHi} font={SANS} ls={10} o={up(c, 'o12')}>今日わかること</Txt>
          {items.map((it, i) => {
            const q = out3(ramp(t, it.at, it.at + 0.5));
            return (
              <div key={i} style={{position: 'absolute', left: 340 + i * 620, top: 470, transform: `translate(-50%,-50%) translateY(${(1 - q) * 60}px)`, opacity: q, width: 540, height: 430, borderRadius: 24, background: 'rgba(14,18,32,0.82)', border: `3px solid ${it.col}`, textAlign: 'center', boxSizing: 'border-box', paddingTop: 50}}>
                <div style={{fontFamily: SERIF, fontSize: 120, color: it.col, lineHeight: 1}}>{it.n}</div>
                <div style={{fontFamily: SANS, fontSize: 34, color: SILVER, marginTop: 30, letterSpacing: 3}}>{it.s}</div>
                <div style={{fontFamily: SERIFB, fontSize: 50, color: C.ink, marginTop: 16, letterSpacing: 3}}>{it.b}</div>
              </div>
            );
          })}
        </>
      );
    }},
    // o14：スマホを握りしめて悩む時間
    {from: 'o14', en: 'zoom', ex: 'fade', cam: [1.0, 1.08], v: (c) => {
      const {t, S, kw} = c;
      const crossed = ramp(t, kw('o14', '無駄'), kw('o14', '無駄') + 0.4);
      return (
        <>
          <Office t={t} dim={0.75} />
          {svg(
            <>
              <ellipse cx={960} cy={560} rx={300} ry={220} fill={TEAL} opacity={0.15} style={{filter: 'blur(40px)'}} />
              <Fig t={t} x={960} y={FLOOR} s={2.4} color="#8a93a8" droop={0.9} reach={0.6} />
              <rect x={1000} y={560} width={40} height={70} rx={8} fill="#cfe9ff" opacity={0.85} />
              <Clock21 t={t} x={1480} y={420} r={150} mins={((t - S('o14')) * 40) % 60} p={1} label="悩む時間" o={up(c, 'o14')} />
            </>,
          )}
          <Bub t={t} at={kw('o14', 'なんて')} x={560} y={330} text="なんてLINEを送ろう……" think />
        </>
      );
    }},
    // タイトル
    {from: 'title', en: 'fade', ex: 'fade', cam: [1.06, 1.0], v: (c) => {
      const {t, S} = c;
      const a = S('title');
      const p = ramp(t, a + 0.1, a + 1.2);
      const rows = [['「ご飯行こう」より', false], ['女が食いつく', true], ['誘い方', false]] as [string, boolean][];
      return (
        <>
          <Lab19 t={t} warm={0.45} dark={0.6} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(80,20,10,0.35), rgba(0,0,0,0.75))'}} />
          {svg(
            <>
              <Flasky t={t} x={300} y={FLOOR} s={0.9} id="ti" amp={0} wave={0} o={ramp(t, a + 1.2, a + 2)} />
              <ScoreGhost t={t} a={a} />
            </>,
          )}
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 18, opacity: ramp(t, a + 1.0, a + 1.8), marginBottom: 30}}>恋と欲の化学</div>
            {rows.map(([s, k], i) => (
              <div key={i} style={{fontFamily: SERIF, fontSize: i === 1 ? 140 : 92, letterSpacing: 10, lineHeight: 1.25, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`,
                ...(k ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: C.ink}), filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.8))'}}>{s}</div>
            ))}
            <div style={{marginTop: 26, height: 3, width: 900 * out3(p), background: `linear-gradient(90deg, rgba(0,0,0,0), ${C.goldHi}, rgba(0,0,0,0))`}} />
          </AbsoluteFill>
        </>
      );
    }},
  ],
  tel: (c) => [
    st(c.S('o05') - 0.05, c.E('o05') + 1.1, '加点ゼロ', 170),
    tl(c.kw('o11', '勝負') - 0.1, c.E('o11') + 0.3, [[['話す前に', false]], [['勝負は決まっている', true]]], 4, 104, '勝負はほとんど決まっています'),
    tl(c.kw('o14', '無駄') - 0.2, c.E('o14') + 0.4, [[['その時間は', false], ['ムダ', true]]], 1, 120, 'どれだけ無駄だったかが分かります'),
  ],
};
/** タイトルの奥に、加点と減点の線がゆっくり伸びる */
const ScoreGhost: React.FC<{t: number; a: number}> = ({t, a}) => (
  <g opacity={0.35}>
    <rect x={1460} y={770} width={360 * out3(ramp(t, a + 0.5, a + 3))} height={14} rx={7} fill={GOOD21} />
    <rect x={1460} y={800} width={120 * out3(ramp(t, a + 0.8, a + 3))} height={14} rx={7} fill={RED21} />
  </g>
);

// ======================================================================
// パートB：第1章　そもそも「おじアタック」とは何が当てはまるのか
// ======================================================================
const B: Cfg = {
  flare: ['c1', 'c1-07', 'c1-11', 'c1-14', 'c1-19', 'c1-27'],
  beats: [
    {from: 'c1', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c1') - 0.6} label="第1章" title={['そもそも「おじアタック」とは', '何が当てはまるのか']} />},
    // c1-01〜02：論外のライン。SNS と職場で飛び交う言葉
    {from: 'c1-01', en: 'blur', ex: 'whipL', v: (c) => {
      const {t, S, kw} = c;
      const line = out3(ramp(t, kw('c1-01', 'ライン'), kw('c1-01', 'ライン') + 0.8));
      const tags = ['おじアタック', '#おじアタック', 'おじアタックされた', 'おじアタックきた'];
      return (
        <>
          <Office t={t} dim={0.4} />
          {svg(
            <>
              <rect x={100} y={FLOOR - 40} width={1720 * line} height={26} fill={RED21} opacity={0.85} />
              {Array.from({length: 18}, (_, i) => <rect key={i} x={100 + i * 100} y={FLOOR - 40} width={50} height={26} fill="#1a1006" opacity={line > i / 18 ? 0.8 : 0} />)}
            </>,
          )}
          <Txt x={960} y={FLOOR - 90} size={44} col={RED21} font={SANS} ls={10} o={line}>ここから先は論外</Txt>
          {tags.map((s, i) => {
            const q = out3(ramp(t, kw('c1-02', 'おじアタック') + i * 0.25, kw('c1-02', 'おじアタック') + i * 0.25 + 0.4));
            return <div key={i} style={{position: 'absolute', left: 300 + i * 440, top: 250 + (i % 2) * 150 + Math.sin(t + i) * 10, transform: 'translate(-50%,-50%)', opacity: q, padding: '14px 26px', borderRadius: 30, background: 'rgba(30,36,58,0.9)', border: '2px solid rgba(255,245,230,0.5)', fontFamily: SANS, fontSize: 34, color: C.ink, whiteSpace: 'nowrap'}}>{s}</div>;
          })}
          <Txt x={960} y={520} size={40} col={SILVER} font={SANS} o={up(c, 'c1-02', 'SNS')}>SNS ・ 職場</Txt>
        </>
      );
    }},
    // c1-03〜04：誘うこと自体がキモい？→勘違い
    {from: 'c1-03', en: 'whipL', ex: 'fade', v: (c) => host(c, '勘違いしている男が多い', [
      {at: c.S('c1-03'), text: '年上が誘うこと自体がキモい', strike: c.kw('c1-03', '勘違い')},
      {at: c.kw('c1-04', '同じ年齢'), text: '同じ年齢でも「行きたい」と言われる男はいる', hot: true},
    ], win(c.t, c.S('c1-04'), c.E('c1-04')), 52)},
    // c1-05〜06：一発でシャッターが下りる
    {from: 'c1-05', en: 'fade', ex: 'iris', v: (c) => {
      const {t, kw} = c;
      const sh = out3(ramp(t, kw('c1-05', 'シャッター'), kw('c1-05', 'シャッター') + 0.7));
      return (
        <>
          <Office t={t} dim={0.3} />
          {svg(<Fig t={t} x={960} y={FLOOR} s={2.3} color={WOMAN} female />)}
          <div style={{position: 'absolute', left: 560, top: 140, width: 800, height: 700 * sh, background: 'repeating-linear-gradient(180deg, #5c6274 0 34px, #474c5c 34px 40px)', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} />
          <Say t={t} at={kw('c1-05', 'うわ')} to={kw('c1-05', 'シャッター') + 0.3} x={1300} y={300} text="うわ、おじアタックだわ" />
          <Txt x={960} y={120} size={50} hot o={up(c, 'c1-06')}>当てはまるのは、次の3つ</Txt>
        </>
      );
    }},
    // c1-07〜10：1つ目　話したこともないのに、いきなり誘う
    {from: 'c1-07', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const thread = ['同じ職場だから', '同じコミュニティだから', '知り合いの知り合いだから'];
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.55} />
          <Steps t={t} a={S('c1-07')} title="おじアタック" items={['話したこともないのに誘う', '関係をすっ飛ばす', '断られても誘い続ける']} on={0} />
          {svg(
            <>
              <Fig t={t} x={260} y={FLOOR} s={1.8} color={MAN} />
              <Fig t={t + 1} x={1660} y={FLOOR} s={1.8} color={WOMAN} female dir={-1} />
              {thread.map((_, i) => {
                const q = ramp(t, kw('c1-08', thread[i].slice(0, 4)), kw('c1-08', thread[i].slice(0, 4)) + 0.6);
                const y = 360 + i * 120;
                return <path key={i} d={`M300,${FLOOR - 250} Q960,${y} 1620,${FLOOR - 250}`} stroke={SILVER} strokeWidth={2} strokeDasharray="6 10" fill="none" opacity={0.6 * q} />;
              })}
            </>,
          )}
          {thread.map((s, i) => <Txt key={i} x={960} y={330 + i * 110} size={36} col={SILVER} font={SANS} o={ramp(t, kw('c1-08', s.slice(0, 4)), kw('c1-08', s.slice(0, 4)) + 0.4) * (1 - ramp(t, S('c1-09'), S('c1-09') + 0.4))}>{s}</Txt>)}
          <Txt x={960} y={480} size={56} hot o={up(c, 'c1-09', '薄い')}>薄い接点だけ</Txt>
        </>
      );
    }},
    {from: 'c1-09', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const doc = out3(ramp(t, kw('c1-10', '怪文書'), kw('c1-10', '怪文書') + 0.6));
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.6} />
          <Phone t={t} x={700} y={470} s={0.95} title="知らない人" msgs={[{at: kw('c1-09', '今度') - 0.2, text: 'はじめまして。今度ご飯どうですか？'}]} />
          <div style={{position: 'absolute', left: 1360, top: 450, transform: `translate(-50%,-50%) rotate(${6 - doc * 6}deg) scale(${0.6 + 0.4 * doc})`, opacity: doc, width: 460, height: 560, background: '#d9d2c3', borderRadius: 6, padding: 40, boxSizing: 'border-box', boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
            {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{height: 16, background: '#7a7160', borderRadius: 8, margin: '26px 0', width: `${60 + ((i * 37) % 40)}%`}} />)}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily: SERIFB, fontSize: 60, color: '#3a2a1a'}}>？？？</div>
          </div>
          <Txt x={1360} y={110} size={50} col={SILVER} font={SANS} o={doc}>目的が分からない「怪文書」</Txt>
          <Stamp t={t} at={kw('c1-10', 'キモ男')} x={1360} y={460} text="キモ男" size={120} />
        </>
      );
    }},
    // c1-11〜13：2つ目　関係をすっ飛ばす
    {from: 'c1-11', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const jump = out3(ramp(t, kw('c1-12', 'いきなり'), kw('c1-12', 'いきなり') + 0.5));
      const bug = ramp(t, kw('c1-13', '距離感'), kw('c1-13', '距離感') + 0.3);
      const gl = bug > 0 ? Math.sin(t * 50) * 8 * bug : 0;
      return (
        <>
          <Office t={t} dim={0.2} />
          <Steps t={t} a={S('c1-11')} title="おじアタック" items={['話したこともないのに誘う', '関係をすっ飛ばす', '断られても誘い続ける']} on={1} />
          {svg(
            <g transform={`translate(${gl},0)`}>
              <Fig t={t} x={420 + 700 * jump} y={FLOOR} s={2} color={MAN} walk={jump > 0 && jump < 1 ? 1 : 0} />
              <Fig t={t + 1} x={1400} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} lean={-0.5 * jump} />
              <line x1={500 + 690 * jump} y1={FLOOR - 420} x2={1340} y2={FLOOR - 420} stroke={bug > 0 ? RED21 : SILVER} strokeWidth={4} strokeDasharray="10 8" />
            </g>,
          )}
          <Say t={t} at={kw('c1-12', '挨拶')} to={kw('c1-12', 'いきなり')} x={600} y={420} text="おはようございます" size={30} />
          <Say t={t} at={kw('c1-12', '業務')} to={kw('c1-12', 'いきなり')} x={1300} y={420} text="資料、送りました" size={30} />
          <Say t={t} at={kw('c1-12', 'いきなり')} x={1050} y={420} text="金曜の夜、2人で飲みに行こう" col={KEY19B} />
          <Stamp t={t} at={kw('c1-13', '距離感')} x={960} y={240} text="距離感バグ" size={100} />
        </>
      );
    }},
    // c1-14〜16：3つ目　断られても誘い続ける
    {from: 'c1-14', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const horror = ramp(t, kw('c1-16', 'ホラー') - 0.2, kw('c1-16', 'ホラー') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.55} />
          <Steps t={t} a={S('c1-14')} title="おじアタック" items={['話したこともないのに誘う', '関係をすっ飛ばす', '断られても誘い続ける']} on={2} />
          <Phone t={t} x={720} y={500} s={0.95} title="トーク" msgs={[
            {at: kw('c1-15', 'また今度'), text: 'また今度〜'},
            {at: kw('c1-15', '来週'), text: '来週はどう？', me: true},
            {at: kw('c1-15', '予定'), text: '予定見て連絡します'},
            {at: kw('c1-15', '再来週'), text: 'じゃあ再来週は？', me: true},
            {at: kw('c1-16', '押せば'), text: '来月なら空いてる？', me: true},
          ]} />
          <Txt x={1400} y={330} size={50} col={SILVER} font={SANS} o={up(c, 'c1-16', '押せば')}>男：「押せばいける」</Txt>
          <Txt x={1400} y={460} size={88} col={RED21} o={horror}>女：ただのホラー</Txt>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,0,0,0) 40%, rgba(120,0,10,0.55) 100%)', opacity: horror}} />
        </>
      );
    }},
    // c1-17〜18：論外。そっと距離を置く
    {from: 'c1-17', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const back = out3(ramp(t, S('c1-18'), S('c1-18') + 2.5));
      return (
        <>
          <Office t={t} dim={0.5} />
          {svg(
            <>
              <Fig t={t} x={520} y={FLOOR} s={2} color="#8a93a8" />
              <Fig t={t + 1} x={1100 + 520 * back} y={FLOOR} s={1.95 - 0.5 * back} color={WOMAN} female walk={back > 0 && back < 1 ? 0.7 : 0} o={1 - 0.5 * back} />
            </>,
          )}
          <Stamp t={t} at={kw('c1-17', '論外') - 0.05} x={960} y={300} text="論外" size={150} to={S('c1-18') + 0.2} />
          <Txt x={960} y={260} size={58} hot o={up(c, 'c1-18', 'そっと')}>そっと距離を置かれる男の正体</Txt>
        </>
      );
    }},
    // c1-19〜21：なぜ？　根本原因は「メタ視点」がない（カメラがオフ）
    {from: 'c1-19', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S, kw, f} = c;
      return (
        <>
          <Office t={t} dim={0.6} />
          {svg(<Fig t={t} x={960} y={FLOOR} s={2.2} color={MAN} />)}
          <Txt x={960} y={300} size={90} o={win(t, S('c1-19'), S('c1-20') + 0.2)}>なぜ？</Txt>
          <Txt x={960} y={300} size={64} col={C.goldHi} o={win(t, S('c1-20'), S('c1-21'))}>根本原因は、たった1つ</Txt>
          <MetaCam t={t} f={f} on={0} o={up(c, 'c1-21')} />
        </>
      );
    }},
    // c1-22：メタ視点＝一段上から自分を見る（カメラが引いて、2人と自分が見える）
    {from: 'c1-22', en: 'iris', ex: 'fade', cam: [1.7, 1.0, -300, 0, 150, 0], v: (c) => {
      const {t, f} = c;
      return (
        <>
          <Office t={t} dim={0.2} />
          {svg(
            <>
              <Fig t={t} x={680} y={FLOOR} s={2} color={MAN} />
              <Fig t={t + 1} x={1240} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <MetaCam t={t} f={f} on={1} label="相手から見た、今の自分" />
          <Txt x={960} y={300} size={52} col={C.ink} o={up(c, 'c1-22', '相手')}>相手から見て、今の自分がどう映っているか</Txt>
        </>
      );
    }},
    // c1-23：頭の中が自分の欲求だけ
    {from: 'c1-23', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const fill = ramp(t, kw('c1-23', '埋まって') - 0.6, kw('c1-23', '埋まって') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.3} dark={0.5} />
          {svg(
            <>
              <circle cx={960} cy={420} r={300} fill={KEY19} opacity={0.12 + 0.25 * fill} />
              <Fig t={t} x={960} y={FLOOR} s={2.2} color={MAN} />
            </>,
          )}
          <Bub t={t} at={kw('c1-23', '俺はこの子')} x={720} y={300} text="俺はこの子を誘いたい" />
          <Bub t={t} at={kw('c1-23', '仲良く')} x={1200} y={400} text="俺は仲良くなりたい" />
          <Txt x={960} y={170} size={54} hot o={fill}>頭の中は、自分の欲求だけ</Txt>
        </>
      );
    }},
    // c1-24：客観的なカメラが完全にオフ
    {from: 'c1-24', en: 'blur', ex: 'fade', v: (c) => {
      const {t, f, kw} = c;
      const off = ramp(t, kw('c1-24', 'オフ') - 0.3, kw('c1-24', 'オフ') + 0.2);
      return (
        <>
          <Office t={t} dim={0.3} />
          {svg(<Fig t={t} x={960} y={FLOOR} s={2.1} color={MAN} />)}
          <MetaCam t={t} f={f} on={1 - off} />
        </>
      );
    }},
    // c1-25：カメラがあれば、送信の前にブレーキを踏める
    {from: 'c1-25', en: 'fade', ex: 'whipL', v: (c) => {
      const {t, S, kw, f} = c;
      const brake = ramp(t, kw('c1-25', 'ブレーキ'), kw('c1-25', 'ブレーキ') + 0.4);
      return (
        <>
          <Office t={t} dim={0.35} />
          {svg(<Fig t={t} x={460} y={FLOOR} s={2} color={MAN} reach={0.5} />)}
          <MetaCam t={t} f={f} on={1} />
          <Bub t={t} at={kw('c1-25', '待てよ')} to={kw('c1-25', '2回')} x={1150} y={300} text="挨拶しかしていない俺から急に飲みに……恐怖だよな" size={34} think />
          <Bub t={t} at={kw('c1-25', '2回')} x={1150} y={300} text="2回断られた時点で、これ以上押したらホラーだよな" size={34} think />
          <div style={{position: 'absolute', left: 1150, top: 560, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 30, opacity: up(c, 'c1-25', '送信')}}>
            <div style={{padding: '18px 44px', borderRadius: 40, fontFamily: SANS, fontSize: 40, color: '#fff', background: brake > 0.5 ? '#4a5066' : '#2f7d5c', letterSpacing: 6}}>送信</div>
            <div style={{fontFamily: SERIFB, fontSize: 70, color: RED21, opacity: brake, transform: `scale(${0.6 + 0.4 * brake})`}}>ブレーキ</div>
          </div>
          <Txt x={1150} y={720} size={34} col={SILVER} font={SANS} o={up(c, 'c1-25', '送信')}>{S('c1-25') > 0 ? '押す前に、自分で気づける' : ''}</Txt>
        </>
      );
    }},
    // c1-26：「どう誘えばOK？」ばかり考える
    {from: 'c1-26', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          {svg(<Fig t={t} x={960} y={FLOOR} s={2.1} color="#8a93a8" />)}
          {[0, 1, 2, 3, 4].map((i) => {
            const a = t * 1.2 + (i / 5) * Math.PI * 2;
            return <Txt key={i} x={960 + Math.cos(a) * 420} y={360 + Math.sin(a) * 130} size={38} col={SILVER} font={SANS} o={up(c, 'c1-26', 'どう誘え')}>どう誘えばOK？</Txt>;
          })}
          <Stamp t={t} at={kw('c1-26', '論外')} x={960} y={300} text="一撃で論外" size={110} />
        </>
      );
    }},
    // c1-27〜29：スマートな LINE なら OK？→ノー
    {from: 'c1-27', en: 'fade', ex: 'zoomOut', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} dark={0.5} />
          <Txt x={620} y={440} size={56} col={SILVER} o={win(t, S('c1-27'), S('c1-28') + 0.1)}>話は、ここで終わらない</Txt>
          <Phone t={t} x={1360} y={470} s={0.9} title="トーク" msgs={[{at: S('c1-28') + 0.6, text: '先日お話しした件、来週ランチいかがですか？', me: true}]} />
          <Txt x={620} y={440} size={52} col={C.ink} o={up(c, 'c1-28')}>スマートなLINEなら、OKがもらえる？</Txt>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c1-03', '勘違い') - 0.1, c.E('c1-03') + 0.3, [[['それは', false], ['勘違い', true]]], 0, 120, 'それは勘違いです'),
    tl(c.S('c1-21') - 0.05, c.E('c1-21') + 0.3, [[['メタ視点', true], ['の欠落', false]]], 5, 116, 'メタ視点が完全に抜け落ちている'),
    {...tl(c.S('c1-29') - 0.05, c.E('c1-29') + 0.9, [[['答えは、', false], ['ノー', true]]], 4, 140), text: '答えは、ノーです'},
  ],
};

// ======================================================================
// パートC：第2章　誘い方は「減点回避」、普段の振る舞いが「加点」
// ======================================================================
const Cc: Cfg = {
  flare: ['c2', 'c2-06', 'c2-12'],
  beats: [
    {from: 'c2', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c2') - 0.6} label="第2章" title={['誘い方は「減点回避」', '普段の振る舞いが「加点」']} />},
    // c2-01〜03：テストの名前の欄。書いても点は増えない
    {from: 'c2-01', en: 'blur', ex: 'whipL', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Txt x={960} y={110} size={48} col={SILVER} font={SANS} o={win(t, S('c2-01'), S('c2-02') + 0.3)}>ここを履き違えている男が、圧倒的に多い</Txt>
          <Exam t={t} a={S('c2-02') - 0.2} name={ramp(t, kw('c2-02', '名前'), kw('c2-02', '名前') + 1.0)} x={620} y={500} />
          <div style={{position: 'absolute', left: 1500, top: 470, transform: 'translate(-50%,-50%)', opacity: up(c, 'c2-03')}}>
            <ScoreHUD t={t} plus={0} minus={0.6 * (1 - out3(ramp(t, kw('c2-03', 'マイナス'), kw('c2-03', 'マイナス') + 0.8)))} x={-235} y={-60} label="マイナスをゼロにするだけ" />
          </div>
          <Txt x={1460} y={260} size={40} col={GOOD21} o={up(c, 'c2-02', 'テスト')}>LINE・誘い方＝名前を書く作法</Txt>
        </>
      );
    }},
    // c2-04〜05：スマホとにらめっこ
    {from: 'c2-04', en: 'whipL', ex: 'fade', cam: [1.0, 1.08], v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Office t={t} dim={0.8} />
          {svg(
            <>
              <ellipse cx={960} cy={560} rx={260} ry={200} fill={TEAL} opacity={0.18} style={{filter: 'blur(40px)'}} />
              <Fig t={t} x={960} y={FLOOR} s={2.4} color="#8a93a8" droop={0.8} reach={0.6} />
              <rect x={1000} y={560} width={40} height={70} rx={8} fill="#cfe9ff" opacity={0.9} />
            </>,
          )}
          <Bub t={t} at={kw('c2-04', 'なんて')} x={540} y={300} text="なんて送れば食いついてくれる？" think size={36} />
          <Bub t={t} at={kw('c2-04', 'どんな')} x={1380} y={380} text="どんな言い方なら断られない？" think size={36} />
        </>
      );
    }},
    // c2-06〜09：立場を逆にする。苦手な相手から、完璧な誘い
    {from: 'c2-06', en: 'iris', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.6} />
          <Txt x={960} y={130} size={52} col={C.goldHi} font={SANS} ls={10} o={win(t, S('c2-06'), S('c2-07') + 0.4)}>想像してみてください</Txt>
          <Phone t={t} x={620} y={500} s={0.95} title="ちょっと苦手な人" msgs={[{at: kw('c2-07', '完璧'), text: '来週木曜の19時、評判の店を予約しました。ご都合いかがですか？'}]} />
          <Txt x={1320} y={330} size={48} col={SILVER} font={SANS} o={up(c, 'c2-07', '完璧')}>完璧でスマートな誘い文句</Txt>
          <Mark t={t} at={kw('c2-08', '行きません')} x={1320} y={480} good={false} s={1.6} />
          <Bub t={t} at={S('c2-09')} x={1320} y={700} text="うまいこと誘ってきたな。でも無理" size={36} />
        </>
      );
    }},
    // c2-10〜11：楽しい子から、雑な誘い→即答
    {from: 'c2-10', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.4} />
          <Phone t={t} x={620} y={500} s={0.95} title="一緒にいて楽しい子" msgs={[
            {at: kw('c2-10', '今度ごはん'), text: '今度ごはん行きませんか'},
            {at: S('c2-11'), text: '行く！', me: true, read: true},
          ]} />
          <Txt x={1320} y={330} size={48} col={SILVER} font={SANS} o={up(c, 'c2-10', '今度ごはん')}>気軽な、ふつうの一言</Txt>
          <Mark t={t} at={S('c2-11')} x={1320} y={500} good s={1.6} />
          <Txt x={1320} y={680} size={64} hot o={up(c, 'c2-11')}>即答</Txt>
        </>
      );
    }},
    // c2-12：誘い文句で動かせるのは、ほんの数ミリ
    {from: 'c2-12', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const nudge = out3(ramp(t, kw('c2-12', '数ミリ'), kw('c2-12', '数ミリ') + 0.6));
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          {svg(
            <>
              <rect x={260} y={480} width={1400} height={30} rx={15} fill="url(#gr21)" />
              <defs><linearGradient id="gr21" x1="0" x2="1"><stop offset="0" stopColor={RED21} /><stop offset="0.5" stopColor="#6b7183" /><stop offset="1" stopColor={GOOD21} /></linearGradient></defs>
              <text x={300} y={580} fontFamily="RSans, sans-serif" fontSize={34} fill={RED21}>行かない</text>
              <text x={960} y={580} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill={SILVER}>どっちでもいい</text>
              <text x={1620} y={580} textAnchor="end" fontFamily="RSans, sans-serif" fontSize={34} fill={GOOD21}>行きたい</text>
              <path d={`M${950 + 22 * nudge},440 l-18,-30 h36 Z`} fill="#fff" />
            </>,
          )}
          <Txt x={960} y={330} size={60} hot o={nudge}>誘い文句で動かせるのは、数ミリだけ</Txt>
        </>
      );
    }},
    // c2-13：普段の振る舞いで、加点の瓶がたまる
    {from: 'c2-13', en: 'rise', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const fill = out3(ramp(t, kw('c2-13', '普段'), kw('c2-13', '積み上げ') + 0.8));
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          {svg(<Jar t={t} x={1300} y={760} fill={fill} />)}
          <Txt x={620} y={380} size={56} col={C.ink} o={up(c, 'c2-13', '普段')}>誘う前の、普段の振る舞い</Txt>
          <Txt x={620} y={500} size={70} hot o={up(c, 'c2-13', '加点')}>で決まる</Txt>
          <ScorePop t={t} at={kw('c2-13', '加点')} x={1300} y={300} text="＋加点" />
        </>
      );
    }},
    // c2-14：逆転ホームランを狙う時点で負け
    {from: 'c2-14', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.55} />
          <div style={{position: 'absolute', left: 960, top: 380, transform: 'translate(-50%,-50%)', display: 'flex', gap: 30, opacity: up(c, 'c2-14')}}>
            {[['普段の振る舞い', '0'], ['誘う瞬間', '?']].map(([a, b], i) => (
              <div key={i} style={{width: 460, padding: '30px 0', borderRadius: 20, background: 'rgba(8,12,24,0.85)', border: '3px solid rgba(255,236,200,0.3)', textAlign: 'center'}}>
                <div style={{fontFamily: SANS, fontSize: 34, color: SILVER, letterSpacing: 4}}>{a}</div>
                <div style={{fontFamily: SERIF, fontSize: 130, color: i ? KEY19B : RED21}}>{b}</div>
              </div>
            ))}
          </div>
          <Txt x={960} y={680} size={56} col={SILVER} font={SANS} o={up(c, 'c2-14', '逆転')}>最後の一振りで、逆転ホームラン？</Txt>
          <Stamp t={c.t} at={c.kw('c2-14', '負け') - 0.1} x={960} y={380} text="すでに負け" size={110} />
          {void S}
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.S('c2-05') - 0.05, c.E('c2-05') + 0.4, [[['考え方が', false], ['間違っている', true]]], 2, 110, '根本の考え方が間違っています'),
    tl(c.S('c2-08') - 0.05, c.E('c2-08') + 0.3, [[['行きませんよね', true]]], 3, 120),
  ],
};

// ======================================================================
// パートD：第3章　直接話していない時間に、女はここを見ている
// ======================================================================
const D: Cfg = {
  flare: ['c3', 'c3-07', 'c3-11', 'c3-21', 'c3-28', 'c3-33'],
  beats: [
    {from: 'c3', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c3') - 0.6} label="第3章" title={['直接話していない時間に', '女はここを見ている']} />},
    // c3-01〜02：一番伝えたい本質
    {from: 'c3-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          {svg(
            <>
              <Jar t={t} x={1400} y={760} fill={0.15 + 0.5 * ramp(t, S('c3-01'), S('c3-02') + 1)} />
              <Flasky t={t} x={420} y={FLOOR} s={1.3} id="d1" amp={c.amp(t)} gesture={win(t, S('c3-02'), S('c3-02') + 2.4)} />
            </>,
          )}
          <Txt x={900} y={300} size={54} col={C.ink} o={up(c, 'c3-01')}>普段の「加点」は、どこで積むのか</Txt>
        </>
      );
    }},
    // c3-03〜04：話すときだけスイッチを入れる
    {from: 'c3-03', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const on = ramp(t, kw('c3-03', 'スイッチ'), kw('c3-03', 'スイッチ') + 0.2);
      const acts = ['笑顔を作る', '話を聞く', '気が利くフリ', '優しく振る舞う'];
      return (
        <>
          <Office t={t} dim={0.3 - 0.2 * on} />
          {svg(
            <>
              <Fig t={t} x={620} y={FLOOR} s={2} color={on > 0.5 ? '#ffe2a8' : MAN} />
              <Fig t={t + 1} x={1100} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
              <g transform="translate(1560,380)">
                <rect x={-70} y={-110} width={140} height={220} rx={20} fill="#e9e4da" />
                <rect x={-30} y={-60} width={60} height={120} rx={12} fill="#9aa0ab" />
                <rect x={-26} y={on > 0.5 ? -56 : 4} width={52} height={52} rx={10} fill={on > 0.5 ? GOOD21 : '#5a6072'} />
                <text x={0} y={150} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill={SILVER}>{on > 0.5 ? 'ON' : 'OFF'}</text>
              </g>
            </>,
          )}
          {acts.map((s, i) => <Say key={i} t={t} at={kw('c3-04', s.slice(0, 2))} x={420 + i * 280} y={300 + (i % 2) * 70} text={s} size={30} />)}
        </>
      );
    }},
    // c3-05〜06：女性は1ミリも信用していない
    {from: 'c3-05', en: 'fade', ex: 'whipR', v: (c) => {
      const {t, kw} = c;
      const cold = up(c, 'c3-05', '信用');
      return (
        <>
          <Lab19 t={t} warm={0} dark={0.55} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 50% at 50% 60%, rgba(90,150,255,${0.25 * cold}), rgba(0,0,0,0))`}} />
          {svg(<Fig t={t} x={960} y={FLOOR} s={2.3} color={WOMAN} female />)}
          <Txt x={960} y={150} size={52} col={COOL21} o={cold}>自分に向けられた優しさは、信用しない</Txt>
          <Bub t={t} at={kw('c3-06', 'どうせ')} x={560} y={380} text="どうせ下心でしょ" size={40} />
          <Bub t={t} at={kw('c3-06', 'いいカッコ')} x={1380} y={460} text="いいカッコしたいだけでしょ" size={40} />
        </>
      );
    }},
    // c3-07〜09：話していない時間に、横目で見ている（彼女の視界の録画）
    {from: 'c3-07', en: 'iris', ex: 'fade', cam: [1.0, 1.06], v: (c) => {
      const {t, S, kw, f} = c;
      const eye = win(t, S('c3-07'), S('c3-09'), 0.4);
      const pov = ramp(t, S('c3-09') - 0.2, S('c3-09') + 0.3);
      return (
        <>
          <AbsoluteFill style={{background: '#06070d'}} />
          {svg(<SideEye t={t} x={960} y={430} s={1.6} look={0.9} o={eye} />)}
          <Txt x={960} y={720} size={56} hot o={up(c, 'c3-08') * eye}>直接話していない時間</Txt>
          <AbsoluteFill style={{opacity: pov}}>
            <Office t={t} dim={0.2} />
            {svg(
              <>
                <Fig t={t} x={1300} y={FLOOR} s={1.5} color={MAN} />
                <Fig t={t + 2} x={1520} y={FLOOR} s={1.4} color={OTHER21} dir={-1} />
              </>,
            )}
            <MetaCam t={t} f={f} on={1} label="彼女の視界" />
            <Txt x={760} y={330} size={50} col={C.ink} o={up(c, 'c3-09', '横目')}>「見られていない」と思っている瞬間ほど</Txt>
          </AbsoluteFill>
          {void kw}
        </>
      );
    }},
    // c3-10：採点ポイントは3つ
    {from: 'c3-10', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const items = ['自分以外への態度', '自分の機嫌', 'プライドと卑屈さ'];
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          <Txt x={960} y={170} size={52} col={C.goldHi} font={SANS} ls={10} o={up(c, 'c3-10')}>女性がこっそり採点しているポイント</Txt>
          {items.map((s, i) => {
            const q = out3(ramp(t, S('c3-10') + 0.6 + i * 0.4, S('c3-10') + 1.1 + i * 0.4));
            return (
              <div key={i} style={{position: 'absolute', left: 360 + i * 600, top: 500, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * q})`, opacity: q, width: 520, padding: '50px 0', borderRadius: 24, background: 'rgba(14,18,32,0.85)', border: `3px solid ${AMBER}`, textAlign: 'center'}}>
                <div style={{fontFamily: SERIF, fontSize: 96, color: AMBER}}>{i + 1}</div>
                <div style={{fontFamily: SERIFB, fontSize: 46, color: C.ink, marginTop: 10}}>{s}</div>
              </div>
            );
          })}
        </>
      );
    }},
    // c3-11〜12：1つ目　店員への横柄な声
    {from: 'c3-11', en: 'whipR', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Izakaya t={t} dim={0.2} />
          <Steps t={t} a={S('c3-11')} title="採点ポイント" items={['自分以外への態度', '自分の機嫌', 'プライドと卑屈さ']} on={0} />
          {svg(
            <>
              <Fig t={t} x={620} y={FLOOR} s={2} color={MAN} lean={-0.4} />
              <Fig t={t + 1} x={880} y={FLOOR} s={1.9} color={WOMAN} female dir={-1} />
              <Fig t={t + 3} x={1460} y={FLOOR} s={1.9} color={OTHER21} dir={-1} />
            </>,
          )}
          <Say t={t} at={kw('c3-12', '横柄')} x={900} y={400} text="ねえ、まだ？　早くして" col={RED21} />
          <Mark t={t} at={kw('c3-12', 'トーン') + 0.2} x={880} y={250} good={false} />
        </>
      );
    }},
    // c3-13：職場で後輩がミス→冷たい目線とため息
    {from: 'c3-13', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Office t={t} dim={0.3} />
          {svg(
            <>
              <Fig t={t} x={760} y={FLOOR} s={2.1} color={MAN} />
              <Fig t={t + 2} x={1120} y={FLOOR} s={1.8} color={OTHER21} dir={-1} droop={0.8} />
              <Fig t={t + 4} x={1600} y={FLOOR} s={1.6} color={WOMAN} female dir={-1} o={0.85} />
            </>,
          )}
          <Say t={t} at={kw('c3-13', 'ミス')} x={1120} y={440} text="すみません、間違えました……" size={28} />
          <Say t={t} at={kw('c3-13', 'ため息')} x={700} y={360} text="はぁ……" col={COOL21} />
          <Mark t={t} at={kw('c3-13', 'ため息') + 0.3} x={1600} y={420} good={false} s={0.8} />
        </>
      );
    }},
    // c3-14：メリットがない相手に露骨につまらなそうな顔
    {from: 'c3-14', en: 'fade', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const bored = ramp(t, kw('c3-14', '露骨'), kw('c3-14', '露骨') + 0.5);
      return (
        <>
          <Office t={t} dim={0.35} />
          {svg(
            <>
              <Fig t={t} x={800} y={FLOOR} s={2.1} color={MAN} droop={0.6 * bored} dir={bored > 0.5 ? -1 : 1} />
              <Fig t={t + 2} x={1120} y={FLOOR} s={1.9} color={OTHER21} dir={-1} />
            </>,
          )}
          <Txt x={960} y={220} size={44} col={SILVER} font={SANS} o={up(c, 'c3-14')}>メリットがない同僚 ・ 好みじゃない女性</Txt>
          <Say t={t} at={kw('c3-14', '露骨')} x={720} y={420} text="ふーん（スマホを見る）" col={COOL21} size={30} />
        </>
      );
    }},
    // c3-15〜17：恐ろしいほどの解像度で見ている
    {from: 'c3-15', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const sharp = out3(ramp(t, kw('c3-15', '解像度'), kw('c3-15', '解像度') + 0.8));
      return (
        <>
          <AbsoluteFill style={{background: '#06070d'}} />
          <div style={{position: 'absolute', inset: 0, filter: `blur(${(1 - sharp) * 16}px)`}}>{svg(<SideEye t={t} x={960} y={420} s={1.8} look={0.6} />)}</div>
          <Txt x={960} y={740} size={56} hot o={sharp * (1 - ramp(t, S('c3-16'), S('c3-16') + 0.3))}>恐ろしいほどの解像度</Txt>
          <Bub t={t} at={S('c3-16')} x={960} y={720} to={S('c3-17')} text="この人、立場の弱い人にはこういう態度を取るんだ" size={36} />
          <Bub t={t} at={S('c3-17')} x={960} y={720} text="相手によって態度を変える、裏表のある人なんだ" size={36} />
        </>
      );
    }},
    // c3-18：恋愛対象外フォルダ
    {from: 'c3-18', en: 'drop', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.05} dark={0.6} />
        <Folder t={c.t} at={c.kw('c3-18', '恋愛') - 0.3} y={520} />
      </>
    )},
    // c3-19〜20：誰に対してもフラットな男→勝手に加点
    {from: 'c3-19', en: 'whipR', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const fill = out3(ramp(t, kw('c3-20', '加点') - 0.4, kw('c3-20', '加点') + 1.0));
      return (
        <>
          <Izakaya t={t} dim={0.1} />
          {svg(
            <>
              <Fig t={t} x={560} y={FLOOR} s={2} color="#ffe2a8" />
              <Fig t={t + 1} x={820} y={FLOOR} s={1.9} color={WOMAN} female dir={-1} />
              <Fig t={t + 3} x={1280} y={FLOOR} s={1.9} color={OTHER21} dir={-1} />
            </>,
          )}
          <Say t={t} at={kw('c3-19', '店員')} x={760} y={420} text="ありがとうございます" />
          <Mark t={t} at={kw('c3-19', 'フラット')} x={820} y={260} good />
          <div style={{position: 'absolute', left: 0, top: 0, opacity: up(c, 'c3-20')}}><ScoreHUD t={t} plus={0.2 + 0.6 * fill} minus={0} label="話していなくても、たまっていく" /></div>
          <Bub t={t} at={kw('c3-20', '安心')} x={1100} y={560} text="この人は安心できる" size={34} gold />
          <ScorePop t={t} at={kw('c3-20', '加点')} x={1620} y={330} text="＋加点" />
          {void S}
        </>
      );
    }},
    // c3-21〜23：2つ目　不機嫌を撒き散らす
    {from: 'c3-21', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const bang = ramp(t, kw('c3-23', 'バン'), kw('c3-23', 'バン') + 0.15) * (1 - ramp(t, kw('c3-23', 'バン') + 0.15, kw('c3-23', 'バン') + 0.5));
      const aura = ramp(t, kw('c3-23', '不機嫌'), kw('c3-23', '不機嫌') + 1);
      const icons = [['仕事がうまくいかない', 'c3-22', '仕事'], ['予定が狂った', 'c3-22', '予定'], ['パソコンが固まった', 'c3-22', 'パソコン']];
      return (
        <>
          <Office t={t} dim={0.3} />
          <Steps t={t} a={S('c3-21')} title="採点ポイント" items={['自分以外への態度', '自分の機嫌', 'プライドと卑屈さ']} on={1} />
          {svg(
            <g transform={`translate(${Math.sin(t * 70) * 10 * bang},0)`}>
              {[1, 2, 3].map((i) => <circle key={i} cx={760} cy={600} r={(140 + i * 90) * aura + ((t * 120) % 90)} fill="none" stroke={RED21} strokeWidth={5} opacity={0.35 * aura / i} />)}
              <Fig t={t} x={760} y={FLOOR} s={2.1} color={MAN} reach={bang} />
              <Fig t={t + 2} x={1400} y={FLOOR} s={1.9} color={WOMAN} female dir={-1} lean={-0.6 * aura} />
            </g>,
          )}
          {icons.map(([s, id, w], i) => <Say key={i} t={t} at={kw(id, w)} to={S('c3-23')} x={500 + i * 460} y={330} text={s} size={30} />)}
          <Say t={t} at={kw('c3-23', '舌打ち')} x={700} y={400} text="チッ" col={RED21} size={44} />
          <Txt x={760} y={560} size={90} col={RED21} o={bang}>バン！</Txt>
        </>
      );
    }},
    // c3-24〜25：不機嫌を垂れ流す男の波形
    {from: 'c3-24', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.6} />
          {svg(<MoodLine t={t} x={260} y={520} w={1400} jag={1} p={ramp(t, S('c3-24'), S('c3-24') + 2)} col={RED21} label="不機嫌を垂れ流す男の機嫌" />)}
          <Txt x={960} y={180} size={54} col={C.ink} o={up(c, 'c3-24', '一番ダサい')}>大人の男として一番ダサいこと</Txt>
          <Txt x={960} y={760} size={64} col={RED21} o={up(c, 'c3-25', '怖い')}>「怖い」「面倒くさい」</Txt>
          {void kw}
        </>
      );
    }},
    // c3-26〜27：機嫌が安定している男＝大人の余裕
    {from: 'c3-26', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          {svg(
            <>
              <MoodLine t={t} x={260} y={330} w={1400} jag={0} p={ramp(t, S('c3-26'), S('c3-26') + 2)} col={GOOD21} label="機嫌が安定している男" />
              <Fig t={t} x={760} y={FLOOR} s={1.9} color="#ffe2a8" />
              <Fig t={t + 2} x={1180} y={FLOOR} s={1.8} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Say t={t} at={kw('c3-26', 'まあ')} x={760} y={500} text="まあ、なんとかなるか" />
          <ScorePop t={t} at={kw('c3-27', '余裕')} x={1180} y={480} text="＋加点" />
        </>
      );
    }},
    // c3-28〜30：3つ目　自慢と卑屈
    {from: 'c3-28', en: 'whipL', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Izakaya t={t} dim={0.2} />
          <Steps t={t} a={S('c3-28')} title="採点ポイント" items={['自分以外への態度', '自分の機嫌', 'プライドと卑屈さ']} on={2} />
          {svg(
            <>
              <Fig t={t} x={640} y={FLOOR} s={2} color={MAN} lean={0.3} />
              <Fig t={t + 1} x={1000} y={FLOOR} s={1.9} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Say t={t} at={kw('c3-29', '武勇伝')} to={S('c3-30')} x={640} y={380} text="昔はさ、俺がプロジェクトを……" />
          <Say t={t} at={kw('c3-29', '人脈')} to={S('c3-30')} x={1300} y={300} text="あの社長とは知り合いでね" />
          <Say t={t} at={kw('c3-30', '俺なんて')} x={640} y={380} text="俺なんてただのおじさんだからさ" col={COOL21} />
          <Say t={t} at={kw('c3-30', 'どうせ')} x={1300} y={300} text="どうせモテないし" col={COOL21} />
        </>
      );
    }},
    // c3-31〜32：根っこは同じ「自信のなさの裏返し」→かまってちゃんで冷める
    {from: 'c3-31', en: 'flip', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const cool = ramp(t, kw('c3-32', '冷め'), kw('c3-32', '冷め') + 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.2 - 0.2 * cool} dark={0.5} />
          <div style={{position: 'absolute', left: 960, top: 360, transform: 'translate(-50%,-50%)', display: 'flex', gap: 120, alignItems: 'center', opacity: up(c, 'c3-31')}}>
            {['自慢', '卑屈'].map((s, i) => <div key={i} style={{padding: '30px 60px', borderRadius: 24, border: `3px solid ${i ? COOL21 : KEY19B}`, fontFamily: SERIFB, fontSize: 70, color: i ? COOL21 : KEY19B}}>{s}</div>)}
          </div>
          {svg(<path d="M760,440 Q960,620 1160,440" stroke={SILVER} strokeWidth={4} fill="none" opacity={up(c, 'c3-31', '根っこ')} />)}
          <Txt x={960} y={620} size={60} hot o={up(c, 'c3-31', '自信')}>自信のなさの裏返し</Txt>
          <Txt x={960} y={760} size={44} col={COOL21} o={cool}>「かまってちゃん」の匂いで、一気に冷める</Txt>
          <AbsoluteFill style={{background: `rgba(40,80,160,${0.18 * cool})`}} />
        </>
      );
    }},
    // c3-33〜35：3つとも、話す前にもうバレている
    {from: 'c3-33', en: 'fade', ex: 'fade', v: (c) => host(c, '採点ポイント', [
      {at: c.kw('c3-34', '3つ'), text: '3つとも、2人で話す前にもうバレている', hot: true},
      {at: c.kw('c3-35', '誰に対して'), text: '誰に対しても態度が変わらない'},
      {at: c.kw('c3-35', '機嫌'), text: '自分の機嫌を自分で取れる'},
      {at: c.kw('c3-35', '自慢'), text: '変な自慢も卑屈さもない'},
    ], win(c.t, c.S('c3-34'), c.E('c3-34')), 54)},
    // c3-36〜37：加点がたまった男は、キラーフレーズなしで食いつかれる
    {from: 'c3-36', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.45} />
          {svg(<Jar t={t} x={480} y={780} fill={0.4 + 0.55 * out3(ramp(t, S('c3-36'), S('c3-36') + 2))} />)}
          <Phone t={t} x={1280} y={490} s={0.9} title="あの人" msgs={[
            {at: kw('c3-37', 'いざ誘'), text: '前に話してた店、来週行かない？'},
            {at: kw('c3-37', 'あの人'), text: '行きたいです！', me: true, read: true},
          ]} />
          <Txt x={480} y={260} size={44} col={GOOD21} o={up(c, 'c3-37', 'キラー')}>キラーフレーズなんて、いらない</Txt>
        </>
      );
    }},
    // c3-38：いい人で終わる男と、若い女性に選ばれる男
    {from: 'c3-38', en: 'zoom', ex: 'fade', v: (c) => (
      <>
        <Lab19 t={c.t} warm={0.3} />
        <Versus t={c.t} a={c.S('c3-38') - 0.1}
          left={{title: 'いい人で終わる男', items: [{at: c.S('c3-38') + 0.4, text: '話すときだけ優しい'}, {at: c.S('c3-38') + 0.8, text: '不機嫌を周りに出す'}]}}
          right={{title: '若い女性に選ばれる男', items: [{at: c.S('c3-38') + 1.2, text: '誰にでもフラット'}, {at: c.S('c3-38') + 1.6, text: '機嫌が安定している', hot: true}]}} />
      </>
    )},
  ],
  tel: (c) => [
    tl(c.S('c3-02') - 0.05, c.E('c3-02') + 0.4, [[['一番伝えたい', false], ['本質', true]]], 5, 112, 'この動画で一番伝えたい本質です'),
    st(c.kw('c3-18', '恋愛') - 0.4, c.kw('c3-18', '恋愛') - 0.38, '', 10),
    tl(c.kw('c3-27', '大人') - 0.1, c.E('c3-27') + 0.4, [[['大人の', false], ['余裕', true]]], 1, 124, '大人の余裕として映ります'),
    tl(c.kw('c3-38', '決定的') - 0.1, c.E('c3-38') + 0.5, [[['決定的な差は', false], ['ここ', true]]], 3, 112, '決定的な差は、ここです'),
  ].filter((x) => x.b - x.a > 0.2),
};
const OTHER21 = '#9aa6bf';

// ======================================================================
// パートE：第4章　普段の加点を一撃で吹き飛ばす「自爆の誘い方」
// ======================================================================
const E4: Cfg = {
  flare: ['c4', 'c4-04', 'c4-07', 'c4-17', 'c4-19'],
  beats: [
    {from: 'c4', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c4') - 0.6} label="第4章" title={['普段の加点を一撃で吹き飛ばす', '「自爆の誘い方」']} />},
    // c4-01〜03：最後の最後で自爆する2つ
    {from: 'c4-01', en: 'blur', ex: 'whipL', v: (c) => {
      const {t, S, kw} = c;
      const fuse = ramp(t, kw('c4-03', '自爆') - 1.5, kw('c4-03', '自爆'));
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {svg(
            <>
              <Jar t={t} x={960} y={760} fill={0.85} />
              <path d={`M1070,460 Q${1250 - 120 * fuse},${380} ${1400 - 300 * fuse},${300 + 120 * fuse}`} stroke="#d9c49a" strokeWidth={6} fill="none" opacity={up(c, 'c4-03')} />
              {fuse > 0 && fuse < 1 && <circle cx={1400 - 300 * fuse} cy={300 + 120 * fuse} r={14 + Math.sin(t * 40) * 5} fill={AMBER} style={{filter: 'blur(2px)'}} />}
            </>,
          )}
          <Txt x={960} y={150} size={54} col={C.ink} o={up(c, 'c4-01')}>加点を積んだ男が、最後に失敗する理由</Txt>
          <Txt x={960} y={250} size={46} col={RED21} font={SANS} ls={8} o={up(c, 'c4-03', '2つ')}>自爆パターンは2つ</Txt>
          {void S}
        </>
      );
    }},
    // c4-04〜06：「今度、ご飯でも行く？笑」
    {from: 'c4-04', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Office t={t} dim={0.35} />
          <Steps t={t} a={S('c4-04')} title="自爆の誘い方" items={['「笑」の曖昧な保険', '「暇だったら」の誰でもいい感']} on={0} />
          {svg(
            <>
              <Fig t={t} x={720} y={FLOOR} s={2} color={MAN} />
              <Fig t={t + 1} x={1160} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Say t={t} at={kw('c4-04', '今度')} x={760} y={420} text="今度、ご飯でも行く？笑" size={40} />
          <Bub t={t} at={kw('c4-05', '本気')} x={460} y={240} text="本気で誘うと重いかな" think size={32} />
          <Bub t={t} at={kw('c4-05', '断られ')} x={1460} y={240} text="断られたら恥ずかしいな" think size={32} />
        </>
      );
    }},
    // c4-07：研究　気味の悪さの正体＝読めない曖昧さ
    {from: 'c4-07', en: 'iris', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const fog = out3(ramp(t, kw('c4-07', '読めない'), kw('c4-07', '読めない') + 1));
      const wm = up(c, 'c4-07', 'しかも');
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.55} />
          <StudyTag t={t} a={S('c4-07')} place="アメリカ" title="「気味の悪さ」を調べた心理学の研究" />
          {svg(
            <>
              <Fig t={t} x={620} y={FLOOR} s={2.2} color="#5b6276" />
              {[0, 1, 2].map((i) => <ellipse key={i} cx={620 + Math.sin(t * 0.7 + i) * 60} cy={560 + i * 60} rx={260} ry={90} fill="#c9cfdc" opacity={0.18 * fog} style={{filter: 'blur(18px)'}} />)}
              <text x={620} y={420} textAnchor="middle" fontFamily="RSerif, serif" fontSize={120} fill={SILVER} opacity={fog}>?</text>
              <g opacity={wm}>
                <text x={1360} y={420} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={SILVER}>気味の悪さの感じやすさ</text>
                <rect x={1160} y={480} width={400 * out3(wm)} height={50} rx={10} fill={KEY19B} />
                <text x={1140} y={516} textAnchor="end" fontFamily="RSans, sans-serif" fontSize={34} fill={C.ink}>女性</text>
                <rect x={1160} y={560} width={270 * out3(wm)} height={50} rx={10} fill="#6b7183" />
                <text x={1140} y={596} textAnchor="end" fontFamily="RSans, sans-serif" fontSize={34} fill={C.ink}>男性</text>
              </g>
            </>,
          )}
          <Txt x={1360} y={300} size={44} col={C.ink} o={fog * (1 - wm)}>何者？　何をしてくる？</Txt>
          <Txt x={1360} y={300} size={44} hot o={wm}>女性のほうが強く感じやすい</Txt>
        </>
      );
    }},
    // c4-08〜11：1行に、読めない要素が3つ
    {from: 'c4-08', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const parts = [['今度、', 'c4-08', 'いつ？'], ['ご飯でも', 'c4-09', 'その先は？'], ['行く？', '', ''], ['笑', 'c4-10', '本気？冗談？']] as const;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          <div style={{position: 'absolute', left: 960, top: 420, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'flex-end', gap: 6, whiteSpace: 'nowrap'}}>
            {parts.map(([s, id, q], i) => {
              const on = id ? ramp(t, S(id), S(id) + 0.3) : 0;
              return (
                <div key={i} style={{position: 'relative', fontFamily: SERIFB, fontSize: 110, color: on > 0.5 ? KEY19B : C.ink, padding: '0 8px', borderBottom: on > 0.5 ? `6px solid ${KEY19B}` : '6px solid transparent'}}>
                  {s}
                  {id && <div style={{position: 'absolute', left: '50%', top: -80, transform: 'translateX(-50%)', fontFamily: SANS, fontSize: 38, color: SILVER, opacity: on, whiteSpace: 'nowrap'}}>{q}</div>}
                </div>
              );
            })}
          </div>
          <Txt x={960} y={700} size={60} hot o={up(c, 'c4-11', '3つ')}>読めない要素が、3つ</Txt>
        </>
      );
    }},
    // c4-12：男には逃げ道、女性には不気味さの種
    {from: 'c4-12', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} />
          {svg(
            <>
              <Fig t={t} x={480} y={FLOOR} s={2} color={MAN} />
              <rect x={640} y={FLOOR - 330} width={140} height={330} rx={6} fill="#2a3246" stroke={GOOD21} strokeWidth={4} opacity={up(c, 'c4-12', '逃げ道')} />
              <Fig t={t + 1} x={1440} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
              <g opacity={up(c, 'c4-12', '不気味')}>
                <ellipse cx={1200} cy={FLOOR - 30} rx={40} ry={26} fill="#3b2a1e" />
                <path d={`M1200,${FLOOR - 50} q-20,-${60 * ramp(t, kw('c4-12', '種'), kw('c4-12', '種') + 1.5)} 10,-${110 * ramp(t, kw('c4-12', '種'), kw('c4-12', '種') + 1.5)}`} stroke="#5d4a7a" strokeWidth={8} fill="none" />
              </g>
            </>,
          )}
          <Txt x={560} y={330} size={48} col={GOOD21} o={up(c, 'c4-12', '逃げ道')}>男：断られたときの逃げ道</Txt>
          <Txt x={1360} y={330} size={48} col="#c9a6ff" o={up(c, 'c4-12', '不気味')}>女性：不気味さの種</Txt>
        </>
      );
    }},
    // c4-13〜14：顔色を読む宿題→「ぜひ〜」で流される
    {from: 'c4-13', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const pile = out3(ramp(t, kw('c4-13', '宿題'), kw('c4-13', '宿題') + 0.8));
      return (
        <>
          <Office t={t} dim={0.35} />
          {svg(
            <>
              <Fig t={t} x={960} y={FLOOR} s={2.1} color={WOMAN} female droop={0.4 * pile} />
              {[0, 1, 2, 3].map((i) => <rect key={i} x={890 + (i % 2) * 8} y={FLOOR - 520 - i * 28 * pile} width={150} height={24} rx={4} fill="#e9e4da" opacity={pile} />)}
            </>,
          )}
          <Txt x={960} y={170} size={48} col={C.ink} o={up(c, 'c4-13', '顔色')}>あなたの顔色を読む「宿題」</Txt>
          <Say t={t} at={kw('c4-14', 'ぜひ')} x={1300} y={460} text="ぜひ〜" size={52} />
          <Txt x={1300} y={560} size={36} col={SILVER} font={SANS} o={up(c, 'c4-14', '流さ')}>一番安全な返事で、流される</Txt>
          {void S}
        </>
      );
    }},
    // c4-15〜16：「笑」たった一言で分かれる
    {from: 'c4-15', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const split = out3(ramp(t, kw('c4-16', 'おじアタック'), kw('c4-16', 'おじアタック') + 1.2));
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.55} />
          {svg(
            <>
              <path d={`M960,${FLOOR} L960,620 L${960 - 560 * split},${300}`} stroke={RED21} strokeWidth={10} fill="none" opacity={split} />
              <path d={`M960,620 L${960 + 560 * split},${300}`} stroke={GOOD21} strokeWidth={10} fill="none" opacity={split} />
              <circle cx={960} cy={620} r={70} fill="rgba(8,12,24,0.9)" stroke={C.goldHi} strokeWidth={4} opacity={split} />
              <text x={960} y={646} textAnchor="middle" fontFamily="RSerif, serif" fontSize={76} fill={C.goldHi} opacity={split}>笑</text>
            </>,
          )}
          <Txt x={420} y={250} size={46} col={RED21} o={split}>おじアタック扱いされる男</Txt>
          <Txt x={1500} y={250} size={46} col={GOOD21} o={split}>年下女性に喜ばれる男</Txt>
          <Txt x={960} y={150} size={44} col={SILVER} font={SANS} o={up(c, 'c4-16', '冗談') * (1 - split)}>冗談っぽく声をかけるほど、裏目に出る</Txt>
          {void S}
        </>
      );
    }},
    // c4-17〜18：「暇だったら」「ついでに」
    {from: 'c4-17', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.5} />
          <Steps t={t} a={S('c4-17')} title="自爆の誘い方" items={['「笑」の曖昧な保険', '「暇だったら」の誰でもいい感']} on={1} />
          <Phone t={t} x={620} y={500} s={0.95} title="トーク" msgs={[
            {at: kw('c4-17', '暇'), text: '暇だったら、ご飯でもどう？', me: true},
            {at: kw('c4-17', 'ついで'), text: 'ついでに一緒に行く？', me: true},
          ]} />
          <Txt x={1340} y={330} size={40} col={SILVER} font={SANS} o={up(c, 'c4-18', '耳')}>女性の耳には、こう聞こえる</Txt>
          <Bub t={t} at={kw('c4-18', '誰でも')} x={1340} y={480} text="誰でもいいけど、とりあえずあんたに" size={36} />
        </>
      );
    }},
    // c4-19：スピードデートの研究　配る好意と、あなただけへの好意
    {from: 'c4-19', en: 'iris', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const sprayT = kw('c4-19', '振りまく'), oneT = kw('c4-19', 'あなただけ');
      const W = [300, 460, 620, 780];
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          <StudyTag t={t} a={S('c4-19')} place="アメリカ・ノースウェスタン大学" title="スピードデートの研究" />
          {svg(
            <>
              <Fig t={t} x={540} y={FLOOR} s={1.5} color={MAN} />
              {W.map((y, i) => <Fig key={i} t={t + i} x={180 + i * 240} y={y + 0} s={0} color={WOMAN} />)}
              {[0, 1, 2, 3].map((i) => {
                const q = cl((t - sprayT - i * 0.15) / 0.8);
                const tx = 180 + i * 240, ty = 420;
                return <text key={i} x={540 + (tx - 540) * q} y={FLOOR - 300 + (ty - FLOOR + 300) * q} textAnchor="middle" fontSize={40} fill="#ff8fb0" opacity={q > 0 ? 1 - ramp(q, 0.8, 1) : 0}>♥</text>;
              })}
              {[0, 1, 2, 3].map((i) => <Fig key={`w${i}`} t={t + i} x={180 + i * 240} y={560} s={0.9} color={WOMAN} female dir={-1} o={ramp(t, sprayT - 0.2, sprayT)} />)}
              <Fig t={t + 5} x={1320} y={FLOOR} s={1.5} color={MAN} />
              <Fig t={t + 6} x={1620} y={FLOOR} s={1.45} color={WOMAN} female dir={-1} o={ramp(t, oneT - 0.3, oneT)} />
              {(() => {
                const q = cl((t - oneT) / 0.8), r = cl((t - oneT - 1.1) / 0.8);
                return (
                  <>
                    <text x={1320 + 300 * q} y={FLOOR - 300} textAnchor="middle" fontSize={56} fill="#ff5c8a" opacity={q > 0 && q < 1 ? 1 : 0}>♥</text>
                    <text x={1620 - 300 * r} y={FLOOR - 340} textAnchor="middle" fontSize={56} fill="#ff5c8a" opacity={r > 0 && r < 1 ? 1 : 0}>♥</text>
                  </>
                );
              })()}
            </>,
          )}
          <Txt x={540} y={300} size={38} col={SILVER} font={SANS} o={ramp(t, sprayT, sprayT + 0.4)}>誰にでも好意を振りまく</Txt>
          <Txt x={1470} y={300} size={40} hot o={ramp(t, oneT + 1.0, oneT + 1.5)}>「あなただけ」は、返ってくる</Txt>
        </>
      );
    }},
    // c4-20〜21：誰にでも言えるセリフ→「なんで私？」
    {from: 'c4-20', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const who = [['課長', '課長'], ['後輩の男', '後輩'], ['取引先', '取引先']];
      return (
        <>
          <Office t={t} dim={0.3} />
          {svg(who.map(([s], i) => <Fig key={i} t={t + i} x={420 + i * 540} y={FLOOR} s={1.7} color={OTHER21} dir={i % 2 ? -1 : 1} o={1 - ramp(t, S('c4-21'), S('c4-21') + 0.4)} />))}
          {who.map(([s, w], i) => <Say key={i} t={t} at={kw('c4-20', w)} to={S('c4-21')} x={420 + i * 540} y={460} text={`${s}にも「ご飯行こう」`} size={30} />)}
          <AbsoluteFill style={{opacity: ramp(t, S('c4-21'), S('c4-21') + 0.4)}}>
            {svg(<Fig t={t} x={960} y={FLOOR} s={2.3} color={WOMAN} female />)}
            <Bub t={t} at={kw('c4-21', 'なんで')} x={960} y={300} text="なんで私を誘ったの？" size={48} />
          </AbsoluteFill>
        </>
      );
    }},
    // c4-22：加点が一気に吹き飛ぶ
    {from: 'c4-22', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const b = ramp(t, kw('c4-22', '吹き飛'), kw('c4-22', '吹き飛') + 1.4);
      return (
        <>
          <Lab19 t={t} warm={0.25} dark={0.5} />
          {svg(<Jar t={t} x={960} y={780} fill={0.9} burst={b} />)}
          <div style={{position: 'absolute', left: 0, top: 0}}><ScoreHUD t={t} plus={0.9 * (1 - out3(b))} minus={0.7 * out3(b)} label={b > 0.3 ? '一気に吹き飛ぶ' : '普段の振る舞いで貯めた加点'} /></div>
          <Say t={t} at={kw('c4-22', '暇だったら')} to={kw('c4-22', '吹き飛') + 0.2} x={960} y={300} text="暇だったら……" />
        </>
      );
    }},
  ],
  tel: (c) => [
    st(c.kw('c4-06', '最悪') - 0.1, c.E('c4-06') + 0.6, '最悪の減点', 130),
    tl(c.kw('c4-15', '「笑」ほど') - 0.1, c.E('c4-15') + 0.4, [[['「笑」ほど', true], ['ダサいものはない', false]]], 0, 104, '「笑」ほど、ダサいものはありません'),
  ],
};

// ======================================================================
// パートF：第5章　加点を活かし切る「最低限の仕上げ」
// ======================================================================
const RULES = ['共通点を理由に', '終わりの時間', '笑ってごまかさない', '断られた翌日'];
const F: Cfg = {
  flare: ['c5', 'c5-04', 'c5-10', 'c5-20', 'c5-24', 'c5-32'],
  beats: [
    {from: 'c5', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c5') - 0.6} label="第5章" title={['加点を活かし切る', '「最低限の仕上げ」']} />},
    // c5-01〜03：魔法ではなく、自爆しないための仕上げ。ルールは4つ
    {from: 'c5-01', en: 'blur', ex: 'whipL', v: (c) => host(c, '減点ゼロで着地させる', [
      {at: c.kw('c5-02', '魔法'), text: '魔法のテクニック', strike: c.kw('c5-02', 'ありません')},
      {at: c.kw('c5-02', '自爆しない'), text: '自爆しないための最低限の仕上げ', hot: true},
      {at: c.kw('c5-03', '4つ'), text: 'ルールは4つだけ', sub: RULES.join(' ・ ')},
    ], win(c.t, c.S('c5-03'), c.E('c5-03') + 1), 54)},
    // c5-04〜06：1つ目　共通点。いきなり恋愛の空気は重すぎる
    {from: 'c5-04', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const drop = out3(ramp(t, kw('c5-05', '重すぎ') - 0.3, kw('c5-05', '重すぎ') + 0.3));
      return (
        <>
          <Office t={t} dim={0.3} />
          <Steps t={t} a={S('c5-04')} title="仕上げのルール" items={RULES} on={0} />
          {svg(
            <>
              <Fig t={t} x={720} y={FLOOR} s={2} color={MAN} />
              <Fig t={t + 1} x={1180} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} droop={0.5 * drop} />
              <g transform={`translate(1180,${-200 + 520 * drop})`} opacity={ramp(t, kw('c5-05', '重すぎ') - 0.4, kw('c5-05', '重すぎ') - 0.2)}>
                <path d="M-90,-60 L90,-60 L120,60 L-120,60 Z" fill="#4a4f60" />
                <text x={0} y={22} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={40} fill="#e6e9f2">恋愛の重さ</text>
              </g>
            </>,
          )}
          <Say t={t} at={kw('c5-05', '前から')} x={760} y={430} text="前から気になってて" size={38} />
          <Txt x={960} y={230} size={54} hot o={up(c, 'c5-06', '納得')}>欲しいのは告白ではなく「納得できる理由」</Txt>
        </>
      );
    }},
    // c5-07〜09：焼き鳥屋の誘い。名前を入れ替えると成立しない
    {from: 'c5-07', en: 'iris', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const swap = ramp(t, kw('c5-08', '入れ替え') - 0.2, kw('c5-08', '成立') + 0.3);
      const names = ['〇〇さん', '△△さん', '□□さん'];
      const ni = swap > 0 && swap < 1 ? 1 + (Math.floor(t * 6) % 2) : 0;
      return (
        <>
          <Izakaya t={t} dim={0.15} />
          {svg(
            <>
              <Fig t={t} x={640} y={FLOOR} s={2} color={MAN} />
              <Fig t={t + 1} x={1000} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
              <g transform="translate(1620,330)" opacity={up(c, 'c5-07')}>
                {[0, 1, 2].map((i) => <circle key={i} cx={-40 + i * 40} cy={0} r={26} fill="#8a4a22" />)}
                <rect x={-110} y={-4} width={260} height={8} fill="#d9c49a" />
              </g>
            </>,
          )}
          <div style={{position: 'absolute', left: 820, top: 300, transform: 'translate(-50%,-50%)', padding: '20px 34px', borderRadius: 24, background: 'rgba(26,32,58,0.92)', border: '2px solid rgba(255,245,230,0.6)', fontFamily: SERIFB, fontSize: 38, color: C.ink, whiteSpace: 'nowrap', opacity: up(c, 'c5-07')}}>
            「<span style={{color: ni ? RED21 : KEY19B}}>{names[ni]}</span>が前に話してた焼き鳥屋、俺も焼き鳥好きで気になっててさ」
          </div>
          <Mark t={t} at={kw('c5-08', '成立') - 0.1} x={1000} y={160} good={false} s={0.8} />
          <Bub t={t} at={kw('c5-08', '私だから')} x={1260} y={460} text="私だから誘われた" gold size={36} />
          <Txt x={1460} y={660} size={40} col={GOOD21} o={up(c, 'c5-09', '店に')}>決めるのは「その店に行きたいか」だけ</Txt>
          {void S}
        </>
      );
    }},
    // c5-10〜12：2つ目　終わりの時間。女性が身構える読めなさ
    {from: 'c5-10', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const tags = ['いつ', 'どこで', '何時まで'];
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Steps t={t} a={S('c5-10')} title="仕上げのルール" items={RULES} on={1} />
          {svg(<Fig t={t} x={480} y={FLOOR} s={2} color={WOMAN} female />)}
          <Bub t={t} at={kw('c5-11', 'いつまで')} to={S('c5-12')} x={480} y={330} text="いつまで拘束される？" think size={34} />
          <Bub t={t} at={kw('c5-11', '終電')} to={S('c5-12')} x={560} y={470} text="終電まで帰れないかも" think size={34} />
          {tags.map((s, i) => {
            const q = out3(ramp(t, kw('c5-12', s) , kw('c5-12', s) + 0.4));
            return <div key={i} style={{position: 'absolute', left: 1000 + i * 280, top: 430, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * q})`, opacity: q, padding: '24px 34px', borderRadius: 20, background: 'rgba(60,40,10,0.7)', border: `3px solid ${GOOD21}`, fontFamily: SERIFB, fontSize: 50, color: GOOD21, whiteSpace: 'nowrap'}}>{s}</div>;
          })}
          <Txt x={1280} y={600} size={44} col={C.ink} o={up(c, 'c5-12', '1行')}>最初から、1行で言い切る</Txt>
        </>
      );
    }},
    // c5-13：「来週の木曜、1時間だけ行かない？」
    {from: 'c5-13', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          <Phone t={t} x={620} y={490} s={0.95} title="トーク" msgs={[{at: S('c5-13') + 0.1, text: '前に話してた駅の裏の店、来週の木曜、1時間だけ行かない？', me: true}]} />
          {svg(<Clock21 t={t} x={1340} y={450} r={220} mins={60} p={ramp(t, kw('c5-13', '1時間'), kw('c5-13', '1時間') + 1.2)} label="1時間だけ" />)}
        </>
      );
    }},
    // c5-14〜16：関係の深さで、長さを変える
    {from: 'c5-14', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Office t={t} dim={0.45} />
          {svg(
            <>
              <Clock21 t={t} x={560} y={420} r={170} mins={30} p={ramp(t, kw('c5-14', '30分'), kw('c5-14', '30分') + 1)} label="昼のランチ 30分" o={up(c, 'c5-14')} />
              <Clock21 t={t} x={1360} y={420} r={170} mins={60} p={ramp(t, kw('c5-15', '1時間'), kw('c5-15', '1時間') + 1)} label="仕事帰り 1時間" o={up(c, 'c5-15')} />
            </>,
          )}
          <Txt x={560} y={160} size={40} col={SILVER} font={SANS} o={up(c, 'c5-14')}>関係がまだ浅いなら</Txt>
          <Txt x={1360} y={160} size={40} col={SILVER} font={SANS} o={up(c, 'c5-15')}>雑談で盛り上がる関係なら</Txt>
          <Txt x={960} y={760} size={52} hot o={up(c, 'c5-16', 'イエス')}>終わりが見えるから、安心してイエス</Txt>
          {void S}
        </>
      );
    }},
    // c5-17〜19：1時間で切り上げる。「もう1軒だけ」はウソになる
    {from: 'c5-17', en: 'iris', ex: 'fade', bar: true, v: (c) => {
      const {t, S, kw} = c;
      const lie = kw('c5-18', 'ウソ');
      return (
        <>
          <Izakaya t={t} dim={0.2} />
          {svg(
            <>
              <Clock21 t={t} x={1560} y={320} r={130} mins={60} p={ramp(t, S('c5-17'), kw('c5-17', 'スパッ'))} />
              <Fig t={t} x={720} y={FLOOR} s={2} color={MAN} lean={-0.2 * ramp(t, kw('c5-17', 'スパッ'), kw('c5-17', 'スパッ') + 0.5)} />
              <Fig t={t + 1} x={1060} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Say t={t} at={kw('c5-17', 'スパッ')} to={S('c5-18')} x={760} y={420} text="じゃあ、今日はここまで。楽しかった" size={34} />
          <Say t={t} at={kw('c5-18', 'もう1軒')} to={S('c5-19')} x={760} y={420} text="せっかくだから、もう1軒だけ" col={RED21} size={34} />
          <Stamp t={t} at={lie} x={960} y={250} text="ウソ" size={120} to={S('c5-19')} />
          <ScorePop t={t} at={kw('c5-19', '加点')} x={1060} y={420} text="＋加点" />
          <Bub t={t} at={kw('c5-19', 'この人')} x={1300} y={560} text="この人は約束を守る" gold size={34} />
        </>
      );
    }},
    // c5-20〜22：3つ目　「笑」をつけない
    {from: 'c5-20', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const cut1 = ramp(t, kw('c5-21', 'つけない') - 0.2, kw('c5-21', 'つけない') + 0.2);
      const cut2 = ramp(t, kw('c5-21', '冗談'), kw('c5-21', '冗談') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          <Steps t={t} a={S('c5-20')} title="仕上げのルール" items={RULES} on={2} />
          <div style={{position: 'absolute', left: 960, top: 420, transform: 'translate(-50%,-50%)', fontFamily: SERIFB, fontSize: 84, color: C.ink, whiteSpace: 'nowrap'}}>
            「1時間だけ行かない？<span style={{position: 'relative', color: RED21, opacity: 1 - 0.7 * cut1}}>笑<span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 8, background: RED21, transform: `scaleX(${cut1})`}} /></span>」
          </div>
          <div style={{position: 'absolute', left: 960, top: 560, transform: 'translate(-50%,-50%)', fontFamily: SERIFB, fontSize: 56, color: SILVER, whiteSpace: 'nowrap', opacity: up(c, 'c5-21', '冗談')}}>
            <span style={{position: 'relative'}}>「冗談だけど」<span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 6, background: RED21, transform: `scaleX(${cut2})`}} /></span>
          </div>
          <Txt x={960} y={720} size={48} hot o={up(c, 'c5-22')}>照れくさくても、普段の声で真っ直ぐ</Txt>
        </>
      );
    }},
    // c5-23：本気は隠さない、重さは乗せない
    {from: 'c5-23', en: 'flip', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          <Versus t={t} a={c.S('c5-23') - 0.1}
            left={{title: '乗せないもの', items: [{at: kw('c5-23', '好き'), text: '「好き」という重さ'}]}}
            right={{title: '隠さないもの', items: [{at: kw('c5-23', '行きたい'), text: '行きたい気持ち', hot: true}]}} />
        </>
      );
    }},
    // c5-24〜26：4つ目　断られた翌日。追いLINEはアウト
    {from: 'c5-24', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const flood = ['この前はごめんね', '怒ってる？', 'また誘ってもいい？', '既読ついてるよね？', 'ちょっと話せる？'];
      return (
        <>
          <Lab19 t={t} warm={0.05} dark={0.55} />
          <Steps t={t} a={S('c5-24')} title="仕上げのルール" items={RULES} on={3} />
          <Phone t={t} x={620} y={500} s={0.95} title="トーク" msgs={[
            {at: S('c5-25') + 0.3, text: 'ごめんなさい、その日は予定があって……'},
            ...flood.map((s, i) => ({at: kw('c5-26', 'ネチネチ') + i * 0.35, text: s, me: true})),
          ]} />
          <Stamp t={t} at={kw('c5-26', 'アウト')} x={1340} y={360} text="アウト" size={130} />
          <Txt x={1340} y={620} size={40} col={C.ink} o={up(c, 'c5-26', '気まずい')}>断った側も、気まずい</Txt>
          <Txt x={1340} y={700} size={40} hot o={up(c, 'c5-26', '気をつかわせ')}>年下女性に気をつかわせない</Txt>
        </>
      );
    }},
    // c5-27〜30：一度引く。次の日も普段どおり
    {from: 'c5-27', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const morning = ramp(t, S('c5-28'), S('c5-28') + 0.8);
      return (
        <>
          <Office t={t} dim={0.6 - 0.5 * morning} />
          <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(255,200,120,${0.18 * morning}), rgba(0,0,0,0))`}} />
          {svg(
            <>
              <Fig t={t} x={720 - 140 * ramp(t, S('c5-27'), S('c5-27') + 1)} y={FLOOR} s={2} color={MAN} walk={win(t, S('c5-27'), S('c5-27') + 1.2, 0.2)} dir={-1} />
              <Fig t={t + 1} x={1180} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Txt x={960} y={160} size={46} col={SILVER} font={SANS} o={win(t, S('c5-27'), S('c5-28'))}>断られたら、一度引く</Txt>
          <Txt x={960} y={160} size={46} col={C.goldHi} font={SANS} o={morning}>次の日</Txt>
          <Say t={t} at={kw('c5-28', 'おはよう')} x={640} y={430} text="おはよう。昨日の会議長かったね" size={36} />
          <Txt x={960} y={250} size={38} col={SILVER} font={SANS} o={up(c, 'c5-29')}>誘いの話には一切触れない</Txt>
          <Bub t={t} at={S('c5-30')} x={1350} y={350} text="この人は、断っても面倒なことにならない" gold size={34} />
        </>
      );
    }},
    // c5-31：次に予定が空いたとき、一番に思い出される
    {from: 'c5-31', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const glow = up(c, 'c5-31', '思い出', 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.45} />
          {svg(
            <>
              <Fig t={t} x={760} y={FLOOR} s={2.2} color={WOMAN} female />
              <circle cx={1240} cy={400} r={150 + 20 * Math.sin(t * 2)} fill={AMBER} opacity={0.25 * glow} style={{filter: 'blur(20px)'}} />
              <Fig t={t + 1} x={1240} y={560} s={1.1} color="#ffe2a8" o={glow} />
            </>,
          )}
          <div style={{position: 'absolute', left: 1240, top: 200, transform: 'translate(-50%,-50%)', padding: '14px 26px', borderRadius: 16, background: 'rgba(14,18,32,0.85)', border: `2px solid ${GOOD21}`, fontFamily: SANS, fontSize: 32, color: GOOD21, opacity: up(c, 'c5-31', '予定')}}>予定：空き</div>
        </>
      );
    }},
    // c5-32〜33：加点を積み、減点をゼロに。即OK
    {from: 'c5-32', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          <div style={{position: 'absolute', left: 960, top: 230, transform: 'translate(-50%,-50%) scale(1.6)'}}>
            <ScoreHUD t={t} plus={out3(ramp(t, kw('c5-32', '加点'), kw('c5-32', '加点') + 1))} minus={0.5 * (1 - out3(ramp(t, kw('c5-32', '減点'), kw('c5-32', '減点') + 1)))} x={-235} y={-60} label="普段で加点 ・ 4つで減点ゼロ" />
          </div>
          <Phone t={t} x={960} y={640} s={0.55} title="トーク" msgs={[{at: S('c5-33'), text: '来週の木曜、1時間だけ行かない？', me: true}, {at: S('c5-33') + 0.7, text: '行く！'}]} o={up(c, 'c5-33')} />
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c5-23', '大人') - 0.1, c.E('c5-23') + 0.4, [[['これが', false], ['大人の余裕', true]]], 2, 116, 'これが大人の余裕です'),
    tl(c.kw('c5-32', 'クッソ') - 0.1, c.E('c5-32') + 0.3, [[['クッソ上手い誘い方', true]], [['おじアタックの境目', false]]], 4, 100, 'クッソ上手い誘い方とおじアタックの境目は、ここにあります'),
    tl(c.kw('c5-33', '年下') - 0.1, c.E('c5-33') + 0.6, [[['年下女性は', false], ['即OK', true]]], 1, 124, '年下女性は即OKします'),
  ],
};

// ======================================================================
// パートG：結び　変えるべきはLINEの文面じゃない
// ======================================================================
const G: Cfg = {
  end: true,
  flare: ['c9', 'c9-07', 'c9-13'],
  beats: [
    {from: 'c9', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c9') - 0.6} label="結び" title={['変えるべきは', 'LINEの文面じゃない']} />},
    // c9-01〜03：正体はキラーフレーズではない
    {from: 'c9-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const cut = ramp(t, kw('c9-02', 'ありません') - 0.3, kw('c9-02', 'ありません'));
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          <Phone t={t} x={960} y={470} s={0.9} title="下書き" msgs={[{at: kw('c9-02', 'キラー') - 0.4, text: '最強のキラーフレーズ', me: true}]} o={1 - 0.6 * cut} />
          <div style={{position: 'absolute', left: 760, top: 470, width: 400 * cut, height: 10, background: RED21, transform: 'rotate(-12deg)'}} />
        </>
      );
    }},
    // c9-04〜06：普段の日常の3つの場面と、横目の採点
    {from: 'c9-04', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const panels = [['店員への態度', '店員'], ['後輩への接し方', '後輩'], ['自分の機嫌の取り方', '機嫌']];
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Txt x={960} y={140} size={48} col={C.ink} o={up(c, 'c9-04')}>加点は、直接話していない普段の日常でしか作れない</Txt>
          {panels.map(([s, w], i) => {
            const q = out3(ramp(t, kw('c9-05', w), kw('c9-05', w) + 0.4));
            return (
              <div key={i} style={{position: 'absolute', left: 360 + i * 600, top: 470, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * q})`, opacity: q, width: 520, height: 380, borderRadius: 24, overflow: 'hidden', border: `3px solid ${AMBER}`, background: i === 0 ? '#2a160b' : '#121a2c'}}>
                <svg width={520} height={380}>
                  <Fig t={t + i} x={200} y={360} s={1.3} color="#ffe2a8" />
                  <Fig t={t + i + 2} x={340} y={360} s={1.2} color={OTHER21} dir={-1} />
                </svg>
                <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: C.ink}}>{s}</div>
              </div>
            );
          })}
          {svg(<SideEye t={t} x={960} y={780} s={0.45} look={0.8} o={up(c, 'c9-06')} />)}
          <Txt x={960} y={700} size={44} hot o={up(c, 'c9-06', '採点')}>あなたの格は、すでに採点されている</Txt>
          {void S}
        </>
      );
    }},
    // c9-07〜08：スマホを置いて、明日の朝へ
    {from: 'c9-07', en: 'fade', ex: 'fade', cam: [1.0, 1.06], v: (c) => {
      const {t, S} = c;
      const morning = ramp(t, S('c9-08'), S('c9-08') + 1);
      return (
        <>
          <Office t={t} dim={0.7 - 0.6 * morning} />
          <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(255,210,140,${0.25 * morning}), rgba(0,0,0,0))`}} />
          {svg(
            <>
              <rect x={1180} y={680} width={60} height={14} rx={4} fill="#cfe9ff" opacity={1 - morning * 0.5} />
              <Fig t={t} x={960 + 300 * morning} y={FLOOR} s={2.2} color={morning > 0.5 ? '#ffe2a8' : MAN} walk={morning > 0 && morning < 1 ? 1 : 0} />
            </>,
          )}
          <Txt x={960} y={220} size={56} col={SILVER} o={win(t, S('c9-07'), S('c9-08'))}>変えるのは、LINEの送り方じゃない</Txt>
          <Txt x={960} y={220} size={64} hot o={morning}>明日からの、あなたの振る舞い</Txt>
        </>
      );
    }},
    // c9-09〜12：やることのまとめ
    {from: 'c9-09', en: 'whipL', ex: 'fade', v: (c) => host(c, '明日からやること', [
      {at: c.S('c9-09'), text: '誰に対しても余裕を持って接する', hot: true},
      {at: c.kw('c9-10', '共通点'), text: '2人の共通点を理由にする'},
      {at: c.kw('c9-10', '終わり'), text: '終わりの時間を決める'},
      {at: c.kw('c9-10', '笑わず'), text: '笑わず真っ直ぐ誘う'},
      {at: c.S('c9-11'), text: '断られても、次の日も普段どおり'},
    ], win(c.t, c.S('c9-12'), c.E('c9-12')), 48)},
    // c9-13〜end：エンドカード
    {from: 'c9-13', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const p = ramp(t, S('c9-13'), S('c9-13') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.5} />
          {svg(
            <>
              <Jar t={t} x={300} y={780} fill={0.9} s={0.7} />
              <Flasky t={t} x={960} y={FLOOR} s={0.95} id="end" amp={c.amp(t)} gesture={win(t, S('c9-14'), S('c9-15') + 2)} wave={1} />
            </>,
          )}
          <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
            <div style={{fontFamily: SANS, fontSize: 36, color: C.goldHi, letterSpacing: 18, opacity: p}}>恋と欲の化学</div>
            <div style={{fontFamily: SERIF, fontSize: 84, letterSpacing: 8, marginTop: 18, color: C.ink, opacity: p, whiteSpace: 'nowrap'}}>恋にも欲にも、理屈がある</div>
            <div style={{display: 'flex', gap: 30, marginTop: 40, opacity: ramp(t, S('c9-14'), S('c9-14') + 0.5)}}>
              {['高評価', 'ハイプ', 'チャンネル登録'].map((s, i) => (
                <div key={s} style={{padding: '14px 34px', borderRadius: 40, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: '#1a1006', background: i === 2 ? KEY19B : C.goldHi, opacity: ramp(t, (i === 2 ? S('c9-15') : S('c9-14')) + i * 0.2, (i === 2 ? S('c9-15') : S('c9-14')) + 0.4 + i * 0.2)}}>{s}</div>
              ))}
            </div>
          </AbsoluteFill>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.S('c9-08') - 0.05, c.E('c9-08') + 0.5, [[['明日からの', false], ['振る舞い', true]]], 5, 116, '明日からの、あなたの振る舞いです'),
    tl(c.kw('c9-12', '小手先') - 0.1, c.E('c9-12') + 0.4, [[['小手先に頼らない男が', false]], [['一番強い', true]]], 3, 104, '小手先のテクニックに頼らない男が、結局一番強いんです'),
  ],
};

// ======================================================================
const Body: React.FC<Body21Props & {cfg: Cfg; part: string}> = ({lines, subs: subs0, amp, duration, cfg, part}) => {
  // 同じ場面の画面の文と同じ字幕は出さない（テロップ優先・社長 2026-12-15）
  const subs = subs0.filter((x) => !(HIDE21[part] ?? []).includes(x.text));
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
  const c: C21 = {t, S, E, kw, amp: ampF, f};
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
      {TEL.map((x, i) => <Telop21 key={i} t={t} x={x} />)}
      <Letterbox k={lb} />
      <Subs t={t} subs={subs} telops={TEL.map(t19win)} quoteColor={KEY19B} />
      <AbsoluteFill style={{background: '#000', opacity: (1 - ramp(t, 0, 0.5)) * 0.9 + (cfg.end ? ramp(t, duration - 2.5, duration) : 0), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

const mk = (cfg: Cfg, part: string): React.FC<Body21Props> => (p) => {
  useFonts();
  return <Body {...p} cfg={cfg} part={part} />;
};
export const Rikutsu21A = mk(A, 'A');
export const Rikutsu21B = mk(B, 'B');
export const Rikutsu21C = mk(Cc, 'C');
export const Rikutsu21D = mk(D, 'D');
export const Rikutsu21E = mk(E4, 'E');
export const Rikutsu21F = mk(F, 'F');
export const Rikutsu21G = mk(G, 'G');
