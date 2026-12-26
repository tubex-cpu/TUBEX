// 恋と欲の化学 rikutsu-022「追うのをやめると女が忘れられなくなる手順と押し引きの基準」全編（A＝冒頭＋タイトル、B〜F＝第1〜5章、G＝結び）。
// 台本：社長の Google ドキュメントの修正版（episodes/rikutsu-022-stop-chasing/03_script_narration.txt）。文ごとの時間は episodes/rikutsu-022-stop-chasing/video/part?_timeline.json。
// 019・021 の編集スタイル（映画の質感・場面ごとの入り方の違い・強調テロップ・フラスコ色の案内役）を土台に、022 の新しい演出（通知バナー・日数のものさし・押す引くのレバー・リズムの抜け・「ほしい」と「好き」の棒）を足す。
// 絵と文字は y≦880（字幕の帯と重ねない。社長 2026-12-14）。数字は台本にあるものだけ（3つ・5回・6回目・3タイプ・4つ・3日〜5日・1〜2日・2週間・翌朝・2日後・約4人に1人・半数以上・3時間・1通・2つ）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {HIDE22} from './hideSubs22';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3, useFonts, Subs, Line, Sub, Fig, MAN, WOMAN} from '../rikutsu10/Kit10';
import {Shot19, AMBER, TEAL, KEY19, KEY19B, SILVER, win, Letterbox, FilmLook, Flare, Flasky, t19win, FX19} from '../rikutsu19/Kit19';
import {FLOOR, Ctx, Lab19, Txt, ChapterCard, HostBoard, StudyTag, Bub, Phone, Versus, Count} from '../rikutsu19/Scenes19';
import {Telop3D, FX3} from './Telop3D';
import {Office, Izakaya, Jar, Stamp, Clock21, MoodLine, Say, Mark, Telop21, T21, RED21, GOOD21, COOL21} from '../rikutsu21/Kit21';
import {Notif, DayTrack, PushPull, Rhythm, WantLike, Door, Checks, Glow, PINK22} from './Kit22';

export type Body22Props = {duration: number; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
type C22 = Ctx & {f: number; kp: (id: string, w: string) => number};
type Beat = {from: string; v: (c: C22) => React.ReactNode; en?: Enter; ex?: Exit; cam?: [number, number, number?, number?, number?, number?]; bar?: boolean};
type Cfg = {beats: Beat[]; tel: (c: C22) => T21[]; flare?: string[]; end?: boolean};

const FXS: FX19[] = ['etch', 'flare', 'rack', 'bond', 'shutter', 'cine'];
const tl = (a: number, b: number, rows: T21['rows'], i: number, size = 104, text?: string): T21 => ({a, b, rows, fx: FXS[i % FXS.length], size, text});
const st = (a: number, b: number, text: string, size = 150): T21 => ({a, b, rows: [[[text, true]]], fx: 'shutter', size, stamp: true});
const svg = (children: React.ReactNode, o = 1) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>{children}</svg>;
const up = (c: C22, id: string, w?: string, d = 0.5) => { const a = w ? c.kw(id, w) : c.S(id); return out3(ramp(c.t, a, a + d)); };
const host = (c: C22, title: string | undefined, items: {at: number; text: string; hot?: boolean; strike?: number; sub?: string}[], gesture = 0, size = 58) => (
  <>
    <Lab19 t={c.t} warm={0.2} />
    <HostBoard t={c.t} amp={c.amp(c.t)} title={title} items={items} gesture={gesture} size={size} />
  </>
);
/** 章の中の「条件①」「押すべき②」などの見出しカード */
const Head: React.FC<{c: C22; id: string; tag: string; text: string; col?: string; lever?: number}> = ({c, id, tag, text, col = AMBER, lever}) => {
  const q = up(c, id, undefined, 0.6);
  return (
    <>
      <Lab19 t={c.t} warm={0.25} dark={0.55} />
      <Glow col={col === AMBER ? 'rgba(255,170,60,0.18)' : 'rgba(110,170,255,0.18)'} />
      {lever !== undefined && svg(<PushPull t={c.t} x={960} y={300} v={lever * out3(ramp(c.t, c.S(id), c.S(id) + 0.8))} s={0.9} />)}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: lever !== undefined ? 330 : 0}}>
        <div style={{fontFamily: SANS, fontSize: 44, color: col, letterSpacing: 14, opacity: q}}>{tag}</div>
        <div style={{fontFamily: SERIF, fontSize: 70, color: C.ink, letterSpacing: 4, marginTop: 26, whiteSpace: 'nowrap', opacity: q, transform: `translateY(${(1 - q) * 20}px)`}}>{text}</div>
      </AbsoluteFill>
    </>
  );
};
/** 男（金の縁取り）と女（桃色）が向き合う基本の場面 */
const Pair: React.FC<{t: number; gap?: number; manCol?: string; womanTurn?: number; o?: number; droop?: number; walkM?: number}> = ({t, gap = 520, manCol = MAN, womanTurn = 0, o = 1, droop = 0, walkM = 0}) => (
  <g opacity={o}>
    <Fig t={t} x={960 - gap / 2} y={FLOOR} s={2.1} color={manCol} droop={droop} walk={walkM} />
    <Fig t={t} x={960 + gap / 2} y={FLOOR} s={2.0} color={WOMAN} female dir={womanTurn > 0.5 ? -1 : 1} ph={1.3} />
  </g>
);

// ======================================================================
// パートA：冒頭＋タイトル
// ======================================================================
const A: Cfg = {
  flare: ['o02', 'o08', 'o11', 'title'],
  beats: [
    // o01：夜の街。ひとりの男の影と「追われる喜び」の問い
    {from: 'o01', en: 'fade', ex: 'fade', cam: [1.14, 1.0], v: (c) => {
      const {t} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.6} seed={22} />
          <Glow col="rgba(255,120,160,0.22)" x="30%" />
          {svg(
            <>
              <Fig t={t} x={1350} y={FLOOR} s={2.3} color={MAN} />
              {Array.from({length: 7}, (_, i) => <path key={i} d="M0,-12 C-14,-30 -34,-8 0,16 C34,-8 14,-30 0,-12 Z" transform={`translate(${900 - i * 90 + Math.sin(t * 2 + i) * 10},${560 + Math.sin(t * 3 + i * 1.3) * 26}) scale(${1.6 - i * 0.15})`} fill={PINK22} opacity={(0.8 - i * 0.1) * ramp(t, c.S('o01') + i * 0.2, c.S('o01') + i * 0.2 + 0.4)} />)}
            </>,
          )}
          <Txt x={560} y={300} size={72} hot o={up(c, 'o01', '追われる', 0.6)}>女性に追われる喜び</Txt>
          <Txt x={560} y={400} size={50} col={SILVER} o={up(c, 'o01', '日本', 0.6)}>知っている男は、どれくらい？</Txt>
        </>
      );
    }},
    // o02：女性が男を追いかけたくなる恋。「本当にモテる男」
    {from: 'o02', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const p = ramp(t, kw('o02', '追いかけ'), kw('o02', '追いかけ') + 3);
      return (
        <>
          <Lab19 t={t} warm={0.35} dark={0.5} />
          {svg(
            <>
              <Fig t={t} x={1300} y={FLOOR} s={2.1} color="#ffe2a8" />
              <Fig t={t} x={500 + 420 * p} y={FLOOR} s={2.0} color={WOMAN} female walk={p < 1 ? 1 : 0} />
            </>,
          )}
          <Bub t={t} at={kw('o02', '追いかけ')} x={760} y={300} text="この人を追いかけたい" gold />
          <Txt x={960} y={150} size={64} hot o={up(c, 'o02', '本当に', 0.6)}>"本当にモテる男"は、どれくらいいる？</Txt>
        </>
      );
    }},
    // o03：「追うのをやめろ」の札が、耳にタコができるほど増える
    {from: 'o03', en: 'zoom', ex: 'blur', v: (c) => {
      const {t, S} = c;
      const cards = ['追うのをやめろ', '距離を置けば女は追ってくる', '引けば追われる', '連絡を減らせ', '追うと逃げる', '押してダメなら引け', '既読スルーで焦らせ', '余裕を見せろ'];
      return (
        <>
          <Lab19 t={t} warm={0.2} dark={0.55} />
          {cards.map((s, i) => {
            const q = out3(ramp(t, S('o03') + i * 0.45, S('o03') + i * 0.45 + 0.4));
            const x = 330 + (i % 4) * 420, y = 260 + Math.floor(i / 4) * 300 + (i % 2) * 40;
            return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${i % 2 ? 5 : -5}deg) scale(${q})`, padding: '22px 30px', borderRadius: 16, background: 'rgba(255,240,180,0.1)', border: '3px solid rgba(255,214,120,0.55)', fontFamily: SERIFB, fontSize: i === 1 ? 32 : 40, color: '#ffe7a8', whiteSpace: 'nowrap'}}>{s}</div>;
          })}
        </>
      );
    }},
    // o04：目の前の関係に落とし込むのは難しい
    {from: 'o04', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          {svg(
            <>
              <Fig t={t} x={760} y={FLOOR} s={2.1} color={MAN} droop={0.5} />
              <Fig t={t} x={1200} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} />
              <text x={980} y={560} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={120} fill={KEY19B} opacity={ramp(t, kw('o04', '難し'), kw('o04', '難し') + 0.4)}>？</text>
            </>,
          )}
          <Txt x={960} y={420} size={52} col={SILVER} o={up(c, 'o04', '目の前', 0.6)}>目の前の女性との関係に落とし込むと……</Txt>
        </>
      );
    }},
    // o05：引いたら自然消滅？ 冷たい男だと思われる？
    {from: 'o05', en: 'blur', ex: 'fade', cam: [1.0, 1.08], v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.65} />
          <Glow col="rgba(90,120,200,0.2)" />
          {svg(<Fig t={t} x={960} y={FLOOR} s={2.3} color="#8a93a8" droop={0.9} />)}
          <Bub t={t} at={kw('o05', '自然消滅')} x={560} y={330} text="そのまま自然消滅するんじゃないか" think />
          <Bub t={t} at={kw('o05', '冷たい')} x={1380} y={480} text="ただの冷たい男だと思われる？" think />
        </>
      );
    }},
    // o06：LINE を止めた結果、二度と連絡が来ない
    {from: 'o06', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const days = Math.floor(cl((t - kw('o06', '二度と')) / 2.4) * 14);
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          <Phone t={t} x={620} y={470} s={0.95} title="トーク" msgs={[{at: S('o06') - 0.4, text: '今日もお疲れさま！', me: true, read: true}, {at: S('o06') - 0.2, text: 'お疲れさまです', me: false}]} />
          <Txt x={1300} y={330} size={58} col={SILVER} o={up(c, 'o06', 'ピタッ', 0.4)}>LINEをピタッと止める</Txt>
          <Txt x={1300} y={470} size={100} col="#9aa3b8" o={up(c, 'o06', '二度と', 0.4)} font={SANS}>{`${days}日`}</Txt>
          <Txt x={1300} y={610} size={60} hot o={up(c, 'o06', '終わった', 0.4)}>二度と連絡が来ない</Txt>
        </>
      );
    }},
    // o07：同じように引いたのに、女性の方から「今度またお家に行ってもいい？」
    {from: 'o07', en: 'iris', ex: 'punch', v: (c) => {
      const {t, S, kw} = c;
      const pingAt = S('o08') - 0.7;
      return (
        <>
          <Lab19 t={t} warm={0.45} dark={0.45} />
          <Glow col="rgba(255,190,90,0.2)" o={ramp(t, pingAt, pingAt + 0.4)} />
          {svg(
            <>
              <Fig t={t} x={760} y={FLOOR} s={2.1} color="#ffe2a8" />
              <Fig t={t} x={1260 - 120 * ramp(t, kw('o07', '食いつ'), kw('o07', '食いつ') + 1.5)} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} walk={win(t, kw('o07', '食いつ'), kw('o07', '食いつ') + 1.5)} />
            </>,
          )}
          <Txt x={620} y={200} size={46} col={SILVER} o={up(c, 'o07', '一歩引', 0.5)}>同じように一歩引いただけ</Txt>
          <Notif t={t} at={kw('o07', '今度')} x={1320} y={130} w={740} name="彼女" text="今度またお家に行ってもいい？" />
          <Txt x={1300} y={420} size={56} hot o={up(c, 'o07', '放って', 0.5)}>放っておけなくなる</Txt>
        </>
      );
    }},
    // o08：この差を分けるのは、たった3つ
    {from: 'o08', en: 'punch', ex: 'fade', v: (c) => (
      <>
        <AbsoluteFill style={{background: '#030409'}} />
        <Count t={c.t} a={c.S('o08')} d={1.0} to={3} x={960} y={470} size={300} suf="つ" hot />
      </>
    )},
    // o09〜o11：3つの中身（最後の1つは伏せる）
    {from: 'o09', en: 'rise', ex: 'whipL', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.25} dark={0.55} />
          <div style={{position: 'absolute', inset: 0, opacity: 1 - ramp(t, kw('o11', 'ある1つ') - 0.4, kw('o11', 'ある1つ'))}}>
          <Checks t={t} y={200} size={52} items={[
            {at: S('o09'), text: '引いていい3つの手順', ok: true},
            {at: kw('o10', 'ちょうど'), text: 'ちょうどいい距離の空け方', ok: true},
            {at: kw('o10', '押し引き'), text: '押し引きの線引き', ok: true},
            {at: kw('o11', '追うのを'), text: '追うのをやめた"あと"の、ある1つの行動'},
          ]} />
          </div>
        </>
      );
    }},
    // o12：今回の道のり
    {from: 'o12', en: 'fade', ex: 'fade', v: (c) => host(c, '今回お話しすること', [
      {at: c.kw('o12', '連絡を'), text: '連絡をやめた男を、女性はどう見ているか'},
      {at: c.kw('o12', '距離の'), text: '女が追いかけたくなる距離の空け方'},
      {at: c.kw('o12', '決定的'), text: '女性が離れられなくなる、決定的な一手', hot: true},
    ], win(c.t, c.kw('o12', 'すべて'), c.E('o12')), 50)},
    // タイトル
    {from: 'title', en: 'fade', ex: 'fade', cam: [1.06, 1.0], v: (c) => {
      const {t, S} = c;
      const a = S('title');
      const p = ramp(t, a + 0.1, a + 1.2);
      const rows = [['追うのをやめると', false], ['女が忘れられなくなる', true], ['手順と押し引きの基準', false]] as [string, boolean][];
      return (
        <>
          <Lab19 t={t} warm={0.45} dark={0.6} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(80,20,40,0.35), rgba(0,0,0,0.75))'}} />
          {svg(<Flasky t={t} x={300} y={FLOOR} s={0.9} id="ti" amp={0} wave={0} o={ramp(t, a + 1.2, a + 2)} />)}
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 18, opacity: ramp(t, a + 1.0, a + 1.8), marginBottom: 30}}>恋と欲の化学</div>
            {rows.map(([s, k], i) => (
              <div key={i} style={{fontFamily: SERIF, fontSize: i === 1 ? 128 : 84, letterSpacing: 10, lineHeight: 1.25, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`,
                ...(k ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: C.ink}), filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.8))'}}>{s}</div>
            ))}
            <div style={{marginTop: 26, height: 3, width: 900 * out3(p), background: `linear-gradient(90deg, rgba(0,0,0,0), ${C.goldHi}, rgba(0,0,0,0))`}} />
          </AbsoluteFill>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('o11', 'ある1つ') - 0.1, c.E('o11') + 0.3, [[['追うのをやめた"あと"の', false]], [['ある1つの行動', true]]], 3, 100, 'ある1つの行動ができているかどうか'),
  ],
};

