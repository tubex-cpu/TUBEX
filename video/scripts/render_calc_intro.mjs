// 微分積分回の冒頭60秒を書き出す（社長指示 2026-12-01）。
//   node scripts/render_calc_intro.mjs still <出力フォルダ> <秒,秒,...>
//   node scripts/render_calc_intro.mjs video <出力.mp4>
// 3D は WebGL（ソフトウェア描画 swangle）。書体（OFL）は V6_FONTS（既定 /home/user/work_neko/fonts）。
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = '/opt/pw-browsers';
const be = fs.readdirSync(base).filter((d) => d.startsWith('chromium_headless_shell-')).flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/headless_shell'].map((f) => path.join(base, d, f))).find((p) => fs.existsSync(p));
const chromiumOptions = {gl: process.env.CALC_GL ?? 'swangle'};
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: process.env.V6_FONTS ?? '/home/user/work_neko/fonts'});
const comp = await selectComposition({serveUrl, id: 'CalcIntro', browserExecutable: be, chromiumOptions});
const [mode, out, secs] = process.argv.slice(2);
if (mode === 'still') {
  fs.mkdirSync(out, {recursive: true});
  for (const s of secs.split(',')) {
    const frame = Math.min(comp.durationInFrames - 1, Math.round(Number(s) * comp.fps));
    const t0 = Date.now();
    await renderStill({serveUrl, composition: comp, frame, output: path.join(out, `c_${s}.png`), browserExecutable: be, chromiumOptions});
    console.log('still', s, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
} else {
  let last = 0;
  await renderMedia({serveUrl, composition: comp, codec: 'h264', crf: 16, outputLocation: out, browserExecutable: be, chromiumOptions, concurrency: Number(process.env.CALC_CONC ?? 3), muted: true,
    onProgress: ({renderedFrames}) => { if (renderedFrames - last >= 60) { last = renderedFrames; console.log('frames', renderedFrames, new Date().toISOString().slice(11, 19)); } }});
  console.log('done', out);
}
