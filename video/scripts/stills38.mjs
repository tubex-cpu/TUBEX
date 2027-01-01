// 038 の確認用：1回だけ bundle し、複数の部分の複数の秒を並列で書き出して一覧画像（4列×6段）にまとめる
//   PUB=<public> node scripts/stills38.mjs <出力フォルダ> <部分:指定> ...   指定＝秒,秒 / step:間隔[:開始:終了]
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
const base = '/opt/pw-browsers', cr = {gl: 'swangle'};
const be = fs.readdirSync(base).filter((d) => d.startsWith('chromium_headless_shell-')).flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/headless_shell'].map((f) => path.join(base, d, f))).find((p) => fs.existsSync(p));
const [out, ...specs] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: process.env.PUB});
process.on('exit', () => { try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch {} });
const n = Number(process.env.CONC ?? 3), bs = await Promise.all(Array.from({length: n}, () => openBrowser('chrome', {browserExecutable: be, chromiumOptions: cr})));
const q = [], all = {}, err = [];
for (const sp of specs) { const i = sp.indexOf(':'), k = sp.slice(0, i), spec = sp.slice(i + 1); let comp; try { comp = await selectComposition({serveUrl, id: `${process.env.PRE ?? "R38P"}${k}`, puppeteerInstance: bs[0], browserExecutable: be, chromiumOptions: cr}); } catch (e) { err.push(`P${k}: ${String(e.message).slice(0, 300)}`); continue; }
  const dur = comp.durationInFrames / comp.fps; let secs = []; if (spec.startsWith('step:')) { const [, d, a = '1', b = String(dur - 0.1)] = spec.split(':'); for (let s = Number(a); s <= Number(b); s += Number(d)) secs.push(Math.round(s * 10) / 10); } else secs = spec.split(',').map(Number);
  all[k] = secs.map((s) => path.join(out, `p${k}_${String(s).padStart(6, '0')}.jpeg`)); secs.forEach((s, j) => q.push({comp, s, f: all[k][j], k})); }
await Promise.all(bs.map(async (b) => { while (q.length) { const {comp, s, f, k} = q.shift(); try { await renderStill({serveUrl, composition: comp, frame: Math.min(comp.durationInFrames - 1, Math.round(s * comp.fps)), output: f, imageFormat: 'jpeg', jpegQuality: 82, scale: Number(process.env.SCALE ?? 0.34), puppeteerInstance: b, browserExecutable: be, chromiumOptions: cr}); } catch (e) { err.push(`P${k} ${s}: ${String(e.message).slice(0, 260)}`); } } }));
await Promise.all(bs.map((b) => b.close({silent: true})));
for (const k of Object.keys(all)) { const F = all[k].filter((f) => fs.existsSync(f)); for (let i = 0; i < F.length; i += 24) { const g = F.slice(i, i + 24), o = path.join(out, `P${k}_${i / 24}.jpeg`); if (g.length === 1) { fs.copyFileSync(g[0], o); continue; }
  const lab = g.map((f, j) => `[${j}]crop=iw:ih*0.86:0:ih*0.11,scale=480:232,drawtext=text='${Number(path.basename(f).split('_')[1].slice(0, -5))}':x=4:y=4:fontsize=16:fontcolor=lime:box=1:boxcolor=black[v${j}]`).join(';');
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...g.flatMap((f) => ['-i', f]), '-filter_complex', `${lab};${g.map((_, j) => `[v${j}]`).join('')}xstack=inputs=${g.length}:layout=${g.map((_, j) => `${(j % 4) * 480}_${Math.floor(j / 4) * 232}`).join('|')}:fill=black[o]`, '-map', '[o]', '-frames:v', '1', o]); } }
console.log('ok', Object.keys(all).join(), err.join('\n')); process.exit(err.length ? 1 : 0);
