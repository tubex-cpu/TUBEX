// v6 の自作イラスト（AI 画像の差し替え、社長指示 2026-11-30）。id は n01〜n14（南海トラフ）・f01〜f14（富士山）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {NANKAI} from './illusNankai';
import {FUJI} from './illusFuji';
import {FUJI_MAP} from './mapFuji';

export type IllusProps = {id: string; frames: number};
export const ILLUS: Record<string, React.FC> = {...NANKAI, ...FUJI, ...FUJI_MAP};

export const Illus: React.FC<IllusProps> = ({id}) => {
  const C = ILLUS[id];
  return C ? <C /> : <AbsoluteFill style={{backgroundColor: '#300'}} />;
};