// ======================================================================
// パートB：第1章　連絡をやめた男性を、女性はどう思っているのか
// ======================================================================
const B: Cfg = {
  flare: ['c1', 'c1-04', 'c1-08', 'c1-11'],
  beats: [
    {from: 'c1', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c1') - 0.6} label="第1章" title={['連絡をやめた男性を', '女性はどう思っているのか']} />},
    // c1-01：距離を置いたとき、女性の内側で何が起きているのか
    {from: 'c1-01', en: 'blur', ex: 'fade', cam: [1.0, 1.1], v: (c) => {
      const {t} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} dark={0.6} />
          <Glow col="rgba(255,140,180,0.2)" x="62%" />
          {svg(
            <>
              <Fig t={t} x={600} y={FLOOR} s={2.0} color={MAN} />
              <Fig t={t} x={1200} y={FLOOR} s={2.3} color={WOMAN} female dir={-1} />
              <circle cx={1200} cy={500} r={90 + 8 * Math.sin(t * 2)} fill="none" stroke={PINK22} strokeWidth={4} strokeDasharray="10 12" opacity={0.7} />
              <text x={1200} y={520} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={80} fill={PINK22}>？</text>
            </>,
          )}
          <Txt x={960} y={170} size={56} col={SILVER} o={up(c, 'c1-01', '女性の内側')}>女性の内側で、何が起きているのか</Txt>
        </>
      );
    }},
    // c1-02：「手に入りにくい人ほど魅力的」は、5回とも外れ
    {from: 'c1-02', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const a = kw('c1-02', '5回テスト');
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <StudyTag t={t} a={S('c1-02')} place="心理学の実験" title="手に入りにくい人ほど、魅力的に見える？" />
          {Array.from({length: 5}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: 400 + i * 280, top: 470, transform: 'translate(-50%,-50%)', width: 220, height: 260, borderRadius: 20, background: 'rgba(18,22,36,0.8)', border: '2px solid rgba(216,221,232,0.3)', opacity: ramp(t, a + i * 0.3, a + i * 0.3 + 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
              <div style={{fontFamily: SANS, fontSize: 32, color: SILVER, letterSpacing: 4}}>{`テスト${i + 1}`}</div>
            </div>
          ))}
          {Array.from({length: 5}, (_, i) => <Stamp key={i} t={t} at={kw('c1-02', '外れ') + i * 0.12} x={400 + i * 280} y={480} text="外れ" size={64} rot={-10} />)}
          <Txt x={960} y={760} size={60} hot o={up(c, 'c1-02', '5回とも', 0.4)}>5回やって、5回とも外れ</Txt>
        </>
      );
    }},
    // c1-03：そっけなくされると「ほしい」は上がり、「好き」は下がる
    {from: 'c1-03', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const w = ramp(t, kw('c1-03', 'もっと関わりたい'), kw('c1-03', 'もっと関わりたい') + 1.2);
      const l = ramp(t, kw('c1-03', '好き'), kw('c1-03', '好き') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <StudyTag t={t} a={S('c1-03')} place="別の研究" title="そっけなくされた相手への気持ち" />
          <WantLike t={t} x={1260} y={780} want={0.4 + 0.5 * w} like={0.55 - 0.4 * l} />
          {svg(<Fig t={t} x={520} y={FLOOR} s={2.0} color={WOMAN} female />)}
          <Txt x={1140} y={260} size={46} col={AMBER} o={w}>ほしい ↑</Txt>
          <Txt x={1380} y={260} size={46} col={PINK22} o={l}>好き ↓</Txt>
        </>
      );
    }},
    // c1-04：一番残酷なのがここ
    {from: 'c1-04', en: 'punch', ex: 'fade', v: (c) => (
      <>
        <AbsoluteFill style={{background: '#030409'}} />
        <Txt x={960} y={450} size={100} o={up(c, 'c1-04')}>一番残酷なのが、ここ</Txt>
      </>
    )},
    // c1-05：自分から関わりたかった相手と、割り当てられただけの相手
    {from: 'c1-05', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const r = ramp(t, kw('c1-05', 'たまたま'), kw('c1-05', 'たまたま') + 0.5);
      const d = ramp(t, kw('c1-05', '両方'), kw('c1-05', '両方') + 1.0);
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <div style={{position: 'absolute', left: 520, top: 150, transform: 'translateX(-50%)', fontFamily: SERIFB, fontSize: 44, color: C.goldHi, whiteSpace: 'nowrap', opacity: up(c, 'c1-05')}}>自分から関わりたかった相手</div>
          <div style={{position: 'absolute', left: 1400, top: 150, transform: 'translateX(-50%)', fontFamily: SERIFB, fontSize: 44, color: '#9aa3b8', whiteSpace: 'nowrap', opacity: r}}>たまたま割り当てられた相手</div>
          <WantLike t={t} x={520} y={780} want={0.85} like={0.25} />
          <WantLike t={t} x={1400} y={780} want={0.4 - 0.3 * d} like={0.4 - 0.3 * d} o={r} />
        </>
      );
    }},
    // c1-06〜07：接点すらない男がそっけなくしても「興味なかったんだな」で即終了
    {from: 'c1-06', en: 'blur', ex: 'whipR', v: (c) => {
      const {t, kw, kp} = c;
      const gone = ramp(t, kp('c1-07', '即終了'), kp('c1-07', '即終了') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          {svg(
            <>
              <Fig t={t} x={600} y={FLOOR} s={2.0} color="#8a93a8" o={1 - gone} />
              <Fig t={t} x={1260} y={FLOOR} s={2.1} color={WOMAN} female dir={gone > 0.5 ? 1 : -1} />
            </>,
          )}
          <Bub t={t} at={kw('c1-07', 'あれ')} to={kw('c1-07', 'あ、この')} x={1260} y={330} text="あれ、どうしたんだろう？" think />
          <Bub t={t} at={kw('c1-07', 'あ、この')} x={1260} y={330} text="あ、この人は私に興味がなかったんだな" />
          <Txt x={600} y={260} size={44} col={SILVER} o={up(c, 'c1-07', '接点')}>人としての接点がない男</Txt>
        </>
      );
    }},
    // c1-08〜09：ある条件が揃った男だけ、女性の頭から離れなくなる
    {from: 'c1-08', en: 'iris', ex: 'fade', cam: [1.12, 1.0], v: (c) => {
      const {t, S, kw} = c;
      const back = ramp(t, kw('c1-08', 'スッと'), kw('c1-08', 'スッと') + 1.0);
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.5} />
          <Glow col="rgba(255,190,90,0.2)" x="35%" />
          {svg(
            <>
              <Fig t={t} x={700 - 160 * back} y={FLOOR} s={2.1} color="#ffe2a8" walk={win(t, kw('c1-08', 'スッと'), kw('c1-08', 'スッと') + 1.0)} dir={-1} />
              <Fig t={t} x={1250} y={FLOOR} s={2.1} color={WOMAN} female dir={-1} />
              {Array.from({length: 6}, (_, i) => { const a = t * 1.4 + (i / 6) * Math.PI * 2; return <circle key={i} cx={1250 + Math.cos(a) * 120} cy={430 + Math.sin(a) * 40} r={10} fill={GOOD21} opacity={ramp(t, S('c1-09'), S('c1-09') + 0.6)} />; })}
            </>,
          )}
          <Txt x={560} y={220} size={44} col={GOOD21} o={up(c, 'c1-08', 'ある条件')}>ある条件が揃っている男</Txt>
          <Bub t={t} at={kw('c1-09', '急に')} x={1350} y={250} text="急にどうしたんだろう？" think />
          <Bub t={t} at={kw('c1-09', '私、何か')} x={1350} y={360} text="私、何か気に障ること言ったかな？" think />
        </>
      );
    }},
    // c1-10：土台がないまま引くのは、ただの撤退
    {from: 'c1-10', en: 'drop', ex: 'fade', v: (c) => {
      const {t} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.65} />
          {svg(<Fig t={t} x={960} y={FLOOR} s={2.1} color="#8a93a8" dir={-1} walk={1} />)}
          <Txt x={960} y={220} size={52} col={SILVER} o={up(c, 'c1-10')}>土台がないまま引く</Txt>
        </>
      );
    }},
    // c1-11：連絡をやめた途端に好かれる男の「3つの条件」へ
    {from: 'c1-11', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {['条件①', '条件②', '条件③'].map((s, i) => (
            <div key={s} style={{position: 'absolute', left: 520 + i * 440, top: 470, transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * out3(ramp(t, kw('c1-11', '3つ') + i * 0.3, kw('c1-11', '3つ') + i * 0.3 + 0.4))})`, width: 340, height: 300, borderRadius: 26, background: 'rgba(40,26,12,0.6)', border: `3px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 64, color: C.goldHi, opacity: 0.35 * ramp(t, S('c1-11') + i * 0.3, S('c1-11') + i * 0.3 + 0.5) + 0.65 * ramp(t, kw('c1-11', '3つ') + i * 0.3, kw('c1-11', '3つ') + i * 0.3 + 0.4)}}>{s}</div>
          ))}
          <Txt x={960} y={760} size={48} col={C.goldHi} o={up(c, 'c1-11') * (1 - up(c, 'c1-11', '追うのをやめる前'))}>連絡をやめた途端に、急に好かれる男の共通点</Txt>
          <Txt x={960} y={200} size={50} col={SILVER} o={up(c, 'c1-11', '追うのをやめる前')}>追うのをやめる前に、満たしておくこと</Txt>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c1-01', 'ここを') - 0.1, c.E('c1-01') + 0.4, [[['読み違えた瞬間', false]], [['関係は終わる', true]]], 0, 108, 'ここを読み違えた瞬間、関係は終わります'),
    tl(c.kw('c1-09', 'あなたの') - 0.1, c.E('c1-09') + 0.4, [[['頭から離れなくなる', true]]], 2, 110, 'あなたのことが頭から離れなくなり'),
    st(c.kw('c1-10', 'ただの撤退') - 0.1, c.E('c1-10') + 0.5, 'ただの撤退', 150),
  ],
};

