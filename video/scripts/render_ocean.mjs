// Render the data-driven "ocean" episode (episodes/chikyu-001-ocean). Fully local.
// Usage (from video/):
//   node scripts/render_ocean.mjs --stills 100,2500 [--scale 0.5] [--out dir]       stills at absolute frames
//   node scripts/render_ocean.mjs --shot s05 [--every 90] [--scale 0.5] [--out dir]  stills sampled through one shot
//   node scripts/render_ocean.mjs --video [--clean] [--from a --to b] [--scale 1] [--name file.mp4] [--concurrency n]
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const ep = 'chikyu-001-ocean';
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i < 0 ? d : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const timeline = JSON.parse(fs.readFileSync(path.resolve(root, '..', 'episodes', ep, 'data', 'shots.json'), 'utf8'));
const candidates = [process.env.REMOTION_BROWSER, '/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell', '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'];
const browserExecutable = candidates.find((p) => p && fs.existsSync(p)) ?? null;
const scale = Number(opt('scale', 1));
const captions = !opt('clean', false);
const inputProps = {timeline, captions, audio: true};
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Ocean', inputProps, browserExecutable});

let frames = [];
if (opt('stills')) frames = String(opt('stills')).split(',').map(Number);
if (opt('shot')) {
  const ids = String(opt('shot')).split(',');
  const every = Number(opt('every', 90));
  for (const id of ids) {
    const s = timeline.shots.find((x) => x.id === id);
    if (!s) throw new Error(`no shot ${id}`);
    for (let f = s.startFrame + 8; f < s.endFrame; f += every) frames.push(f);
    frames.push(s.endFrame - 2);
  }
}
if (frames.length) {
  const outDir = path.resolve(String(opt('out', path.join(root, 'out', 'stills'))));
  fs.mkdirSync(outDir, {recursive: true});
  for (const f of frames) {
    const s = timeline.shots.find((x) => f >= x.startFrame && f < x.endFrame);
    const output = path.join(outDir, `${s ? s.id : 'x'}_${String(f).padStart(5, '0')}.jpg`);
    await renderStill({serveUrl, composition, inputProps, frame: f, output, scale, imageFormat: 'jpeg', jpegQuality: 85, browserExecutable});
    console.log(output);
  }
}
if (opt('video')) {
  const from = Number(opt('from', 0)), to = Number(opt('to', timeline.durationInFrames - 1));
  const outDir = path.resolve(root, '..', 'episodes', ep, 'out');
  fs.mkdirSync(outDir, {recursive: true});
  const out = path.join(outDir, String(opt('name', captions ? 'ocean-ja.mp4' : 'ocean-clean.mp4')));
  let last = -1;
  await renderMedia({
    serveUrl, composition, inputProps, codec: 'h264', pixelFormat: 'yuv420p', colorSpace: 'bt709', audioCodec: 'aac', outputLocation: out, browserExecutable, scale,
    frameRange: [from, to], crf: Number(opt('crf', 19)), concurrency: opt('concurrency') ? Number(opt('concurrency')) : null,
    onProgress: ({progress}) => { const pct = Math.floor(progress * 20) * 5; if (pct !== last) console.log(`render ${pct}%`); last = pct; },
  });
  console.log('video:', out);
}
