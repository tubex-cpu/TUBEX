// 恋と欲の化学 rikutsu-003 冒頭の試作を書き出す（社長指示 2026-12-02）。
//   node scripts/render_rikutsu_intro.mjs still <出力フォルダ> <秒,秒,...>
//   node scripts/render_rikutsu_intro.mjs video <出力.mp4>   （無音で書き出し、音は ffmpeg で合わせる）
//   COMP=RikutsuPart1 を付けると全編・前半（冒頭〜第2章）を書き出す
// 書体（OFL）は V6_FONTS のフォルダ（NotoSerifCJKjp-Black/Bold.otf・NotoSansCJKjp-Black.otf）。リポジトリには入れない。
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = '/opt/pw-browsers';
const be = fs.readdirSync(base).filter((d) => d.startsWith('chromium_headless_shell-')).flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/headless_shell'].map((f) => path.join(base, d, f))).find((p) => fs.existsSync(p));
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: process.env.V6_FONTS});
// 終わったら自分の bundle（約600MB）を消す。消し忘れで容量が尽きたため（2026-12-21）
const cleanup = () => { try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch {} };
process.on('exit', cleanup);
const comp = await selectComposition({serveUrl, id: process.env.COMP ?? 'RikutsuIntro', browserExecutable: be, chromiumOptions: {gl: process.env.GL}});  // COMP=RikutsuPart1 で全編・前半
const [mode, out, secs] = process.argv.slice(2);
if (mode === 'still') {
  fs.mkdirSync(out, {recursive: true});
  for (const s of secs.split(',')) {
    const frame = Math.min(comp.durationInFrames - 1, Math.round(Number(s) * comp.fps));
    await renderStill({serveUrl, composition: comp, frame, output: path.join(out, `r_${s}.png`), browserExecutable: be, chromiumOptions: {gl: process.env.GL}});
    console.log('still', s);
  }
} else {
  let last = 0;
  await renderMedia({serveUrl, composition: comp, codec: 'h264', crf: 16, outputLocation: out, browserExecutable: be, chromiumOptions: {gl: process.env.GL}, concurrency: Number(process.env.CONC ?? 4), muted: true,
    ...(process.env.FRAMES ? {frameRange: process.env.FRAMES.split('-').map(Number)} : {}),
    onProgress: ({renderedFrames}) => { if (renderedFrames - last >= 90) { last = renderedFrames; console.log('frames', renderedFrames); } }});
  console.log('done', out);
}
