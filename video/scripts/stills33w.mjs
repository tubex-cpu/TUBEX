// 033 の確認用：1回だけ bundle して複数の秒を並列で書き出し、秒つきの一覧画像（1枚に12コマ）にまとめる
//   PUB=<小さい public フォルダ> node scripts/stills32.mjs <パート 0-13> <出力フォルダ> <秒,秒,... または step:間隔[:開始:終了]>
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
const base = '/opt/pw-browsers';
const be = fs.readdirSync(base).filter((d) => d.startsWith('chromium_headless_shell-')).flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/headless_shell'].map((f) => path.join(base, d, f))).find((p) => fs.existsSync(p));
const [k, out, spec] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: process.env.PUB});
process.on('exit', () => { try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch {} });
const browser = await openBrowser('chrome', {browserExecutable: be});
const comp = await selectComposition({serveUrl, id: `Rikutsu33wCh${k}`, puppeteerInstance: browser, browserExecutable: be});
const dur = comp.durationInFrames / comp.fps;
let secs;
if (spec.startsWith('step:')) { const [, d, a = '1', b = String(dur - 0.1)] = spec.split(':'); secs = []; for (let s = Number(a); s <= Number(b); s += Number(d)) secs.push(Math.round(s * 10) / 10); } else secs = spec.split(',').map(Number);
const q = [...secs]; const err = [];
await Promise.all([0, 1, 2].slice(0, Number(process.env.CONC ?? 2)).map(async () => { while (q.length) { const s = q.shift(); try { await renderStill({serveUrl, composition: comp, frame: Math.min(comp.durationInFrames - 1, Math.round(s * comp.fps)), output: path.join(out, `s${String(s).padStart(6, '0')}.jpeg`), imageFormat: 'jpeg', jpegQuality: 80, scale: Number(process.env.SCALE ?? 0.5), puppeteerInstance: browser, browserExecutable: be}); } catch (e) { err.push(`${s}: ${String(e.message).slice(0, 300)}`); } } }));
await browser.close({silent: true});
const fs2 = secs.map((s) => path.join(out, `s${String(s).padStart(6, '0')}.jpeg`)).filter((f) => fs.existsSync(f));
for (let i = 0; i < fs2.length; i += 12) { const g = fs2.slice(i, i + 12); const cols = 3; const inp = g.flatMap((f) => ['-i', f]);
  const lab = g.map((f, j) => `[${j}]scale=640:360,drawtext=text='${Number(path.basename(f).slice(1, -5))}s':x=8:y=338:fontsize=18:fontcolor=lime:box=1:boxcolor=black[v${j}]`).join(';');
  if (g.length === 1) { fs.copyFileSync(g[0], path.join(out, `sheet${i / 12}.jpeg`)); continue; }
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...inp, '-filter_complex', `${lab};${g.map((_, j) => `[v${j}]`).join('')}xstack=inputs=${g.length}:layout=${g.map((_, j) => `${(j % cols) * 640}_${Math.floor(j / cols) * 360}`).join('|')}:fill=black[o]`, '-map', '[o]', '-frames:v', '1', path.join(out, `sheet${i / 12}.jpeg`)]); }
console.log('stills', fs2.length, 'dur', dur, err.join('\n'));
process.exit(err.length ? 1 : 0);