// ======================================================================
// パートC：第2章　連絡をやめた途端に急に好かれる男の共通点
// ======================================================================
const Cc: Cfg = {
  flare: ['c2', 'c2-02', 'c2-08', 'c2-18', 'c2-26'],
  beats: [
    {from: 'c2', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c2') - 0.6} label="第2章" title={['連絡をやめた途端に', '急に好かれる男の共通点']} />},
    // c2-01：1つ目と2つ目がなければ、まだ引かない
    {from: 'c2-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const hi = ramp(t, kw('c2-01', '1つ目'), kw('c2-01', '1つ目') + 0.5);
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          {['条件①', '条件②', '条件③'].map((s, i) => (
            <div key={s} style={{position: 'absolute', left: 520 + i * 440, top: 450, transform: 'translate(-50%,-50%)', width: 340, height: 280, borderRadius: 26, background: 'rgba(18,22,36,0.7)', border: `3px solid ${i < 2 ? `rgba(255,170,60,${0.3 + 0.7 * hi})` : 'rgba(150,160,185,0.35)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 62, color: i < 2 ? C.goldHi : '#9aa3b8', boxShadow: i < 2 ? `0 0 ${40 * hi}px rgba(255,170,60,0.5)` : undefined}}>{s}</div>
          ))}
          <Txt x={960} y={720} size={56} hot o={up(c, 'c2-01', '今はまだ')}>満たしていないなら、今はまだ引かない</Txt>
        </>
      );
    }},
    {from: 'c2-02', en: 'whipR', ex: 'fade', v: (c) => <Head c={c} id="c2-02" tag="条件①" text="「自分に気がある」好意が伝わっている" />},
    // c2-03〜04：6回目の実験。3タイプのうち選ばれたのは3人目
    {from: 'c2-03', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const types = [{l: '誰にでも冷たい', col: COOL21}, {l: '誰にでも温かい', col: '#e9c88a'}, {l: '自分だけを特別に評価', col: KEY19B}];
      const win3 = ramp(t, kw('c2-04', '圧倒的'), kw('c2-04', '圧倒的') + 0.6);
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <StudyTag t={t} a={S('c2-03')} place="5回外れた実験の" title="6回目" />
          {svg(types.map((ty, i) => (
            <g key={i} opacity={ramp(t, kw('c2-04', i === 0 ? '誰にでも冷' : i === 1 ? '誰にでも温' : '他の人には'), kw('c2-04', i === 0 ? '誰にでも冷' : i === 1 ? '誰にでも温' : '他の人には') + 0.5) * (i < 2 ? 1 - 0.6 * win3 : 1)}>
              {i === 2 && <ellipse cx={1440} cy={620} rx={200} ry={260} fill={KEY19B} opacity={0.18 * win3} style={{filter: 'blur(30px)'}} />}
              <Fig t={t} x={480 + i * 480} y={FLOOR} s={2.0} color={ty.col} ph={i} />
            </g>
          )))}
          {types.map((ty, i) => <Txt key={i} x={480 + i * 480} y={300} size={40} col={ty.col} o={ramp(t, S('c2-04') + i * 1.5, S('c2-04') + i * 1.5 + 0.5)}>{ty.l}</Txt>)}
          <Mark t={t} at={kw('c2-04', '3人目')} x={1440} y={210} good />
        </>
      );
    }},
    // c2-05：心を動かしたのは冷たさではなく「自分だけ特別」の感覚
    {from: 'c2-05', en: 'fade', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const x = ramp(t, kw('c2-05', 'ありません'), kw('c2-05', 'ありません') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.35} dark={0.55} />
          <div style={{position: 'absolute', left: 960, top: 300, transform: 'translate(-50%,-50%)', fontFamily: SERIF, fontSize: 90, color: '#9aa3b8', whiteSpace: 'nowrap', opacity: up(c, 'c2-05')}}>冷たさ<div style={{position: 'absolute', left: -20, right: -20, top: '50%', height: 8, background: KEY19, transform: `scaleX(${x})`, transformOrigin: 'left'}} /></div>
        </>
      );
    }},
    // c2-06〜07：信頼の貯金があるから「なんで急に？」が生まれる
    {from: 'c2-06', en: 'rise', ex: 'whipL', v: (c) => {
      const {t, S, kw} = c;
      const empty = ramp(t, S('c2-07'), S('c2-07') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {svg(
            <>
              <Jar t={t} x={560} y={760} fill={(1 - empty) * out3(ramp(t, kw('c2-06', '信頼'), kw('c2-06', '信頼') + 1.6)) * 0.85} s={1.1} label="信頼の貯金" />
              <Fig t={t} x={1350} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Bub t={t} at={kw('c2-06', 'あれ')} to={S('c2-07')} x={1400} y={330} text="あれ、なんで急に？" think />
          <Bub t={t} at={kw('c2-07', 'スルー')} x={1400} y={330} text="（気づきもしない）" think />
          <Txt x={560} y={190} size={44} col={SILVER} o={empty}>好意を見せていない段階</Txt>
        </>
      );
    }},
    {from: 'c2-08', en: 'whipR', ex: 'fade', v: (c) => <Head c={c} id="c2-08" tag="条件②" text="女性側から「小さな自発性」が出ている" />},
    // c2-09〜11：毎回返信が来るのは、脈ありの証拠ではない
    {from: 'c2-09', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const m = [
        {at: S('c2-09') + 0.3, text: '今日は何してた？', me: true, read: true},
        {at: S('c2-09') + 1.0, text: 'お仕事でした〜', me: false},
        {at: S('c2-09') + 1.7, text: 'おすすめの店あるよ', me: true, read: true},
        {at: S('c2-09') + 2.4, text: 'いいですね！', me: false},
        {at: kw('c2-10', '毎回') , text: '週末は？', me: true, read: true},
        {at: kw('c2-10', '毎回') + 0.7, text: '予定ありました💦', me: false},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Phone t={t} x={600} y={470} s={0.95} title="トーク" msgs={m} />
          <Txt x={1320} y={300} size={50} col={SILVER} o={up(c, 'c2-10')}>毎回ちゃんと返信が来る</Txt>
          <Stamp t={t} at={kw('c2-10', '脈あり')} x={1320} y={470} text="脈ありではない" size={84} />
          <Txt x={1320} y={660} size={40} col="#9aa3b8" o={up(c, 'c2-11', '嫌いでは')}>嫌いではない／失礼になりたくない</Txt>
        </>
      );
    }},
    // c2-12〜17：見るべきは「小さな自発性」4つ
    {from: 'c2-12', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          <Checks t={t} y={150} size={50} title="見るべきは、あなた自身への興味" ta={kw('c2-12', '小さな')} items={[
            {at: S('c2-13'), text: '女性のほうから質問が返ってくる', ok: true},
            {at: S('c2-14'), text: '話題を広げようとしてくれる', ok: true},
            {at: S('c2-15'), text: '以前あなたが話したことを覚えている', ok: true},
            {at: S('c2-16'), text: '会う予定を具体化しようとしてくれる', ok: true},
          ]} />
          <Txt x={960} y={820} size={46} hot o={up(c, 'c2-17', 'どれか1つ')}>どれか1つでも、確認できているか</Txt>
        </>
      );
    }},
    {from: 'c2-18', en: 'whipL', ex: 'fade', v: (c) => <Head c={c} id="c2-18" tag="条件③" text="「当たり前化」か「追いすぎの圧」が出ている" />},
    // c2-19：ランダムな音が抜けても無反応、規則正しい音が抜けたときだけ反応
    {from: 'c2-19', en: 'iris', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          <StudyTag t={t} a={S('c2-19')} place="脳の反応を調べた実験" title="音が抜けたとき、脳は反応するか" y={110} />
          <Rhythm t={t} a={S('c2-19') - 4} y={400} random label="毎回ランダムに鳴る音" col="#9aa3b8" o={up(c, 'c2-19', 'ランダム')} />
          <Rhythm t={t} a={S('c2-19') - 4} y={650} gapAt={kw('c2-19', '急に抜け')} label="毎回同じ音が規則正しく鳴る" col={TEAL} o={up(c, 'c2-19', '毎回同じ')} />
        </>
      );
    }},
    // c2-20〜21：毎晩のようにあなたから連絡
    {from: 'c2-20', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const nights = ['月', '火', '水', '木', '金', '土', '日'];
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.6} />
          {nights.map((d, i) => {
            const q = ramp(t, S('c2-21') + i * 0.35, S('c2-21') + i * 0.35 + 0.3);
            return (
              <div key={d} style={{position: 'absolute', left: 300 + i * 220, top: 360, transform: 'translateX(-50%)', width: 180, height: 260, borderRadius: 18, background: 'rgba(14,18,32,0.85)', border: '2px solid rgba(216,221,232,0.2)', textAlign: 'center'}}>
                <div style={{fontFamily: SANS, fontSize: 36, color: SILVER, marginTop: 20}}>{d}</div>
                <div style={{margin: '40px auto 0', width: 120, padding: '12px 0', borderRadius: 16, background: '#e8a440', fontFamily: SANS, fontSize: 24, color: '#1a1006', opacity: q, transform: `scale(${0.8 + 0.2 * q})`}}>あなた→</div>
              </div>
            );
          })}
          <Txt x={960} y={220} size={60} o={up(c, 'c2-20')}>恋愛も同じ</Txt>
        </>
      );
    }},
    // c2-22〜24：女性の頭の中の2つの状態
    {from: 'c2-22', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Versus t={t} a={S('c2-22')} left={{title: 'プレッシャー', items: [{at: S('c2-23') + 0.3, text: '返事を返さなきゃ'}, {at: S('c2-23') + 1.6, text: '期待させちゃいけない'}]}} right={{title: '安心しきっている', items: [{at: S('c2-24') + 0.4, text: '黙っていても連絡が来る'}, {at: S('c2-24') + 2.0, text: '自分から動く理由が消える'}]}} />
        </>
      );
    }},
    // c2-25：あなたが消えた「穴」
    {from: 'c2-25', en: 'zoom', ex: 'fade', cam: [1.0, 1.1], v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} dark={0.6} />
          <Rhythm t={t} a={S('c2-25') - 5} y={480} gapAt={kw('c2-25', '手を引い')} label="毎晩のあなたからの連絡" col={AMBER} />
          {svg(<Fig t={t} x={1500} y={FLOOR} s={1.7} color={WOMAN} female dir={-1} />)}
        </>
      );
    }},
    // c2-26〜30：まとめ
    {from: 'c2-26', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          <Checks t={t} y={190} size={54} title="引く前の3つの条件" ta={S('c2-26')} items={[
            {at: S('c2-27'), text: 'あなたの好意が伝わっている', ok: true},
            {at: S('c2-28'), text: '相手から小さな自発性が出ている', ok: true},
            {at: S('c2-29'), text: '当たり前化・追いすぎの圧が出ている', ok: true},
          ]} />
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c2-05', '他の誰でも') - 0.1, c.E('c2-05') + 0.4, [[['自分だけを', false]], [['特別に見てくれる', true]]], 1, 108, '「他の誰でもなく、自分のことだけを特別に見てくれている」という感覚です'),
    tl(c.kw('c2-25', '穴') - 0.4, c.E('c2-25') + 0.4, [[['あなたが消えた', false], ['「穴」', true]]], 3, 116, '今まで当たり前だったあなたが消えた「穴」'),
    tl(c.S('c2-30') - 0.05, c.E('c2-30') + 0.5, [[['3つ揃って初めて', false]], [['「引く」が生きる', true]]], 5, 108, 'この3つが揃って初めて、「引く」という一手が生きてきます'),
  ],
};

// ======================================================================
// パートD：第3章　女が追いかけたくなる「距離の空け方」と押し引きの基準
// ======================================================================
const D: Cfg = {
  flare: ['c3', 'c3-03', 'c3-08', 'c3-14', 'c3-23', 'c3-40'],
  beats: [
    {from: 'c3', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c3') - 0.6} label="第3章" title={['女が追いかけたくなる', '「距離の空け方」と押し引きの基準']} />},
    // c3-01〜02：どれくらい距離を空ければいいのか
    {from: 'c3-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Phone t={t} x={560} y={470} s={0.9} title="トーク" msgs={[{at: S('c3-01'), text: '今日もお疲れさま', me: true, read: true}]} />
          {svg(<Clock21 t={t} x={1340} y={470} r={200} mins={((t - S('c3-02')) * 25) % 60} p={1} label="どれくらい空ける？" o={up(c, 'c3-02')} />)}
        </>
      );
    }},
    // c3-03：3日〜5日
    {from: 'c3-03', en: 'punch', ex: 'fade', v: (c) => (
      <>
        <AbsoluteFill style={{background: '#030409'}} />
        <Glow col="rgba(255,190,90,0.18)" />
        <Txt x={960} y={330} size={50} col={SILVER} o={up(c, 'c3-03')}>一番ちょうどいいのは</Txt>
      </>
    )},
    // c3-04：日数のものさし
    {from: 'c3-04', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const a1 = kw('c3-04', '1〜2日'), a2 = kw('c3-04', '2週間'), a3 = kw('c3-04', '3日〜5日あたり');
      const day = t < a1 ? 4 : t < a2 ? 4 - 2.5 * out3(ramp(t, a1, a1 + 0.8)) : t < a3 ? 1.5 + 12.5 * out3(ramp(t, a2, a2 + 1.2)) : 14 - 10 * out3(ramp(t, a3, a3 + 1.2));
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Txt x={960} y={170} size={46} col={SILVER} o={up(c, 'c3-04')}>自分からの発信を止める日数</Txt>
          <DayTrack t={t} a={S('c3-04')} day={day} y={560} />
        </>
      );
    }},
    // c3-05〜07：言葉の意味を書き換える（押す／引く）
    {from: 'c3-05', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const v = t < S('c3-06') ? 0 : t < S('c3-07') ? out3(ramp(t, S('c3-06'), S('c3-06') + 0.6)) : 1 - 2 * out3(ramp(t, S('c3-07'), S('c3-07') + 0.6));
      const isPush = t < S('c3-07');
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          {svg(<PushPull t={t} x={960} y={330} v={v} />)}
          <div style={{position: 'absolute', left: 960, top: 640, transform: 'translateX(-50%)', textAlign: 'center', whiteSpace: 'nowrap', opacity: ramp(t, S('c3-06'), S('c3-06') + 0.4)}}>
            <div style={{fontFamily: SERIFB, fontSize: 40, color: '#9aa3b8', textDecoration: 'line-through', textDecorationColor: KEY19}}>{isPush ? 'ガツガツ追いかける' : '冷たく無視する'}</div>
            <div style={{fontFamily: SERIF, fontSize: 64, color: isPush ? AMBER : COOL21, marginTop: 18, opacity: ramp(t, kw(isPush ? 'c3-06' : 'c3-07', isPush ? '好意と' : '女性が'), kw(isPush ? 'c3-06' : 'c3-07', isPush ? '好意と' : '女性が') + 0.4)}}>{isPush ? '好意と誠実さを、わかりやすく見せる' : '女性が自分の意思で動ける余白を空ける'}</div>
          </div>
        </>
      );
    }},
    // c3-08：押すべき3つのタイミング
    {from: 'c3-08', en: 'fade', ex: 'fade', v: (c) => <Head c={c} id="c3-08" tag="ここから" text="押すべき3つのタイミング" lever={1} />},
    {from: 'c3-09', en: 'whipR', ex: 'fade', v: (c) => <Head c={c} id="c3-09" tag="押すべき①" text="関係の初期、まだ好意が伝わっていないとき" />},
    // c3-10〜11：好意ははっきり示す。ただし量で押し切らず、方向を見せる
    {from: 'c3-10', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const second = t >= S('c3-11');
      return (
        <>
          <Lab19 t={t} warm={0.25} />
          <StudyTag t={t} a={second ? S('c3-11') : S('c3-10')} place={second ? '別の研究' : 'オンラインのやり取りの研究'} title={second ? '初対面の好意だけでは、惹かれ方は上がらない' : '好意は、曖昧より、はっきり'} />
          {svg(
            <>
              <Fig t={t} x={640} y={FLOOR} s={2.0} color="#ffe2a8" />
              <Fig t={t} x={1280} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} />
              <g opacity={ramp(t, kw('c3-11', '方向'), kw('c3-11', '方向') + 0.5)}>
                <line x1={760} y1={520} x2={1120} y2={520} stroke={AMBER} strokeWidth={10} strokeLinecap="round" />
                <path d="M1120,490 L1170,520 L1120,550 Z" fill={AMBER} />
              </g>
            </>,
          )}
          <Txt x={960} y={420} size={46} col={GOOD21} o={ramp(t, kw('c3-11', '方向'), kw('c3-11', '方向') + 0.5)}>「あなたに興味がある」という方向</Txt>
        </>
      );
    }},
    // c3-12：接客業みたいな優しさは逆効果
    {from: 'c3-12', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.55} />
          {svg(<Fig t={t} x={760} y={FLOOR} s={2.0} color="#a9b0c2" lean={0.4} />)}
          <Say t={t} at={kw('c3-12', '何でも')} x={760} y={380} text="何でも合わせます、否定しません" />
          <Txt x={1380} y={360} size={44} col={SILVER} o={up(c, 'c3-12', '誠実さでは')}>誠実さではなく</Txt>
          <Txt x={1380} y={460} size={56} hot o={up(c, 'c3-12', '嫌われたく')}>「嫌われたくない必死さ」</Txt>
        </>
      );
    }},
    // c3-13：内面を認める言葉で、軸を見せながら軽く好意
    {from: 'c3-13', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          <Phone t={t} x={640} y={470} s={0.95} title="トーク" msgs={[{at: S('c3-13') + 0.2, text: '仕事に真剣に向き合ってるところが素敵だね', me: true, read: true}]} />
          <Txt x={1340} y={360} size={44} col="#9aa3b8" o={up(c, 'c3-13', '表面的')}>表面的なお世辞 ×</Txt>
          <Txt x={1340} y={470} size={56} hot o={up(c, 'c3-13', '内面を')}>内面を認める言葉 ○</Txt>
        </>
      );
    }},
    {from: 'c3-14', en: 'whipR', ex: 'fade', v: (c) => <Head c={c} id="c3-14" tag="押すべき②" text="初デートや食事の「翌朝」" />},
    // c3-15〜17：すぐ・翌朝・2日後。いちばん高いのは翌朝
    {from: 'c3-15', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const a = kw('c3-16', '関係を進め');
      const h = [0.55, 0.9, 0.3];
      const lab = ['すぐ届く', '翌朝に届く', '2日後に届く'];
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Bub t={t} at={S('c3-15')} to={S('c3-16')} x={960} y={300} text="少し間を空けて焦らしたほうがいい？" think />
          <StudyTag t={t} a={S('c3-16')} place="初デート後の連絡タイミングの実験" title="関係を進めたい気持ちは？" />
          {svg(lab.map((l, i) => {
            const hh = 420 * h[i] * out3(ramp(t, a + i * 0.25, a + i * 0.25 + 0.8));
            return (
              <g key={i} opacity={ramp(t, S('c3-16'), S('c3-16') + 0.5)}>
                <rect x={560 + i * 320 - 90} y={780 - hh} width={180} height={hh} rx={14} fill={i === 1 ? AMBER : i === 2 ? '#6d7387' : '#9aa3b8'} opacity={0.9} />
                <text x={560 + i * 320} y={840} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={40} fill={i === 1 ? C.goldHi : SILVER}>{l}</text>
              </g>
            );
          }))}
          <Txt x={1520} y={420} size={44} col={RED21} o={up(c, 'c3-17')}>2日後：信頼の見え方が悪化</Txt>
        </>
      );
    }},
    // c3-18：翌朝に「昨日は楽しかった、ありがとう」
    {from: 'c3-18', en: 'fade', ex: 'fade', cam: [1.1, 1.0], v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.55} dark={0.35} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 40% at 80% 20%, rgba(255,220,150,0.35), rgba(0,0,0,0))'}} />
          <Phone t={t} x={960} y={470} s={0.95} title="翌朝 7:30" msgs={[{at: S('c3-18') + 0.3, text: '昨日は楽しかった、ありがとう', me: true, read: true}]} />
        </>
      );
    }},
    // c3-19：次の予定は、デート中に軽くジャブ
    {from: 'c3-19', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      return (
        <>
          <Izakaya t={t} />
          {svg(
            <>
              <Fig t={t} x={760} y={FLOOR} s={2.0} color="#ffe2a8" />
              <Fig t={t} x={1160} y={FLOOR} s={1.95} color={WOMAN} female dir={-1} />
            </>,
          )}
          <Say t={t} at={kw('c3-19', 'ジャブ')} x={760} y={420} text="今度は、あの店も行ってみる？" />
          <Say t={t} at={kw('c3-19', '女性の反応')} x={1160} y={300} text="えー、行きたい！" />
          <Txt x={960} y={140} size={48} col={GOOD21} o={up(c, 'c3-19', 'その日の')}>その日のデート中に、軽くジャブ</Txt>
        </>
      );
    }},
    {from: 'c3-20', en: 'whipR', ex: 'fade', v: (c) => <Head c={c} id="c3-20" tag="押すべき③" text="女性から「自発的なアクション」があった瞬間" />},
    // c3-21〜22：女性が扉を開けようとした瞬間は、素直に喜びを返す
    {from: 'c3-21', en: 'iris', ex: 'fade', v: (c) => {
      const {t, kw, kp} = c;
      const cool = ramp(t, kp('c3-22', '一気に冷め'), kp('c3-22', '一気に冷め') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.45 - 0.35 * cool} dark={0.45} />
          <Notif t={t} at={kp('c3-21', '連絡が来た')} x={960} y={120} name="彼女" text="この前話してた映画、観ました！" />
          {svg(
            <>
              <Fig t={t} x={760} y={FLOOR} s={2.0} color="#ffe2a8" />
              <Fig t={t} x={1180} y={FLOOR} s={2.0} color={cool > 0.5 ? '#9fb3d8' : WOMAN} female dir={-1} />
            </>,
          )}
          <Txt x={960} y={380} size={48} col={GOOD21} o={up(c, 'c3-22', '出し惜しみ') * (1 - cool)}>出し惜しみせず、素直に喜びを返す</Txt>
          <Bub t={t} at={kw('c3-22', 'もっと追わせ')} x={700} y={380} text="もっと追わせよう" think />
        </>
      );
    }},
    // c3-23：引くべき4つのタイミング。都合のいい男か、本命か
    {from: 'c3-23', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Head c={c} id="c3-23" tag="続いて" text="引くべき4つのタイミング" col={COOL21} lever={-1} />
          <div style={{position: 'absolute', left: 960, top: 820, transform: 'translateX(-50%)', display: 'flex', gap: 60, fontFamily: SERIFB, fontSize: 40, whiteSpace: 'nowrap', opacity: ramp(t, kw('c3-23', '都合'), kw('c3-23', '都合') + 0.4)}}>
            <span style={{color: '#9aa3b8'}}>都合のいい男</span><span style={{color: SILVER}}>か</span><span style={{color: KEY19B}}>本命として追われる男</span>
          </div>
        </>
      );
    }},
    {from: 'c3-24', en: 'whipL', ex: 'fade', v: (c) => <Head c={c} id="c3-24" tag="引くべき①" text="誘いを濁されたとき" col={COOL21} />},
    // c3-25〜26：「またお願いします」に代案を連投しない
    {from: 'c3-25', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const m = [
        {at: S('c3-25') + 0.2, text: '最近ちょっとバタバタしてて、またお願いします', me: false},
        {at: kw('c3-26', 'じゃあ来週'), text: 'じゃあ来週は？', me: true, read: true},
        {at: kw('c3-26', '再来週'), text: '再来週は？', me: true, read: false},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Phone t={t} x={640} y={470} s={0.95} title="トーク" msgs={m} />
          <Stamp t={t} at={kw('c3-26', 'いけません')} x={1340} y={470} text="代案の連投" size={90} />
        </>
      );
    }},
    // c3-27：誘われた側の約4人に1人、半数以上
    {from: 'c3-27', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const a1 = kw('c3-27', '約4人'), a2 = kw('c3-27', '半数');
      return (
        <>
          <Lab19 t={t} warm={0.1} />
          <StudyTag t={t} a={S('c3-27')} place="興味のない相手から誘われた側の調査" title="誘われた側の心理" />
          {svg(Array.from({length: 4}, (_, i) => <Fig key={i} t={t} x={300 + i * 150} y={FLOOR} s={1.4} female color={i === 0 ? KEY19B : '#6d7387'} ph={i} o={ramp(t, a1, a1 + 0.5)} />))}
          <Txt x={525} y={330} size={48} col={KEY19B} o={ramp(t, a1, a1 + 0.5)}>約4人に1人</Txt>
          <Txt x={525} y={410} size={36} col={SILVER} o={ramp(t, a1 + 0.5, a1 + 1)}>「受けなければいけない気がした」</Txt>
          <Txt x={1400} y={330} size={56} col={KEY19B} o={ramp(t, a2, a2 + 0.5)}>半数以上</Txt>
          <Txt x={1400} y={410} size={36} col={SILVER} o={ramp(t, a2 + 0.4, a2 + 0.9)}>その相手を避けるようになった</Txt>
          {svg(<Fig t={t} x={1400} y={FLOOR} s={1.7} female color="#6d7387" dir={1} walk={win(t, a2, a2 + 3)} o={ramp(t, a2, a2 + 0.5)} />)}
        </>
      );
    }},
    // c3-28：「落ち着いたら教えてね」と返して、自分の予定へ
    {from: 'c3-28', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          <Phone t={t} x={640} y={470} s={0.95} title="トーク" msgs={[{at: S('c3-28') - 0.5, text: '最近ちょっとバタバタしてて、またお願いします', me: false}, {at: S('c3-28') + 0.6, text: '落ち着いたら教えてね', me: true, read: true}]} />
          {svg(<Fig t={t} x={1340} y={FLOOR} s={2.0} color="#ffe2a8" walk={1} />)}
          <Txt x={1340} y={330} size={46} col={GOOD21} o={up(c, 'c3-28', 'そのまま')}>そのまま自分の予定に戻る</Txt>
        </>
      );
    }},
    {from: 'c3-29', en: 'whipR', ex: 'fade', v: (c) => <Head c={c} id="c3-29" tag="引くべき②" text="返信が急に短くなった、温度が下がったとき" col={COOL21} />},
    // c3-30〜31：確認・長文の弁明・急な褒めは、自分の不安を女性に処理させる行為
    {from: 'c3-30', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const m = [
        {at: S('c3-30') - 0.4, text: 'うん', me: false},
        {at: kw('c3-30', '何か気に'), text: '何か気に障ったかな？', me: true, read: true},
        {at: kw('c3-30', '長文'), text: 'もし嫌な思いさせてたらごめんね、実はあのとき…（以下長文）', me: true, read: true},
        {at: kw('c3-30', '急に褒め'), text: 'いつも本当に素敵だよね！', me: true, read: false},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          <Phone t={t} x={640} y={470} s={0.95} title="トーク" msgs={m} />
          <Txt x={1340} y={420} size={48} col={SILVER} o={up(c, 'c3-31')}>自分の不安を</Txt>
          <Txt x={1340} y={520} size={58} hot o={up(c, 'c3-31', '女性に')}>女性に処理させている</Txt>
        </>
      );
    }},
    // c3-32：慌てて崩れる男と、何事もなかったように引く男
    {from: 'c3-32', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const calm = ramp(t, kw('c3-32', '温度が下が'), kw('c3-32', '温度が下が') + 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.2 + 0.2 * calm} />
          {svg(
            <>
              <MoodLine t={t} x={300} y={420} w={1320} jag={1 - calm} p={1} col={calm > 0.5 ? TEAL : RED21} label={calm > 0.5 ? '何事もなかったように一歩引く' : '反応が薄いだけで慌てて崩れる'} />
              <Fig t={t} x={960} y={FLOOR} s={1.9} color={calm > 0.5 ? '#ffe2a8' : '#8a93a8'} droop={1 - calm} />
            </>,
          )}
        </>
      );
    }},
    {from: 'c3-33', en: 'whipR', ex: 'fade', v: (c) => <Head c={c} id="c3-33" tag="引くべき③" text="会話が一区切りついた瞬間" col={COOL21} />},
    // c3-34：終わるのが怖くて、新しい質問を投げていないか
    {from: 'c3-34', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const m = [
        {at: S('c3-34') - 0.6, text: 'じゃあ、また！', me: false},
        {at: kw('c3-34', 'そういえば'), text: 'そういえば今日寒いね', me: true, read: true},
        {at: kw('c3-34', '仕事どう'), text: '仕事どう？', me: true, read: false},
      ];
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Phone t={t} x={960} y={470} s={0.95} title="トーク" msgs={m} />
        </>
      );
    }},
    // c3-35：呼び鈴を鳴らし続けても、相手が開けたいかは一生わからない
    {from: 'c3-35', en: 'iris', ex: 'fade', cam: [1.0, 1.08], v: (c) => {
      const {t, kw} = c;
      const ring = win(t, kw('c3-35', '鳴らし続け'), kw('c3-35', 'でも'));
      return (
        <>
          <Lab19 t={t} warm={0.3} dark={0.6} />
          {svg(
            <>
              <Door t={t} x={1100} y={FLOOR} ring={ring} />
              <Fig t={t} x={620} y={FLOOR} s={2.0} color="#a9b0c2" reach={ring} />
            </>,
          )}
          <Txt x={960} y={200} size={52} col={SILVER} o={up(c, 'c3-35', '返事は') * (1 - up(c, 'c3-35', '一生', 0.3))}>返事は来る</Txt>
          <Txt x={960} y={200} size={52} hot o={up(c, 'c3-35', '一生')}>開けたいのかは、一生わからない</Txt>
        </>
      );
    }},
    // c3-36：「また話しましょう」と綺麗に終えてスマホを閉じる
    {from: 'c3-36', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const close = out3(ramp(t, kw('c3-36', 'スマホを閉じ'), kw('c3-36', 'スマホを閉じ') + 0.8));
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          <div style={{position: 'absolute', inset: 0, transform: `translateY(${close * 120}px)`, opacity: 1 - close * 0.85}}>
            <Phone t={t} x={960} y={470} s={0.95} title="トーク" msgs={[{at: S('c3-36') - 0.5, text: '面白かった！', me: false}, {at: kw('c3-36', 'また話'), text: 'また話しましょう', me: true, read: true}]} />
          </div>
          <Txt x={960} y={470} size={64} hot o={close}>余白を渡す</Txt>
        </>
      );
    }},
    {from: 'c3-37', en: 'whipL', ex: 'fade', v: (c) => <Head c={c} id="c3-37" tag="引くべき④" text="自分からしか連絡・誘いをしていない" col={COOL21} />},
    // c3-38：一方通行の矢印
    {from: 'c3-38', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.55} />
          {svg(
            <>
              <Fig t={t} x={480} y={FLOOR} s={2.0} color="#a9b0c2" lean={0.3} />
              <Fig t={t} x={1440} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} />
              {Array.from({length: 7}, (_, i) => {
                const q = ((t - S('c3-38')) * 0.6 + i / 7) % 1;
                return <g key={i} transform={`translate(${600 + q * 700},${440 + (i % 3) * 60})`} opacity={Math.sin(q * Math.PI)}><rect x={-40} y={-10} width={80} height={20} rx={10} fill={AMBER} /><path d="M40,-20 L70,0 L40,20 Z" fill={AMBER} /></g>;
              })}
            </>,
          )}
          <Txt x={960} y={220} size={52} col={SILVER} o={up(c, 'c3-38', '失う感覚')}>女性は、あなたを失う感覚を持ちにくい</Txt>
        </>
      );
    }},
    // c3-39：3日〜5日止めて、自分の生活に意識を戻す
    {from: 'c3-39', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.45} />
          <DayTrack t={t} a={S('c3-39')} day={1 + 3 * out3(ramp(t, kw('c3-39', '3日'), kw('c3-39', '3日') + 1.2))} y={330} />
          {svg(<Fig t={t} x={960} y={FLOOR} s={1.9} color="#ffe2a8" walk={1} />)}
          <Txt x={1480} y={720} size={62} col={C.ink} o={up(c, 'c3-39', '仕事や')}>仕事や趣味、自分の生活へ</Txt>
        </>
      );
    }},
    // c3-40〜42：当たり前が消え、自分の世界を生きる余裕が見えた瞬間
    {from: 'c3-40', en: 'fade', ex: 'fade', cam: [1.14, 1.0], bar: true, v: (c) => {
      const {t, S} = c;
      const turn = ramp(t, S('c3-41'), S('c3-41') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.5} dark={0.45} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 30% 40% at 35% 55%, rgba(255,210,140,0.3), rgba(0,0,0,0))'}} />
          {svg(
            <>
              <Fig t={t} x={680} y={FLOOR} s={2.1} color="#ffe2a8" walk={0.6} />
              <Fig t={t} x={1320} y={FLOOR} s={2.0} color={WOMAN} female dir={turn > 0.5 ? -1 : 1} />
              <path d="M0,-12 C-14,-30 -34,-8 0,16 C34,-8 14,-30 0,-12 Z" transform={`translate(1320,${380 - 20 * Math.sin(t * 2)}) scale(2.2)`} fill={PINK22} opacity={ramp(t, S('c3-42'), S('c3-42') + 0.6)} />
            </>,
          )}
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c3-03', '3日') - 0.1, c.E('c3-03') + 0.7, [[['3日〜5日', true]]], 0, 170, '一番ちょうどいいのは「3日〜5日」です'),
    st(c.kw('c3-12', '逆効果') - 0.1, c.kw('c3-12', 'それは') + 0.1, '逆効果', 160),
    tl(c.S('c3-18') - 0.05, c.E('c3-18') + 0.3, [[['翌朝の短い一言が', false]], [['一番強い一手', true]]], 2, 104, 'これが一番強い一手です'),
    tl(c.S('c3-41') - 0.05, c.E('c3-41') + 0.3, [[['当たり前が消えて', false]], [['余裕が見えた瞬間', true]]], 4, 104, '「いつも追ってきていた当たり前が消えて、自分の世界を生きている余裕が見えた瞬間」'),
    tl(c.kw('c3-42', '放って') - 0.2, c.E('c3-42') + 0.6, [[['放っておけない', true]], [['1人の男', false]]], 1, 120, '「放っておけない1人の男」として見始めます'),
  ],
};

// ======================================================================
// パートE：第4章　絶対にやってはいけない引き方と、女が離れなくなる「＋〇〇」
// ======================================================================
const E4: Cfg = {
  flare: ['c4', 'c4-05', 'c4-09', 'c4-11'],
  beats: [
    {from: 'c4', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c4') - 0.6} label="第4章" title={['絶対にやってはいけない引き方と', '女が離れなくなる「＋〇〇」']} />},
    // c4-01〜02：小手先の駆け引きという地雷
    {from: 'c4-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const mines = [{w: 'わざと', l: 'わざと既読スルー'}, {w: '3時間後', l: '3時間後なら自分も3時間待つ'}, {w: '急に冷た', l: '急に冷たい態度'}];
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          <Txt x={960} y={170} size={52} col={RED21} o={up(c, 'c4-01', '地雷')}>絶対に踏み抜いてはいけない地雷</Txt>
          {svg(mines.map((m, i) => {
            const q = ramp(t, kw('c4-02', m.w), kw('c4-02', m.w) + 0.4);
            return (
              <g key={i} transform={`translate(${440 + i * 520},560)`} opacity={q}>
                <ellipse cx={0} cy={60} rx={150} ry={30} fill="#000" opacity={0.5} />
                <path d="M-120,50 Q0,-60 120,50 Z" fill="#3a3f4e" stroke={RED21} strokeWidth={4} />
                <circle cy={-30} r={14} fill={RED21} opacity={0.5 + 0.5 * Math.sin(t * 6 + i)} />
                <text y={150} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={38} fill={C.ink}>{m.l}</text>
              </g>
            );
          }))}
        </>
      );
    }},
    // c4-03：返信時間の計算は、別の形の執着
    {from: 'c4-03', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          {svg(
            <>
              <Clock21 t={t} x={600} y={460} r={200} mins={((t - S('c4-03')) * 60) % 60} p={1} label="返信まで、あと何分？" />
              <Fig t={t} x={1300} y={FLOOR} s={2.0} color="#8a93a8" droop={0.4} />
              {Array.from({length: 5}, (_, i) => <line key={i} x1={1300} y1={420} x2={1300 + Math.cos(i * 1.3) * 200} y2={260 + Math.sin(i * 1.3) * 60} stroke={RED21} strokeWidth={3} opacity={0.5} strokeDasharray="8 8" />)}
            </>,
          )}
          <Txt x={1300} y={220} size={40} col={SILVER} o={up(c, 'c4-03', '支配')}>女性の反応に、行動を支配されている</Txt>
        </>
      );
    }},
    // c4-04：本当の引き＝自分の感情と生活を崩さない
    {from: 'c4-04', en: 'rise', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const calm = ramp(t, kw('c4-04', '相手の反応'), kw('c4-04', '相手の反応') + 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {svg(
            <>
              <MoodLine t={t} x={300} y={330} w={1320} jag={0.9} p={1} col={PINK22} label="相手の反応" />
              <MoodLine t={t} x={300} y={620} w={1320} jag={0.02} p={calm} col={TEAL} label="自分の感情と生活" />
            </>,
          )}
          <Txt x={960} y={820} size={48} col={GOOD21} o={up(c, 'c4-04', '穏やか')}>揺れても崩さず、穏やかな距離感を保つ</Txt>
        </>
      );
    }},
    // c4-05〜08：追うのをやめる＋〇〇
    {from: 'c4-05', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const eq = ramp(t, S('c4-08'), S('c4-08') + 0.6);
      return (
        <>
          <AbsoluteFill style={{background: '#030409'}} />
          <Glow col="rgba(255,90,120,0.16)" />
          <Txt x={960} y={300} size={64} o={up(c, 'c4-05') * (1 - eq)}>ここが今回の核心</Txt>
          <Txt x={960} y={460} size={52} col={SILVER} o={ramp(t, S('c4-06'), S('c4-06') + 0.5) * (1 - eq)}>「追うのをやめる」だけでは、そばに居続けてくれない</Txt>
          <div style={{position: 'absolute', left: 960, top: 420, transform: 'translate(-50%,-50%)', display: 'flex', gap: 30, alignItems: 'center', whiteSpace: 'nowrap', opacity: eq}}>
            <span style={{fontFamily: SERIF, fontSize: 96, color: C.ink}}>追うのをやめる</span>
            <span style={{fontFamily: SANS, fontSize: 96, color: C.goldHi}}>＋</span>
            <span style={{fontFamily: SERIF, fontSize: 110, color: KEY19B, opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 3))}}>〇〇</span>
          </div>
        </>
      );
    }},
    // c4-09：その正体＝戻ってきた瞬間に、特別扱いして温かく応える
    {from: 'c4-09', en: 'flip', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const p = out3(ramp(t, S('c4-09') + 0.4, S('c4-09') + 1.4));
      return (
        <>
          <Lab19 t={t} warm={0.55} dark={0.45} />
          <Glow col="rgba(255,190,90,0.25)" />
          <div style={{position: 'absolute', left: 960, top: 300, transform: 'translate(-50%,-50%)', display: 'flex', gap: 24, alignItems: 'center', whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: SERIF, fontSize: 70, color: C.ink}}>追うのをやめる</span>
            <span style={{fontFamily: SANS, fontSize: 70, color: C.goldHi}}>＋</span>
          </div>
          <div style={{position: 'absolute', left: 960, top: 470, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * p})`, opacity: p, fontFamily: SERIF, fontSize: 76, whiteSpace: 'nowrap', background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>戻ってきた瞬間の、特別扱い</div>
        </>
      );
    }},
    // c4-10：普段は軸を持ち、近づいてきた瞬間だけ誠実に応える
    {from: 'c4-10', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const near = ramp(t, kw('c4-10', '一歩近づ'), kw('c4-10', '一歩近づ') + 1.2);
      const warm = ramp(t, kw('c4-10', 'ちゃんと'), kw('c4-10', 'ちゃんと') + 0.6);
      return (
        <>
          <Lab19 t={t} warm={0.25 + 0.35 * warm} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 35% 40% at 45% 55%, rgba(255,200,120,0.3), rgba(0,0,0,0))', opacity: warm}} />
          {svg(
            <>
              <Fig t={t} x={760} y={FLOOR} s={2.1} color={warm > 0.5 ? '#ffe2a8' : MAN} dir={warm > 0.3 ? 1 : -1} />
              <Fig t={t} x={1400 - 300 * near} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} walk={win(t, kw('c4-10', '一歩近づ'), kw('c4-10', '一歩近づ') + 1.2)} />
            </>,
          )}
          <Txt x={760} y={240} size={42} col={SILVER} o={up(c, 'c4-10', '普段は') * (1 - warm)}>普段は自分の軸。ベタベタ追わない</Txt>
          <Say t={t} at={kw('c4-10', 'ちゃんと')} x={760} y={400} text="ちゃんと特別に思ってるよ" />
        </>
      );
    }},
    // c4-11：落差がハマった瞬間、スイッチが入る
    {from: 'c4-11', en: 'zoom', ex: 'fade', cam: [1.0, 1.1], bar: true, v: (c) => {
      const {t, S, kw} = c;
      const a = kw('c4-11', 'この落差');
      const pts = Array.from({length: 60}, (_, i) => {
        const u = i / 59;
        const v = u < 0.7 ? 0.15 + 0.03 * Math.sin(u * 30) : 0.15 + 0.75 * out3(cl((u - 0.7) / 0.12));
        return `${300 + u * 1320 * out3(ramp(t, S('c4-11'), a + 1))},${760 - v * 520}`;
      });
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.5} />
          {svg(
            <>
              <polyline points={pts.join(' ')} fill="none" stroke={KEY19B} strokeWidth={8} style={{filter: `drop-shadow(0 0 12px ${KEY19B})`}} />
              <text x={420} y={640} fontFamily="RSans, sans-serif" fontSize={36} fill={SILVER}>他の人には、なびかない</text>
              <text x={1500} y={200} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={KEY19B} opacity={ramp(t, a, a + 0.5)}>自分だけ、特別扱い</text>
            </>,
          )}
        </>
      );
    }},
  ],
  tel: (c) => [
    st(c.kw('c4-03', '別の形') - 0.1, c.E('c4-03') + 0.1, '別の形の執着', 130),
    tl(c.kw('c4-11', 'スイッチ') - 0.1, c.E('c4-11') + 0.5, [[['女性の中で', false]], [['スイッチが入る', true]]], 4, 112, '女性の中でスイッチが入り、狂ったようにあなたを求め始めます'),
  ],
};

