// rikutsu-029「選ばれる体を作る科学」の見た目のルール（社長の指示書 2026-12-21）
// 世界観は「夜の実験室」。色は4系統（背景の紺〜黒／ローズ＝恋・本能／シアン＝科学・知性／白とグレー＝文字）まで。
// 2026-12-21 社長「序章だけ色・書体・背景を既存動画に合わせて」→ チャンネルの配色（video/src/rikutsu/Intro.tsx の C）に合わせる。
// 役割はそのまま：rose＝本能・危険（深紅）、cyan＝科学・正解（金）、white＝本文（クリーム）。字幕の強調はオレンジ（key）。
// 「夜の実験室」版の配色は git の履歴（コミット 6f2d73e の theme.ts）に残っている。
export const C = {
  bg0: '#03050b',
  bg1: '#0b1122',
  rose: '#ff3b55',
  roseSoft: 'rgba(255,59,85,0.16)',
  cyan: '#ffd98a',
  cyanSoft: 'rgba(255,217,138,0.14)',
  white: '#f3ece0',
  gray: 'rgba(243,236,224,0.6)',
  dim: '#3a3540',
  line: 'rgba(243,236,224,0.2)',
  key: '#ff7a2e',
  gold: '#d9b36a',
} as const;

export const F = {
  serif: '"Noto Serif CJK JP", "Noto Serif JP", serif', // 見出し（明朝体）
  sans: '"Noto Sans CJK JP", "Noto Sans JP", sans-serif', // 本文・数字（ゴシック体）
} as const;

// 動きは上品に：spring の damping は 15〜22
export const SPRING = {damping: 18, mass: 0.9, stiffness: 90} as const;
export const FPS = 30;

// 物質ごとの固定色（4系統の中で、明るさと形で見分ける）
export const HORMONE: Record<string, {color: string; shape: 'circle' | 'hex' | 'diamond' | 'pill'; role: string}> = {
  テストステロン: {color: C.rose, shape: 'hex', role: '活力と色気'},
  セロトニン: {color: C.cyan, shape: 'circle', role: '心の落ち着き'},
  ドーパミン: {color: C.rose, shape: 'diamond', role: 'やる気と快感'},
  コルチゾール: {color: C.gray, shape: 'diamond', role: 'ストレスへの反応'},
  成長ホルモン: {color: C.cyan, shape: 'hex', role: '体と肌の修復'},
  DHT: {color: C.gray, shape: 'pill', role: '毛根を縮める'},
};

// 字幕で色を変える語（数字・ホルモン名・物質名）
export const SUB_HIGHLIGHT = /([0-9０-９][0-9０-９.,，．]*(?:％|%|万|千|キロ|センチ|ミリ|代|人|秒|分|時間|年|本|つ|倍|歳|カ月|か月|回|晩|日|杯|個)?|テストステロン|セロトニン|ドーパミン|コルチゾール|成長ホルモン|DHT|カテキン|ニコチン)/g;
