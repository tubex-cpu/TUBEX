// 50秒ずつの区切りで書き出す。引数：bundle ／ work <名前> <同時数> <k:a-b …|k …>
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
const S = '/tmp/claude-0/-home-user-TUBEX/ade57ae0-ca35-51c0-a610-94c1973a512e/scratchpad', D = process.env.OUT ?? `${S}/r41/c`, BU = process.env.BU ?? `${S}/r41/bundle`, be = '/opt/pw-browsers/chromium_headless_shell/chrome-headless-shell-linux64/chrome-headless-shell';
const exe = fs.existsSync(be) ? be : fs.readdirSync('/opt/pw-browsers').filter((d) => d.startsWith('chromium_headless_shell-')).flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/headless_shell'].map((f) => path.join('/opt/pw-browsers', d, f))).find((p) => fs.existsSync(p));
const [mode, name, conc, ...parts] = process.argv.slice(2), now = () => new Date().toISOString().slice(11, 19);
if (mode === 'bundle') { fs.rmSync(BU, {recursive: true, force: true}); await bundle({entryPoint: `/home/user/TUBEX/video/src/index.ts`, publicDir: `${S}/pub40`, outDir: BU}); console.log('bundled'); process.exit(0); }
const alive = (p) => { try { process.kill(p, 0); return true; } catch { return false; } };
const chromiumOptions = {gl: 'swangle'}, N = Number(process.env.NN ?? 1500);
for (const q of parts) {
  const [k, r] = q.split(':'), comp = await selectComposition({serveUrl: BU, id: `R41P${k}`, browserExecutable: exe, chromiumOptions}), n = comp.durationInFrames, seg = r ? [r.split('-').map(Number)] : Array.from({length: Math.ceil(n / N)}, (_, i) => [i * N, Math.min(n, (i + 1) * N)]);
  if (seg.length > 1 && seg.at(-1)[1] - seg.at(-1)[0] < 400) { const l = seg.pop(); seg.at(-1)[1] = l[1]; }
  for (const [a, b] of seg) {
    const f = `${D}/p${k}_${String(a).padStart(5, '0')}_${b}${r ? 'x' : ''}`, out = `${f}.mp4`, lock = `${f}.lock`;
    if (fs.existsSync(out)) continue;
    if (fs.existsSync(lock) && alive(Number(fs.readFileSync(lock, 'utf8')))) continue;
    fs.writeFileSync(lock, String(process.pid));
    await renderMedia({serveUrl: BU, composition: comp, codec: 'h264', crf: 16, outputLocation: `${f}.tmp.mp4`, browserExecutable: exe, chromiumOptions, concurrency: Number(conc), muted: true, frameRange: [a, b - 1], onProgress: ({renderedFrames}) => fs.writeFileSync(`${D}/${name}.now`, `P${k} ${a}+${renderedFrames}/${b}`)});
    fs.renameSync(`${f}.tmp.mp4`, out); fs.rmSync(lock); console.log(now(), name, `P${k}`, a, b);
  }
}
console.log(now(), name, 'ALLDONE'); process.exit(0);
