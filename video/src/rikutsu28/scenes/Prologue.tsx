// 序章（0001〜0022）。見本：時刻は clock(k) の L／E／K で台本の行と言葉から引く。秒を直に書かない
import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../Chapter28';
import {C, Cam, F, Label, P, Telop28, back, clock, io, lin, mix, out3, useT} from '../core';
import {Bubble28, DinnerStage, Foot, HeadView, Person, Talk} from '../cast';
import {Icon} from '../../rikutsu29/components/core';

const {L, E, K, amp} = clock(0);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{children}</svg>;

// 0001-0002 雰囲気のいい店。時計が 19:00→21:00、皿が空になり、彼女がよく笑う
const A1: React.FC<P> = ({o}) => {
  const t = useT(o), k = lin(t, K('0002', '2時間'), K('0002', '彼女も')), laugh = lin(t, K('0002', '彼女も'), K('0002', '彼女も') + 0.5);
  const min = Math.round(120 * k / 5) * 5, hh = 19 + Math.floor(min / 60), mm = String(min % 60).padStart(2, '0');
  return <AbsoluteFill>
    <Cam t={t} a={0} b={E('0002')} from={[1.0, 0, 0]} to={[1.12, 0, 10]}>
      <DinnerStage t={t} eaten={k} wine={[0.75 - 0.6 * k, 0.75 - 0.5 * k]} man={{smile: 0.6, talk: 0.5 + 0.5 * Math.sin(t * 9) > 0.5 && laugh < 0.5 && t > L('0002') ? 0.6 : 0, nod: Math.sin(t * 2.4) * 4}} woman={{smile: 0.5 + 0.5 * laugh, blush: 0.4 * laugh, talk: laugh * (0.5 + 0.3 * Math.sin(t * 8)), lid: laugh * 0.9, nod: Math.sin(t * 5) * 6 * laugh}} />
    </Cam>
    <div style={{position: 'absolute', top: 128, width: '100%', textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 92, letterSpacing: 6, color: C.cyan, opacity: lin(t, L('0002'), L('0002') + 0.5), fontVariantNumeric: 'tabular-nums'}}>{hh}:{mm}</div>
  </AbsoluteFill>;
};

// 0003 帰りの電車。お礼のLINEが届き、彼は確信する
const A2: React.FC<P> = ({o}) => {
  const t = useT(o), m = K('0003', '「今日は'), sure = K('0003', '「これは');
  return <AbsoluteFill style={{background: '#0b1122'}}>
    <Svg>
      {[0, 1, 2].map((i) => <g key={i}><rect x={80 + i * 620} y={130} width={540} height={420} rx={26} fill="#070b18" stroke="#39435f" strokeWidth={12} />
        <clipPath id={`trw${i}`}><rect x={86 + i * 620} y={136} width={528} height={408} rx={22} /></clipPath>
        <g clipPath={`url(#trw${i})`}>{Array.from({length: 16}, (_, j) => { const x = ((j * 173 - t * 420) % 2200 + 2200) % 2200 - 120, h = 90 + (j * 71) % 220; return <g key={j}><rect x={x} y={550 - h} width={110} height={h} fill="#161f3b" />{[0, 1, 2, 3].map((q) => <rect key={q} x={x + 16 + (q % 2) * 44} y={566 - h + Math.floor(q / 2) * 44} width={26} height={20} fill="#ffcf7d" opacity={0.65} />)}</g>; })}</g></g>)}
      <rect y={600} width={1920} height={480} fill="#141a2e" /><path d="M0 96H1920" stroke="#5a6380" strokeWidth={9} />
      {[300, 620, 940, 1560].map((x) => <g key={x} transform={`rotate(${Math.sin(t * 2.2 + x) * 4} ${x} 96)`}><path d={`M${x} 96V160`} stroke="#8891a8" strokeWidth={5} /><circle cx={x} cy={186} r={26} fill="none" stroke="#cfd5e2" strokeWidth={8} /></g>)}
      <Person t={t} who="m" x={560} y={690} s={1.45} look={0.8} smile={0.3 + 0.7 * lin(t, m, m + 1)} blush={0.5 * lin(t, sure, sure + 0.5)} brow={0.6 * lin(t, m, m + 0.4)} nod={Math.sin(t * 11) * 1.5} />
      <rect y={860} width={1920} height={220} fill="#070a14" opacity={0.85} />
    </Svg>
    <Talk t={t} x={1090} y={mix(300, 150, out3(lin(t, o, o + 0.7)))} w={640} h={680} rot={3} clockText="21:52" msgs={[{at: m, rows: ['今日は本当に', 'ありがとうございました！'], time: '21:52'}, {at: K('0003', '楽しかった'), rows: ['楽しかったです！'], time: '21:52'}]} typing={[o + 0.3, m]} size={34} />
    <Bubble28 t={t} at={sure} x={210} y={150} think rows={['これはいい', '手応えだった']} size={54} tone="gold" />
  </AbsoluteFill>;
};

