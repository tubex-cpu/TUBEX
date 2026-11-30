// 全チャンネル共通の画面ルール（社長指示 2026-11-30、docs/動画演出ルール.md）
// ① 字幕：ナレーションを1行ずつ下に表示（2行は禁止）
// ② 強調テロップ：要所で画面中央に大きく（要の語は赤）
// ③ 実素材・AI生成素材：全面の画像＋ゆっくりズーム。AI生成は「〇〇のイメージ（AI）」と小さく明記
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useVideoConfig} from 'remotion';

const outline = (w: number, color = '#000') =>
  Array.from({length: 16}, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return `${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${color}`;
  }).join(',');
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
      <div style={{fontSize: fs, fontWeight: 900, color: '#fff', whiteSpace: 'nowrap', textShadow: `${outline(5)}, 0 6px 14px rgba(0,0,0,0.7)`, letterSpacing: 1}}>{line}</div>
    </div>
  );
};

// *語* を赤〜オレンジで強調。改行は最大2行まで（強調テロップのみ。字幕は1行）
const Rich: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/(\*[^*]+\*)/).map((part, i) =>
      part.startsWith('*') && part.endsWith('*') ? (
        <span key={i} style={{color: '#ff4a2e', fontSize: '1.12em'}}>{part.slice(1, -1)}</span>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

export const PunchTelop: React.FC<{items: {text: string; at?: number; dur?: number}[]; t: number; dur: number}> = ({items, t, dur}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {items.map((it, i) => {
        const at = Math.round((it.at ?? 0.08) * dur);
        const len = Math.round((it.dur ?? 3.2) * fps);
        const local = t - at;
        if (local < 0 || local > len) return null;
        const pop = spring({frame: local, fps, config: {damping: 10, mass: 0.7}});
        const out = interpolate(local, [len - 8, len], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const lines = it.text.split('\n').slice(0, 2);
        const longest = Math.max(...lines.map((l) => units(l.replace(/\*/g, ''))));
        const fs = Math.min(150, Math.floor(1700 / Math.max(1, longest * 1.05)));
        return (
          <AbsoluteFill key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: out, pointerEvents: 'none'}}>
            <div style={{position: 'absolute', left: 0, right: 0, height: lines.length * fs * 1.25 + 80, background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.62) 15%, rgba(0,0,0,0.62) 85%, transparent)', transform: `scaleY(${Math.min(1, pop)})`}} />
            <div style={{position: 'relative', textAlign: 'center', fontWeight: 900, fontSize: fs, lineHeight: 1.2, color: '#fff', textShadow: `${outline(Math.max(5, fs / 16))}, 0 10px 24px rgba(0,0,0,0.8)`, transform: `scale(${1.25 - 0.25 * pop})`, whiteSpace: 'nowrap'}}>
              {lines.map((l, k) => (
                <div key={k}>
                  <Rich text={l} />
                </div>
              ))}
            </div>
          </AbsoluteFill>
        );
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
