// 全チャンネル共通の画面ルール（社長指示 2026-11-30、docs/動画演出ルール.md）
// ① 字幕：ナレーションを1行ずつ下に表示（2行は禁止）
// ② 強調テロップ：要所で画面中央に大きく（要の語は赤）
// ③ 実素材・AI生成素材：全面の画像＋ゆっくりズーム。AI生成は「〇〇のイメージ（AI）」と小さく明記
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useVideoConfig} from 'remotion';

// 文字の黒枠は使わない（社長指示 2026-11-30）。読みやすさは柔らかい影だけで出す
const soft = '0 3px 14px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.55)';
const serif = '"Noto Serif JP", serif';
const units = (s: string) => Array.from(s).reduce((n, ch) => n + (ch.charCodeAt(0) < 0x2e80 ? 0.58 : 1), 0);

// ナレーションを字幕の1行（最大 max 字）に分ける。句点で区切り、長ければ読点でまとめ直す
export const splitSubtitles = (text: string, max = 22): string[] => {
  const sentences = text.split(/(?<=[。！？!?])/).map((s) => s.trim()).filter(Boolean);
  const out: string[] = [];
  for (const s of sentences) {
    const body = s.replace(/[。]$/, '');
    if (units(body) <= max) {
      out.push(body);
      continue;
    }
    const parts = body.split(/(?<=[、,])/);
    let cur = '';
    for (const p of parts) {
      if (units(cur + p) <= max) cur += p;
      else {
        if (cur) out.push(cur.replace(/、$/, ''));
        let rest = p;
        while (units(rest) > max) {
          out.push(rest.slice(0, max));
          rest = rest.slice(max);
        }
        cur = rest;
      }
    }
    if (cur) out.push(cur.replace(/、$/, ''));
  }
  return out;
};

export const Subtitles: React.FC<{narration: string; t: number; start: number; voice: number}> = ({narration, t, start, voice}) => {
  const lines = splitSubtitles(narration);
  const total = lines.reduce((n, l) => n + Math.max(1, units(l)), 0);
  const local = t - start;
  if (local < 0 || local > voice + 8) return null;
  let acc = 0;
  let idx = lines.length - 1;
  for (let i = 0; i < lines.length; i++) {
    acc += (Math.max(1, units(lines[i])) / total) * voice;
    if (local < acc) {
      idx = i;
      break;
    }
  }
  const line = lines[idx] ?? '';
  const fs = Math.min(60, Math.floor(1500 / Math.max(1, units(line))));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 36, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div style={{fontSize: fs, fontWeight: 900, color: '#fff', whiteSpace: 'nowrap', textShadow: soft, letterSpacing: 1}}>{line}</div>
    </div>
  );
};