// 0004-0006 数日後。誘った途端に止まる→丁寧な壁→二度と来ない
const A3: React.FC<P> = ({o}) => {
  const t = useT(o), ask = K('0004', '次の食事'), stop = K('0004', '返信が'), rep = K('0005', '「すみません'), wall = K('0005', '丁寧な壁'), never = L('0006');
  const hrs = Math.round(24 * out3(lin(t, stop, E('0004') + 0.4))), day = Math.floor(lin(t, never + 0.4, E('0006') + 0.4) * 30);
  const w = out3(lin(t, wall - 0.2, wall + 0.6));
  return <AbsoluteFill>
    <Talk t={t} x={250} y={128} w={700} h={720} clockText={t < rep ? '20:15' : '20:31'} size={32} typing={[rep - 1.2, rep]} msgs={[{at: ask, rows: ['来週あたり', 'またご飯どうですか？'], me: true, read: ask + 0.7, time: '20:15'}, {at: rep, rows: ['すみません、'], time: '翌日'}, {at: K('0005', '今ちょっと'), rows: ['今ちょっと仕事が', 'バタバタしていて、'], time: '翌日'}, {at: K('0005', '落ち着いたら'), rows: ['落ち着いたら', 'また連絡しますね'], time: '翌日'}]} />
    <div style={{position: 'absolute', left: 1040, top: 210, width: 700, textAlign: 'center', opacity: io(t, stop, rep + 0.8)}}>
      <svg width={300} height={300} viewBox="-150 -150 300 300"><circle r={132} fill="rgba(14,12,20,0.6)" stroke={C.gray} strokeWidth={6} /><circle r={132} fill="none" stroke={C.rose} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - hrs / 24} transform="rotate(-90)" /><path d="M0 0V-84" stroke={C.white} strokeWidth={9} strokeLinecap="round" transform={`rotate(${hrs * 360 / 12 * 1})`} /><path d="M0 0V-108" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" transform={`rotate(${out3(lin(t, stop, E('0004') + 0.4)) * 360 * 6})`} /></svg>
      <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 120, color: C.rose, fontVariantNumeric: 'tabular-nums'}}>{hrs}<span style={{fontSize: 50, color: C.white}}> 時間</span></div>
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.gray}}>既読のまま　返信なし</div>
    </div>
    {/* 丁寧な壁：言葉のれんがが積み上がる */}
    <Svg>{Array.from({length: 20}, (_, i) => { const r = Math.floor(i / 4), k = out3(lin(t, rep + 0.9 + i * 0.16, rep + 1.3 + i * 0.16)); return <rect key={i} x={1070 + (i % 4) * 168 + (r % 2) * 40} y={720 - r * 104 - (1 - k) * 300} width={158} height={94} rx={8} fill={i % 3 ? '#5a3038' : '#6d3a42'} stroke="#2a1218" strokeWidth={5} opacity={k * (1 - 0.72 * lin(t, never, never + 0.4))} />; })}</Svg>
    <Label t={t} at={wall + 0.5} until={never + 0.2} x={1060} y={450} w={720} size={78} serif color={C.white}>丁寧な壁</Label>
    <div style={{position: 'absolute', left: 1170, top: 220, width: 460, height: 420, borderRadius: 18, background: '#f3ece0', textAlign: 'center', fontFamily: F.sans, opacity: lin(t, never, never + 0.4), transform: `rotate(${Math.sin(day * 2) * 2}deg)`, boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
      <div style={{height: 84, background: C.rose, borderRadius: '18px 18px 0 0', color: '#fff', fontWeight: 900, fontSize: 40, lineHeight: '84px'}}>あれから</div>
      <div style={{fontWeight: 900, fontSize: 190, lineHeight: 1.35, color: '#1b1420', fontVariantNumeric: 'tabular-nums'}}>{day}</div><div style={{fontWeight: 700, fontSize: 40, color: '#1b1420', marginTop: -20}}>日</div></div>
    <Label t={t} at={K('0006', '二度と')} x={1050} y={690} w={700} size={64} serif color={C.rose} from="right">二度と来ない</Label>
    <div style={{position: 'absolute', left: 250, top: 128, width: 700, height: 720, borderRadius: 46, background: 'rgba(3,5,11,0.6)', opacity: 0.8 * lin(t, never, never + 0.6) * w}} />
  </AbsoluteFill>;
};

// 0007-0008 「感じはいいけど、恋愛対象外」のファイルへ、彼の写真が静かにしまわれる
const A4: React.FC<P> = ({o}) => {
  const t = useT(o), p1 = K('0007', '誠実に'), p2 = K('0007', '嫌な空気'), f = K('0007', '「感じは'), cut = K('0007', '静かに'), no = K('0008', '魅力が');
  const d = out3(lin(t, cut, cut + 1.1)), up = out3(lin(t, L('0008'), L('0008') + 0.9));
  const py = mix(mix(330, 590, d), 330, up);
  return <AbsoluteFill>
    <Svg>
      <g opacity={lin(t, f - 0.4, f)}><path d="M560 560h220l50 60h530v230H560z" fill="#6d3a42" /></g>
      <g transform={`translate(960,${py}) rotate(${-4 + 4 * d + Math.sin(t) * 1})`}>
        <rect x={-180} y={-210} width={360} height={420} rx={14} fill="#f3ece0" /><clipPath id="ph28"><rect x={-158} y={-188} width={316} height={330} /></clipPath><rect x={-158} y={-188} width={316} height={330} fill="#25304c" />
        <g clipPath="url(#ph28)"><Person t={t} who="m" x={0} y={70} s={0.95} smile={0.6 - 0.9 * d + 0.7 * up} brow={-d + up} /></g>
        {[['誠実', p1, -92], ['嫌な空気なし', p2, 70]].map(([s, at, x]) => <g key={s as string} opacity={lin(t, at as number, (at as number) + 0.4)}><text x={x as number} y={188} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={28} fill="#2f7a45">✓ {s}</text></g>)}
      </g>
      <g opacity={lin(t, f - 0.4, f)}><path d={`M520 ${650 + 0}h880l-40 200H560z`} fill="#8c4a52" stroke="#c98a8e" strokeWidth={3} /><text x={960} y={770} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={50} fill={C.white}>感じはいいけど、恋愛対象外</text></g>
    </Svg>
    <Label t={t} at={no} y={140} x={1280} w={560} size={48} color={C.white} align="left" from="right">あなたに魅力が</Label>
    <Label t={t} at={no + 0.5} y={205} x={1280} w={620} size={54} color={C.cyan} align="left" serif from="right">足りないからではない</Label>
  </AbsoluteFill>;
};

// 0009 2つの思い込みが、彼女の頭の中のスイッチを押し下げて切る
const A5: React.FC<P> = ({o}) => {
  const t = useT(o), b2 = K('0009', '「あんなに'), th = K('0009', 'その思い込み'), off = K('0009', '恋愛スイッチ'), p = out3(lin(t, off, off + 0.5));
  const fly = (at: number) => out3(lin(t, at, at + 0.8));
  return <AbsoluteFill>
    <Svg><HeadView x={1290} y={620} s={1.75} who="w" flip>
      <circle cy={-160} r={mix(140, 100, p)} fill="#ff5a6a" opacity={0.35 * (1 - p)} style={{filter: 'blur(18px)'}} />
      <rect x={-52} y={-250} width={104} height={180} rx={20} fill="#0a0f1f" stroke={p > 0.5 ? C.gray : C.rose} strokeWidth={5} /><rect x={-34} y={mix(-234, -158, p)} width={68} height={72} rx={12} fill={p > 0.5 ? '#59607a' : C.rose} />
      <text y={-24} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={34} fill={p > 0.5 ? C.gray : C.rose}>恋愛 {p > 0.5 ? 'OFF' : 'ON'}</text>
    </HeadView></Svg>
    {[{at: L('0009'), rows: ['2人きりで来てくれたのだから、', '脈はあるはずだ'], y: 220}, {at: b2, rows: ['あんなに笑ってくれたのだから、', '好印象だったはずだ'], y: 440}].map((b, i) => {
      const g = fly(th + i * 0.25); return <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `translate(${g * 560}px,${g * (i ? -60 : 90)}px) scale(${1 - 0.45 * g})`, transformOrigin: `200px ${b.y + 90}px`, opacity: 1 - lin(t, off - 0.1, off + 0.3)}}><Bubble28 t={t} at={b.at} x={120} y={b.y} rows={b.rows} size={42} think /></div>; })}
    <Telop28 t={t} at={off + 0.3} until={E('0009') + 0.5} fx="spot" x={60} w={900} y={350} size={92} rows={[[['思い込み', true], ['が', false]], [['スイッチを切る', false]]]} />
  </AbsoluteFill>;
};

