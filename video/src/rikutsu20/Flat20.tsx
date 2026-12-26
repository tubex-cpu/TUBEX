// 恋と欲の化学 rikutsu-020「本当に相性のいい男女に起きること」（2026-12-19 社長「この映像は過去の映像スタイルに一回戻して」）。
// 022 の編集スタイル（019・021・022 の 2D 部品：研究室の背景・棒人間・吹き出し・スマホ・比較の板・強調テロップの3D演出）で組む。
// 場面は episodes/rikutsu-020-compatibility/video/flat/ch?.py が書き出す JSON。時刻は 'id' か 'id:語'（その語を読む瞬間）。
// 絵と文字は y≦880（字幕の帯と重ねない）。数字は台本にあるものだけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3, useFonts, Subs, Line, Sub, Fig, MAN, WOMAN} from '../rikutsu10/Kit10';
import {Shot19, AMBER, TEAL, KEY19, KEY19B, SILVER, win, Letterbox, FilmLook, Flare, Flasky, t19win} from '../rikutsu19/Kit19';
import {FLOOR, Lab19, Txt, ChapterCard, HostBoard, StudyTag, Bub, Phone, Versus} from '../rikutsu19/Scenes19';
import {Tel20} from './Tel20';
import {Office, Izakaya, Stamp, Folder, Mark, T21, GOOD21, RED21} from '../rikutsu21/Kit21';
import {Rhythm, Checks, Glow, PINK22} from '../rikutsu22/Kit22';