// ======================================================================
// パートF：第5章　引いた「後」の正解ムーブと本命サインの見極め
// ======================================================================
const F: Cfg = {
  flare: ['c5', 'c5-07', 'c5-12', 'c5-21'],
  beats: [
    {from: 'c5', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c5') - 0.6} label="第5章" title={['引いた「後」の正解ムーブと', '本命サインの見極め']} />},
    // c5-01〜02：3日〜5日空けて、彼女から「最近どうしたの？」
    {from: 'c5-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S, kp} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} dark={0.55} />
          <DayTrack t={t} a={S('c5-01')} day={1 + 3 * out3(ramp(t, S('c5-02'), S('c5-02') + 1.5))} y={640} o={1 - ramp(t, kp('c5-02', '最近どうしたの'), kp('c5-02', '最近どうしたの') + 0.4) * 0.6} />
          <Notif t={t} at={kp('c5-02', '最近どうしたの')} x={960} y={200} name="彼女" text="最近どうしたの？" />
        </>
      );
    }},
    // c5-03〜04：やってはいけないのは2つ
    {from: 'c5-03', en: 'punch', ex: 'fade', v: (c) => (
      <>
        <AbsoluteFill style={{background: '#030409'}} />
        <Txt x={960} y={340} size={52} col={SILVER} o={up(c, 'c5-03', '台無し')}>ここで台無しにする男が、非常に多い</Txt>
        <Txt x={960} y={500} size={90} hot o={up(c, 'c5-04')}>やってはいけないのは2つ</Txt>
      </>
    )},
    // c5-05：①そのまま引き続ける
    {from: 'c5-05', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, kw} = c;
      const p = ramp(t, kw('c5-05', 'そっけなさ'), kw('c5-05', 'そっけなさ') + 1.5);
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Txt x={560} y={200} size={44} col={RED21} o={up(c, 'c5-05')}>× 1つ目</Txt>
          <Txt x={560} y={300} size={54} o={up(c, 'c5-05', '「よし')}>「よし、効いた！」で引き続ける</Txt>
          <WantLike t={t} x={1340} y={780} want={0.45 + 0.4 * p} like={0.6 - 0.45 * p} />
        </>
      );
    }},
    // c5-06：②長文＋毎晩の連絡を再開
    {from: 'c5-06', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <Txt x={1340} y={200} size={44} col={RED21} o={up(c, 'c5-06')}>× 2つ目</Txt>
          <Txt x={1340} y={300} size={50} o={up(c, 'c5-06', '長文')}>長文＋毎晩の連絡を再開</Txt>
          <Txt x={1340} y={420} size={44} col={SILVER} o={up(c, 'c5-06', '逆戻り')}>元の「重い関係」に逆戻り</Txt>
          <Phone t={t} x={560} y={470} s={0.95} title="トーク" msgs={[{at: S('c5-06') - 0.3, text: '最近どうしたの？', me: false}, {at: kw('c5-06', '長文'), text: '連絡できなくてごめん！実は色々考えてて、本当はずっと話したくて、それで…（以下長文）', me: true, read: true}]} />
        </>
      );
    }},
    // c5-07〜08：正解。隠さない・責めない・追いかけない＋特別扱いと軽い好意＋質問1つ
    {from: 'c5-07', en: 'zoom', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.4} />
          <Checks t={t} y={170} size={52} title="正解はこれ" ta={S('c5-07')} items={[
            {at: kw('c5-08', '隠さない'), text: '隠さない', ok: true},
            {at: kw('c5-08', '責めない'), text: '責めない', ok: true},
            {at: kw('c5-08', '追いかけない'), text: '追いかけない', ok: true},
            {at: kw('c5-08', '「特別扱い」'), text: '特別扱い＋軽い好意＋質問を1つ', ok: true},
          ]} />
        </>
      );
    }},
    // c5-09〜10：たとえば、こんな一言
    {from: 'c5-09', en: 'rise', ex: 'fade', cam: [1.08, 1.0], v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.5} dark={0.4} />
          <Phone t={t} x={960} y={470} s={1.0} title="トーク" msgs={[{at: S('c5-09') - 0.3, text: '最近どうしたの？', me: false}, {at: S('c5-10') + 0.2, text: 'ちょっと送りすぎてたなと思って控えてた。でも、〇〇から連絡くれてうれしかったよ。そっちは最近どう？', me: true, read: true}]} />
        </>
      );
    }},
    // c5-11：名前を入れる。質問を返す人ほど好かれる
    {from: 'c5-11', en: 'whipL', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const parts = [{w: '名前', l: '彼女の名前', col: KEY19B}, {w: '質問を返す', l: '質問を1つ返す', col: AMBER}];
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          {parts.map((p, i) => (
            <div key={i} style={{position: 'absolute', left: 560 + i * 800, top: 420, transform: 'translate(-50%,-50%)', padding: '30px 50px', borderRadius: 24, border: `3px solid ${p.col}`, fontFamily: SERIF, fontSize: 64, color: p.col, whiteSpace: 'nowrap', opacity: up(c, 'c5-11', p.w)}}>{p.l}</div>
          ))}
          <StudyTag t={t} a={kw('c5-11', 'しかも')} place="会話の研究" title="質問を返す人ほど好かれ、次のデートにも繋がる" y={640} />
        </>
      );
    }},
    // c5-12〜14：「どうしたの？」は、まだ恋の始まりではない
    {from: 'c5-12', en: 'punch', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.6} />
          <Txt x={960} y={180} size={52} col={SILVER} o={up(c, 'c5-12')}>いちばん大事な見極めポイント</Txt>
          <Notif t={t} at={S('c5-13') - 0.2} x={960} y={280} w={620} name="彼女" text="最近どうしたの？" />
          {[{w: '確かめたい', l: '「確かめたい」だけの確認'}, {w: 'キープ', l: 'キープとして様子見'}].map((p, i) => (
            <div key={i} style={{position: 'absolute', left: 620 + i * 680, top: 680, transform: 'translateX(-50%)', padding: '16px 30px', borderRadius: 18, background: 'rgba(18,22,36,0.8)', border: '2px solid rgba(216,221,232,0.3)', fontFamily: SERIFB, fontSize: 40, color: C.ink, whiteSpace: 'nowrap', opacity: up(c, 'c5-14', p.w)}}>{p.l}</div>
          ))}
        </>
      );
    }},
    // c5-15〜16：見るのは最初の1通ではなく「その後」
    {from: 'c5-15', en: 'whipR', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const x = ramp(t, kw('c5-15', 'ありません'), kw('c5-15', 'ありません') + 0.4);
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          <div style={{position: 'absolute', left: 560, top: 400, transform: 'translate(-50%,-50%)', fontFamily: SERIF, fontSize: 70, color: '#9aa3b8', whiteSpace: 'nowrap', opacity: up(c, 'c5-15')}}>最初の1通<div style={{position: 'absolute', left: -20, right: -20, top: '50%', height: 7, background: KEY19, transform: `scaleX(${x})`, transformOrigin: 'left'}} /></div>
          {svg(<path d="M860,400 L1020,400 M990,370 L1030,400 L990,430" stroke={C.goldHi} strokeWidth={8} fill="none" opacity={ramp(t, S('c5-16'), S('c5-16') + 0.4)} />)}
          <div style={{position: 'absolute', left: 1360, top: 400, transform: 'translate(-50%,-50%)', fontFamily: SERIF, fontSize: 96, color: KEY19B, whiteSpace: 'nowrap', opacity: up(c, 'c5-16', 'その後')}}>その後</div>
          <Bub t={t} at={kw('c5-16', '元気だった')} x={960} y={660} text="元気だったんだ、嫌われたわけじゃないんだ" think />
        </>
      );
    }},
    // c5-17〜19：3つのサイン
    {from: 'c5-17', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.35} />
          <Checks t={t} y={200} size={54} title="答えが出たあとに見ること" ta={S('c5-17')} items={[
            {at: S('c5-17'), text: '彼女から話が続くか', ok: true},
            {at: S('c5-18'), text: '彼女からも尋ねてくるか', ok: true},
            {at: S('c5-19'), text: '会う話に、自分から触れてくるか', ok: true},
          ]} />
        </>
      );
    }},
    // c5-20：確認か、本命として追いかけ始めたサインか
    {from: 'c5-20', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S} = c;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          <Versus t={t} a={S('c5-20')} left={{title: '単なる確認', items: [{at: S('c5-20') + 1.0, text: '疑問が解けたら終わる'}]}} right={{title: '本命のサイン', items: [{at: S('c5-20') + 2.4, text: '話が続く・会う話が出る', hot: true}]}} />
        </>
      );
    }},
    // c5-21：続くなら誘う、終わったなら自分の時間へ
    {from: 'c5-21', en: 'whipL', ex: 'fade', cam: [1.0, 1.06], v: (c) => {
      const {t, S, kw} = c;
      const b = ramp(t, kw('c5-21', '逆に'), kw('c5-21', '逆に') + 0.6);
      return (
        <>
          <Lab19 t={t} warm={0.4 - 0.2 * b} />
          {svg(
            <>
              <g opacity={1 - 0.6 * b}>
                <Fig t={t} x={420} y={FLOOR} s={1.8} color="#ffe2a8" />
                <Fig t={t} x={680} y={FLOOR} s={1.75} color={WOMAN} female dir={-1} />
              </g>
              <g opacity={0.3 + 0.7 * b}>
                <Fig t={t} x={1400} y={FLOOR} s={1.8} color="#ffe2a8" walk={b} />
              </g>
            </>,
          )}
          <Txt x={550} y={300} size={46} col={GOOD21} o={up(c, 'c5-21')}>話が続く → デートに誘う</Txt>
          <Txt x={1400} y={300} size={46} col={SILVER} o={b}>静かに終わる → 自分の時間へ</Txt>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c5-13', 'まだ恋の') - 0.1, c.E('c5-13') + 0.4, [[['「どうしたの？」は', false]], [['まだ恋の始まりではない', true]]], 2, 100, '実は、追うのをやめた後に来る女性からの「どうしたの？」は、まだ恋の始まりではありません'),
  ],
};

// ======================================================================
// パートG：結び
// ======================================================================
const G: Cfg = {
  flare: ['c9', 'c9-05', 'c9-10'],
  end: true,
  beats: [
    {from: 'c9', en: 'fade', ex: 'blur', v: (c) => <ChapterCard t={c.t} a={c.S('c9') - 0.6} label="結び" title={['「追う恋」をさせてあげられる', '男のシンプルなルール']} />},
    // c9-01〜04：3つのルール
    {from: 'c9-01', en: 'blur', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const v = t < S('c9-02') ? 0 : t < S('c9-03') ? 1 : t < S('c9-04') ? -1 : 0.6;
      return (
        <>
          <Lab19 t={t} warm={0.3} />
          {svg(<PushPull t={t} x={480} y={420} v={v * out3(ramp(t, S('c9-02'), S('c9-02') + 0.6))} s={0.8} />)}
          <Checks t={t} x={1220} y={220} size={44} items={[
            {at: S('c9-02'), text: '自発性が見えたら、軽く押す', ok: true},
            {at: S('c9-03'), text: '温度低下・曖昧さ・一区切りなら、引く', ok: true},
            {at: S('c9-04'), text: '戻ってきたら、特別扱いして温かく', ok: true},
          ]} />
        </>
      );
    }},
    // c9-05〜06：駆け引きの男ではなく、余白を空けられる男
    {from: 'c9-05', en: 'fade', ex: 'fade', cam: [1.1, 1.0], bar: true, v: (c) => {
      const {t, S} = c;
      const b = ramp(t, S('c9-06'), S('c9-06') + 0.8);
      return (
        <>
          <Lab19 t={t} warm={0.3 + 0.3 * b} dark={0.5} />
          {svg(
            <>
              <Fig t={t} x={720} y={FLOOR} s={2.1} color={b > 0.5 ? '#ffe2a8' : '#8a93a8'} />
              <Fig t={t} x={1300 - 140 * b} y={FLOOR} s={2.0} color={WOMAN} female dir={-1} walk={win(t, S('c9-06'), S('c9-06') + 2)} />
            </>,
          )}
          <Txt x={960} y={200} size={46} col="#9aa3b8" o={up(c, 'c9-05') * (1 - b)}>駆け引きで振り回す男 ではなく</Txt>
        </>
      );
    }},
    // c9-07〜08：今日からひとつだけ。会話の区切りでスマホを閉じる
    {from: 'c9-07', en: 'rise', ex: 'fade', v: (c) => {
      const {t, S, kw} = c;
      const close = out3(ramp(t, kw('c9-08', 'スマホを閉'), kw('c9-08', 'スマホを閉') + 1.0));
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.5 + 0.2 * close} />
          <Txt x={960} y={160} size={48} col={C.goldHi} o={up(c, 'c9-07')}>今日からできることを、1つだけ</Txt>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - close}}>
            <Phone t={t} x={960} y={520} s={0.85} title="トーク" msgs={[{at: S('c9-07'), text: 'じゃあ、またね', me: false}]} />
          </div>
          <Txt x={960} y={520} size={56} hot o={ramp(t, kw('c9-08', '静かな'), kw('c9-08', '静かな') + 0.6)}>その静かな時間が、本当の関係を映す</Txt>
        </>
      );
    }},
    // c9-09：コメント欄で教えて
    {from: 'c9-09', en: 'whipL', ex: 'fade', v: (c) => host(c, 'コメント欄で教えてください', [
      {at: c.kw('c9-09', '引いてみた'), text: '引いてみたら、こんな反応が来た'},
      {at: c.kw('c9-09', 'この場面'), text: 'この場面は押す？引く？迷っている'},
    ], win(c.t, c.S('c9-09'), c.E('c9-09')), 50)},
    // c9-10〜end：エンドカード
    {from: 'c9-10', en: 'fade', ex: 'fade', v: (c) => {
      const {t, S} = c;
      const p = ramp(t, S('c9-10'), S('c9-10') + 1.2);
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.5} />
          {svg(<Flasky t={t} x={960} y={FLOOR} s={0.95} id="end" amp={c.amp(t)} gesture={win(t, S('c9-11'), S('c9-12') + 2)} wave={1} />)}
          <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
            <div style={{fontFamily: SANS, fontSize: 36, color: C.goldHi, letterSpacing: 18, opacity: p}}>恋と欲の化学</div>
            <div style={{fontFamily: SERIF, fontSize: 84, letterSpacing: 8, marginTop: 18, color: C.ink, opacity: p, whiteSpace: 'nowrap'}}>恋にも欲にも、理屈がある</div>
            <div style={{display: 'flex', gap: 30, marginTop: 40, opacity: ramp(t, S('c9-11'), S('c9-11') + 0.5)}}>
              {['高評価', 'チャンネル登録'].map((s, i) => (
                <div key={s} style={{padding: '14px 34px', borderRadius: 40, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: '#1a1006', background: i === 1 ? KEY19B : C.goldHi, opacity: ramp(t, (i === 1 ? S('c9-12') : S('c9-11')) + i * 0.2, (i === 1 ? S('c9-12') : S('c9-11')) + 0.4 + i * 0.2)}}>{s}</div>
              ))}
            </div>
          </AbsoluteFill>
        </>
      );
    }},
  ],
  tel: (c) => [
    tl(c.kw('c9-06', '余白') - 0.3, c.E('c9-06') + 0.4, [[['自然に', false], ['「余白」', true]], [['を空けてあげられる男', false]]], 3, 104, '「余白」を自然に空けてあげられる男です'),
  ],
};