// 0010-0011 彼女の側：波風を立てないための3つの丁寧さ
const A6: React.FC<P> = ({o}) => {
  const t = useT(o), items: [string, number][] = [['丁寧に笑う', K('0011', '丁寧に')], ['話を広げる', K('0011', '話を広げ')], ['感じのいいお礼', K('0011', '解散後も')]], w = K('0011', '波風を');
  const sm = lin(t, items[0][1], items[0][1] + 0.4), tk = t > items[1][1] && t < items[2][1];
  return <AbsoluteFill>
    <Svg><defs><linearGradient id="sea28" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d5d94" /><stop offset="1" stopColor="#0a1020" /></linearGradient></defs>
      <Person t={t} who="w" x={560} y={560} s={1.7} smile={0.1 + 0.9 * sm} lid={0} talk={tk ? 0.4 + 0.4 * Math.sin(t * 11) : 0} look={0.5} nod={Math.sin(t * 2) * 4} />
      {[0, 1, 2].map((j) => { const calm = lin(t, w, w + 1.4), a = mix(34, 4, calm); let d = 'M0 1080'; for (let x = 0; x <= 1920; x += 40) d += `L${x} ${800 + j * 34 + Math.sin(x / 90 + t * (2 + j * 0.6) + j) * a}`; return <path key={j} d={d + 'V1080z'} fill="url(#sea28)" opacity={0.55} />; })}
    </Svg>
    <Foot />
    <Label t={t} at={K('0011', '大人の女性')} until={w} x={1000} y={250} w={780} size={52} align="left">社会経験を積んだ<span style={{color: C.rose}}>大人の女性</span></Label>
    <Label t={t} at={K('0011', '大人の男性')} until={w} x={1000} y={350} w={780} size={52} align="left">立場のある<span style={{color: C.cyan}}>大人の男性</span></Label>
    <Label t={t} at={w} x={1000} y={170} w={780} size={46} align="left" color={C.gray}>波風を立てないために</Label>
    {items.map(([s, at], i) => { const k = back(lin(t, at, at + 0.5)); return <div key={s} style={{position: 'absolute', left: 1000, top: 270 + i * 150, display: 'flex', alignItems: 'center', gap: 30, opacity: lin(t, at, at + 0.2), transform: `scale(${0.7 + 0.3 * k})`, transformOrigin: 'left'}}>
      <div style={{width: 110, height: 110, borderRadius: 60, background: 'rgba(255,59,85,0.15)', border: `3px solid ${C.rose}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name={['face', 'radio', 'phone'][i]} size={76} color={C.rose} draw={lin(t, at, at + 0.8)} /></div>
      <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.white}}>{s}</div></div>; })}
  </AbsoluteFill>;
};

// 0012-0013 「脈ありサイン」の投稿が流れ、1枚ずつ「礼儀」の札に裏返る
const A7: React.FC<P> = ({o}) => {
  const t = useT(o), no = K('0012', '恋愛感情'), re = K('0013', '「礼儀」'), tx = ['よく笑う', '話が続く', '目が合う', 'お礼が来る'];
  return <AbsoluteFill>
    <Label t={t} at={o + 0.2} y={140} size={46} color={C.gray}>ネットやSNSの「脈ありサイン」</Label>
    {tx.map((s, i) => { const at = o + 0.5 + i * 0.45, k = out3(lin(t, at, at + 0.6)), f = lin(t, re + i * 0.18, re + 0.45 + i * 0.18), bk = f > 0.5; return (
      <div key={s} style={{position: 'absolute', left: 170 + i * 405, top: 250 + (1 - k) * 260 + Math.sin(t * 1.2 + i) * 6, width: 365, height: 400, borderRadius: 26, opacity: k, transform: `perspective(1200px) rotateY(${bk ? (f - 1) * 180 : f * 180}deg)`, background: bk ? '#d9b36a' : '#f3ece0', color: '#1b1420', fontFamily: F.sans, textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
        {bk ? <><div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 116}}>礼儀</div><div style={{fontSize: 34, fontWeight: 700}}>{s}</div></> : <><svg width={120} height={110} viewBox="0 0 120 110"><path d="M60 104C-30 40 20 -10 60 26C100 -10 150 40 60 104z" fill={t > no ? '#b9b0a8' : C.rose} transform={`translate(${60 * (1 - (1 + 0.06 * Math.sin(t * 5 + i)))} 0) scale(${1 + 0.06 * Math.sin(t * 5 + i)})`} /></svg><div style={{fontSize: 48, fontWeight: 900}}>{s}</div><div style={{fontSize: 30, fontWeight: 700, color: t > no ? '#8a8078' : C.rose, textDecoration: t > no ? 'line-through' : undefined}}>脈あり</div></>}
      </div>); })}
    <Label t={t} at={no} until={L('0013')} y={710} size={62} serif color={C.rose}>恋愛感情の証拠ではない</Label>
    <Label t={t} at={L('0013') + 0.3} y={710} size={54} serif>大人の社会を<span style={{color: C.key}}>円滑に回す</span>ため</Label>
  </AbsoluteFill>;
};

// 0014-0017 大人の男が磨いてきた3つの気配り（店の地図・聞き上手・会計）
const A8: React.FC<P> = ({o}) => {
  const t = useT(o), at = [L('0015'), L('0016'), L('0017')], cap = ['段取り力', '聞き上手', 'スマートな会計'], all = K('0017', '「完璧な');
  const cur = t < at[1] ? 0 : t < at[2] ? 1 : 2, z = lin(t, all - 0.2, all + 0.5);
  return <AbsoluteFill>
    <Telop28 t={t} at={o + 0.3} until={at[0]} fx="slideKey" y={420} size={96} rows={[[['さらに', false], ['厄介', true], ['なこと', false]]]} />
    {[0, 1, 2].map((i) => { const k = out3(lin(t, at[i], at[i] + 0.6)), f = i === cur ? 1 : 0, w = mix(f ? 900 : 380, 540, z); const xs = [0, 1, 2].map((j) => mix(j === cur ? 900 : 380, 540, z)); const x = 110 + xs.slice(0, i).reduce((a, b) => a + b + 20, 0);
      return <div key={i} style={{position: 'absolute', left: x, top: 170 + (1 - k) * 80, width: w, height: 560, borderRadius: 24, overflow: 'hidden', background: '#101830', border: `3px solid ${f || z > 0.5 ? C.cyan : C.line}`, opacity: k * (f || z > 0.5 ? 1 : 0.55)}}>
        <svg width={w} height={440} viewBox={`${-w / 2} -220 ${w} 440`} style={{position: 'absolute', top: 0}}>
          {i === 0 && <g><g stroke="#33415f" strokeWidth={16} fill="none"><path d="M-460 -60H460M-460 110H460M-200 -230V230M160 -230V230M-460 230L460 -230" /></g><path d="M-330 110H-200V-60H160V-20" fill="none" stroke={C.cyan} strokeWidth={9} strokeDasharray={1} pathLength={1} strokeDashoffset={1 - lin(t, K('0015', '相手の好み'), K('0015', '雰囲気'))} /><g transform={`translate(160,${-20 - 14 * Math.abs(Math.sin(t * 2.5))})`} opacity={lin(t, K('0015', '雰囲気'), K('0015', '雰囲気') + 0.3)}><path d="M0 0C-46 -60 -44 -112 0 -114C44 -112 46 -60 0 0z" fill={C.rose} /><circle cy={-70} r={17} fill="#fff" /></g></g>}
          {i === 1 && <g><Person t={t} who="w" x={-130} y={90} s={0.85} look={0.8} smile={-0.4 + 0.9 * lin(t, K('0016', '気持ちよく'), K('0016', '気持ちよく') + 0.6)} talk={0.4 + 0.4 * Math.sin(t * 10)} brow={-0.7} /><Person t={t} who="m" x={140} y={90} s={0.85} look={-0.8} smile={0.6} nod={Math.max(0, Math.sin(t * 4)) * 14} /></g>}
          {i === 2 && <g><rect x={-150} y={-120} width={300} height={210} rx={14} fill="#2a1218" stroke={C.gold} strokeWidth={5} transform={`rotate(-4)`} /><rect x={-110} y={mix(-330, -80, out3(lin(t, K('0017', 'サッと'), K('0017', 'サッと') + 0.6)))} width={220} height={132} rx={14} fill={C.cyan} transform="rotate(5)" /><text y={150} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={40} fill={C.cyan} opacity={lin(t, K('0017', 'スマート'), K('0017', 'スマート') + 0.3)}>会計済み ✓</text></g>}
        </svg>
        <div style={{position: 'absolute', bottom: 26, width: '100%', textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: w > 500 ? 54 : 42, color: C.white, whiteSpace: 'nowrap'}}>{cap[i]}</div></div>; })}
    <Label t={t} at={all} y={755} size={58} serif color={C.cyan}>完璧な大人の気配り</Label>
  </AbsoluteFill>;
};

// 0018 線路の分岐：誠実さのレバーが「2回目はなし」へ切り替える
const A9: React.FC<P> = ({o}) => {
  const t = useT(o), sw = K('0018', '誠実さ'), a = K('0018', '「次も'), b = K('0018', '「2回目'), fx = K('0018', '固定'), lev = out3(lin(t, sw, sw + 0.6)), tr = lin(t, a, fx + 0.6), e = tr * tr * (3 - 2 * tr);
  const X = e < 0.45 ? mix(220, 860, e / 0.45) : mix(860, 1330, (e - 0.45) / 0.55), Y = e < 0.45 ? 560 : mix(560, 740, (e - 0.45) / 0.55);
  return <AbsoluteFill>
    <Svg>
      {[['M120 560H860C1040 560 1100 330 1400 330', C.cyan], ['M120 560H860C1040 560 1100 740 1400 740', C.rose]].map(([d, c], i) => <g key={i} opacity={i ? 1 : 1 - 0.6 * lev}><path d={d} fill="none" stroke="#3a3540" strokeWidth={56} strokeDasharray="12 26" /><path d={d} fill="none" stroke={c} strokeWidth={8} transform="translate(0,-18)" /><path d={d} fill="none" stroke={c} strokeWidth={8} transform="translate(0,18)" /></g>)}
      <g transform="translate(840,420)"><path d="M0 60L0 -40" stroke={C.gold} strokeWidth={16} strokeLinecap="round" transform={`rotate(${mix(-38, 38, lev)} 0 60)`} /><circle cy={60} r={22} fill={C.gold} /></g>
      <g transform={`translate(${X},${Y})`}><rect x={-105} y={-120} width={210} height={104} rx={18} fill="#27324d" stroke={C.white} strokeWidth={4} /><Person t={t} who="m" x={0} y={-112} s={0.6} body={false} smile={mix(0.8, -0.7, lin(t, b, b + 0.5))} /><circle cx={-60} cy={-10} r={20} fill="#6b7288" /><circle cx={60} cy={-10} r={20} fill="#6b7288" /></g>
    </Svg>
    <Label t={t} at={sw} x={610} y={270} w={460} size={56} serif color={C.gold}>誠実さ</Label>
    <Label t={t} at={a} x={1430} y={285} w={460} size={48} align="left" color={t > b ? C.gray : C.cyan}>次も会いたい相手</Label>
    <Label t={t} at={b} x={1430} y={690} w={460} size={62} align="left" serif color={C.rose}>2回目はなし</Label>
  </AbsoluteFill>;
};

// 0019-0021 3つの問い：頭の中／笑顔の仮面の下／2時間で評価は動くか
const A10: React.FC<P> = ({o}) => {
  const t = useT(o), q = K('0019', '頭の中');
  return <AbsoluteFill>
    <Svg><g transform={`translate(0,${-6 + 6 * Math.sin(t * 0.5)})`}><HeadView x={830} y={640} s={1.72} who="w" flip>
      {Array.from({length: 9}, (_, i) => { const a = i * 0.7 + t * 0.6, r = 50 + (i % 3) * 34, k = lin(t, q + i * 0.1, q + 0.5 + i * 0.1); return <text key={i} x={Math.cos(a) * r} y={-165 + Math.sin(a) * r * 0.8} textAnchor="middle" fontFamily={F.serif} fontWeight={900} fontSize={34 + (i % 3) * 20} fill={[C.rose, C.cyan, C.white][i % 3]} opacity={k}>？</text>; })}
    </HeadView></g></Svg>
    <Bubble28 t={t} at={K('0019', '「いいですよ')} x={150} y={330} rows={['いいですよ']} size={64} side="r" tone="rose" />
    <Label t={t} at={q} x={1340} y={300} w={520} size={54} serif align="left" from="right">頭の中で<br /><span style={{color: C.key}}>何が起きている？</span></Label>
  </AbsoluteFill>;
};
const A11: React.FC<P> = ({o}) => {
  const t = useT(o), m = out3(lin(t, K('0020', '本当の好意'), K('0020', '本当の好意') + 0.9)), gx = 960 + Math.sin(t * 1.1) * 210;
  return <AbsoluteFill><Svg>
    <Person t={t} who="w" x={960} y={620} s={1.75} smile={-0.05} brow={0.2} look={-0.2} />
    <g transform={`translate(${m * 430},${m * 60}) rotate(${m * 24} 960 500)`}><circle cx={966} cy={500} r={138} fill="#f3e3d2" stroke={C.gold} strokeWidth={8} /><path d="M898 484q24-28 48 0M986 484q24-28 48 0M920 540Q966 596 1012 540" fill="none" stroke="#2a1a18" strokeWidth={10} strokeLinecap="round" /><text x={966} y={436} textAnchor="middle" fontFamily={F.serif} fontWeight={900} fontSize={44} fill="#a77b3c">礼儀</text></g>
    <g transform={`translate(${gx},${520 + Math.cos(t * 0.9) * 60})`} opacity={m}><circle r={104} fill="rgba(255,217,138,0.12)" stroke={C.cyan} strokeWidth={14} /><path d="M74 74L170 170" stroke={C.cyan} strokeWidth={26} strokeLinecap="round" /></g>
  </Svg><Foot /><Label t={t} at={o + 0.3} x={110} y={250} w={560} size={58} serif align="left" from="left">笑顔や礼儀の<br /><span style={{color: C.rose}}>その下</span></Label>
    <Label t={t} at={K('0020', 'どこを')} x={110} y={490} w={560} size={50} align="left" from="left" color={C.cyan}>どこを見ればいい？</Label></AbsoluteFill>;
};
const A12: React.FC<P> = ({o}) => {
  const t = useT(o), y = K('0021', '「様子見'), h = K('0021', '食事の2時間'), f = K('0021', '「次も'), v = mix(0.18, 0.88, out3(lin(t, h, f + 1.2))), ang = -90 + 180 * v;
  return <AbsoluteFill><Svg>
    <g transform="translate(960,700)"><path d="M-430 0A430 430 0 0 1 430 0" fill="none" stroke="#262d45" strokeWidth={70} /><path d="M-430 0A430 430 0 0 1 430 0" fill="none" stroke={C.key} strokeWidth={70} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} />
      {Array.from({length: 13}, (_, i) => <path key={i} d="M0 -372V-350" stroke={C.gray} strokeWidth={5} transform={`rotate(${-90 + i * 15})`} />)}
      <path d="M-12 0L0 -330L12 0z" fill={C.white} transform={`rotate(${ang + Math.sin(t * 6) * 1.2})`} /><circle r={30} fill={C.white} /></g>
  </Svg>
    <Label t={t} at={y} x={110} y={690} w={470} size={46} color={t > f ? C.gray : C.white}>1回きりの相手<br /><span style={{fontSize: 36, color: C.gray}}>様子見</span></Label>
    <Label t={t} at={f} x={1360} y={690} w={470} size={54} serif color={C.key}>次も会いたい異性</Label>
    <Label t={t} at={h} y={760} size={80} color={C.cyan}>2時間</Label></AbsoluteFill>;
};
// 0022 今日の設計図が線で描かれていく
const A13: React.FC<P> = ({o}) => {
  const t = useT(o), a = K('0022', '男女の脳'), b = K('0022', '2人きり'), c = K('0022', '具体的な設計'), x = lin(t, K('0022', 'ではなく') - 0.3, K('0022', 'ではなく') + 0.3);
  const L0 = L('0022');
  const st = (s: number, d: number) => ({fill: 'none', stroke: C.cyan, strokeWidth: 4, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - lin(t, s, s + d)});
  return <AbsoluteFill style={{background: 'linear-gradient(#0d1a3a,#0a1228)'}}><Svg>
    {Array.from({length: 32}, (_, i) => <path key={i} d={`M${i * 60} 0V1080M0 ${i * 60}H1920`} stroke="rgba(143,176,232,0.09)" strokeWidth={2} />)}
    <circle cx={960} cy={500} r={150} {...st(L0 + 0.4, 2)} /><circle cx={960} cy={500} r={98} {...st(b, 1.4)} stroke={C.rose} />
    <path d="M620 420q90-60 130 40v170h-130z M1300 420q-90-60-130 40v170h130z" {...st(a, 1.6)} /><circle cx={668} cy={340} r={56} {...st(a, 1.2)} /><circle cx={1252} cy={340} r={56} {...st(a + 0.3, 1.2)} />
    <path d="M480 720H1440M480 700v40M1440 700v40M760 250V200H1160V250" {...st(c, 1.4)} stroke={C.key} />
    {['余韻', '意外性', '小さな投資', 'ひと言'].map((_, i) => <g key={i} opacity={lin(t, c + 0.3 + i * 0.35, c + 0.7 + i * 0.35)}><circle cx={600 + i * 240} cy={720} r={34} fill="#0a1228" stroke={C.key} strokeWidth={5} /><text x={600 + i * 240} y={734} textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={38} fill={C.white}>{i + 1}</text></g>)}
  </Svg>
    <div style={{position: 'absolute', left: 0, width: '100%', top: 130, textAlign: 'center', opacity: 1 - lin(t, a - 0.2, a + 0.2)}}><span style={{position: 'relative', fontFamily: F.sans, fontWeight: 700, fontSize: 56, color: C.gray}}>感情論　小手先のテクニック<span style={{position: 'absolute', left: 0, top: '50%', height: 7, width: `${x * 100}%`, background: C.rose}} /></span></div>
    <Label t={t} at={a} until={c} y={130} size={54}>男女の脳の仕組み × リアルな関係力学</Label>
    <Label t={t} at={c} y={100} size={68} serif color={C.key}>具体的な設計</Label></AbsoluteFill>;
};

void amp;
export const SCENES: Scene[] = [
  {from: '0001', comp: A1}, {from: '0003', comp: A2}, {from: '0004', comp: A3, in: 'slide'}, {from: '0007', comp: A4}, {from: '0009', comp: A5}, {from: '0010', comp: A6},
  {from: '0012', comp: A7, in: 'wipe'}, {from: '0014', comp: A8}, {from: '0018', comp: A9, in: 'slide'}, {from: '0019', comp: A10}, {from: '0020', comp: A11}, {from: '0021', comp: A12, in: 'wipe'}, {from: '0022', comp: A13},
];