export type Body20Props = {duration: number; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
type A = Record<string, any>;
export type FBeat = {from: string; k: string; en?: Enter; ex?: Exit; cam?: [number, number]; args?: A};
export type FTel = {at: string; to?: string; rows: [string, boolean][][]; size?: number};
export type FlatDef = {beats: FBeat[]; tels: FTel[]; flare?: string[]; end?: boolean};
type Cx = {t: number; at: (s: string) => number; end: (id: string) => number; amp: (t: number) => number; a: number; b: number; from: string; no: number};

const svg = (children: React.ReactNode, o = 1) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>{children}</svg>;
const q = (c: Cx, s?: string, d = 0.5) => (s ? out3(ramp(c.t, c.at(s), c.at(s) + d)) : out3(ramp(c.t, c.a + 0.3, c.a + 0.3 + d)));
const BG: React.FC<{c: Cx; bg?: string; warm?: number; dark?: number; glow?: string; gx?: string}> = ({c, bg, warm = 0.25, dark = 0.5, glow, gx}) => (
  <>
    {bg === 'izakaya' ? <Izakaya t={c.t} dim={0.25} /> : bg === 'office' ? <Office t={c.t} dim={0.2} /> : <Lab19 t={c.t} warm={warm} dark={dark} seed={c.from.length * 7} />}
    {glow && <Glow col={glow} x={gx} />}
  </>
);
const Cap: React.FC<{c: Cx; cap?: {s: string; at?: string; hot?: boolean; size?: number; y?: number; col?: string}}> = ({c, cap}) =>
  cap ? <Txt x={960} y={cap.y ?? 170} size={cap.size ?? 56} hot={cap.hot} col={cap.col ?? (cap.hot ? undefined : SILVER)} o={q(c, cap.at, 0.6)}>{cap.s}</Txt> : null;

/** 会話の吹き出し：M＝男（左）、W＝女（右）、R＝別の男（右奥） */
const Says: React.FC<{c: Cx; says?: A[]; xM: number; xW: number; xR?: number}> = ({c, says = [], xM, xW, xR = 1560}) => (
  <>
    {says.map((s, i) => {
      const at = c.at(s.at);
      const same = says.slice(i + 1).find((x) => (x.who ?? 'M') === (s.who ?? 'M'));
      const to = s.to ? c.at(s.to) : same ? c.at(same.at) : 1e9;
      const x = s.who === 'W' ? xW : s.who === 'R' ? xR : xM;
      // 残す吹き出し（stay）は、あとから出た同じ人の吹き出しの分だけ上へずらす（新しいものが下）
      const row = s.stay ? says.slice(i + 1).filter((x) => (x.who ?? 'M') === (s.who ?? 'M') && x.stay && c.t >= c.at(x.at)).length : 0;
      return <Bub key={i} t={c.t} at={at} to={s.stay ? 1e9 : to} x={x} y={(s.y ?? (s.think ? 300 : 380)) - row * 100} text={s.s} think={s.think} gold={s.gold} size={s.size ?? 44} />;
    })}
  </>
);

const Scene: React.FC<{c: Cx; k: string; A: A}> = ({c, k, A}) => {
  const {t} = c;
  switch (k) {
    case 'chap':
      return <ChapterCard t={t} a={c.a + 0.2} label={A.label} title={A.title} />;
    case 'title': {
      const a = c.a + 0.3;
      const p = ramp(t, a + 0.1, a + 1.2);
      const rows: [string, boolean][] = A.rows;
      return (
        <>
          <Lab19 t={t} warm={0.45} dark={0.6} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(80,20,40,0.35), rgba(0,0,0,0.75))'}} />
          {svg(<Flasky t={t} x={170} y={FLOOR} s={0.8} id="ti" amp={0} wave={0} o={ramp(t, a + 1.2, a + 2)} />)}
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 18, opacity: ramp(t, a + 1.0, a + 1.8), marginBottom: 30}}>恋と欲の化学</div>
            {rows.map(([s, hot], i) => (
              <div key={i} style={{fontFamily: SERIF, fontSize: hot ? Math.min(128, Math.floor(1600 / s.length)) : Math.min(76, Math.floor(1500 / s.length)), letterSpacing: 10, lineHeight: 1.25, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`,
                ...(hot ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: C.ink}), filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.8))'}}>{s}</div>
            ))}
            <div style={{marginTop: 26, height: 3, width: 900 * out3(p), background: `linear-gradient(90deg, rgba(0,0,0,0), ${C.goldHi}, rgba(0,0,0,0))`}} />
          </AbsoluteFill>
        </>
      );
    }
    case 'pair': {
      // 男と女が向き合う（bg：lab／izakaya／office）。rival＝右奥に別の男、grey＝男が灰色にしおれる、turn＝女が別の男へ向く
      const gap = A.gap ?? 560;
      const xM = 960 - gap / 2, xW = 960 + gap / 2;
      const grey = A.grey ? ramp(t, c.at(A.grey), c.at(A.grey) + 0.8) : 0;
      const turn = A.turn ? ramp(t, c.at(A.turn), c.at(A.turn) + 0.6) : 0;
      const glowW = A.glowW ? ramp(t, c.at(A.glowW), c.at(A.glowW) + 0.8) : 0;
      const xR = A.rival ? 1640 : 0;
      return (
        <>
          <BG c={c} bg={A.bg} warm={A.warm} glow={A.glow} gx={A.gx} />
          {glowW > 0 && <Glow col="rgba(255,120,170,0.3)" x={`${(xW / 1920) * 100}%`} y="60%" o={glowW} />}
          {svg(
            <>
              {A.man !== false && <Fig t={t} x={xM} y={FLOOR} s={2.1} color={grey > 0.5 ? '#6d7387' : A.manCol ?? MAN} droop={grey * 1.4 + (A.droop ?? 0)} />}
              {A.woman !== false && <Fig t={t} x={xW} y={FLOOR} s={2.0} color={WOMAN} female dir={turn > 0.5 ? 1 : -1} ph={1.3} />}
              {A.rival && <Fig t={t} x={xR} y={FLOOR} s={2.1} color={A.rivalCol ?? '#ffe2a8'} dir={-1} ph={2.1} o={A.rivalAt ? ramp(t, c.at(A.rivalAt), c.at(A.rivalAt) + 0.5) : 1} />}
            </>,
          )}
          {(A.marks ?? []).map((m: A, i: number) => <Mark key={i} t={t} at={c.at(m.at)} x={m.who === 'W' ? xW : m.who === 'R' ? xR : xM} y={m.y ?? 520} good={m.good} />)}
          <Says c={c} says={A.says} xM={xM} xW={xW} xR={xR || 1560} />
          <Cap c={c} cap={A.cap} />
          {A.stamp && <Stamp t={t} at={c.at(A.stamp.at)} x={A.stamp.x ?? 960} y={A.stamp.y ?? 470} text={A.stamp.s} size={A.stamp.size ?? 88} rot={-8} />}
        </>
      );
    }
    case 'solo': {
      // 1人（M か W）と大きめの思考の吹き出し
      const x = A.x ?? 960;
      return (
        <>
          <BG c={c} bg={A.bg} warm={A.warm ?? 0.2} dark={0.6} glow={A.glow} gx={A.gx} />
          {svg(<Fig t={t} x={x} y={FLOOR} s={2.3} color={A.who === 'W' ? WOMAN : A.col ?? MAN} female={A.who === 'W'} droop={A.droop ?? 0} dir={A.dir ?? 1} />)}
          <Says c={c} says={(A.says ?? []).map((s: A) => ({...s, who: 'M', y: s.y ?? 330}))} xM={A.bx ?? x} xW={x} />
          <Cap c={c} cap={A.cap} />
        </>
      );
    }
    case 'word': {
      // 暗い画面に大きな言葉（行ごとに at で出る）
      const rows: A[] = A.rows;
      const n = rows.length;
      return (
        <>
          <AbsoluteFill style={{background: '#030409'}} />
          {A.glow && <Glow col={A.glow} />}
          {/* 強調の言葉は Tel20：動画全体の通し番号 c.no で演出と置き方を変える（026 とも動画内でも重ならない） */}
          <Tel20 t={t} no={c.no} b={c.b - 0.2} rows={rows.map((r) => ({parts: [[r.s, !!r.hot]] as [string, boolean][], at: r.at ? c.at(r.at) : c.a + 0.3, size: r.size ?? Math.min(100, Math.floor(1600 / r.s.length))}))} />
        </>
      );
    }
    case 'host': {
      // 案内役のフラスコと黒板（items を順に出す。strike で取り消し線）
      const items = (A.items as A[]).map((x) => ({at: c.at(x.at), text: x.s, hot: x.hot, strike: x.strike ? c.at(x.strike) : undefined, sub: x.sub}));
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <HostBoard t={t} amp={c.amp(t)} title={A.title} items={items} gesture={A.gesture ?? 0} size={A.size ?? 58} />
        </>
      );
    }
    case 'study': {
      // 研究の札＋（任意で）棒グラフ・数字。数字は台本にあるものだけ
      const g = A.at ? ramp(t, c.at(A.at), c.at(A.at) + 1.4) : ramp(t, c.a + 0.6, c.a + 2.0);
      const bars: A[] = A.bars ?? [];
      return (
        <>
          <Lab19 t={t} warm={0.15} />
          <StudyTag t={t} a={c.a + 0.3} place={A.place} title={A.title} />
          {bars.length > 0 && svg(
            <>
              <line x1={480} y1={780} x2={1440} y2={780} stroke="rgba(216,221,232,0.35)" strokeWidth={3} />
              {bars.map((b, i) => {
                const w = 260, x = 960 + (i - (bars.length - 1) / 2) * 400;
                const h = 420 * b.v * out3(g);
                return (
                  <g key={i}>
                    <rect x={x - w / 2} y={780 - h} width={w} height={h} rx={10} fill={b.col ?? AMBER} opacity={0.9} />
                    <text x={x} y={830} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={40} fill={C.ink}>{b.s}</text>
                  </g>
                );
              })}
            </>,
          )}
          {A.big && <Txt x={960} y={A.big.y ?? 470} size={A.big.size ?? 110} hot o={q(c, A.big.at, 0.6)}>{A.big.s}</Txt>}
          {A.figs && svg(<>{Array.from({length: A.figs}, (_, i) => <Fig key={i} t={t} x={420 + i * (1080 / Math.max(1, A.figs - 1))} y={FLOOR} s={1.3} color={i % 2 ? WOMAN : MAN} female={i % 2 === 1} ph={i} o={ramp(t, c.a + 0.5 + i * 0.08, c.a + 0.9 + i * 0.08)} />)}</>)}
          <Cap c={c} cap={A.cap && {y: 720, ...A.cap}} />
        </>
      );
    }
    case 'phone': {
      // スマホのトーク画面（1台または2台）。me＝自分（右・金色）
      const ph: A[] = A.phones ?? [{title: A.title, msgs: A.msgs}];
      return (
        <>
          <Lab19 t={t} warm={0.2} dark={0.6} />
          <Glow col="rgba(120,170,255,0.18)" />
          {ph.map((p, i) => <Phone key={i} t={t} x={ph.length > 1 ? 560 + i * 800 : A.x ?? 1200} y={470} s={0.95} title={p.title} msgs={(p.msgs as A[]).map((m) => ({at: c.at(m.at), text: m.s, me: m.me, read: m.read}))} />)}
          {ph.length === 1 && svg(<Fig t={t} x={520} y={FLOOR} s={2.1} color={A.who === 'W' ? WOMAN : MAN} female={A.who === 'W'} droop={A.droop ?? 0} />)}
          {(A.tags ?? []).map((g: A, i: number) => <Txt key={i} x={g.x} y={g.y ?? 120} size={g.size ?? 44} col={g.col ?? C.goldHi} o={q(c, g.at, 0.4)}>{g.s}</Txt>)}
          {ph.length === 1 && <Says c={c} says={(A.says ?? []).map((s: A) => ({...s, who: 'M'}))} xM={520} xW={0} />}
        </>
      );
    }
    case 'versus': {
      const L: A = A.L, R: A = A.R;
      const it = (xs: A[]) => xs.map((x) => ({at: c.at(x.at), text: x.s, hot: x.hot, strike: x.strike ? c.at(x.strike) : undefined}));
      return (
        <>
          <Lab19 t={t} warm={0.2} />
          <Versus t={t} a={c.a + 0.3} left={{title: L.title, items: it(L.items)}} right={{title: R.title, items: it(R.items)}} />
        </>
      );
    }
    case 'checks': {
      return (
        <>
          <Lab19 t={t} warm={0.25} dark={0.55} />
          <Glow col="rgba(255,170,60,0.15)" />
          <Checks t={t} title={A.title} ta={c.a + 0.3} x={960} y={A.y ?? 200} size={A.size ?? 50} items={(A.items as A[]).map((x) => ({at: c.at(x.at), text: x.s, ok: x.ok}))} />
        </>
      );
    }
    case 'head': {
      // 「正体1」「判定基準2」「場面3」などの見出しカード
      const p = q(c, undefined, 0.6);
      return (
        <>
          <Lab19 t={t} warm={0.25} dark={0.55} />
          <Glow col={A.cool ? 'rgba(110,170,255,0.18)' : 'rgba(255,170,60,0.18)'} />
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: SANS, fontSize: 48, color: A.cool ? TEAL : AMBER, letterSpacing: 16, opacity: p}}>{A.tag}</div>
            {(A.text as string[]).map((s, i) => <div key={i} style={{fontFamily: SERIF, fontSize: Math.min(76, Math.floor(1560 / Math.max(...A.text.map((x: string) => x.length)))), color: C.ink, letterSpacing: 4, marginTop: i ? 10 : 30, whiteSpace: 'nowrap', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>{s}</div>)}
          </AbsoluteFill>
        </>
      );
    }
    case 'rhythm': {
      // 返事のテンポ：点が右から左へ流れる。gap＝その語で「間」の穴が空く、random＝リズムがバラバラ
      const rows: A[] = A.rows;
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.6} />
          {rows.map((r, i) => <Rhythm key={i} t={t} a={c.a} y={rows.length > 1 ? 420 + i * 260 : 520} gapAt={r.gap ? c.at(r.gap) : undefined} random={r.random} label={r.label} col={r.col === 'pink' ? PINK22 : r.col === 'amber' ? AMBER : TEAL} o={q(c, r.at, 0.5)} />)}
          <Cap c={c} cap={A.cap} />
        </>
      );
    }
    case 'folder': {
      return (
        <>
          <Lab19 t={t} warm={0.1} dark={0.6} />
          <Folder t={t} at={c.at(A.at)} x={1100} y={560} label={A.label ?? '恋愛対象外'} card={A.card ?? 'あなた'} />
          {svg(<Fig t={t} x={420} y={FLOOR} s={2.1} color={WOMAN} female ph={1.3} />)}
          <Cap c={c} cap={A.cap} />
        </>
      );
    }
    case 'crowd': {
      // 灰色の男たちと、1人だけ光る男（hi）
      const n = 11;
      const hiQ = A.hi ? ramp(t, c.at(A.hi), c.at(A.hi) + 0.8) : 0;
      return (
        <>
          <Lab19 t={t} warm={0.15} dark={0.6} />
          {hiQ > 0 && <Glow col="rgba(255,190,90,0.28)" o={hiQ} />}
          {svg(<>{Array.from({length: n}, (_, i) => {
            const hero = i === 5;
            return <Fig key={i} t={t} x={260 + i * 140} y={FLOOR - (i % 2) * 30} s={1.5} color={hero && hiQ > 0.3 ? '#ffe2a8' : A.women ? WOMAN : '#7b8296'} female={A.women} ph={i * 0.7} o={hero ? 1 : 1 - 0.5 * hiQ} />;
          })}</>)}
          <Cap c={c} cap={A.cap} />
          {A.stamp && <Stamp t={t} at={c.at(A.stamp.at)} x={960} y={470} text={A.stamp.s} size={A.stamp.size ?? 88} rot={-8} />}
        </>
      );
    }
    case 'end': {
      const a = c.a;
      const p = ramp(t, a + 0.2, a + 1.0);
      const s1 = c.at(A.like), s2 = c.at(A.sub);
      return (
        <>
          <Lab19 t={t} warm={0.4} dark={0.5} />
          {svg(<Flasky t={t} x={960} y={FLOOR} s={0.95} id="end" amp={c.amp(t)} gesture={win(t, s1, s2 + 2)} wave={1} />)}
          <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
            <div style={{fontFamily: SANS, fontSize: 36, color: C.goldHi, letterSpacing: 18, opacity: p}}>恋と欲の化学</div>
            <div style={{fontFamily: SERIF, fontSize: 84, letterSpacing: 8, marginTop: 18, color: C.ink, opacity: p, whiteSpace: 'nowrap'}}>恋にも欲にも、理屈がある</div>
            <div style={{display: 'flex', gap: 30, marginTop: 40}}>
              {['高評価', 'チャンネル登録'].map((s, i) => (
                <div key={s} style={{padding: '14px 34px', borderRadius: 40, fontFamily: SANS, fontSize: 34, letterSpacing: 4, color: '#1a1006', background: i === 1 ? KEY19B : C.goldHi, opacity: ramp(t, i ? s2 : s1, (i ? s2 : s1) + 0.4)}}>{s}</div>
              ))}
            </div>
          </AbsoluteFill>
        </>
      );
    }
  }
  return null;
};

const ENTERS: Enter[] = ['whipR', 'zoom', 'blur', 'rise', 'whipL', 'iris', 'drop', 'flip', 'fade', 'punch'];
const FXS19 = ['etch', 'flare', 'rack', 'bond', 'shutter', 'cine'] as const;

export const Flat20: React.FC<Body20Props & {def: FlatDef; no0?: number}> = ({lines, subs, amp, duration, def, no0 = 0}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const idx = useMemo(() => new Map(lines.map((l) => [l.id, l])), [lines]);
  const L = (id: string) => { const l = idx.get(id); if (!l) throw new Error(`line ${id} not found`); return l; };
  const at = (spec: string) => {
    const [id, w] = spec.split(':');
    const l = L(id);
    if (!w) return l.start;
    const j = l.text.indexOf(w);
    if (j < 0) throw new Error(`${id}: ${w}`);
    return l.start + ((l.end - l.start) * j) / l.text.length;
  };
  const end = (id: string) => L(id).end;
  const ampF = (tt: number) => { const i = Math.floor((tt - amp.start) * amp.fps); return i < 0 || i >= amp.v.length ? 0 : amp.v[i]; };
  const bs = def.beats;
  const wins = useMemo(() => bs.map((b, i) => {
    const a = i === 0 ? 0 : at(b.from) - 0.45;
    const e = i + 1 < bs.length ? at(bs[i + 1].from) + 0.15 : duration + 0.1;
    return [a, e] as const;
  }), [bs]);
  const nWord = bs.filter((x) => x.k === 'word').length;
  const TEL = useMemo(() => def.tels.map((x, i) => {
    const a = at(x.at) - 0.1;
    const b = x.to ? (x.to.includes(':') ? at(x.to) : end(x.to) + 0.4) : a + 3.0;
    const text = x.rows.map((r) => r.map((p) => p[0]).join('')).join('');
    const longest = Math.max(...x.rows.map((r) => r.map((p) => p[0]).join('').length));
    const tx: T21 = {a, b, rows: x.rows, fx: FXS19[i % FXS19.length], size: x.size ?? Math.min(110, Math.floor(1500 / longest)), text};
    return {x: tx};
  }), [def.tels]);
  const telOn = Math.max(0, ...TEL.map((x) => win(t, x.x.a - 0.15, x.x.b + 0.1, 0.3)));
  return (
    <AbsoluteFill style={{background: '#05060b'}}>
      <AbsoluteFill style={{opacity: 1 - 0.78 * telOn, filter: telOn > 0.01 ? `blur(${6 * telOn}px)` : undefined}}>
        {bs.map((b, i) => {
          if (!(t >= wins[i][0] && t <= wins[i][1])) return null;
          const c: Cx = {t, at, end, amp: ampF, a: Math.max(0, wins[i][0] + 0.45 * (i > 0 ? 1 : 0)), b: wins[i][1], from: b.from, no: no0 + bs.slice(0, i).filter((x) => x.k === 'word').length};
          const en = b.en ?? (b.k === 'chap' || b.k === 'title' ? 'fade' : ENTERS[i % ENTERS.length]);
          return <Shot19 key={i} t={t} w={wins[i]} enter={en} exit={b.ex ?? 'fade'} cam={b.cam ?? (i % 3 === 0 ? [1.0, 1.06] : i % 3 === 1 ? [1.06, 1.0] : [1.02, 1.05])}><Scene c={c} k={b.k} A={b.args ?? {}} /></Shot19>;
        })}
      </AbsoluteFill>
      {(def.flare ?? []).map((id, i) => <Flare key={i} t={t} at={at(id) - 0.4} y={460 + (i % 3) * 60} col={i % 2 ? TEAL : AMBER} />)}
      <FilmLook f={f} warm={0.25} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(0,0,0,0.72), rgba(0,0,0,0.35))', opacity: telOn}} />
      {TEL.map((x, i) => <Tel20 key={i} t={t} no={no0 + nWord + i} b={x.x.b} panel rows={x.x.rows.map((r, j) => ({parts: r, at: x.x.a + j * 0.3, size: x.x.size ?? 96}))} />)}
      <Letterbox k={0} />
      <Subs t={t} subs={subs} telops={[]} quoteColor={KEY19B} />
      <AbsoluteFill style={{background: '#000', opacity: (1 - ramp(t, 0, 0.5)) * 0.9 + (def.end ? ramp(t, duration - 2.5, duration) : 0), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
export {GOOD21, RED21};