// *語* を強調色で
const Rich: React.FC<{text: string; color?: string}> = ({text, color = '#ff4a2e'}) => (
  <>
    {text.split(/(\*[^*]+\*)/).map((part, i) =>
      part.startsWith('*') && part.endsWith('*') ? (
        <span key={i} style={{color, fontSize: '1.1em'}}>{part.slice(1, -1)}</span>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

export type PunchStyle = 'band' | 'plate' | 'question' | 'stamp' | 'type' | 'versus' | 'number';
export type PunchItem = {text: string; at?: number; dur?: number; style?: PunchStyle; sub?: string};

const plainOf = (s: string) => s.replace(/\*/g, '');
const autoStyle = (it: PunchItem, idx: number): PunchStyle => {
  if (it.style) return it.style;
  if (it.text.includes('｜')) return 'versus';
  if (/[？?]$/.test(plainOf(it.text).trim())) return 'question';
  if (/\d/.test(it.text)) return 'number';
  return (['band', 'stamp', 'type', 'plate'] as PunchStyle[])[idx % 4];
};

const Dim: React.FC<{o: number}> = ({o}) => <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, rgba(6,8,16,${0.72 * o}), rgba(6,8,16,${0.9 * o}))`}} />;

const OnePunch: React.FC<{it: PunchItem; style: PunchStyle; local: number; len: number}> = ({it, style, local, len}) => {
  const {fps} = useVideoConfig();
  const pop = spring({frame: local, fps, config: {damping: 10, mass: 0.7}});
  const out = interpolate(local, [len - 8, len], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const lines = it.text.split('\n').slice(0, 2);
  const longest = Math.max(...lines.map((l) => units(plainOf(l))));
  const fit = (max: number, w: number) => Math.min(max, Math.floor(w / Math.max(1, longest * 1.05)));
  const Lines: React.FC<{color?: string; emph?: string; fs: number; font?: string}> = ({color = '#fff', emph, fs, font}) => (
    <div style={{textAlign: 'center', fontWeight: 900, fontSize: fs, lineHeight: 1.2, color, fontFamily: font, textShadow: soft, whiteSpace: 'nowrap'}}>
      {lines.map((l, k) => (
        <div key={k}>
          <Rich text={l} color={emph} />
        </div>
      ))}
    </div>
  );
  const center = {display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'} as const;

  if (style === 'plate') {
    const fs = fit(130, 1300);
    return (
      <AbsoluteFill style={{...center, opacity: out}}>
        <Dim o={1} />
        <div style={{transform: `rotate(-2deg) scale(${1.5 - 0.5 * Math.min(1, pop)})`, border: '6px solid #d8a93c', outline: '3px solid #d8a93c', outlineOffset: 10, background: 'rgba(30,22,12,0.85)', padding: '30px 70px', boxShadow: '0 20px 60px rgba(0,0,0,0.7)'}}>
          <Lines color="#e8b84a" emph="#fff2c0" fs={fs} font={serif} />
        </div>
        {it.sub ? <div style={{marginTop: 40, fontFamily: serif, fontWeight: 900, fontSize: 64, color: '#f3e7cf', textShadow: soft, opacity: interpolate(local, [12, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{it.sub}</div> : null}
      </AbsoluteFill>
    );
  }
  if (style === 'question') {
    const fs = fit(120, 1500);
    return (
      <AbsoluteFill style={{...center, opacity: out}}>
        <Dim o={1} />
        <div style={{transform: `translateY(${(1 - pop) * 40}px)`, opacity: Math.min(1, pop * 1.5)}}>
          <Lines fs={fs} emph="#ffcf4a" font={serif} />
        </div>
        <div style={{display: 'flex', gap: 70, marginTop: 60}}>
          {[0, 1, 2].map((k) => {
            const p = spring({frame: local - 8 - k * 5, fps, config: {damping: 9}});
            return (
              <div key={k} style={{width: 130, height: 130, border: '4px solid #d9675c', borderRadius: 10, background: 'rgba(20,10,10,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: serif, fontSize: 80, fontWeight: 900, color: '#f3e7cf', transform: `rotate(${[-6, 3, -4][k]}deg) scale(${p}) translateY(${Math.sin((local + k * 10) / 8) * 6}px)`}}>
                ?
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }
  if (style === 'stamp') {
    const fs = fit(130, 1200);
    const hit = interpolate(local, [0, 6], [2.2, 1], {extrapolateRight: 'clamp'});
    const shake = local > 5 && local < 14 ? Math.sin(local * 3) * 6 : 0;
    return (
      <AbsoluteFill style={{...center, opacity: out, transform: `translateX(${shake}px)`}}>
        <Dim o={1} />
        <div style={{transform: `rotate(-6deg) scale(${hit})`, border: '10px solid #e23b2e', borderRadius: 24, padding: '24px 60px', background: 'rgba(24,10,10,0.9)', boxShadow: 'inset 0 0 30px rgba(226,59,46,0.35), 0 20px 50px rgba(0,0,0,0.6)'}}>
          <Lines color="#ff5a46" emph="#ffd0c8" fs={fs} font={serif} />
        </div>
      </AbsoluteFill>
    );
  }
  if (style === 'type') {
    const all = plainOf(it.text).replace(/\n/g, '');
    const shown = Math.floor(interpolate(local, [0, Math.min(len * 0.45, all.length * 3)], [0, all.length], {extrapolateRight: 'clamp'}));
    // 1文字ずつ出す（強調の * は位置を保ったまま）
    let count = 0;
    const cut = (l: string) =>
      l.split(/(\*[^*]+\*)/).map((part) => {
        const isE = part.startsWith('*') && part.endsWith('*');
        const body = isE ? part.slice(1, -1) : part;
        const take = Math.max(0, Math.min(body.length, shown - count));
        count += body.length;
        return isE ? `*${body.slice(0, take)}*` : body.slice(0, take);
      }).join('').replace(/\*\*/g, '');
    const fs = fit(116, 1500);
    const under = interpolate(local, [all.length * 3, all.length * 3 + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (
      <AbsoluteFill style={{...center, opacity: out}}>
        <Dim o={1} />
        <div style={{textAlign: 'center', fontWeight: 900, fontSize: fs, lineHeight: 1.25, color: '#fff', fontFamily: serif, textShadow: soft, whiteSpace: 'nowrap', minHeight: fs * lines.length * 1.25}}>
          {lines.map((l, k) => (
            <div key={k}>
              <Rich text={cut(l)} color="#ffcf4a" />
            </div>
          ))}
        </div>
        <div style={{marginTop: 24, height: 8, width: 900 * under, background: 'linear-gradient(90deg, transparent, #ffcf4a, transparent)'}} />
      </AbsoluteFill>
    );
  }
  if (style === 'versus') {
    const [l, r] = plainOf(it.text).split('｜');
    const pl = spring({frame: local, fps, config: {damping: 12}});
    const pr = spring({frame: local - 6, fps, config: {damping: 12}});
    const box = (txt: string, bg: string, p: number, dir: number) => (
      <div style={{transform: `translateX(${(1 - p) * 500 * dir}px)`, background: bg, color: '#fff', fontWeight: 900, fontSize: 96, padding: '20px 50px', borderRadius: 14, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', whiteSpace: 'nowrap'}}>{txt}</div>
    );
    return (
      <AbsoluteFill style={{...center, flexDirection: 'row', gap: 40, opacity: out}}>
        <Dim o={1} />
        {box(l ?? '', '#b3262d', pl, -1)}
        <div style={{fontSize: 90, fontWeight: 900, color: '#ffcf4a', fontStyle: 'italic', textShadow: soft, transform: `scale(${pr})`}}>VS</div>
        {box(r ?? '', '#1f3f8f', pr, 1)}
      </AbsoluteFill>
    );
  }
  if (style === 'number') {
    const fs = fit(140, 1500);
    return (
      <AbsoluteFill style={{...center, opacity: out}}>
        <Dim o={1} />
        <svg width="1200" height="1200" viewBox="-600 -600 1200 1200" style={{position: 'absolute', transform: `rotate(${local * 0.6}deg)`, opacity: 0.35 * pop}}>
          {Array.from({length: 16}, (_, k) => (
            <path key={k} d="M 0 0 L 600 -40 L 600 40 Z" fill="#ffcf4a" transform={`rotate(${k * 22.5})`} />
          ))}
        </svg>
        <div style={{transform: `scale(${0.6 + 0.4 * pop})`}}>
          <Lines fs={fs} emph="#ffcf4a" />
        </div>
        {it.sub ? <div style={{marginTop: 30, fontWeight: 900, fontSize: 56, color: '#e8ecff', textShadow: soft}}>{it.sub}</div> : null}
      </AbsoluteFill>
    );
  }
  // band（従来型）
  const fs = fit(150, 1700);
  return (
    <AbsoluteFill style={{...center, opacity: out}}>
      <div style={{position: 'absolute', left: 0, right: 0, height: lines.length * fs * 1.25 + 80, background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.62) 15%, rgba(0,0,0,0.62) 85%, transparent)', transform: `scaleY(${Math.min(1, pop)})`}} />
      <div style={{position: 'relative', transform: `scale(${1.25 - 0.25 * pop})`}}>
        <Lines fs={fs} />
      </div>
    </AbsoluteFill>
  );
};

export const PunchTelop: React.FC<{items: PunchItem[]; t: number; dur: number; seed?: number}> = ({items, t, dur, seed = 0}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {items.map((it, i) => {
        const at = Math.round((it.at ?? 0.08) * dur);
        const len = Math.round((it.dur ?? 3.2) * fps);
        const local = t - at;
        if (local < 0 || local > len) return null;
        return <OnePunch key={i} it={it} style={autoStyle(it, seed + i)} local={local} len={len} />;
      })}
    </>
  );
};

// 実素材・AI生成素材を全面に。ゆっくりズーム（Ken Burns）＋下を暗くして字幕を読みやすく
export const ImageScene: React.FC<{image: {src: string; kind: 'ai' | 'photo'; label?: string; credit?: string}; t: number; dur: number}> = ({image, t, dur}) => {
  const z = interpolate(t, [0, dur], [1.04, 1.16]);
  const x = interpolate(t, [0, dur], [-20, 20]);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <Img src={staticFile(image.src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z}) translateX(${x}px)`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.25), transparent 30%, transparent 60%, rgba(0,0,0,0.75))'}} />
      {image.kind === 'ai' || image.credit ? (
        <div style={{position: 'absolute', left: 50, bottom: 130, display: 'flex', flexDirection: 'column', gap: 8}}>
          {image.kind === 'ai' ? <div style={{borderLeft: '6px solid #e0b860', background: 'rgba(0,0,0,0.55)', padding: '6px 18px', fontSize: 30, color: '#eee', fontFamily: '"Noto Serif JP", serif'}}>{image.label ?? ''}のイメージ（AI）</div> : null}
          {image.credit ? <div style={{background: 'rgba(0,0,0,0.55)', padding: '4px 14px', fontSize: 22, color: '#ddd'}}>{image.credit}</div> : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