// ======================================================================
const Body: React.FC<Body22Props & {cfg: Cfg; part: string; t3d?: FX3[]}> = ({lines, subs: subs0, amp, duration, cfg, part, t3d}) => {
  // 同じ場面の画面の文と同じ字幕は出さない（テロップ優先・社長 2026-12-15）
  const subs = subs0.filter((x) => !(HIDE22[part] ?? []).includes(x.text));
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
  // 効果音（narration.py）と同じ位置：語の2文字目
  const kp = (id: string, w: string) => {
    const l = L(id), j = l.text.indexOf(w);
    return j < 0 ? l.start : l.start + ((l.end - l.start) * (j + 2)) / l.text.length;
  };
  const ampF = (tt: number) => {
    const i = Math.floor((tt - amp.start) * amp.fps);
    return i < 0 || i >= amp.v.length ? 0 : amp.v[i];
  };
  const c: C22 = {t, S, E, kw, kp, amp: ampF, f};
  const bs = cfg.beats;
  const wins = bs.map((b, i) => {
    const a = i === 0 ? 0 : S(b.from) - 0.45;
    const e = i + 1 < bs.length ? S(bs[i + 1].from) + 0.15 : duration + 0.1;
    return [a, e] as const;
  });
  const TEL = cfg.tel(c);
  const lb = Math.max(0, ...bs.map((b, i) => (b.bar ? win(t, wins[i][0], wins[i][1], 0.8) : 0)));
  const warm = cl(0.2 + 0.4 * lb);
  // 強調テロップが出ている間は、後ろの場面を暗く沈めて文字を重ねない（022 で追加）
  const telOn = Math.max(0, ...TEL.map((x) => win(t, x.a - 0.15, x.b + 0.1, 0.3)));
  return (
    <AbsoluteFill style={{background: '#05060b'}}>
      <AbsoluteFill style={{opacity: 1 - 0.78 * telOn, filter: telOn > 0.01 ? `blur(${6 * telOn}px)` : undefined}}>
        {bs.map((b, i) => (t >= wins[i][0] && t <= wins[i][1] ? (
          <Shot19 key={i} t={t} w={wins[i]} enter={b.en ?? 'fade'} exit={b.ex ?? 'fade'} cam={b.cam ?? [1.0, 1.04]}>{b.v(c)}</Shot19>
        ) : null))}
      </AbsoluteFill>
      {(cfg.flare ?? []).map((id, i) => <Flare key={i} t={t} at={S(id) - 0.4} y={460 + (i % 3) * 60} col={i % 2 ? TEAL : AMBER} />)}
      <FilmLook f={f} warm={warm} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(0,0,0,0.72), rgba(0,0,0,0.35))', opacity: Math.max(0, ...TEL.map((x) => win(t, x.a - 0.1, x.b + 0.1, 0.3)))}} />
      {TEL.map((x, i) => (t3d?.[i] ? <Telop3D key={i} t={t} x={x} fx={t3d[i]} /> : <Telop21 key={i} t={t} x={x} />))}
      <Letterbox k={lb} />
      <Subs t={t} subs={subs} telops={TEL.map(t19win)} quoteColor={KEY19B} />
      <AbsoluteFill style={{background: '#000', opacity: (1 - ramp(t, 0, 0.5)) * 0.9 + (cfg.end ? ramp(t, duration - 2.5, duration) : 0), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

const FX22: Record<string, FX3[]> = {A: ['fly'], B: ['flip', 'dust', 'glass'], C: ['dust', 'fly', 'flip'], D: ['fly', 'glass', 'flip', 'dust', 'fly'], E: ['glass', 'dust'], F: ['flip'], G: ['dust']};
const mk = (cfg: Cfg, part: string): React.FC<Body22Props> => (p) => {
  useFonts();
  return <Body {...p} cfg={cfg} part={part} t3d={FX22[part]} />;
};
// 2026-12-17 社長「022OKです。その方針で進めてください」：強調テロップの3D演出を全編に入れる（はんこ型の st は glass）
export const Rikutsu22A = mk(A, 'A');
export const Rikutsu22B = mk(B, 'B');
export const Rikutsu22C = mk(Cc, 'C');
export const Rikutsu22D = mk(D, 'D');
export const Rikutsu22E = mk(E4, 'E');
export const Rikutsu22F = mk(F, 'F');
export const Rikutsu22G = mk(G, 'G');
// 強調テロップだけ3D演出にした冒頭3分の試作（2026-12-17）
const mkT = (cfg: Cfg, part: string, t3d: FX3[]): React.FC<Body22Props> => (p) => {
  useFonts();
  return <Body {...p} cfg={cfg} part={part} t3d={t3d} />;
};
export const Rikutsu22AT = mkT(A, 'A', ['fly']);
export const Rikutsu22BT = mkT(B, 'B', ['flip', 'dust', 'glass']);
